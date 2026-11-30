% landau_bench.m: treeweave vs a fair brute-force Landau-density eval.
% See benchmarks/landau_bench.cpp for the rationale. landau(x) = (1/pi) *
% int_0^inf exp(-t ln t - x t) sin(pi t) dt (CERNLIB DENLAN / TMath::Landau
% convention): a fixed trapezoid in u = ln t on [-22, 8], 15001 nodes,
% h = 0.002, endpoint weight 0.5, yet smooth on [-2.5, 60]: fit once, eval a
% polynomial. Times single/multi/sorted; the native rate is sampled over
% n_native and reused. Octave spline, pchip and interp1 'linear' are the
% native interpolator baselines.
% No in-place out= (copy-on-write); every mode allocates.
% TREEWEAVE_BENCH_YAML=path emits YAML.
addpath(fileparts(fileparts(mfilename('fullpath'))));   % bindings/matlab (treeweave.m)

a = -2.5;
b = 60;
tol = 1e-10;

% Fair baseline: direct numerical quadrature. The substitution t = exp(u)
% gives one fixed trapezoid grid in u on [-22, 8]; the integrand decays
% doubly-exponentially at both ends, so this covers every x in [-2.5, 60].
% The x-free node factors are tabulated once. Vectorized over the 15001
% nodes, one sum per scalar x; it stays a plain handle so the MEX fit
% callback can resolve it (a script-local function cannot). The C ABI fit
% callback is pointwise, so x(1) is used as in the C++ bench.
u   = -22 + (0:15000) * 0.002;            % 15001 nodes, h = 0.002
t   = exp(u);
hw  = 0.002 * ones(1, 15001);
hw([1 15001]) = 0.001;                    % trapezoid endpoint weight 0.5*h
amp = -t .* u;                            % x-free part of the exponent
cw  = hw .* t .* sin(pi * t);
landau_naive = @(x) (1/pi) * sum(cw .* exp(amp - x .* t));

