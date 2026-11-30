// node docs/_static/fitdemo/make_svg.js
"use strict";
// Renders fitdemo.svg (next to this file): the widget from fitdemo.js as
// still frames, one per requested digit 2..14, animated with CSS keyframes.
const fs=require("fs"),path=require("path");
const {fitPanels,landauPhi}=require("./fitdemo.js");

// Bounds, view window, axes, fonts and layout come from the widget call in
// fitdemo.js: panelsDemo("fitdemo", LANDAU.f, -5, 60, -.015, .2, ...).
const A=-5,B=60,Ylo=-.015,Yhi=.2;
const W=1560,H=558,padL=90,padR=48,padT=52,padB=56;
const X=x=>padL+(x-A)/(B-A)*(W-padL-padR);
const Y=y=>H-padB-(y-Ylo)/(Yhi-Ylo)*(H-padT-padB);
const r1=v=>Math.round(v*10)/10;

// Barycentric evaluation, copied from fitdemo.js because the file exports
// only fitPanels and landauPhi.
function baryW(xs){const n=xs.length,w=[];
  for(let j=0;j<n;j++){let p=1;for(let k=0;k<n;k++)if(k!==j)p*=(xs[j]-xs[k]);w.push(1/p);}
  return w;}
function baryEval(x,xs,fs,w){let s=0,l=1;
  for(let j=0;j<xs.length;j++){const d=x-xs[j];if(d===0)return fs[j];s+=w[j]*fs[j]/d;l*=d;}
  return l*s;}

// One frame per slider position: digits 2..14, tolerance 1e-n.
const FRAMES=[];
for(let ex=2;ex<=14;ex++)FRAMES.push({ex,P:fitPanels(landauPhi,A,B,Math.pow(10,-ex))});

const C={ink:"#101b2c",accent:"#0057b8",dim:"#5a7090",grid:"#c5d2e4"};

// Landau curve path, drawn once outside the frames (same 700 steps as the widget).
let cd="";
for(let t=0;t<=700;t++){const x=A+(B-A)*t/700;
  cd+=(t?"L":"M")+r1(X(x))+" "+r1(Y(landauPhi(x)));}

const fills=P=>P.filter((p,j)=>j%2).map(p=>
  `<rect x="${r1(X(p.a))}" y="${padT}" width="${r1(X(p.b)-X(p.a))}" height="${H-padT-padB}" fill="${C.accent}" fill-opacity=".05"/>`).join("");
const bounds=P=>P.map(p=>`<line x1="${r1(X(p.a))}" y1="${padT}" x2="${r1(X(p.a))}" y2="${H-padB}"/>`).join("")
  +`<line x1="${r1(X(B))}" y1="${padT}" x2="${r1(X(B))}" y2="${H-padB}"/>`;
const interp=P=>P.map(p=>{const steps=Math.max(8,Math.round((p.b-p.a)/(B-A)*400));
  let d="";for(let t=0;t<=steps;t++){const x=p.a+(p.b-p.a)*t/steps;
    d+=(t?"L":"M")+r1(X(x))+" "+r1(Y(baryEval(x,p.xs,p.fs,p.w)));}
  return `<path d="${d}"/>`;}).join("");
const nodes=P=>P.flatMap(p=>p.xs.map((x,j)=>
  `<circle cx="${r1(X(x))}" cy="${r1(Y(p.fs[j]))}" r="3"/>`)).join("");

// 15 s cycle: 12 frames at 1 s each, last frame held 3 s.
const pf=v=>v.toFixed(6),E=1e-6;
let css=".fr{opacity:0}";
FRAMES.forEach((f,i)=>{
  const a=i*100/15,c=(i+1)*100/15;
  let k;
  if(i===0)k=`0%{opacity:1} ${pf(c)}%{opacity:1} ${pf(c+E)}%{opacity:0} 100%{opacity:0}`;
  else if(i===FRAMES.length-1)k=`0%{opacity:0} ${pf(a)}%{opacity:0} ${pf(a+E)}%{opacity:1} 100%{opacity:1}`;
  else k=`0%{opacity:0} ${pf(a)}%{opacity:0} ${pf(a+E)}%{opacity:1} ${pf(c)}%{opacity:1} ${pf(c+E)}%{opacity:0} 100%{opacity:0}`;
  css+=`.f${i}{animation:k${i} 15s linear infinite}@keyframes k${i}{${k}}`;});
css+=`@media (prefers-reduced-motion:reduce){.fr{animation:none}.f12{opacity:1}}`;

const yt=[0,0.1],xt=[-5,0,10,20,30,40,50,60];
const ylab=yt.map(v=>`<text x="${padL-12}" y="${r1(Y(v)+6)}" text-anchor="end" font-size="17" fill="${C.dim}">${v.toFixed(1)}</text>`).join("");
const xtks=xt.map(v=>`<text x="${r1(X(v))}" y="${H-padB+26}" text-anchor="middle" font-size="17" fill="${C.dim}">${v}</text>`).join("");
const vyc=(padT+H-padB)/2;

const svg=
`<?xml version="1.0" encoding="UTF-8"?>`
+`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" font-family="sans-serif">`
+`<title>Landau density and its piecewise interpolant panels as the requested digits go from 2 to 14</title>`
+`<style>${css}</style>`
+`<rect width="${W}" height="${H}" fill="#fff"/>`
+FRAMES.map((f,i)=>`<g class="fr f${i}">${fills(f.P)}</g>`).join("")
+`<rect x="${padL}" y="${padT}" width="${W-padL-padR}" height="${H-padT-padB}" fill="none" stroke="${C.grid}"/>`
+ylab
+`<path d="${cd}" fill="none" stroke="${C.dim}" stroke-width="2.2"/>`
+xtks
+`<text x="${r1((padL+W-padR)/2)}" y="${H-padB+50}" text-anchor="middle" font-size="19" fill="${C.ink}">λ</text>`
+`<text x="28" y="${vyc}" text-anchor="middle" font-size="19" fill="${C.dim}" transform="rotate(-90 28 ${vyc})">φ(λ), Landau</text>`
+`<text x="${padL+14}" y="${padT-16}" font-size="19" fill="${C.dim}">φ(λ), Landau</text>`
+`<text x="${padL+300}" y="${padT-16}" font-size="19" fill="${C.accent}">piecewise interpolant</text>`
+FRAMES.map((f,i)=>`<g class="fr f${i}"><g stroke="${C.grid}" stroke-width="1" stroke-dasharray="4 5">${bounds(f.P)}</g>`
  +`<g fill="none" stroke="${C.accent}" stroke-width="3.2">${interp(f.P)}</g>`
  +`<g fill="${C.accent}">${nodes(f.P)}</g>`
  +`<text x="${W-padR}" y="${padT-16}" text-anchor="end" font-size="19" fill="${C.ink}">1e-${f.ex} · ${f.P.length} panels</text>`
  +`</g>`).join("")
+`</svg>`;

const out=path.join(__dirname,"fitdemo.svg");
fs.writeFileSync(out,svg);
console.log(out,(Buffer.byteLength(svg)/1024).toFixed(1)+"KB","panels:",FRAMES.map(f=>f.P.length).join(","));
