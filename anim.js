/* Sunny Prep — in-app animations (GPU-friendly: only opacity/transform). Skipped during the timed CBT exam views.
   Disable anytime:  localStorage.setItem('afmc_anim_off','1')  */
(function () {
  'use strict';
  try { if (localStorage.getItem('afmc_anim_off') === '1') return; } catch (e) {}
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}

  var css = '' +
  '@keyframes spUp{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:none}}' +
  '@keyframes spView{from{opacity:0;transform:translate3d(0,18px,0)}to{opacity:1;transform:none}}' +
  '@keyframes spPop{0%{transform:scale(1)}40%{transform:scale(1.14)}100%{transform:scale(1)}}' +
  '@keyframes spShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}' +
  '@keyframes spGrowY{from{transform:scaleY(0)}to{transform:scaleY(1)}}' +
  '@keyframes spPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}' +
  '@keyframes spFloat{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-3px,0)}}' +
  '@keyframes spFlame{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.15) rotate(4deg)}}' +
  '.sp-in{animation:spUp .38s cubic-bezier(.2,.8,.2,1) both}' +
  '.sp-view{animation:spView .34s cubic-bezier(.2,.8,.2,1) both}' +
  '.sp-pop{animation:spPop .32s ease-out;outline:2px solid #10b981;outline-offset:1px}' +
  '.sp-shake{animation:spShake .36s ease-in-out;outline:2px solid #f43f5e;outline-offset:1px}' +
  'button{transition:transform .1s ease}' +
  'button:not(:disabled):active{transform:scale(.95)}' +
  'input[type=checkbox]:checked{animation:spPop .3s ease-out}' +
  '#prep-body .rounded.bg-emerald-500[style*="height"],#prep-body .rounded.bg-amber-500[style*="height"]{transform-origin:bottom;animation:spGrowY .6s cubic-bezier(.2,.8,.2,1) both}' +
  '.pomo-running #pomo-display,.pomo-running #pomo-fs-display{animation:spPulse 2s ease-in-out infinite;will-change:transform}' +
  'header img{animation:spFloat 5s ease-in-out infinite;will-change:transform}' +
  '.sp-flame{display:inline-block;animation:spFlame .9s ease-in-out infinite}' +
  'html.sp-lite .sp-in,html.sp-lite .sp-view,html.sp-lite .sp-pop,html.sp-lite .sp-shake,html.sp-lite header img,html.sp-lite .sp-flame,html.sp-lite input[type=checkbox]:checked,html.sp-lite .pomo-running #pomo-display,html.sp-lite .pomo-running #pomo-fs-display,html.sp-lite #prep-body .rounded[style*="height"]{animation:none!important}' +
  '#sp-confetti{position:fixed;inset:0;z-index:2147481000;pointer-events:none}';
  var st = document.createElement('style'); st.id = 'sp-anim-css'; st.textContent = css; document.head.appendChild(st);

  /* ---------- adaptive: switch animations off by themselves if the device can't keep 40+ fps ---------- */
  var LITE = false;
  function goLite(save) { if (LITE) return; LITE = true; document.documentElement.classList.add('sp-lite'); try { if (save) localStorage.setItem('afmc_anim_lite', '1'); } catch (e) {} }
  try { if (localStorage.getItem('afmc_anim_lite') === '1') goLite(false); } catch (e) {}
  try { if ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)) goLite(false); } catch (e) {}
  var slow = 0, frames = 0, lastT = 0, mon = false;
  function monitor(ms) { // measure frame times for `ms` after something animated
    if (mon || LITE) return; mon = true; slow = 0; frames = 0; lastT = 0; var end = performance.now() + ms;
    (function f(now) {
      if (lastT) { var dt = now - lastT; if (dt < 500) { frames++; if (dt > 34) slow++; } } lastT = now;
      if (now < end) requestAnimationFrame(f);
      else { mon = false; if (frames > 12 && slow / frames > 0.35) goLite(true); }
    })(performance.now());
  }
  window.addEventListener('load', function () { setTimeout(function () { monitor(2500); }, 1500); });

  var NOANIM = '#view-cbt,#view-omr,#cbt-root,[id^="cbt-"],#sp-intro,#pomo-fullscreen-overlay,#scratch-drawer';
  function skipNode(n) { return !n.closest || !!n.closest(NOANIM); }

  /* ---------- confetti ---------- */
  window.spConfetti = function (n) {
    try {
      var old = document.getElementById('sp-confetti'); if (old) old.remove();
      var c = document.createElement('canvas'); c.id = 'sp-confetti'; document.body.appendChild(c);
      var W = c.width = window.innerWidth, H = c.height = window.innerHeight, x = c.getContext('2d');
      if (LITE) n = Math.min(n || 60, 50); var cols = ['#f5b942', '#ffd27a', '#e11d48', '#10b981', '#3b82f6', '#a855f7', '#fff'], P = [], N = Math.min(n || 90, 110);
      for (var i = 0; i < N; i++) {
        var a = -Math.PI / 2 + (Math.random() - .5) * 1.6, v = 8 + Math.random() * 11;
        P.push({ x: W / 2, y: H * .72, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, c: cols[(Math.random() * cols.length) | 0] });
      }
      var t0 = performance.now();
      (function f(now) {
        var el = now - t0; x.clearRect(0, 0, W, H);
        P.forEach(function (p) { p.vy += .28; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.globalAlpha = Math.max(0, 1 - el / 2600); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
        if (el < 2600) requestAnimationFrame(f); else c.remove();
      })(t0);
    } catch (e) {}
  };

  /* ---------- view switch: slide/fade in the opened page ---------- */
  function hookSwitch() {
    var sv = window.switchView; if (typeof sv !== 'function' || sv.__spAnim) return;
    var w = function (v) {
      var r = sv.apply(this, arguments);
      try {
        document.body.classList.toggle('sp-exam', v === 'cbt' || v === 'omr');
        if (!LITE && v !== 'cbt' && v !== 'omr') {
          var el = document.getElementById('view-' + v);
          if (el) { el.classList.remove('sp-view'); void el.offsetWidth; el.classList.add('sp-view'); setTimeout(function () { el.classList.remove('sp-view'); }, 600); }
        }
      } catch (e) {}
      monitor(1200);
      return r;
    };
    w.__spAnim = true; window.switchView = w;
  }
  hookSwitch(); window.addEventListener('load', function () { setTimeout(hookSwitch, 600); });

  /* ---------- new content: staggered entrance, count-up numbers ---------- */
  function countUp(el) {
    var m = /^(\d+)(%?)$/.exec((el.textContent || '').trim()); if (!m) return;
    var to = +m[1], suf = m[2]; if (to < 2 || to > 100000) return;
    var t0 = performance.now(), D = 800;
    (function f(now) { var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(f); })(t0);
  }
  var queue = [], scheduled = false;
  function flush() {
    scheduled = false; var batch = queue.splice(0, queue.length), shown = 0;
    batch.forEach(function (n) {
      if (!n.isConnected || skipNode(n)) return;
      if (n.matches && n.matches('.text-xl.font-extrabold,.text-3xl.font-extrabold')) countUp(n);
      if (n.querySelectorAll) n.querySelectorAll('.text-xl.font-extrabold,.text-3xl.font-extrabold').forEach(countUp);
      var isCard = n.matches && n.matches('.rounded-lg,.rounded-xl,.rounded-2xl,details,.vault-card') && !n.matches('button,input,label,span,select');
      if (isCard && shown < 14) { n.style.animationDelay = (shown * 45) + 'ms'; n.classList.add('sp-in'); shown++; setTimeout(function () { n.classList.remove('sp-in'); n.style.animationDelay = ''; }, 900 + shown * 45); }
    });
  }
  var mo = new MutationObserver(function (muts) {
    if (LITE) return;
    var total = 0; muts.forEach(function (m) { total += m.addedNodes.length; });
    if (total > 120) return; // big list render: don't animate, keep it fast
    muts.forEach(function (m) {
      m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { queue.push(n); if (n.children && n.children.length < 40) Array.prototype.forEach.call(n.children, function (c) { queue.push(c); if (c.children && c.children.length < 30) Array.prototype.forEach.call(c.children, function (g) { queue.push(g); }); }); } });
    });
    if (!scheduled && queue.length) { scheduled = true; requestAnimationFrame(flush); }
  });
  function observe() {
    ['view-prep', 'view-spoken', 'view-mini', 'view-mistakes', 'view-vault', 'view-analytics'].forEach(function (id) {
      var el = document.getElementById(id); if (el && !el.__spObs) { el.__spObs = 1; mo.observe(el, { childList: true, subtree: true }); }
    });
  }
  observe(); window.addEventListener('load', function () { observe(); setTimeout(observe, 800); });
  document.addEventListener('click', function () { setTimeout(observe, 50); }, true);

  /* ---------- right / wrong feedback (checked on tap only: no heavy observers) ---------- */
  var GOOD = /(bg|border)-emerald-(50|100|200|400|500|600|700)/, BAD = /(bg|border)-rose-(50|100|200|400|500|600|700)/;
  document.addEventListener('click', function (e) {
    if (LITE) return;
    var t = e.target.closest && e.target.closest('#view-spoken button, #view-prep button, #view-mini button, #view-mistakes button, #view-spoken label, #view-prep label');
    if (!t || skipNode(t)) return;
    var was = String(t.className || '');
    setTimeout(function () {
      var now = String(t.className || '');
      if (GOOD.test(now) && !GOOD.test(was)) { t.classList.remove('sp-pop', 'sp-shake'); void t.offsetWidth; t.classList.add('sp-pop'); setTimeout(function () { t.classList.remove('sp-pop'); }, 700); }
      else if (BAD.test(now) && !BAD.test(was)) { t.classList.remove('sp-pop', 'sp-shake'); void t.offsetWidth; t.classList.add('sp-shake'); setTimeout(function () { t.classList.remove('sp-shake'); }, 700); }
    }, 60);
  }, true);

  /* ---------- celebrations ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-tp="done"]');
    if (b) setTimeout(function () { window.spConfetti(170); }, 150);
  }, true);
  document.addEventListener('change', function (e) {
    var c = e.target; if (!c || c.type !== 'checkbox' || !c.dataset || !c.dataset.pk) return;
    setTimeout(function () {
      var all = document.querySelectorAll('#prep-body input[data-pk]');
      if (all.length && Array.prototype.every.call(all, function (i) { return i.checked; })) window.spConfetti(140);
    }, 120);
  }, true);

  /* streak flame */
  setInterval(function () {
    var s = document.getElementById('sp-streak');
    if (s && !s.__fl && s.textContent.indexOf('🔥') > -1) { s.__fl = 1; s.innerHTML = s.innerHTML.replace('🔥', '<span class="sp-flame">🔥</span>'); }
  }, 1500);
})();
