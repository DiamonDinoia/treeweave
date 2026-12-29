# Comparison with native interpolators

These results time the Landau density fit on `[-2.5, 60]` at tolerance `1e-10`.
Every language ran on one GitHub runner (Intel Xeon 6973P-C, 2026-12-29) and
called one build with `-march=native`. Each number is the fastest of 10 passes.

Most languages already have interpolators: Chebyshev series (numpy
`Chebyshev`, FastChebInterp.jl, Boost.Math, GSL), splines (SciPy, Boost.Math,
GSL, Interpolations.jl, `spline` and `pchip` in MATLAB/Octave) and linear lookup
tables (`numpy.interp`, `interp1`). This page compares treeweave with each of
them on one problem, at one accuracy. It also
compares treeweave with [baobzi](https://github.com/flatironinstitute/baobzi),
the library that inspired treeweave.

## The problem

The target is the Landau density, the energy loss distribution of charged
particles:

$$\phi(x) = \frac{1}{\pi} \int_0^\infty e^{-t \ln t - x t} \sin(\pi t)\,dt.$$

The benchmark computes this integral with a fixed 751-node trapezoid sum. One
point costs the full sum, about 0.31 Mevals/s in C++. A code that calls it a
million times per step spends its time in this sum. The usual fix is to fit an
interpolant once and evaluate the interpolant.

## The rules

- Every method fits the same function on the same interval.
- A grown method raises degree, knots, or its own tolerance until it meets the
  error test. The test is `max|p - f| <= 1e-10 * max|f|`, the `RelativeMax`
  criterion of treeweave. Chebyshev methods raise the degree. Splines and lookup
  tables double the number of uniform knots from 16. Boost `chebyshev_transform`
  and baobzi tighten their own tolerance.
- Boost `landau_distribution` and SciPy `stats.landau.pdf` are direct library
  calls. The benchmark evaluates them as they are.
- The benchmark times a grown method only after the method meets the tolerance.
- All error values come from one check set per bench: 4096 random points plus
  3187 fixed probes.
- baobzi gets the order (6 to 16) and tolerance that give its fastest batch.
- "single" times one scalar call per point. For "batch" and "sorted batch", a
  method with a batch entry gets one call on the whole array. treeweave has one
  in every language, and so do the Python, Julia and Octave baselines. The C and
  C++ baselines loop the scalar call, since GSL and Boost.Math have no batch
  entry. In C, baobzi is the only baseline with a batch call.

## Results

The unit is Mevals/s (higher is better). The number in parentheses is the
treeweave throughput divided by the throughput of that method. The
[README](https://github.com/DiamonDinoia/treeweave#benchmarks) has the numbers
of the latest run.

| Language | Method | Size | Single | Batch | Sorted batch |
|---|---|---|---|---|---|
| C | treeweave | tol 1e-10 | 106 | 228 | 755 |
| C | GSL gsl_cheb | degree 89 | 7.4 (14×) | 7.4 (31×) | 7.4 (102×) |
| C | GSL cubic spline | 2097152 knots | 2.6 (41×) | 2.6 (89×) | 36.8 (21×) |
| C | GSL linear | 2097152 knots | 2.6 (41×) | 2.6 (88×) | 37.3 (20×) |
| C | baobzi | order 12, tol 1e-10 | 58.7 (1.8×) | 56.6 (4.0×) | 171 (4.4×) |
| C++ | treeweave | tol 1e-10 | 313 | 215 | 705 |
| C++ | Boost.Math chebyshev_transform | degree 89 | 8.6 (36×) | 8.6 (25×) | 9.1 (77×) |
| C++ | Boost.Math cubic B-spline | 8192 knots | 99.7 (3.1×) | 98.8 (2.2×) | 98.2 (7.2×) |
| C++ | Boost.Math quintic B-spline | 4096 knots | 20.2 (15×) | 20.2 (11×) | 20.3 (35×) |
| C++ | Boost.Math landau_distribution | L 0, S pi/2 | 91.4 (3.4×) | 90.3 (2.4×) | 230 (3.1×) |
| Python | treeweave | tol 1e-10 | 1.5 | 241 | 805 |
| Python | numpy Chebyshev | degree 89 | 7e-02 (21×) | 4.8 (50×) | 4.9 (166×) |
| Python | SciPy CubicSpline | 16384 knots | 0.2 (6.6×) | 10.7 (23×) | 138 (5.8×) |
| Python | SciPy quintic B-spline | 4096 knots | 0.3 (6.0×) | 1.7 (143×) | 13.3 (61×) |
| Python | numpy.interp | 2097152 knots | 0.7 (2.0×) | 2.9 (84×) | 60.7 (13×) |
| Python | SciPy stats.landau.pdf | loc 0.4516, scale 1.5708 | 5e-02 (30×) | 30.1 (8.0×) | 41.3 (19×) |
| Julia | treeweave | tol 1e-10 | 46.1 | 252 | 792 |
| Julia | FastChebInterp.jl | degree 89 | 11.8 (3.9×) | 12.2 (21×) | 12.2 (65×) |
| Julia | Interpolations.jl cubic | 2097152 knots | 76.4 (0.6×) | 37.2 (6.8×) | 92.2 (8.6×) |
| Julia | Interpolations.jl linear | 2097152 knots | 205 (0.22×) | 207 (1.2×) | 370 (2.1×) |
| Octave | treeweave | tol 1e-10 | 2e-03 | 141 | 224 |
| Octave | spline | 16384 knots | 2e-03 (0.84×) | 7.1 (20×) | 16.0 (14×) |
| Octave | pchip | 2097152 knots | 2e-05 (85×) | 2.1 (68×) | 6.8 (33×) |
| Octave | interp1 linear | 2097152 knots | 2e-05 (76×) | 2.3 (61×) | 9.6 (23×) |

C and C++ run the same kernels, so their batch rates agree. One point at a time,
the C++ compiler inlines the evaluation. A C call goes through the shared
library, clears the last error and makes a virtual call.

![Batch throughput against native interpolators](https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/interp_multi.svg)

## Why treeweave is faster

A global Chebyshev series needs degree 89 to reach `1e-10` on this interval.
Each evaluation is a Clenshaw recurrence of 89 dependent steps. treeweave
splits the interval into leaves and fits a polynomial with 6 coefficients on
each leaf. Each evaluation is a leaf lookup and 6 fused multiply-adds: 5 in
Horner form and 1 for the domain map.

Splines and lookup tables reach `1e-10` only with 4,096 to 2,097,152 knots. Each
evaluation first finds the interval of the point. GSL, `numpy.interp` and
`interp1` do a binary search over the knots. For an unsorted point in a
2,097,152-knot table, this search reads an array of 16 MiB, which is larger than
the L2 cache. Interpolations.jl calculates the interval from the uniform
spacing, without a search.

The batch call evaluates many points at once with SIMD. The sorted batch call
also skips the internal sort, so consecutive points stay in the same leaf. The
[performance guide](guides/performance.rst) gives the details.

## Where treeweave is not faster

- Single-point calls from Julia. Each call crosses a C binding, and this
  crossing costs more than the polynomial evaluation. The Interpolations.jl
  interpolators are native Julia code, so the Julia compiler inlines them.
  The linear one evaluates one point 4.5× faster (205 against 46.1 Mevals/s)
  and the cubic one 1.7× faster (76.4 Mevals/s).
- Single-point calls from Octave, where the per-point loop runs in the
  interpreter. `spline` evaluates one point 1.2× faster (1.9e-03 against 1.6e-03
  Mevals/s). One treeweave point also costs more than the direct quadrature, at
  0.02× its rate.
- Error. The baselines stop below the tolerance (8.4e-14 to 8.3e-11 relative
  to `max|f|`, 4.7e-12 for baobzi). treeweave stops at 9.6e-11 to 9.8e-11
  across the languages. All of them meet `1e-10`.
- All numbers come from one shared CI runner. Read the ratios to the nearest
  factor of two. The number of knots can change between runs, because 4096 of
  the check points are random.

## Reproduce

The preset `bench-languages` is the build of the CI run. It needs Boost, FFTW,
GSL, baobzi and the tools of every binding. Turn off a binding with its option,
for example `-DTREEWEAVE_BUILD_MATLAB=OFF`.

```bash
cmake --preset bench-languages -DCMAKE_PREFIX_PATH=/path/to/baobzi-install
cmake --build build/bench-languages --target landau_bench treeweave_c_landau_bench
build/bench-languages/landau_bench
build/bench-languages/treeweave_c_landau_bench
```

The Python, Julia and Octave benchmarks are in
`bindings/python/benchmarks/landau_bench.py`,
`bindings/julia/Treeweave/benchmarks/landau_bench.jl` and
`bindings/matlab/benchmarks/landau_bench.m`. The Python benchmark needs SciPy.
The Julia benchmark needs FastChebInterp.jl and Interpolations.jl. The workflow
`.github/workflows/benchmark-showcase.yml` runs all of them.
