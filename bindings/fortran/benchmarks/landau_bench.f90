! landau_bench.f90: treeweave vs direct quadrature of the Landau density, via the C ABI.
! See benchmarks/landau_bench.cpp for the rationale. phi(x) = (1/pi) * int_0^inf
! exp(-t ln t - x t) sin(pi t) dt on a fixed trapezoid in u = ln t, smooth on
! [-2.5, 60]: fit once. Times single/multi/sorted; the native rate is sampled
! over n_native and reused. TREEWEAVE_BENCH_YAML=path emits YAML.

module landau_bench_kernels
    use, intrinsic :: iso_c_binding
    implicit none
    ! Fair baseline: direct quadrature of the classic Landau density
    ! (CERNLIB DENLAN / TMath::Landau convention). The substitution t = exp(u)
    ! turns the integral into one fixed trapezoid grid in u on [-22, 8], where
    ! the integrand decays doubly-exponentially at both ends for every x in
    ! [a, b], and the x-free factors are tabulated once. No adaptive branch, so
    ! the same smooth sum is both the timed native rate and the fit target.
    real(c_double), parameter :: landau_u0    = -22.0_c_double
    real(c_double), parameter :: landau_h     = 0.04_c_double
    integer,        parameter :: landau_nodes = 751
    real(c_double), parameter :: landau_pi    = acos(-1.0_c_double)
    real(c_double)            :: node_t(landau_nodes)    ! exp(u)
    real(c_double)            :: node_amp(landau_nodes)  ! -t * u: the x-free part of the exponent
    real(c_double)            :: node_w(landau_nodes)    ! trapezoid weight * t * sin(pi * t)
contains
    subroutine build_nodes()
        real(c_double) :: u
        integer        :: i
        do i = 1, landau_nodes
            u           = landau_u0 + landau_h * real(i - 1, c_double)
            node_t(i)   = exp(u)
            node_amp(i) = -node_t(i) * u
            node_w(i)   = landau_h * node_t(i) * sin(landau_pi * node_t(i))
        end do
        node_w(1)            = 0.5_c_double * node_w(1)
        node_w(landau_nodes) = 0.5_c_double * node_w(landau_nodes)
    end subroutine build_nodes

    ! phi(x) = (1/pi) * sum w * exp(amp - x*t). Used both as the treeweave fit
    ! callback and as the native baseline (apples-to-apples).
    function landau_naive(x) result(acc)
        real(c_double), intent(in) :: x
        real(c_double)             :: acc
        integer                    :: i
        acc = 0.0_c_double
        do i = 1, landau_nodes
            acc = acc + node_w(i) * exp(node_amp(i) - x * node_t(i))
        end do
        acc = acc / landau_pi
    end function landau_naive

    subroutine kernel_landau(x, y, context) bind(C)
        real(c_double), intent(in)  :: x(*)
        real(c_double), intent(out) :: y(*)
        type(c_ptr),    value       :: context
        y(1) = landau_naive(x(1))
    end subroutine kernel_landau

    ! In-place ascending quicksort (Hoare partition), builds the sorted input
    ! for the sorted-eval mode. The sample is random, so recursion depth stays
    ! O(log n); the sort itself is untimed.
    recursive subroutine quicksort(arr, lo, hi)
        real(c_double), intent(inout) :: arr(:)
        integer,        intent(in)    :: lo, hi
        integer        :: i, j
        real(c_double) :: pivot, tmp
        if (lo >= hi) return
        pivot = arr((lo + hi) / 2)
        i = lo
        j = hi
        do
            do while (arr(i) < pivot)
                i = i + 1
            end do
            do while (arr(j) > pivot)
                j = j - 1
            end do
            if (i <= j) then
                tmp = arr(i); arr(i) = arr(j); arr(j) = tmp
                i = i + 1
                j = j - 1
            end if
            if (i > j) exit
        end do
        if (lo < j) call quicksort(arr, lo, j)
        if (i < hi) call quicksort(arr, i, hi)
    end subroutine quicksort

    ! Write one eval-mode block of the YAML document to unit u. The ES edit
    ! descriptor always emits "d.dddE±dd" (leading dot + exponent), so a YAML 1.1
    ! parser reads each value as a float rather than a string.
    subroutine emit_block(u, name, tw, nat)
        integer,          intent(in) :: u
        character(len=*), intent(in) :: name
        real(c_double),   intent(in) :: tw, nat
        write (u, '(A,A)')       name, ':'
        write (u, '(A,ES24.16)') '  treeweave_mevals_s: ', tw
        write (u, '(A,ES24.16)') '  native_mevals_s: ', nat
        write (u, '(A,ES24.16)') '  speedup: ', tw / nat
    end subroutine emit_block
