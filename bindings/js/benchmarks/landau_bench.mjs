// landau_bench.mjs: treeweave vs a fair brute-force Landau-density eval.
// See benchmarks/landau_bench.cpp for the rationale: landau(x) = (1/pi) *
// int_0^inf exp(-t ln t - x t) sin(pi t) dt, smooth on [-2.5, 60]: fit once.
// Uses the NATIVE .node backend (the WASM path is covered by the tests). Times
// single/multi/sorted; the native rate is sampled over nNative and reused.
// TREEWEAVE_BENCH_YAML=path emits YAML (toExponential(17) => floats carry a '.').

import { writeFileSync } from "node:fs";

import { Treeweave } from "../dist/index.js";

const a = -2.5;
const b = 60.0;
const tol = 1e-10;

// Fair baseline: direct quadrature of the classic Landau density, copied from
// benchmarks/landau_bench.cpp: trapezoid in u = ln t on [-22, 8], 15001 nodes,
// h = 0.002, weight 0.5 on the two end nodes. The x-free factor is tabulated
// once, so the same smooth sum is both the fit target and the native rate.
const U0 = -22.0;
const U1 = 8.0;
const H = 0.002;
const PANELS = 15000;
const N = PANELS + 1; // 15001 nodes

const tArr = new Float64Array(N); // t = exp(u)
const ampArr = new Float64Array(N); // -t * u (the x-free part of the exponent)
const wArr = new Float64Array(N); // trapezoid weight * t * sin(pi * t)
for (let i = 0; i <= PANELS; ++i) {
    const u = U0 + H * i;
    const t = Math.exp(u);
    tArr[i] = t;
    ampArr[i] = -t * u;
    const hw = (i === 0 || i === PANELS) ? 0.5 * H : H;
    wArr[i] = hw * t * Math.sin(Math.PI * t);
}

// landau(x) = (1/pi) * sum_i w_i * exp(amp_i - x * t_i). The fit callback and
// the native baseline share the node table (apples-to-apples).
export function landauNaive(x) {
    let acc = 0;
    for (let i = 0; i < N; ++i) {
        acc += wArr[i] * Math.exp(ampArr[i] - x * tArr[i]);
    }
    return acc / Math.PI;
}

const fn = await Treeweave.fit((x) => landauNaive(x[0]), a, b, tol, { backend: "native" });

const n = 1_000_000; // batch / sorted points
const nScalar = 100_000; // scalar-API points
const nNative = 256; // brute-force sample (15001-node quadrature each)
const nRand = 4096; // random part of the accuracy set (first stream points)
// Added part of the shared check set: quarter-octave offsets in the first and
// last knot intervals at each endpoint, and a dense window at the peak x_p,
// where pchip zeroes the slope.
const XP = -0.2228082623792125;
const nAdd = 2 * 93 + 3001; // 3187 points
const xAdd = new Float64Array(nAdd);
for (let k = 0; k < 93; ++k) {
    const off = 0.1 * Math.pow(2, -0.25 * k);
    xAdd[k] = a + off;
    xAdd[93 + k] = b - off;
}
for (let j = -1500; j <= 1500; ++j) xAdd[186 + j + 1500] = XP + j * 1e-5;

// Deterministic pseudo-random points in [a, b) (a small LCG; no deps).
const xs = new Float64Array(n);
let seed = 7;
for (let i = 0; i < n; ++i) {
    seed = (1103515245 * seed + 12345) & 0x7fffffff;
    xs[i] = a + (seed / 0x7fffffff) * (b - a);
}
const xsSorted = Float64Array.from(xs).sort();

// --- accuracy vs the naive quadrature, on the shared check set ---------------
// relmax is treeweave's default RelativeMax criterion, max|p - f| / max|f|;
// maxRel is the pointwise max |p - f| / |f|. The denominator is max|f| over
// the whole set (random part plus added part).
// NaN folds to +inf: Math.max keeps a NaN operand, so a NaN point must not
// poison the measures.
const asInf = (x) => (x !== x ? Infinity : x);
let maxRel = 0;
let maxAbs = 0;
let maxRef = 0;
for (let i = 0; i < nRand + nAdd; ++i) {
    const x = i < nRand ? xs[i] : xAdd[i - nRand];
    const ref = landauNaive(x);
    const err = asInf(Math.abs(fn.eval(x) - ref));
    maxRel = Math.max(maxRel, asInf(err / Math.abs(ref)));
    maxAbs = Math.max(maxAbs, err);
    maxRef = Math.max(maxRef, Math.abs(ref));
}
const relmax = asInf(maxAbs / maxRef);

