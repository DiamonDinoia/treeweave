/* Landau bench (C ABI): treeweave vs direct quadrature of the classic Landau density; times
 * single/batch/sorted modes. TREEWEAVE_BENCH_YAML=path emits YAML.
 * TREEWEAVE_BENCH_SMOKE=1 runs the ctest smoke size (small samples, bounded
 * baseline growth); the bare binary is the full benchmark the README names. */

#include <assert.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#include <treeweave.h>

#ifdef TREEWEAVE_BENCH_BASELINES
#include <baobzi.h>
#include <gsl/gsl_chebyshev.h>
#include <gsl/gsl_spline.h>
#endif

/* Fair baseline: direct numerical quadrature of the classic Landau density
 *   p(x) = (1/pi) * int_0^inf exp(-t*ln(t) - x*t) * sin(pi*t) dt
 * (CERNLIB DENLAN / TMath::Landau convention). The substitution t = exp(u)
 * turns the integral into one fixed trapezoid grid in u: the integrand decays
 * doubly-exponentially at both ends, so LANDAU_U0..LANDAU_U1 covers it for
 * every x in [a, b] below, and the x-free factor is tabulated once. No
 * adaptive branch, so the same smooth sum is both the timed native rate and
 * fit target. Matches landau_bench.cpp in this directory node for node. */
#define LANDAU_U0 (-22.0)
#define LANDAU_U1 8.0
#define LANDAU_H 0.04
#define LANDAU_PANELS 750
#define LANDAU_PI 3.14159265358979323846

typedef struct {
    double t;   /* exp(u) */
    double amp; /* -t * ln(t): the x-free part of the exponent */
    double w;   /* trapezoid weight * t * sin(pi * t) */
} quad_node_t;

static quad_node_t quad_nodes[LANDAU_PANELS + 1];

static void build_quad_nodes(void) {
    for (size_t i = 0; i <= LANDAU_PANELS; ++i) {
        const double u    = LANDAU_U0 + LANDAU_H * (double)i;
        const double t    = exp(u);
        const double hw   = (i == 0 || i == LANDAU_PANELS) ? 0.5 * LANDAU_H : LANDAU_H;
        quad_nodes[i].t   = t;
        quad_nodes[i].amp = -t * u;
        quad_nodes[i].w   = hw * t * sin(LANDAU_PI * t);
    }
}

/* p(x): the fit callback and the native baseline in one. */
static double landau_naive(double x) {
    double acc = 0.0;
    for (size_t i = 0; i <= LANDAU_PANELS; ++i)
        acc += quad_nodes[i].w * exp(quad_nodes[i].amp - x * quad_nodes[i].t);
    return acc / LANDAU_PI;
}

static void kernel(const double *x, double *y, void *context) {
    (void)context;
    y[0] = landau_naive(x[0]);
}

/* Each rate is that of the fastest of N_PASSES passes, as in landau_bench.cpp. */
enum { N_PASSES = 10 };

/* Seconds from an arbitrary epoch. CLOCK_MONOTONIC where available (POSIX),
 * else C11 timespec_get() (MSVC has no clock_gettime). */
static double now_s(void) {
    struct timespec ts;
#if defined(CLOCK_MONOTONIC)
    clock_gettime(CLOCK_MONOTONIC, &ts);
#else
    timespec_get(&ts, TIME_UTC);
#endif
    return (double)ts.tv_sec + (double)ts.tv_nsec * 1e-9;
}

static int cmp_double(const void *pa, const void *pb) {
    const double a = *(const double *)pa;
    const double b = *(const double *)pb;
    return (a > b) - (a < b);
}

/* One eval-mode YAML block. %.17e always carries a '.', so YAML 1.1 reads a float. */
static void emit_block(FILE *y, const char *name, double tw, double nat) {
    fprintf(y, "%s:\n", name);
    fprintf(y, "  treeweave_mevals_s: %.17e\n", tw);
    fprintf(y, "  native_mevals_s: %.17e\n", nat);
    fprintf(y, "  speedup: %.17e\n", tw / nat);
}

