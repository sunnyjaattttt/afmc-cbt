/* Sunny Prep — 5 classic premium effects: gold-foil title, frosted-glass cards, pointer spotlight, typewriter tagline, glossy buttons.
   Calm in exam views. Disable: localStorage.setItem('afmc_anim_off','1') */
(function () {
  'use strict';
  try { if (localStorage.getItem('afmc_anim_off') === '1') return; } catch (e) {}
  try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  function inExam() { try { var v = window.suiteState && window.suiteState.view; return v === 'cbt' || v === 'omr'; } catch (e) { return false; } }
  var st = document.createElement('style');
  st.textContent =
    '@keyframes f3Foil{0%{background-position:0 50%}100%{background-position:300% 50%}}@keyframes f3Gloss{0%{transform:translateX(-140%) skewX(-22deg)}100%{transform:translateX(320%) skewX(-22deg)}}@keyframes f3Blink{50%{opacity:0}}' +
    /* 1 gold foil title */
    '#hdr-test-title,#hdr-test-badge{display:none!important}#f3-brand{font-weight:900;font-size:clamp(20px,5.4vw,30px);letter-spacing:.14em;line-height:1.1;background:linear-gradient(100deg,#b8862b 0%,#fff3c4 22%,#d4a037 40%,#fff8dc 55%,#b8862b 75%,#f6d36b 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:f3Foil 6s linear infinite;filter:drop-shadow(0 1px 0 #00000066)}' +
    'header h2{background:linear-gradient(100deg,#b8862b 0%,#fff3c4 22%,#d4a037 40%,#fff8dc 55%,#b8862b 75%,#f6d36b 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:f3Foil 6s linear infinite;filter:drop-shadow(0 1px 0 #00000055)}' +
    /* 2 frosted glass cards (tests view only) */
    '#view-tests #tests-grid>div{background:linear-gradient(145deg,#ffffffee,#fff8e6cc)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid #ffffffaa!important;box-shadow:0 8px 28px #4a0b1526,inset 0 1px 0 #fff,inset 0 -1px 0 #4a0b1514!important;transition:transform .2s,box-shadow .2s}' +
    '#view-tests #tests-grid>div:hover,#view-tests #tests-grid>div:active{transform:translateY(-3px);box-shadow:0 16px 36px #4a0b1540,inset 0 1px 0 #fff!important}' +
    /* 3 spotlight */
    '#f3-spot{position:fixed;left:0;top:0;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;pointer-events:none;z-index:2147483050;background:radial-gradient(circle,#ffd27a38 0%,#ffd27a14 40%,transparent 70%);mix-blend-mode:soft-light;opacity:0;transition:opacity .4s}' +
    /* 4 typewriter */
    '#f3-tw:after{content:"▌";margin-left:2px;color:#fcd34d;animation:f3Blink 1s steps(1) infinite}' +
    /* 5 glossy buttons */
    '.btn-open-cbt,.btn-open-omr,.btn-open-ana{position:relative;overflow:hidden}.btn-open-cbt:after{content:"";position:absolute;top:0;left:0;width:30%;height:100%;pointer-events:none;background:linear-gradient(90deg,transparent,#ffffff66,transparent);transform:translateX(-140%) skewX(-22deg)}' +
    '.btn-open-cbt:hover:after,.btn-open-cbt:active:after,.btn-open-cbt:focus:after{animation:f3Gloss .7s ease-out}';
  document.head.appendChild(st);

  /* 3. spotlight follows pointer */
  var sp = document.createElement('div'); sp.id = 'f3-spot';
  function mount() { document.body.appendChild(sp); } if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  var hide;
  function mv(e) { if (inExam()) { sp.style.opacity = 0; return; } sp.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; sp.style.opacity = 1; clearTimeout(hide); hide = setTimeout(function () { sp.style.opacity = 0; }, 1400); }
  addEventListener('pointermove', mv, { passive: true }); addEventListener('pointerdown', mv, { passive: true, capture: true });

  function brand() { var t = document.getElementById('hdr-test-title'); if (!t || document.getElementById('f3-brand')) return !!t; var b = document.createElement('div'); b.id = 'f3-brand'; b.textContent = '✦ SUNNY PREP ✦'; t.parentNode.parentNode.insertBefore(b, t.parentNode); return true; }
  var bn = 0, bi = setInterval(function () { if (brand() || ++bn > 40) clearInterval(bi); }, 300);
  /* 4. typewriter tagline */
  var LINES = ['NEET • AFMC • Mission 700+', 'Roz ka 1% better — 700+ yahin se banta hai.', 'Aaj ka pasina, kal ki AFMC seat.', 'Mehnat chhupti nahi — result bolega.', 'Jo aaj padhega, wahi kal white coat pehnega.'];
  function typer() {
    var p = Array.prototype.filter.call(document.querySelectorAll('header p'), function (x) { return /AFMC Pune Edition/.test(x.textContent) || x.id === 'f3-tw'; })[0];
    if (!p) return false; p.id = 'f3-tw'; var li = 0, ci = 0, dir = 1, wait = 0;
    p.textContent = '';
    setInterval(function () {
      if (document.hidden) return;
      if (wait > 0) { wait--; return; }
      var t = LINES[li]; ci += dir; p.firstChild ? p.firstChild.nodeValue = t.slice(0, ci) : p.appendChild(document.createTextNode(t.slice(0, ci)));
      if (dir === 1 && ci >= t.length) { dir = -1; wait = 40; } else if (dir === -1 && ci <= 0) { dir = 1; li = (li + 1) % LINES.length; wait = 6; }
    }, 55);
    return true;
  }
  var n = 0, iv = setInterval(function () { if (typer() || ++n > 40) clearInterval(iv); }, 400);
})();
