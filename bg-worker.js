/* Sunny Prep — ambient background: a small swarm of gold dots keeps assembling into shapes
   (stethoscope, DNA, heart, animals...), holds, dissolves, repeats. Runs in a Worker (OffscreenCanvas). */
'use strict';
var cv, ctx, W = 0, H = 0, dpr = 1, paused = false, running = false;
var N = 640, P = [], shapes = [], si = -1, phase = 0, phaseT = 0, last = 0, acc = 0, slowCount = 0, cx = 0, cy = 0;
var PH = [900, 2300, 4200, 1400]; // scatter, assemble, hold, dissolve (ms)

onmessage = function (ev) {
  var d = ev.data;
  if (d.canvas) { cv = d.canvas; W = d.W; H = d.H; dpr = d.dpr; size(); init(); }
  else if (d.t === 'size') { W = d.W; H = d.H; size(); }
  else if (d.t === 'pause') paused = true;
  else if (d.t === 'resume') { paused = false; last = 0; }
  else if (d.t === 'poke') poke(d.x, d.y);
};
function size() { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function raf(f) { return self.requestAnimationFrame ? self.requestAnimationFrame(f) : setTimeout(function () { f(performance.now()); }, 33); }

/* ---------- shapes: draw into a square canvas, sample lit pixels ---------- */
function mk(S) { var c = new OffscreenCanvas(S, S), x = c.getContext('2d'); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; return [c, x]; }
var DRAW = {
  stetho: function (x, S) {
    var u = S / 2, lw = S * 0.055; x.lineWidth = lw; x.translate(u, u);
    x.beginPath(); x.moveTo(-0.55 * u, -0.92 * u); x.lineTo(-0.55 * u, -0.15 * u); x.bezierCurveTo(-0.55 * u, 0.4 * u, 0, 0.35 * u, 0, 0.55 * u);
    x.moveTo(0.55 * u, -0.92 * u); x.lineTo(0.55 * u, -0.15 * u); x.bezierCurveTo(0.55 * u, 0.4 * u, 0, 0.35 * u, 0, 0.55 * u); x.stroke();
    x.beginPath(); x.moveTo(0, 0.55 * u); x.bezierCurveTo(0, 0.95 * u, 0.7 * u, 0.98 * u, 0.7 * u, 0.62 * u); x.stroke();
    x.beginPath(); x.arc(0.7 * u, 0.5 * u, 0.2 * u, 0, 6.2832); x.fill();
    [-0.55, 0.55].forEach(function (e) { x.beginPath(); x.arc(e * u, -0.95 * u, 0.09 * u, 0, 6.2832); x.fill(); });
  },
  dna: function (x, S) {
    var u = S / 2; x.lineWidth = S * 0.045; x.translate(u, u);
    for (var s = 0; s < 2; s++) { x.beginPath(); for (var i = 0; i <= 60; i++) { var t = i / 60, y = (t * 2 - 1) * 0.95 * u, xx = Math.sin(t * 6.2832 * 1.5 + s * Math.PI) * 0.5 * u; i ? x.lineTo(xx, y) : x.moveTo(xx, y); } x.stroke(); }
    x.lineWidth = S * 0.03; for (var k = 0; k < 13; k++) { var tt = k / 12, yy = (tt * 2 - 1) * 0.95 * u, xa = Math.sin(tt * 6.2832 * 1.5) * 0.5 * u; x.beginPath(); x.moveTo(xa, yy); x.lineTo(-xa, yy); x.stroke(); }
  },
  heart: function (x, S) {
    var u = S / 2; x.translate(u, u * 1.05); x.beginPath();
    for (var i = 0; i <= 100; i++) { var t = i / 100 * 6.2832, hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); var px = hx / 17 * u * 0.95, py = hy / 17 * u * 0.95; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.closePath(); x.fill();
  },
  cross: function (x, S) { var u = S / 2, a = u * 0.34, b = u * 0.95; x.translate(u, u); x.fillRect(-a, -b, a * 2, b * 2); x.fillRect(-b, -a, b * 2, a * 2); }
};
var EMOJI = ['🦁', '🐅', '🦅', '🦉', '🐘', '🐎', '🧠', '🔬', '🐬', '🐍', '🦋', '🐢'];
var ORDER = ['stetho', 'e', 'dna', 'e', 'heart', 'e', 'cross', 'e'];
var ei = 0, oi = 0;
function sample(kind) {
  var S = Math.round(Math.max(150, Math.min(Math.min(W, H) * 0.7, 420))), p = mk(S), c = p[0], x = p[1];
  if (kind === 'e') { var ch = EMOJI[(ei++ + (Math.random() * EMOJI.length | 0)) % EMOJI.length]; x.font = Math.round(S * 0.86) + 'px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, S / 2, S * 0.54); }
  else DRAW[kind](x, S);
  var d = x.getImageData(0, 0, S, S).data, pts = [], minx = S, maxx = 0, miny = S, maxy = 0;
  for (var yy = 0; yy < S; yy += 2) for (var xx = 0; xx < S; xx += 2) { if (d[(yy * S + xx) * 4 + 3] > 120) { pts.push(xx, yy); if (xx < minx) minx = xx; if (xx > maxx) maxx = xx; if (yy < miny) miny = yy; if (yy > maxy) maxy = yy; } }
  var cnt = pts.length / 2; if (cnt < 40) return null;
  if (kind === 'e' && cnt * 4 / ((maxx - minx + 2) * (maxy - miny + 2)) > 0.9) return null; // missing emoji font => solid box: skip
  var out = [], idx = []; for (var i = 0; i < cnt; i++) idx.push(i);
  for (var j = idx.length - 1; j > 0; j--) { var r = Math.random() * (j + 1) | 0, t = idx[j]; idx[j] = idx[r]; idx[r] = t; }
  for (var q = 0; q < Math.min(N, cnt); q++) { var id = idx[q]; out.push(pts[id * 2] - S / 2, pts[id * 2 + 1] - S / 2); }
  return out;
}
function nextShape() {
  for (var tries = 0; tries < 6; tries++) {
    var kind = ORDER[oi++ % ORDER.length], s = sample(kind);
    if (s) return s;
  }
  return null;
}

/* ---------- particles ---------- */
function init() {
  for (var i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0, hx: Math.random() * W, hy: Math.random() * H, on: false, r: 1 + Math.random() * 0.9 });
  begin();
  running = true; raf(frame);
}
function begin() {
  var s = nextShape(); shapes = s || [];
  cx = W * (0.3 + Math.random() * 0.4); cy = H * (0.35 + Math.random() * 0.3);
  for (var i = 0; i < N; i++) {
    var p = P[i]; p.hx = Math.random() * W; p.hy = Math.random() * H;
    if (i * 2 < shapes.length) { p.on = true; p.sx = shapes[i * 2]; p.sy = shapes[i * 2 + 1]; } else p.on = false;
  }
  phase = 0; phaseT = 0;
}
function poke(x, y) {
  for (var i = 0; i < N; i++) { var p = P[i], dx = p.x - x, dy = p.y - y, d2 = dx * dx + dy * dy; if (d2 < 14400 && d2 > 1) { var d = Math.sqrt(d2), f = (120 - d) / 120 * 7; p.vx += dx / d * f; p.vy += dy / d * f; } }
}
function frame(now) {
  raf(frame);
  if (paused) { last = 0; return; }
  if (!last) last = now; var dt = now - last;
  if (dt < 30) return; // ~30 fps cap
  last = now; if (dt > 100) dt = 100;
  var t0 = performance.now();
  phaseT += dt; if (phaseT >= PH[phase]) { phaseT = 0; phase++; if (phase > 3) { begin(); } }
  var k = phase === 1 ? 0.012 : phase === 2 ? 0.02 : phase === 3 ? 0.004 : 0.003, damp = 0.9;
  ctx.clearRect(0, 0, W, H);
  var alpha = phase === 2 ? 0.30 : 0.18;
  for (var i = 0; i < N; i++) {
    var p = P[i], tx, ty;
    if (phase === 1 || phase === 2) { if (p.on) { tx = cx + p.sx; ty = cy + p.sy; } else { tx = p.hx; ty = p.hy; } }
    else { tx = p.hx; ty = p.hy; }
    if (phase === 2 && p.on) { tx += Math.sin(now / 600 + i) * 0.8; ty += Math.cos(now / 700 + i) * 0.8; }
    p.vx = (p.vx + (tx - p.x) * k * dt * 0.06) * damp; p.vy = (p.vy + (ty - p.y) * k * dt * 0.06) * damp;
    if (phase === 0 || phase === 3 || !p.on) { p.vx += (Math.random() - 0.5) * 0.25; p.vy += (Math.random() - 0.5) * 0.25; }
    p.x += p.vx; p.y += p.vy;
    ctx.fillStyle = (p.on && phase === 2) ? '#ffd27a' : '#e8a317';
    ctx.globalAlpha = (p.on && phase >= 1 && phase <= 2) ? alpha + 0.12 : alpha * 0.7;
    var r = p.r * (p.on && phase === 2 ? 1.25 : 1);
    ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
  }
  ctx.globalAlpha = 1;
  // self-protection: if drawing itself is slow, stop the effect entirely
  var cost = performance.now() - t0; if (cost > 14) { if (++slowCount > 20) { paused = true; postMessage('slow'); } } else if (slowCount > 0) slowCount--;
}
