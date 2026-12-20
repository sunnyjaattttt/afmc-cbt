/* Sunny Prep — permanent ambient animation: a cheetah sprinting across a dot-matrix savanna.
   Drawn in the EMPTY screen space only (rect from bgdots.js). Scene is rendered at low resolution and shown as a very dense
   LED/halftone dot grid (tiny, but visibly separated dots). Runs in a worker; auto-reduces dot density on slow devices instead of stopping. */
'use strict';
var cv, ctx, W = 0, H = 0, dpr = 1, paused = false, rect = null, last = 0, lastNeed = 0;
var LR, L, T, Tc, dotPat, S = null, boost = 0, ph = 0, sc = 0, tm = 0, parts = [], dens = 1, slowN = 0, SPOTS = [], STARS = [];
var TAU = 6.2832;

onmessage = function (ev) {
  var d = ev.data;
  if (d.canvas) { cv = d.canvas; W = d.W; H = d.H; dpr = d.dpr; size(); seed(); raf(frame); }
  else if (d.t === 'size') { W = d.W; H = d.H; size(); S = null; }
  else if (d.t === 'pause') paused = true;
  else if (d.t === 'resume') { paused = false; last = 0; }
  else if (d.t === 'poke') { boost = 1; }
  else if (d.t === 'place') { rect = d.rect; }
};
function size() { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function raf(f) { return self.requestAnimationFrame ? self.requestAnimationFrame(f) : setTimeout(function () { f(performance.now()); }, 33); }
function rnd(a) { a = (a * 9301 + 49297) % 233280; return a / 233280; }
function seed() {
  var s = 7; for (var i = 0; i < 70; i++) { s = rnd(s) * 233280 | 0; var a = rnd(s); s = rnd(s + 3) * 233280 | 0; var b = rnd(s); s = rnd(s + 5) * 233280 | 0; var c = rnd(s); SPOTS.push([a, b, c]); }
  for (var j = 0; j < 40; j++) { s = rnd(s + 11) * 233280 | 0; var x = rnd(s); s = rnd(s + 13) * 233280 | 0; var y = rnd(s); s = rnd(s + 17) * 233280 | 0; STARS.push([x, y, rnd(s) * 6]); }
}

/* ---------- build buffers for current rect ---------- */
function setup() {
  var cd = Math.max(4, Math.round(3 * dpr * dens));            // device px per dot cell
  var asp = Math.max(1.3, Math.min(1.9, rect.w / rect.h));
  var sw = Math.min(rect.w, rect.h * asp);
  var cols = Math.floor(sw * dpr / cd), rows = Math.floor(cols / asp);
  if (cols < 40 || rows < 24) { S = null; return false; }
  S = { cd: cd, cols: cols, rows: rows, hh: rows / cols, rx: rect.x, ry: rect.y, rw: rect.w, rh: rect.h, dens: dens };
  LR = new OffscreenCanvas(cols, rows); L = LR.getContext('2d');
  T = new OffscreenCanvas(cols * cd, rows * cd); Tc = T.getContext('2d');
  var dc = new OffscreenCanvas(cd, cd), x = dc.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(cd / 2, cd / 2, cd * 0.39, 0, TAU); x.fill();
  dotPat = Tc.createPattern(dc, 'repeat'); return true;
}

/* ---------- scene ---------- */
function mod(a, b) { return ((a % b) + b) % b; }
function ik(hx, hy, fx, fy, l1, l2, bend) {
  var dx = fx - hx, dy = fy - hy, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.002), a = Math.atan2(dy, dx);
  var c = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))), b = Math.acos(c), ka = a + bend * b;
  var kx = hx + l1 * Math.cos(ka), ky = hy + l1 * Math.sin(ka), ex = hx + d * Math.cos(a), ey = hy + d * Math.sin(a);
  return { kx: kx, ky: ky, fx: ex, fy: ey };
}
function legPath(p, hx, hy, Ax, bend, off) {
  var s = mod(p / TAU + off, 1), gy = 0, fx, fy, ST = 0.36;
  if (s < ST) { var t = s / ST; fx = hx + Ax * (1 - 2 * t); fy = gy; }
  else { var u = (s - ST) / (1 - ST); fx = hx - Ax + 2 * Ax * u; fy = gy - 0.19 * Math.sin(Math.PI * u); }
  var r = ik(hx, hy, fx, fy, 0.20, 0.20, bend); r.s = s; return r;
}
function limb(r, hx, hy, col, w1, w2) {
  L.lineCap = 'round'; L.lineJoin = 'round'; L.strokeStyle = col;
  L.lineWidth = w1; L.beginPath(); L.moveTo(hx, hy); L.lineTo(r.kx, r.ky); L.stroke();
  L.lineWidth = w2; L.beginPath(); L.moveTo(r.kx, r.ky); L.lineTo(r.fx, r.fy); L.stroke();
  L.fillStyle = col; L.beginPath(); L.ellipse(r.fx + 0.012, r.fy - 0.004, 0.04, 0.024, 0, 0, TAU); L.fill();
}
function drawScene(dt) {
  var cols = S.cols, hh = S.hh, g = hh * 0.80, i, x, y;
  L.setTransform(cols, 0, 0, cols, 0, 0); L.globalAlpha = 1; L.clearRect(0, 0, 1, hh);
  /* sky */
  var sk = L.createLinearGradient(0, 0, 0, g); sk.addColorStop(0, '#0e0208'); sk.addColorStop(.55, '#3b0916'); sk.addColorStop(.88, '#a3243a'); sk.addColorStop(1, '#f08a3a');
  L.fillStyle = sk; L.fillRect(0, 0, 1, hh);
  for (i = 0; i < STARS.length; i++) { var st = STARS[i]; if (st[1] * hh > g * .55) continue; L.globalAlpha = .35 + .5 * Math.abs(Math.sin(tm * 1.6 + st[2])); L.fillStyle = '#fff2c4'; L.fillRect(st[0], st[1] * hh, 1.2 / cols, 1.2 / cols); }
  L.globalAlpha = 1;
  /* sun */
  var sx = .74, sy = g - .075 * hh * 1.9, sg = L.createRadialGradient(sx, sy, 0, sx, sy, .2); sg.addColorStop(0, '#fff6cc'); sg.addColorStop(.28, '#ffc94d'); sg.addColorStop(.55, '#ef6a2acc'); sg.addColorStop(1, '#ef6a2a00');
  L.fillStyle = sg; L.beginPath(); L.arc(sx, sy, .2, 0, TAU); L.fill();
  /* hills (parallax) */
  var H1 = [['#5a1024', .020, .075, 2.0, 5.0, .30], ['#3a0a18', .045, .045, 3.0, 7.0, .60]];
  H1.forEach(function (h) {
    L.fillStyle = h[0]; L.beginPath(); L.moveTo(0, hh);
    for (x = 0; x <= 1.0001; x += .02) { y = g - h[2] * hh - h[1] * hh * (Math.sin((x + sc * h[5]) * h[3] * TAU) + .5 * Math.sin((x + sc * h[5]) * h[4] * TAU)); L.lineTo(x, y); }
    L.lineTo(1, hh); L.closePath(); L.fill();
  });
  /* acacia */
  var ax = 1.25 - mod(sc * .9, 1.6); if (ax > -.2 && ax < 1.2) {
    L.fillStyle = '#12030a'; L.fillRect(ax - .006, g - .13 * hh * 1.5, .012, .13 * hh * 1.5);
    L.beginPath(); L.ellipse(ax, g - .13 * hh * 1.5, .085, .018, 0, 0, TAU); L.fill(); L.beginPath(); L.ellipse(ax - .04, g - .13 * hh * 1.5 + .012, .05, .014, 0, 0, TAU); L.fill(); L.beginPath(); L.ellipse(ax + .05, g - .13 * hh * 1.5 + .01, .045, .013, 0, 0, TAU); L.fill();
  }
  /* ground */
  var gr = L.createLinearGradient(0, g, 0, hh); gr.addColorStop(0, '#7a2a12'); gr.addColorStop(.25, '#4a160a'); gr.addColorStop(1, '#1b0604'); L.fillStyle = gr; L.fillRect(0, g, 1, hh - g);
  L.fillStyle = '#f2a93b'; L.fillRect(0, g, 1, 1.1 / cols);
  L.lineCap = 'round';
  for (i = 0; i < 16; i++) { x = mod(i * .0713 - sc * 3.8, 1.1) - .05; y = g + (.012 + (i % 4) * .016) * hh * 2.4; if (y > hh - .004) continue; L.strokeStyle = i % 2 ? '#a8481c' : '#e08a2e'; L.lineWidth = 1.2 / cols; L.beginPath(); L.moveTo(x, y); L.lineTo(x + .035 + (i % 3) * .02, y); L.stroke(); }
  /* grass tufts, fast */
  L.fillStyle = '#c47a28';
  for (i = 0; i < 7; i++) { x = mod(i * .157 - sc * 5.2, 1.1) - .05; L.beginPath(); L.moveTo(x - .008, g + 1 / cols); L.lineTo(x, g - .022); L.lineTo(x + .002, g + 1 / cols); L.lineTo(x + .01, g - .015); L.lineTo(x + .014, g + 1 / cols); L.fill(); }
  /* speed lines */
  var cx = .50 + .012 * Math.sin(tm * 1.1), Sc = .56;
  for (i = 0; i < 7; i++) { var yy = g - (.08 + i * .045) * hh * 1.5 * .9, xx = mod(-sc * 6 * (1 + i * .13) + i * .21, .45); L.globalAlpha = .38 - i * .03; L.strokeStyle = i % 2 ? '#ffe9a8' : '#ffffff'; L.lineWidth = 1.1 / cols; L.beginPath(); L.moveTo(.02 + xx, yy); L.lineTo(.02 + xx + .08 + (i % 3) * .04, yy); L.stroke(); }
  L.globalAlpha = 1;
  /* dust */
  for (i = parts.length - 1; i >= 0; i--) { var q = parts[i]; q.l -= dt; if (q.l <= 0) { parts.splice(i, 1); continue; } q.x += q.vx * dt / 1000; q.y += q.vy * dt / 1000; q.r += dt * .00004; L.globalAlpha = Math.max(0, q.l / q.m) * .7; L.fillStyle = '#efba76'; L.beginPath(); L.arc(q.x, q.y, q.r, 0, TAU); L.fill(); }
  L.globalAlpha = 1;
  /* cheetah */
  L.save(); L.translate(cx, g); L.scale(Sc, Sc);
  var hipH = .345 + .025 * Math.sin(2 * ph + .6), flex = -.04 * Math.cos(2 * ph + .4);
  var Hy = -hipH - flex * .6, Sy = -hipH - .018 + flex * .6, hx = -.30, fxh = .27;
  var fN = legPath(ph, fxh, Sy + .03, .25, -1, 0), fF = legPath(ph, fxh - .03, Sy + .03, .25, -1, .1);
  var hN = legPath(ph + 2.5, hx, Hy + .03, .29, 1, 0), hF = legPath(ph + 2.5, hx + .03, Hy + .03, .29, 1, .1);
  [fN, hN].forEach(function (lg, k) { if (lg.s < .05 && lg.s > .0 && Math.random() < .55) { var wx = cx + lg.fx * Sc, wy = g - .004; parts.push({ x: wx - .01, y: wy, vx: -(.35 + Math.random() * .35) * (1 + boost), vy: -(.02 + Math.random() * .07), r: .006 + Math.random() * .006, l: 650, m: 650 }); } });
  /* far legs, tail */
  limb(fF, fxh - .03, Sy + .03, '#a8641a', .072, .04); limb(hF, hx + .03, Hy + .03, '#a8641a', .09, .042);
  var tw = Math.sin(ph * 1 + 1.2) * .09;
  L.strokeStyle = '#e7a02a'; L.lineWidth = .048; L.lineCap = 'round'; L.beginPath(); L.moveTo(-.40, Hy - .03); L.bezierCurveTo(-.60, Hy - .04 + tw, -.80, Hy - .22 - tw, -.98, Hy - .13 + tw * 1.4); L.stroke();
  L.strokeStyle = '#2a0e06'; L.lineWidth = .05; L.beginPath(); L.moveTo(-.90, Hy - .17 - tw * .2); L.bezierCurveTo(-.93, Hy - .16, -.96, Hy - .14 + tw, -.98, Hy - .13 + tw * 1.4); L.stroke();
  for (i = 0; i < 4; i++) { var tt = .25 + i * .17, bx = -.40 + (-.98 + .40) * tt, by = Hy - .03 + (-.10 + tw) * tt - .05 * Math.sin(tt * 3); L.strokeStyle = '#3a1608'; L.lineWidth = .02; L.beginPath(); L.moveTo(bx, by - .02); L.lineTo(bx - .01, by + .022); L.stroke(); }
  /* torso */
  var mid = (Hy + Sy) / 2;
  L.beginPath();
  L.moveTo(-.40, Hy - .04);
  L.bezierCurveTo(-.30, Hy - .095, -.10, mid - .10, .08, Sy - .095);
  L.quadraticCurveTo(.16, Sy - .10, .24, Sy - .09);
  L.lineTo(.42, Sy - .105); L.lineTo(.43, Sy + .01);
  L.bezierCurveTo(.37, Sy + .06, .30, Sy + .10, .20, Sy + .10);
  L.bezierCurveTo(.05, Sy + .075, -.12, Hy + .01, -.26, Hy + .07);
  L.quadraticCurveTo(-.43, Hy + .08, -.40, Hy - .04); L.closePath();
  var bg = L.createLinearGradient(0, Sy - .11, 0, Sy + .11); bg.addColorStop(0, '#f8cf55'); bg.addColorStop(.55, '#eaa22a'); bg.addColorStop(1, '#f7e1b4');
  L.fillStyle = bg; L.fill();
  L.save(); L.clip();
  L.fillStyle = '#2b0f06';
  for (i = 0; i < SPOTS.length; i++) { var sp = SPOTS[i], px = -.40 + sp[0] * .82, f = (px + .40) / .82, my = Hy + (Sy - Hy) * f, py = my - .085 + sp[1] * .15, rr = .008 + sp[2] * .008; L.beginPath(); L.arc(px, py, rr, 0, TAU); L.fill(); }
  L.restore();
  /* head */
  var hx0 = .49, hy0 = Sy - .085;
  L.fillStyle = '#efb533'; L.beginPath(); L.ellipse(hx0, hy0, .062, .047, .1, 0, TAU); L.fill();
  L.fillStyle = '#f6d58a'; L.beginPath(); L.ellipse(hx0 + .05, hy0 + .014, .034, .027, .1, 0, TAU); L.fill();
  L.fillStyle = '#1a0a04'; L.beginPath(); L.arc(hx0 + .082, hy0 + .004, .009, 0, TAU); L.fill();
  L.fillStyle = '#2b0f06'; L.beginPath(); L.moveTo(hx0 - .03, hy0 - .035); L.lineTo(hx0 - .045, hy0 - .085); L.lineTo(hx0 - .004, hy0 - .045); L.closePath(); L.fill();
  L.fillStyle = '#1a0a04'; L.beginPath(); L.arc(hx0 + .028, hy0 - .008, .008, 0, TAU); L.fill();
  L.strokeStyle = '#2b0f06'; L.lineWidth = .011; L.lineCap = 'round'; L.beginPath(); L.moveTo(hx0 + .025, hy0 + .0); L.quadraticCurveTo(hx0 + .038, hy0 + .03, hx0 + .06, hy0 + .036); L.stroke();
  /* near legs */
  limb(hN, hx, Hy + .03, '#e8a22c', .1, .046); limb(fN, fxh, Sy + .03, '#f2b63c', .08, .043);
  L.fillStyle = '#2b0f06'; [hN, fN].forEach(function (lg) { L.beginPath(); L.arc(lg.kx, lg.ky - .02, .01, 0, TAU); L.fill(); L.beginPath(); L.arc((lg.kx + lg.fx) / 2, (lg.ky + lg.fy) / 2, .008, 0, TAU); L.fill(); });
  L.restore();
  /* LED-panel vignette */
  var vg = L.createRadialGradient(.5, hh / 2, .25, .5, hh / 2, .75); vg.addColorStop(0, '#00000000'); vg.addColorStop(1, '#00000066'); L.fillStyle = vg; L.fillRect(0, 0, 1, hh);
}

