/* Sunny Prep — ambient dots in EMPTY screen space only. Finds the biggest empty area of the current screen
   (no cards / text / buttons), tells bg-worker.js where it is, and the worker draws shapes there. */
(function () {
  'use strict';
  try { if (localStorage.getItem('afmc_bg_off') === '1' || localStorage.getItem('afmc_anim_off') === '1' || localStorage.getItem('afmc_anim_lite') === '1') return; } catch (e) {}
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  if (!window.Worker || !window.OffscreenCanvas || !HTMLCanvasElement.prototype.transferControlToOffscreen) return;

  var w, cv, scanT = 0;
  var SOLID = /^(IMG|CANVAS|SVG|VIDEO|BUTTON|INPUT|SELECT|TEXTAREA|LABEL|A|P|SPAN|H1|H2|H3|H4|H5|H6|LI|TD|TH|SUMMARY|IFRAME|B|I|STRONG|EM|SMALL|CODE|PRE)$/;

  function isEmpty(el, cache) {
    if (!el) return false;
    if (cache.has(el)) return cache.get(el);
    var r;
    if (el === document.documentElement || el === document.body) r = true;
    else if (el.id === 'sp-bgdots') r = true;
    else if (SOLID.test(el.tagName)) r = false;
    else {
      var cs = getComputedStyle(el), bg = cs.backgroundColor, alpha = 0;
      var m = /rgba?\(([^)]+)\)/.exec(bg); if (m) { var q = m[1].split(','); alpha = q.length > 3 ? parseFloat(q[3]) : 1; }
      r = alpha < 0.05 && cs.backgroundImage === 'none' && cs.boxShadow === 'none' && parseFloat(cs.borderTopWidth) === 0 && parseFloat(cs.borderLeftWidth) === 0;
      if (r) for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) { r = false; break; }
    }
    cache.set(el, r); return r;
  }

  function scan() {
    var W = innerWidth, H = innerHeight, cell = Math.max(20, Math.round(Math.sqrt(W * H / 800)));
    var cols = Math.floor(W / cell), rows = Math.floor(H / cell), cache = new Map(), free = [];
    for (var r = 0; r < rows; r++) {
      var row = new Uint8Array(cols);
      for (var c = 0; c < cols; c++) {
        var el = document.elementFromPoint(c * cell + cell / 2, r * cell + cell / 2);
        row[c] = isEmpty(el, cache) ? 1 : 0;
      }
      free.push(row);
    }
    // largest all-free rectangle (histogram method)
    var heights = new Int16Array(cols), best = null, bestA = 0;
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) heights[x] = free[y][x] ? heights[x] + 1 : 0;
      var st = [];
      for (var i = 0; i <= cols; i++) {
        var h = i === cols ? 0 : heights[i], start = i;
        while (st.length && st[st.length - 1][1] >= h) {
          var s = st.pop(), area = s[1] * (i - s[0]);
          if (area > bestA) { bestA = area; best = { x0: s[0], x1: i, y1: y + 1, h: s[1] }; }
          start = s[0];
        }
        st.push([start, h]);
      }
    }
    if (!best) return null;
    var rx = best.x0 * cell + 4, ry = (best.y1 - best.h) * cell + 4, rw = (best.x1 - best.x0) * cell - 8, rh = best.h * cell - 8;
    if (rw < 110 || rh < 110) return null;
    return { x: rx, y: ry, w: rw, h: rh };
  }
  function doScan() { if (!w || document.hidden) return; var r = null; try { r = scan(); } catch (e) {} w.postMessage({ t: 'place', rect: r }); }
  function later(ms) { clearTimeout(scanT); scanT = setTimeout(doScan, ms); }

  function start() {
    if (document.documentElement.classList.contains('sp-lite')) return;
    cv = document.createElement('canvas'); cv.id = 'sp-bgdots';
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:30;pointer-events:none;';
    var st = document.createElement('style'); st.textContent = 'html.sp-lite #sp-bgdots{display:none}'; document.head.appendChild(st);
    document.body.appendChild(cv);
    try {
      w = new Worker('bg-worker.js'); window.__spBgW = w; var off = cv.transferControlToOffscreen();
      w.postMessage({ canvas: off, W: innerWidth, H: innerHeight, dpr: Math.min(devicePixelRatio || 1, 2) }, [off]);
    } catch (e) { cv.remove(); return; }
    w.onmessage = function (e) {
      if (e.data === 'need') doScan();
      else if (e.data === 'slow') { cv.style.display = 'none'; try { localStorage.setItem('afmc_bg_off', '1'); } catch (x) {} w.terminate(); }
    };
    w.onerror = function () { cv.style.display = 'none'; };
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { w.postMessage({ t: 'size', W: innerWidth, H: innerHeight }); later(100); }, 250); });
    addEventListener('pointerdown', function (e) { w.postMessage({ t: 'poke', x: e.clientX, y: e.clientY }); }, { passive: true });
    // the empty space changes when the user opens a tab, scrolls, or taps something that re-draws the page
    addEventListener('scroll', function () { later(450); }, { passive: true, capture: true });
    document.addEventListener('click', function () { later(500); }, true);
    document.addEventListener('visibilitychange', function () { w.postMessage({ t: document.hidden ? 'pause' : 'resume' }); if (!document.hidden) later(200); });
    new MutationObserver(function () { later(700); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    doScan();
  }
  function go() { setTimeout(start, 1800); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
