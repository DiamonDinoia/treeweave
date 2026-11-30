// Landau bench (C++): treeweave vs direct quadrature of the classic Landau density; single/batch/sorted.
// Cross-language family member. TREEWEAVE_BENCH_YAML=path emits YAML.

// std::getenv trips MSVC's C4996 "may be unsafe" (fatal under /WX); it is the
// portable, correct call here. Must precede any (transitive) <cstdlib> include.
#ifdef _MSC_VER
#define _CRT_SECURE_NO_WARNINGS
#endif

#include <treeweave/treeweave.hpp>

#ifdef TREEWEAVE_BENCH_BASELINES
#include <boost/math/distributions/landau.hpp>
#include <boost/math/interpolators/cardinal_cubic_b_spline.hpp>
#include <boost/math/interpolators/cardinal_quintic_b_spline.hpp>
#include <boost/math/special_functions/chebyshev_transform.hpp>
#endif

#include <algorithm>
#include <array>
#include <chrono>
#include <cmath>
#include <cstddef>
#include <cstdlib>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numbers>
#include <random>
#include <string>
#include <vector>

namespace {

using clock_type = std::chrono::steady_clock;

auto elapsed_s(clock_type::time_point t0) -> double {
    return std::chrono::duration<double>(clock_type::now() - t0).count();
}

// Fair baseline: direct numerical quadrature of the classic Landau density
//   p(x) = (1/pi) * int_0^inf exp(-t*ln(t) - x*t) * sin(pi*t) dt
// (CERNLIB DENLAN / TMath::Landau convention). The substitution t = exp(u)
// turns the integral into one fixed trapezoid grid in u: the integrand decays
// doubly-exponentially at both ends, so kU0..kU1 covers it for every x in
// [kA, kB], and the x-free factor is tabulated once. No adaptive branch, so
// the same smooth sum is both the timed native rate and the fit target.
constexpr double      kTol    = 1e-10;
constexpr double      kA      = -2.5;
constexpr double      kB      = 60.0;
constexpr double      kU0     = -22.0;
constexpr double      kU1     = 8.0;
constexpr double      kH      = 0.002;
constexpr std::size_t kPanels = 15'000;
constexpr double      kNaN    = std::numeric_limits<double>::quiet_NaN();

struct QuadNode {
    double t;   // exp(u)
    double amp; // -t * ln(t): the x-free part of the exponent
    double w;   // trapezoid weight * t * sin(pi * t)
};

auto quad_nodes() -> const std::vector<QuadNode> & {
    static const std::vector<QuadNode> nodes = [] {
        std::vector<QuadNode> v(kPanels + 1);
        for (std::size_t i = 0; i <= kPanels; ++i) {
            const double u  = kU0 + kH * static_cast<double>(i);
            const double t  = std::exp(u);
            const double hw = (i == 0 || i == kPanels) ? 0.5 * kH : kH;
            v[i]            = {t, -t * u, hw * t * std::sin(std::numbers::pi * t)};
        }
        return v;
    }();
    return nodes;
}

auto landau_naive(double x) -> double {
    double acc = 0.0;
    for (const auto &nd : quad_nodes())
        acc += nd.w * std::exp(nd.amp - x * nd.t);
    return acc / std::numbers::pi;
}

// A native interpolator grown until it meets the tolerance on the check sample,
// then timed with the same protocol as treeweave. Every rate is Mevals/s.
struct Baseline {
    std::string name;
    std::string size;
    double      relmax;
    double      max_rel;
    double      single;
    double      multi;
    double      sorted;
    bool        converged;
};

// {max|p - f| / max|f|, max |p - f| / |f|} over the check sample. The first is
// treeweave's default RelativeMax criterion, so every baseline is grown against
// it; the second is the pointwise error. Both are reported for every method,
// treeweave included. A NaN folds to +inf in both measures: std::max drops a
// NaN operand by position, so one bad point would vanish from the reduction.
auto fold_max(double acc, double v) -> double {
    return std::isnan(v) ? std::numeric_limits<double>::infinity() : std::max(acc, v);
}

auto rel_errors(const auto &f, const std::vector<double> &xs, const std::vector<double> &ref) -> std::array<double, 2> {
    double max_abs = 0.0, max_f = 0.0, max_rel = 0.0;
    for (std::size_t i = 0; i < xs.size(); ++i) {
        const double err = std::abs(f(xs[i]) - ref[i]);
        max_abs          = fold_max(max_abs, err);
        max_f            = std::max(max_f, std::abs(ref[i]));
        max_rel          = fold_max(max_rel, err / std::abs(ref[i]));
    }
    return {max_abs / max_f, max_rel};
}

// A library with only a scalar call: batch and sorted batch loop over it.
auto time_scalar_api(const auto &f, const std::vector<double> &xs, const std::vector<double> &xs_sorted,
                     std::size_t n_scalar) -> std::array<double, 3> {
    volatile double sink = 0.0;
    const auto      rate = [&](const std::vector<double> &pts, std::size_t count) {
        for (std::size_t i = 0; i < count; ++i)
            sink = sink + f(pts[i]); // warm-up (untimed)
        const auto t0 = clock_type::now();
        for (std::size_t i = 0; i < count; ++i)
            sink = sink + f(pts[i]);
        return static_cast<double>(count) / (elapsed_s(t0) * 1e6);
    };
    return {rate(xs, n_scalar), rate(xs, xs.size()), rate(xs_sorted, xs_sorted.size())};
}

} // namespace

