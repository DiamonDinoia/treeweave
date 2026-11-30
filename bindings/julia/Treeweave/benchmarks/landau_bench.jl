# landau_bench.jl: treeweave vs a fair brute-force Landau density eval.
# See benchmarks/landau_bench.cpp for the rationale. phi(x) is the classic
# Landau density as a fixed trapezoid in u = ln t on [-22, 8] with 15001
# nodes (h = 0.002); smooth on [-2.5, 60]: fit once.
# Times single/multi/sorted; the native rate is sampled over n_native and reused.
# TREEWEAVE_BENCH_YAML=path emits YAML.
using Treeweave
using Printf
using FastChebInterp, Interpolations  # baselines only; not Treeweave dependencies (see benchmark-showcase.yml)

# Fair baseline: direct quadrature of the classic Landau density
#   phi(x) = (1/pi) * int_0^inf exp(-t ln t - x t) sin(pi t) dt
# (CERNLIB DENLAN / TMath::Landau convention). The substitution t = exp(u)
# turns the integral into one fixed trapezoid grid in u: the integrand decays
# doubly-exponentially at both ends, so the grid covers it for every x in
# [a, b], and the x-free factor is tabulated once. No adaptive branch, so
# the same smooth sum is both the timed native rate and the fit target.
const LANDAU_A      = -2.5
const LANDAU_B      = 60.0
const LANDAU_U0     = -22.0
const LANDAU_U1     = 8.0
const LANDAU_H      = 0.002
const LANDAU_PANELS = 15000

# Precomputed trapezoid nodes: t = exp(u), amp = -t*u, w = hw*t*sin(pi*t),
# with weight 0.5*H on the two end nodes.
const landau_nodes = let
    t   = Vector{Float64}(undef, LANDAU_PANELS + 1)
    amp = Vector{Float64}(undef, LANDAU_PANELS + 1)
    w   = Vector{Float64}(undef, LANDAU_PANELS + 1)
    for i in 0:LANDAU_PANELS
        u         = LANDAU_U0 + LANDAU_H * i
        t[i + 1]  = exp(u)
        amp[i + 1] = -t[i + 1] * u
        hw        = (i == 0 || i == LANDAU_PANELS) ? 0.5 * LANDAU_H : LANDAU_H
        w[i + 1]  = hw * t[i + 1] * sin(π * t[i + 1])
    end
    (t, amp, w)
end

# phi(x) = (1/pi) * sum_i w_i * exp(amp_i - x*t_i). Both the fit callback
# and the native baseline.
function landau_naive(x)
    t, amp, w = landau_nodes
    acc = 0.0
    for i in eachindex(t)
        acc += w[i] * exp(amp[i] - x * t[i])
    end
    return acc / π
end

# Scalar accumulation in a function (not global scope) so boxing doesn't dominate.
function scalar_sum(f, xs)
    s = 0.0
    for x in xs
        s += f(x)
    end
    return s
end

# One eval-mode YAML block. "%.17e" carries a dot, so YAML 1.1 reads a float.
function emit_block(io, name, tw, nat)
    @printf(io, "%s:\n", name)
    @printf(io, "  treeweave_mevals_s: %.17e\n", tw)
    @printf(io, "  native_mevals_s: %.17e\n", nat)
    @printf(io, "  speedup: %.17e\n", tw / nat)
end

const a, b = LANDAU_A, LANDAU_B
fn = fit(landau_naive, a, b, 1e-10)  # default tol_kind is RelativeMax
println(fn)

n        = 1_000_000   # batch / sorted points
n_scalar = 100_000     # scalar-API points
n_native = 256         # brute-force sample (15001 nodes each)
xs        = a .+ (b - a) .* rand(n)
xs_sorted = sort(xs)

xs_native = xs[1:n_native]

mevals(count, seconds) = count / (seconds * 1e6)

scalar_sum(landau_naive, xs_native)                            # warm-up (compile)
t0 = time_ns(); s_nat = scalar_sum(landau_naive, xs_native); t1 = time_ns()
nat_s    = (t1 - t0) / 1e9
nat_rate = mevals(n_native, nat_s)                             # Mevals/s, all modes
@assert isfinite(s_nat)

xs_scalar = xs[1:n_scalar]
scalar_sum(fn, xs_scalar)                                      # warm-up (compile)
t0 = time_ns(); s_tw = scalar_sum(fn, xs_scalar); t1 = time_ns()
tw_single_s = (t1 - t0) / 1e9
@assert isfinite(s_tw)

tw_buf = similar(xs)
fn(xs; out=tw_buf)                                             # warm-up
t0 = time_ns(); fn(xs; out=tw_buf); t1 = time_ns()
tw_multi_s = (t1 - t0) / 1e9
@assert isfinite(sum(tw_buf))

fn(xs_sorted; sorted=true, out=tw_buf)                         # warm-up
t0 = time_ns(); fn(xs_sorted; sorted=true, out=tw_buf); t1 = time_ns()
tw_sorted_s = (t1 - t0) / 1e9
@assert isfinite(sum(tw_buf))

# Accuracy of every method, treeweave included, on one check sample. The
# criterion is treeweave's default RelativeMax, max|p - f| <= tol * max|f|; the
# report also prints the pointwise max |p - f| / |f| for every method.
const tol = 1e-10
# Check set: the first 4096 random points plus 3187 added points where the
# spline and pchip errors peak: quarter-octave offsets inside both endpoint
# intervals (L, R) and a 1e-5 grid around the density peak (P).
const X_P = -0.2228082623792125
xs_check = vcat(xs[1:4096],
                [a + 0.1 * 2.0^(-0.25 * k) for k in 0:92],
                [b - 0.1 * 2.0^(-0.25 * k) for k in 0:92],
                [X_P + j * 1e-5 for j in -1500:1500])
