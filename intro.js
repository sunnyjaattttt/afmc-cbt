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
  var fam = 'Georgia, "Times New Roman", serif';
  var big = Math.min(H * 0.2, 200);
  o.font = 'bold ' + big + 'px ' + fam;
  var mw = o.measureText('SUNNY PREP').width;
  if (mw > W * 0.84) { big = big * (W * 0.84) / mw; }
  o.font = 'bold ' + big + 'px ' + fam;
  var TY = H * 0.42;
  o.fillText('SUNNY PREP', W / 2, TY);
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

  var Q = [
    ['Aaj ka ek ghanta, kal ki rank badal deta hai.', 'Today\u2019s one hour changes tomorrow\u2019s rank.'],
    ['Wardi ka sapna roz ki mehnat se banta hai.', 'The uniform is built one steady day at a time.'],
    ['Thakna mana hai, rukna bilkul nahi.', 'Rest if you must, but never quit.'],
    ['Har galat jawab ek seekh hai, har seekh ek number.', 'Every mistake is a lesson, every lesson a mark.'],
    ['Jo aaj padhega, wahi kal pehchana jayega.', 'The one who studies today is the one remembered tomorrow.'],
    ['Chhote kadam, roz ke \u2014 yahi manzil tak pahunchate hain.', 'Small steps, every day, reach the destination.'],
    ['Bheed se alag soch, bheed se zyada mehnat.', 'Think apart from the crowd, work harder than it.'],
    ['Aaj ka sangharsh, kal ki pehchan.', 'Today\u2019s struggle is tomorrow\u2019s identity.']
  ];
  var quote = Q[(Math.random() * Q.length) | 0];
  var stars = [];
  for (var k = 0; k < 70; k++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.4, ph: Math.random() * 6.28 });
  var T0 = performance.now(), TRAVEL = 1500, HOLD = 2600;
  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  function frame(now) {
    if (finished && !wrap.parentNode) return;
    var el = now - T0;
    ctx.clearRect(0, 0, W, H);
    for (var q = 0; q < stars.length; q++) {
      var st = stars[q];
      ctx.globalAlpha = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(el / 700 + st.ph));
      ctx.fillStyle = '#ffe7b0';
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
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
    // gold line sweeps out, then the motivation fades in
    var la = Math.min(1, Math.max(0, (el - (TRAVEL + 300)) / 600));
    if (la > 0) {
      var lw = W * 0.36 * la, ly = TY + big * 0.72;
      var g = ctx.createLinearGradient(W / 2 - lw, 0, W / 2 + lw, 0);
      g.addColorStop(0, 'rgba(245,185,66,0)'); g.addColorStop(0.5, 'rgba(255,215,130,0.95)'); g.addColorStop(1, 'rgba(245,185,66,0)');
      ctx.fillStyle = g; ctx.fillRect(W / 2 - lw, ly, lw * 2, 2);
    }
    var ta = Math.min(1, Math.max(0, (el - (TRAVEL + 700)) / 700));
    if (ta > 0) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var fs = Math.max(15, Math.min(W * 0.034, 30));
      ctx.globalAlpha = ta; ctx.fillStyle = '#ffe7b0';
      ctx.font = 'italic 600 ' + fs + 'px ' + fam;
      ctx.fillText(quote[0], W / 2, TY + big * 1.25, W * 0.9);
      ctx.globalAlpha = ta * 0.7; ctx.fillStyle = '#f5c97a';
      ctx.font = '500 ' + (fs * 0.72) + 'px sans-serif';
      ctx.fillText(quote[1], W / 2, TY + big * 1.25 + fs * 1.6, W * 0.9);
      ctx.globalAlpha = 1;
    }
    if (el > 600 + TRAVEL + HOLD) { finish(); return; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
