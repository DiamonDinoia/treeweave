// SPDX-License-Identifier: BSD-3-Clause
/* Adaptive panels demo, ported from the Fermilab 2026 talk.
   Numerics and drawing logic are unchanged, so the panel counts match the talk. */
const COL={ink:"#101b2c",accent:"#0057b8",warn:"#b02a1a",good:"#1a6e48",
           dim:"#5a7090",grid:"#c5d2e4",faint:"#dce9f7",node:"#0057b8"};
const MONO="IBM Plex Mono, monospace";

/* --- Landau phi(l) = (1/2 pi i) int exp(s ln s + l s) ds, to 2e-15 of the peak against scipy.
       l >= 0: the real form (1/pi) int_0^inf exp(-t ln t - l t) sin(pi t) dt, exp-sinh rule.
       l < 0: the vertical line through the saddle s0 = exp(-1-l), 16-point Gauss-Legendre panels.
       The real form cancels there: at l = -5 its integrand reaches e^54. --- */
const LANDAU=(function(){
  const n=16,gx=[],gw=[];
  for(let i=0;i<n;i++){let z=Math.cos(Math.PI*(i+0.75)/(n+0.5)),dp=0;
    for(let it=0;it<100;it++){let p0=1,p1=z;
      for(let k=2;k<=n;k++){const p2=((2*k-1)*z*p1-(k-1)*p0)/k;p0=p1;p1=p2;}
      dp=n*(z*p1-p0)/(z*z-1);const dz=p1/dp;z-=dz;if(Math.abs(dz)<1e-16)break;}
    gx.push(z);gw.push(2/((1-z*z)*dp*dp));}
  function f(l){
    if(l>=0){const h=1/64;let s=0;
      for(let k=-384;k<=256;k++){const u=k*h,t=Math.exp(Math.PI/2*Math.sinh(u));
        s+=Math.exp(-t*Math.log(t)-l*t)*Math.sin(Math.PI*t)*t*Math.PI/2*Math.cosh(u);if(t>40)break;}
      return s*h/Math.PI;}
    const c=Math.exp(-1-l),H=0.25+Math.sqrt(c)/4;let s=0;
    for(let p=0;p<4000;p++){let ps=0;
      for(let i=0;i<n;i++){const y=H*(p+(gx[i]+1)/2),lr=Math.log(Math.hypot(c,y)),th=Math.atan2(y,c);
        ps+=gw[i]*Math.exp(c*lr-y*th+l*c)*Math.cos(y*lr+c*th+l*y);}
      s+=ps*H/2;if(p>8&&Math.abs(ps)<1e-20*Math.abs(s))break;}
    return s/Math.PI;}
  return{f,A:-5,B:60,peak:f(-0.22278)};})();

/* --- shared interpolation helpers (barycentric, Berrut & Trefethen). baryEval is the first
       (modified Lagrange) form, backward stable on any nodes (Higham 2004). --- */
function baryW(xs){const n=xs.length,w=[];
  for(let j=0;j<n;j++){let p=1;for(let k=0;k<n;k++)if(k!==j)p*=(xs[j]-xs[k]);w.push(1/p);}
  return w;}
function baryEval(x,xs,fs,w){let s=0,l=1;
  for(let j=0;j<xs.length;j++){const d=x-xs[j];if(d===0)return fs[j];s+=w[j]*fs[j]/d;l*=d;}
  return l*s;}

/* --- adaptive panels, treeweave's rule: fit at `degree` Chebyshev nodes of the first kind,
       bisect while |f-p| at the 8 cell midpoints exceeds tol. A panel that passes that test is
       re-checked at 4*degree interior points plus its two endpoints, so the check cost scales
       with the degree and not with a fixed grid. Splitting stops at depth 12.
       `cap` bounds the panel count: the fit then stops early and sets out.capped. --- */
function fitPanels(f,A,B,tol,degree=8,cap){
  const D=degree,NK=8,out=[],C=(cap===undefined)?Infinity:cap;
  (function rec(a,b,depth){if(out.length>=C){out.capped=true;return;}
    const xs=[],fs=[];
    for(let j=0;j<D;j++){const x=(a+b)/2+(b-a)/2*Math.cos(Math.PI*(2*j+1)/(2*D));xs.push(x);fs.push(f(x));}
    const w=baryW(xs);let e=0;
    for(let t=0;t<NK;t++){const x=a+(b-a)*(t+0.5)/NK;e=Math.max(e,Math.abs(baryEval(x,xs,fs,w)-f(x)));}
    if(e>tol&&depth<12){const m=(a+b)/2;rec(a,m,depth+1);rec(m,b,depth+1);}
    else{const n=4*D;let ed=0;
      for(let t=0;t<=n+1;t++){const x=t===0?a:t===n+1?b:a+(b-a)*t/(n+1);
        ed=Math.max(ed,Math.abs(baryEval(x,xs,fs,w)-f(x)));}
      if(ed>tol&&depth<12){const m=(a+b)/2;rec(a,m,depth+1);rec(m,b,depth+1);}
      else out.push({a,b,xs,fs,w});}})(A,B,0);
  return out;}

