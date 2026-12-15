/* Sunny Prep — ambient dots. The main thread tells us where the screen is EMPTY ('place' rect);
   we keep assembling clear, evenly spaced dot-shapes (money, rupees, coins, notes, gems, trophy, crown, wealth words...) only there, in colour. */
'use strict';
var cv, ctx, W = 0, H = 0, dpr = 1, paused = false;
var MAXN = 12000, DENS = 1, GRP = [], PALC = [], P = [], M = 0, phase = 3, phaseT = 0, last = 0, slowCount = 0;
var pending = null, rect = null, box = null, idle = true, lastNeed = 0, DOT = 1, kinds = null, caption = '', capY = 0, capSize = 14;
var PH = [700, 2300, 5200, 1200]; // scatter, assemble, hold, dissolve (ms)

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

/* ---- money shapes (drawn to fill the empty rectangle w x h, sampled on an even grid) ---- */
function mk(w, h) { var c = new OffscreenCanvas(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; return [c, x]; }
function glyph(x, ch, cx, cy, size) { x.font = '900 ' + size + 'px "Roboto","Noto Sans","Segoe UI",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, cx, cy); }
function word(x, w, h, t) {
  var size = h * 0.9; x.font = '900 ' + size + 'px "Roboto","Noto Sans","Arial Black",Arial,sans-serif'; var m = x.measureText(t).width;
  if (m > w * 0.97) size *= w * 0.97 / m; glyph(x, t, w / 2, h / 2 + size * 0.04, size);
}
var DRAW = {
  rupee: function (x, w, h) { glyph(x, '₹', w / 2, h / 2, Math.min(h * 1.15, w * 1.5)); },
  dollar: function (x, w, h) { glyph(x, '$', w / 2, h / 2, Math.min(h * 1.15, w * 1.5)); },
  coin: function (x, w, h) {
    var s = Math.min(w, h) / 2, cx = w / 2, cy = h / 2; x.lineWidth = s * 0.13; x.beginPath(); x.arc(cx, cy, s * 0.93, 0, 6.2832); x.stroke();
    x.lineWidth = s * 0.05; x.beginPath(); x.arc(cx, cy, s * 0.74, 0, 6.2832); x.stroke(); glyph(x, '₹', cx, cy + s * 0.02, s * 1.15);
  },
  coinstack: function (x, w, h) {
    var s = Math.min(h * 0.44, w * 0.58), cx = w / 2, n = 5, ch = s * 0.34, rx = s * 0.8, ry = s * 0.22, top = h / 2 - (n * ch) / 2 - ry * 0.4; x.lineWidth = s * 0.085;
    for (var i = 0; i < n; i++) {
      var y = top + ry + i * ch;
      x.beginPath(); x.moveTo(cx - rx, y); x.lineTo(cx - rx, y + ch); x.moveTo(cx + rx, y); x.lineTo(cx + rx, y + ch); x.stroke();
      x.beginPath(); x.ellipse(cx, y + ch, rx, ry, 0, 0, Math.PI); x.stroke();
    }
    x.beginPath(); x.ellipse(cx, top + ry, rx, ry, 0, 0, 6.2832); x.stroke(); glyph(x, '\u20B9', cx, top + ry + s * 0.01, ry * 1.45);
  },
  chart: function (x, w, h) {
    var n = 6, gw = w * 0.92, bw = gw / (n * 1.5), x0 = (w - gw) / 2, base = h * 0.95;
    for (var i = 0; i < n; i++) { var bh = h * (0.18 + 0.13 * i); x.fillRect(x0 + i * bw * 1.5, base - bh, bw, bh); }
    x.lineWidth = Math.max(6, h * 0.05); x.beginPath(); x.moveTo(x0, h * 0.62); x.lineTo(x0 + gw * 0.38, h * 0.42); x.lineTo(x0 + gw * 0.58, h * 0.52); x.lineTo(x0 + gw * 0.93, h * 0.08); x.stroke();
    var ax = x0 + gw * 0.93, ay = h * 0.08; x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax - h * 0.13, ay + h * 0.03); x.lineTo(ax - h * 0.03, ay + h * 0.14); x.closePath(); x.fill();
  },
  note: function (x, w, h) {
    var bw = Math.min(w * 0.96, h * 1.0 * 2.1), bh = bw / 2.1, l = (w - bw) / 2, t = (h - bh) / 2; x.lineWidth = bh * 0.07;
    x.beginPath(); x.roundRect ? x.roundRect(l, t, bw, bh, bh * 0.1) : x.rect(l, t, bw, bh); x.stroke();
    x.lineWidth = bh * 0.035; x.beginPath(); x.rect(l + bh * 0.09, t + bh * 0.09, bw - bh * 0.18, bh - bh * 0.18); x.stroke();
    x.lineWidth = bh * 0.06; x.beginPath(); x.arc(w / 2, h / 2, bh * 0.3, 0, 6.2832); x.stroke(); glyph(x, '₹', w / 2, h / 2, bh * 0.5);
    [[0.2, 0.28], [0.8, 0.28], [0.2, 0.72], [0.8, 0.72]].forEach(function (c) { x.beginPath(); x.arc(l + bw * c[0], t + bh * c[1], bh * 0.055, 0, 6.2832); x.fill(); });
  },
  bag: function (x, w, h) {
    var s = Math.min(w, h) / 2, cx = w / 2, cy = h / 2; x.lineWidth = s * 0.1;
    x.beginPath(); x.arc(cx, cy + s * 0.22, s * 0.7, 0, 6.2832); x.stroke();
    x.beginPath(); x.moveTo(cx - s * 0.3, cy - s * 0.42); x.quadraticCurveTo(cx - s * 0.1, cy - s * 0.62, cx - s * 0.36, cy - s * 0.88); x.lineTo(cx + s * 0.36, cy - s * 0.88); x.quadraticCurveTo(cx + s * 0.1, cy - s * 0.62, cx + s * 0.3, cy - s * 0.42); x.stroke();
    x.beginPath(); x.moveTo(cx - s * 0.2, cy - s * 0.55); x.lineTo(cx + s * 0.2, cy - s * 0.55); x.stroke(); glyph(x, '₹', cx, cy + s * 0.25, s * 0.95);
  },
  gem: function (x, w, h) {
    var s = Math.min(w, h * 1.15) / 2, cx = w / 2, cy = h / 2; x.lineWidth = s * 0.09;
    x.beginPath(); x.moveTo(cx - s * 0.85, cy - s * 0.2); x.lineTo(cx - s * 0.48, cy - s * 0.7); x.lineTo(cx + s * 0.48, cy - s * 0.7); x.lineTo(cx + s * 0.85, cy - s * 0.2); x.lineTo(cx, cy + s * 0.85); x.closePath(); x.stroke();
    x.beginPath(); x.moveTo(cx - s * 0.85, cy - s * 0.2); x.lineTo(cx + s * 0.85, cy - s * 0.2); x.moveTo(cx - s * 0.28, cy - s * 0.7); x.lineTo(cx - s * 0.5, cy - s * 0.2); x.lineTo(cx, cy + s * 0.85); x.moveTo(cx + s * 0.28, cy - s * 0.7); x.lineTo(cx + s * 0.5, cy - s * 0.2); x.lineTo(cx, cy + s * 0.85); x.stroke();
  },
  trophy: function (x, w, h) {
    var s = Math.min(w, h) / 2, cx = w / 2, cy = h / 2; x.lineWidth = s * 0.1;
    x.beginPath(); x.moveTo(cx - s * 0.55, cy - s * 0.85); x.lineTo(cx + s * 0.55, cy - s * 0.85); x.bezierCurveTo(cx + s * 0.55, cy + s * 0.1, cx + s * 0.2, cy + s * 0.25, cx, cy + s * 0.3); x.bezierCurveTo(cx - s * 0.2, cy + s * 0.25, cx - s * 0.55, cy + s * 0.1, cx - s * 0.55, cy - s * 0.85); x.fill();
    x.beginPath(); x.arc(cx - s * 0.62, cy - s * 0.5, s * 0.25, Math.PI * 0.5, Math.PI * 1.5); x.stroke(); x.beginPath(); x.arc(cx + s * 0.62, cy - s * 0.5, s * 0.25, -Math.PI * 0.5, Math.PI * 0.5); x.stroke();
    x.fillRect(cx - s * 0.09, cy + s * 0.3, s * 0.18, s * 0.38); x.fillRect(cx - s * 0.4, cy + s * 0.68, s * 0.8, s * 0.17);
  },
  crown: function (x, w, h) {
    var s = Math.min(w * 0.88, h * 1.15) / 2, cx = w / 2, cy = h / 2;
    x.beginPath(); x.moveTo(cx - s * 0.9, cy + s * 0.5); x.lineTo(cx - s * 0.9, cy - s * 0.4); x.lineTo(cx - s * 0.45, cy + s * 0.05); x.lineTo(cx, cy - s * 0.6); x.lineTo(cx + s * 0.45, cy + s * 0.05); x.lineTo(cx + s * 0.9, cy - s * 0.4); x.lineTo(cx + s * 0.9, cy + s * 0.5); x.closePath(); x.fill();
    [[-0.9, -0.4], [0, -0.6], [0.9, -0.4]].forEach(function (c) { x.beginPath(); x.arc(cx + s * c[0], cy + s * c[1] - s * 0.12, s * 0.12, 0, 6.2832); x.fill(); });
    x.fillRect(cx - s * 0.9, cy + s * 0.58, s * 1.8, s * 0.2);
  },
  PAISA: function (x, w, h) { word(x, w, h, 'PAISA'); }, MONEY: function (x, w, h) { word(x, w, h, 'MONEY'); },
  CASH: function (x, w, h) { word(x, w, h, 'CASH'); }, WEALTH: function (x, w, h) { word(x, w, h, 'WEALTH'); },
  RICH: function (x, w, h) { word(x, w, h, 'RICH'); }, SALARY: function (x, w, h) { word(x, w, h, 'SALARY'); },
  rupees: function (x, w, h) { word(x, w, h, '₹₹₹'); }
};

/* colour combinations: gradient direction 'v' (top->bottom) / 'h' (left->right) / 'd' diagonal; sparkle = share of white-gold glints */
var PAL = {
  gold:   ['#f7b500', '#f59e0b', '#ec8a0c', '#dc6a12', '#c2410c'],
  money:  ['#34d399', '#10b981', '#059669', '#0d9488', '#0f766e'],
  ice:    ['#22d3ee', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6'],
  fire:   ['#fbbf24', '#f97316', '#ef4444', '#e11d48', '#be123c'],
  royal:  ['#f59e0b', '#f97316', '#ec4899', '#a855f7', '#7c3aed'],
  growth: ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e']
};
var KCOL = {
  rupee: ['gold', 'v'], dollar: ['money', 'v'], coin: ['gold', 'd'], coinstack: ['gold', 'v'], chart: ['growth', 'h'], note: ['money', 'd'], bag: ['gold', 'v'],
  gem: ['ice', 'v'], trophy: ['gold', 'v'], crown: ['royal', 'h'], PAISA: ['gold', 'h'], MONEY: ['money', 'h'], CASH: ['ice', 'h'], WEALTH: ['royal', 'h'],
  RICH: ['fire', 'h'], SALARY: ['money', 'h'], rupees: ['gold', 'h']
};
var CAP = {
  rupee: 'Rank banao, paisa khud aayega.', dollar: 'Skill kamao, paisa apne aap peeche aayega.', coin: 'Aaj ki padhai = kal ka salary slip.',
  coinstack: 'Chhoti bachat, bada future.', chart: 'Roz thoda better. Income bhi upar, rank bhi upar.', note: 'Mehnat ka paisa sabse meetha hota hai.',
  bag: 'Doctor ban, paisa aur izzat dono kama.', gem: 'Dabav me hi heera banta hai.', trophy: 'Jeet ka reward: izzat + paisa + sukoon.',
  crown: 'Wardi + doctor = izzat bhi, paisa bhi.', PAISA: 'Sapna bada rakh, mehnat usse bhi badi.', MONEY: 'Paisa uska, jo roz mehnat kare.',
  CASH: 'Aaj ka sangharsh, kal ki kamai.', WEALTH: 'Padhai hi sabse pakki investment hai.', RICH: 'Dimaag se ameer ban, paisa peeche aayega.',
  SALARY: 'Army doctor: seva bhi, salary bhi, izzat bhi.', rupees: 'Ek din ye sab teri mehnat se aayega.'
};
var WIDE = ['PAISA', 'MONEY', 'note', 'CASH', 'chart', 'WEALTH', 'rupees', 'SALARY', 'RICH', 'coinstack'];
var TALL = ['coin', 'bag', 'rupee', 'gem', 'trophy', 'crown', 'dollar', 'coinstack', 'chart'];
var oi = 0;
function pickKind(aspect) { var L = aspect > 1.5 ? WIDE : TALL; return kinds ? kinds[oi++ % kinds.length] : L[(oi++ + ((Math.random() * L.length) | 0)) % L.length]; }
function sample(kind, w, h, g0) {
  var p = mk(w, h), x = p[1]; DRAW[kind](x, w, h);
  var d = x.getImageData(0, 0, w, h).data, lit4 = 0, yy, xx;
  for (yy = 2; yy < h; yy += 4) for (xx = 2; xx < w; xx += 4) if (d[(yy * w + xx) * 4 + 3] > 110) lit4++;
  var litArea = lit4 * 16; if (lit4 < 12) return null;
  var g = Math.max(g0, Math.sqrt(litArea / (11000 * DENS))), kc = KCOL[kind] || ['gold', 'v'], pal = PAL[kc[0]], np = pal.length, out = [], cols = [];
  for (yy = g / 2; yy < h; yy += g) for (xx = g / 2; xx < w; xx += g) {
    var jx = xx + (Math.random() - 0.5) * g * 0.25, jy = yy + (Math.random() - 0.5) * g * 0.25;
    var ix = Math.max(0, Math.min(w - 1, jx | 0)), iy = Math.max(0, Math.min(h - 1, jy | 0));
    if (d[(iy * w + ix) * 4 + 3] > 110) {
      var t = kc[1] === 'v' ? jy / h : kc[1] === 'h' ? jx / w : (jx / w + jy / h) / 2;
      t = t * 0.92 + Math.random() * 0.08; var ci = Math.max(0, Math.min(np - 1, (t * np) | 0));
      out.push(jx, jy); cols.push(ci);
    }
  }
  if (out.length / 2 > MAXN) { out.length = MAXN * 2; cols.length = MAXN; }
  // group dots by colour so the draw loop only switches fillStyle a few times
  var n = cols.length, order = []; for (var i = 0; i < n; i++) order.push(i);
  order.sort(function (a, b) { return cols[a] - cols[b]; });
  var pts = new Array(n * 2), grp = [], cur = -1;
  for (var j = 0; j < n; j++) { var o = order[j]; pts[j * 2] = out[o * 2]; pts[j * 2 + 1] = out[o * 2 + 1]; if (cols[o] !== cur) { cur = cols[o]; grp.push([j, cur]); } }
  return { pts: pts, g: g, grp: grp, pal: pal };
}

/* ---- particles ---- */
function init() { for (var i = 0; i < MAXN; i++) P.push({ x: W / 2, y: H / 2, vx: 0, vy: 0, hx: 0, hy: 0, sx: 0, sy: 0, r: 1 }); raf(frame); }
function begin() {
  if (!pending) { idle = true; M = 0; box = null; return; }
  rect = pending;
  var capH = Math.max(22, Math.min(40, rect.h * 0.1)), shW = Math.floor(Math.min(rect.w, 1100)), shH = Math.floor(Math.min(rect.h - capH - 6, 760));
  if (shH < 80 || shW < 80) { idle = true; M = 0; return; }
  var res = null;
  for (var tries = 0; tries < 8 && !res; tries++) { var kind = pickKind(shW / shH); caption = CAP[kind] || ''; res = sample(kind, shW, shH, 2.9); }
  if (!res) { idle = true; M = 0; return; }
  var s = res.pts; DOT = Math.max(0.95, Math.min(1.8, res.g * 0.36)); GRP = res.grp; PALC = res.pal;
  idle = false; M = s.length / 2;
  var ox = rect.x + (rect.w - shW) / 2, oy = rect.y + (rect.h - capH - 6 - shH) / 2;
  capY = oy + shH + 6 + capH * 0.5; capSize = Math.max(13, Math.min(22, rect.w / 26));
  box = { x0: rect.x, y0: rect.y, x1: rect.x + rect.w, y1: rect.y + rect.h };
  for (var i = 0; i < MAXN; i++) {
    var p = P[i]; p.hx = rect.x + Math.random() * rect.w; p.hy = rect.y + Math.random() * rect.h;
    p.x = p.hx; p.y = p.hy; p.vx = p.vy = 0; // start inside the new empty area (never fly across the page)
    if (i < M) { p.sx = ox + s[i * 2]; p.sy = oy + s[i * 2 + 1]; }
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
  else if (phase === 2) A = 0.95;
  else A = 0.95 * (1 - phaseT / PH[3]);
  var r = DOT * (phase === 2 ? 1.08 : 1);
  for (var gi = 0; gi < GRP.length; gi++) {
    ctx.fillStyle = PALC[GRP[gi][1]]; ctx.globalAlpha = A;
    var a = GRP[gi][0], b = gi + 1 < GRP.length ? GRP[gi + 1][0] : M;
    for (var i = a; i < b; i++) {
      var p = P[i], tx, ty;
      if (phase === 1 || phase === 2) { tx = p.sx; ty = p.sy; if (phase === 2) { tx += Math.sin(now / 700 + i) * 0.45; ty += Math.cos(now / 800 + i) * 0.45; } }
      else { tx = p.hx; ty = p.hy; }
      p.vx = (p.vx + (tx - p.x) * k * dt * 0.06) * 0.9; p.vy = (p.vy + (ty - p.y) * k * dt * 0.06) * 0.9;
      if (phase === 0 || phase === 3) { p.vx += (Math.random() - 0.5) * 0.2; p.vy += (Math.random() - 0.5) * 0.2; }
      p.x += p.vx; p.y += p.vy;
      ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
    }
  }
  ctx.globalAlpha = 1;
  if (caption && phase >= 1 && phase <= 3) {
    var ca = phase === 1 ? Math.max(0, (phaseT / PH[1] - 0.5) * 2) : phase === 2 ? 1 : 1 - phaseT / PH[3];
    ctx.globalAlpha = 0.9 * ca; ctx.fillStyle = '#7a4a0a'; ctx.font = '800 ' + capSize + 'px "Roboto","Noto Sans",Arial,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(caption, rect.x + rect.w / 2, capY, rect.w * 0.96); ctx.globalAlpha = 1;
  }
  var cost = performance.now() - t0; if (cost > 14) { if (++slowCount > 25) { slowCount = 0; if (DENS > 0.45) DENS *= 0.7; else { paused = true; postMessage('slow'); } } } else if (slowCount > 0) slowCount--;
}