/* One point through a library's scalar call. */
typedef double (*eval_1d_t)(const void *obj, double x);

static double tw_eval_1d(const void *obj, double x) { return treeweave_eval_1d((treeweave_t)obj, x); }

/* NaN folds to +inf: a NaN comparison is false and would drop the point. */
static double fold_max(double m, double v) { return isnan(v) ? INFINITY : (v > m ? v : m); }

/* err[0] = max|p - f| / max|f|, treeweave's default RelativeMax criterion, which
 * every baseline is grown against; err[1] = max |p - f| / |f|, the pointwise
 * error. Both are reported for every method, treeweave included. */
static void rel_errors(eval_1d_t f, const void *obj, const double *xs, const double *ref, size_t n, double err[2]) {
    double max_abs = 0.0, max_f = 0.0, max_rel = 0.0;
    for (size_t i = 0; i < n; ++i) {
        const double e = fabs(f(obj, xs[i]) - ref[i]);
        max_abs        = fold_max(max_abs, e);
        max_f          = fabs(ref[i]) > max_f ? fabs(ref[i]) : max_f;
        max_rel        = fold_max(max_rel, e / fabs(ref[i]));
    }
    err[0] = max_abs / max_f;
    err[1] = max_rel;
}

#ifdef TREEWEAVE_BENCH_BASELINES
/* A native interpolator grown until it meets the tolerance on the check sample,
 * then timed with the same protocol as treeweave. Every rate is Mevals/s. */
typedef struct {
    const char *name;
    char        size[64];
    int         conv;
    double      relmax, max_rel;
    double      single, multi, sorted;
} baseline_t;

static double gsl_cheb_eval_1d(const void *obj, double x) { return gsl_cheb_eval((const gsl_cheb_series *)obj, x); }

/* A GSL spline with its lookup accelerator, which caches the last interval and so
 * favours sorted queries, as GSL intends. */
typedef struct {
    gsl_spline       *spline;
    gsl_interp_accel *acc;
} gsl_spline_obj;

static double gsl_spline_eval_1d(const void *obj, double x) {
    const gsl_spline_obj *o = (const gsl_spline_obj *)obj;
    return gsl_spline_eval(o->spline, x, o->acc);
}

static double baobzi_eval_1d(const void *obj, double x) {
    double y;
    baobzi_eval((const baobzi_t)obj, &x, &y);
    return y;
}

static double gsl_target(double x, void *params) {
    (void)params;
    return landau_naive(x);
}

static void baobzi_target(const double *x, double *y, const void *data) {
    (void)data;
    y[0] = landau_naive(x[0]);
}

/* Mevals/s of the scalar call over pts[0..n). */
static double scalar_rate(eval_1d_t f, const void *obj, const double *pts, size_t n) {
    volatile double sink = 0.0;
    double          best = INFINITY;
    for (int p = 0; p < N_PASSES; ++p) {
        const double t0 = now_s();
        for (size_t i = 0; i < n; ++i)
            sink = sink + f(obj, pts[i]);
        best = fmin(best, now_s() - t0);
    }
    return (double)n / (best * 1e6);
}

/* Mevals/s of baobzi's batch call over pts[0..n). */
static double baobzi_multi_rate(baobzi_t f, const double *pts, double *out, size_t n) {
    double best = INFINITY;
    for (int p = 0; p < N_PASSES; ++p) {
        const double t0 = now_s();
        baobzi_eval_multi(f, pts, out, (int)n);
        best = fmin(best, now_s() - t0);
    }
    return (double)n / (best * 1e6);
}
#endif

