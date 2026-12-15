/* Sunny Prep — ambient dot background (drawn by bg-worker.js on a worker thread). */
(function () {
  'use strict';
  try { if (localStorage.getItem('afmc_bg_off') === '1' || localStorage.getItem('afmc_anim_off') === '1' || localStorage.getItem('afmc_anim_lite') === '1') return; } catch (e) {}
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  if (!window.Worker || !window.OffscreenCanvas || !HTMLCanvasElement.prototype.transferControlToOffscreen) return;
  function start() {
    if (document.documentElement.classList.contains('sp-lite')) return;
    var cv = document.createElement('canvas'); cv.id = 'sp-bgdots';
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:30;pointer-events:none;';
    var st = document.createElement('style'); st.textContent = 'body.sp-exam #sp-bgdots,html.sp-lite #sp-bgdots{display:none}'; document.head.appendChild(st);
    document.body.appendChild(cv);
    var w;
    try {
      w = new Worker('bg-worker.js'); var off = cv.transferControlToOffscreen();
      w.postMessage({ canvas: off, W: innerWidth, H: innerHeight, dpr: Math.min(devicePixelRatio || 1, 2) }, [off]);
    } catch (e) { cv.remove(); return; }
    w.onmessage = function (e) { if (e.data === 'slow') { cv.style.display = 'none'; try { localStorage.setItem('afmc_bg_off', '1'); } catch (x) {} w.terminate(); } };
    w.onerror = function () { cv.style.display = 'none'; };
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { w.postMessage({ t: 'size', W: innerWidth, H: innerHeight }); }, 250); });
    addEventListener('pointerdown', function (e) { w.postMessage({ t: 'poke', x: e.clientX, y: e.clientY }); }, { passive: true });
    function sync() { var off = document.hidden || document.body.classList.contains('sp-exam') || document.documentElement.classList.contains('sp-lite'); w.postMessage({ t: off ? 'pause' : 'resume' }); }
    document.addEventListener('visibilitychange', sync);
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
  function go() { setTimeout(start, 1800); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
