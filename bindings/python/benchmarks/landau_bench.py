"""landau_bench.py: treeweave vs a fair brute-force Landau-density eval.

See benchmarks/landau_bench.cpp for the rationale. phi(x) is the classic Landau
density p(x) = (1/pi) int_0^inf exp(-t ln t - x t) sin(pi t) dt, fixed by a
15001-node trapezoid in u = ln t on [-22, 8] and smooth on [-2.5, 60]: fit once,
eval the interpolant. Times single/multi/sorted; the native rate is sampled over
n_native and reused. The interpolator baselines are numpy Chebyshev,
numpy.interp (a linear lookup table) and SciPy splines, plus SciPy's own
landau.pdf as a third-party optimized dependency.
TREEWEAVE_BENCH_YAML=path emits YAML.
"""

import os
import time

import numpy as np
from scipy.interpolate import CubicSpline, make_interp_spline

try:
    from scipy.stats import landau
except ImportError:
    # scipy.stats.landau is missing in older SciPy; only its baseline goes.
    landau = None

import treeweave

a, b = -2.5, 60.0

# Fair baseline: direct quadrature of the classic Landau density
#   phi(x) = (1/pi) int_0^inf exp(-t ln t - x t) sin(pi t) dt
# (CERNLIB DENLAN / TMath::Landau convention). The substitution t = exp(u) turns
# the integral into a fixed trapezoid grid in u: the integrand decays
# doubly-exponentially at both ends, so [U0, U1] covers it for every x in
# [a, b], and the x-free factor is tabulated once. No adaptive branch, so the
# same smooth sum is both the timed native rate and the fit target.
U0 = -22.0
U1 = 8.0
H = 0.002
PANELS = 15_000

# Precompute the 15001 quadrature nodes once; only the x-dependent exponent is
# recomputed per call.
_U = U0 + H * np.arange(0, PANELS + 1)  # 15001 nodes
_T = np.exp(_U)
_HW = np.full(PANELS + 1, H)
_HW[0] = _HW[-1] = 0.5 * H
_W = _HW * _T * np.sin(np.pi * _T)  # trapezoid weight * t * sin(pi t)
_AMP = -_T * _U  # x-free part of the exponent

# The vectorized fit call forms a (chunk x 15001) float64 matrix; keep that
# array under 64 MB = 64e6 bytes -> < 8e6 elements -> chunk < 534. 512 is safe.
_CHUNK = 512


def landau_naive(x):
    """One x: direct quadrature over the 15001 nodes (the native cost)."""
    return float(np.dot(_W, np.exp(_AMP - x * _T)) / np.pi)


def landau_smooth(x):
    """Vectorized over x, chunked so the x-by-node array stays under 64 MB."""
    x = np.atleast_1d(np.asarray(x, dtype=float))
    out = np.empty_like(x)
    for i in range(0, x.size, _CHUNK):
        xc = x[i : i + _CHUNK]
        mat = np.exp(_AMP[None, :] - xc[:, None] * _T[None, :])
        out[i : i + _CHUNK] = mat @ _W / np.pi
    return out


fn = treeweave.fit(lambda x: float(landau_smooth(x[0])[0]), a, b, tol=1e-10)
print(fn)

n = 1_000_000  # batch / sorted points
n_scalar = 100_000  # scalar-API points
n_native = 256  # brute-force sample (15001-node quadrature each)
rng = np.random.default_rng(7)
xs = rng.uniform(a, b, n)
xs_sorted = np.sort(xs)


def mevals(count, seconds):
    return count / (seconds * 1e6)


xs_native = xs[:n_native]

# --- native rate: brute-force quadrature over the small sample (mode-independent) ---
sink = 0.0
for x in xs_native:  # warm-up
    sink += landau_naive(x)
t0 = time.perf_counter()
for x in xs_native:
    sink += landau_naive(x)
nat_s = time.perf_counter() - t0
assert np.isfinite(sink)
nat_rate = mevals(n_native, nat_s)  # Mevals/s, reused in every mode

# --- single-eval: the scalar API, one point at a time ------------------------
xs_scalar = xs[:n_scalar]
sink = 0.0
for x in xs_scalar:  # warm-up
    sink += fn(float(x))
