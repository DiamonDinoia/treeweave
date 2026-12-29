// node docs/_static/panels2d/make_svg.mjs   (build the bindings-js preset first)
// Draws panels2d.svg (next to this file): the panels of two 2D fits, read from
// the fit files that treeweave writes.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Treeweave } from "../../../bindings/js/dist/index.js";

const TOL = 1e-8;
const S = 440, GAP = 90, X0 = 60, Y0 = 72; // plot side, gap, origin
const C = { ink: "#101b2c", accent: "#0057b8", dim: "#5a7090" };

// Each function depends on one distance, so an SVG gradient shows its values.
const PLOTS = [
    {
        title: "f varies equally on both axes",
        text: "exp(-30 ((x - 1/2)² + (y - 1/2)²))",
        f: ([x, y]) => Math.exp(-30 * ((x - 0.5) ** 2 + (y - 0.5) ** 2)),
        profile: (s) => Math.exp(-30 * (s * Math.SQRT1_2) ** 2),
        gradient: (id, stops) => `<radialGradient id="${id}" r="${Math.SQRT1_2}">${stops}</radialGradient>`,
    },
    {
        title: "f varies in y only, near the lower edge",
        text: "exp(-50 y)",
        f: ([, y]) => Math.exp(-50 * y),
        profile: (s) => Math.exp(-50 * s),
        gradient: (id, stops) => `<linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0">${stops}</linearGradient>`,
    },
];

// A leaf line of the fit file: 1/(b - a) per axis, a + b per axis, coefficients.
async function panels(f) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "panels2d-"));
    const filename = path.join(dir, "fit.txt");
    (await Treeweave.fit(f, [0, 0], [1, 1], TOL, { backend: "native", filename })).free();
    const lines = fs.readFileSync(filename, "utf8").split("\n");
    fs.rmSync(dir, { recursive: true });
    const leaves = lines.filter((l) => l.split(" ").length > 5 && l.startsWith("leaf ")).map((l) => {
        const [ix, iy, sx, sy] = l.split(" ").slice(1, 5).map(Number);
        return { x: (sx - 1 / ix) / 2, y: (sy - 1 / iy) / 2, w: 1 / ix, h: 1 / iy };
    });
    const area = leaves.reduce((s, p) => s + p.w * p.h, 0);
    if (Math.abs(area - 1) > 1e-12) throw new Error(`the panels cover ${area} of the unit square`);
    return leaves;
}

const r1 = (v) => Math.round(v * 10) / 10;
let body = "";
for (const [i, p] of PLOTS.entries()) {
    const x0 = X0 + i * (S + GAP);
    const leaves = await panels(p.f);
    console.log(`${p.text}: ${leaves.length} panels`);
    const stops = Array.from({ length: 33 }, (_, k) => k / 32)
        .map((s) => `<stop offset="${s}" stop-color="${C.accent}" stop-opacity="${(0.55 * p.profile(s)).toFixed(3)}"/>`)
        .join("");
    const rects = leaves
        .map((q) => `<rect x="${r1(x0 + q.x * S)}" y="${r1(Y0 + (1 - q.y - q.h) * S)}" width="${r1(q.w * S)}" height="${r1(q.h * S)}"/>`)
        .join("");
    body +=
        `<defs>${p.gradient(`g${i}`, stops)}</defs>` +
        `<text x="${x0}" y="${Y0 - 40}" font-size="20" fill="${C.ink}">${p.title}</text>` +
        `<text x="${x0}" y="${Y0 - 14}" font-size="17" fill="${C.dim}">${p.text}: ${leaves.length} panels</text>` +
        `<rect x="${x0}" y="${Y0}" width="${S}" height="${S}" fill="url(#g${i})"/>` +
        `<g fill="none" stroke="${C.ink}" stroke-width="1.5">${rects}</g>` +
        `<text x="${x0 + S / 2}" y="${Y0 + S + 26}" text-anchor="middle" font-size="19" fill="${C.ink}">x</text>` +
        `<text x="${x0 - 22}" y="${Y0 + S / 2}" text-anchor="middle" font-size="19" fill="${C.ink}">y</text>`;
}

const W = X0 * 2 + 2 * S + GAP, H = Y0 + S + 44;
fs.writeFileSync(
    new URL("panels2d.svg", import.meta.url),
    `<?xml version="1.0" encoding="UTF-8"?>` +
        `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" font-family="sans-serif">` +
        `<title>Panels of two 2D fits at tolerance 1e-8 on the unit square</title>` +
        `<rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>\n`,
);
