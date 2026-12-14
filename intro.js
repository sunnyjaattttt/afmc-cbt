/* Sunny Prep — opening animation: dots fly in and form "AFMC PUNE".
   Shows once per app launch (sessionStorage), tap to skip, never blocks the app. */
(function () {
  'use strict';
  try { if (sessionStorage.getItem('sp_intro_done')) return; } catch (e) {}
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduce) return;

  var wrap = document.createElement('div');
  wrap.id = 'sp-intro';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at center,#5a1020 0%,#2a0610 70%,#190309 100%);' +
    'display:flex;align-items:center;justify-content:center;transition:opacity .6s ease;touch-action:manipulation;';
  var cv = document.createElement('canvas');
  cv.style.cssText = 'width:100%;height:100%;display:block;';
  wrap.appendChild(cv);
  var skip = document.createElement('div');
  skip.textContent = 'Tap to skip';
  skip.style.cssText = 'position:absolute;bottom:18px;left:0;right:0;text-align:center;font:12px sans-serif;color:rgba(255,215,130,.45);letter-spacing:.08em;';
  wrap.appendChild(skip);

  function mount() { if (document.body) document.body.appendChild(wrap); else document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(wrap); }); }
  mount();

  var finished = false;
  function finish() {
    if (finished) return; finished = true;
    try { sessionStorage.setItem('sp_intro_done', '1'); } catch (e) {}
    wrap.style.opacity = '0';
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 650);
  }
  wrap.addEventListener('click', finish);
  wrap.addEventListener('touchstart', finish, { passive: true });
  setTimeout(finish, 6000); // hard safety

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = window.innerWidth, H = window.innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  var ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);

  // 1) Rasterise the text off-screen and collect lit pixels as dot targets.
  var off = document.createElement('canvas');
  off.width = W; off.height = H;
  var o = off.getContext('2d');
  o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
  var big = Math.min(W * 0.26, H * 0.24);
  var f1 = 'bold ' + big + 'px Georgia, "Times New Roman", serif';
  o.font = f1; o.fillText('AFMC', W / 2, H * 0.40);
  var f2 = 'bold ' + (big * 0.62) + 'px Georgia, "Times New Roman", serif';
  o.font = f2; o.fillText('PUNE', W / 2, H * 0.40 + big * 0.95);
  var img = o.getImageData(0, 0, W, H).data;
  var step = Math.max(3, Math.round(Math.sqrt((W * H) / 9000)));
  var pts = [];
  for (var y = 0; y < H; y += step) {
    for (var x = 0; x < W; x += step) {
      if (img[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    }
  }
  if (!pts.length) { finish(); return; }

  // 2) Particles start scattered (from the edges), then glide to the targets.
  var gold = ['#ffd27a', '#f5b942', '#ffe7b0', '#e8a317'];
  var P = pts.map(function (t) {
    var a = Math.random() * Math.PI * 2, r = Math.max(W, H) * (0.5 + Math.random() * 0.6);
    return {
      tx: t[0], ty: t[1],
      x: W / 2 + Math.cos(a) * r, y: H / 2 + Math.sin(a) * r,
      sx: 0, sy: 0,
      d: Math.random() * 600,                 // start delay (ms)
      c: gold[(Math.random() * gold.length) | 0],
      s: step * (0.28 + Math.random() * 0.14) // dot radius
    };
  });
  P.forEach(function (p) { p.sx = p.x; p.sy = p.y; });

  var T0 = performance.now(), TRAVEL = 1500, HOLD = 1300;
  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  function frame(now) {
    if (finished && !wrap.parentNode) return;
    var el = now - T0;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) {
      var p = P[i];
      var t = Math.min(1, Math.max(0, (el - p.d) / TRAVEL));
      var e = ease(t);
      var x = p.sx + (p.tx - p.sx) * e, y = p.sy + (p.ty - p.sy) * e;
      // gentle shimmer once settled
      if (t >= 1) { x += Math.sin(el / 400 + i) * 0.4; y += Math.cos(el / 430 + i) * 0.4; }
      ctx.globalAlpha = 0.25 + 0.75 * e;
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(x, y, p.s, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // tagline fades in after the dots settle
    var ta = Math.min(1, Math.max(0, (el - (TRAVEL + 500)) / 500));
    if (ta > 0) {
      ctx.globalAlpha = ta * 0.9; ctx.fillStyle = '#ffe7b0';
      ctx.font = '600 ' + Math.max(13, big * 0.2) + 'px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('SUNNY PREP  •  NEET & AFMC CBT', W / 2, H * 0.40 + big * 1.55);
      ctx.globalAlpha = 1;
    }
    if (el > 600 + TRAVEL + HOLD) { finish(); return; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
