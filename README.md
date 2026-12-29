# treeweave

[![CI](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/ci.yml?branch=main&label=CI)](https://github.com/DiamonDinoia/treeweave/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/DiamonDinoia/treeweave/branch/main/graph/badge.svg)](https://codecov.io/gh/DiamonDinoia/treeweave)
[![docs](https://img.shields.io/badge/docs-treeweave-1f6feb.svg)](https://diamondinoia.github.io/treeweave/)
[![PyPI](https://img.shields.io/pypi/v/treeweave)](https://pypi.org/project/treeweave/)
[![npm](https://img.shields.io/npm/v/%40flatironinstitute%2Ftreeweave)](https://www.npmjs.com/package/@flatironinstitute/treeweave)
[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD_3--Clause-blue.svg)](LICENSE)
[![C++20](https://img.shields.io/badge/C%2B%2B-20-blue.svg)](https://en.cppreference.com/w/cpp/20)

[![Python](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/python.yml?branch=main&label=Python)](https://github.com/DiamonDinoia/treeweave/actions/workflows/python.yml)
[![Julia](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/julia.yml?branch=main&label=Julia)](https://github.com/DiamonDinoia/treeweave/actions/workflows/julia.yml)
[![Fortran](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/fortran.yml?branch=main&label=Fortran)](https://github.com/DiamonDinoia/treeweave/actions/workflows/fortran.yml)
[![Octave](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/octave.yml?branch=main&label=Octave)](https://github.com/DiamonDinoia/treeweave/actions/workflows/octave.yml)
[![JavaScript](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/js.yml?branch=main&label=JS%2FWASM)](https://github.com/DiamonDinoia/treeweave/actions/workflows/js.yml)
[![MATLAB](https://img.shields.io/github/actions/workflow/status/DiamonDinoia/treeweave/matlab.yml?branch=main&label=MATLAB)](https://github.com/DiamonDinoia/treeweave/actions/workflows/matlab.yml)

[![Landau density fit: the panels split as the requested digits go up](https://raw.githubusercontent.com/DiamonDinoia/treeweave/main/docs/_static/fitdemo/fitdemo.svg)](https://diamondinoia.github.io/treeweave/guides/fit_demo.html)
The fit adds panels as the requested digits go up. Click the image for the live demo.

Treeweave accelerates the evaluation of mathematical functions, i.e equations. 

It does so by means of a panelized adaptive, polynomial fit. Which results in fast evaluations, taking only a handful of nanoseconds. 

It is internally optimized and vectorized and offers a simple API. Some languages require changing at most 3 lines. 

It works in C++, C, Python, Julia, MATLAB/Octave, Fortran, or JS. In most cases, it can be installed by means of the language package manager. 
## What it solves

Functions in the mathematical sense can be expensive to evaluate. For example, typical targets a user can fit are special functions and implicit equations that science and engineering codes call in inner loops:
- Bessel and Hankel functions, for waves in cylinders and for scattering.
- The error function, for diffusion and normal statistics.
- The Landau distribution, for the energy loss of charged particles in detectors.
- The Voigt profile, for spectral line shapes.
- Fermi-Dirac integrals, for carrier densities in semiconductors.
- The solution of Kepler's equation at a fixed eccentricity, for orbit propagation.
- The Colebrook friction factor at a fixed relative roughness, for pressure loss in pipe flow.

For smooth functions, integration is seamless and it only requires 3 lines of code! Though, non smooth functions require extra work to be accelerated with treeweave. As adaptive fit on singularities usually fails.

The benchmarks fit the Landau density, whose naive form is a numerical integral, and compare treeweave against that baseline. CI writes the current numbers into the summary below. The [comparison page](https://diamondinoia.github.io/treeweave/comparison.html) has the rules and the full table.

<!-- bench-summary -->
Grown baselines are grown to the same tolerance. Direct library calls (Boost, SciPy) are evaluated as they are. Against 18 native baselines in 5 languages, treeweave's throughput is 1.2× to 143× theirs in batch. The ratio is 2.1× to 166× on sorted batches and 0.22× to 85× one point at a time. Against baobzi, the library that inspired treeweave, from C: 4.0× in batch, 4.4× on sorted batches, 1.8× one point at a time. The benchmark-showcase CI workflow measures every language on one runner (Intel(R) Xeon(R) 6973P-C); see [Benchmarks](#benchmarks).
<!-- /bench-summary -->

## Benchmarks

Each chart fits the Landau density on `[-2.5, 60]` with treeweave and compares it against a naive baseline. The baseline computes each value by quadrature of the Landau integral. The fit keeps its error below `1e-10` times the peak of the density. Bars are Mevals/s on a log scale; higher is better.

CTest runs the C Landau benchmark at a smoke size; the full benchmark is the `treeweave_c_landau_bench` binary, run directly from the build directory.

### Single eval

![Landau density single-eval throughput](https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/throughput_single.svg)

### Batch

![Landau density batch throughput](https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/throughput_multi.svg)

### Sorted batch

![Landau density sorted-batch throughput](https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/throughput_sorted.svg)

### Native interpolators

Each language's own interpolator fits the same function: numpy `Chebyshev.interpolate` (Python), FastChebInterp.jl (Julia), Boost.Math `chebyshev_transform` (C++), GSL `gsl_cheb` (C), and `spline`/`ppval` (Octave). The C row also has baobzi, the library that inspired treeweave, at the order (6 to 16) and tolerance that give its fastest batch. A grown method raises degree, knots, or its own tolerance until it meets `max|p - f| <= 1e-10 * max|f|`, treeweave's default criterion. Only then does the benchmark time it. The direct library calls (Boost.Math `landau_distribution`, SciPy `stats.landau.pdf`) are evaluated as they are. Each bench checks every row, treeweave included, on one check set of 4096 random points plus 3187 fixed probes. The number in parentheses is treeweave's throughput divided by that method's throughput. Fortran and JS have no baseline.


![Landau density batch throughput against native interpolators](https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/interp_multi.svg)

See the [performance guide](https://diamondinoia.github.io/treeweave/guides/performance.html) for throughput and latency details.

## When fit throws

A singularity inside the domain or on its boundary can stop convergence and make `fit` throw `MaxDepthExceeded` or `MemoryBudgetExceeded`.
Typical cases are `sqrt` or `log` at an endpoint, and a kink or pole inside the domain.
In those cases, you can:
- Shrink the domain to stay away from the singularity.
- Subtract or factor out the singular part and fit the smooth remainder.
- Set `allow_max_depth_leaves = true` to accept best-effort leaves, then inspect `non_converged_panels()`.

## Examples and install

### Python

```python
import math
import treeweave

def zeta(s):
    return sum(math.pow(k, -s[0]) for k in range(1, 1001))

approx = treeweave.fit(zeta, 2.0, 10.0, tol=1e-10)
print(approx(3.5))
```

Omit the callable and `fit` becomes a decorator, the `functools.cache` spelling:

```python
@treeweave.fit(2.0, 10.0, tol=1e-10)
def zeta(s):
    return sum(math.pow(k, -s[0]) for k in range(1, 1001))

print(zeta(3.5))          # evaluates the approximation
```

Install:

```bash
pip install treeweave
```

[Python guide](https://diamondinoia.github.io/treeweave/guides/python.html)

### C++

```cpp
#include <treeweave/treeweave.hpp>
#include <cmath>
#include <iostream>

int main() {
    auto zeta = [](double s) {
        double y = 0.0;
        for (int k = 1; k <= 1000; ++k)
            y += std::pow(k, -s);
        return y;
    };

    auto approx = treeweave::fit(zeta, 2.0, 10.0, 1e-10);
    std::cout << approx(3.5) << "\n";
}
```

See [CMake](#cmake) below for the `FetchContent`/CPM snippet, or download `treeweave-cxx-headers.tar.gz` from
[Releases](https://github.com/DiamonDinoia/treeweave/releases) and compile with
`-std=c++20 -Iinclude`. Note: `treeweave::treeweave` exists in FetchContent/CPM (and
tree-level `add_subdirectory`) builds; the *installed* export provides
`treeweave::treeweave_c` / `treeweave::treeweave_c_static` for the C API plus the
consolidated header tree for header-only C++ use.

[C++ guide](https://diamondinoia.github.io/treeweave/guides/cpp.html)

### C

```c
#include <math.h>
#include <stdio.h>
#include <treeweave.h>

static void kernel(const double *x, double *y, void *ctx) {
    (void)ctx;
    y[0] = 0.0;
    for (int k = 1; k <= 1000; ++k)
        y[0] += pow((double)k, -x[0]);
}

int main(void) {
    double a = 2.0, b = 10.0;
    treeweave_t f = treeweave_fit(kernel, 1, 1, &a, &b, 1e-10, NULL, NULL);
    printf("%g\n", treeweave_eval_1d(f, 3.5));
    treeweave_free(f);
}
```

Install the C ABI tarball directly:

```bash
VER=stable
PLATFORM=linux-x86_64
URL="https://github.com/DiamonDinoia/treeweave/releases/download/${VER}/treeweave-${VER}-${PLATFORM}.tar.gz"
curl -fLO "$URL" || wget "$URL"
tar xzf "treeweave-${VER}-${PLATFORM}.tar.gz"
gcc example.c -Iinclude -Llib -ltreeweave_c -lm -o example
LD_LIBRARY_PATH=lib ./example
```

[C guide](https://diamondinoia.github.io/treeweave/guides/c.html)

### Julia

```julia
using Treeweave

zeta(s) = sum(k -> k^(-s), 1:1000)
approx = fit(zeta, 2.0, 10.0, 1e-10)
println(approx(3.5))
```

`fit` takes the callable first, so a `do` block fits a function written on the
spot: `approx = fit(2.0, 10.0, 1e-10) do s ... end`.

Install:

```julia
using Pkg
Pkg.add(url="https://github.com/DiamonDinoia/treeweave",
        subdir="bindings/julia/Treeweave")
```

[Julia guide](https://diamondinoia.github.io/treeweave/guides/julia.html)

<a id="matlab"></a>
<a id="octave"></a>

### MATLAB / Octave

```matlab
zeta = @(x) sum((1:1000) .^ (-x(1)));
approx = treeweave(zeta, 2, 10, 1e-10);   % dim and out_dim are inferred
disp(approx(3.5));
delete(approx);
```

Install for MATLAB, with [mip](https://mip.sh/), from the [`mip-org/labs`](https://github.com/mip-org/mip-labs) channel:

```matlab
mip install --channel mip-org/labs treeweave
mip load treeweave
```

Or download the MATLAB bundle directly:

```bash
VER=stable
PLATFORM=linux-x64
URL="https://github.com/DiamonDinoia/treeweave/releases/download/${VER}/treeweave-matlab-${VER}-${PLATFORM}.tar.gz"
curl -fLO "$URL" || wget "$URL"
tar xzf "treeweave-matlab-${VER}-${PLATFORM}.tar.gz"
```

```matlab
addpath('treeweave-matlab-<version>-<platform>')
```

Other platforms use the matching `treeweave-matlab-<version>-<platform>` asset from
[Releases](https://github.com/DiamonDinoia/treeweave/releases).

The archive unpacks to one folder; `addpath` the folder it extracts.

Install for Octave, from source:

```bash
VER=stable
URL="https://github.com/DiamonDinoia/treeweave/archive/refs/tags/${VER}.tar.gz"
curl -fL "$URL" -o "treeweave-${VER}-source.tar.gz" || wget -O "treeweave-${VER}-source.tar.gz" "$URL"
tar xzf "treeweave-${VER}-source.tar.gz"
cd "treeweave-${VER}"
cmake --preset bindings-octave
cmake --build build/bindings-octave -j
```

[MATLAB/Octave guide](https://diamondinoia.github.io/treeweave/guides/matlab.html)

### Fortran

```fortran
subroutine kernel(x, y, context) bind(C)
    use, intrinsic :: iso_c_binding
    real(c_double), intent(in)  :: x(*)
    real(c_double), intent(out) :: y(*)
    type(c_ptr), value          :: context
    integer :: k
    y(1) = 0.0_c_double
    do k = 1, 1000
        y(1) = y(1) + real(k, c_double) ** (-x(1))
    end do
end subroutine kernel

program example
use, intrinsic :: iso_c_binding
use treeweave

interface
    subroutine kernel(x, y, context) bind(C)
        use, intrinsic :: iso_c_binding
        real(c_double), intent(in)  :: x(*)
        real(c_double), intent(out) :: y(*)
        type(c_ptr), value          :: context
    end subroutine kernel
end interface

real(c_double) :: a(1) = [2.0_c_double], b(1) = [10.0_c_double]
real(c_double) :: x(1) = [3.5_c_double], y(1)
type(c_ptr) :: h

h = treeweave_fit(c_funloc(kernel), 1_c_int, 1_c_int, a, b, &
                  1.0e-10_c_double, c_null_ptr, c_null_ptr)
y = treeweave_eval(h, x)
print *, y(1)
h = treeweave_free(h)
end program example
```

Install:

```bash
cmake --preset bindings-fortran
cmake --build build/bindings-fortran -j
```

[Fortran guide](https://diamondinoia.github.io/treeweave/guides/fortran.html)

### JavaScript / TypeScript

```js
import { Treeweave } from "@flatironinstitute/treeweave";

function zeta(x) {
    let y = 0.0;
    for (let k = 1; k <= 1000; ++k) y += Math.pow(k, -x[0]);
    return y;
}

const approx = await Treeweave.fit(zeta, 2.0, 10.0, 1e-10);
console.log(approx.eval(3.5));
approx.free();
```

Install:

```bash
npm install @flatironinstitute/treeweave
```

[npm package](https://www.npmjs.com/package/@flatironinstitute/treeweave)

Source builds, release channels, and package details are in the [install guide](https://diamondinoia.github.io/treeweave/install.html).

## The contract

- The domain `[a, b)` is fitted; `[a, b]` is evaluated. Points outside, `NaN`, or infinite input return `NaN`.
- With the default `TolKind::RelativeMax`, `tol` is relative to the largest `|f|` over the domain, so zeros of `f` fit. `options::tol_kind` selects absolute, L2, or tail norms instead; L2 is per panel. Among the tail kinds, only `RelativeTail` scales `tol` by the panel's largest coefficient; `AbsoluteTail` compares the tail directly with `tol`. Exception: `RelativeTail` with a fit of 1 or 2 coefficients falls back to sampled `RelativeMax` scaled by the running domain-wide max|f|, since the tail is then the whole polynomial.
- Unmet tolerance throws `MaxDepthExceeded` or `MemoryBudgetExceeded`, by default, and never returns a silent bad fit. The opt-in `allow_max_depth_leaves = true` is the exception: it keeps unconverged leaves and lists them in `non_converged_panels()`.
- The fitted object is immutable and thread-safe.

## CMake

For C++, CPM is enough:

```cmake
CPMAddPackage(NAME treeweave GITHUB_REPOSITORY DiamonDinoia/treeweave GIT_TAG stable)
add_executable(my_app example.cpp)
target_link_libraries(my_app PRIVATE treeweave::treeweave)
```

With `FetchContent`:

```cmake
include(FetchContent)
FetchContent_Declare(
    treeweave
    GIT_REPOSITORY https://github.com/DiamonDinoia/treeweave.git
    GIT_TAG stable # or any other release tag
)

FetchContent_MakeAvailable(treeweave)
add_executable(my_app example.cpp)
target_link_libraries(my_app PRIVATE treeweave::treeweave)
```

For this repo, prefer `cmake --preset <name>`:

| Preset | What it sets |
| --- | --- |
| `dev-release` | `Release`, `TREEWEAVE_ARCH=native`; examples/tests use top-level defaults. |
| `dev-debug` | `Debug`, `-Og -g`, `TREEWEAVE_ARCH=native`. |
| `bindings-matlab` | `TREEWEAVE_BUILD_MATLAB=ON`; examples/tests off via `lib-release`. |
| `bindings-octave` | Same CMake options as `bindings-matlab`; intended for `mkoctfile`/Octave builds. |
| `bindings-fortran` | `TREEWEAVE_BUILD_FORTRAN=ON`; examples/tests off via `lib-release`. |
| `multiarch` | `TREEWEAVE_C_MULTIARCH=ON`, `TREEWEAVE_ARCH=x86-64`; examples off. |

Advanced options:

| Option | Default | Use |
| --- | --- | --- |
| `TREEWEAVE_BUILD_C_API` | `ON` | Build `treeweave::treeweave_c` and `treeweave::treeweave_c_static`. |
| `TREEWEAVE_C_MULTIARCH` | `OFF` | Build the C ABI with runtime ISA dispatch when supported. |
| `TREEWEAVE_BUILD_EXAMPLES` | top-level only | Build examples. |
| `TREEWEAVE_BUILD_TESTS` | top-level only | Build tests. |
| `TREEWEAVE_BUILD_PYTHON` | `OFF` | Build/register the Python binding test path. |
| `TREEWEAVE_BUILD_JULIA` | `OFF` | Register the Julia binding test path. |
| `TREEWEAVE_BUILD_MATLAB` | `OFF` | Build MATLAB/Octave MEX. |
| `TREEWEAVE_BUILD_FORTRAN` | `OFF` | Build Fortran module, example, and tests. |
| `TREEWEAVE_BUILD_JS` | `OFF` | Build JavaScript/TypeScript native or WASM binding. |

Targets by language:

| Language | CMake target | Notes |
| --- | --- | --- |
| C++ | `treeweave::treeweave` | Header/interface target for `#include <treeweave/treeweave.hpp>`. |
| C | `treeweave::treeweave_c` | Shared C ABI, enabled by `TREEWEAVE_BUILD_C_API=ON`. |
| C | `treeweave::treeweave_c_static` | Static C ABI, enabled by `TREEWEAVE_BUILD_C_API=ON`. |
| Fortran | `treeweave_fortran` | Local target when `TREEWEAVE_BUILD_FORTRAN=ON`. |

## Acknowledgements

treeweave is inspired by [baobzi](https://github.com/flatironinstitute/baobzi) by Robert Blackwell (Flatiron Institute).
Thank you Robert! treeweave rebuilds the fit/eval pipeline on [polyfit](https://github.com/DiamonDinoia/polyfit) and [POET](https://github.com/DiamonDinoia/POET), and adds the multi-language C ABI. See [`NOTICE`](NOTICE).

For numerical background, see Alex Barnett's talk [What everyone should know about function approximation](https://users.flatironinstitute.org/~ahb/talks/fwam25.pdf) (FWAM7, Flatiron Institute, 2025), and Marco Barbone's [Practical HPC NUFFTs](https://diamondinoia.com/talks/practical-hpc-nuffts/index.html#1).

## License

BSD-3-Clause. See [`LICENSE`](LICENSE).
