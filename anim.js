/* Sunny Prep — in-app animations (GPU-friendly: only opacity/transform). Skipped during the timed CBT exam views.
   Disable anytime:  localStorage.setItem('afmc_anim_off','1')  */
(function () {
  'use strict';
  try { if (localStorage.getItem('afmc_anim_off') === '1') return; } catch (e) {}
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}

  var css = '' +
  '@keyframes spUp{from{opacity:0;transform:translateY(16px) scale(.985)}to{opacity:1;transform:none}}' +
  '@keyframes spView{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}' +
  '@keyframes spPop{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}' +
  '@keyframes spShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}' +
  '@keyframes spGlowG{0%{box-shadow:0 0 0 0 rgba(16,185,129,.55)}100%{box-shadow:0 0 0 14px rgba(16,185,129,0)}}' +
  '@keyframes spGlowR{0%{box-shadow:0 0 0 0 rgba(244,63,94,.5)}100%{box-shadow:0 0 0 14px rgba(244,63,94,0)}}' +
  '@keyframes spGrowY{from{transform:scaleY(0)}to{transform:scaleY(1)}}' +
  '@keyframes spPulse{0%,100%{transform:scale(1);text-shadow:0 0 0 rgba(245,185,66,0)}50%{transform:scale(1.045);text-shadow:0 0 18px rgba(245,185,66,.7)}}' +
  '@keyframes spFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
  '@keyframes spGlowLogo{0%,100%{filter:drop-shadow(0 0 2px rgba(245,185,66,.25))}50%{filter:drop-shadow(0 0 10px rgba(245,185,66,.75))}}' +
  '@keyframes spFlame{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.18) rotate(4deg)}}' +
  '@keyframes spStrike{from{color:#0f172a;opacity:1}to{opacity:.85}}' +
  '@keyframes spSheen{0%{background-position:-200% 0}100%{background-position:200% 0}}' +
  '@keyframes spKen{from{transform:scale(1)}to{transform:scale(1.07)}}' +
  '.sp-in{animation:spUp .45s cubic-bezier(.2,.8,.2,1) both}' +
  '.sp-view{animation:spView .42s cubic-bezier(.2,.8,.2,1) both}' +
  '.sp-pop{animation:spPop .38s ease-out,spGlowG .7s ease-out}' +
  '.sp-shake{animation:spShake .42s ease-in-out,spGlowR .7s ease-out}' +
  'button{transition:transform .12s ease,filter .12s ease,box-shadow .2s ease}' +
  'button:not(:disabled):active{transform:scale(.94);filter:brightness(1.08)}' +
  'main button:not(:disabled):hover{box-shadow:0 4px 14px rgba(74,11,21,.18)}' +
  'input[type=checkbox]:checked{animation:spPop .35s ease-out}' +
  '.line-through{animation:spStrike .5s ease-out}' +
  '#prep-body .rounded.bg-emerald-500[style*="height"],#prep-body .rounded.bg-amber-500[style*="height"]{transform-origin:bottom;animation:spGrowY .8s cubic-bezier(.2,.8,.2,1) both}' +
  '.pomo-running #pomo-display,.pomo-running #pomo-fs-display{animation:spPulse 2s ease-in-out infinite}' +
  'header img{animation:spFloat 5s ease-in-out infinite,spGlowLogo 3.5s ease-in-out infinite}' +
  '#sp-streak,[id*=streak]{}' +
  '.sp-flame{display:inline-block;animation:spFlame .9s ease-in-out infinite}' +
  'body::before{animation:spKen 45s ease-in-out infinite alternate;will-change:transform}' +
  'body.sp-exam::before{animation:none;will-change:auto}' +
  '#sp-confetti{position:fixed;inset:0;z-index:2147481000;pointer-events:none}';
  var st = document.createElement('style'); st.id = 'sp-anim-css'; st.textContent = css; document.head.appendChild(st);

  var NOANIM = '#view-cbt,#view-omr,#cbt-root,[id^="cbt-"],#sp-intro,#pomo-fullscreen-overlay,#scratch-drawer';
  function skipNode(n) { return !n.closest || !!n.closest(NOANIM); }

  /* ---------- confetti ---------- */
  window.spConfetti = function (n) {
    try {
      var old = document.getElementById('sp-confetti'); if (old) old.remove();
      var c = document.createElement('canvas'); c.id = 'sp-confetti'; document.body.appendChild(c);
      var W = c.width = window.innerWidth, H = c.height = window.innerHeight, x = c.getContext('2d');
      var cols = ['#f5b942', '#ffd27a', '#e11d48', '#10b981', '#3b82f6', '#a855f7', '#fff'], P = [], N = n || 150;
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
        if (v !== 'cbt' && v !== 'omr') {
          var el = document.getElementById('view-' + v);
          if (el) { el.classList.remove('sp-view'); void el.offsetWidth; el.classList.add('sp-view'); setTimeout(function () { el.classList.remove('sp-view'); }, 600); }
        }
      } catch (e) {}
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

  /* ---------- right / wrong feedback (class-change watcher) ---------- */
  var cmo = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      var t = m.target, now = t.className || '', was = m.oldValue || '';
      if (typeof now !== 'string' || skipNode(t) || !/^(BUTTON|LABEL|DIV)$/.test(t.tagName)) return;
      var good = /(bg|border)-emerald-(100|200|400|500|600)/.test(now) && !/(bg|border)-emerald-(100|200|400|500|600)/.test(was);
      var bad = /(bg|border)-rose-(100|200|400|500)/.test(now) && !/(bg|border)-rose-(100|200|400|500)/.test(was);
      if (good) { t.classList.remove('sp-pop', 'sp-shake'); void t.offsetWidth; t.classList.add('sp-pop'); setTimeout(function () { t.classList.remove('sp-pop'); }, 800); }
      else if (bad && t.tagName !== 'DIV') { t.classList.remove('sp-pop', 'sp-shake'); void t.offsetWidth; t.classList.add('sp-shake'); setTimeout(function () { t.classList.remove('sp-shake'); }, 800); }
    });
  });
  function observeCls() {
    ['view-spoken', 'view-prep', 'view-mini', 'view-mistakes'].forEach(function (id) {
      var el = document.getElementById(id); if (el && !el.__spCls) { el.__spCls = 1; cmo.observe(el, { attributes: true, attributeFilter: ['class'], attributeOldValue: true, subtree: true }); }
    });
  }
  observeCls(); window.addEventListener('load', function () { observeCls(); setTimeout(observeCls, 800); });
  document.addEventListener('click', function () { setTimeout(observeCls, 50); }, true);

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