/* --- the widget: the function curve, its panels, and the digits control. --- */
if(typeof document!=="undefined"){
/* the cap stays above the largest default-degree panel count over the digits slider, so the full default sweep shows */
const PANEL_CAP=100;
function panelsDemo(id,f,A,B,Ylo,Yhi,yt,xt,flab,xlab){const cv=document.getElementById(id+"Canvas");if(!cv)return;
  const ctx=cv.getContext("2d");
  const vlabel=(t,yc)=>{ctx.save();ctx.translate(28,yc);ctx.rotate(-Math.PI/2);
    ctx.textAlign="center";ctx.fillStyle=COL.dim;ctx.font="19px "+MONO;ctx.fillText(t,0,0);
    ctx.restore();};
  function paint(P,deg){const W=cv.width,H=cv.height,padL=90,padR=48,padT=52,padB=56;
    ctx.clearRect(0,0,W,H);
    const X=x=>padL+(x-A)/(B-A)*(W-padL-padR),Y=y=>H-padB-(y-Ylo)/(Yhi-Ylo)*(H-padT-padB);
    P.forEach((p,i)=>{if(i%2){ctx.fillStyle="rgba(0,87,184,.05)";
      ctx.fillRect(X(p.a),padT,X(p.b)-X(p.a),H-padT-padB);}});
    ctx.strokeStyle=COL.grid;ctx.lineWidth=1;ctx.setLineDash([4,5]);
    P.forEach(p=>{ctx.beginPath();ctx.moveTo(X(p.a),padT);ctx.lineTo(X(p.a),H-padB);ctx.stroke();});
    ctx.beginPath();ctx.moveTo(X(B),padT);ctx.lineTo(X(B),H-padB);ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=COL.grid;ctx.strokeRect(padL,padT,W-padL-padR,H-padT-padB);
    ctx.textAlign="right";ctx.font="17px "+MONO;ctx.fillStyle=COL.dim;
    for(const v of yt)ctx.fillText(v.toFixed(1),padL-12,Y(v)+6);
    ctx.strokeStyle=COL.dim;ctx.lineWidth=2.2;ctx.beginPath();
    for(let t=0;t<=700;t++){const x=A+(B-A)*t/700;
      t?ctx.lineTo(X(x),Y(f(x))):ctx.moveTo(X(x),Y(f(x)));}
    ctx.stroke();
    let maxe=0;ctx.strokeStyle=COL.accent;ctx.lineWidth=3.2;
    P.forEach(p=>{ctx.beginPath();const steps=Math.max(8,Math.round((p.b-p.a)/(B-A)*400));
      for(let t=0;t<=steps;t++){const x=p.a+(p.b-p.a)*t/steps,y=baryEval(x,p.xs,p.fs,p.w);
        maxe=Math.max(maxe,Math.abs(y-f(x)));t?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y));}
      ctx.stroke();});
    ctx.fillStyle=COL.node;
    P.forEach(p=>p.xs.forEach((x,j)=>{ctx.beginPath();ctx.arc(X(x),Y(p.fs[j]),3,0,7);ctx.fill();}));
    ctx.textAlign="center";ctx.fillStyle=COL.dim;ctx.font="17px "+MONO;
    for(const xl of xt)ctx.fillText(xl,X(xl),H-padB+26);
    ctx.font="19px "+MONO;ctx.fillStyle=COL.ink;ctx.fillText(xlab,(padL+W-padR)/2,H-padB+50);
    vlabel(flab.split(" =")[0],(padT+H-padB)/2);
    ctx.textAlign="left";ctx.font="19px "+MONO;ctx.fillStyle=COL.dim;
    ctx.fillText(flab,padL+14,padT-16);
    ctx.fillStyle=COL.accent;ctx.fillText("piecewise interpolant",padL+300,padT-16);
    document.getElementById(id+"Readout").innerHTML=P.capped
      ?"<b>"+P.length+"</b> panels &middot; degree "+deg+" &middot; more than "
        +PANEL_CAP+" panels are needed"
      :"<b>"+P.length+"</b> panels &middot; degree "
        +deg+" &middot; &Vert;p&minus;f&Vert;<sub>&infin;</sub> <b>"+maxe.toExponential(1)+"</b>";}
  const memo=new Map();let timer=0;
  function compute(){clearTimeout(timer);
    const ex=+document.getElementById(id+"Tol").value,tol=Math.pow(10,-ex),
      deg=+document.getElementById(id+"Deg").value;
    document.getElementById(id+"Tolval").textContent="1e-"+ex;
    document.getElementById(id+"Degval").textContent=deg;
    const key=deg+":"+ex;let P=memo.get(key);
    if(!P){P=fitPanels(f,A,B,tol,deg+1,PANEL_CAP);memo.set(key,P);}
    paint(P,deg);}
  /* fit only after 150 ms with no slider input, or on the change event; while the slider
     moves the last fit stays painted */
  function schedule(){clearTimeout(timer);timer=setTimeout(compute,150);}
  for(const el of [document.getElementById(id+"Tol"),document.getElementById(id+"Deg")]){
    el.addEventListener("input",schedule);el.addEventListener("change",compute);}
  compute();}
/* Sphinx loads this file in <head> without defer, so wait for the DOM once. */
const initFitdemo=()=>panelsDemo("fitdemo",LANDAU.f,-5,60,-.015,.2,[0,0.1],[-5,0,10,20,30,40,50,60],"φ(λ), Landau","λ");
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initFitdemo);
else initFitdemo();
}

/* one guard: node gets the numerics, the browser keeps the widget above. */
if(typeof module!=="undefined")module.exports={fitPanels,landauPhi:LANDAU.f};
