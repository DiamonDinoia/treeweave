# Comparison with native interpolators

These results time the Landau density fit on `[-2.5, 60]` at tolerance `1e-10`.
Each number comes from one run of that language's bench on one machine.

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

The benchmark computes this integral with a fixed 15001-node trapezoid sum. One
point costs the full sum, about 0.0032 Mevals/s in C++. A code that calls it a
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

One run of each language's bench on one machine. The unit is Mevals/s (higher
is better). The number in parentheses is the treeweave throughput divided by
the throughput of that method. The
[README](https://github.com/DiamonDinoia/treeweave#benchmarks) has the numbers
of the latest run.

| Language | Method | Size | Single | Batch | Sorted batch |
|---|---|---|---|---|---|
| C | treeweave | tol 1e-10 | 53.6 | 153 | 582 |
| C | GSL gsl_cheb | degree 89 | 5.0 (11×) | 5.0 (31×) | 5.0 (116×) |
| C | GSL cubic spline | 2097152 knots | 1.6 (33×) | 1.4 (107×) | 17.9 (33×) |
| C | GSL linear | 2097152 knots | 1.3 (40×) | 0.9 (178×) | 15.4 (38×) |
| C | baobzi | order 8, tol 1e-09 | 22.1 (2.4×) | 24.2 (6.3×) | 81.3 (7.2×) |
| C++ | treeweave | tol 1e-10 | 69.2 | 31.4 | 239 |
| C++ | Boost.Math chebyshev_transform | degree 89 | 2.1 (33×) | 2.0 (16×) | 2.2 (109×) |
| C++ | Boost.Math cubic B-spline | 8192 knots | 25.3 (2.7×) | 13.9 (2.3×) | 17.0 (14×) |
| C++ | Boost.Math quintic B-spline | 4096 knots | 4.9 (14×) | 5.0 (6.3×) | 4.3 (56×) |
| C++ | Boost.Math landau_distribution | L 0, S pi/2 | 14.4 (4.8×) | 14.7 (2.1×) | 23.8 (10×) |
| Python | treeweave | tol 1e-10 | 9e-02 | 20.1 | 29.7 |
| Python | numpy Chebyshev | degree 89 | 9e-03 (10×) | 0.9 (22×) | 0.9 (32×) |
| Python | SciPy CubicSpline | 16384 knots | 5e-02 (1.9×) | 2.3 (8.7×) | 31.7 (0.94×) |
| Python | SciPy quintic B-spline | 4096 knots | 4e-02 (2.1×) | 0.2 (88×) | 1.7 (17×) |
| Python | numpy.interp | 2097152 knots | 0.3 (0.26×) | 0.6 (35×) | 10.8 (2.8×) |
| Python | SciPy stats.landau.pdf | loc 0.4515827052894548, scale 1.5707963267948968 | 1e-02 (6.9×) | 11.2 (1.8×) | 16.0 (1.9×) |
| Julia | treeweave | tol 1e-10 | 26.7 | 171 | 396 |
| Julia | FastChebInterp.jl | degree 89 | 7.5 (3.5×) | 7.6 (22×) | 8.2 (48×) |
| Julia | Interpolations.jl cubic | 2097152 knots | 18.2 (1.5×) | 45.3 (3.8×) | 69.0 (5.7×) |
| Julia | Interpolations.jl linear | 2097152 knots | 43.8 (0.61×) | 86.4 (2.0×) | 224 (1.8×) |
| Octave | treeweave | tol 1e-10 | 5e-04 | 42.0 | 82.2 |
| Octave | spline | 16384 knots | 6e-04 (0.73×) | 2.9 (15×) | 8.1 (10×) |
| Octave | pchip | 2097152 knots | 4e-05 (12×) | 2.8 (15×) | 11.4 (7.2×) |
| Octave | interp1 linear | 2097152 knots | 3e-05 (13×) | 2.6 (16×) | 14.1 (5.8×) |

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
  They evaluate one point 1.6× faster (43.8 against 26.7 Mevals/s).
- Single-point calls from Python and Octave, where the per-point loop runs in
  the interpreter. `numpy.interp` evaluates one point 3.9× faster (0.35 against
  0.089 Mevals/s), and Octave `spline` 1.4× faster (6.2e-04 against 4.5e-04
  Mevals/s). In Octave one treeweave point also costs more than the direct
  quadrature, at 0.17× its rate.
- Error. The baselines stop below the tolerance (9.4e-14 to 8.0e-11 relative
  to `max|f|`, 2.1e-11 for baobzi). treeweave stops at 9.6e-11 to 9.8e-11
  across the languages. All of them meet `1e-10`.
- One run per method after one warm-up, on one machine. Read the
  ratios to the nearest factor of two. The number of knots can change between
  runs, because 4096 of the check points are random.

## Reproduce

Configure with `TREEWEAVE_BENCH_BASELINES=ON` to build the C and C++
baselines. This option needs Boost, FFTW, GSL and baobzi.

```bash
cmake -S . -B build/bench -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DTREEWEAVE_BUILD_TESTS=OFF -DTREEWEAVE_BUILD_BENCHMARKS=ON \
  -DTREEWEAVE_BENCH_BASELINES=ON -DCMAKE_PREFIX_PATH=/path/to/baobzi-install
cmake --build build/bench --target landau_bench treeweave_c_landau_bench
build/bench/landau_bench
build/bench/treeweave_c_landau_bench
```

The Python, Julia and Octave benchmarks are in
`bindings/python/benchmarks/landau_bench.py`,
`bindings/julia/Treeweave/benchmarks/landau_bench.jl` and
`bindings/matlab/benchmarks/landau_bench.m`. The Python benchmark needs SciPy.
The Julia benchmark needs FastChebInterp.jl and Interpolations.jl. The workflow
`.github/workflows/benchmark-showcase.yml` runs all of them.