int main(void) {
    build_quad_nodes();

    const double a   = -2.5;
    const double b   = 60.0;
    const double tol = 1e-10;

    /* NULL opts -> defaults (tol_kind RELATIVE_MAX). */
    treeweave_t fn = treeweave_fit(kernel, 1, 1, &a, &b, tol, /*context=*/NULL, /*opts=*/NULL);
    if (fn == NULL) {
        fprintf(stderr, "treeweave_fit failed: %s\n", treeweave_last_error());
        return EXIT_FAILURE;
    }

    const int    smoke     = getenv("TREEWEAVE_BENCH_SMOKE") != NULL;
    const size_t n         = smoke ? 4096 : 1000000; /* batch / sorted points */
    const size_t n_scalar  = smoke ? 512 : 100000;   /* scalar-API points */
    const size_t n_native  = 256;                    /* brute-force sample (quadrature each) */
    double      *xs        = (double *)malloc(n * sizeof(double));
    double      *out       = (double *)malloc(n * sizeof(double));
    double      *xs_sorted = (double *)malloc(n * sizeof(double));
    if (xs == NULL || out == NULL || xs_sorted == NULL) {
        fprintf(stderr, "alloc failed\n");
        free(xs);
        free(out);
        free(xs_sorted);
        treeweave_free(fn);
        return EXIT_FAILURE;
    }

    srand(7);
    for (size_t i = 0; i < n; ++i)
        xs[i] = a + (b - a) * ((double)rand() / (double)RAND_MAX);

    /* Accuracy of every method, treeweave included, on one shared check set:
     * the first 4096 random points plus 3187 added points. L and R sample the
     * first knot interval at each endpoint at quarter-octave offsets, and P
     * samples the pchip density-peak bump on a 1e-5 grid around x_p. */
    enum { n_check_rand = 4096, n_check_add = 3187, n_check = n_check_rand + n_check_add };
    static double xs_check[n_check], ref_check[n_check];
    memcpy(xs_check, xs, n_check_rand * sizeof(double));
    const double x_p = -0.2228082623792125;
    size_t       m   = n_check_rand;
    for (int k = 0; k <= 92; ++k)
        xs_check[m++] = a + 0.1 * pow(2.0, -0.25 * (double)k);
    for (int k = 0; k <= 92; ++k)
        xs_check[m++] = b - 0.1 * pow(2.0, -0.25 * (double)k);
    for (int j = -1500; j <= 1500; ++j)
        xs_check[m++] = x_p + (double)j * 1e-5;
    assert(m == (size_t)n_check);
    for (size_t i = 0; i < n_check; ++i)
        ref_check[i] = landau_naive(xs_check[i]);
    double tw_err[2];
    rel_errors(tw_eval_1d, fn, xs_check, ref_check, n_check, tw_err);
    const double max_rel = tw_err[1];

    volatile double sink = 0.0; /* anti-DCE sink for every timed loop */
    double          nat_s = INFINITY, tw_single_s = INFINITY, tw_multi_s = INFINITY, tw_sorted_s = INFINITY;

    for (int p = 0; p < N_PASSES; ++p) {
        const double t0 = now_s();
        for (size_t i = 0; i < n_native; ++i)
            sink = sink + landau_naive(xs[i]);
        nat_s = fmin(nat_s, now_s() - t0);
    }
    const double nat_rate = (double)n_native / (nat_s * 1e6); /* Mevals/s, all modes */

    for (int p = 0; p < N_PASSES; ++p) {
        const double t0 = now_s();
        for (size_t i = 0; i < n_scalar; ++i)
            sink = sink + treeweave_eval_1d(fn, xs[i]);
        tw_single_s = fmin(tw_single_s, now_s() - t0);
    }

    for (int p = 0; p < N_PASSES; ++p) {
        const double t0 = now_s();
        treeweave_batch(fn, xs, out, n);
        tw_multi_s = fmin(tw_multi_s, now_s() - t0);
        sink       = out[0];
    }

    memcpy(xs_sorted, xs, n * sizeof(double));
    qsort(xs_sorted, n, sizeof(double), cmp_double); /* untimed */
    for (int p = 0; p < N_PASSES; ++p) {
        const double t0 = now_s();
        treeweave_sorted(fn, xs_sorted, out, n);
        tw_sorted_s = fmin(tw_sorted_s, now_s() - t0);
        sink        = out[0];
    }

#ifdef TREEWEAVE_BENCH_BASELINES
    baseline_t baselines[5];
    size_t     n_baselines = 0;
    {
        /* Every baseline must meet tol on the check sample before it is timed. */
        double err[2];

        /* GSL gsl_cheb: Chebyshev series from order + 1 Chebyshev nodes. Grow
         * the order by one until it meets tol: the smallest series that does.
         * At the order cap the size reached is recorded with converged: false
         * and the bench continues (the YAML rates stay NaN: no speed claim). */
        gsl_function gsl_f    = {gsl_target, NULL};
        /* smoke caps at 256: the series meets tol at degree 89 on the check
         * sample, so ctest covers the converged timing path with headroom. */
        const size_t cheb_cap = smoke ? 256 : 1000;
        for (size_t order = 2;; ++order) {
            gsl_cheb_series *cs = gsl_cheb_alloc(order);
            gsl_cheb_init(cs, &gsl_f, a, b);
            rel_errors(gsl_cheb_eval_1d, cs, xs_check, ref_check, n_check, err);
            const int conv = err[0] <= tol;
            if (conv || order == cheb_cap) {
                baseline_t *bl = &baselines[n_baselines++];
                bl->name       = "GSL gsl_cheb";
                snprintf(bl->size, sizeof bl->size, "degree %zu", order);
                bl->conv    = conv;
                bl->relmax  = err[0];
                bl->max_rel = err[1];
                if (conv) {
                    bl->single = scalar_rate(gsl_cheb_eval_1d, cs, xs, n_scalar);
                    bl->multi  = scalar_rate(gsl_cheb_eval_1d, cs, xs, n);
                    bl->sorted = scalar_rate(gsl_cheb_eval_1d, cs, xs_sorted, n);
                } else {
                    if (smoke) {
                        /* smoke fixture: the timed path runs under ctest even
                         * at the cap; the row still publishes no rates. */
                        (void)scalar_rate(gsl_cheb_eval_1d, cs, xs, n_scalar);
                        (void)scalar_rate(gsl_cheb_eval_1d, cs, xs, n);
                        (void)scalar_rate(gsl_cheb_eval_1d, cs, xs_sorted, n);
                    }
                    bl->single = bl->multi = bl->sorted = NAN;
                }
                gsl_cheb_free(cs);
                break;
            }
            gsl_cheb_free(cs);
        }

        /* GSL splines on uniform knots: double the knot count from 16 until the
         * spline meets tol. Linear interpolation is the lookup-table method.
         * At the knot cap the size reached is recorded with converged: false
         * and the bench continues (the YAML rates stay NaN: no speed claim). */
        const struct {
            const char            *name;
            const gsl_interp_type *type;
        } splines[] = {{"GSL cubic spline", gsl_interp_cspline}, {"GSL linear", gsl_interp_linear}};
        for (size_t k = 0; k < sizeof splines / sizeof splines[0]; ++k) {
            const size_t knot_cap = smoke ? (size_t)1 << 12 : (size_t)1 << 24;
            for (size_t knots = 16;; knots *= 2) {
                double *kx = (double *)malloc(knots * sizeof(double));
                double *ky = (double *)malloc(knots * sizeof(double));
                if (kx == NULL || ky == NULL) {
                    fprintf(stderr, "alloc failed\n");
                    return EXIT_FAILURE;
                }
                for (size_t i = 0; i < knots; ++i) {
                    kx[i] = a + (b - a) * (double)i / (double)(knots - 1);
                    ky[i] = landau_naive(kx[i]);
                }
                gsl_spline_obj sp = {gsl_spline_alloc(splines[k].type, knots), gsl_interp_accel_alloc()};
                gsl_spline_init(sp.spline, kx, ky, knots);
                free(kx);
                free(ky);
                rel_errors(gsl_spline_eval_1d, &sp, xs_check, ref_check, n_check, err);
                const int done = err[0] <= tol;
                const int last = done || knots >= knot_cap;
                if (last) {
                    baseline_t *bl = &baselines[n_baselines++];
                    bl->name       = splines[k].name;
                    snprintf(bl->size, sizeof bl->size, "%zu knots", knots);
                    bl->conv    = done;
                    bl->relmax  = err[0];
                    bl->max_rel = err[1];
                    if (done) {
                        bl->single = scalar_rate(gsl_spline_eval_1d, &sp, xs, n_scalar);
                        bl->multi  = scalar_rate(gsl_spline_eval_1d, &sp, xs, n);
                        bl->sorted = scalar_rate(gsl_spline_eval_1d, &sp, xs_sorted, n);
                    } else {
                        if (smoke) {
                            /* smoke fixture: the timed path runs under ctest
                             * even at the cap; the row still publishes no
                             * rates. A spline meets tol only far past the
                             * smoke knot cap, so this is how ctest reaches the
                             * timed path for these baselines. */
                            (void)scalar_rate(gsl_spline_eval_1d, &sp, xs, n_scalar);
                            (void)scalar_rate(gsl_spline_eval_1d, &sp, xs, n);
                            (void)scalar_rate(gsl_spline_eval_1d, &sp, xs_sorted, n);
                        }
                        bl->single = bl->multi = bl->sorted = NAN;
                    }
                }
                gsl_spline_free(sp.spline);
                gsl_interp_accel_free(sp.acc);
                if (last)
                    break;
            }
        }

        /* baobzi: adaptive tree of Chebyshev panels, the library that inspired
         * treeweave. Its own tol is per leaf, so for every order it supports in
         * 1-D, take the loosest of 1e-6 ... 1e-15 that meets tol, and keep the
         * configuration with the fastest batch. The box is widened by 1e-9
         * relative: baobzi reads out of bounds for a query exactly on the upper
         * edge (segfault on this target with a linspace grid, 2026-09-01). */
        const double center = 0.5 * (a + b), half = 0.5 * (b - a) * (1.0 + 1e-9);
        baseline_t  *best = &baselines[n_baselines];
        best->multi       = 0.0;
        int    last_order = 6;
        double last_btol  = 1e-6;
        for (int order = 6; order <= (smoke ? 6 : 16); order += 2) {
            /* smoke stops at 1e-12: past the 1e-10 the fit needs, so the sweep
             * converges and ctest covers the timed path. */
            for (double btol = 1e-6; btol >= (smoke ? 1e-12 : 1e-15); btol /= 10) {
                last_order           = order;
                last_btol            = btol;
                baobzi_input_t input = baobzi_input_default;
                input.func           = baobzi_target;
                input.dim            = 1;
                input.output_dim     = 1;
                input.order          = order;
                input.tol            = btol;
                baobzi_t bz          = baobzi_init(&input, &center, &half);
                if (bz == NULL) {
                    fprintf(stderr, "baobzi_init failed (order %d, tol %g)\n", order, btol);
                    return EXIT_FAILURE;
                }
                rel_errors(baobzi_eval_1d, bz, xs_check, ref_check, n_check, err);
                if (err[0] <= tol) {
                    const double multi = baobzi_multi_rate(bz, xs, out, n);
                    if (multi > best->multi) {
                        best->name = "baobzi";
                        best->conv = 1;
                        snprintf(best->size, sizeof best->size, "order %d, tol %.0e", order, btol);
                        best->relmax  = err[0];
                        best->max_rel = err[1];
                        best->single  = scalar_rate(baobzi_eval_1d, bz, xs, n_scalar);
                        best->multi   = multi;
                        best->sorted  = baobzi_multi_rate(bz, xs_sorted, out, n);
                    }
                    baobzi_free(bz);
                    break;
                }
                if (smoke) {
                    /* smoke fixture: the timed path runs under ctest even when
                     * a try misses tol; no rates are published for it. */
                    (void)scalar_rate(baobzi_eval_1d, bz, xs, n_scalar);
                    (void)baobzi_multi_rate(bz, xs, out, n);
                    (void)baobzi_multi_rate(bz, xs_sorted, out, n);
                }
                baobzi_free(bz);
            }
        }
        if (best->multi == 0.0) {
            /* No configuration met tol: record the final configuration with
             * converged: false and the bench continues (no speed claim). */
            best->name = "baobzi";
            snprintf(best->size, sizeof best->size, "order %d, tol %.0e", last_order, last_btol);
            best->conv    = 0;
            best->relmax  = err[0];
            best->max_rel = err[1];
            best->single  = NAN;
            best->multi   = NAN;
            best->sorted  = NAN;
        }
        ++n_baselines;
    }
#endif

    const double tw_single = (double)n_scalar / (tw_single_s * 1e6);
    const double tw_multi  = (double)n / (tw_multi_s * 1e6);
    const double tw_sorted = (double)n / (tw_sorted_s * 1e6);

    printf("landau(x) = (1/pi) * int_0^inf exp(-t ln t - x t) sin(pi t) dt (%d-node fixed trapezoid), "
           "fit on [%.1f, %.1f], relative tol %.0e\n",
           LANDAU_PANELS + 1, a, b, tol);
    printf("  max rel err: %.3e\n", max_rel);
    printf("  single-eval  treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n", tw_single, nat_rate,
           tw_single / nat_rate);
    printf("  multi-eval   treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n", tw_multi, nat_rate,
           tw_multi / nat_rate);
    printf("  sorted-eval  treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n", tw_sorted, nat_rate,
           tw_sorted / nat_rate);
#ifdef TREEWEAVE_BENCH_BASELINES
    for (size_t i = 0; i < n_baselines; ++i)
        printf("  %s (%s, max rel err %.3e)  single %.2f  multi %.2f  sorted %.2f Mevals/s\n", baselines[i].name,
               baselines[i].size, baselines[i].max_rel, baselines[i].single, baselines[i].multi, baselines[i].sorted);
#endif

    const char *yaml_path = getenv("TREEWEAVE_BENCH_YAML");
    if (yaml_path != NULL) {
        FILE *y = fopen(yaml_path, "w");
        if (y != NULL) {
            fprintf(y, "language: \"c\"\n");
            fprintf(y, "domain: [%.17e, %.17e]\n", a, b);
            fprintf(y, "tol: %.17e\n", tol);
            fprintf(y, "n_pts: %zu\n", n);
            const int tw_conv = tw_err[0] <= tol;
            fprintf(y, "converged: %s\n", tw_conv ? "true" : "false");
            fprintf(y, "relmax_err: %.17e\n", tw_err[0]);
            fprintf(y, "max_rel_err: %.17e\n", max_rel);
            emit_block(y, "single_eval", tw_conv ? tw_single : NAN, tw_conv ? nat_rate : NAN);
            emit_block(y, "multi_eval", tw_conv ? tw_multi : NAN, tw_conv ? nat_rate : NAN);
            emit_block(y, "sorted_eval", tw_conv ? tw_sorted : NAN, tw_conv ? nat_rate : NAN);
#ifdef TREEWEAVE_BENCH_BASELINES
            if (n_baselines > 0)
                fprintf(y, "interp:\n");
            for (size_t i = 0; i < n_baselines; ++i) {
                fprintf(y, "  - name: \"%s\"\n", baselines[i].name);
                fprintf(y, "    size: \"%s\"\n", baselines[i].size);
                fprintf(y, "    converged: %s\n", baselines[i].conv ? "true" : "false");
                fprintf(y, "    relmax_err: %.17e\n", baselines[i].relmax);
                fprintf(y, "    max_rel_err: %.17e\n", baselines[i].max_rel);
                fprintf(y, "    single_eval: %.17e\n", baselines[i].single);
                fprintf(y, "    multi_eval: %.17e\n", baselines[i].multi);
                fprintf(y, "    sorted_eval: %.17e\n", baselines[i].sorted);
            }
#endif
            fclose(y);
        }
    }

    free(xs);
    free(out);
    free(xs_sorted);
    treeweave_free(fn);
    /* Same criterion as the YAML publication: a fit that misses the RelativeMax
     * tolerance is not a passing run. */
    return (tw_err[0] <= tol && max_rel < 1e-7) ? EXIT_SUCCESS : EXIT_FAILURE;
}