% The baseline knots need the same phi values at up to 2^22 knots per
% attempt; one arrayfun call per knot is too slow. Evaluate a block of knots
% as one chunk-by-15001 matrix with the exponent as one sum inside one exp,
% exp(amp - x*t), the same term the scalar sum above evaluates. Never
% multiply two separate exponentials: at x = -2.5 one factor overflows to
% Inf while the other underflows to 0, and Inf*0 = NaN. 512 x 15001 doubles
% is 61 MB per matrix, under the 512 MB block budget. Only the baseline
% knots use this; the timed naive row keeps the per-call sum above.
chunk = 512;                              % 512 x 15001 doubles = 61 MB
landau_vec = @(X) cell2mat(arrayfun(@(k) sum(cw .* exp(amp - X(k:min(k + chunk - 1, end)).' * t), 2).', ...
               1:chunk:numel(X), 'UniformOutput', false)) / pi;

% The chunked sampler must equal landau_naive at the interval edges, two
% interior points and 100 random points (rel 1e-14).
Xchk = [a 0 17 b, a + (b - a) * rand(1, 100)];
refc = arrayfun(landau_naive, Xchk);
dchk = abs(landau_vec(Xchk) - refc) ./ abs(refc);
dchk(isnan(dchk)) = Inf;               % NaN folds to +inf: max() skips NaN
assert(max(dchk) <= 1e-14, 'landau_vec disagrees with landau_naive');

fn = treeweave(@(x) landau_naive(x(1)), [a], [b], tol, 'dim', 1, 'out_dim', 1);

n = 1e6;            % batch / sorted points
n_scalar = 10000;   % scalar-API points (interpreter per-point loops are slow)
n_native = 256;     % brute-force sample (15001-node quadrature each)
X = a + (b - a) * rand(n, 1);
Xsorted = sort(X);

% --- accuracy of every method, treeweave included, on one check sample -------
% The criterion is treeweave's default RelativeMax, max|p - f| <= tol * max|f|;
% the report also prints the pointwise max |p - f| / |f| for every method.
% The sample is the first 4096 random points plus the shared added set from
% check-spec.md: quarter-octave offsets near both ends, plus a 1e-5 window
% on the density peak, where spline and pchip lose the most accuracy.
kk        = 0:92;
x_p       = -0.2228082623792125;
Xadd      = [a + 0.1 * power(2, -0.25 * kk), b - 0.1 * power(2, -0.25 * kk), x_p + (-1500:1500) * 1e-5];
Xcheck    = [X(1:4096); Xadd(:)];
Refcheck  = arrayfun(landau_naive, Xcheck);
err       = abs(fn.eval(Xcheck) - Refcheck);
err(isnan(err)) = Inf;                 % NaN folds to +inf: max() skips NaN
tw_relmax = max(err) / max(abs(Refcheck));
mrel      = err ./ abs(Refcheck);
mrel(isnan(mrel)) = Inf;
max_rel   = max(mrel);
Xnative   = X(1:n_native);

% --- native rate: brute-force sum over the small sample (mode-independent) ----
s = 0; for i = 1:n_native, s = s + landau_naive(Xnative(i)); end       % warm-up
t = tic; s = 0; for i = 1:n_native, s = s + landau_naive(Xnative(i)); end; nat_s = toc(t);
assert(isfinite(s));
nat_rate = n_native / (nat_s * 1e6);   % Mevals/s, reused in every mode

% --- single-eval: the scalar API, one point at a time ------------------------
Xs = X(1:n_scalar);
s = 0; for i = 1:n_scalar, s = s + fn.eval(Xs(i)); end                % warm-up
t = tic; s = 0; for i = 1:n_scalar, s = s + fn.eval(Xs(i)); end; tw_single_s = toc(t);
assert(isfinite(s));

% --- multi-eval: the unsorted batch ------------------------------------------
Yt = fn.eval(X);                       % warm-up
t = tic; Yt = fn.eval(X); tw_multi_s = toc(t);
assert(isfinite(sum(Yt)));

% --- sorted-eval: the 1-D ascending fast path --------------------------------
Yt = fn.eval(Xsorted, 'sorted', true);                  % warm-up
t = tic; Yt = fn.eval(Xsorted, 'sorted', true); tw_sorted_s = toc(t);
assert(isfinite(sum(Yt)));

% --- native interpolators, each grown until it meets tol on the check sample -
% Uniform knots, doubled from 16 until the method meets tol. spline is the
% not-a-knot cubic that interp1(..., 'spline') builds too; pchip is the
% shape-preserving cubic; interp1 'linear' is the lookup-table method.
% The knot cap is 2^22. A baseline that misses tol at
% the cap is marked not converged and claims no speed: its YAML row keeps
% the fields the plot reads (name, size, relmax_err, max_rel_err and the
% single/multi/sorted rates), the rates NaN, plus converged: false.
methods = {'spline', 'pchip', 'interp1 linear'};
bl = struct('name', methods, 'size', '', 'relmax', 0, 'max_rel', 0, 'conv', true, 'single', 0, 'multi', 0, 'sorted', 0);
for m = 1:numel(methods)
    tg = tic;
    nknots = 16;
    while true
        knots = linspace(a, b, nknots);
        y = landau_vec(knots);
        switch methods{m}
            case 'spline', pp = spline(knots, y); ev = @(q) ppval(pp, q);
            case 'pchip', pp = pchip(knots, y); ev = @(q) ppval(pp, q);
            otherwise, ev = @(q) interp1(knots, y, q, 'linear');
        end
        err = abs(ev(Xcheck) - Refcheck);
        err(isnan(err)) = Inf;         % NaN folds to +inf: never converged
        bl(m).relmax = max(err) / max(abs(Refcheck));
        if bl(m).relmax <= tol
            break;
        end
        nknots = 2 * nknots;
        if nknots > 2^22
            nknots = 2^22;                    % the cap: record the size reached
            bl(m).conv = false;
            break;
        end
    end
    bl(m).size = sprintf('%d knots', nknots);
    mrel = err ./ abs(Refcheck); mrel(isnan(mrel)) = Inf;
    bl(m).max_rel = max(mrel);
    if bl(m).conv, conv_word = 'yes'; else conv_word = 'no'; end
    fprintf('  growth: %s reached %s, relmax %.3e, converged %s, %.1f s\n', methods{m}, bl(m).size, bl(m).relmax, conv_word, toc(tg));
    if bl(m).conv
        s = 0; for i = 1:n_scalar, s = s + ev(Xs(i)); end              % warm-up
        t = tic; s = 0; for i = 1:n_scalar, s = s + ev(Xs(i)); end; bl(m).single = n_scalar / (toc(t) * 1e6);
        assert(isfinite(s));
        Yt = ev(X);                                                    % warm-up
        t = tic; Yt = ev(X); bl(m).multi = n / (toc(t) * 1e6);
        assert(isfinite(sum(Yt)));
        Yt = ev(Xsorted);                                              % warm-up
        t = tic; Yt = ev(Xsorted); bl(m).sorted = n / (toc(t) * 1e6);
        assert(isfinite(sum(Yt)));
    else
        bl(m).single = NaN; bl(m).multi = NaN; bl(m).sorted = NaN;     % no speed claim
    end
end

% --- throughput (Mevals/s) and speedup per mode ------------------------------
tw_single = n_scalar / (tw_single_s * 1e6);
tw_multi  = n / (tw_multi_s * 1e6);
tw_sorted = n / (tw_sorted_s * 1e6);

fprintf('landau(x) = (1/pi) * int_0^inf exp(-t ln t - x t) sin(pi t) dt (15001-node fixed trapezoid), fit on [%.1f, %.1f], relative tol %.0e\n', a, b, tol);
fprintf('  max rel err: %.3e\n', max_rel);
fprintf('  single-eval  treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n', tw_single, nat_rate, tw_single / nat_rate);
fprintf('  multi-eval   treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n', tw_multi, nat_rate, tw_multi / nat_rate);
fprintf('  sorted-eval  treeweave %.1f  native %.4f Mevals/s  speedup %.1fx\n', tw_sorted, nat_rate, tw_sorted / nat_rate);
for m = 1:numel(bl)
    if bl(m).conv
        fprintf('  %s (%s, max rel err %.3e)  single %.2g  multi %.2f  sorted %.2f Mevals/s\n', bl(m).name, bl(m).size, bl(m).max_rel, bl(m).single, bl(m).multi, bl(m).sorted);
    else
        fprintf('  %s (%s, max rel err %.3e)  not converged, no speed claimed\n', bl(m).name, bl(m).size, bl(m).max_rel);
    end
end
fn.print_stats();

% --- machine-readable YAML (optional) ----------------------------------------
% %.17e always carries a dot, so a YAML 1.1 parser reads each value as a float.
yaml_path = getenv('TREEWEAVE_BENCH_YAML');
if ~isempty(yaml_path)
    fid = fopen(yaml_path, 'w');
    if fid >= 0
        fprintf(fid, 'language: "octave"\n');
        fprintf(fid, 'domain: [%.17e, %.17e]\n', a, b);
        fprintf(fid, 'tol: %.17e\n', tol);
        fprintf(fid, 'n_pts: %d\n', n);
        % a missed tol claims no speed in the YAML; stdout keeps the rates
        if tw_relmax <= tol, tw_yn = 'true'; else tw_yn = 'false'; tw_single = NaN; tw_multi = NaN; tw_sorted = NaN; nat_rate = NaN; end
        fprintf(fid, 'converged: %s\n', tw_yn);
        fprintf(fid, 'relmax_err: %.17e\n', tw_relmax);
        fprintf(fid, 'max_rel_err: %.17e\n', max_rel);
        fprintf(fid, 'single_eval:\n  treeweave_mevals_s: %.17e\n  native_mevals_s: %.17e\n  speedup: %.17e\n', tw_single, nat_rate, tw_single / nat_rate);
        fprintf(fid, 'multi_eval:\n  treeweave_mevals_s: %.17e\n  native_mevals_s: %.17e\n  speedup: %.17e\n', tw_multi, nat_rate, tw_multi / nat_rate);
        fprintf(fid, 'sorted_eval:\n  treeweave_mevals_s: %.17e\n  native_mevals_s: %.17e\n  speedup: %.17e\n', tw_sorted, nat_rate, tw_sorted / nat_rate);
        fprintf(fid, 'interp:\n');
        for m = 1:numel(bl)
            if bl(m).conv, conv_yn = 'true'; else conv_yn = 'false'; end
            fprintf(fid, '  - name: "%s"\n    size: "%s"\n', bl(m).name, bl(m).size);
            fprintf(fid, '    converged: %s\n', conv_yn);
            fprintf(fid, '    relmax_err: %.17e\n    max_rel_err: %.17e\n', bl(m).relmax, bl(m).max_rel);
            fprintf(fid, '    single_eval: %.17e\n    multi_eval: %.17e\n    sorted_eval: %.17e\n', bl(m).single, bl(m).multi, bl(m).sorted);
        end
        fclose(fid);
    end
end

delete(fn);