int main() {
    // Smooth on [kA, kB] with one interior peak (x ~ -0.22): fit to a relative
    // tolerance (treeweave's default).
    constexpr double   tol = kTol;
    constexpr double   a   = kA;
    constexpr double   b   = kB;
    treeweave::options opts;
    opts.tol_kind = treeweave::TolKind::RelativeMax;
    auto fn       = treeweave::fit(landau_naive, a, b, tol, opts);

    constexpr std::size_t n        = 1'000'000; // batch / sorted points
    constexpr std::size_t n_scalar = 100'000;   // scalar-API points
    constexpr std::size_t n_native = 256;       // brute-force sample (quadrature each)

    std::mt19937                           gen(7);
    std::uniform_real_distribution<double> ds(a, b);
    std::vector<double>                    xs(n);
    for (auto &x : xs)
        x = ds(gen);

    // Accuracy of every method, treeweave included, on one shared check set:
    // the first n_check stream points plus added probes. L and R land 0.37h to
    // 0.44h inside each first knot interval for every knot count, where spline
    // end conditions lose accuracy; P samples the pchip peak-error bump at x_p.
    constexpr std::size_t n_check = 4096;
    constexpr double      kXp     = -0.2228082623792125;
    std::vector<double>   xs_check(xs.begin(), xs.begin() + n_check);
    for (int k = 0; k <= 92; ++k) {
        const double off = 0.1 * std::pow(2.0, -0.25 * k);
        xs_check.push_back(a + off);
        xs_check.push_back(b - off);
    }
    for (int j = -1500; j <= 1500; ++j)
        xs_check.push_back(kXp + j * 1e-5);
    std::vector<double> ref_check(xs_check.size());
    for (std::size_t i = 0; i < xs_check.size(); ++i)
        ref_check[i] = landau_naive(xs_check[i]);
    const auto   tw_err  = rel_errors([&](double x) { return fn(x); }, xs_check, ref_check);
    const double max_rel = tw_err[1];

    volatile double     sink = 0.0; // anti-DCE sink for every timed loop
    std::vector<double> out(n);

    for (std::size_t i = 0; i < n_native; ++i)
        sink = sink + landau_naive(xs[i]); // warm-up (untimed)
    auto t0 = clock_type::now();
    for (std::size_t i = 0; i < n_native; ++i)
        sink = sink + landau_naive(xs[i]);
    const double nat_s    = elapsed_s(t0);
    const double nat_rate = n_native / (nat_s * 1e6); // Mevals/s, all modes

    for (std::size_t i = 0; i < n_scalar; ++i)
        sink = sink + fn(xs[i]); // warm-up (untimed)
    t0 = clock_type::now();
    for (std::size_t i = 0; i < n_scalar; ++i)
        sink = sink + fn(xs[i]);
    const double tw_single_s = elapsed_s(t0);

    fn(xs.data(), out.data(), n); // warm-up (untimed)
    sink = out[0];
    t0   = clock_type::now();
    fn(xs.data(), out.data(), n);
    const double tw_multi_s = elapsed_s(t0);
    sink                    = out[0];

    std::vector<double> xs_sorted(xs);
    std::sort(xs_sorted.begin(), xs_sorted.end());

    fn.sorted(xs_sorted.data(), out.data(), n); // warm-up (untimed)
    sink = out[0];
    t0   = clock_type::now();
    fn.sorted(xs_sorted.data(), out.data(), n);
    const double tw_sorted_s = elapsed_s(t0);
    sink                     = out[0];

    std::vector<Baseline> baselines;
#ifdef TREEWEAVE_BENCH_BASELINES
    {
        // Boost.Math chebyshev_transform: FFT-based Chebyshev series, refined
        // until the coefficient tail falls below its tol. Tighten tol by 10x
        // until the series meets the requested relative tolerance.
        for (double cheb_tol = tol;; cheb_tol /= 10) {
            const boost::math::chebyshev_transform<double> cheb(landau_naive, a, b, cheb_tol);
            const auto                                     err  = rel_errors(cheb, xs_check, ref_check);
            const bool                                     conv = err[0] <= tol;
            if (conv || cheb_tol < 1e-15) {
                // Cap miss: record the size reached, claim no speed, continue.
                const auto r =
                    conv ? time_scalar_api(cheb, xs, xs_sorted, n_scalar) : std::array<double, 3>{kNaN, kNaN, kNaN};
                baselines.push_back({"Boost.Math chebyshev_transform",
                                     "degree " + std::to_string(cheb.coefficients().size() - 1), err[0], err[1], r[0],
                                     r[1], r[2], conv});
                break;
            }
        }

        // Boost.Math cardinal B-splines on uniform knots: double the knot count
        // from 16 until the spline meets tol. Default end conditions (Boost
        // estimates the end derivatives from the data).
        constexpr std::size_t kKnotCap   = std::size_t{1} << 24;
        const auto            grow_knots = [&](const std::string &name, const auto &make) {
            for (std::size_t knots = 16; knots <= kKnotCap; knots *= 2) {
                const double        h = (b - a) / static_cast<double>(knots - 1);
                std::vector<double> y(knots);
                for (std::size_t i = 0; i < knots; ++i)
                    y[i] = landau_naive(a + h * static_cast<double>(i));
                const auto spline = make(y, h);
                const auto err    = rel_errors(spline, xs_check, ref_check);
                const bool conv   = err[0] <= tol;
                if (conv || knots == kKnotCap) {
                    // Cap miss: record the size reached, claim no speed, continue.
                    const auto r = conv ? time_scalar_api(spline, xs, xs_sorted, n_scalar)
                                        : std::array<double, 3>{kNaN, kNaN, kNaN};
                    baselines.push_back(
                        {name, std::to_string(knots) + " knots", err[0], err[1], r[0], r[1], r[2], conv});
                    return;
                }
            }
        };
        grow_knots("Boost.Math cubic B-spline", [&](const std::vector<double> &y, double h) {
            return boost::math::interpolators::cardinal_cubic_b_spline<double>(y.data(), y.size(), a, h);
        });
        grow_knots("Boost.Math quintic B-spline", [&](const std::vector<double> &y, double h) {
            return boost::math::interpolators::cardinal_quintic_b_spline<double>(y, a, h);
        });

        // L = 0, S = pi/2 make pdf(landau_distribution(L, S), x) equal the classic phi(x) above (solved from the
        // mpmath reference points, max normalized error 3.1e-16).
        const boost::math::landau_distribution<double> landau(0.0, std::numbers::pi / 2.0);
        {
            const auto boost_pdf = [&landau](double x) { return boost::math::pdf(landau, x); };
            const auto err       = rel_errors(boost_pdf, xs_check, ref_check);
            const auto r         = time_scalar_api(boost_pdf, xs, xs_sorted, n_scalar);
            baselines.push_back(
                {"Boost.Math landau_distribution", "L 0, S pi/2", err[0], err[1], r[0], r[1], r[2], err[0] <= tol});
        }
    }
#endif

    const double tw_single = n_scalar / (tw_single_s * 1e6);
    const double tw_multi  = n / (tw_multi_s * 1e6);
    const double tw_sorted = n / (tw_sorted_s * 1e6);

    std::cout << "landau(x) = (1/pi) * int_0^inf exp(-t ln t - x t) sin(pi t) dt (" << quad_nodes().size()
              << "-node fixed trapezoid), fit on [" << a << ", " << b << "], relative tol " << tol << "\n"
              << "  max rel err: " << max_rel << "\n"
              << "  single-eval  treeweave " << tw_single << "  native " << nat_rate << " Mevals/s  speedup "
              << tw_single / nat_rate << "x\n"
              << "  multi-eval   treeweave " << tw_multi << "  native " << nat_rate << " Mevals/s  speedup "
              << tw_multi / nat_rate << "x\n"
              << "  sorted-eval  treeweave " << tw_sorted << "  native " << nat_rate << " Mevals/s  speedup "
              << tw_sorted / nat_rate << "x\n";
    for (const auto &bl : baselines)
        std::cout << "  " << bl.name << " (" << bl.size << ", max rel err " << bl.max_rel << ")  single " << bl.single
                  << "  multi " << bl.multi << "  sorted " << bl.sorted << " Mevals/s\n";

    if (const char *yaml_path = std::getenv("TREEWEAVE_BENCH_YAML")) {
        std::ofstream y(yaml_path);
        if (!y) {
            std::cerr << "could not open TREEWEAVE_BENCH_YAML path: " << yaml_path << "\n";
            return 1;
        }
        // std::scientific => every float carries a '.', so YAML 1.1 reads a float.
        y << std::scientific << std::setprecision(17);
        const bool tw_conv = tw_err[0] <= tol;
        // A row that missed tol publishes no rate and no ratio: its YAML rate
        // fields are NaN. It still prints its rates to stdout above.
        const auto rate  = [&](bool ok, double r) { return ok ? r : kNaN; };
        const auto block = [&](const char *name, double tw, double nat) {
            y << name << ":\n"
              << "  treeweave_mevals_s: " << rate(tw_conv, tw) << "\n"
              << "  native_mevals_s: " << rate(tw_conv, nat) << "\n"
              << "  speedup: " << rate(tw_conv, tw / nat) << "\n";
        };
        y << "language: \"c++\"\n"
          << "domain: [" << a << ", " << b << "]\n"
          << "tol: " << tol << "\n"
          << "n_pts: " << n << "\n"
          << "converged: " << (tw_conv ? "true" : "false") << "\n"
          << "relmax_err: " << tw_err[0] << "\n"
          << "max_rel_err: " << max_rel << "\n";
        block("single_eval", tw_single, nat_rate);
        block("multi_eval", tw_multi, nat_rate);
        block("sorted_eval", tw_sorted, nat_rate);
        if (!baselines.empty())
            y << "interp:\n";
        for (const auto &bl : baselines)
            y << "  - name: \"" << bl.name << "\"\n"
              << "    size: \"" << bl.size << "\"\n"
              << "    converged: " << (bl.converged ? "true" : "false") << "\n"
              << "    relmax_err: " << bl.relmax << "\n"
              << "    max_rel_err: " << bl.max_rel << "\n"
              << "    single_eval: " << rate(bl.converged, bl.single) << "\n"
              << "    multi_eval: " << rate(bl.converged, bl.multi) << "\n"
              << "    sorted_eval: " << rate(bl.converged, bl.sorted) << "\n";
    }

    // Same criterion as the YAML publication: a fit that misses the RelativeMax
    // tolerance is not a passing run.
    return (tw_err[0] <= tol && max_rel < 1e-7) ? 0 : 1;
}
