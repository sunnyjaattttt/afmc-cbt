/* Sunny Prep — classic finish (5 cheap, static effects) + performance governor.
   1 ornate double gold frame  2 serif headings + ◆ divider  3 edge vignette  4 hanging PRO/PLUS bookmark ribbon  5 curtain-wipe on tab change.
   Governor: if the device is slow, all animation is switched off for the session. */
(function () {
  'use strict';
  var st = document.createElement('style');
  st.textContent =
    '@keyframes fx4Wipe{from{clip-path:inset(0 0 100% 0);opacity:.2}to{clip-path:inset(0 0 0 0);opacity:1}}' +
    '#tests-grid>div{position:relative;outline:1px solid #d4a03766;outline-offset:-6px}' +
    '#sp-kban h2,#tests-grid h3,#f3-brand,#sp-home h1,#sp-home .nh b,#sp-home .mmroot{font-family:Georgia,"Times New Roman",serif!important;letter-spacing:.03em}' +
    '#sp-kban h2:after{content:"◆ ◆ ◆";display:block;font-size:9px;letter-spacing:.7em;color:#fcd34d;opacity:.75;margin-top:3px}' +
    '#fx4-vig{position:fixed;inset:0;z-index:8000;pointer-events:none;box-shadow:inset 0 0 130px 10px #2a061055}' +
    '#tests-grid>div .rb{position:absolute;top:0;right:150px;width:42px;padding:5px 0 12px;text-align:center;font:900 9px/1 Georgia,serif;font-style:normal;letter-spacing:.12em;color:#2a0610;background:linear-gradient(#fcd34d,#d4a037);clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%);box-shadow:0 2px 6px #0004;pointer-events:none}' +
    '.fx4-wipe{animation:fx4Wipe .55s cubic-bezier(.2,.8,.2,1) both}' +
    'html.sp-lite *{animation:none!important;transition:none!important}html.sp-lite #sp-bgdots,html.sp-lite #f3-spot,html.sp-lite #fx-up{display:none!important}';
  document.head.appendChild(st);
  var v = document.createElement('div'); v.id = 'fx4-vig';
  function mount() { document.body.appendChild(v); } if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  /* 5 curtain wipe on tab change */
  function hook() {
    if (typeof window.switchView !== 'function' || window.switchView.__f4) return false;
    var o = window.switchView;
    window.switchView = function (x) { var r = o.apply(this, arguments); try { if (x !== 'cbt' && x !== 'omr') { var el = document.getElementById('view-' + x); if (el) { el.classList.remove('fx4-wipe'); void el.offsetWidth; el.classList.add('fx4-wipe'); } } } catch (e) {} return r; };
    window.switchView.__f4 = 1; return true;
  }
  var n = 0, iv = setInterval(function () { if (hook() || ++n > 30) clearInterval(iv); }, 500);
  setInterval(hook, 4000);

  /* performance governor */
  function lite() { document.documentElement.classList.add('sp-lite'); try { sessionStorage.setItem('sp_lite', '1'); } catch (e) {} }
  try { if (sessionStorage.getItem('sp_lite')) lite(); } catch (e) {}
  setTimeout(function () {
    var f = 0, t0 = performance.now(), prev = t0, bad = 0;
    (function L(now) {
      f++; if (now - prev > 70) bad++; prev = now;
      if (now - t0 < 3000) requestAnimationFrame(L);
      else { var fps = f / ((now - t0) / 1000); if (fps < 32 || bad > 14) lite(); }
    })(t0);
  }, 6000);
})();
