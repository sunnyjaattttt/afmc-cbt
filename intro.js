/* Sunny Prep — opening animation.
   Fine gold dots fly in together and form: the app LOGO (top), "SUNNY PREP" (below),
   then a motivational line fades in. Once per app launch; tap to skip. */
(function () {
  'use strict';
  try { if (sessionStorage.getItem('sp_intro_done')) return; } catch (e) {}
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}

  var wrap = document.createElement('div');
  wrap.id = 'sp-intro';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 40%,#5a1020 0%,#2a0610 70%,#190309 100%);transition:opacity .6s ease;touch-action:manipulation;';
  var cv = document.createElement('canvas');
  cv.style.cssText = 'width:100%;height:100%;display:block;';
  wrap.appendChild(cv);
  var skip = document.createElement('div');
  skip.textContent = 'Tap to skip';
  skip.style.cssText = 'position:absolute;bottom:16px;left:0;right:0;text-align:center;font:12px sans-serif;color:rgba(255,215,130,.4);letter-spacing:.08em;';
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
  setTimeout(finish, 12000); // absolute safety

  // Start only once the page (large HTML/JS) has finished loading, so the animation is smooth.
  var started = false;
  function go(img) { if (started || finished) return; started = true; run(img); }
  var logoImg = new Image(), imgDone = false, loaded = document.readyState === 'complete';
  function tryGo() { if (imgDone && loaded) go(logoImg.naturalWidth ? logoImg : null); }
  logoImg.onload = function () { imgDone = true; tryGo(); };
  logoImg.onerror = function () { imgDone = true; tryGo(); };
  logoImg.src = 'icon-192.png';
  if (!loaded) window.addEventListener('load', function () { loaded = true; setTimeout(tryGo, 60); });
  setTimeout(function () { go(logoImg.naturalWidth ? logoImg : null); }, 3500); // fallback

  function run(logo) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    var fam = 'Georgia, "Times New Roman", serif';

    // ---- layout: logo on top, name below, quote under it ----
    var logoS = Math.min(H * 0.30, W * 0.42, 260);
    var logoX = W / 2 - logoS / 2, logoY = H * 0.07;
    var big = Math.min(H * 0.105, 120);
    var off = document.createElement('canvas'); off.width = W; off.height = H;
    var o = off.getContext('2d');
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.font = 'bold ' + big + 'px ' + fam;
    var mw = o.measureText('SUNNY PREP').width;
    if (mw > W * 0.82) { big = big * (W * 0.82) / mw; o.font = 'bold ' + big + 'px ' + fam; }
    var TY = logoY + logoS + big * 0.95;
    o.fillText('SUNNY PREP', W / 2, TY);

    var pts = []; // [x, y, shade, isLogo]
    var shades = ['#fff0cc', '#ffd27a', '#f5b942', '#d9961a'];

    // text dots (fine grid)
    var tStep = Math.max(2, Math.round(big / 34));
    var td = o.getImageData(0, 0, W, H).data;
    for (var y = 0; y < H; y += tStep) {
      for (var x = 0; x < W; x += tStep) {
        if (td[(y * W + x) * 4 + 3] > 128) pts.push([x, y, (Math.random() * 3) | 0, 0]);
      }
    }
    var tDot = tStep * 0.42;

    // logo dots: sample the real icon, keep the bright gold emblem, drop the dark background
    var lStep = Math.max(2, Math.round(logoS / 85));
    if (logo) {
      var lc = document.createElement('canvas'); lc.width = lc.height = Math.round(logoS);
      var l = lc.getContext('2d'); l.drawImage(logo, 0, 0, lc.width, lc.height);
      var ld = null; try { ld = l.getImageData(0, 0, lc.width, lc.height).data; } catch (er) {}
      if (ld) for (var yy = 0; yy < lc.height; yy += lStep) {
        for (var xx = 0; xx < lc.width; xx += lStep) {
          var i4 = (yy * lc.width + xx) * 4;
          if (ld[i4 + 3] < 128) continue;
          var lum = 0.3 * ld[i4] + 0.59 * ld[i4 + 1] + 0.11 * ld[i4 + 2];
          var mx = Math.max(ld[i4], ld[i4 + 1], ld[i4 + 2]), mn = Math.min(ld[i4], ld[i4 + 1], ld[i4 + 2]);
          if (lum < 95 || (mx - mn) / (mx || 1) < 0.26) continue; // skip dark background and pale/cream edges
          pts.push([logoX + xx, logoY + yy, lum > 200 ? 0 : lum > 160 ? 1 : lum > 125 ? 2 : 3, 1]);
        }
      }
    }
    var lDot = lStep * 0.42;
    if (!pts.length) { finish(); return; }

    // ---- particles: everyone starts scattered and flies in together ----
    pts.sort(function (a, b) { return a[2] - b[2]; }); // group by shade -> few fillStyle switches
    var N = pts.length, R = Math.max(W, H);
    var tx = new Float32Array(N), ty = new Float32Array(N), sx = new Float32Array(N), sy = new Float32Array(N),
        dl = new Float32Array(N), rr = new Float32Array(N), ci = new Uint8Array(N);
    for (var m = 0; m < N; m++) {
      var s0 = pts[m];
      tx[m] = s0[0]; ty[m] = s0[1]; ci[m] = s0[2];
      var a = Math.random() * 6.2832, r = R * (0.45 + Math.random() * 0.6);
      sx[m] = W / 2 + Math.cos(a) * r; sy[m] = H / 2 + Math.sin(a) * r;
      dl[m] = Math.random() * 450;
      rr[m] = s0[3] ? lDot : tDot;
    }
    pts = null;
    var quotes = [
      ['Aaj ka ek ghanta, kal ki rank badal deta hai.', 'Today’s one hour changes tomorrow’s rank.'],
      ['Wardi ka sapna roz ki mehnat se banta hai.', 'The uniform is built one steady day at a time.'],
      ['Thakna mana hai, rukna bilkul nahi.', 'Rest if you must, but never quit.'],
      ['Har galat jawab ek seekh hai, har seekh ek number.', 'Every mistake is a lesson, every lesson a mark.'],
      ['Jo aaj padhega, wahi kal pehchana jayega.', 'The one who studies today is the one remembered tomorrow.'],
      ['Chhote kadam, roz ke — yahi manzil tak pahunchate hain.', 'Small steps, every day, reach the destination.'],
      ['Bheed se alag soch, bheed se zyada mehnat.', 'Think apart from the crowd, work harder than it.'],
      ['Aaj ka sangharsh, kal ki pehchan.', 'Today’s struggle is tomorrow’s identity.']
    ];
    var quote = quotes[(Math.random() * quotes.length) | 0];
    var stars = [];
    for (var k = 0; k < 60; k++) stars.push([Math.random() * W, Math.random() * H, 0.6 + Math.random() * 1.2, Math.random() * 6.28]);

    var T0 = performance.now(), TRAVEL = 1400, HOLD = 2800;
    var QY = TY + big * 1.35;

    function frame(now) {
      if (finished && !wrap.parentNode) return;
      var el = now - T0;
      ctx.clearRect(0, 0, W, H);
      var k2, st;
      ctx.fillStyle = '#ffe7b0';
      for (k2 = 0; k2 < stars.length; k2++) {
        st = stars[k2];
        ctx.globalAlpha = 0.12 + 0.3 * (0.5 + 0.5 * Math.sin(el / 700 + st[3]));
        ctx.fillRect(st[0], st[1], st[2], st[2]);
      }
      ctx.globalAlpha = Math.min(1, el / 350);
      var cur = -1;
      for (var j = 0; j < N; j++) {
        if (ci[j] !== cur) { cur = ci[j]; ctx.fillStyle = shades[cur]; }
        var t = (el - dl[j]) / TRAVEL; t = t < 0 ? 0 : t > 1 ? 1 : t;
        var e = 1 - (1 - t) * (1 - t) * (1 - t);
        var x = sx[j] + (tx[j] - sx[j]) * e, y = sy[j] + (ty[j] - sy[j]) * e, d = rr[j] * 2;
        ctx.fillRect(x - rr[j], y - rr[j], d, d);
      }
      ctx.globalAlpha = 1;

      var la = Math.min(1, Math.max(0, (el - (TRAVEL + 350)) / 600));
      if (la > 0) {
        var lw = W * 0.34 * la, ly = TY + big * 0.78;
        var g = ctx.createLinearGradient(W / 2 - lw, 0, W / 2 + lw, 0);
        g.addColorStop(0, 'rgba(245,185,66,0)'); g.addColorStop(0.5, 'rgba(255,215,130,.95)'); g.addColorStop(1, 'rgba(245,185,66,0)');
        ctx.fillStyle = g; ctx.fillRect(W / 2 - lw, ly, lw * 2, 2);
      }
      var ta = Math.min(1, Math.max(0, (el - (TRAVEL + 700)) / 700));
      if (ta > 0) {
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        var fs = Math.max(15, Math.min(W * 0.034, 28));
        ctx.globalAlpha = ta; ctx.fillStyle = '#ffe7b0';
        ctx.font = 'italic 600 ' + fs + 'px ' + fam;
        ctx.fillText(quote[0], W / 2, QY, W * 0.9);
        ctx.globalAlpha = ta * 0.7; ctx.fillStyle = '#f5c97a';
        ctx.font = '500 ' + (fs * 0.72) + 'px sans-serif';
        ctx.fillText(quote[1], W / 2, QY + fs * 1.6, W * 0.9);
        ctx.globalAlpha = 1;
      }
      if (el > TRAVEL + 700 + HOLD) { finish(); return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
