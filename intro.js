/* Sunny Prep — opening animation (logo + "SUNNY PREP" from gold dots, then a motivation line).
   Drawn in a Web Worker (OffscreenCanvas) so the heavy app start-up can't make it lag.
   Once per app launch; tap to skip. Browsers without OffscreenCanvas simply skip it. */
(function () {
  'use strict';
  try { if (sessionStorage.getItem('sp_intro_done')) return; } catch (e) {}
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  if (!window.Worker || !window.OffscreenCanvas || !HTMLCanvasElement.prototype.transferControlToOffscreen) return;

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
  document.body.appendChild(wrap);

  var worker = null, finished = false;
  function finish() {
    if (finished) return; finished = true;
    try { sessionStorage.setItem('sp_intro_done', '1'); } catch (e) {}
    wrap.style.opacity = '0';
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); try { worker && worker.terminate(); } catch (e) {} }, 650);
  }
  wrap.addEventListener('click', finish);
  wrap.addEventListener('touchstart', finish, { passive: true });
  setTimeout(finish, 14000); // absolute safety

  try {
    worker = new Worker('intro-worker.js');
    worker.onmessage = function (e) { if (e.data === 'done') finish(); };
    worker.onerror = function () { finish(); };
    var off = cv.transferControlToOffscreen();
    worker.postMessage({ canvas: off, W: window.innerWidth, H: window.innerHeight, dpr: Math.min(window.devicePixelRatio || 1, 2) }, [off]);
  } catch (e) { finish(); }
})();