const mevals = (count, seconds) => count / (seconds * 1e6);
const now = () => performance.now() / 1000;

// --- native rate: naive quadrature over the small sample (mode-independent) ---
let sink = 0;
for (let i = 0; i < nNative; ++i) sink += landauNaive(xs[i]); // warm-up
let t0 = now();
for (let i = 0; i < nNative; ++i) sink += landauNaive(xs[i]);
const natS = now() - t0;
if (!Number.isFinite(sink)) throw new Error("sink went non-finite");
const natRate = mevals(nNative, natS); // Mevals/s, reused in every mode

// --- single-eval -------------------------------------------------------------
for (let i = 0; i < nScalar; ++i) sink += fn.eval(xs[i]); // warm-up
t0 = now();
for (let i = 0; i < nScalar; ++i) sink += fn.eval(xs[i]);
const twSingleS = now() - t0;
if (!Number.isFinite(sink)) throw new Error("sink went non-finite");

// --- multi-eval (in place) ---------------------------------------------------
const twBuf = new Float64Array(n);
fn.batch(xs, { out: twBuf }); // warm-up
t0 = now();
fn.batch(xs, { out: twBuf });
const twMultiS = now() - t0;

// --- sorted-eval -------------------------------------------------------------
fn.sorted(xsSorted, { out: twBuf }); // warm-up
t0 = now();
fn.sorted(xsSorted, { out: twBuf });
const twSortedS = now() - t0;

// --- throughput (Mevals/s) and speedup per mode ------------------------------
const twSingle = mevals(nScalar, twSingleS);
const twMulti = mevals(n, twMultiS);
const twSorted = mevals(n, twSortedS);

console.log(
    `landau(x) = (1/pi) * int_0^inf exp(-t ln t - x t) sin(pi t) dt (${N}-node fixed trapezoid), fit on [${a}, ${b}], relative tol ${tol}`,
);
console.log(`  max rel err: ${maxRel.toExponential(3)}`);
console.log(
    `  single-eval  treeweave ${twSingle.toFixed(1)}  native ${natRate.toFixed(4)} Mevals/s  speedup ${(twSingle / natRate).toFixed(1)}x`,
);
console.log(
    `  multi-eval   treeweave ${twMulti.toFixed(1)}  native ${natRate.toFixed(4)} Mevals/s  speedup ${(twMulti / natRate).toFixed(1)}x`,
);
console.log(
    `  sorted-eval  treeweave ${twSorted.toFixed(1)}  native ${natRate.toFixed(4)} Mevals/s  speedup ${(twSorted / natRate).toFixed(1)}x`,
);

// --- machine-readable YAML (optional) ----------------------------------------
const yamlPath = process.env.TREEWEAVE_BENCH_YAML;
if (yamlPath) {
    const e = (x) => x.toExponential(17); // always carries a '.', so YAML reads a float
    const block = (tw, nat) =>
        `  treeweave_mevals_s: ${e(tw)}\n  native_mevals_s: ${e(nat)}\n  speedup: ${e(tw / nat)}\n`;
    const doc =
        `language: "js"\n` +
        `domain: [${e(a)}, ${e(b)}]\n` +
        `tol: ${e(tol)}\n` +
        `n_pts: ${n}\n` +
        `relmax_err: ${e(relmax)}\n` +
        `converged: ${relmax <= tol}\n` +
        `max_rel_err: ${e(maxRel)}\n` +
        `single_eval:\n${block(twSingle, natRate)}` +
        `multi_eval:\n${block(twMulti, natRate)}` +
        `sorted_eval:\n${block(twSorted, natRate)}`;
    writeFileSync(yamlPath, doc);
}

fn.free();