/* ---------- frame ---------- */
function frame(now) {
  raf(frame);
  if (paused || !ctx) return;
  if (last && now - last < 30) return;
  var dt = last ? Math.min(60, now - last) : 16; last = now;
  if (!rect) { ctx.clearRect(0, 0, W, H); if (now - lastNeed > 3000) { lastNeed = now; postMessage('need'); } return; }
  if (!S || Math.abs(S.rx - rect.x) > 2 || Math.abs(S.ry - rect.y) > 2 || Math.abs(S.rw - rect.w) > 2 || Math.abs(S.rh - rect.h) > 2 || S.dens !== dens) { if (!setup()) { ctx.clearRect(0, 0, W, H); return; } }
  var t0 = performance.now();
  boost *= .985; var sp = 1 + boost * 1.2;
  ph += dt * .0155 * sp; sc += dt * .00022 * sp; tm += dt / 1000;
  drawScene(dt);
  /* dot-matrix: upscale (no smoothing) then punch the round-dot mask */
  Tc.setTransform(1, 0, 0, 1, 0, 0); Tc.globalCompositeOperation = 'copy'; Tc.imageSmoothingEnabled = false; Tc.drawImage(LR, 0, 0, T.width, T.height);
  Tc.globalCompositeOperation = 'destination-in'; Tc.fillStyle = dotPat; Tc.fillRect(0, 0, T.width, T.height);
  Tc.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, W, H);
  var dw = T.width / dpr, dh = T.height / dpr, dx = S.rx + (S.rw - dw) / 2, dy = S.ry + (S.rh - dh) / 2;
  ctx.save(); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(dx, dy, dw, dh, 14) : ctx.rect(dx, dy, dw, dh); ctx.clip();
  ctx.fillStyle = '#10030a'; ctx.fillRect(dx, dy, dw, dh); ctx.drawImage(T, dx, dy, dw, dh); ctx.restore();
  ctx.strokeStyle = '#d4a037'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(dx - .5, dy - .5, dw + 1, dh + 1, 14) : ctx.rect(dx - .5, dy - .5, dw + 1, dh + 1); ctx.stroke();
  ctx.strokeStyle = '#d4a03755'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(dx + 4, dy + 4, dw - 8, dh - 8, 11) : ctx.rect(dx + 4, dy + 4, dw - 8, dh - 8); ctx.stroke();
  var cost = performance.now() - t0;
  if (cost > 20) { if (++slowN > 30 && dens < 2.2) { dens *= 1.35; slowN = 0; } } else if (slowN > 0) slowN--;
}