end module landau_bench_kernels


program landau_bench
    use, intrinsic :: iso_c_binding
    use, intrinsic :: ieee_arithmetic
    use treeweave
    use landau_bench_kernels
    implicit none

    integer, parameter          :: n = 1000000        ! batch / sorted points
    integer, parameter          :: n_scalar = 100000  ! scalar-API points
    integer, parameter          :: n_native = 256     ! brute-force sample (quadrature each)
    integer, parameter          :: n_passes = 10      ! each rate is that of the fastest pass
    integer, parameter          :: n_rand = 4096      ! random part of the accuracy set
    integer, parameter          :: n_lr = 93          ! L/R offsets per endpoint
    integer, parameter          :: n_pk = 3001        ! peak-window points
    integer, parameter          :: n_add = 2 * n_lr + n_pk   ! added part (3187)
    type(c_ptr)                 :: fn
    real(c_double)              :: a(1), b(1), tol
    real(c_double), allocatable :: xs(:), res(:), xs_sorted(:), xadd(:)
    real(c_double)              :: approx, exact, rel, max_rel, xx, x_p
    real(c_double)              :: max_abs, max_ref, relmax
    real(c_double)              :: nat_s, nat_rate
    real(c_double)              :: tw_single_s, tw_multi_s, tw_sorted_s
    integer(c_int64_t)          :: nat_c, single_c, multi_c, sorted_c   ! ticks of the fastest pass
    real(c_double)              :: tw_single, tw_multi, tw_sorted
    real(c_double)              :: pos_inf
    real(c_double), volatile    :: sink          ! defeats dead-code elimination
    integer(c_int64_t)          :: c0, c1, rate
    integer                     :: i, p, u, ios, yaml_len
    character(len=4096)         :: yaml_path

    a(1) = -2.5_c_double
    b(1) = 60.0_c_double
    tol  = 1.0e-10_c_double

    pos_inf = ieee_value(1.0_c_double, ieee_positive_inf)
    call build_nodes()

    ! c_null_ptr opts => defaults, whose tol_kind is RELATIVE_MAX (the right
    ! measure for this positive, smooth density).
    fn = treeweave_fit(c_funloc(kernel_landau), 1_c_int, 1_c_int, a, b, tol, &
                      c_null_ptr, c_null_ptr)
    if (.not. c_associated(fn)) then
        write (*, '(2A)') "treeweave_fit failed: ", treeweave_error_message()
        error stop 1
    end if

    allocate (xs(n), res(n), xs_sorted(n))
    call random_seed()
    call random_number(xs)
    xs = a(1) + (b(1) - a(1)) * xs

    ! Shared accuracy check set: the first n_rand stream points plus L/R
    ! quarter-octave offsets inside each endpoint's first knot interval and a
    ! dense window at the peak x_p, where pchip zeroes the slope.
    allocate (xadd(n_add))
    x_p = -0.2228082623792125_c_double
    do i = 0, n_lr - 1
        xadd(i + 1)        = a(1) + 0.1_c_double * 2.0_c_double ** (-0.25_c_double * real(i, c_double))
        xadd(n_lr + i + 1) = b(1) - 0.1_c_double * 2.0_c_double ** (-0.25_c_double * real(i, c_double))
    end do
    do i = 0, n_pk - 1
        xadd(2 * n_lr + i + 1) = x_p + real(i - 1500, c_double) * 1.0e-5_c_double
    end do

    call system_clock(count_rate=rate)

    max_abs = 0.0_c_double
    max_ref = 0.0_c_double
    max_rel = 0.0_c_double
    do i = 1, n_rand + n_add
        if (i <= n_rand) then
            xx = xs(i)
        else
            xx = xadd(i - n_rand)
        end if
        exact  = landau_naive(xx)
        approx = treeweave_eval_1d(fn, xx)
        rel    = abs(approx - exact)
        if (ieee_is_nan(rel)) rel = pos_inf
        if (rel > max_abs) max_abs = rel
        if (abs(exact) > max_ref) max_ref = abs(exact)
        rel = rel / abs(exact)
        if (ieee_is_nan(rel)) rel = pos_inf
        if (rel > max_rel) max_rel = rel
    end do
    relmax = max_abs / max_ref
    if (ieee_is_nan(relmax)) relmax = pos_inf

    sink = 0.0_c_double

    ! --- native rate: direct quadrature over the small sample (mode-independent).
    ! Measured once and reused as the baseline in all three eval modes.
    nat_c = huge(nat_c)
    do p = 1, n_passes
        call system_clock(c0)
        do i = 1, n_native
            sink = sink + landau_naive(xs(i))
        end do
        call system_clock(c1)
        nat_c = min(nat_c, c1 - c0)
    end do
    nat_s    = real(nat_c, c_double) / real(rate, c_double)
    nat_rate = real(n_native, c_double) / (nat_s * 1.0e6_c_double)   ! Mevals/s, all modes

    single_c = huge(single_c)
    do p = 1, n_passes
        call system_clock(c0)
        do i = 1, n_scalar
            sink = sink + treeweave_eval_1d(fn, xs(i))
        end do
        call system_clock(c1)
        single_c = min(single_c, c1 - c0)
    end do
    tw_single_s = real(single_c, c_double) / real(rate, c_double)

    multi_c = huge(multi_c)
    do p = 1, n_passes
        call system_clock(c0)
        call treeweave_batch(fn, xs, res, int(n, c_size_t))
        call system_clock(c1)
        multi_c = min(multi_c, c1 - c0)
        sink = res(1)
    end do
    tw_multi_s = real(multi_c, c_double) / real(rate, c_double)

    ! --- sorted-eval: the 1-D ascending fast path --------------------------
    ! Sort once, untimed.
    xs_sorted = xs
    call quicksort(xs_sorted, 1, n)
    sorted_c = huge(sorted_c)
    do p = 1, n_passes
        call system_clock(c0)
        call treeweave_sorted(fn, xs_sorted, res, int(n, c_size_t))
        call system_clock(c1)
        sorted_c = min(sorted_c, c1 - c0)
        sink = res(1)
    end do
    tw_sorted_s = real(sorted_c, c_double) / real(rate, c_double)

    tw_single = real(n_scalar, c_double) / (tw_single_s * 1.0e6_c_double)
    tw_multi  = real(n, c_double) / (tw_multi_s * 1.0e6_c_double)
    tw_sorted = real(n, c_double) / (tw_sorted_s * 1.0e6_c_double)

    write (*, '(A,I0,A,F0.1,A,F0.1,A,ES8.1)') "landau(x) = (1/pi) int exp(-t ln t - x t) sin(pi t) dt (", landau_nodes, &
        "-node fixed trapezoid), fit on [", a(1), ", ", b(1), "], relative tol ", tol
    write (*, '(A,ES10.3)') "  max rel err: ", max_rel
    write (*, '(A,F0.1,A,F0.4,A,F0.1,A)') "  single-eval  treeweave ", tw_single, "  native ", nat_rate, &
        " Mevals/s  speedup ", tw_single / nat_rate, "x"
    write (*, '(A,F0.1,A,F0.4,A,F0.1,A)') "  multi-eval   treeweave ", tw_multi, "  native ", nat_rate, &
        " Mevals/s  speedup ", tw_multi / nat_rate, "x"
    write (*, '(A,F0.1,A,F0.4,A,F0.1,A)') "  sorted-eval  treeweave ", tw_sorted, "  native ", nat_rate, &
        " Mevals/s  speedup ", tw_sorted / nat_rate, "x"

    call get_environment_variable("TREEWEAVE_BENCH_YAML", yaml_path, yaml_len)
    if (yaml_len > 0) then
        open (newunit=u, file=trim(yaml_path), status="replace", action="write", iostat=ios)
        if (ios == 0) then
            write (u, '(A)')                     'language: "fortran"'
            write (u, '(A,ES24.16,A,ES24.16,A)') 'domain: [', a(1), ', ', b(1), ']'
            write (u, '(A,ES24.16)')             'tol: ', tol
            write (u, '(A,I0)')                  'n_pts: ', n
            write (u, '(A,ES24.16)')             'relmax_err: ', relmax
            if (relmax <= tol) then
                write (u, '(A)')                 'converged: true'
            else
                write (u, '(A)')                 'converged: false'
            end if
            write (u, '(A,ES24.16)')             'max_rel_err: ', max_rel
            call emit_block(u, 'single_eval', tw_single, nat_rate)
            call emit_block(u, 'multi_eval', tw_multi, nat_rate)
            call emit_block(u, 'sorted_eval', tw_sorted, nat_rate)
            close (u)
        end if
    end if

    deallocate (xs, res, xs_sorted)
    fn = treeweave_free(fn)

    ! Same criterion as the YAML publication: a fit that misses the RelativeMax
    ! tolerance is not a passing run. The negated success form makes a NaN
    ! relmax fail instead of passing through both comparisons.
    if (.not. (relmax <= tol .and. max_rel < 1.0e-7_c_double)) error stop 2
end program landau_bench
