/* Sunny Prep — ambient dots. The main thread tells us where the screen is EMPTY ('place' rect);
   we keep assembling clear, evenly spaced dot-shapes (stethoscope, DNA, heart, animals...) only there. */
'use strict';
var cv, ctx, W = 0, H = 0, dpr = 1, paused = false;
var MAXN = 2400, P = [], M = 0, phase = 3, phaseT = 0, last = 0, slowCount = 0;
var pending = null, rect = null, box = null, idle = true, lastNeed = 0, DOT = 1, kinds = null;
var PH = [600, 2100, 4800, 1200]; // scatter, assemble, hold, dissolve (ms)

onmessage = function (ev) {
  var d = ev.data;
  if (d.canvas) { cv = d.canvas; W = d.W; H = d.H; dpr = d.dpr; size(); init(); }
  else if (d.t === 'size') { W = d.W; H = d.H; size(); }
  else if (d.t === 'pause') paused = true;
  else if (d.t === 'resume') { paused = false; last = 0; }
  else if (d.t === 'poke') poke(d.x, d.y);
  else if (d.t === 'place') place(d.rect);
  else if (d.t === 'kinds') kinds = d.list;
};
function size() { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function raf(f) { return self.requestAnimationFrame ? self.requestAnimationFrame(f) : setTimeout(function () { f(performance.now()); }, 33); }

/* ---- the screen's empty region changed: keep the current shape only if it still fits ---- */
function place(r) {
  pending = r;
  if (!r) { if (!idle && phase !== 3) { phase = 3; phaseT = 0; } return; }
  if (idle) return;
  if (box && (box.x0 < r.x - 6 || box.y0 < r.y - 6 || box.x1 > r.x + r.w + 6 || box.y1 > r.y + r.h + 6)) { phase = 3; phaseT = 0; }
}

/* ---- shapes: draw into a square canvas, then sample on an even grid (clear outline, small gaps) ---- */
function mk(S) { var c = new OffscreenCanvas(S, S), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; return [c, x]; }
var DRAW = {
  stetho: function (x, S) {
    var u = S / 2; x.lineWidth = S * 0.06; x.translate(u, u);
    x.beginPath(); x.moveTo(-0.55 * u, -0.9 * u); x.lineTo(-0.55 * u, -0.15 * u); x.bezierCurveTo(-0.55 * u, 0.4 * u, 0, 0.35 * u, 0, 0.55 * u);
    x.moveTo(0.55 * u, -0.9 * u); x.lineTo(0.55 * u, -0.15 * u); x.bezierCurveTo(0.55 * u, 0.4 * u, 0, 0.35 * u, 0, 0.55 * u); x.stroke();
    x.beginPath(); x.moveTo(0, 0.55 * u); x.bezierCurveTo(0, 0.98 * u, 0.7 * u, 1.0 * u, 0.7 * u, 0.62 * u); x.stroke();
    x.beginPath(); x.arc(0.7 * u, 0.48 * u, 0.2 * u, 0, 6.2832); x.fill();
    [-0.55, 0.55].forEach(function (e) { x.beginPath(); x.arc(e * u, -0.93 * u, 0.1 * u, 0, 6.2832); x.fill(); });
  },
  dna: function (x, S) {
    var u = S / 2; x.lineWidth = S * 0.05; x.translate(u, u);
    for (var s = 0; s < 2; s++) { x.beginPath(); for (var i = 0; i <= 80; i++) { var t = i / 80, y = (t * 2 - 1) * 0.95 * u, xx = Math.sin(t * 6.2832 * 1.5 + s * Math.PI) * 0.5 * u; i ? x.lineTo(xx, y) : x.moveTo(xx, y); } x.stroke(); }
    x.lineWidth = S * 0.035; for (var k = 0; k < 13; k++) { var tt = k / 12, yy = (tt * 2 - 1) * 0.95 * u, xa = Math.sin(tt * 6.2832 * 1.5) * 0.5 * u; x.beginPath(); x.moveTo(xa, yy); x.lineTo(-xa, yy); x.stroke(); }
  },
  heart: function (x, S) {
    var u = S / 2; x.translate(u, u * 1.05); x.beginPath();
    for (var i = 0; i <= 120; i++) { var t = i / 120 * 6.2832, hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); var px = hx / 17 * u * 0.95, py = hy / 17 * u * 0.95; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.closePath(); x.fill();
  },
  cross: function (x, S) { var u = S / 2, a = u * 0.34, b = u * 0.95; x.translate(u, u); x.fillRect(-a, -b, a * 2, b * 2); x.fillRect(-b, -a, b * 2, a * 2); }
};
var EMOJI = ['🦁', '🐅', '🦅', '🦉', '🐘', '🐎', '🧠', '🔬', '🐬', '🐍', '🦋', '🐢'];
var ORDER = ['stetho', 'e', 'dna', 'e', 'heart', 'e', 'cross', 'e'], oi = 0, ei = (Math.random() * 12) | 0;
function sample(kind, S, g) {
  var p = mk(S), x = p[1];
  if (kind === 'e') { var ch = EMOJI[ei++ % EMOJI.length]; x.font = Math.round(S * 0.8) + 'px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, S / 2, S * 0.54); }
  else DRAW[kind](x, S);
  var d = x.getImageData(0, 0, S, S).data, out = [], tot = 0, lit = 0;
  for (var yy = g / 2; yy < S; yy += g) for (var xx = g / 2; xx < S; xx += g) {
    tot++; var jx = xx + (Math.random() - 0.5) * g * 0.3, jy = yy + (Math.random() - 0.5) * g * 0.3;
    var ix = Math.max(0, Math.min(S - 1, jx | 0)), iy = Math.max(0, Math.min(S - 1, jy | 0));
    if (d[(iy * S + ix) * 4 + 3] > 110) { lit++; out.push(jx - S / 2, jy - S / 2); }
  }
  if (lit < 30) return null;
  if (kind === 'e' && lit / tot > 0.85) return null; // emoji font missing => solid box
  if (out.length / 2 > MAXN) out.length = MAXN * 2;
  return out;
}

/* ---- particles ---- */
function init() { for (var i = 0; i < MAXN; i++) P.push({ x: W / 2, y: H / 2, vx: 0, vy: 0, hx: 0, hy: 0, sx: 0, sy: 0, r: 1 }); raf(frame); }
function begin() {
  if (!pending) { idle = true; M = 0; box = null; return; }
  rect = pending;
  var S = Math.round(Math.max(90, Math.min(Math.min(rect.w, rect.h) * 0.96, 440)));
  var g = Math.max(3.4, S / 62); DOT = Math.max(0.85, Math.min(1.5, g * 0.24));
  var s = null;
  for (var tries = 0; tries < 8 && !s; tries++) { var kind = kinds ? kinds[oi++ % kinds.length] : ORDER[oi++ % ORDER.length]; s = sample(kind, S, g); }
  if (!s) { idle = true; M = 0; return; }
  idle = false; M = s.length / 2;
  var cx = rect.x + rect.w / 2, cy = rect.y + rect.h / 2;
  box = { x0: cx - S / 2, y0: cy - S / 2, x1: cx + S / 2, y1: cy + S / 2 };
  for (var i = 0; i < MAXN; i++) {
    var p = P[i]; p.hx = rect.x + Math.random() * rect.w; p.hy = rect.y + Math.random() * rect.h;
    if (i < M) { p.sx = cx + s[i * 2]; p.sy = cy + s[i * 2 + 1]; }
  }
  phase = 0; phaseT = 0;
}
function poke(x, y) {
  for (var i = 0; i < M; i++) { var p = P[i], dx = p.x - x, dy = p.y - y, d2 = dx * dx + dy * dy; if (d2 < 10000 && d2 > 1) { var d = Math.sqrt(d2), f = (100 - d) / 100 * 6; p.vx += dx / d * f; p.vy += dy / d * f; } }
}
function frame(now) {
  raf(frame);
  if (paused) { last = 0; return; }
  if (!last) last = now; var dt = now - last;
  if (dt < 30) return; last = now; if (dt > 100) dt = 100;
  if (idle) { // nothing empty on screen: stay invisible, keep asking
    if (W) ctx.clearRect(0, 0, W, H);
    if (now - lastNeed > 4000) { lastNeed = now; postMessage('need'); }
    if (pending) begin();
    return;
  }
  var t0 = performance.now();
  phaseT += dt;
  if (phaseT >= PH[phase]) { phaseT = 0; phase++; if (phase > 3) { postMessage('need'); begin(); if (idle) return; } }
  ctx.clearRect(0, 0, W, H);
  var k = phase === 1 ? 0.0125 : phase === 2 ? 0.022 : 0.004, A;
  if (phase === 0) A = 0.25 + 0.4 * (phaseT / PH[0]);
  else if (phase === 1) A = 0.65 + 0.2 * (phaseT / PH[1]);
  else if (phase === 2) A = 0.88;
  else A = 0.88 * (1 - phaseT / PH[3]);
  var half = M >> 1, r = DOT * (phase === 2 ? 1.1 : 1);
  for (var pass = 0; pass < 2; pass++) {
    ctx.fillStyle = pass ? '#f5b942' : '#ffe0a0'; ctx.globalAlpha = A;
    var a = pass ? half : 0, b = pass ? M : half;
    for (var i = a; i < b; i++) {
      var p = P[i], tx, ty;
      if (phase === 1 || phase === 2) { tx = p.sx; ty = p.sy; if (phase === 2) { tx += Math.sin(now / 700 + i) * 0.5; ty += Math.cos(now / 800 + i) * 0.5; } }
      else { tx = p.hx; ty = p.hy; }
      p.vx = (p.vx + (tx - p.x) * k * dt * 0.06) * 0.9; p.vy = (p.vy + (ty - p.y) * k * dt * 0.06) * 0.9;
      if (phase === 0 || phase === 3) { p.vx += (Math.random() - 0.5) * 0.2; p.vy += (Math.random() - 0.5) * 0.2; }
      p.x += p.vx; p.y += p.vy;
      ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
    }
  }
  ctx.globalAlpha = 1;
  var cost = performance.now() - t0; if (cost > 14) { if (++slowCount > 20) { paused = true; postMessage('slow'); } } else if (slowCount > 0) slowCount--;
}
