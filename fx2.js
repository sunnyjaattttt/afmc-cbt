/* Sunny Prep — 5 extra effects: tap sparkles, neon active tab, 3D scroll-reveal, header shimmer, scroll bar + rocket.
   Off in timed exam views. Disable: localStorage.setItem('afmc_anim_off','1') */
(function () {
  'use strict';
  try { if (localStorage.getItem('afmc_anim_off') === '1') return; } catch (e) {}
  try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  function inExam() { try { var s = window.suiteState && window.suiteState.view; return s === 'cbt' || s === 'omr'; } catch (e) { return false; } }
  var st = document.createElement('style');
  st.textContent =
    '@property --fxa{syntax:"<angle>";inherits:false;initial-value:0deg}' +
    '@keyframes fxSpin{to{--fxa:360deg}}@keyframes fxSweep{0%{transform:translateX(-130%) skewX(-20deg)}60%,100%{transform:translateX(330%) skewX(-20deg)}}' +
    '@keyframes fxFlip{from{opacity:0;transform:perspective(800px) rotateX(-22deg) translateY(30px)}to{opacity:1;transform:none}}' +
    '@keyframes fxRock{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
    /* 2 neon active tab */
    '#tab-tests.bg-amber-500,#tab-cbt.bg-amber-500,#tab-omr.bg-amber-500,#tab-analysis.bg-amber-500,#tab-mini.bg-amber-500,#tab-mistakes.bg-amber-500,#tab-vault.bg-amber-500,#tab-progress.bg-amber-500,#tab-spoken.bg-amber-500,#tab-prep.bg-amber-500,#tab-notes.bg-amber-500{box-shadow:0 0 0 2px #fff6,0 0 14px 2px #fbbf24aa,0 0 28px #f59e0b66}' +
    '#sp-kban{border:2px solid transparent!important;background:linear-gradient(#2a0610,#2a0610) padding-box,conic-gradient(from var(--fxa),#fcd34d,#7a1530,#fff6c8,#7a1530,#fcd34d) border-box!important;animation:fxSpin 5s linear infinite,kIn .5s both!important}' +
    /* 3 reveal */
    '.fx-rv{opacity:0}.fx-rv.fx-on{animation:fxFlip .6s cubic-bezier(.2,.8,.2,1) both}' +
    /* 4 header shimmer */
    'header{position:relative;overflow:hidden}header:after{content:"";position:absolute;top:0;left:0;width:22%;height:100%;pointer-events:none;background:linear-gradient(90deg,transparent,#ffffff2e,transparent);animation:fxSweep 7s ease-in-out infinite}' +
    /* 5 scroll bar + rocket */
    '#fx-bar{position:fixed;left:0;top:0;height:3px;width:0;z-index:2147483200;background:linear-gradient(90deg,#fcd34d,#f97316,#ef4444);box-shadow:0 0 8px #f59e0b;pointer-events:none}' +
    '#fx-up{position:fixed;right:12px;bottom:70px;z-index:9300;width:44px;height:44px;border-radius:50%;border:2px solid #fcd34d;background:linear-gradient(135deg,#7a1530,#3a0812);color:#fcd34d;font-size:20px;display:none;box-shadow:0 6px 18px #0007;animation:fxRock 1.8s ease-in-out infinite}';
  document.head.appendChild(st);

  /* 1. tap sparkles */
  var cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483100';
  var cx = cv.getContext('2d'), P = [], run = 0;
  function size() { cv.width = innerWidth; cv.height = innerHeight; } size(); addEventListener('resize', size);
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(cv); });
  if (document.body) document.body.appendChild(cv);
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    P = P.filter(function (q) { return q.l > 0; });
    P.forEach(function (q) { q.x += q.vx; q.y += q.vy; q.vy += .12; q.l -= 1; cx.globalAlpha = Math.max(0, q.l / 38); cx.fillStyle = q.c; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.3); cx.fill(); });
    if (P.length) requestAnimationFrame(loop); else run = 0;
  }
  document.addEventListener('pointerdown', function (e) {
    if (inExam()) return;
    var cs = ['#fcd34d', '#f97316', '#fff6c8', '#f43f5e'];
    for (var i = 0; i < 12; i++) { var a = Math.random() * 6.3, v = Math.random() * 3.4 + 1; P.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.4, r: Math.random() * 2.2 + 1, l: 38, c: cs[i % 4] }); }
    if (!run) { run = 1; requestAnimationFrame(loop); }
  }, true);

  /* 3. 3D reveal on scroll */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('fx-on'); io.unobserve(en.target); } }); }, { threshold: .08 }) : null;
  function scan() {
    if (!io || inExam()) return;
    Array.prototype.forEach.call(document.querySelectorAll('#tests-grid>div,.rounded-xl.shadow-sm,.rounded-2xl.shadow-sm'), function (el) {
      if (el.__fx || el.closest('#view-cbt,#view-omr')) return; el.__fx = 1;
      var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0 && el.offsetParent !== null) return;
      el.classList.add('fx-rv'); io.observe(el);
    });
  }
  setInterval(scan, 900);

  /* 5. scroll bar + rocket */
  var bar = document.createElement('div'); bar.id = 'fx-bar';
  var up = document.createElement('button'); up.id = 'fx-up'; up.textContent = '🚀'; up.onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); };
  function mount() { document.body.appendChild(bar); document.body.appendChild(up); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%'; up.style.display = (y > 700 && !inExam()) ? 'block' : 'none';
  }, { passive: true });
})();
