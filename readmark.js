/* English tab: tap a card -> green (padh liya) -> red (dobara padhna hai) -> green. Untouched stays white. */
(function () {
  'use strict';
  var KEY = 'afmc_eng_read_v1', SKIP = ['sp-tab-quiz', 'sp-tab-gram', 'sp-tab-fill', 'sp-tab-diary'];
  var st; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { st = {}; }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function activeTab() { var b = document.querySelector('#sp-tab-days'); if (!b) return ''; var row = b.parentElement, a = row && row.querySelector('button.bg-amber-500'); return a ? a.id : ''; }
  function isCard(el) { return el && el.tagName === 'DIV' && /\bp-3\b/.test(el.className) && /\brounded-lg\b/.test(el.className); }
  function keyOf(card) {
    var c = card.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('button,input,textarea,select,.text-\\[11px\\]'), function (n) { n.remove(); });
    return activeTab() + '|' + c.textContent.replace(/\s+/g, ' ').trim().slice(0, 90);
  }
  function paint(card) {
    if (SKIP.indexOf(activeTab()) >= 0) return;
    var v = st[keyOf(card)];
    card.classList.remove('bg-emerald-100', 'border-emerald-500', 'bg-rose-100', 'border-rose-500', 'bg-white', 'border-slate-200');
    if (v === 1) card.classList.add('bg-emerald-100', 'border-emerald-500');
    else if (v === 2) card.classList.add('bg-rose-100', 'border-rose-500');
    else card.classList.add('bg-white', 'border-slate-200');
    card.style.transition = 'background-color .2s,border-color .2s';
  }
  function paintAll(root) { Array.prototype.forEach.call(root.children, function (c) { if (isCard(c)) paint(c); }); }
  function setup() {
    ['sp-list', 'sp-x'].forEach(function (id) {
      var root = document.getElementById(id); if (!root || root.__rm) return; root.__rm = 1;
      new MutationObserver(function (changes) {
        changes.forEach(function (change) {
          change.addedNodes.forEach(function (card) {
            if (card.isConnected && isCard(card)) paint(card);
          });
        });
      }).observe(root, { childList: true });
      root.addEventListener('click', function (e) {
        if (SKIP.indexOf(activeTab()) >= 0) return;
        if (e.target.closest('button,input,textarea,select,a')) return;
        var card = e.target; while (card && card.parentElement !== root) card = card.parentElement;
        if (!isCard(card)) return;
        var k = keyOf(card); st[k] = st[k] === 1 ? 2 : 1; persist(); paint(card);
        try { navigator.vibrate && navigator.vibrate(15); } catch (x) {}
      });
      paintAll(root);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();
