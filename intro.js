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
  var fill = document.createElement('div');
  fill.style.cssText = 'position:absolute;left:0;right:0;bottom:11%;text-align:center;pointer-events:none;opacity:0;animation:spiIn 1s 1.6s forwards;font-family:system-ui,sans-serif';
  fill.innerHTML = '<style>@keyframes spiIn{to{opacity:1}}@keyframes spiEcg{from{stroke-dashoffset:520}to{stroke-dashoffset:0}}@keyframes spiBar{from{width:0}to{width:100%}}@keyframes spiPop{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}</style>' +
    '<svg viewBox="0 0 520 70" style="width:min(86vw,520px);height:auto;display:block;margin:0 auto"><path d="M0 40 H150 l12 -14 l12 14 H210 l10 6 l16 -42 l18 64 l12 -28 H330 l12 -12 l12 12 H520" fill="none" stroke="#f5b942" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="520" style="animation:spiEcg 2.6s 1.7s ease-out infinite;filter:drop-shadow(0 0 6px #f5b942aa)"/></svg>' +
    '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 12px 16px">' +
    ['🧪 16 Full Tests', '🎯 PYQ 1988–2026', '🧠 Mind-map Notes', '⏱ Study Timer'].map(function (t, k) { return '<span style="padding:7px 14px;border-radius:99px;border:1px solid #f5b94266;background:#ffffff10;color:#ffe7b0;font-size:clamp(12px,3.2vw,15px);font-weight:700;opacity:0;animation:spiPop .6s ' + (2 + k * .25) + 's forwards">' + t + '</span>'; }).join('') + '</div>' +
    '<div style="width:min(60vw,320px);height:5px;border-radius:9px;background:#ffffff1c;margin:0 auto;overflow:hidden"><div style="height:100%;border-radius:9px;background:linear-gradient(90deg,#f59e0b,#fcd34d,#ef4444);animation:spiBar 7s 1.8s linear forwards"></div></div>' +
    '<div style="margin-top:10px;color:#e8c9a0;font-size:13px;letter-spacing:.12em">TAIYARI LOAD HO RAHI HAI…</div>';
  wrap.appendChild(fill);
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