t0 = time.perf_counter()
for x in xs_scalar:
    sink += fn(float(x))
tw_single_s = time.perf_counter() - t0
assert np.isfinite(sink)

# --- multi-eval: the unsorted batch (in-place, allocation-free) --------------
tw_buf = np.empty(n)
fn(xs, out=tw_buf)  # warm-up
t0 = time.perf_counter()
fn(xs, out=tw_buf)
tw_multi_s = time.perf_counter() - t0
assert np.isfinite(tw_buf.sum())

# --- sorted-eval: the 1-D ascending fast path --------------------------------
fn(xs_sorted, sorted=True, out=tw_buf)  # warm-up
t0 = time.perf_counter()
fn(xs_sorted, sorted=True, out=tw_buf)
tw_sorted_s = time.perf_counter() - t0
assert np.isfinite(tw_buf.sum())

# --- accuracy of every method, treeweave included, on one check sample ------
# The criterion is treeweave's default RelativeMax, max|p - f| <= tol * max|f|;
# the report also prints the pointwise max |p - f| / |f| for every method.
tol = 1e-10
# Shared check set (jobs/dspec/check-spec.md): the stream's first 4096 points
# plus endpoint panels L and R at quarter-octave offsets and a 1e-5 grid P
# around the density peak x_p. Denominator max|f| spans the whole set.
x_p = -0.2228082623792125
_added = [a + 0.1 * pow(2, -0.25 * k) for k in range(93)]
_added += [b - 0.1 * pow(2, -0.25 * k) for k in range(93)]
_added += [x_p + j * 1e-5 for j in range(-1500, 1501)]
xs_check = np.concatenate([xs[:4096], np.array(_added)])
ref_check = landau_smooth(xs_check)


def rel_errors(p):
    err = np.abs(p(xs_check) - ref_check)
    # NaN folds to +inf: np.max propagates NaN.
    err = np.where(np.isnan(err), np.inf, err)
    mrel = err / np.abs(ref_check)
    mrel = np.where(np.isnan(mrel), np.inf, mrel)
    return err.max() / np.abs(ref_check).max(), float(np.max(mrel))


tw_relmax, max_rel = rel_errors(fn)


def time_numpy_api(p):
    """single: the scalar call per point; multi/sorted: one vectorized call."""
    sink = 0.0
    for x in xs_scalar:  # warm-up
        sink += p(float(x))
    t0 = time.perf_counter()
    for x in xs_scalar:
        sink += p(float(x))
    single = mevals(n_scalar, time.perf_counter() - t0)
    assert np.isfinite(sink)
    rates = [single]
    for pts in (xs, xs_sorted):
        p(pts)  # warm-up
        t0 = time.perf_counter()
        y = p(pts)
        rates.append(mevals(n, time.perf_counter() - t0))
        assert np.isfinite(y.sum())
    return rates


baselines = []
# numpy Chebyshev.interpolate: degree-d series from d + 1 Chebyshev nodes. Grow
# the degree by one until it meets tol: the smallest series that does.
for deg in range(2, 1001):
    cheb = np.polynomial.Chebyshev.interpolate(landau_smooth, deg, domain=[a, b])
    crit, max_rel_cheb = rel_errors(cheb)
    if crit <= tol:
        break
# A miss at the cap records the row not converged and claims no speed in the YAML.
baselines.append(
    ("numpy Chebyshev", f"degree {deg}", crit, max_rel_cheb, *time_numpy_api(cheb))
)


# Splines and the linear table on uniform knots: double the knot count from 16
# until the method meets tol.
methods = [
    ("SciPy CubicSpline", CubicSpline),
    ("SciPy quintic B-spline", lambda x, y: make_interp_spline(x, y, k=5)),
    ("numpy.interp", lambda x, y: lambda q: np.interp(q, x, y)),
]
for name, make in methods:
    for knots in (16 << i for i in range(21)):
        kx = np.linspace(a, b, knots)
        p = make(kx, landau_smooth(kx))
        crit, err = rel_errors(p)
        if crit <= tol:
            break
    baselines.append((name, f"{knots} knots", crit, err, *time_numpy_api(p)))

