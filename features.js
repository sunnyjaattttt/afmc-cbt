/* Sunny Prep — extra study tools (offline): Revise, Weak topics, Rank, Plan, Stats, Formulas, Backup, Speaking history */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var load = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var K = { srs: 'afmc_srs_v1', plan: 'afmc_plan_v1', study: 'afmc_study_v1', speak: 'afmc_speak_hist_v1', bm: 'afmc_bm_v1', act: 'afmc_activity_v1' };

  function ymd(d) { d = d || new Date(); var m = d.getMonth() + 1, day = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day; }
  function addDays(s, n) { var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return ymd(d); }
  function daysBetween(a, b) { var pa = a.split('-'), pb = b.split('-'); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 86400000); }

  /* ---------- data access ---------- */
  function submittedTests() {
    var out = [];
    (typeof TEST_IDS !== 'undefined' ? TEST_IDS : []).forEach(function (tid) {
      var st = suiteState.tests[tid], t = TESTS[tid];
      if (st && st.submitted && t && t.questions && t.questions.length) out.push({ tid: tid, st: st, t: t });
    });
    return out;
  }
  function findQ(uid) {
    var m = /^(.+)__Q(\d+)$/.exec(uid); if (!m) return null;
    var t = TESTS[m[1]]; if (!t || !t.questions) return null;
    for (var i = 0; i < t.questions.length; i++) if (t.questions[i].n === +m[2]) return { uid: uid, tid: m[1], q: t.questions[i] };
    return null;
  }
  function mistakeUids() {
    var out = [];
    submittedTests().forEach(function (x) {
      x.t.questions.forEach(function (q) {
        var r = x.st.responses ? x.st.responses[q.n] : undefined;
        var skipped = r === undefined || r === null;
        if (skipped || Number(r) !== Number(q.a)) out.push(x.tid + '__Q' + q.n);
      });
    });
    return out;
  }
  function bookmarkUids() {
    var bm = load(K.bm, []); var arr = Array.isArray(bm) ? bm : Object.keys(bm || {});
    return arr.map(function (k) { var p = String(k).split('|'); return p[0] + '__Q' + p[1]; });
  }

  /* ---------- activity log ---------- */
  function logActivity(n, correct) {
    var a = load(K.act, {}); var d = ymd();
    a[d] = a[d] || { q: 0, c: 0 }; a[d].q += n; a[d].c += correct; save(K.act, a);
  }

  /* ---------- spaced repetition ---------- */
  var INT = [1, 3, 7, 15, 30, 60];
  function syncSrs() {
    var s = load(K.srs, {}); var t = ymd(); var changed = false;
    mistakeUids().concat(bookmarkUids()).forEach(function (u) {
      if (!s[u] && findQ(u)) { s[u] = { box: 0, due: t }; changed = true; }
    });
    if (changed) save(K.srs, s);
    return s;
  }
  function dueItems() {
    var s = syncSrs(); var t = ymd(); var out = [];
    Object.keys(s).forEach(function (u) { if (s[u].due <= t) { var q = findQ(u); if (q) out.push(q); } });
    out.sort(function (a, b) { return s[a.uid].due < s[b.uid].due ? -1 : 1; });
    return out;
  }
  function srsGrade(uid, ok) {
    var s = load(K.srs, {}); var e = s[uid] || { box: 0, due: ymd() };
    if (ok) { e.box = Math.min(e.box + 1, INT.length); e.due = addDays(ymd(), INT[e.box - 1]); }
    else { e.box = 0; e.due = addDays(ymd(), 1); }
    s[uid] = e; save(K.srs, s);
  }

  /* ---------- UI shell ---------- */
  var SUBS = [['revise', 'Revise'], ['adapt', 'Adaptive'], ['report', 'Report'], ['weak', 'Weak Topics'], ['rank', 'Rank'], ['tplan', 'Test Plan'], ['plan', 'Planner'], ['stats', 'Stats'], ['formula', 'Formulas'], ['speak', 'Speaking'], ['focus', 'Focus'], ['backup', 'Backup']];
  var cur = 'revise';
  var body, subRow;

  function build() {
    if ($('view-prep')) return;
    var nav = $('tab-spoken') && $('tab-spoken').parentElement; if (!nav) return;
    var tb = document.createElement('button');
    tb.id = 'tab-prep'; tb.className = 'px-2 py-1.5 rounded-md text-amber-100 hover:text-white transition whitespace-nowrap'; tb.textContent = 'Prep';
    $('tab-spoken').insertAdjacentElement('afterend', tb);
    tb.addEventListener('click', function () { window.switchView('prep'); });

    var sec = document.createElement('section');
    sec.id = 'view-prep'; sec.className = 'hidden space-y-4';
    sec.innerHTML = '<div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">' +
      '<div><h2 class="text-lg font-extrabold text-slate-900">Prep Tools</h2><p class="text-xs text-slate-500">Revision, weak topics, rank guide, planner, stats, formulas, backup — all offline.</p></div>' +
      '<div id="prep-sub" class="flex flex-wrap gap-2 pb-1"></div>' +
      '<div id="prep-body"></div></div>';
    $('view-spoken').insertAdjacentElement('afterend', sec);
    body = $('prep-body'); subRow = $('prep-sub');
    SUBS.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.dataset.k = s[0]; b.textContent = s[1];
      b.className = 'px-3 py-1.5 rounded-lg text-sm font-semibold border';
      b.addEventListener('click', function () { cur = s[0]; render(); });
      subRow.appendChild(b);
    });

    var _sv = window.switchView;
    window.switchView = function (v) {
      _sv.apply(this, arguments);
      var on = v === 'prep';
      sec.classList.toggle('hidden', !on);
      tb.className = on ? 'px-2 py-1.5 rounded-md bg-amber-500 text-slate-950 font-semibold transition whitespace-nowrap'
        : 'px-2 py-1.5 rounded-md text-amber-100 hover:text-white transition whitespace-nowrap';
      if (on) { suiteState.view = 'tests'; try { saveState(); } catch (e) {} render(); }
    };
  }

  function render() {
    Array.prototype.forEach.call(subRow.children, function (b) {
      b.className = 'shrink-0 px-3 py-1.5 rounded-lg text-sm font-semibold border ' + (b.dataset.k === cur ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-50 text-slate-700 border-slate-200');
    });
    var fn = { revise: rRevise, adapt: rAdapt, report: rReport, focus: rFocus, weak: rWeak, rank: rRank, plan: rPlan, tplan: rTplan, stats: rStats, formula: rFormula, speak: rSpeak, backup: rBackup }[cur];
    try { fn(); } catch (e) { body.innerHTML = '<p class="text-sm text-rose-700">Something went wrong: ' + esc(e.message) + '</p>'; }
  }

  var card = function (inner) { return '<div class="rounded-lg border border-slate-200 bg-slate-50 p-3">' + inner + '</div>'; };
  var btnCls = 'px-4 py-2 rounded-lg bg-[#4a0b15] hover:bg-[#66111f] text-amber-200 font-bold text-sm';

  /* ---------- practice runner ---------- */
  function optLabel(t, i) { return /^Option \(\d\)/.test(t) ? 'Option ' + (i + 1) + ' (see the question image)' : t; }
  function runSession(items, title, srsMode, picker, total) {
    var idx = 0, right = 0, results = [];
    var N = picker ? total : items.length;
    function show() {
      if (picker && idx >= items.length && items.length < N) { var nx = picker(results[results.length - 1]); if (nx) items.push(nx); }
      if (idx >= items.length) return done();
      var it = items[idx], q = it.q;
      var h = '<div class="space-y-3"><div class="flex items-center justify-between text-xs font-semibold text-slate-500"><span>' + esc(title) + '</span><span>' + (idx + 1) + ' / ' + N + '</span></div>';
      h += '<div class="text-[11px] text-slate-400">' + esc(it.tid) + ' · Q' + q.n + ' · ' + esc(q.s || '') + (q.c ? ' · ' + esc(q.c) : '') + '</div>';
      h += '<div class="text-sm text-slate-900 whitespace-pre-line">' + esc(q.q) + '</div>';
      if (q.img) h += '<img src="' + q.img + '" class="max-w-full rounded border border-slate-200" alt="">';
      h += '<div class="space-y-2" id="pq-opts">';
      (q.o || []).forEach(function (o, i) {
        h += '<button type="button" data-i="' + (i + 1) + '" class="pq-o w-full text-left px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm">' + (i + 1) + '. ' + esc(optLabel(o, i)) + '</button>';
      });
      h += '</div><div id="pq-fb"></div></div>';
      body.innerHTML = h;
      Array.prototype.forEach.call(body.querySelectorAll('.pq-o'), function (b) {
        b.addEventListener('click', function () { answer(+b.dataset.i, it); });
      });
    }
    function answer(i, it) {
      var q = it.q, ok = i === Number(q.a);
      if (ok) right++;
      results.push({ uid: it.uid, ok: ok });
      if (srsMode || load(K.srs, {})[it.uid]) srsGrade(it.uid, ok);
      Array.prototype.forEach.call(body.querySelectorAll('.pq-o'), function (b) {
        b.disabled = true; var n = +b.dataset.i;
        if (n === Number(q.a)) b.className = 'pq-o w-full text-left px-3 py-2 rounded-lg border border-emerald-500 bg-emerald-50 text-sm font-semibold';
        else if (n === i) b.className = 'pq-o w-full text-left px-3 py-2 rounded-lg border border-rose-500 bg-rose-50 text-sm';
      });
      var sol = (q.sol || '').replace(/^\s*(Hint:|Solution:)\s*/gi, '').trim();
      var simg = q.simg || (window.SOL_IMAGES && window.SOL_IMAGES[it.tid] && window.SOL_IMAGES[it.tid][q.n]);
      var fb = '<div class="mt-2 p-3 rounded-lg ' + (ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800') + ' text-sm font-semibold">' + (ok ? 'Correct!' : 'Wrong. Correct answer: option ' + q.a) + '</div>';
      if (sol.length > 3) fb += '<div class="mt-2 text-xs text-slate-700 whitespace-pre-line">' + esc(sol) + '</div>';
      if (simg) fb += '<img src="' + simg + '" class="mt-2 max-w-full rounded border border-slate-200" alt="">';
      fb += '<div class="mt-3 flex gap-2"><button id="pq-exp" type="button" class="px-3 py-2 rounded-lg bg-amber-100 text-amber-900 font-bold text-sm">Explain</button><button id="pq-next" type="button" class="' + btnCls + '">' + (idx + 1 >= N ? 'Finish' : 'Next') + '</button></div>';
      $('pq-fb').innerHTML = fb;
      $('pq-next').addEventListener('click', function () { idx++; show(); });
      $('pq-exp').addEventListener('click', function () { $('pq-exp').remove(); $('pq-fb').insertAdjacentHTML('beforeend', explainHtml(it)); var rb = $('pq-rel'); if (rb) rb.addEventListener('click', function () { runSession(relatedFor(it, 5), 'Related: ' + (it.q.t || it.q.c || ''), false); }); });
    }
    function done() {
      logActivity(items.length, right);
      var pct = items.length ? Math.round(100 * right / items.length) : 0;
      body.innerHTML = '<div class="space-y-3 text-center"><div class="text-3xl font-extrabold text-slate-900">' + right + ' / ' + items.length + '</div><div class="text-sm text-slate-600">' + pct + '% correct</div>' +
        '<div class="text-xs text-slate-500">Wrong answers will come back sooner in Revise.</div><button id="pq-back" type="button" class="' + btnCls + '">Back</button></div>';
      $('pq-back').addEventListener('click', render);
      if (pct >= 70 && window.spConfetti) window.spConfetti(150);
    }
    if (!items.length && picker) { var f0 = picker(null); if (f0) items.push(f0); }
    if (!items.length) { body.innerHTML = '<p class="text-sm text-slate-600">No questions to practise yet.</p>'; return; }
    show();
  }


  /* ---------- Explain / related ---------- */
  function relatedFor(it, n) {
    var q = it.q, out = [];
    TEST_IDS.forEach(function (tid) {
      var t = TESTS[tid]; if (!t || !t.questions) return;
      t.questions.forEach(function (x) {
        if (!x.o || !x.q || (tid === it.tid && x.n === q.n)) return;
        var sameT = q.t && x.t === q.t && x.c === q.c;
        if (sameT) out.push({ uid: tid + '__Q' + x.n, tid: tid, q: x });
      });
    });
    if (out.length < n) {
      TEST_IDS.forEach(function (tid) {
        var t = TESTS[tid]; if (!t || !t.questions) return;
        t.questions.forEach(function (x) { if (x.o && x.q && x.c === q.c && x.s === q.s && !(tid === it.tid && x.n === q.n) && out.length < 60) out.push({ uid: tid + '__Q' + x.n, tid: tid, q: x }); });
      });
    }
    for (var i = out.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = out[i]; out[i] = out[j]; out[j] = tmp; }
    return out.slice(0, n);
  }
  function explainHtml(it) {
    var q = it.q;
    var raw = (q.sol || '').replace(/^\s*(Hint:|Solution:)\s*/gim, '').replace(/\n+/g, '\n').trim();
    var parts = raw.replace(/([.;])\s+(?=[A-Z0-9])/g, '$1\n').split(/\n/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 2; });
    var h = '<div class="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm space-y-2">';
    h += '<div class="font-bold text-amber-900">Step-by-step</div>';
    h += '<div class="text-xs text-slate-600">Chapter: <b>' + esc(q.c || '-') + '</b> · Topic: <b>' + esc(q.t || '-') + '</b></div>';
    if (parts.length) { h += '<ol class="list-decimal pl-5 space-y-1">'; parts.slice(0, 12).forEach(function (x) { h += '<li>' + esc(x) + '</li>'; }); h += '</ol>'; }
    else h += '<div class="text-xs text-slate-600">This question has no written solution (check the solution image above if shown).</div>';
    h += '<div class="text-xs text-slate-700">Answer: option <b>' + q.a + '</b>' + (q.o && q.o[q.a - 1] && !/^Option \(/.test(q.o[q.a - 1]) ? ' — ' + esc(q.o[q.a - 1]) : '') + '</div>';
    h += '<button id="pq-rel" type="button" class="px-3 py-1.5 rounded-lg bg-[#4a0b15] text-amber-200 font-bold text-xs">Practise 5 similar questions</button></div>';
    return h;
  }

  /* ---------- Adaptive practice ---------- */
  function rAdapt() {
    body.innerHTML = '<div class="space-y-3">' + card('<div class="text-sm text-slate-700">The test adjusts to you. A wrong answer keeps you on the same chapter with more questions until it improves. Two correct answers in a row move you to your next weakest chapter. Your past results decide the starting chapters.</div>') +
      '<div class="flex flex-wrap items-center gap-2 text-sm"><label for="ad-sub">Subject</label><select id="ad-sub" class="px-2 py-1.5 border border-slate-300 rounded"><option value="">All</option><option>Physics</option><option>Chemistry</option><option value="Bio">Biology</option></select>' +
      '<label for="ad-n">Questions</label><select id="ad-n" class="px-2 py-1.5 border border-slate-300 rounded"><option>20</option><option>30</option><option>45</option></select></div>' +
      '<button id="ad-go" type="button" class="' + btnCls + '">Start adaptive test</button></div>';
    $('ad-go').addEventListener('click', function () { startAdaptive($('ad-sub').value, +$('ad-n').value); });
  }
  function startAdaptive(sub, n) {
    var acc = {}; chapterStats().forEach(function (x) { acc[x.s + '||' + x.c] = x.total >= 3 ? x.ok / x.total : 0.5; });
    var bad = {}; mistakeUids().forEach(function (u) { bad[u] = 1; });
    var pools = {};
    TEST_IDS.forEach(function (tid) {
      var t = TESTS[tid]; if (!t || !t.questions) return;
      t.questions.forEach(function (q) {
        if (!q.o || !q.q) return;
        var okSub = !sub || (sub === 'Bio' ? (q.s === 'Botany' || q.s === 'Zoology' || q.s === 'Biology') : q.s === sub);
        if (!okSub) return;
        var key = (q.s || 'Other') + '||' + (q.c || 'General');
        (pools[key] = pools[key] || []).push({ uid: tid + '__Q' + q.n, tid: tid, q: q, bad: !!bad[tid + '__Q' + q.n] });
      });
    });
    var keys = Object.keys(pools).filter(function (k) { return pools[k].length >= 5; });
    if (!keys.length) { body.innerHTML = '<p class="text-sm text-slate-600">Not enough questions for this subject.</p>'; return; }
    keys.sort(function (a, b) { return (acc[a] == null ? 0.5 : acc[a]) - (acc[b] == null ? 0.5 : acc[b]); });
    keys.forEach(function (k) { var a = pools[k]; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } a.sort(function (x, y) { return (y.bad ? 1 : 0) - (x.bad ? 1 : 0); }); });
    var ci = 0, streak = 0, used = {};
    function picker(prev) {
      if (prev) { if (prev.ok) { streak++; if (streak >= 2) { ci = (ci + 1) % keys.length; streak = 0; } } else streak = 0; }
      for (var tries = 0; tries < keys.length; tries++) {
        var pool = pools[keys[ci]];
        for (var i = 0; i < pool.length; i++) { if (!used[pool[i].uid]) { used[pool[i].uid] = 1; return pool[i]; } }
        ci = (ci + 1) % keys.length; streak = 0;
      }
      return null;
    }
    runSession([], 'Adaptive', false, picker, n);
  }

  /* ---------- Exam report (time analysis + simulator) ---------- */
  function rReport() {
    var subs = submittedTests();
    var ready = (typeof TEST_IDS !== 'undefined' ? TEST_IDS : []).filter(function (tid) { var st = suiteState.tests[tid]; return TESTS[tid] && TESTS[tid].ready && TESTS[tid].questions && TESTS[tid].questions.length >= 150 && !(st && st.submitted); });
    var h = '<div class="space-y-3">' + card('<div class="font-bold text-sm">Full exam simulation</div><div class="text-xs text-slate-500">180 questions, 3 hours, OMR and a final report — exactly like the real exam. Pick a paper you have not given yet.</div>' +
      '<div class="flex gap-2 mt-2"><select id="sim-t" class="flex-1 px-2 py-1.5 border border-slate-300 rounded text-sm">' + ready.map(function (t) { return '<option value="' + esc(t) + '">' + esc((TESTS[t].title || t)) + '</option>'; }).join('') + '</select><button id="sim-go" type="button" class="' + btnCls + '">Start</button></div>');
    if (!subs.length) { h += '<p class="text-sm text-slate-600">Submit a test to unlock the detailed report.</p></div>'; body.innerHTML = h; bindSim(); return; }
    h += '<div class="flex gap-2 items-center text-sm"><label for="rp-t">Report for</label><select id="rp-t" class="flex-1 px-2 py-1.5 border border-slate-300 rounded">' + subs.map(function (x, i) { return '<option value="' + i + '"' + (i === subs.length - 1 ? ' selected' : '') + '>' + esc(x.t.title || x.tid) + '</option>'; }).join('') + '</select></div><div id="rp-body"></div></div>';
    body.innerHTML = h; bindSim();
    function draw(x) {
      var qs = x.t.questions, st = x.st, sub = {}, ok = 0, wr = 0, sk = 0, tt = 0, tOk = 0, nOk = 0, tWr = 0, nWr = 0, fastWr = 0, rows = [];
      qs.forEach(function (q) {
        var r = st.responses ? st.responses[q.n] : undefined, tm = (st.timeSpent && st.timeSpent[q.n]) || 0;
        var m = sub[q.s || 'Other'] = sub[q.s || 'Other'] || { ok: 0, wr: 0, sk: 0, t: 0 };
        m.t += tm; tt += tm;
        var res;
        if (r === undefined || r === null) { sk++; m.sk++; res = 'skipped'; }
        else if (Number(r) === Number(q.a)) { ok++; m.ok++; tOk += tm; nOk++; res = 'right'; }
        else { wr++; m.wr++; tWr += tm; nWr++; res = 'wrong'; if (tm > 0 && tm <= 20) fastWr++; }
        rows.push({ n: q.n, s: q.s, tm: tm, res: res });
      });
      var haveTime = tt > 0;
      var o = '<div class="space-y-3 mt-2">' + card('<div class="text-xl font-extrabold">' + (4 * ok - wr) + ' / ' + (qs.length * 4) + '</div><div class="text-xs text-slate-500">' + ok + ' right · ' + wr + ' wrong (−' + wr + ' marks lost) · ' + sk + ' skipped</div>');
      o += '<div class="space-y-1">';
      Object.keys(sub).forEach(function (k) { var m = sub[k]; o += '<div class="flex justify-between text-sm border-b border-slate-100 py-1"><span><b>' + esc(k) + '</b></span><span>' + (4 * m.ok - m.wr) + ' marks · ' + m.ok + '✓ ' + m.wr + '✗ ' + m.sk + '–' + (haveTime ? ' · ' + Math.round(m.t / 60) + ' min' : '') + '</span></div>'; });
      o += '</div>';
      if (haveTime) {
        o += '<div class="text-sm">Average time: right answers <b>' + (nOk ? Math.round(tOk / nOk) : 0) + 's</b>, wrong answers <b>' + (nWr ? Math.round(tWr / nWr) : 0) + 's</b>. Total timed: ' + Math.round(tt / 60) + ' min.</div>';
        o += '<div class="text-sm">Likely guesses (wrong in 20 seconds or less): <b>' + fastWr + '</b>' + (fastWr > 5 ? ' — slow down on questions you are unsure of, or skip them to save marks.' : '.') + '</div>';
        rows.sort(function (a, b) { return b.tm - a.tm; });
        o += '<div class="text-xs text-slate-500">Slowest 8 questions</div><div class="space-y-1">';
        rows.slice(0, 8).forEach(function (r) { o += '<div class="flex justify-between text-xs border-b border-slate-100 py-1"><span>Q' + r.n + ' · ' + esc(r.s || '') + '</span><span>' + Math.round(r.tm / 60 * 10) / 10 + ' min · <b class="' + (r.res === 'right' ? 'text-emerald-600' : r.res === 'wrong' ? 'text-rose-600' : 'text-slate-500') + '">' + r.res + '</b></span></div>'; });
        o += '</div>';
      } else o += '<p class="text-xs text-slate-500">No per-question time was recorded for this test.</p>';
      o += '</div>';
      $('rp-body').innerHTML = o;
    }
    var sel = $('rp-t'); sel.addEventListener('change', function () { draw(subs[+sel.value]); }); draw(subs[+sel.value]);
  }
  function bindSim() {
    var g = $('sim-go'); if (!g) return;
    g.addEventListener('click', function () { var t = $('sim-t').value; if (!t) return; selectTest(t, 'cbt'); });
  }

  /* ---------- Focus lock ---------- */
  var focus = { on: !!load('afmc_focus_v1', false), left: 0, away: 0, since: 0 };
  document.addEventListener('visibilitychange', function () {
    if (!focus.on) return;
    if (document.hidden) { focus.since = Date.now(); }
    else if (focus.since) {
      var sec = Math.round((Date.now() - focus.since) / 1000); focus.since = 0;
      if (sec < 3) return;
      focus.left++; focus.away += sec;
      var f = load('afmc_focus_log_v1', {}); var d = ymd(); f[d] = f[d] || { n: 0, s: 0 }; f[d].n++; f[d].s += sec; save('afmc_focus_log_v1', f);
      showFocusWarn(sec);
    }
  });
  function showFocusWarn(sec) {
    var el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;z-index:99999;background:#7f1d1d;color:#fff;padding:12px;border-radius:10px;font-size:14px;box-shadow:0 4px 18px rgba(0,0,0,.4)';
    el.textContent = 'Focus Lock: you were away for ' + sec + ' seconds (' + focus.left + ' time(s) this session). Stay on your study!';
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 5000);
  }
  function rFocus() {
    var f = load('afmc_focus_log_v1', {}); var d = ymd(); var td = f[d] || { n: 0, s: 0 };
    body.innerHTML = '<div class="space-y-3">' + card('<div class="text-sm text-slate-700">When Focus Lock is on, the app warns you whenever you leave it (switch app or tab) for more than 3 seconds, and records how often. A web app cannot block other apps, so this works as a reminder, not a hard lock.</div>') +
      '<label class="flex items-center gap-2 text-sm font-semibold"><input id="fl-on" type="checkbox"' + (focus.on ? ' checked' : '') + '> Focus Lock on</label>' +
      card('<div class="text-sm">Today: <b>' + td.n + '</b> time(s) away, <b>' + Math.round(td.s / 60 * 10) / 10 + '</b> min total</div>') + '</div>';
    $('fl-on').addEventListener('change', function () { focus.on = this.checked; save('afmc_focus_v1', focus.on); });
  }

  /* ---------- 1. Revise ---------- */
  function rRevise() {
    var due = dueItems(); var s = load(K.srs, {}); var total = Object.keys(s).length;
    var boxes = [0, 0, 0, 0, 0, 0, 0]; Object.keys(s).forEach(function (u) { boxes[Math.min(s[u].box, 6)]++; });
    var mastered = boxes[5] + boxes[6];
    body.innerHTML = '<div class="space-y-3">' +
      card('<div class="text-2xl font-extrabold text-slate-900">' + due.length + ' due today</div><div class="text-xs text-slate-500">Total in your revision deck: ' + total + ' · Strong (long gap): ' + mastered + '</div>' +
        '<div class="text-xs text-slate-500 mt-1">Questions you got wrong, skipped or bookmarked are added automatically. Correct answers return after 1, 3, 7, 15, 30 and 60 days; wrong ones return tomorrow.</div>') +
      '<button id="srs-go" type="button" class="' + btnCls + '"' + (due.length ? '' : ' disabled style="opacity:.5"') + '>Start revision (' + Math.min(due.length, 25) + ' questions)</button>' +
      (total === 0 ? '<p class="text-xs text-slate-500">Submit a test first (or bookmark a question with the star in the CBT screen) to fill this deck.</p>' : '') + '</div>';
    var go = $('srs-go'); if (go) go.addEventListener('click', function () { runSession(due.slice(0, 25), 'Revision', true); });
  }

  /* ---------- 2. Weak topics ---------- */
  function chapterStats() {
    var map = {};
    submittedTests().forEach(function (x) {
      x.t.questions.forEach(function (q) {
        var key = (q.s || 'Other') + '||' + (q.c || 'General');
        var m = map[key] = map[key] || { s: q.s || 'Other', c: q.c || 'General', total: 0, ok: 0, wrong: 0, skip: 0 };
        var r = x.st.responses ? x.st.responses[q.n] : undefined;
        m.total++;
        if (r === undefined || r === null) m.skip++; else if (Number(r) === Number(q.a)) m.ok++; else m.wrong++;
      });
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }
  function chapterPool(s, c, limit) {
    var wrong = [], other = [];
    var bad = {}; mistakeUids().forEach(function (u) { bad[u] = 1; });
    TEST_IDS.forEach(function (tid) {
      var t = TESTS[tid]; if (!t || !t.questions) return;
      t.questions.forEach(function (q) {
        if ((q.s || 'Other') !== s || (q.c || 'General') !== c || !q.o || !q.q) return;
        var uid = tid + '__Q' + q.n; var item = { uid: uid, tid: tid, q: q };
        (bad[uid] ? wrong : other).push(item);
      });
    });
    function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    return shuf(wrong).concat(shuf(other)).slice(0, limit);
  }
  function rWeak() {
    var st = chapterStats().filter(function (x) { return x.total >= 3; });
    if (!st.length) { body.innerHTML = '<p class="text-sm text-slate-600">Submit at least one test. Then your weakest chapters will show here.</p>'; return; }
    st.forEach(function (x) { x.acc = x.ok / x.total; });
    st.sort(function (a, b) { return a.acc - b.acc; });
    var subj = {}; st.forEach(function (x) { var m = subj[x.s] = subj[x.s] || { t: 0, o: 0 }; m.t += x.total; m.o += x.ok; });
    var h = '<div class="space-y-3"><div class="flex flex-wrap gap-2">';
    Object.keys(subj).forEach(function (k) { h += '<span class="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold">' + esc(k) + ': ' + Math.round(100 * subj[k].o / subj[k].t) + '%</span>'; });
    h += '</div><button id="weak-top" type="button" class="' + btnCls + '">Practise my 3 weakest chapters (20 Q)</button><div class="space-y-2">';
    st.slice(0, 25).forEach(function (x, i) {
      var pct = Math.round(100 * x.acc);
      h += '<div class="rounded-lg border border-slate-200 p-2"><div class="flex justify-between gap-2 text-sm"><div><b>' + esc(x.c) + '</b> <span class="text-xs text-slate-500">' + esc(x.s) + '</span></div><div class="font-bold ' + (pct < 40 ? 'text-rose-600' : pct < 70 ? 'text-amber-600' : 'text-emerald-600') + '">' + pct + '%</div></div>' +
        '<div class="h-2 rounded bg-slate-100 mt-1"><div class="h-2 rounded ' + (pct < 40 ? 'bg-rose-500' : pct < 70 ? 'bg-amber-500' : 'bg-emerald-500') + '" style="width:' + pct + '%"></div></div>' +
        '<div class="flex justify-between items-center mt-1 text-xs text-slate-500"><span>' + x.ok + ' right · ' + x.wrong + ' wrong · ' + x.skip + ' skipped</span><button type="button" data-w="' + i + '" class="wk px-2 py-1 rounded bg-amber-100 text-amber-900 font-bold">Practise</button></div></div>';
    });
    h += '</div></div>';
    body.innerHTML = h;
    Array.prototype.forEach.call(body.querySelectorAll('.wk'), function (b) {
      b.addEventListener('click', function () { var x = st[+b.dataset.w]; runSession(chapterPool(x.s, x.c, 15), x.c, false); });
    });
    $('weak-top').addEventListener('click', function () {
      var items = []; st.slice(0, 3).forEach(function (x) { items = items.concat(chapterPool(x.s, x.c, 7)); });
      runSession(items.slice(0, 20), 'Weak chapters', false);
    });
  }

  /* ---------- 3. Rank guide ---------- */
  var BANDS = [[680, 'Roughly top 1,000'], [650, 'Roughly 1,000 – 6,000'], [620, 'Roughly 6,000 – 15,000'], [600, 'Roughly 15,000 – 25,000'], [550, 'Roughly 25,000 – 55,000'], [500, 'Roughly 55,000 – 1,00,000'], [0, 'Above 1,00,000']];
  function bandFor(m) { for (var i = 0; i < BANDS.length; i++) if (m >= BANDS[i][0]) return BANDS[i][1]; return ''; }
  function rRank() {
    var tests = submittedTests().map(function (x) {
      var ok = 0, wr = 0, sk = 0;
      x.t.questions.forEach(function (q) { var r = x.st.responses ? x.st.responses[q.n] : undefined; if (r === undefined || r === null) sk++; else if (Number(r) === Number(q.a)) ok++; else wr++; });
      return { tid: x.tid, title: x.t.title || x.tid, ok: ok, wr: wr, sk: sk, marks: 4 * ok - wr };
    });
    var tgt = +load('afmc_target_v1', 600);
    if (!tests.length) { body.innerHTML = '<p class="text-sm text-slate-600">Submit a full test to see your estimated marks and a rough rank band.</p>'; return; }
    var last = tests.slice(-3); var avg = Math.round(last.reduce(function (a, b) { return a + b.marks; }, 0) / last.length);
    var best = Math.max.apply(null, tests.map(function (t) { return t.marks; }));
    var h = '<div class="space-y-3">' + card('<div class="text-2xl font-extrabold text-slate-900">' + avg + ' / 720</div><div class="text-xs text-slate-500">Average of your last ' + last.length + ' test(s) · best ' + best + '</div><div class="mt-1 text-sm font-semibold text-amber-800">' + esc(bandFor(avg)) + '</div>') +
      '<div class="flex items-center gap-2 text-sm"><label for="tgt">My target marks</label><input id="tgt" type="number" min="0" max="720" value="' + tgt + '" class="w-24 px-2 py-1 border border-slate-300 rounded"></div>' +
      '<div class="text-sm">' + (avg >= tgt ? 'You are above your target by ' + (avg - tgt) + ' marks. Keep it steady.' : 'You need ' + (tgt - avg) + ' more marks (roughly ' + Math.ceil((tgt - avg) / 5) + ' more correct answers) to reach your target.') + '</div>' +
      '<div class="space-y-1">';
    tests.slice(-10).reverse().forEach(function (t) { h += '<div class="flex justify-between text-xs border-b border-slate-100 py-1"><span>' + esc(t.title) + '</span><span><b>' + t.marks + '</b> (' + t.ok + '✓ ' + t.wr + '✗ ' + t.sk + '–)</span></div>'; });
    h += '</div><p class="text-[11px] text-slate-400">This is only a rough guide based on past NEET trends. Real ranks change every year with paper difficulty and the number of students. Mock tests can be easier or tougher than the real exam. Marking: +4 right, −1 wrong.</p></div>';
    body.innerHTML = h;
    $('tgt').addEventListener('change', function () { save('afmc_target_v1', +this.value || 600); rRank(); });
  }

  /* ---------- 4. Planner ---------- */
  var DEF_TASKS = ['Revise due questions (Prep → Revise)', 'Solve one 20-question daily mini-test', 'Read 10 pages of NCERT', '10 minutes of English practice'];
  function getPlan() {
    var p = load(K.plan, null);
    if (!p) { p = { date: '', tasks: DEF_TASKS.map(function (t, i) { return { id: 't' + i, text: t }; }), done: {} }; save(K.plan, p); }
    return p;
  }
  /* ---------- Allen re-attempt tracker (schedule only) ---------- */
  var ALK = 'afmc_allen_v1';
  var AL = [
    { id: 'R1', name: 'Review Test', date: '2026-12-07', info: '80 min · Physics 45 Q', chs: [['Physics', 'Circular Motion', []]] },
    { id: 'M1', name: 'Minor Test', date: '2026-12-13', info: '180 min · P45 C45 B90', chs: [
      ['Physics', 'Gravitation', ['Gravitation']], ['Physics', 'Current Electricity', ['Current Electricity']], ['Physics', 'Thermal Physics', ['Thermal Properties of Matter']],
      ['Chemistry', 'Periodic Table', ['Classification of Elements and Periodicity in Properties']],
      ['Biology', 'Endocrine System', ['Chemical Coordination and Integration']], ['Biology', 'Locomotion & Movement', ['Locomotion and Movement']],
      ['Biology', 'Plant Physiology', ['Photosynthesis in Plants', 'Respiration in Plants', 'Plant Growth and Development']], ['Biology', 'Biomolecules', ['Biomolecules']]] },
    { id: 'N1', name: 'Next test (Mon 21 Dec)', date: '2026-12-21', info: 'Dost dega, tum baad me re-attempt karoge', chs: [
      ['Biology', 'Cell Biology', ['Cell: The Unit of Life', 'Cell Cycle and Cell Division']], ['Biology', 'Human Reproduction', ['Human Reproduction']], ['Biology', 'Reproductive Health', ['Reproductive Health']],
      ['Chemistry', 'Chemical Kinetics', ['Chemical Kinetics']], ['Chemistry', 'Ek aur Chemistry chapter (naam yaad aaye to batana)', []]] }
  ];
  function tpKeysByName(names) {
    var out = [];
    names.forEach(function (nm) { TP.forEach(function (t) { if (typeof t[2] === 'string') return; Object.keys(t[2]).forEach(function (sb) { t[2][sb].forEach(function (c, i) { if (c === nm) out.push(t[0] + '|' + sb + '|' + i); }); }); }); });
    return out;
  }
  function allenHtml(TS) {
    var AS = load(ALK, { done: {}, ch: {}, sc: {} }); AS.done = AS.done || {}; AS.ch = AS.ch || {}; AS.sc = AS.sc || {};
    var today = ymd(), h = '<div class="rounded-lg border border-indigo-300 bg-indigo-50 p-3 space-y-2"><div class="font-bold text-sm">Allen re-attempts (dost ke tests)</div>';
    AL.forEach(function (t) {
      var n = t.chs.length, dn = 0;
      var rows = t.chs.map(function (c, i) {
        var lk = tpKeysByName(c[2]), ak = t.id + '|' + i, on = !!AS.ch[ak] || (lk.length > 0 && lk.every(function (k) { return TS.ch[k]; }));
        if (on) dn++;
        return '<label class="flex items-start gap-2 py-0.5 pl-3"><input type="checkbox" data-ak="' + ak + '"' + (on ? ' checked' : '') + '><span class="' + (on ? 'line-through text-slate-400' : '') + '">' + esc(c[1]) + ' <span class="text-[10px] text-slate-500">(' + c[0] + (lk.length ? ' · Test Plan se linked' : '') + ')</span></span></label>';
      }).join('');
      var isDone = AS.done[t.id], future = t.date > today, all = dn === n;
      h += '<div class="text-sm border-t border-indigo-200 pt-2"><div class="font-semibold ' + (isDone ? 'line-through text-slate-400' : 'text-indigo-900') + '">' + (isDone ? '✔ ' : '📝 ') + esc(t.name) + ' — ' + pretty(t.date) + ' <span class="text-[11px] font-normal text-slate-500">(' + dn + '/' + n + ' chapters)</span></div><div class="text-[11px] text-slate-500 pl-3">' + esc(t.info) + (future ? ' · abhi test hua nahi' : '') + '</div>' + rows;
      if (isDone) h += '<div class="pl-3 text-xs text-emerald-700 font-bold">Re-attempt done' + (AS.sc[t.id] ? ' · score ' + esc(AS.sc[t.id]) : '') + ' <button type="button" data-aundo="' + t.id + '" class="underline text-slate-500 font-normal">undo</button></div>';
      else if (all) h += '<div class="mt-1 ml-3 p-2 rounded bg-emerald-50 border border-emerald-300"><div class="text-xs font-bold text-emerald-800">✅ Saare chapters complete! Ab Allen app me ' + esc(t.name) + ' re-attempt karo' + (future ? ' (test dost ke dene ke baad)' : '') + '.</div><button type="button" data-adone="' + t.id + '" class="mt-1 ' + btnCls + '">Re-attempt kar liya ✔</button></div>';
      h += '</div>';
    });
    return h + '<div class="text-[11px] text-slate-500">Common chapter yahan tick karo to Test Plan me bhi done ho jata hai (aur usi tarah ulta).</div></div>';
  }
  function allenBind(TS, redo) {
    var AS = load(ALK, { done: {}, ch: {}, sc: {} }); AS.done = AS.done || {}; AS.ch = AS.ch || {}; AS.sc = AS.sc || {};
    Array.prototype.forEach.call(body.querySelectorAll('input[data-ak]'), function (c) {
      c.addEventListener('change', function () {
        var a = c.dataset.ak.split('|'), t = AL.filter(function (x) { return x.id === a[0]; })[0], lk = tpKeysByName(t.chs[+a[1]][2]);
        TS.cd = TS.cd || {}; AS.ch[c.dataset.ak] = c.checked;
        lk.forEach(function (k) { TS.ch[k] = c.checked; if (c.checked) TS.cd[k] = ymd(); else delete TS.cd[k]; });
        save(ALK, AS); save(TPK, TS); redo();
      });
    });
    Array.prototype.forEach.call(body.querySelectorAll('button[data-adone]'), function (b) { b.addEventListener('click', function () { var v = prompt('Score kitna aaya? (optional)', ''); AS.done[b.dataset.adone] = 1; if (v) AS.sc[b.dataset.adone] = v; save(ALK, AS); if (window.spConfetti) try { window.spConfetti(150); } catch (e) {} redo(); }); });
    Array.prototype.forEach.call(body.querySelectorAll('button[data-aundo]'), function (b) { b.addEventListener('click', function () { delete AS.done[b.dataset.aundo]; save(ALK, AS); redo(); }); });
  }

  function rPlan() {
    var p = getPlan(); var t = ymd(); var done = p.done[t] || {};
    var left = p.date ? daysBetween(t, p.date) : null;
    var finished = p.tasks.filter(function (x) { return done[x.id]; }).length;
    var A = tpAuto(), ah = '';
    if (A.items.length) {
      ah += '<div class="rounded-lg border border-amber-300 bg-amber-50 p-3 space-y-2"><div class="font-bold text-sm">Aaj ka plan (Test Plan ke hisaab se)</div>';
      A.items.forEach(function (it) {
        ah += '<div class="text-sm"><div class="' + (it.kind === 'test' ? 'font-bold text-rose-700' : it.kind === 'catch' ? 'font-semibold text-rose-700' : 'font-semibold text-slate-800') + '">' + (it.kind === 'test' ? '🧪 ' : it.kind === 'catch' ? '📌 ' : it.kind === 'study' ? '📖 ' : '⏰ ') + esc(it.text) + '</div>';
        if (it.keys) it.keys.forEach(function (k) { ah += '<label class="flex items-start gap-2 py-0.5 pl-5"><input type="checkbox" data-pk="' + k + '"' + (A.S.ch[k] ? ' checked' : '') + '><span class="' + (A.S.ch[k] ? 'line-through text-slate-400' : '') + '">' + esc(A.chapName(k)) + '</span></label>'; });
        if (it.keys && it.keys.length && it.keys.every(function (k) { return A.S.ch[k]; })) {
          var tn = +it.keys[0].split('|')[0], fid = 'FTS-' + ('0' + (9 - tn)).slice(-2), all = chapKeys(TP[tn - 1]).every(function (k) { return A.S.ch[k]; });
          ah += '<div class="mt-1 ml-5 p-2 rounded bg-emerald-50 border border-emerald-300"><div class="text-xs font-bold text-emerald-800">✅ Aaj ka task complete!' + (all ? ' Test ' + tn + ' ke saare chapters ho gaye.' : ' (Test ' + tn + ' ke kuch chapters baaki hain, phir bhi de sakte ho)') + '</div><div class="flex flex-wrap gap-2 mt-1"><button type="button" data-tgo="' + fid + '|cbt" class="' + btnCls + '">🧪 Test do (CBT) — ' + fid + '</button><button type="button" data-tgo="' + fid + '|omr" class="px-3 py-1.5 rounded bg-slate-200 font-bold text-sm">OMR</button></div></div>';
        }
        ah += '</div>';
      });
      ah += '<div class="text-[11px] text-slate-500">Tick karte hi Prep → Test Plan ka chapter progress bhi update ho jata hai.</div></div>';
    } else ah = '<div class="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">Aaj ke liye Test Plan me koi khaas kaam nahi. Neeche apne daily tasks use karo.</div>';
    var h = '<div class="space-y-3">' + ah + allenHtml(A.S) +
      '<div class="flex flex-wrap items-center gap-2 text-sm"><label for="pl-date">Exam date</label><input id="pl-date" type="date" value="' + esc(p.date) + '" class="px-2 py-1 border border-slate-300 rounded">' +
      (left !== null ? '<span class="font-bold ' + (left < 0 ? 'text-slate-500' : 'text-amber-800') + '">' + (left < 0 ? 'Exam date passed' : left + ' days left') + '</span>' : '<span class="text-xs text-slate-500">Set your exam date to see the countdown</span>') + '</div>' +
      card('<div class="text-sm font-bold">Today: ' + finished + ' / ' + p.tasks.length + ' done</div>');
    h += '<div class="space-y-1">';
    p.tasks.forEach(function (x) {
      h += '<label class="flex items-center gap-2 p-2 rounded border border-slate-200 text-sm"><input type="checkbox" data-t="' + x.id + '"' + (done[x.id] ? ' checked' : '') + '><span class="flex-1' + (done[x.id] ? ' line-through text-slate-400' : '') + '">' + esc(x.text) + '</span><button type="button" data-del="' + x.id + '" class="text-rose-600 text-xs font-bold">✕</button></label>';
    });
    h += '</div><div class="flex gap-2"><input id="pl-new" type="text" placeholder="Add a daily task" class="flex-1 px-2 py-1.5 border border-slate-300 rounded text-sm"><button id="pl-add" type="button" class="' + btnCls + '">Add</button></div>';
    h += '<div class="text-xs text-slate-500">Last 7 days</div><div class="flex gap-1 items-end h-16">';
    for (var i = 6; i >= 0; i--) {
      var d = addDays(t, -i), dn = p.done[d] || {}; var c = p.tasks.filter(function (x) { return dn[x.id]; }).length; var pc = p.tasks.length ? Math.round(100 * c / p.tasks.length) : 0;
      h += '<div class="flex-1 text-center text-[10px] text-slate-500"><div class="mx-auto w-full rounded bg-emerald-500" style="height:' + Math.max(pc * 0.5, 2) + 'px"></div>' + d.slice(8) + '</div>';
    }
    h += '</div></div>';
    body.innerHTML = h;
    Array.prototype.forEach.call(body.querySelectorAll('input[data-pk]'), function (c) { c.addEventListener('change', function () { A.S.cd = A.S.cd || {}; A.S.ch[c.dataset.pk] = c.checked; if (c.checked) A.S.cd[c.dataset.pk] = ymd(); else delete A.S.cd[c.dataset.pk]; save(TPK, A.S); rPlan(); }); });
    Array.prototype.forEach.call(body.querySelectorAll('button[data-tgo]'), function (b) { b.addEventListener('click', function () { var a = b.dataset.tgo.split('|'); if (typeof window.selectTest === 'function') window.selectTest(a[0], a[1]); }); });
    if (body.querySelector('button[data-tgo]') && window.spConfetti && !window.__tgoShown) { window.__tgoShown = 1; try { window.spConfetti(120); } catch (e) {} }
    allenBind(A.S, rPlan);
    $('pl-date').addEventListener('change', function () { p.date = this.value; save(K.plan, p); rPlan(); });
    $('pl-add').addEventListener('click', function () { var v = $('pl-new').value.trim(); if (!v) return; p.tasks.push({ id: 't' + Date.now(), text: v }); save(K.plan, p); rPlan(); });
    Array.prototype.forEach.call(body.querySelectorAll('input[data-t]'), function (c) {
      c.addEventListener('change', function () { p.done[t] = p.done[t] || {}; p.done[t][c.dataset.t] = c.checked; save(K.plan, p); rPlan(); });
    });
    Array.prototype.forEach.call(body.querySelectorAll('button[data-del]'), function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); p.tasks = p.tasks.filter(function (x) { return x.id !== b.dataset.del; }); save(K.plan, p); rPlan(); });
    });
  }

  /* ---------- Test plan (user's printed schedule) + catch-up ---------- */
  var TPK = 'afmc_tplan_v1';
  var TP = [
    [1, '2026-12-05', { Physics: ['Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics', 'Experimental Skills'], Chemistry: ['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements and Periodicity in Properties'], Botany: ['The Living World', 'Biological Classification', 'Plant Kingdom'], Zoology: ['Biotechnology: Principles and Processes', 'Biotechnology and Its Applications'] }],
    [2, '2026-12-09', { Physics: ['Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics'], Chemistry: ['Chemical Bonding and Molecular Structure', 'Thermodynamics'], Botany: ['Morphology of Flowering Plants', 'Anatomy of Flowering Plants'], Zoology: ['Human Health and Disease'] }],
    [3, '2026-12-13', { Physics: ['Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction'], Chemistry: ['Equilibrium', 'Redox Reactions', 'The p-Block Elements (Group 13 & 14)'], Botany: ['Cell: The Unit of Life', 'Cell Cycle and Cell Division'], Zoology: ['Reproductive Health', 'Evolution'] }],
    [4, '2026-12-17', { Physics: ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance'], Chemistry: ['Organic Chemistry: Some Basic Principles and Techniques', 'Hydrocarbons'], Botany: ['Photosynthesis in Plants', 'Respiration in Plants'], Zoology: ['Chemical Coordination and Integration', 'Human Reproduction'] }],
    [5, '2026-12-21', { Physics: ['Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves'], Chemistry: ['Solutions', 'Electrochemistry', 'Chemical Kinetics'], Botany: ['Plant Growth and Development', 'Sexual Reproduction in Flowering Plants'], Zoology: ['Excretory Products and Their Elimination', 'Locomotion and Movement', 'Neural Control and Coordination'] }],
    [6, '2026-12-25', { Physics: ['Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter'], Chemistry: ['The p-Block Elements (Group 15-18)', 'The d and f-Block Elements', 'Coordination Compounds'], Botany: ['Principles of Inheritance and Variation', 'Molecular Basis of Inheritance'], Zoology: ['Breathing and Exchange of Gases', 'Body Fluids and Circulation'] }],
    [7, '2026-12-29', { Physics: ['Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion'], Chemistry: ['Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids'], Botany: ['Microbes in Human Welfare', 'Organisms and Populations'], Zoology: ['Structural Organization in Animals', 'Biomolecules'] }],
    [8, '2027-01-02', { Physics: ['Units & Measurements', 'Motion in a Straight Line', 'Motion in a Plane'], Chemistry: ['Amines', 'Biomolecules', 'Principles Related to Practical Chemistry'], Botany: ['Ecosystem', 'Biodiversity and Conservation'], Zoology: ['Animal Kingdom'] }],
    [9, '2027-01-06', 'Mock Test for NEET (complete XI & XII)'],
    [10, '2027-01-10', 'Mock Test for NEET (complete XI & XII) — both codes A & B'],
    [11, '2027-01-14', 'Mock Test for NEET (complete XI & XII)'],
    [12, '2027-01-18', 'Mock Test for NEET (complete XI & XII)'],
    [13, '2027-01-22', 'Mock Test for NEET (complete XI & XII)'],
    [14, '2027-01-26', 'Mock Test for NEET (complete XI & XII) — both codes A & B'],
    [15, '2027-01-30', 'Pre-NEET (complete XI & XII)']
  ];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function pretty(s) { var p = s.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]); return DOW[d.getDay()] + ' ' + p[2] + ' ' + MON[+p[1] - 1] + (p[0] !== String(new Date().getFullYear()) ? ' ' + p[0] : ''); }
  function tpStatus(t, S, today) {
    var m = S.st[t[0]];
    if (m === 'done') return 'done';
    if (m === 'skip') return 'skip';
    if (t[1] < today) return 'missed';
    if (t[1] === today) return 'today';
    return 'up';
  }
  function chapKeys(t) { var out = []; if (typeof t[2] === 'string') return out; Object.keys(t[2]).forEach(function (s) { t[2][s].forEach(function (c, i) { out.push(t[0] + '|' + s + '|' + i); }); }); return out; }
  function rTplan() {
    var S = load(TPK, { st: {}, sc: {}, ch: {} }); S.st = S.st || {}; S.sc = S.sc || {}; S.ch = S.ch || {};
    var today = ymd(), cnt = { done: 0, missed: 0, up: 0, today: 0, skip: 0 };
    TP.forEach(function (t) { cnt[tpStatus(t, S, today)]++; });
    var next = TP.filter(function (t) { var s = tpStatus(t, S, today); return s === 'today' || s === 'up'; })[0];
    var totalCh = 0, doneCh = 0; TP.forEach(function (t) { chapKeys(t).forEach(function (k) { totalCh++; if (S.ch[k]) doneCh++; }); });
    var h = '<div class="space-y-3">';
    h += '<div class="grid grid-cols-4 gap-2 text-center">' +
      card('<div class="text-xl font-extrabold text-emerald-700">' + cnt.done + '</div><div class="text-[11px] text-slate-500">Done</div>') +
      card('<div class="text-xl font-extrabold text-rose-700">' + cnt.missed + '</div><div class="text-[11px] text-slate-500">Missed</div>') +
      card('<div class="text-xl font-extrabold text-amber-700">' + (cnt.up + cnt.today) + '</div><div class="text-[11px] text-slate-500">Upcoming</div>') +
      card('<div class="text-xl font-extrabold">' + (totalCh ? Math.round(100 * doneCh / totalCh) : 0) + '%</div><div class="text-[11px] text-slate-500">Chapters</div>') + '</div>';
    if (next) {
      var dl = daysBetween(today, next[1]);
      h += '<div class="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm"><b>' + (dl === 0 ? 'Aaj Test ' + next[0] + ' hai!' : 'Agla: Test ' + next[0] + ' — ' + pretty(next[1]) + ' (' + dl + ' din baad)') + '</b></div>';
    }
    // ---- catch-up schedule ----
    var missed = TP.filter(function (t) { return tpStatus(t, S, today) === 'missed'; });
    var missedSyl = missed.filter(function (t) { return typeof t[2] !== 'string'; });
    var missedMock = missed.filter(function (t) { return typeof t[2] === 'string'; });
    var pending = TP.filter(function (t) { var s = tpStatus(t, S, today); return s === 'up' || s === 'today'; });
    var busy = {}; pending.forEach(function (t) { busy[t[1]] = 1; busy[addDays(t[1], -1)] = 1; /* keep the day before a test for revision */ });
    var lastSyl = '2027-01-05', day = today, slots = [];
    for (var g = 0; g < 60 && day <= lastSyl; g++) { if (!busy[day] && !(day === today && new Date().getHours() >= 20)) slots.push(day); day = addDays(day, 1); }
    h += '<div class="rounded-lg border border-slate-200 p-3 space-y-2"><div class="font-bold text-sm">Catch-up plan (chhute hue tests)</div>';
    if (!missed.length) h += '<div class="text-sm text-emerald-700">Koi test miss nahi — badhiya!</div>';
    else {
      h += '<div class="text-xs text-slate-500">Har catch-up din ek missed test ki chapters padho aur uska test do. Test se pehle wala din revision ke liye khali rakha gaya hai.</div><div class="space-y-1">';
      missedSyl.forEach(function (t, i) {
        var d = slots[i];
        h += '<div class="flex flex-wrap items-center gap-2 text-sm p-2 rounded border border-rose-200 bg-rose-50"><b>' + (d ? pretty(d) : 'Jagah nahi — weekend/extra din chuno') + '</b><span>→ Test ' + t[0] + ' (original ' + pretty(t[1]) + ')</span></div>';
      });
      if (missedMock.length) h += '<div class="text-xs text-slate-600 p-2 rounded border border-slate-200">Missed mocks: ' + missedMock.map(function (t) { return 'Test ' + t[0]; }).join(', ') + ' — inhe Prep → Report → full-exam simulator se do.</div>';
      h += '</div>';
    }
    h += '</div>';
    // ---- test list ----
    h += '<div class="space-y-2">';
    var BADGE = { done: ['bg-emerald-100 text-emerald-800', 'Done'], missed: ['bg-rose-100 text-rose-800', 'Missed'], today: ['bg-amber-200 text-amber-900', 'Today'], up: ['bg-slate-100 text-slate-700', 'Upcoming'], skip: ['bg-slate-200 text-slate-600', 'Skipped'] };
    TP.forEach(function (t) {
      var s = tpStatus(t, S, today), b = BADGE[s], keys = chapKeys(t), dn = keys.filter(function (k) { return S.ch[k]; }).length;
      h += '<details class="rounded-lg border border-slate-200 bg-white"><summary class="cursor-pointer p-2.5 flex flex-wrap items-center gap-2 text-sm"><b>Test ' + t[0] + '</b><span class="text-slate-600">' + pretty(t[1]) + '</span><span class="px-2 py-0.5 rounded text-[11px] font-bold ' + b[0] + '">' + b[1] + (S.sc[t[0]] != null && s === 'done' ? ' · ' + esc(S.sc[t[0]]) : '') + '</span>' + (keys.length ? '<span class="text-[11px] text-slate-500">' + dn + '/' + keys.length + ' ch</span>' : '') + '</summary><div class="p-2.5 pt-0 space-y-2">';
      if (typeof t[2] === 'string') h += '<div class="text-sm text-slate-700">' + esc(t[2]) + '</div>';
      else Object.keys(t[2]).forEach(function (sub) {
        h += '<div><div class="text-xs font-bold text-slate-600">' + sub + '</div>';
        t[2][sub].forEach(function (c, i) { var k = t[0] + '|' + sub + '|' + i; h += '<label class="flex items-start gap-2 text-sm py-0.5"><input type="checkbox" data-ck="' + k + '"' + (S.ch[k] ? ' checked' : '') + '><span class="' + (S.ch[k] ? 'line-through text-slate-400' : '') + '">' + esc(c) + '</span></label>'; });
        h += '</div>';
      });
      h += '<div class="flex flex-wrap gap-2 pt-1">' + (s === 'done' ? '<button type="button" data-tp="undo" data-n="' + t[0] + '" class="px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold">Undo</button>' :
        '<button type="button" data-tp="done" data-n="' + t[0] + '" class="' + btnCls + '">Mark done</button><button type="button" data-tp="skip" data-n="' + t[0] + '" class="px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold">Skip</button>' + (s === 'skip' ? '<button type="button" data-tp="undo" data-n="' + t[0] + '" class="px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold">Undo skip</button>' : '')) + '</div></div></details>';
    });
    h += '</div></div>';
    var open = {}; Array.prototype.forEach.call(body.querySelectorAll('details'), function (d, i) { if (d.open) open[i] = 1; });
    body.innerHTML = h;
    Array.prototype.forEach.call(body.querySelectorAll('details'), function (d, i) { if (open[i]) d.open = true; });
    Array.prototype.forEach.call(body.querySelectorAll('input[data-ck]'), function (c) {
      c.addEventListener('change', function () { S.cd = S.cd || {}; S.ch[c.dataset.ck] = c.checked; if (c.checked) S.cd[c.dataset.ck] = ymd(); else delete S.cd[c.dataset.ck]; save(TPK, S); rTplan(); });
    });
    Array.prototype.forEach.call(body.querySelectorAll('button[data-tp]'), function (b) {
      b.addEventListener('click', function () {
        var n = +b.dataset.n, a = b.dataset.tp;
        if (a === 'done') { var sc = window.prompt('Test ' + n + ' ka score (optional, jaise 520/720):', ''); S.st[n] = 'done'; if (sc) S.sc[n] = sc; }
        else if (a === 'skip') S.st[n] = 'skip';
        else { delete S.st[n]; delete S.sc[n]; }
        save(TPK, S); rTplan();
      });
    });
  }

  /* ---------- auto daily plan derived from the Test Plan ---------- */
  function tpAuto() {
    var S = load(TPK, { st: {}, sc: {}, ch: {} }); S.st = S.st || {}; S.sc = S.sc || {}; S.ch = S.ch || {};
    var today = ymd(), tom = addDays(today, 1), items = [];
    function chapName(k) { var p = k.split('|'), t = TP[+p[0] - 1]; return t[2][p[1]][+p[2]] + ' (' + p[1] + ')'; }
    function uncheckedOf(t) { return chapKeys(t).filter(function (k) { return !S.ch[k]; }); }
    function roundRobin(keys) { // spread across subjects
      var by = {}; keys.forEach(function (k) { var sub = k.split('|')[1]; (by[sub] = by[sub] || []).push(k); });
      var subs = Object.keys(by), out = [], more = true;
      while (more) { more = false; subs.forEach(function (sb) { if (by[sb].length) { out.push(by[sb].shift()); more = true; } }); }
      return out;
    }
    TP.forEach(function (t) {
      var st = tpStatus(t, S, today);
      if (st === 'today') items.push({ kind: 'test', text: 'Aaj Test ' + t[0] + ' hai' + (typeof t[2] === 'string' ? ' — ' + t[2] : '') + '. Time par baith jao, OMR practice ke saath.', n: t[0] });
      if (t[1] === tom && (st === 'up')) items.push({ kind: 'info', text: 'Kal Test ' + t[0] + (typeof t[2] === 'string' ? ' (full mock)' : '') + ' hai — aaj sirf revision aur jaldi sona.' });
    });
    // catch-up of missed syllabus tests
    var pending = TP.filter(function (t) { var x = tpStatus(t, S, today); return x === 'up' || x === 'today'; });
    var busy = {}; pending.forEach(function (t) { busy[t[1]] = 1; busy[addDays(t[1], -1)] = 1; });
    var missedSyl = TP.filter(function (t) { return typeof t[2] !== 'string' && tpStatus(t, S, today) === 'missed'; });
    var slots = [], d = today;
    for (var g = 0; g < 60 && d <= '2027-01-05'; g++) { if (!busy[d]) slots.push(d); d = addDays(d, 1); }
    var ci = slots.indexOf(today);
    if (ci >= 0 && missedSyl[ci]) {
      var mt = missedSyl[ci];
      items.push({ kind: 'catch', text: 'Catch-up: Test ' + mt[0] + ' (' + pretty(mt[1]) + ' wala) — ye chapters padho, phir test do', keys: chapKeys(mt), n: mt[0] });
    }
    // daily study target for the next upcoming syllabus test
    var nxt = pending.filter(function (t) { return typeof t[2] !== 'string' && t[1] > today; })[0];
    if (nxt) {
      S.cd = S.cd || {};
      var pool = chapKeys(nxt).filter(function (k) { return !S.ch[k] || S.cd[k] === today; }), rr = roundRobin(pool);
      var left = Math.max(1, daysBetween(today, nxt[1]) - 1), per = Math.ceil(rr.length / left), unAll = uncheckedOf(nxt).length;
      if (rr.length) items.push({ kind: 'study', text: 'Test ' + nxt[0] + ' (' + pretty(nxt[1]) + ') ki taiyari — aaj ' + Math.min(per, rr.length) + ' chapter (' + unAll + ' baaki, ' + left + ' din)', keys: rr.slice(0, per) });
      else items.push({ kind: 'info', text: 'Test ' + nxt[0] + ' ke saare chapters ho gaye — ab PYQ/mini-test karo.' });
    }
    return { S: S, items: items, chapName: chapName };
  }

  /* ---------- 5. Study stats ---------- */
  var SUBJ = ['Physics', 'Chemistry', 'Biology'];
  function stLoad() { var S = load(K.study, { log: [], run: null }); S.log = S.log || []; S.tg = S.tg || { Physics: 180, Chemistry: 180, Biology: 240 }; S.ex = S.ex || {};
    if (S.run && S.run.acc === undefined) { S.run = { sub: S.run.sub, acc: Math.max(0, (S.run.seen || S.run.t) - S.run.t), t0: Date.now(), seen: Date.now(), d: ymd(new Date(S.run.t)) }; }
    return S; }
  function stEl(S) { return S.run ? S.run.acc + (S.run.t0 ? Date.now() - S.run.t0 : 0) : 0; } // elapsed ms of current run
  function stMins(S, d, sub) { var m = S.log.filter(function (l) { return l.d === d && (!sub || l.s === sub); }).reduce(function (a, b) { return a + b.m; }, 0); if (S.run && d === ymd() && (!sub || S.run.sub === sub)) m += Math.floor(stEl(S) / 60000); return m; }
  function stTarget(S, sub) { return (S.tg[sub] || 0) + ((S.ex[ymd()] || {})[sub] || 0); }
  function fmtHMS(ms) { ms = Math.max(0, Math.floor(ms / 1000)); var h = Math.floor(ms / 3600), m = Math.floor(ms % 3600 / 60), s = ms % 60; return (h ? h + ':' : '') + ('0' + m).slice(-2) + ':' + ('0' + s).slice(-2); }
  function stStop(S) { if (!S.run) return; var m = Math.max(1, Math.round(stEl(S) / 60000)); S.log.push({ d: S.run.d || ymd(), s: S.run.sub, m: m }); S.run = null; save(K.study, S); stHB(false); stFsHide(); }
  function stStart(S, sub) { if (S.run) stStop(S); S.run = { sub: sub, acc: 0, t0: Date.now(), seen: Date.now(), d: ymd() }; S.auto = 0; save(K.study, S); stHB(true); stFsShow(); }

  /* full-screen timer */
  var fsWake = null;
  function stFsHide() { clearInterval(window.__stFs); var e = document.getElementById('st-fs'); if (e) e.remove(); try { if (fsWake) { fsWake.release(); fsWake = null; } } catch (x) {} }
  function stFsShow() {
    var S = stLoad(); if (!S.run) return; stFsHide();
    var e = document.createElement('div'); e.id = 'st-fs';
    e.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#0b1220;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;text-align:center;font-family:inherit';
    e.innerHTML = '<div id="fs-sub" style="font-size:20px;font-weight:800;letter-spacing:.1em;opacity:.8"></div><div id="fs-big" style="font-size:min(22vw,120px);font-weight:900;font-variant-numeric:tabular-nums;line-height:1"></div><div id="fs-lbl" style="font-size:14px;opacity:.7"></div><div style="width:min(80vw,420px);height:10px;border-radius:6px;background:#1e293b;overflow:hidden"><div id="fs-bar" style="height:10px;width:0;background:#22c55e"></div></div><div id="fs-tot" style="font-size:13px;opacity:.7"></div><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:10px"><button id="fs-pause" style="padding:12px 22px;border-radius:12px;background:#f59e0b;color:#000;font-weight:800"></button><button id="fs-add" style="padding:12px 18px;border-radius:12px;background:#334155;color:#fff;font-weight:700">+15 min target</button><button id="fs-min" style="padding:12px 18px;border-radius:12px;background:#334155;color:#fff;font-weight:700">Chhota karo</button><button id="fs-stop" style="padding:12px 22px;border-radius:12px;background:#dc2626;color:#fff;font-weight:800">Stop &amp; save</button></div><div style="font-size:11px;opacity:.5;max-width:340px">Recents me rakho to chalta rahega. App swipe karke band karoge to pause ho jayega, dobara kholne par wahin se resume hoga.</div>';
    document.body.appendChild(e);
    try { if ('wakeLock' in navigator) navigator.wakeLock.request('screen').then(function (w) { fsWake = w; }).catch(function () {}); } catch (x) {}
    var warned = false;
    function tick() {
      var S2 = stLoad(); if (!S2.run) { stFsHide(); return; }
      var sub = S2.run.sub, tgt = stTarget(S2, sub), doneM = stMins(S2, ymd(), sub), el = stEl(S2);
      var remMs = tgt ? tgt * 60000 - (doneM * 60000 + (el % 60000)) : 0;
      document.getElementById('fs-sub').textContent = (S2.run.t0 ? '' : '⏸ PAUSED · ') + sub.toUpperCase();
      document.getElementById('fs-big').textContent = tgt ? (remMs >= 0 ? fmtHMS(remMs) : '+' + fmtHMS(-remMs)) : fmtHMS(el);
      document.getElementById('fs-lbl').textContent = tgt ? (remMs >= 0 ? 'aaj ka ' + sub + ' target me baaki' : '🎉 ' + sub + ' target complete — overtime') : 'is session ka time';
      document.getElementById('fs-bar').style.width = (tgt ? Math.min(100, 100 * (tgt * 60000 - remMs) / (tgt * 60000)) : 0) + '%';
      document.getElementById('fs-tot').textContent = 'Is session: ' + fmtHMS(el) + ' · Aaj total: ' + Math.floor(stMins(S2, ymd()) / 60) + 'h ' + (stMins(S2, ymd()) % 60) + 'm / 10h';
      document.getElementById('fs-pause').textContent = S2.run.t0 ? '⏸ Pause' : '▶ Resume';
      if (tgt && remMs < 0 && !warned) { warned = true; if (window.spConfetti) try { window.spConfetti(150); } catch (x) {} try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (x) {} }
    }
    tick(); window.__stFs = setInterval(tick, 500);
    document.getElementById('fs-pause').onclick = function () { var S2 = stLoad(); if (!S2.run) return; if (S2.run.t0) { S2.run.acc = stEl(S2); S2.run.t0 = 0; stHB(false); } else { S2.run.t0 = Date.now(); S2.run.seen = Date.now(); stHB(true); } save(K.study, S2); tick(); };
    document.getElementById('fs-add').onclick = function () { var S2 = stLoad(); S2.ex[ymd()] = S2.ex[ymd()] || {}; S2.ex[ymd()][S2.run.sub] = (S2.ex[ymd()][S2.run.sub] || 0) + 15; warned = false; save(K.study, S2); tick(); };
    document.getElementById('fs-min').onclick = function () { var el = document.getElementById('st-fs'); if (el) el.style.display = 'none'; };
    document.getElementById('fs-stop').onclick = function () { var S2 = stLoad(); stStop(S2); if (body && body.offsetParent !== null) rStats(); };
  }

  function rStats() {
    var S = stLoad(); var t = ymd();
    var act = load(K.act, {});
    function minsOn(d) { return stMins(S, d); }
    var streak = 0; for (var i = 0; i < 365; i++) { var d = addDays(t, -i); if (minsOn(d) > 0 || (act[d] && act[d].q > 0)) streak++; else if (i > 0) break; else continue; }
    var week = 0; for (var j = 0; j < 7; j++) week += minsOn(addDays(t, -j));
    var TGT = SUBJ.reduce(function (a, sb) { return a + stTarget(S, sb); }, 0), tm = SUBJ.reduce(function (a, sb) { return a + Math.min(stMins(S, t, sb), stTarget(S, sb)); }, 0);
    var h = '<div class="space-y-3">' + (S.auto ? '<div class="rounded-lg bg-amber-100 border border-amber-300 p-2 text-xs font-semibold text-amber-900">⏸ App band hua tha, timer wahin pause hua (' + S.auto + ' min). Wahin se resume ho gaya.</div>' : '') +
      '<div class="rounded-lg border border-slate-200 p-3"><div class="flex justify-between text-sm font-bold"><span>Aaj ka target: ' + Math.floor(TGT / 60) + 'h ' + (TGT % 60 ? TGT % 60 + 'm' : '') + '</span><span>' + Math.round(100 * tm / Math.max(1, TGT)) + '%</span></div><div class="h-3 rounded bg-slate-200 mt-1 overflow-hidden"><div class="h-3 bg-emerald-500" style="width:' + Math.min(100, 100 * tm / Math.max(1, TGT)) + '%"></div></div><div class="text-[11px] text-slate-500 mt-1">7 din ka average: ' + (week / 7 / 60).toFixed(1) + 'h/din (goal 10h) · streak ' + streak + ' din 🔥</div></div>';
    h += '<div class="grid sm:grid-cols-3 gap-2">';
    SUBJ.forEach(function (sb) {
      var tg = stTarget(S, sb), dn = stMins(S, t, sb), ok = dn >= tg, run = S.run && S.run.sub === sb;
      h += '<div class="rounded-lg border ' + (ok ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200') + ' p-3 space-y-2"><div class="flex justify-between font-bold text-sm"><span>' + sb + (ok ? ' ✅' : '') + '</span><span>' + Math.floor(dn / 60) + 'h ' + (dn % 60) + 'm / ' + Math.floor(tg / 60) + 'h ' + (tg % 60 ? tg % 60 + 'm' : '') + '</span></div><div class="h-2 rounded bg-slate-200 overflow-hidden"><div class="h-2 bg-amber-500" style="width:' + Math.min(100, 100 * dn / Math.max(1, tg)) + '%"></div></div>' +
        '<div class="flex flex-wrap gap-1.5"><button type="button" data-st="' + sb + '" class="' + btnCls + '">' + (run ? '⏱ Timer kholo' : '▶ Start') + '</button><button type="button" data-ex="' + sb + '" class="px-2 py-1.5 rounded bg-slate-200 text-xs font-bold">+15m target</button><button type="button" data-man="' + sb + '" class="px-2 py-1.5 rounded bg-slate-200 text-xs font-bold">+ time jodo</button><button type="button" data-tg="' + sb + '" class="px-2 py-1.5 rounded bg-slate-100 text-xs">edit</button></div></div>';
    });
    h += '</div><div class="flex flex-wrap items-center gap-2 text-sm"><button type="button" data-st="English" class="px-3 py-1.5 rounded bg-slate-200 font-bold">▶ English/Other timer</button><span class="text-xs text-slate-500">(bina target ke)</span></div>';
    h += '<div class="text-xs text-slate-500">Last 7 days (hours)</div><div class="flex gap-1 items-end h-24">';
    var mx = 1, arr = []; for (var k = 6; k >= 0; k--) { var dd = addDays(t, -k), m = minsOn(dd); arr.push([dd, m]); if (m > mx) mx = m; }
    arr.forEach(function (a) { h += '<div class="flex-1 text-center text-[10px] text-slate-500"><div class="text-[10px]">' + (a[1] ? (a[1] / 60).toFixed(1) : '') + '</div><div class="mx-auto w-full rounded bg-amber-500" style="height:' + Math.max(a[1] / mx * 64, 2) + 'px"></div>' + a[0].slice(8) + '</div>'; });
    h += '</div>';
    var sub = {}; S.log.forEach(function (l) { sub[l.s] = (sub[l.s] || 0) + l.m; });
    var keys = Object.keys(sub);
    if (keys.length) { h += '<div class="text-xs text-slate-500">All-time by subject</div><div class="flex flex-wrap gap-2">'; keys.forEach(function (k) { h += '<span class="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold">' + esc(k) + ': ' + (sub[k] / 60).toFixed(1) + 'h</span>'; }); h += '</div>'; }
    var aq = 0, ac = 0; Object.keys(act).forEach(function (d) { aq += act[d].q; ac += act[d].c; });
    h += '<div class="text-xs text-slate-500">Practice in Prep: ' + aq + ' questions, ' + (aq ? Math.round(100 * ac / aq) : 0) + '% correct. Today: ' + ((act[t] && act[t].q) || 0) + ' questions.</div></div>';
    body.innerHTML = h;
    function each(sel, fn) { Array.prototype.forEach.call(body.querySelectorAll(sel), fn); }
    each('button[data-st]', function (b) { b.addEventListener('click', function () { var S2 = stLoad(); if (S2.run && S2.run.sub === b.dataset.st) stFsShow(); else stStart(S2, b.dataset.st); }); });
    each('button[data-ex]', function (b) { b.addEventListener('click', function () { var S2 = stLoad(); S2.ex[t] = S2.ex[t] || {}; S2.ex[t][b.dataset.ex] = (S2.ex[t][b.dataset.ex] || 0) + 15; save(K.study, S2); rStats(); }); });
    each('button[data-man]', function (b) { b.addEventListener('click', function () { var v = +prompt('Kitne minute jodne hain? (' + b.dataset.man + ')', '30'); if (!v) return; var S2 = stLoad(); S2.log.push({ d: t, s: b.dataset.man, m: v }); save(K.study, S2); rStats(); }); });
    each('button[data-tg]', function (b) { b.addEventListener('click', function () { var v = +prompt(b.dataset.tg + ' ka roz ka target (minute me)', S.tg[b.dataset.tg]); if (!v) return; var S2 = stLoad(); S2.tg[b.dataset.tg] = v; save(K.study, S2); rStats(); }); });
  }

  /* ---------- 6. Formulas ---------- */
  var F = [
    ['Physics', 'Kinematics', 'v = u + at; s = ut + ½at²; v² = u² + 2as'],
    ['Physics', 'Projectile', 'Range R = u² sin2θ / g; max height H = u² sin²θ / 2g; time T = 2u sinθ / g'],
    ['Physics', 'Newton', 'F = ma; impulse J = FΔt = Δp; p = mv'],
    ['Physics', 'Friction', 'f(max) = μN; on incline, μ = tanθ at the point of sliding'],
    ['Physics', 'Circular motion', 'a = v²/r = ω²r; F = mv²/r; banking angle tanθ = v²/(rg)'],
    ['Physics', 'Work-energy', 'W = F·d cosθ; KE = ½mv²; PE = mgh; P = W/t = F·v'],
    ['Physics', 'Collisions', 'Elastic: KE and momentum conserved. e = (v₂ − v₁)/(u₁ − u₂)'],
    ['Physics', 'Rotation', 'τ = Iα; L = Iω; KE = ½Iω²; I(ring) = MR²; I(disc) = ½MR²; I(solid sphere) = (2/5)MR²'],
    ['Physics', 'Gravitation', 'F = Gm₁m₂/r²; g = GM/R²; v(escape) = √(2gR); v(orbital) = √(gR)'],
    ['Physics', 'Kepler', 'T² ∝ r³ for planets around the same star'],
    ['Physics', 'Elasticity', 'Y = (F/A)/(ΔL/L); energy stored per volume = ½ × stress × strain'],
    ['Physics', 'Fluids', 'P = P₀ + ρgh; continuity: A₁v₁ = A₂v₂; Bernoulli: P + ½ρv² + ρgh = constant'],
    ['Physics', 'Viscosity', 'Stokes force F = 6πηrv; terminal velocity v = 2r²(ρ − σ)g / 9η'],
    ['Physics', 'Surface tension', 'Excess pressure in drop = 2T/R; in bubble = 4T/R; capillary rise h = 2T cosθ / (rρg)'],
    ['Physics', 'Heat', 'Q = mcΔT; Q = mL; thermal expansion ΔL = LαΔT'],
    ['Physics', 'Thermodynamics', 'ΔU = Q − W; W = PΔV; efficiency η = 1 − T₂/T₁ (Carnot)'],
    ['Physics', 'Gas laws', 'PV = nRT; P V^γ = constant (adiabatic); γ = Cp/Cv; Cp − Cv = R'],
    ['Physics', 'KTG', 'v(rms) = √(3RT/M); KE per molecule = (3/2)kT; U = (f/2)nRT'],
    ['Physics', 'SHM', 'ω = √(k/m); T = 2π√(m/k); pendulum T = 2π√(l/g); v = ω√(A² − x²)'],
    ['Physics', 'Waves', 'v = fλ; v(string) = √(T/μ); beat frequency = |f₁ − f₂|'],
    ['Physics', 'Sound', 'Closed pipe: f = (2n−1)v/4L; open pipe: f = nv/2L; Doppler f′ = f(v ± vo)/(v ∓ vs)'],
    ['Physics', 'Electrostatics', 'F = kq₁q₂/r²; E = kq/r²; V = kq/r; U = kq₁q₂/r'],
    ['Physics', 'Gauss', 'Φ = q(enclosed)/ε₀; field of infinite sheet = σ/2ε₀'],
    ['Physics', 'Capacitor', 'C = Q/V; C = ε₀A/d; U = ½CV²; series 1/C = Σ1/Cᵢ; parallel C = ΣCᵢ'],
    ['Physics', 'Current electricity', 'V = IR; R = ρL/A; P = VI = I²R; series R = ΣR; parallel 1/R = Σ1/R'],
    ['Physics', 'Kirchhoff', 'Sum of currents at a junction = 0; sum of voltage in a loop = 0'],
    ['Physics', 'Magnetism', 'F = qvB sinθ; r = mv/qB; force on wire F = BIL sinθ; B(long wire) = μ₀I/2πr'],
    ['Physics', 'Solenoid', 'B = μ₀nI; loop centre B = μ₀I/2R'],
    ['Physics', 'EMI', 'emf = −dΦ/dt; motional emf = Blv; self inductance emf = −L dI/dt'],
    ['Physics', 'AC', 'X(L) = ωL; X(C) = 1/ωC; Z = √(R² + (XL − XC)²); resonance f = 1/(2π√LC)'],
    ['Physics', 'Ray optics', 'Mirror: 1/v + 1/u = 1/f; lens: 1/v − 1/u = 1/f; lens maker 1/f = (n−1)(1/R₁ − 1/R₂)'],
    ['Physics', 'Refraction', 'n = c/v; Snell: n₁sinθ₁ = n₂sinθ₂; critical angle sinC = 1/n'],
    ['Physics', 'Prism', 'n = sin((A + δm)/2) / sin(A/2)'],
    ['Physics', 'Wave optics', 'Fringe width β = λD/d; single slit minima a sinθ = nλ'],
    ['Physics', 'Photoelectric', 'E = hν; KEmax = hν − φ; λ = h/p (de Broglie); stopping potential eV₀ = KEmax'],
    ['Physics', 'Atom', 'Bohr radius rₙ = 0.529n²/Z Å; Eₙ = −13.6Z²/n² eV; 1/λ = R(1/n₁² − 1/n₂²)'],
    ['Physics', 'Nucleus', 'N = N₀e^(−λt); T½ = 0.693/λ; E = Δm c²'],
    ['Physics', 'Semiconductor', 'Full-wave rectifier frequency = 2 × input; gain β = Ic/Ib'],
    ['Physics', 'Units', 'Dimension of force = MLT⁻²; energy = ML²T⁻²; pressure = ML⁻¹T⁻²'],
    ['Chemistry', 'Mole concept', 'n = m/M; n = V/22.4 L at STP; N = n × 6.022×10²³'],
    ['Chemistry', 'Concentration', 'Molarity = n/V(L); molality = n/kg solvent; mole fraction x = nᵢ/Σn'],
    ['Chemistry', 'Gas laws', 'PV = nRT; Graham: r₁/r₂ = √(M₂/M₁); R = 0.0821 L atm/mol K = 8.314 J/mol K'],
    ['Chemistry', 'Thermodynamics', 'ΔG = ΔH − TΔS; spontaneous if ΔG < 0; ΔG° = −RT ln K'],
    ['Chemistry', 'Equilibrium', 'Kp = Kc(RT)^Δn; Q < K means the forward reaction proceeds'],
    ['Chemistry', 'Ionic equilibrium', 'pH = −log[H⁺]; pH + pOH = 14; Ka × Kb = Kw = 10⁻¹⁴'],
    ['Chemistry', 'Buffer', 'Henderson: pH = pKa + log([salt]/[acid])'],
    ['Chemistry', 'Solubility', 'Ksp (AB) = s²; Ksp (AB₂) = 4s³'],
    ['Chemistry', 'Kinetics', 'Rate = k[A]ⁿ; first order t½ = 0.693/k; k = (2.303/t) log(a/(a − x))'],
    ['Chemistry', 'Arrhenius', 'k = A e^(−Ea/RT); log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂)'],
    ['Chemistry', 'Electrochemistry', 'E°cell = E°cathode − E°anode; Nernst: E = E° − (0.059/n) log Q; ΔG = −nFE'],
    ['Chemistry', 'Faraday', 'm = ZIt = (M/nF) × It; F = 96500 C'],
    ['Chemistry', 'Colligative', 'ΔTb = Kb·m; ΔTf = Kf·m; π = CRT; van\'t Hoff factor i = observed/normal'],
    ['Chemistry', 'Raoult', 'P = x₁P₁° + x₂P₂°; relative lowering = x(solute)'],
    ['Chemistry', 'Atomic structure', 'rₙ ∝ n²/Z; Eₙ = −13.6 Z²/n² eV; number of radial nodes = n − l − 1; λ = h/mv'],
    ['Chemistry', 'Quantum numbers', 'l = 0 to n−1; m = −l to +l; s = ±½; orbitals in a shell = n²'],
    ['Chemistry', 'Bonding', 'Bond order = (Nb − Na)/2; dipole μ = q × d; hybridisation: sp 180°, sp² 120°, sp³ 109.5°'],
    ['Chemistry', 'Periodic trends', 'Atomic size decreases across a period, increases down a group; ionisation energy trend is the opposite'],
    ['Chemistry', 'Crystal', 'Z = 1 (sc), 2 (bcc), 4 (fcc); density = ZM/(a³N_A)'],
    ['Chemistry', 'Coordination', 'EAN = Z − oxidation state + 2 × coordination number; CFSE: Δo for octahedral'],
    ['Chemistry', 'Organic: SN', 'SN1 favoured by 3° and polar protic solvent; SN2 favoured by 1° and polar aprotic solvent'],
    ['Chemistry', 'Organic: acidity', 'Carboxylic acid > phenol > water > alcohol; EWG increases acidity'],
    ['Chemistry', 'Name reactions', 'Wurtz: 2RX + 2Na → R–R; Fittig: aryl halide + Na; Cannizzaro: no α-H aldehyde + conc. NaOH; Aldol: α-H carbonyl + dil. NaOH'],
    ['Chemistry', 'Tests', 'Tollens and Fehling: aldehyde positive; iodoform: CH₃CO– or CH₃CH(OH)–; Lucas: 3° > 2° > 1° alcohol'],
    ['Biology', 'Cell', 'Mitochondria: ATP; ER: protein/lipid; Golgi: packaging; lysosome: digestion; ribosome 70S (prokaryote), 80S (eukaryote)'],
    ['Biology', 'Cell cycle', 'G1 → S (DNA replication) → G2 → M; meiosis I reduces chromosome number to half'],
    ['Biology', 'Photosynthesis', 'Light reaction in thylakoid (ATP, NADPH); Calvin cycle in stroma; C4 plants: Kranz anatomy, PEP carboxylase'],
    ['Biology', 'Respiration', 'Glycolysis (cytoplasm): 2 ATP net; Krebs in matrix; ETC on inner mitochondrial membrane: about 30–32 ATP per glucose'],
    ['Biology', 'Genetics', 'Monohybrid ratio 3:1 (phenotype), 1:2:1 (genotype); dihybrid 9:3:3:1; test cross 1:1'],
    ['Biology', 'Central dogma', 'DNA → RNA → protein; codon is 3 bases; AUG start; UAA, UAG, UGA stop'],
    ['Biology', 'DNA', 'Chargaff: A = T, G = C; Hershey–Chase proved DNA is the genetic material; semiconservative replication (Meselson–Stahl)'],
    ['Biology', 'Human heart', 'SA node is the pacemaker; cardiac output = stroke volume × heart rate; normal BP 120/80 mmHg'],
    ['Biology', 'Blood', 'ABO: A, B antigens; O universal donor, AB universal recipient; Rh incompatibility in the second pregnancy'],
    ['Biology', 'Kidney', 'GFR about 125 mL/min; ADH increases water reabsorption; loop of Henle makes the medullary gradient'],
    ['Biology', 'Neural', 'Resting potential about −70 mV; Na⁺/K⁺ pump moves 3 Na⁺ out, 2 K⁺ in'],
    ['Biology', 'Hormones', 'Insulin lowers sugar, glucagon raises it; thyroxine raises metabolism; ADH from posterior pituitary'],
    ['Biology', 'Reproduction', 'Fertilisation in the fallopian tube; implantation about day 7; hCG maintains pregnancy; menstrual cycle about 28 days'],
    ['Biology', 'Plant hormones', 'Auxin: apical dominance; gibberellin: stem elongation; cytokinin: cell division; ABA: stress; ethylene: ripening'],
    ['Biology', 'Ecology', '10% law of energy transfer; Pyramid of number can be inverted for a tree; primary productivity: GPP − R = NPP'],
    ['Biology', 'Biotech', 'EcoRI cuts at GAATTC; PCR: denaturation, annealing, extension; Taq polymerase is heat stable'],
    ['Biology', 'Evolution', 'Hardy–Weinberg: p² + 2pq + q² = 1; homologous organs show divergent evolution; analogous show convergent'],
    ['Biology', 'Classification', 'Whittaker five kingdoms: Monera, Protista, Fungi, Plantae, Animalia'],
    ['Biology', 'Diseases', 'Malaria: Plasmodium (Anopheles); Dengue: Aedes; Typhoid: Salmonella; AIDS: HIV attacks helper T cells']
  ];
  function rFormula() {
    body.innerHTML = '<div class="space-y-3"><div class="flex gap-2"><input id="fm-q" type="text" placeholder="Search (e.g. pH, SHM, kidney)" class="flex-1 px-2 py-1.5 border border-slate-300 rounded text-sm"><select id="fm-s" class="px-2 py-1.5 border border-slate-300 rounded text-sm"><option value="">All</option><option>Physics</option><option>Chemistry</option><option>Biology</option></select></div><div id="fm-list" class="space-y-2"></div><p class="text-[11px] text-slate-400">Quick revision aid written for this app. Always confirm details from NCERT.</p></div>';
    function draw() {
      var q = $('fm-q').value.toLowerCase().trim(), s = $('fm-s').value; var h = '';
      F.forEach(function (f) {
        if (s && f[0] !== s) return;
        if (q && (f[1] + ' ' + f[2] + ' ' + f[0]).toLowerCase().indexOf(q) < 0) return;
        h += '<div class="rounded-lg border border-slate-200 p-2"><div class="text-xs"><b class="text-amber-800">' + esc(f[0]) + '</b> · ' + esc(f[1]) + '</div><div class="text-sm text-slate-900 mt-1">' + esc(f[2]) + '</div></div>';
      });
      $('fm-list').innerHTML = h || '<p class="text-sm text-slate-500">Nothing found.</p>';
    }
    $('fm-q').addEventListener('input', draw); $('fm-s').addEventListener('change', draw); draw();
  }

  /* ---------- 7. Speaking history ---------- */
  window.__spLog = function (p) { var a = load(K.speak, []); a.push({ t: Date.now(), p: p }); if (a.length > 300) a = a.slice(-300); save(K.speak, a); };
  function rSpeak() {
    var a = load(K.speak, []);
    if (!a.length) { body.innerHTML = '<p class="text-sm text-slate-600">No speaking checks yet. Open English → any sentence → "Check speaking". Your match % will be saved here.</p>'; return; }
    var last = a.slice(-20); var avg = Math.round(a.reduce(function (x, y) { return x + y.p; }, 0) / a.length);
    var t = ymd(); var today = a.filter(function (x) { return ymd(new Date(x.t)) === t; });
    var h = '<div class="space-y-3">' + card('<div class="text-2xl font-extrabold">' + avg + '% average</div><div class="text-xs text-slate-500">' + a.length + ' checks · today ' + today.length + ' · best ' + Math.max.apply(null, a.map(function (x) { return x.p; })) + '%</div>') +
      '<div class="text-xs text-slate-500">Last ' + last.length + ' checks</div><div class="flex gap-1 items-end h-24">';
    last.forEach(function (x) { h += '<div class="flex-1 rounded ' + (x.p >= 80 ? 'bg-emerald-500' : x.p >= 50 ? 'bg-amber-500' : 'bg-rose-500') + '" style="height:' + Math.max(x.p * 0.9, 3) + 'px" title="' + x.p + '%"></div>'; });
    h += '</div><button id="sp-clear" type="button" class="px-3 py-1.5 rounded bg-slate-200 text-xs font-bold">Clear history</button></div>';
    body.innerHTML = h;
    $('sp-clear').addEventListener('click', function () { if (confirm('Clear speaking history?')) { save(K.speak, []); rSpeak(); } });
  }

  /* ---------- 8. Backup ---------- */
  function rBackup() {
    body.innerHTML = '<div class="space-y-3">' + card('<div class="text-sm text-slate-700">Save all your progress (tests, mistakes, notes, bookmarks, plan, stats) into one file. Open the app on another phone and restore it there.</div>') +
      '<button id="bk-exp" type="button" class="' + btnCls + '">Download backup file</button>' +
      '<div><label class="text-sm font-semibold">Restore from a backup file</label><input id="bk-file" type="file" accept=".json,application/json" class="block mt-1 text-sm"></div>' +
      '<p class="text-[11px] text-slate-400">Restore replaces the progress on this device with the file\'s data.</p><div id="bk-msg" class="text-sm"></div></div>';
    $('bk-exp').addEventListener('click', function () {
      var data = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); data[k] = localStorage.getItem(k); }
      var blob = new Blob([JSON.stringify({ app: 'sunny-prep', v: 1, saved: new Date().toISOString(), data: data })], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'sunny-prep-backup-' + ymd() + '.json';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      $('bk-msg').textContent = 'Backup downloaded.';
    });
    $('bk-file').addEventListener('change', function () {
      var f = this.files[0]; if (!f) return; var r = new FileReader();
      r.onload = function () {
        try {
          var j = JSON.parse(r.result); if (!j || j.app !== 'sunny-prep' || !j.data) throw new Error('Not a Sunny Prep backup');
          if (!confirm('Replace the progress on this device with this backup?')) return;
          Object.keys(j.data).forEach(function (k) { try { localStorage.setItem(k, j.data[k]); } catch (e) {} });
          $('bk-msg').textContent = 'Restored. Reloading...'; setTimeout(function () { location.reload(); }, 800);
        } catch (e) { $('bk-msg').textContent = 'Could not restore: ' + e.message; }
      };
      r.readAsText(f);
    });
  }

  /* ---------- study timer heartbeat: runs in recents, pauses when app is closed, resumes on reopen ---------- */
  function stHB(on) {
    clearInterval(window.__stHB);
    if (on) {
      try { if (typeof window.pomoKeepAliveStart === 'function') window.pomoKeepAliveStart(); } catch (e) {}
      window.__stHB = setInterval(stBeat, 4000);
    } else {
      try { if (typeof window.pomoKeepAliveStop === 'function' && !document.body.classList.contains('pomo-running')) window.pomoKeepAliveStop(); } catch (e) {}
    }
  }
  function stBeat() { var S = stLoad(); if (!S.run || !S.run.t0) { stHB(false); return; } S.run.seen = Date.now(); save(K.study, S); }
  function stRecover() {
    var S = stLoad(); if (!S.run) return;
    if (S.run.t0) {
      var seen = S.run.seen || S.run.t0;
      if (Date.now() - seen > 30000) { // app was closed: count only up to last heartbeat, then resume from there
        var m = Math.floor(Math.max(0, seen - S.run.t0) / 60000); S.run.acc += Math.max(0, seen - S.run.t0); S.run.t0 = Date.now(); S.run.seen = Date.now(); S.auto = Math.round(S.run.acc / 60000); save(K.study, S);
      }
      stHB(true);
    }
    stFsShow();
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) stBeat(); });

  function init() { try { stRecover(); } catch (e) {} try { build(); } catch (e) { console.error('prep tools', e); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