ref_check = landau_naive.(xs_check)

function rel_errors(p)
    err = abs.(p.(xs_check) .- ref_check)
    err[isnan.(err)] .= Inf       # NaN folds to +inf: maximum() would return NaN
    mrel = err ./ abs.(ref_check)
    mrel[isnan.(mrel)] .= Inf
    return maximum(err) / maximum(abs.(ref_check)), maximum(mrel)
end

tw_relmax, max_rel = rel_errors(fn)
tw_conv = tw_relmax <= tol

# single: the scalar call per point; multi/sorted: one broadcast over the batch.
function time_scalar_api(p)
    scalar_sum(p, xs_scalar)                                   # warm-up (compile)
    t0 = time_ns(); s = scalar_sum(p, xs_scalar); t1 = time_ns()
    @assert isfinite(s)
    rates = [mevals(n_scalar, (t1 - t0) / 1e9)]
    buf = similar(xs)
    for pts in (xs, xs_sorted)
        buf .= p.(pts)                                         # warm-up
        t0 = time_ns(); buf .= p.(pts); t1 = time_ns()
        @assert isfinite(sum(buf))
        push!(rates, mevals(n, (t1 - t0) / 1e9))
    end
    return rates
end

baselines = []
# FastChebInterp: degree-d series from d + 1 Chebyshev points, tol=0 so no
# coefficient is dropped. Grow d by one until it meets tol: the smallest that does.
# A method that misses tol at its cap is recorded not converged with NaN rates
# (no speed claim) and the bench goes on.
deg_max = 1000  # the degree cap, the one knob of this growth
for deg in 2:deg_max
    cheb = chebinterp(landau_naive.(chebpoints(deg, a, b)), a, b; tol=0)
    crit, err = rel_errors(cheb)
    if crit <= tol
        push!(baselines, ("FastChebInterp.jl", "degree $deg", true, crit, err, time_scalar_api(cheb)...))
        break
    elseif deg == deg_max  # record the size reached, claim no speed
        push!(baselines, ("FastChebInterp.jl", "degree $deg", false, crit, err, NaN, NaN, NaN))
    end
end

# Interpolations.jl on uniform knots: double the knot count from 16 until the
# method meets tol. linear_interpolation is the lookup-table method.
for (name, make) in (("Interpolations.jl cubic", cubic_spline_interpolation),
                     ("Interpolations.jl linear", linear_interpolation))
    knots_max = 20  # the knot cap 16 << 20, the one knob of this growth
    for i in 0:knots_max
        knots = 16 << i
        r = range(a, b; length=knots)
        itp = make(r, landau_naive.(r))
        crit, err = rel_errors(itp)
        if crit <= tol
            push!(baselines, (name, "$knots knots", true, crit, err, time_scalar_api(itp)...))
            break
        elseif i == knots_max  # record the size reached, claim no speed
            push!(baselines, (name, "$knots knots", false, crit, err, NaN, NaN, NaN))
        end
    end
end

tw_single = mevals(n_scalar, tw_single_s)
tw_multi  = mevals(n, tw_multi_s)
tw_sorted = mevals(n, tw_sorted_s)

@printf("landau(x) = (1/pi) * int_0^inf exp(-t ln t - x t) sin(pi t) dt (%d-node fixed trapezoid), fit on [%.1f, %.1f], relative tol %.0e\n",
        LANDAU_PANELS + 1, a, b, 1e-10)
@printf("  max rel err: %.3e\n", max_rel)
@printf("  single-eval  treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n", tw_single, nat_rate, tw_single / nat_rate)
@printf("  multi-eval   treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n", tw_multi, nat_rate, tw_multi / nat_rate)
@printf("  sorted-eval  treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n", tw_sorted, nat_rate, tw_sorted / nat_rate)
for (name, size, conv, relmax, err, single, multi, srt) in baselines
    if conv
        @printf("  %s (%s, max rel err %.3e)  single %.2f  multi %.2f  sorted %.2f Mevals/s\n", name, size, err, single, multi, srt)
    else
        @printf("  %s (%s, max rel err %.3e)  not converged, no speed claimed\n", name, size, err)
    end
end

yaml_path = get(ENV, "TREEWEAVE_BENCH_YAML", "")
if !isempty(yaml_path)
    open(yaml_path, "w") do io
        @printf(io, "language: \"julia\"\n")
        @printf(io, "domain: [%.17e, %.17e]\n", a, b)
        @printf(io, "tol: %.17e\n", 1e-10)
        @printf(io, "n_pts: %d\n", n)
        @printf(io, "converged: %s\n", tw_conv ? "true" : "false")
        @printf(io, "relmax_err: %.17e\n", tw_relmax)
        @printf(io, "max_rel_err: %.17e\n", max_rel)
        # a row that misses tol publishes no rate or ratio in the YAML
        rate(x) = tw_conv ? x : NaN
        emit_block(io, "single_eval", rate(tw_single), rate(nat_rate))
        emit_block(io, "multi_eval",  rate(tw_multi),  rate(nat_rate))
        emit_block(io, "sorted_eval", rate(tw_sorted), rate(nat_rate))
        println(io, "interp:")
        for (name, size, conv, relmax, err, single, multi, srt) in baselines
            @printf(io, "  - name: \"%s\"\n    size: \"%s\"\n", name, size)
            @printf(io, "    converged: %s\n", conv ? "true" : "false")
            @printf(io, "    relmax_err: %.17e\n    max_rel_err: %.17e\n", relmax, err)
            @printf(io, "    single_eval: %.17e\n", single)
            @printf(io, "    multi_eval: %.17e\n    sorted_eval: %.17e\n", multi, srt)
        end
    end
end