if landau is not None:
    # Third-party optimized dependency: SciPy's own landau.pdf, a fixed reference (no grow loop).
    # loc=0.4515827052894548 scale=1.5707963267948968 (solved from v2_ref.csv reference points: classic phi(x) = landau.pdf(x, loc, scale), max log-residual 1.8e-15)
    _SC_LOC = 0.4515827052894548
    _SC_SCALE = 1.5707963267948968
    _scipy_pdf = lambda x: landau.pdf(x, loc=_SC_LOC, scale=_SC_SCALE)
    scipy_crit, scipy_relmax = rel_errors(_scipy_pdf)
    baselines.append(
        (
            "SciPy stats.landau.pdf",
            f"loc {_SC_LOC}, scale {_SC_SCALE}",
            scipy_crit,
            scipy_relmax,
            *time_numpy_api(_scipy_pdf),
        )
    )
else:
    print(
        "note: this SciPy has no scipy.stats.landau; skipping the SciPy stats.landau.pdf baseline"
    )

# --- throughput (Mevals/s) and speedup per mode ------------------------------
tw_single = mevals(n_scalar, tw_single_s)
tw_multi = mevals(n, tw_multi_s)
tw_sorted = mevals(n, tw_sorted_s)

print(
    f"phi(x) = Landau density (15001-node trapezoid in u=ln t on [{U0}, {U1}]), "
    f"fit on [{a:.1f}, {b:.1f}], relative tol 1e-10"
)
print(f"  max rel err: {max_rel:.3e}")
print(
    f"  single-eval  treeweave {tw_single:.1f}  native {nat_rate:.4f} Mevals/s  speedup {tw_single / nat_rate:.1f}x"
)
print(
    f"  multi-eval   treeweave {tw_multi:.1f}  native {nat_rate:.4f} Mevals/s  speedup {tw_multi / nat_rate:.1f}x"
)
print(
    f"  sorted-eval  treeweave {tw_sorted:.1f}  native {nat_rate:.4f} Mevals/s  speedup {tw_sorted / nat_rate:.1f}x"
)
for name, size, relmax, err, single, multi, srt in baselines:
    print(
        f"  {name} ({size}, max rel err {err:.3e})  single {single:.2f}  multi {multi:.2f}  sorted {srt:.2f} Mevals/s"
    )

# --- machine-readable YAML (optional) ----------------------------------------
# Hand-written (no PyYAML): %.17e carries a '.', so YAML 1.1 reads a float.
yaml_path = os.environ.get("TREEWEAVE_BENCH_YAML")
if yaml_path:

    def rate(x, conv):
        # A row that misses tol claims no speed: NaN rates, converged false.
        return f"{(x if conv else float('nan')):.17e}"

    def yn(conv):
        return "true" if conv else "false"

    tw_conv = tw_relmax <= tol

    def block(name, tw, nat):
        return (
            f"{name}:\n"
            f"  treeweave_mevals_s: {rate(tw, tw_conv)}\n"
            f"  native_mevals_s: {rate(nat, tw_conv)}\n"
            f"  speedup: {rate(tw / nat, tw_conv)}\n"
        )

    doc = (
        'language: "python"\n'
        f"domain: [{a:.17e}, {b:.17e}]\n"
        f"tol: {1e-10:.17e}\n"
        f"n_pts: {n}\n"
        f"relmax_err: {tw_relmax:.17e}\n"
        f"converged: {yn(tw_conv)}\n"
        f"max_rel_err: {max_rel:.17e}\n"
        + block("single_eval", tw_single, nat_rate)
        + block("multi_eval", tw_multi, nat_rate)
        + block("sorted_eval", tw_sorted, nat_rate)
        + "interp:\n"
        + "".join(
            f'  - name: "{name}"\n'
            f'    size: "{size}"\n'
            f"    converged: {yn(relmax <= tol)}\n"
            f"    relmax_err: {relmax:.17e}\n"
            f"    max_rel_err: {err:.17e}\n"
            f"    single_eval: {rate(single, relmax <= tol)}\n"
            f"    multi_eval: {rate(multi, relmax <= tol)}\n"
            f"    sorted_eval: {rate(srt, relmax <= tol)}\n"
            for name, size, relmax, err, single, multi, srt in baselines
        )
    )
    with open(yaml_path, "w") as f:
        f.write(doc)
