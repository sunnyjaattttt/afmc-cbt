/* Sunny Prep — ambient dot animation. Only in EMPTY screen space (rect from bgdots.js 'place').
   A flock of gold/crimson dots keeps morphing: heart -> DNA helix -> "AFMC" -> medical cross -> "700+" -> heartbeat line. */
'use strict';
var cv, ctx, W = 0, H = 0, dpr = 1, paused = false, rect = null, last = 0, lastNeed = 0, slow = 0;
var N = 200, D = [], shapeI = 0, shapeT = 0, HOLD = 4200, tgt = null, tt = 0;
var COLS = ['#fcd34d', '#f5b942', '#fff1b8', '#f43f5e', '#fb923c'];

onmessage = function (ev) {
  var d = ev.data;
  if (d.canvas) { cv = d.canvas; W = d.W; H = d.H; dpr = d.dpr; size(); init(); }
  else if (d.t === 'size') { W = d.W; H = d.H; size(); }
  else if (d.t === 'pause') paused = true;
  else if (d.t === 'resume') { paused = false; last = 0; }
  else if (d.t === 'poke') poke(d.x, d.y);
  else if (d.t === 'place') { rect = d.rect; shapeT = 0; tgt = null; }
};
function size() { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function raf(f) { return self.requestAnimationFrame ? self.requestAnimationFrame(f) : setTimeout(function () { f(performance.now()); }, 33); }
function init() { for (var i = 0; i < N; i++) D.push({ x: Math.random() * W, y: Math.random() * H, tx: 0, ty: 0, r: Math.random() * 1.6 + 1.2, c: COLS[i % COLS.length], p: Math.random() * 6.3 }); raf(frame); }
function poke(x, y) { D.forEach(function (d) { var dx = d.x - x, dy = d.y - y, l = Math.hypot(dx, dy) || 1; if (l < 160) { d.x += dx / l * 55; d.y += dy / l * 55; } }); }

/* shape generators: return N points in unit box [-1,1] */
function heart() { var o = []; for (var i = 0; i < N; i++) { var t = i / N * 6.2832, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); o.push([x / 17, y / 17]); } return o; }
function dna(t) { var o = [], n = N / 2; for (var i = 0; i < n; i++) { var y = i / n * 2 - 1, a = y * 5 + t; o.push([Math.sin(a) * .55, y * .95]); o.push([Math.sin(a + Math.PI) * .55, y * .95]); } return o; }
function cross() { var o = [], a = Math.floor(N / 2); for (var i = 0; i < a; i++) { var u = i / a * 2 - 1; o.push([u * .85, 0]); o.push([0, u * .85]); } return o; }
function ecg() {
  var pts = [[-1, 0], [-.6, 0], [-.5, -.15], [-.4, 0], [-.25, 0], [-.18, .1], [-.1, -.85], [0, .8], [.08, 0], [.2, 0], [.3, -.2], [.42, 0], [1, 0]], o = [];
  var L = []; for (var i = 1; i < pts.length; i++) L.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); var tot = L.reduce(function (a, b) { return a + b; }, 0);
  for (var k = 0; k < N; k++) { var s = k / N * tot, j = 0; while (j < L.length - 1 && s > L[j]) { s -= L[j]; j++; } var f = s / L[j]; o.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]); }
  return o;
}
function text(str) {
  var c = new OffscreenCanvas(240, 120), x = c.getContext('2d'); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 ' + (str.length > 4 ? 64 : 90) + 'px serif'; x.fillText(str, 120, 62);
  var im = x.getImageData(0, 0, 240, 120).data, P = [];
  for (var yy = 0; yy < 120; yy += 3) for (var xx = 0; xx < 240; xx += 3) if (im[(yy * 240 + xx) * 4 + 3] > 128) P.push([(xx - 120) / 120, (yy - 60) / 60 * .5]);
  var o = []; for (var i = 0; i < N; i++) o.push(P.length ? P[Math.floor(i / N * P.length)] : [0, 0]); return o;
}
var SH = [heart, dna, function () { return text('AFMC'); }, cross, function () { return text('700+'); }, ecg];
var CACHE = {};
function pointsFor(i, t) { if (i === 1) return dna(t); if (!CACHE[i]) CACHE[i] = SH[i](); return CACHE[i]; }

function frame(now) {
  raf(frame);
  if (paused || !ctx) return;
  if (last && now - last < 30) return; var dt = last ? Math.min(60, now - last) : 16; last = now; var t0 = performance.now();
  ctx.clearRect(0, 0, W, H);
  if (!rect) { if (now - lastNeed > 4000) { lastNeed = now; postMessage('need'); } return; }
  shapeT += dt; tt += dt / 1000;
  if (shapeT > HOLD) { shapeT = 0; shapeI = (shapeI + 1) % SH.length; if (now - lastNeed > 1500) { lastNeed = now; postMessage('need'); } }
  var pts = pointsFor(shapeI, tt * 1.3), cx = rect.x + rect.w / 2, cy = rect.y + rect.h / 2, sc = Math.min(rect.w, rect.h) / 2 * .92, sx = Math.min(rect.w / 2 * .92, sc * 1.7);
  for (var i = 0; i < N; i++) {
    var d = D[i], p = pts[i], bx = cx + p[0] * (shapeI === 2 || shapeI === 4 || shapeI === 5 ? sx : sc), by = cy + p[1] * sc;
    var k = shapeI === 1 ? .22 : .07; d.x += (bx - d.x) * k + Math.sin(tt * 2 + d.p) * .25; d.y += (by - d.y) * k + Math.cos(tt * 2 + d.p) * .25;
    var tw = .55 + .45 * Math.sin(tt * 3 + d.p);
    ctx.globalAlpha = .35 + .65 * tw; ctx.fillStyle = d.c; ctx.beginPath(); ctx.arc(d.x, d.y, d.r * (.8 + .4 * tw), 0, 6.2832); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (performance.now() - t0 > 14) { if (++slow > 40) { paused = true; postMessage('slow'); } } else if (slow > 0) slow--;
}
