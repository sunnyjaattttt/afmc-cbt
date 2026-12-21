const TESTS = {
  "FTS-01": {
    id: "FTS-01",
    title: "FTS-01A (NEET 2026)",
    date: "17/03/2026",
    ready: true,
    chapters: {
      Physics: [U_M, M_SL, M_P],
      Chemistry: [AMN, BIO, PRPC],
      Botany: [ECO, BDC],
      Zoology: [AK]
    },
    questions: QUESTIONS
  }
};

["FTS-02", "FTS-03", "FTS-04", "FTS-05", "FTS-06", "FTS-07", "FTS-08", "FTS-09", "FTS-10", "FTS-11", "FTS-12", "PRENEET-01", "PRENEET-02"].forEach(tid => {
  const t = EXTRA_TESTS[tid];
  TESTS[tid] = {
    id: t.id,
    title: t.title,
    date: t.date,
    ready: true,
    chapters: t.chapters,
    questions: t.questions
  };
});

// All 14 base tests loaded (no placeholders)
const TEST_IDS = ["FTS-01", "FTS-02", "FTS-03", "FTS-04", "FTS-05", "FTS-06", "FTS-07", "FTS-08", "FTS-09", "FTS-10", "FTS-11", "FTS-12", "PRENEET-01", "PRENEET-02"];
// Chapter PYQs and the text for FTS-13 and FTS-14.
Object.keys(window.EXTRA_TESTS_2 || {}).forEach(tid => {
  const t = window.EXTRA_TESTS_2[tid];
  TESTS[tid] = { id: t.id, title: t.title, date: t.date, ready: true, chapters: t.chapters, questions: t.questions };
  TEST_IDS.push(tid);
});

// Scan keys are compact references. Image bytes stay on disk until needed.
for (const [tid, rows] of Object.entries(window.SPScanIndex)) {
  for (const q of TESTS[tid].questions) if (rows[q.n]) Object.assign(q, rows[q.n]);
}
delete window.SPScanIndex;

// =========================================================================
// STATE MANAGEMENT (PER-TEST PERSISTENCE)
// =========================================================================
window.SPText?.prepare(TESTS);
const SUITE_STORAGE_KEY = 'fts_suite_14_state_v2';
try {
  // One-time clean reset of old storage so FTS-01 starts completely fresh
  if (!localStorage.getItem('fts01_reset_v2_done')) {
    const oldRaw = localStorage.getItem('fts_suite_15_state_v1');
    if (oldRaw) {
      try {
        const parsed = JSON.parse(oldRaw);
        if (parsed && parsed.tests && parsed.tests['FTS-01']) {
          delete parsed.tests['FTS-01'];
          localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(parsed));
        }
      } catch(e) {}
    }
    localStorage.setItem('fts01_reset_v2_done', '1');
  }
} catch(e) {}
const LEGACY_FTS01_KEY = 'fts01a_cbt_state_v1';

function createDefaultTestState(testId) {
  const t = TESTS[testId];
  const st = {
    currentQ: 1,
    currentSub: 'Physics',
    responses: {},
    status: {},
    timeSpent: {},
    timerSec: 180 * 60,
    paused: false,
    submitted: false,
    examStarted: false,
    violations: 0,
    autoSubmitViolations: true
  };
  if (t && t.questions) {
    t.questions.forEach(q => {
      st.status[q.n] = 'not-visited';
      st.timeSpent[q.n] = 0;
    });
    st.status[1] = 'not-answered';
  }
  return st;
}

let suiteState = {
  activeTestId: 'FTS-01',
  view: 'tests', // Start on 15-test dashboard or last active view
  tests: {}
};

try {
  const saved = localStorage.getItem(SUITE_STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    suiteState = Object.assign(suiteState, parsed);
  } else {
    const legacy = null; // FTS-01 freshly reset
    if (legacy) {
      const lp = JSON.parse(legacy);
      suiteState.tests['FTS-01'] = Object.assign(createDefaultTestState('FTS-01'), lp);
      suiteState.view = lp.view || 'cbt';
    }
  }
} catch (e) {}

if (!TESTS[suiteState.activeTestId] || !TESTS[suiteState.activeTestId].ready) {
  suiteState.activeTestId = 'FTS-01';
}

function getTestState(tid) {
  if (!suiteState.tests[tid]) {
    suiteState.tests[tid] = createDefaultTestState(tid);
  }
  const st = suiteState.tests[tid];
  const qs = TESTS[tid].questions || [];
  qs.forEach(q => {
    if (!st.status[q.n]) st.status[q.n] = 'not-visited';
    if (!st.timeSpent[q.n]) st.timeSpent[q.n] = 0;
  });
  if (st.status[st.currentQ] === 'not-visited') {
    st.status[st.currentQ] = 'not-answered';
  }
  return st;
}

let state = getTestState(suiteState.activeTestId);
function activeTest() { return TESTS[suiteState.activeTestId]; }
function activeQuestions() { return activeTest().questions || []; }

function saveState() {
  try {
    suiteState.tests[suiteState.activeTestId] = state;
    localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(suiteState));
    saveState.warned = false;
  } catch (e) {
    if (!saveState.warned) showToast("Progress could not be saved. Keep this tab open and check browser storage.");
    saveState.warned = true;
  }
}

function selectTest(tid, targetView) {
  if (!TESTS[tid] || !TESTS[tid].ready) {
    showToast(`${tid} is a placeholder slot. Upload its PDF & Answer Key next!`);
    return;
  }
  suiteState.tests[suiteState.activeTestId] = state;
  suiteState.activeTestId = tid;
  state = getTestState(tid);
  saveState();
  updateHeaderMeta();
  switchView(targetView || 'cbt');
}

function updateHeaderMeta() {
  const t = activeTest();
  document.getElementById('hdr-test-title').textContent = `${t.title} — CBT Exam & Analyzer`;
  document.getElementById('hdr-test-badge').textContent = t.id;
  document.getElementById('lockdown-test-subtitle').textContent = `${t.title} • ${t.date} • 180 Min • +4 / −1 Marking`;
  document.getElementById('sub-banner-info').innerHTML =
    `<strong>Active Paper: ${t.title} (${t.date})</strong> • All <strong>180 questions</strong> &amp; official solutions loaded. Answers stay <strong>locked until submission</strong>.`;
  document.getElementById('omr-title').textContent = `${t.id} Quick OMR Entry — All 180 Questions`;
  document.getElementById('analysis-report-title').textContent = `${t.title} Paper Analysis Report`;
  const scopeSel = document.getElementById('analysis-scope');
  if (t.id !== 'FTS-01') {
    scopeSel.value = '180';
    scopeSel.classList.add('hidden');
  } else {
    scopeSel.classList.remove('hidden');
  }
}

// Timers
let mainTimerInterval = null;
let chartSubjects = null;
let chartChapters = null;

function formatHMS(sec) {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
}

function formatMinSec(sec) {
  sec = Math.max(0, Math.floor(sec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function startTimers() {
  if (mainTimerInterval) clearInterval(mainTimerInterval);
  mainTimerInterval = setInterval(() => {
    if (suiteState.view === 'cbt' && state.examStarted && !state.paused && !state.submitted) {
      if (state.timerSec > 0) {
        state.timerSec--;
        document.dispatchEvent(new Event('sunny-tick'));
        state.timeSpent[state.currentQ] = (state.timeSpent[state.currentQ] || 0) + 1;
        document.getElementById('timer-display').textContent = formatHMS(state.timerSec);
        document.getElementById('q-timer-display').textContent = `${state.timeSpent[state.currentQ]}s`;
        if (state.timerSec % 5 === 0) saveState();
      } else {
        state.submitted = true;
        saveState();
        showToast('Time is up! Submitting test for analysis.');
        switchView('analysis');
      }
    }
  }, 1000);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2600);
}

function getQuestion(n) {
  return activeQuestions().find(q => q.n === n);
}

// =========================================================================
// VIEW SWITCHING
// =========================================================================
function updateAnalysisTabLabel() {
  const tab = document.getElementById('tab-analysis');
  if (!tab) return;
  tab.textContent = state.submitted ? 'Analysis Report' : '🔒 Analysis';
}

function switchView(v) {
  suiteState.view = v;
  updateAnalysisTabLabel();
  ['tests', 'cbt', 'omr', 'analysis', 'mini', 'mistakes', 'vault', 'progress', 'spoken'].forEach(id => {
    const viewEl = document.getElementById(`view-${id}`);
    const btn = document.getElementById(`tab-${id}`);
    if (viewEl) viewEl.classList.toggle('hidden', id !== v);
    if (btn) {
      if (id === v) {
        btn.className = 'px-2 py-1.5 rounded-md bg-amber-500 text-slate-950 font-semibold transition whitespace-nowrap';
      } else {
        btn.className = 'px-2 py-1.5 rounded-md text-amber-100 hover:text-white transition whitespace-nowrap';
      }
    }
  });
  document.getElementById('header-timer-wrap').classList.toggle('hidden', v !== 'cbt');
  document.getElementById('btn-palette-float').style.display = v === 'cbt' ? 'inline-flex' : 'none';
  if (v === 'tests') {
    renderTestsDashboard();
    document.dispatchEvent(new Event('sunny-dashboard'));
  }
  if (v === 'cbt') renderCBT();
  if (v === 'omr') renderOMR();
  if (v === 'analysis') renderAnalysis();
  if (v === 'mistakes' && typeof window.renderMistakesView === 'function') window.renderMistakesView();
  if (v === 'vault' && typeof window.renderVaultView === 'function') window.renderVaultView();
  if (v === 'progress' && typeof window.renderProgressView === 'function') window.renderProgressView();
  if (v === 'mini' && typeof window.initMiniTestView === 'function') window.initMiniTestView();
  if (v === 'spoken' && typeof window.initSpokenView === 'function') window.initSpokenView();
  const sfBtn = document.getElementById('btn-scratch-float');
  if (sfBtn) sfBtn.style.display = (v === 'cbt') ? 'inline-flex' : 'none';
  if (v !== 'cbt' && typeof window.closeScratchpad === 'function') window.closeScratchpad();
  updateLockUI();
  saveState();
}

// =========================================================================
// VIEW 0: 15-TEST DASHBOARD RENDERING
// =========================================================================
function renderTestsDashboard() {
  const grid = document.getElementById('tests-grid');
  const first = grid.children.length !== TEST_IDS.length;
  if (first) grid.replaceChildren();
  TEST_IDS.forEach((tid, i) => {
    const t = TESTS[tid];
    const st = suiteState.tests[tid] || {};
    const attCount = Object.keys(st.responses || {}).length;
    const isAct = tid === suiteState.activeTestId;

    const key = [tid, isAct, attCount, st.submitted ? JSON.stringify(st.responses) : ''].join('|');
    if (!first && grid.children[i].dataset.cardKey === key) return;
    const card = document.createElement('div');
    card.dataset.cardKey = key;
    if (t.ready) {
      let badgeHtml = `<span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">Ready • 180 Qs</span>`;
      if (st.submitted) {
        let corr = 0, inc = 0;
        t.questions.forEach(q => {
          const r = st.responses[q.n];
          if (r) { if (Number(r) === Number(q.a)) corr++; else inc++; }
        });
        const sc = corr * 4 - inc;
        badgeHtml = `<span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold">Submitted • ${sc}/720</span>`;
      } else if (attCount > 0) {
        badgeHtml = `<span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">In Progress • ${attCount}/180</span>`;
      }

      const chapList = Object.entries(t.chapters).map(([s, chs]) =>
        `<div><span class="font-semibold text-slate-700">${s}:</span> <span class="text-slate-500">${chs.join(', ')}</span></div>`
      ).join('');

      card.className = `bg-white rounded-xl border ${isAct ? 'border-[#4a0b15] ring-2 ring-[#4a0b15]/15' : 'border-slate-200'} shadow-sm p-4 flex flex-col justify-between gap-3`;
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-[#4a0b15] text-amber-300 text-xs font-bold">${t.id}</span>
              <span class="text-xs text-slate-500 font-medium">${t.date}</span>
            </div>
            ${badgeHtml}
          </div>
          <h3 class="text-sm font-extrabold text-slate-900">${t.title}</h3>
          <div class="mt-2 space-y-1 text-[11px] leading-snug">${chapList}</div>
        </div>
        <div class="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
          <button class="btn-open-cbt flex-1 py-2 px-3 rounded-lg bg-[#4a0b15] hover:bg-[#66111f] text-amber-300 text-xs font-bold transition">${st.submitted ? 'Review CBT' : 'Open CBT Exam'}</button>
          <button class="btn-open-omr py-2 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">OMR</button>
          ${st.submitted ? '<button class="btn-open-ana py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">Analysis</button>' : ''}
        </div>
      `;
      card.querySelector('.btn-open-cbt').addEventListener('click', () => selectTest(tid, 'cbt'));
      card.querySelector('.btn-open-omr').addEventListener('click', () => selectTest(tid, 'omr'));
      const anaBtn = card.querySelector('.btn-open-ana');
      if (anaBtn) anaBtn.addEventListener('click', () => selectTest(tid, 'analysis'));
    } else {
      card.className = 'bg-slate-50 rounded-xl border border-dashed border-slate-300 p-4 flex flex-col justify-between gap-2 opacity-80';
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-xs font-bold">${t.id}</span>
            <span class="px-2 py-0.5 rounded bg-slate-200 text-slate-600 text-[11px] font-semibold">Slot Ready</span>
          </div>
          <h3 class="text-sm font-bold text-slate-700">${t.title}</h3>
          <p class="text-[11px] text-slate-500 mt-1.5">Upload <strong>${t.id}.pdf</strong>, <strong>${t.id} ANSWER KEY.pdf</strong>, and <strong>MASK ${t.id}.pdf</strong> in chat to populate all 180 questions into this slot.</p>
        </div>
      `;
    }
    if (first) grid.appendChild(card);
    else grid.children[i].replaceWith(card);
  });
}

// =========================================================================
// CBT MODE RENDERING
// =========================================================================
function updateScan(q) {
  if (!q) return;
  const img = document.getElementById('cbt-q-img');
  const row = document.getElementById('cbt-q-img-toggle-row');
  const wrap = document.getElementById('cbt-q-img-wrap');
  const btn = document.getElementById('btn-peek-qimg');
  const key = activeTest().id + ':' + q.n;
  const visible = !!q.img && (document.getElementById('toggle-show-qimg').checked ||
    (wrap.dataset.key === key && !wrap.classList.contains('hidden')));
  wrap.dataset.key = key;
  window.showScan(img, visible ? q.img : null);
  row.classList.toggle('hidden', !q.img);
  wrap.classList.toggle('hidden', !visible);
  btn.textContent = visible ? 'Hide original scan' : 'View original scan';
  btn.setAttribute('aria-expanded', String(visible));
  btn.setAttribute('aria-controls', wrap.id);
}
function renderCBT() {
  const qs = activeQuestions();
  let q = getQuestion(state.currentQ);
  if (!q) {
    state.currentQ = qs[0].n;
    q = qs[0];
  }
  const activeQ = q;
  state.currentSub = activeQ.s;

  document.querySelectorAll('.cbt-sub-tab').forEach(btn => {
    const isAct = btn.dataset.sub === state.currentSub;
    btn.className = isAct
      ? 'cbt-sub-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white'
      : 'cbt-sub-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
  });

  document.getElementById('cbt-q-num').textContent = `Question ${activeQ.n}`;
  document.getElementById('cbt-q-subject').textContent = activeQ.s;
  const isUnscanned = activeQ.sc === false;
  document.getElementById('cbt-q-text').textContent = isUnscanned
    ? `Question ${activeQ.n} (${activeQ.s}) — Page not present in uploaded FTS-01.pdf scan.\nRefer to your paper/PDF for the full question text and select your option (1–4) below.`
    : activeQ.q;
  document.getElementById('cbt-q-text').classList.remove('hidden');
  updateScan(activeQ);

  document.getElementById('q-timer-display').textContent = `${state.timeSpent[activeQ.n] || 0}s`;
  document.getElementById('timer-display').textContent = formatHMS(state.timerSec);

  const st = state.status[activeQ.n] || 'not-answered';
  const badgeMap = {
    'not-visited': ['Not Visited', 'bg-slate-100 text-slate-600'],
    'not-answered': ['Not Answered', 'bg-rose-50 text-rose-700'],
    'answered': ['Answered', 'bg-emerald-50 text-emerald-700'],
    'marked': ['Marked for Review', 'bg-violet-50 text-violet-700'],
    'answered-marked': ['Answered & Marked', 'bg-violet-100 text-violet-800']
  };
  const badge = document.getElementById('cbt-q-status-badge');
  badge.textContent = badgeMap[st][0];
  badge.className = `px-2 py-0.5 rounded-md text-[11px] font-medium ${badgeMap[st][1]}`;

  const showTags = document.getElementById('toggle-show-tags').checked;
  document.getElementById('cbt-q-tags').classList.toggle('hidden', !showTags);
  document.getElementById('cbt-q-chapter').textContent = activeQ.c;
  document.getElementById('cbt-q-topic').textContent = activeQ.t;

  const optWrap = document.getElementById('cbt-options');
  const selected = state.responses[activeQ.n];
  if (optWrap.children.length !== activeQ.o.length) {
    optWrap.replaceChildren();
    activeQ.o.forEach((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = '<span>' + (idx + 1) + '</span><span class="text-sm text-slate-800 leading-snug"></span>';
      btn.addEventListener('click', () => {
        const n = state.currentQ;
        state.responses[n] = idx + 1;
        state.status[n] = ['marked', 'answered-marked'].includes(state.status[n]) ? 'answered-marked' : 'answered';
        saveState();
        renderCBT();
      });
      optWrap.appendChild(btn);
    });
  }
  activeQ.o.forEach((text, idx) => {
    const btn = optWrap.children[idx];
    const on = selected === idx + 1;
    if (btn.getAttribute('aria-pressed') !== String(on)) {
      btn.setAttribute('aria-pressed', String(on));
      btn.className = 'option-card w-full text-left flex items-start gap-3 p-3.5 rounded-xl border ' +
        (on ? 'option-selected border-blue-600' : 'border-slate-200 bg-white');
      btn.firstElementChild.className = 'w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ' +
        (on ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-300 text-slate-600');
    }
    if (btn.lastElementChild.textContent !== text) btn.lastElementChild.textContent = text;
  });

  const counts = { 'answered': 0, 'not-answered': 0, 'not-visited': 0, 'marked': 0, 'answered-marked': 0 };
  qs.forEach(item => {
    const s = state.status[item.n] || 'not-visited';
    counts[s] = (counts[s] || 0) + 1;
  });
  document.getElementById('cnt-answered').textContent = counts['answered'];
  document.getElementById('cnt-not-answered').textContent = counts['not-answered'];
  document.getElementById('cnt-not-visited').textContent = counts['not-visited'];
  document.getElementById('cnt-marked').textContent = counts['marked'];
  document.getElementById('cnt-ans-marked').textContent = counts['answered-marked'];
  document.getElementById('float-status-pill').textContent = (counts.answered + counts['answered-marked']) + '/' + qs.length;

  document.getElementById('palette-subject-label').textContent = `${state.currentSub} Questions`;
  const grid = document.getElementById('palette-grid');
  const key = activeTest().id + ':' + state.currentSub;
  if (grid.dataset.group !== key) {
    grid.dataset.group = key;
    grid.replaceChildren();
    qs.filter(item => item.s === state.currentSub).forEach(item => {
      const b = document.createElement('button');
      b.textContent = item.n;
      b.addEventListener('click', () => goToQuestion(item.n));
      grid.appendChild(b);
    });
  }
  for (const b of grid.children) {
    const n = Number(b.textContent);
    const cls = 'palette-btn st-' + (state.status[n] || 'not-visited') +
      (n === activeQ.n ? ' ring-2 ring-slate-900 ring-offset-1' : '');
    if (b.className !== cls) b.className = cls;
  }
}

function goToQuestion(n) {
  state.currentQ = n;
  const q = getQuestion(n);
  if (q) state.currentSub = q.s;
  if (state.status[n] === 'not-visited') state.status[n] = 'not-answered';
  saveState();
  renderCBT();
}

function moveRelative(delta) {
  const qs = activeQuestions();
  const idx = qs.findIndex(q => q.n === state.currentQ);
  const nextIdx = (idx + delta + qs.length) % qs.length;
  goToQuestion(qs[nextIdx].n);
}

// =========================================================================
// QUICK OMR RENDERING (ALL 180 QUESTIONS)
// =========================================================================
function syncOMR(buttons, selected) {
  for (const button of buttons.children) {
    const on = Number(button.textContent) === selected;
    if (button.getAttribute('aria-pressed') === String(on)) continue;
    button.setAttribute('aria-pressed', String(on));
    button.className = 'w-7 h-7 rounded-full text-xs font-bold border transition ' +
      (on ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-300 hover:border-blue-400');
  }
}
function renderOMR() {
  const container = document.getElementById('omr-grid-container');
  const total = document.getElementById('omr-attempted-cnt');
  total.textContent = Object.keys(state.responses).length;
  if (container.dataset.paper === activeTest().id) {
    for (const group of container.querySelectorAll('[data-number]')) {
      syncOMR(group, state.responses[group.dataset.number]);
    }
    return;
  }
  container.dataset.paper = activeTest().id;
  container.replaceChildren();
  container.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const buttons = button.parentElement;
    const n = buttons.dataset.number, opt = Number(button.textContent);
    if (state.responses[n] === opt) {
      delete state.responses[n];
      state.status[n] = 'not-answered';
    } else {
      state.responses[n] = opt;
      state.status[n] = 'answered';
    }
    syncOMR(buttons,state.responses[n]);
    total.textContent = Object.keys(state.responses).length;
    saveState();
  };
  const qs = activeQuestions();
  const subjects = [...new Set(qs.map(q => q.s))];
  for (const sub of subjects) {
    const rows = qs.filter(q => q.s === sub);
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden';
    card.innerHTML = '<div class="px-4 py-2.5 bg-slate-900 text-white text-xs font-bold flex justify-between"><span></span><span>' +
      rows.length + ' Qs</span></div><div class="divide-y divide-slate-100 max-h-[540px] overflow-y-auto p-2 space-y-1"></div>';
    card.querySelector('span').textContent = sub;
    const list = card.lastElementChild;
    container.appendChild(card);
    // Fill the visible rows first. Remaining rows do not block first paint.
    let cursor = 0;
    function addRows() {
      if (!card.isConnected) return;
      const batch = document.createDocumentFragment();
      for (const q of rows.slice(cursor, cursor + 16)) {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between py-1 px-2 rounded hover:bg-slate-50';
        row.innerHTML = '<div class="text-xs font-semibold text-slate-700 w-16 shrink-0">Q.' + Number(q.n) +
          '</div><div class="flex gap-1.5"><button type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button></div>';
        const buttons = row.lastElementChild;
        buttons.dataset.number = q.n;
        syncOMR(buttons,state.responses[q.n]);
        batch.appendChild(row);
      }
      list.appendChild(batch);
      cursor += 16;
      if (cursor < rows.length) requestAnimationFrame(addRows);
    }
    addRows();
  }
}

// =========================================================================
// ANALYSIS ENGINE
// =========================================================================
function getScopeQuestions() {
  const qs = activeQuestions();
  if (activeTest().id === 'FTS-01' && document.getElementById('analysis-scope').value === '140') {
    return qs.filter(q => q.sc);
  }
  return qs;
}

function computeStats(qs) {
  let correct = 0, incorrect = 0, missed = 0, totalTime = 0;
  const bySub = {};
  const byCh = {};
  const byTopic = {};

  qs.forEach(q => {
    const resp = state.responses[q.n];
    const tSpent = state.timeSpent[q.n] || 0;
    totalTime += tSpent;

    let res = 'missed';
    if (resp != null) {
      res = Number(resp) === Number(q.a) ? 'correct' : 'incorrect';
    }
    if (res === 'correct') correct++;
    else if (res === 'incorrect') incorrect++;
    else missed++;

    if (!bySub[q.s]) bySub[q.s] = { name: q.s, total: 0, correct: 0, incorrect: 0, missed: 0, time: 0 };
    bySub[q.s].total++; bySub[q.s][res]++; bySub[q.s].time += tSpent;

    const chKey = `${q.s}|||${q.c}`;
    if (!byCh[chKey]) byCh[chKey] = { name: q.c, sub: q.s, total: 0, correct: 0, incorrect: 0, missed: 0, time: 0 };
    byCh[chKey].total++; byCh[chKey][res]++; byCh[chKey].time += tSpent;

    const tKey = `${q.c}|||${q.t}`;
    if (!byTopic[tKey]) byTopic[tKey] = { name: q.t, ch: q.c, sub: q.s, total: 0, correct: 0, incorrect: 0, missed: 0 };
    byTopic[tKey].total++; byTopic[tKey][res]++;
  });

  const maxMarks = qs.length * 4;
  const score = correct * 4 - incorrect;
  const attempted = correct + incorrect;
  const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;
  const attemptRate = qs.length > 0 ? (attempted / qs.length) * 100 : 0;

  return { total: qs.length, correct, incorrect, missed, score, maxMarks, attempted, accuracy, attemptRate, totalTime, bySub, byCh, byTopic };
}

function statusBadge(acc, att) {
  if (att === 0) return '<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">Unattempted</span>';
  if (acc < 50) return '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold">Critical / Weak</span>';
  if (acc < 75) return '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Needs Practice</span>';
  return '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold">Strong</span>';
}

function renderAnalysis() {
  const gate = document.getElementById('analysis-locked-gate');
  const wrap = document.getElementById('analysis-content-wrap');
  if (!state.submitted) {
    gate.classList.remove('hidden');
    wrap.classList.add('hidden');
    return;
  }
  gate.classList.add('hidden');
  wrap.classList.remove('hidden');

  const qs = getScopeQuestions();
  const st = computeStats(qs);
  const t = activeTest();

  document.getElementById('analysis-subtitle').textContent =
    `Paper: ${t.title} (${t.date}) • Scope: ${st.total} Questions (Max ${st.maxMarks} Marks) • Marking: +4 Correct, −1 Incorrect, 0 Missed • Window Switches: ${state.violations || 0}`;

  document.getElementById('kpi-score').textContent = `${st.score} / ${st.maxMarks}`;
  document.getElementById('kpi-pct').textContent = `${((st.score / Math.max(1, st.maxMarks)) * 100).toFixed(1)}% of max`;
  document.getElementById('kpi-correct').textContent = st.correct;
  document.getElementById('kpi-pos-marks').textContent = `+${st.correct * 4} marks`;
  document.getElementById('kpi-incorrect').textContent = st.incorrect;
  document.getElementById('kpi-neg-marks').textContent = `−${st.incorrect} negative`;
  document.getElementById('kpi-missed').textContent = st.missed;
  document.getElementById('kpi-missed-pot').textContent = `${st.missed * 4} potential marks`;
  document.getElementById('kpi-accuracy').textContent = `${st.accuracy.toFixed(1)}%`;
  document.getElementById('kpi-attempt-rate').textContent = `${st.attemptRate.toFixed(1)}% attempted`;
  const elapsed = Math.max(st.totalTime, (180 * 60) - state.timerSec);
  document.getElementById('kpi-time').textContent = formatMinSec(elapsed);
  document.getElementById('kpi-avg-time').textContent = st.attempted > 0 ? `${Math.round(elapsed / st.attempted)}s / attempted Q` : '0s / Q';

  const subArr = ['Physics', 'Chemistry', 'Botany', 'Zoology'].map(s => st.bySub[s]).filter(Boolean);
  subArr.forEach(x => { const att = x.correct + x.incorrect; x.acc = att > 0 ? (x.correct / att) * 100 : -1; x.score = x.correct * 4 - x.incorrect; });

  const subTbl = document.getElementById('tbl-subjects');
  subTbl.innerHTML = '';
  subArr.forEach(x => {
    const att = x.correct + x.incorrect;
    subTbl.innerHTML += `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-2.5 font-bold text-slate-900">${x.name}</td>
        <td class="px-3 py-2.5 text-center">${x.total}</td>
        <td class="px-3 py-2.5 text-center font-semibold text-emerald-700">${x.correct}</td>
        <td class="px-3 py-2.5 text-center font-semibold text-rose-700">${x.incorrect}</td>
        <td class="px-3 py-2.5 text-center font-semibold text-amber-700">${x.missed}</td>
        <td class="px-3 py-2.5 text-center font-bold">${x.score} / ${x.total * 4}</td>
        <td class="px-3 py-2.5 text-center font-semibold">${att > 0 ? x.acc.toFixed(1) + '%' : '—'}</td>
        <td class="px-3 py-2.5 text-center">${statusBadge(x.acc, att)}</td>
      </tr>`;
  });

  const chArr = Object.values(st.byCh).map(x => {
    const att = x.correct + x.incorrect;
    const lost = x.incorrect * 5 + x.missed * 4;
    return { ...x, att, acc: att > 0 ? (x.correct / att) * 100 : -1, lost };
  }).sort((a, b) => (a.acc === -1 ? 999 : a.acc) - (b.acc === -1 ? 999 : b.acc) || b.lost - a.lost);

  const chTbl = document.getElementById('tbl-chapters');
  chTbl.innerHTML = '';
  chArr.forEach(x => {
    chTbl.innerHTML += `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-2.5 font-semibold text-slate-900">${x.name}</td>
        <td class="px-3 py-2.5 text-slate-600">${x.sub}</td>
        <td class="px-3 py-2.5 text-center">${x.total}</td>
        <td class="px-3 py-2.5 text-center font-semibold text-emerald-700">${x.correct}</td>
        <td class="px-3 py-2.5 text-center font-semibold text-rose-700">${x.incorrect}</td>
        <td class="px-3 py-2.5 text-center font-semibold text-amber-700">${x.missed}</td>
        <td class="px-3 py-2.5 text-center font-bold text-rose-600">−${x.lost}</td>
        <td class="px-3 py-2.5 text-center font-bold">${x.att > 0 ? x.acc.toFixed(1) + '%' : '—'}</td>
        <td class="px-3 py-2.5 text-center">${statusBadge(x.acc, x.att)}</td>
      </tr>`;
  });

  const tArr = Object.values(st.byTopic).map(x => {
    const att = x.correct + x.incorrect;
    return { ...x, att, acc: att > 0 ? (x.correct / att) * 100 : -1 };
  }).sort((a, b) => (a.acc === -1 ? 999 : a.acc) - (b.acc === -1 ? 999 : b.acc) || b.incorrect - a.incorrect);

  const tTbl = document.getElementById('tbl-topics');
  tTbl.innerHTML = '';
  tArr.forEach(x => {
    tTbl.innerHTML += `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-2 font-semibold text-slate-900">${x.name}</td>
        <td class="px-3 py-2 text-slate-500">${x.ch}</td>
        <td class="px-3 py-2 text-center">${x.total}</td>
        <td class="px-3 py-2 text-center font-semibold text-emerald-700">${x.correct}</td>
        <td class="px-3 py-2 text-center font-semibold text-rose-700">${x.incorrect}</td>
        <td class="px-3 py-2 text-center font-semibold text-amber-700">${x.missed}</td>
        <td class="px-3 py-2 text-center font-bold">${x.att > 0 ? x.acc.toFixed(1) + '%' : '—'}</td>
        <td class="px-3 py-2 text-center">${statusBadge(x.acc, x.att)}</td>
      </tr>`;
  });

  const attSubs = subArr.filter(s => s.correct + s.incorrect > 0).sort((a, b) => a.acc - b.acc);
  const attChs = chArr.filter(c => c.att > 0);
  const attTopics = tArr.filter(t => t.att > 0);

  if (attSubs.length) {
    const ws = attSubs[0];
    document.getElementById('hl-weak-sub').textContent = ws.name;
    document.getElementById('hl-weak-sub-desc').textContent = `${ws.acc.toFixed(1)}% accuracy • ${ws.incorrect} wrong, ${ws.missed} missed (Score: ${ws.score}/${ws.total*4})`;
  } else {
    document.getElementById('hl-weak-sub').textContent = '—';
    document.getElementById('hl-weak-sub-desc').textContent = 'Attempt questions to identify weakest subject.';
  }
  if (attChs.length) {
    const wc = attChs[0];
    document.getElementById('hl-weak-ch').textContent = wc.name;
    document.getElementById('hl-weak-ch-desc').textContent = `${wc.sub} • ${wc.acc.toFixed(1)}% accuracy • ${wc.lost} potential marks lost`;
  } else {
    document.getElementById('hl-weak-ch').textContent = '—';
    document.getElementById('hl-weak-ch-desc').textContent = 'Attempt questions to identify weakest chapter.';
  }
  if (attTopics.length) {
    const wt = attTopics[0];
    document.getElementById('hl-weak-topic').textContent = wt.name;
    document.getElementById('hl-weak-topic-desc').textContent = `${wt.ch} • ${wt.acc.toFixed(1)}% accuracy (${wt.correct}✓ / ${wt.incorrect}✗)`;
  } else {
    document.getElementById('hl-weak-topic').textContent = '—';
    document.getElementById('hl-weak-topic-desc').textContent = 'Attempt questions to identify weakest topic.';
  }

  const insights = document.getElementById('insights-box');
  insights.innerHTML = '';
  const negImpact = st.incorrect;
  const missImpact = st.missed * 4;
  const topWeak = attTopics.filter(t => t.acc < 60).slice(0, 4).map(t => `<strong>${t.name}</strong> (${t.acc.toFixed(0)}%)`).join(', ') || 'None under 60% yet';
  const slowest = [...qs].sort((a, b) => (state.timeSpent[b.n] || 0) - (state.timeSpent[a.n] || 0)).slice(0, 3).filter(q => (state.timeSpent[q.n] || 0) > 0);
  const slowTxt = slowest.length ? slowest.map(q => `Q.${q.n} (${state.timeSpent[q.n]}s)`).join(', ') : 'Use CBT timer to track per-question speed';

  insights.innerHTML = `
    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><strong class="text-slate-900">Negative Marking Impact:</strong> You lost <strong>${negImpact} marks</strong> directly to −1 penalties (and <strong>${negImpact * 5} total swing</strong> vs getting them right).</div>
    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><strong class="text-slate-900">Missed Score Opportunity:</strong> <strong>${st.missed} unattempted questions</strong> left <strong>${missImpact} marks</strong> on the table.</div>
    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><strong class="text-slate-900">Priority Revision Topics:</strong> ${topWeak}.</div>
    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><strong class="text-slate-900">Time Bottlenecks &amp; Proctoring:</strong> Slowest Qs: ${slowTxt} • Window Switches: <strong>${state.violations || 0}</strong>.</div>
  `;

  renderCharts(subArr, chArr);
  renderReviewList(qs);
}

function renderCharts(subArr, chArr) {
  const ctxS = document.getElementById('chart-subjects').getContext('2d');
  if (chartSubjects) chartSubjects.destroy();
  chartSubjects = new Chart(ctxS, {
    type: 'bar',
    data: {
      labels: subArr.map(s => s.name),
      datasets: [
        { label: 'Correct (+4)', data: subArr.map(s => s.correct), backgroundColor: '#16a34a' },
        { label: 'Incorrect (−1)', data: subArr.map(s => s.incorrect), backgroundColor: '#ef4444' },
        { label: 'Missed (0)', data: subArr.map(s => s.missed), backgroundColor: '#f59e0b' }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } },
      plugins: { legend: { position: 'bottom' } }
    }
  });

  const ctxC = document.getElementById('chart-chapters').getContext('2d');
  if (chartChapters) chartChapters.destroy();
  const cData = chArr.map(c => c.acc === -1 ? 0 : Number(c.acc.toFixed(1)));
  const cColors = chArr.map(c => c.acc === -1 ? '#cbd5e1' : c.acc < 50 ? '#ef4444' : c.acc < 75 ? '#f59e0b' : '#16a34a');
  chartChapters = new Chart(ctxC, {
    type: 'bar',
    data: {
      labels: chArr.map(c => c.name.length > 26 ? c.name.slice(0, 24) + '…' : c.name),
      datasets: [{ label: 'Accuracy %', data: cData, backgroundColor: cColors }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { min: 0, max: 100 } },
      plugins: { legend: { display: false } }
    }
  });
}

function renderReviewList(qsInput) {
  const qs = qsInput || getScopeQuestions();
  const fStatus = document.getElementById('rev-filter-status').value;
  const fSub = document.getElementById('rev-filter-sub').value;
  const wrap = document.getElementById('review-list');
  wrap.innerHTML = '';

  const filtered = qs.filter(q => {
    if (fSub !== 'all' && q.s !== fSub) return false;
    const resp = state.responses[q.n];
    const isMarked = state.status[q.n] === 'marked' || state.status[q.n] === 'answered-marked';
    const res = resp == null ? 'missed' : (Number(resp) === Number(q.a) ? 'correct' : 'incorrect');
    if (fStatus === 'marked') return isMarked;
    if (fStatus !== 'all' && res !== fStatus) return false;
    return true;
  });

  if (!filtered.length) {
    wrap.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">No questions match this filter.</div>';
    return;
  }

  filtered.forEach(q => {
    const resp = state.responses[q.n];
    const res = resp == null ? 'missed' : (Number(resp) === Number(q.a) ? 'correct' : 'incorrect');
    const markTxt = res === 'correct' ? '+4' : res === 'incorrect' ? '−1' : '0';
    const pillCls = res === 'correct'
      ? 'bg-emerald-100 text-emerald-800'
      : res === 'incorrect' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800';

    const card = document.createElement('div');
    card.className = 'p-4 space-y-2';
    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5 text-xs">
          <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-bold">Q.${q.n}</span>
          <span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">${q.s}</span>
          <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">${q.c} • ${q.t}</span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <span class="text-slate-500">Your Ans: <strong>${resp ?? '—'}</strong></span>
          <span class="text-emerald-700">Key: <strong>(${q.a})</strong></span>
          <span class="px-2 py-0.5 rounded font-bold ${pillCls}">${res.toUpperCase()} (${markTxt})</span>
        </div>
      </div>
      <div class="text-xs text-slate-800 whitespace-pre-line font-medium">${q.sc === false ? '[Not in PDF scan] Refer to offline paper for question stem.' : String(q.q).replace(/</g,'&lt;')}</div>
      ${(q.img && (document.getElementById('toggle-show-qimg')?.checked || !q.q)) ? `<sunny-scan data-ref="${q.img}" alt="Question diagram" class="max-w-full max-h-64 rounded border border-slate-200 bg-white p-1"></sunny-scan>` : (window.SPText?.scan(q) || '')}
      <div class="text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700">
        <strong class="text-slate-900">Official Solution:</strong> ${q.simg ? `<sunny-scan data-ref="${q.simg}" alt="Solution" class="max-w-full mt-1 rounded border border-slate-200 bg-white"></sunny-scan>` : q.sol}
      </div>
    `;
    wrap.appendChild(card);
  });
}

// =========================================================================
// EXPORT CSV
// =========================================================================
function exportCSV() {
  const qs = getScopeQuestions();
  const rows = [['TestID', 'QNo', 'Subject', 'Chapter', 'Topic', 'YourResponse', 'OfficialKey', 'Result', 'Marks', 'TimeSec']];
  qs.forEach(q => {
    const resp = state.responses[q.n] ?? '';
    const res = resp === '' ? 'Missed' : (Number(resp) === Number(q.a) ? 'Correct' : 'Incorrect');
    const marks = resp === '' ? 0 : (Number(resp) === Number(q.a) ? 4 : -1);
    rows.push([activeTest().id, q.n, q.s, `"${q.c}"`, `"${q.t}"`, resp, q.a, res, marks, state.timeSpent[q.n] || 0]);
  });
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${activeTest().id}_Analysis_Report.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// =========================================================================
// IN-PAGE MODAL HELPERS
// =========================================================================
let modalAction = null;
function openConfirm(title, body, confirmText, onConfirm) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  document.getElementById('modal-confirm').textContent = confirmText;
  modalAction = onConfirm;
  document.getElementById('confirm-modal').classList.remove('hidden');
}
document.getElementById('modal-cancel').addEventListener('click', () => {
  document.getElementById('confirm-modal').classList.add('hidden');
  modalAction = null;
});
document.getElementById('modal-confirm').addEventListener('click', () => {
  document.getElementById('confirm-modal').classList.add('hidden');
  if (modalAction) modalAction();
  modalAction = null;
});

// =========================================================================
// EVENT LISTENERS
// =========================================================================
document.getElementById('tab-tests').addEventListener('click', () => {
  if (state.examStarted && !state.submitted && suiteState.view === 'cbt') {
    showToast('Exam Lockdown active! Submit the test before switching papers.');
    return;
  }
  switchView('tests');
});
document.getElementById('tab-cbt').addEventListener('click', () => switchView('cbt'));
document.getElementById('tab-omr').addEventListener('click', () => {
  if (state.examStarted && !state.submitted && suiteState.view === 'cbt') {
    showToast('Exam Lockdown active! Submit the test before opening Quick OMR.');
    return;
  }
  switchView('omr');
});
document.getElementById('tab-analysis').addEventListener('click', () => {
  if (state.examStarted && !state.submitted && suiteState.view === 'cbt') {
    showToast('Analysis is locked during the CBT exam. Submit your test first.');
    return;
  }
  switchView('analysis');
});
document.getElementById('btn-lock-back-cbt').addEventListener('click', () => switchView('cbt'));
document.getElementById('btn-lock-submit-now').addEventListener('click', () => handleSubmitPrompt());

document.querySelectorAll('.cbt-sub-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const first = activeQuestions().find(q => q.s === btn.dataset.sub);
    if (first) goToQuestion(first.n);
  });
});

document.getElementById('btn-prev').addEventListener('click', () => moveRelative(-1));
document.getElementById('btn-clear').addEventListener('click', () => {
  delete state.responses[state.currentQ];
  state.status[state.currentQ] = 'not-answered';
  saveState();
  renderCBT();
});
document.getElementById('btn-mark-next').addEventListener('click', () => {
  const hasResp = state.responses[state.currentQ] !== undefined;
  state.status[state.currentQ] = hasResp ? 'answered-marked' : 'marked';
  saveState();
  moveRelative(1);
});
document.getElementById('btn-save-next').addEventListener('click', () => {
  if (state.responses[state.currentQ] !== undefined) {
    state.status[state.currentQ] = 'answered';
  } else {
    state.status[state.currentQ] = 'not-answered';
  }
  saveState();
  moveRelative(1);
});

document.getElementById('toggle-show-tags').addEventListener('change', () => renderCBT());

document.getElementById('btn-pause').addEventListener('click', (e) => {
  state.paused = !state.paused;
  e.target.textContent = state.paused ? 'Resume' : 'Pause';
  saveState();
  showToast(state.paused ? 'Exam timer paused.' : 'Exam timer resumed.');
});

function handleSubmitPrompt() {
  const total = activeQuestions().length;
  const att = Object.keys(state.responses).length;
  const miss = total - att;
  openConfirm(
    `Submit ${activeTest().id} & Unlock Analysis?`,
    `You have attempted ${att} out of ${total} questions (${miss} missed). Submitting will unlock the official answer key, solutions, and weak-area report.`,
    'Yes, Submit & Analyze',
    () => {
      state.submitted = true;
      state.examStarted = false;
      exitFullscreenSafe();
      saveState();
      switchView('analysis');
      showToast('Exam submitted! Analysis & Answer Key unlocked.');
    }
  );
}

document.getElementById('btn-submit-top').addEventListener('click', handleSubmitPrompt);
document.getElementById('btn-submit-side').addEventListener('click', handleSubmitPrompt);
document.getElementById('btn-omr-analyze').addEventListener('click', () => {
  const att = Object.keys(state.responses).length;
  openConfirm(
    `Submit ${activeTest().id} OMR & Unlock Analysis?`,
    `You have marked ${att} / 180 OMR bubbles. Submitting will lock in your responses and unlock the official answer key and weak-area report.`,
    'Submit & Unlock Analysis',
    () => {
      state.submitted = true;
      state.examStarted = false;
      saveState();
      switchView('analysis');
      showToast('OMR submitted! Analysis unlocked.');
    }
  );
});

document.getElementById('btn-omr-demo').addEventListener('click', () => {
  activeQuestions().forEach((q, idx) => {
    const r = idx % 10;
    if (r < 6) { state.responses[q.n] = q.a; state.status[q.n] = 'answered'; }
    else if (r < 8) { state.responses[q.n] = (q.a % 4) + 1; state.status[q.n] = 'answered'; }
    else { delete state.responses[q.n]; state.status[q.n] = 'not-answered'; }
  });
  saveState();
  renderOMR();
  showToast(`Loaded demo attempt for ${activeTest().id} (144 attempted, 36 missed).`);
});

document.getElementById('btn-reset-all').addEventListener('click', () => {
  if (state.examStarted && !state.submitted && suiteState.view === 'cbt') {
    showToast('Reset is locked during active CBT exam.');
    return;
  }
  openConfirm(
    `Reset ${activeTest().id} Progress?`,
    `This will clear all saved answers, OMR entries, and timers for ${activeTest().id} only.`,
    'Reset Test',
    () => {
      state = createDefaultTestState(activeTest().id);
      saveState();
      switchView('cbt');
      showToast(`${activeTest().id} progress cleared.`);
    }
  );
});

document.getElementById('analysis-scope').addEventListener('change', () => renderAnalysis());
document.getElementById('rev-filter-status').addEventListener('change', () => renderReviewList());
document.getElementById('rev-filter-sub').addEventListener('change', () => renderReviewList());
document.getElementById('btn-export-csv').addEventListener('click', exportCSV);
document.getElementById('btn-print-report').addEventListener('click', () => window.print());

// =========================================================================
// PWA MANIFEST INJECTION
// =========================================================================
// Manifest now comes from manifest.json (static file); runtime injection removed.

// =========================================================================
// EXAM LOCKDOWN & PROCTORING
// =========================================================================
function enterFullscreen() {
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
  if (req) {
    try { req.call(el).catch(() => {}); } catch (e) {}
  }
}

function exitFullscreenSafe() {
  const ex = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    if (ex) { try { ex.call(document).catch(() => {}); } catch (e) {} }
  }
}

function updateLockUI() {
  const activeLock = state.examStarted && !state.submitted && suiteState.view === 'cbt';
  document.body.classList.toggle('exam-locked', activeLock);
  document.getElementById('hdr-violations').textContent = `${state.violations || 0}/3`;
  document.getElementById('lockdown-start-overlay').classList.toggle('hidden', state.examStarted || state.submitted || suiteState.view !== 'cbt');
  ['tab-tests', 'tab-omr', 'tab-analysis'].forEach(id => {
    const b = document.getElementById(id);
    if (activeLock) b.classList.add('opacity-50', 'cursor-not-allowed');
    else b.classList.remove('opacity-50', 'cursor-not-allowed');
  });
}

let lastViolationAt = 0;
function recordViolation(reason) {
  if (!state.examStarted || state.submitted || suiteState.view !== 'cbt') return;
  const now = Date.now();
  if (now - lastViolationAt < 1200) return;
  lastViolationAt = now;

  state.violations = (state.violations || 0) + 1;
  document.getElementById('hdr-violations').textContent = `${state.violations}/3`;
  document.getElementById('violation-count-badge').textContent = state.violations;
  saveState();

  if (state.autoSubmitViolations && state.violations >= 3) {
    document.getElementById('lockdown-violation-overlay').classList.add('hidden');
    state.submitted = true;
    state.examStarted = false;
    exitFullscreenSafe();
    saveState();
    switchView('analysis');
    showToast('Exam auto-submitted after 3 window/tab violations.');
    return;
  }

  document.getElementById('violation-msg').textContent =
    `${reason}. Staying inside the exam window is mandatory. Further switches may auto-submit your test.`;
  document.getElementById('lockdown-violation-overlay').classList.remove('hidden');
}

document.getElementById('btn-start-lockdown').addEventListener('click', () => {
  state.autoSubmitViolations = document.getElementById('chk-auto-submit-violations').checked;
  state.examStarted = true;
  state.paused = false;
  saveState();
  enterFullscreen();
  updateLockUI();
});

document.getElementById('btn-start-tests-instead').addEventListener('click', () => {
  document.getElementById('lockdown-start-overlay').classList.add('hidden');
  switchView('tests');
});

document.getElementById('btn-start-omr-instead').addEventListener('click', () => {
  document.getElementById('lockdown-start-overlay').classList.add('hidden');
  switchView('omr');
});

document.getElementById('btn-resume-fullscreen').addEventListener('click', () => {
  document.getElementById('lockdown-violation-overlay').classList.add('hidden');
  enterFullscreen();
});

document.getElementById('btn-fullscreen-toggle').addEventListener('click', () => {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    if (!state.examStarted || state.submitted) exitFullscreenSafe();
    else showToast('Fullscreen is locked during active CBT exam.');
  } else {
    enterFullscreen();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) recordViolation('You switched away from the exam tab/app');
});
window.addEventListener('blur', () => {
  recordViolation('Exam window lost focus');
});
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && state.examStarted && !state.submitted && suiteState.view === 'cbt') {
    recordViolation('You exited Fullscreen mode');
  }
});

document.addEventListener('contextmenu', (e) => {
  if (state.examStarted && !state.submitted && suiteState.view === 'cbt') e.preventDefault();
});
['copy', 'cut', 'paste'].forEach(evt => {
  document.addEventListener(evt, (e) => {
    if (state.examStarted && !state.submitted && suiteState.view === 'cbt') e.preventDefault();
  });
});
document.addEventListener('keydown', (e) => {
  if (!state.examStarted || state.submitted || suiteState.view !== 'cbt') return;
  const k = e.key.toLowerCase();
  if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && ['c','v','x','u','s','p','t','n','w'].includes(k))) {
    e.preventDefault();
    showToast('Shortcut disabled during CBT exam lockdown.');
  }
});

// All extension hooks are registered before the single initial render.
window.startStudy = function () {
  updateHeaderMeta();
  document.dispatchEvent(new Event('sunny-ready'));
  switchView(suiteState.view || 'tests');
  startTimers();
};

// ---- Offline-safe lightweight Chart.js canvas fallback if CDN unavailable ----
if (typeof window.Chart === 'undefined') {
  window.Chart = function(ctx, cfg) {
    this.canvas = ctx && ctx.canvas ? ctx.canvas : ctx;
    this.destroy = function() {};
    try {
      const c = this.canvas;
      if (!c || !c.getContext) return;
      const g = c.getContext('2d');
      const W = c.width = c.parentElement ? Math.max(260, c.parentElement.clientWidth) : 320;
      const H = c.height = c.parentElement ? Math.max(200, c.parentElement.clientHeight) : 220;
      g.clearRect(0, 0, W, H);
      g.font = 'bold 11px system-ui, sans-serif';
      g.fillStyle = '#475569';
      const labels = (cfg && cfg.data && cfg.data.labels) || [];
      const ds = (cfg && cfg.data && cfg.data.datasets && cfg.data.datasets[0]) || {};
      const vals = ds.data || [];
      const maxV = Math.max(1, ...vals.map(v => Math.abs(Number(v) || 0)));
      if (cfg.type === 'doughnut' || cfg.type === 'pie') {
        const total = Math.max(1, vals.reduce((a, b) => a + (Number(b) || 0), 0));
        let ang = -Math.PI / 2;
        const cx = W * 0.35, cy = H * 0.5, r = Math.min(cx, cy) - 18;
        const cols = Array.isArray(ds.backgroundColor) ? ds.backgroundColor : ['#16a34a','#ef4444','#94a3b8','#7c3aed'];
        vals.forEach((v, i) => {
          const sl = ((Number(v) || 0) / total) * Math.PI * 2;
          g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, ang, ang + sl); g.closePath();
          g.fillStyle = cols[i % cols.length]; g.fill();
          ang += sl;
        });
        if (cfg.type === 'doughnut') { g.beginPath(); g.arc(cx, cy, r * 0.54, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); }
        labels.forEach((lb, i) => {
          const ly = 32 + i * 24;
          g.fillStyle = cols[i % cols.length]; g.fillRect(W * 0.65, ly - 9, 12, 12);
          g.fillStyle = '#1e293b'; g.fillText(`${lb}: ${vals[i] || 0}`, W * 0.65 + 18, ly + 1);
        });
      } else {
        const bw = Math.max(14, (W - 60) / Math.max(1, vals.length) - 10);
        const cols = Array.isArray(ds.backgroundColor) ? ds.backgroundColor : ['#4a0b15','#2563eb','#16a34a','#d97706'];
        vals.forEach((v, i) => {
          const x = 36 + i * (bw + 10);
          const bh = ((Number(v) || 0) / maxV) * (H - 58);
          g.fillStyle = cols[i % cols.length];
          g.fillRect(x, H - 30 - bh, bw, bh);
          g.fillStyle = '#0f172a';
          g.fillText(String(v), x + 2, H - 34 - bh);
          g.fillStyle = '#475569';
          g.fillText(String(labels[i] || '').slice(0, 8), x, H - 14);
        });
      }
    } catch (e) {}
  };
}

// ---- JEE Main CBT Corner Palette Drawer wiring ----
(function() {
  function openDrawer() {
    const d = document.getElementById('palette-drawer');
    const b = document.getElementById('palette-backdrop');
    if (d && b) { d.classList.add('open'); b.classList.remove('hidden'); }
  }
  function closeDrawer() {
    const d = document.getElementById('palette-drawer');
    const b = document.getElementById('palette-backdrop');
    if (d && b) { d.classList.remove('open'); b.classList.add('hidden'); }
  }
  document.addEventListener('sunny-ready', () => {
    const btnOpen = document.getElementById('btn-palette-float');
    const btnClose = document.getElementById('btn-close-palette');
    const backdrop = document.getElementById('palette-backdrop');
    const grid = document.getElementById('palette-grid');
    if (btnOpen) btnOpen.addEventListener('click', openDrawer);
    if (btnClose) btnClose.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    if (grid) grid.addEventListener('click', (e) => {
      if (e.target && e.target.closest('button')) closeDrawer();
    });
  });
})();


// ---- Single-Device App Polish: Profile, Stats, Backup/Restore, WakeLock, SW ----
(function() {
  const CAND_KEY = 'afmc_cbt_candidate_name_v1';
  let wakeLock = null;

  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
    } catch (e) {}
  }

  function updateDeviceStats() {
    try {
      const nameEl = document.getElementById('dev-cand-name');
      const savedName = localStorage.getItem(CAND_KEY);
      if (nameEl && savedName) nameEl.textContent = savedName;

      const tmap = suiteState.tests;
      let completed = 0;
      let best = null;
      TEST_IDS.forEach(tid => {
        const st = tmap[tid];
        const t = TESTS[tid];
        if (st && st.submitted && t && t.questions) {
          completed++;
          let score = 0;
          t.questions.forEach(q => {
            const ans = st.responses ? st.responses[q.n] : (st.answers ? st.answers[q.n] : undefined);
            if (ans !== undefined && ans !== null) {
              score += (Number(ans) === Number(q.a)) ? 4 : -1;
            }
          });
          if (best === null || score > best) best = score;
        }
      });
      const statsEl = document.getElementById('dev-stats-line');
      const bestEl = document.getElementById('dev-best-badge');
      if (statsEl) statsEl.textContent = `${completed} / ${TEST_IDS.length} Completed`;
      if (bestEl) bestEl.textContent = best === null ? 'Best: —' : `Best: ${best} / 720`;
    } catch (e) {}
  }

  document.addEventListener('sunny-ready', () => {
    document.addEventListener('sunny-dashboard', updateDeviceStats);

    // Inline name editor (zero native prompts)
    const editBtn = document.getElementById('btn-edit-name');
    const editBar = document.getElementById('name-edit-bar');
    const nameInput = document.getElementById('input-cand-name');
    const saveName = document.getElementById('btn-save-name');
    const cancelName = document.getElementById('btn-cancel-name');
    if (editBtn && editBar && nameInput) {
      editBtn.addEventListener('click', () => {
        nameInput.value = localStorage.getItem(CAND_KEY) || 'AFMC Aspirant';
        editBar.classList.remove('hidden');
        nameInput.focus();
      });
      cancelName.addEventListener('click', () => editBar.classList.add('hidden'));
      saveName.addEventListener('click', () => {
        const val = (nameInput.value || '').trim() || 'AFMC Aspirant';
        localStorage.setItem(CAND_KEY, val);
        const nameEl = document.getElementById('dev-cand-name');
        if (nameEl) nameEl.textContent = val;
        editBar.classList.add('hidden');
        if (typeof showToast === 'function') showToast('Saved name: ' + val);
      });
    }

    // Export JSON Backup
    const expBtn = document.getElementById('btn-export-backup');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        try {
          const payload = {
            app: 'AFMC_NEET_2026_CBT_14',
            exportedAt: new Date().toISOString(),
            candidateName: localStorage.getItem(CAND_KEY) || 'AFMC Aspirant',
            suiteState: JSON.parse(localStorage.getItem(SUITE_STORAGE_KEY) || '{}')
          };
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'AFMC_NEET_CBT_Backup.json';
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          if (typeof showToast === 'function') showToast('Backup downloaded!');
        } catch (e) {
          if (typeof showToast === 'function') showToast('Backup failed.');
        }
      });
    }

    // Restore JSON Backup
    const impInput = document.getElementById('input-import-backup');
    if (impInput) {
      impInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result || '{}'));
            if (data.candidateName) localStorage.setItem(CAND_KEY, data.candidateName);
            if (data.suiteState && typeof data.suiteState === 'object') {
              localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(data.suiteState));
            }
            if (typeof showToast === 'function') showToast('Backup restored! Reloading...');
            setTimeout(() => location.reload(), 650);
          } catch (err) {
            if (typeof showToast === 'function') showToast('Invalid backup JSON file.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });
    }

    // One-tap Reset Test 01
    const r1Btn = document.getElementById('btn-reset-t1');
    if (r1Btn) {
      r1Btn.addEventListener('click', () => {
        try {
          const raw = localStorage.getItem(SUITE_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : { tests: {} };
          if (parsed && parsed.tests && parsed.tests['FTS-01']) {
            delete parsed.tests['FTS-01'];
            localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(parsed));
          }
          if (typeof showToast === 'function') showToast('Test 01 reset! Reloading...');
          setTimeout(() => location.reload(), 500);
        } catch (e) {}
      });
    }

    // Keep screen awake during active CBT
    document.addEventListener('click', () => {
      const cbtSec = document.getElementById('view-cbt');
      if (cbtSec && !cbtSec.classList.contains('hidden')) requestWakeLock();
    });

    // Register Service Worker if opened via http/https localhost
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').then(() => {
        const prepare = () => navigator.serviceWorker.ready.then(reg => reg.active?.postMessage({type:'PREPARE_OFFLINE_SCANS'}));
        navigator.serviceWorker.addEventListener('controllerchange',prepare,{once:true});
        if (navigator.serviceWorker.controller) prepare();
      }).catch(() => {});
    }
  });
})();


// =========================================================================
// NTA CBT v2 UPGRADE: Instructions, Font Controls, Mistake Notebook,
// Offline Revision Vault & All-Tests Analytics
// =========================================================================
(function() {
  const MASTERED_KEY = 'afmc_cbt_mastered_mistakes_v1';
  const VAULT_SAVED_KEY = 'afmc_cbt_vault_saved_v1';
  const FONT_KEY = 'afmc_cbt_qfont_v1';
  const ROLL_KEY = 'afmc_cbt_roll_v1';
  const CAND_KEY = 'afmc_cbt_candidate_name_v1';

  let mistakePracticeMode = false;
  let activeVaultCat = 'ALL';

  function loadJsonSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); }
    catch (e) { return new Set(); }
  }
  function saveJsonSet(key, setObj) {
    try { localStorage.setItem(key, JSON.stringify(Array.from(setObj))); } catch (e) {}
  }

  // ---- Font size control ----
  function applyQFont(px) {
    const clamped = Math.max(13, Math.min(22, px));
    localStorage.setItem(FONT_KEY, String(clamped));
    const qEl = document.getElementById('cbt-q-text');
    const optEl = document.getElementById('cbt-options');
    if (qEl) qEl.style.fontSize = clamped + 'px';
    if (optEl) optEl.style.fontSize = Math.max(12, clamped - 1) + 'px';
  }

  function syncNtaHeader() {
    const cEl = document.getElementById('nta-cand-name');
    const rEl = document.getElementById('nta-roll-no');
    if (cEl) cEl.textContent = localStorage.getItem(CAND_KEY) || 'AFMC Aspirant';
    if (rEl) rEl.textContent = localStorage.getItem(ROLL_KEY) || 'AFMC-2026-0001';
  }

  // ---- Mistake Notebook ----
  function collectMistakes() {
    const mastered = loadJsonSet(MASTERED_KEY);
    const items = [];
    TEST_IDS.forEach(tid => {
      const st = suiteState.tests[tid];
      const t = TESTS[tid];
      if (!st || !st.submitted || !t || !t.questions) return;
      t.questions.forEach(q => {
        const resp = st.responses ? st.responses[q.n] : undefined;
        const isSkipped = resp === undefined || resp === null;
        const isCorrect = !isSkipped && Number(resp) === Number(q.a);
        if (!isCorrect) {
          const uid = `${tid}__Q${q.n}`;
          items.push({
            uid, tid, q, resp,
            type: isSkipped ? 'skipped' : 'wrong',
            mastered: mastered.has(uid)
          });
        }
      });
    });
    return items;
  }

  window.renderMistakesView = function() {
    const listEl = document.getElementById('mistakes-list');
    const badgeEl = document.getElementById('mistake-count-badge');
    const testSel = document.getElementById('mistake-filter-test');
    if (!listEl) return;

    const all = collectMistakes();
    if (badgeEl) badgeEl.textContent = `${all.length} Mistakes`;

    // Populate test dropdown preserving selection
    if (testSel) {
      const prev = testSel.value || 'ALL';
      const subTids = TEST_IDS.filter(tid => suiteState.tests[tid] && suiteState.tests[tid].submitted);
      testSel.innerHTML = '<option value="ALL">All Submitted Tests (' + subTids.length + ')</option>' +
        subTids.map(tid => `<option value="${tid}">${tid}</option>`).join('');
      if (Array.from(testSel.options).some(o => o.value === prev)) testSel.value = prev;
    }

    const fType = (document.getElementById('mistake-filter-type') || {}).value || 'all';
    const fSub = (document.getElementById('mistake-filter-sub') || {}).value || 'ALL';
    const fTest = (testSel || {}).value || 'ALL';
    const fQuery = ((document.getElementById('mistake-search') || {}).value || '').trim().toLowerCase();

    const filtered = all.filter(it => {
      if (fType === 'wrong' && it.type !== 'wrong') return false;
      if (fType === 'skipped' && it.type !== 'skipped') return false;
      if (fType === 'mastered' && !it.mastered) return false;
      if (fSub !== 'ALL' && it.q.s !== fSub) return false;
      if (fTest !== 'ALL' && it.tid !== fTest) return false;
      if (fQuery) {
        const hay = `${it.q.q || ''} ${it.q.c || ''} ${it.q.t || ''} ${it.q.s || ''} ${it.tid}`.toLowerCase();
        if (!hay.includes(fQuery)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-500">
        ${all.length === 0
          ? 'Submit any test first — every wrong &amp; skipped question will automatically appear here in your Mistake Notebook.'
          : 'No mistakes match the selected filter.'}
      </div>`;
      return;
    }

    const cap = 120;
    const shown = filtered.slice(0, cap);
    listEl.innerHTML = shown.map(it => {
      const q = it.q;
      const optsHtml = (q.o || []).map((opt, idx) => {
        const optNum = idx + 1;
        const isAns = optNum === Number(q.a);
        const isMine = !mistakePracticeMode && it.resp !== undefined && Number(it.resp) === optNum;
        let cls = 'border-slate-200 bg-slate-50 text-slate-700';
        if (!mistakePracticeMode) {
          if (isAns) cls = 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
          else if (isMine) cls = 'border-rose-400 bg-rose-50 text-rose-900';
        }
        return `<button type="button" data-prac-uid="${it.uid}" data-prac-opt="${optNum}" data-prac-ans="${q.a}" class="mistake-opt-btn w-full text-left px-3 py-2 rounded-lg border text-xs transition ${cls}">
          <strong>(${optNum})</strong> ${String(opt).replace(/</g,'&lt;')}
        </button>`;
      }).join('');

      const imgHtml = q.img && !document.getElementById('toggle-show-qimg')?.checked ? window.SPText?.scan(q) || '' : (q.img) ? `<sunny-scan data-ref="${q.img}" class="max-h-56 rounded-lg border border-slate-200 bg-white p-1 my-2"></sunny-scan>` : '';
      const solHtml = (!mistakePracticeMode && (q.sol || q.simg))
        ? `<div class="mt-2 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-[11px] text-blue-950 whitespace-pre-line"><strong>Solution:</strong> ${q.simg ? `<sunny-scan data-ref="${q.simg}" alt="Solution" class="max-w-full mt-1 rounded border border-slate-200 bg-white"></sunny-scan>` : String(q.sol).replace(/</g,'&lt;')}</div>`
        : '';

      return `<div class="bg-white rounded-xl border ${it.mastered ? 'border-emerald-300' : 'border-slate-200'} shadow-sm p-4 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-bold">${it.tid} • Q${q.n}</span>
            <span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">${q.s}</span>
            <span class="px-2 py-0.5 rounded ${it.type === 'wrong' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'} font-bold uppercase">${it.type}</span>
            ${q.c ? `<span class="text-slate-500">${q.c}</span>` : ''}
          </div>
          <button type="button" data-master-uid="${it.uid}" class="btn-toggle-master px-2.5 py-1 rounded-md border text-[11px] font-bold ${it.mastered ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}">
            ${it.mastered ? '✓ Mastered' : 'Mark Mastered'}
          </button>
        </div>
        <div class="text-xs sm:text-sm text-slate-900 whitespace-pre-line font-medium">${String(q.q || '').replace(/</g,'&lt;')}</div>
        ${imgHtml}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${optsHtml}</div>
        ${solHtml}
      </div>`;
    }).join('') + (filtered.length > cap ? `<div class="text-center text-xs text-slate-500 py-2">Showing first ${cap} of ${filtered.length} mistakes. Use filters above to narrow down.</div>` : '');

    // Mastered toggle handlers
    listEl.querySelectorAll('.btn-toggle-master').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = loadJsonSet(MASTERED_KEY);
        const uid = btn.dataset.masterUid;
        if (m.has(uid)) m.delete(uid); else m.add(uid);
        saveJsonSet(MASTERED_KEY, m);
        window.renderMistakesView();
      });
    });

    // Practice mode click feedback
    if (mistakePracticeMode) {
      listEl.querySelectorAll('.mistake-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.pracOpt);
          const ans = Number(btn.dataset.pracAns);
          const parent = btn.parentElement;
          parent.querySelectorAll('.mistake-opt-btn').forEach(b => {
            const n = Number(b.dataset.pracOpt);
            b.classList.remove('bg-slate-50','border-slate-200','bg-emerald-50','border-emerald-400','bg-rose-50','border-rose-400');
            if (n === ans) b.classList.add('bg-emerald-50','border-emerald-400','font-semibold');
            else if (n === picked) b.classList.add('bg-rose-50','border-rose-400');
          });
          if (typeof showToast === 'function') showToast(picked === ans ? 'Correct! (+4)' : `Wrong! Correct option is (${ans}).`);
        });
      });
    }
  };

  // ---- Offline Revision Vault ----
  const VAULT_DATA = [
    { id:'p1', cat:'Physics', title:'Kinematics & Projectile Motion', body:'v = u + at | s = ut + ½at² | v² − u² = 2as\nRange R = u²sin(2θ)/g | Max Height H = u²sin²θ/(2g)\nTime of flight T = 2u sinθ / g | H/R = ¼ tanθ' },
    { id:'p2', cat:'Physics', title:'Work, Energy & Power', body:'Work-Energy Theorem: W_net = ΔK = ½m(v² − u²)\nElastic 1D Collision (equal masses): velocities swap.\nPower P = F·v | Vertical circle min speed at bottom: √(5gR), top: √(gR).' },
    { id:'p3', cat:'Physics', title:'Rotational Motion & Rolling', body:'I_ring = MR², I_disc = ½MR², I_solid sphere = ⅖MR², I_hollow sphere = ⅔MR²\nParallel axis: I = I_cm + Md²\nRolling acceleration: a = g sinθ / (1 + I/MR²)' },
    { id:'p4', cat:'Physics', title:'Electrostatics & Capacitors', body:'F = kq₁q₂/r² | E_ring(axis) = kQx/(R²+x²)^(3/2)\nGauss Law: Φ = q_in/ε₀ | Energy density = ½ε₀E²\nCapacitor energy: U = ½CV² = Q²/(2C)' },
    { id:'p5', cat:'Physics', title:'Current Electricity & Magnetism', body:'I = neAv_d | R = ρL/A | Wheatstone balance: P/Q = R/S\nB_wire = μ₀I/(2πr) | B_loop = μ₀I/(2R) | B_solenoid = μ₀nI\nLorentz force: F = q(E + v × B)' },
    { id:'p6', cat:'Physics', title:'Modern Physics & Semiconductors', body:'E = hc/λ ≈ 12400 / λ(Å) eV | λ_dB = h/mv\nPhotoelectric: K_max = hν − Φ₀ = eV₀\nBohr radius r_n = 0.529 n²/Z Å | E_n = −13.6 Z²/n² eV\nHalf-life: T½ = ln2/λ = 0.693/λ' },
    { id:'p7', cat:'Physics', title:'Ray & Wave Optics', body:'Mirror: 1/v + 1/u = 1/f | Lens: 1/v − 1/u = 1/f\nLens maker: 1/f = (μ−1)(1/R₁ − 1/R₂)\nYDSE fringe width β = λD/d | Malus law: I = I₀cos²θ' },
    { id:'c1', cat:'Chemistry', title:'Thermodynamics & Equilibrium', body:'ΔU = q + w | ΔH = ΔU + Δn_g RT\nΔG = ΔH − TΔS = −RT ln K_eq\nHenderson (acid buffer): pH = pKa + log([Salt]/[Acid])' },
    { id:'c2', cat:'Chemistry', title:'Electrochemistry & Nernst', body:'E_cell = E°_cell − (0.0591/n) log Q  (at 298 K)\nΔG° = −nFE°_cell | Faraday: m = (M·I·t)/(nF)\nKohlrausch: Λ°_m = ν₊λ°₊ + ν₋λ°₋' },
    { id:'c3', cat:'Chemistry', title:'Chemical Kinetics', body:'Zero order: t½ = [A]₀/(2k) | First order: k = (2.303/t) log([A]₀/[A])\nFirst order t½ = 0.693/k (independent of [A]₀)\nArrhenius: log(k₂/k₁) = (E_a / 2.303R)(1/T₁ − 1/T₂)' },
    { id:'c4', cat:'Chemistry', title:'Organic Named Reactions Cheat', body:'Aldol: α-H aldehyde/ketone → β-hydroxy carbonyl\nCannizzaro: No α-H (HCHO, PhCHO) → acid salt + alcohol\nReimer-Tiemann: Phenol + CHCl₃/NaOH → salicylaldehyde\nKolbe: Phenol + CO₂/NaOH → salicylic acid' },
    { id:'c5', cat:'Chemistry', title:'Periodic & Bonding Quick Facts', body:'Ionization energy: Be > B, N > O (half/full subshell stability)\nElectronegativity: F > O > N ≈ Cl\nBond order (MOT): N₂ = 3, O₂ = 2, O₂⁺ = 2.5, O₂⁻ = 1.5, O₂²⁻ = 1\nVSEPR: SF₄ see-saw, ClF₃ T-shaped, XeF₄ square planar' },
    { id:'c6', cat:'Chemistry', title:'Coordination Compounds', body:'CFSE high-spin d⁵ = 0 | Strong field ligands: CN⁻, CO, NO₂⁻, en, NH₃\nMagnetic moment μ = √(n(n+2)) BM\nPrimary valency = oxidation state; Secondary = coordination number' },
    { id:'b1', cat:'Botany', title:'Cell Division & Mitosis/Meiosis', body:'Prophase I stages: Leptotene → Zygotene (synapsis) → Pachytene (crossing over, recombinase) → Diplotene (chiasmata) → Diakinesis (terminalisation).\nDNA content doubles in S phase; chromosome number stays same.' },
    { id:'b2', cat:'Botany', title:'Photosynthesis & Respiration', body:'C₄ plants: Kranz anatomy, PEPcase in mesophyll, RuBisCO in bundle sheath, zero photorespiration.\nATP yield: Glycolysis (2 net), Krebs/ETC (38 total theoretical).\nRQ: Carbohydrates = 1, Fats ≈ 0.7, Proteins ≈ 0.9.' },
    { id:'b3', cat:'Botany', title:'Molecular Basis of Inheritance', body:'DNA replication: semi-conservative, 5′→3′ direction, Okazaki fragments on lagging strand.\nLac operon: i (repressor), p (promoter), o (operator), z (β-gal), y (permease), a (transacetylase).\nStart codon: AUG (Met); Stop codons: UAA, UAG, UGA.' },
    { id:'b4', cat:'Botany', title:'Plant Growth Regulators (PGRs)', body:'Auxin: apical dominance, rooting. Gibberellin: bolting, malting.\nCytokinin: cell division, delays senescence.\nEthylene: fruit ripening, horizontal growth. ABA: stress hormone, stomatal closure.' },
    { id:'z1', cat:'Zoology', title:'Human Physiology High-Yield', body:'ECG: P (atrial depol), QRS (ventricular depol), T (ventricular repol).\nCardiac Output = Stroke Vol (~70 mL) × HR (~72/min) ≈ 5 L/min.\nO₂-Hb curve shifts RIGHT with ↑pCO₂, ↑H⁺, ↑Temp, ↑2,3-BPG (Bohr effect).' },
    { id:'z2', cat:'Zoology', title:'Biotechnology Essentials', body:'EcoRI cuts: 5′-G|AATTC-3′ (sticky ends).\nPCR steps: Denaturation (94°C) → Annealing → Extension (Taq polymerase).\npBR322 markers: ampR (PstI, PvuI) & tetR (BamHI, SalI).' },
    { id:'z3', cat:'Zoology', title:'Human Reproduction & Embryology', body:'LH surge triggers ovulation (Day 14).\nCapacitation occurs in female genital tract; cortical reaction prevents polyspermy.\nhCG, hPL, relaxin produced in pregnancy.' },
    { id:'z4', cat:'Zoology', title:'Immunology & Diseases', body:'IgA (colostrum), IgG (crosses placenta), IgE (allergy), IgM (pentamer).\nELISA based on antigen-antibody interaction.\nWidal test → Typhoid; Mantoux → TB.' },
    { id:'s1', cat:'Strategy', title:'AFMC Pune Target & Time Split', body:'Target Score: 650+ / 720 (safe AFMC boys/girls cutoffs trend around 620–650+ depending on year).\nIdeal 180-min split: Bio (45 min) → Chem (50 min) → Physics (70 min) → Review/Bubbling buffer (15 min).' },
    { id:'s2', cat:'Strategy', title:'Negative Marking Control Rule', body:'Skip if 0 options eliminated. If 2 options eliminated (50-50): EV = 0.5(+4) + 0.5(−1) = +1.5 (worth attempting carefully).\nAim for 90%+ accuracy in Biology & Inorganic/Organic Chemistry.' }
  ];

  window.renderVaultView = function() {
    const grid = document.getElementById('vault-grid');
    const savedBadge = document.getElementById('vault-saved-badge');
    if (!grid) return;
    const saved = loadJsonSet(VAULT_SAVED_KEY);
    if (savedBadge) savedBadge.textContent = `${saved.size} Bookmarked`;
    const q = ((document.getElementById('vault-search') || {}).value || '').trim().toLowerCase();

    const filtered = VAULT_DATA.filter(c => {
      if (activeVaultCat === 'SAVED' && !saved.has(c.id)) return false;
      if (activeVaultCat !== 'ALL' && activeVaultCat !== 'SAVED' && c.cat !== activeVaultCat) return false;
      if (q && !(c.title + ' ' + c.body + ' ' + c.cat).toLowerCase().includes(q)) return false;
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="col-span-2 bg-white rounded-xl border border-slate-200 p-6 text-center text-xs text-slate-500">No revision cards match this filter.</div>';
      return;
    }

    grid.innerHTML = filtered.map(c => {
      const isSaved = saved.has(c.id);
      return `<div class="vault-card ${isSaved ? 'saved' : ''}">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">${c.cat}</span>
            <h3 class="text-sm font-extrabold text-slate-900">${c.title}</h3>
          </div>
          <button type="button" data-vid="${c.id}" class="btn-vault-save text-base px-1.5" title="Bookmark">${isSaved ? '★' : '☆'}</button>
        </div>
        <div class="text-xs text-slate-700 whitespace-pre-line leading-relaxed font-medium">${c.body}</div>
      </div>`;
    }).join('');

    grid.querySelectorAll('.btn-vault-save').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = loadJsonSet(VAULT_SAVED_KEY);
        const id = btn.dataset.vid;
        if (s.has(id)) s.delete(id); else s.add(id);
        saveJsonSet(VAULT_SAVED_KEY, s);
        window.renderVaultView();
      });
    });
  };

  // ---- All-Tests Performance & Trend Analytics ----
  window.renderProgressView = function() {
    const kpiEl = document.getElementById('progress-kpis');
    const subBars = document.getElementById('progress-sub-bars');
    const tbody = document.getElementById('progress-table-body');
    const canvas = document.getElementById('canvas-score-trend');
    if (!kpiEl || !tbody) return;

    const rows = [];
    const subTotals = {
      Physics: { c: 0, w: 0 }, Chemistry: { c: 0, w: 0 },
      Botany: { c: 0, w: 0 }, Zoology: { c: 0, w: 0 }
    };
    let totTime = 0, totTimeQs = 0;

    TEST_IDS.forEach(tid => {
      const st = suiteState.tests[tid];
      const t = TESTS[tid];
      if (!st || !st.submitted || !t || !t.questions) return;
      let c = 0, w = 0, s = 0, tSpent = 0;
      t.questions.forEach(q => {
        const r = st.responses ? st.responses[q.n] : undefined;
        const qt = (st.timeSpent && st.timeSpent[q.n]) ? Number(st.timeSpent[q.n]) : 0;
        tSpent += qt;
        if (qt > 0) { totTime += qt; totTimeQs++; }
        if (r === undefined || r === null) s++;
        else if (Number(r) === Number(q.a)) { c++; if (subTotals[q.s]) subTotals[q.s].c++; }
        else { w++; if (subTotals[q.s]) subTotals[q.s].w++; }
      });
      const score = c * 4 - w;
      const att = c + w;
      rows.push({
        tid, score, c, w, s,
        acc: att ? (c / att * 100) : 0,
        avgT: t.questions.length ? (tSpent / t.questions.length) : 0
      });
    });

    const best = rows.length ? Math.max(...rows.map(r => r.score)) : null;
    const avgScore = rows.length ? Math.round(rows.reduce((a, b) => a + b.score, 0) / rows.length) : null;
    const avgTimeQ = totTimeQs ? Math.round(totTime / totTimeQs) : null;

    kpiEl.innerHTML = [
      ['Submitted Tests', `${rows.length} / ${TEST_IDS.length}`, 'bg-slate-900 text-white'],
      ['Best Score', best === null ? '—' : `${best} / 720`, 'bg-emerald-50 text-emerald-900 border border-emerald-200'],
      ['Average Score', avgScore === null ? '—' : `${avgScore} / 720`, 'bg-amber-50 text-amber-900 border border-amber-200'],
      ['Avg Time / Q', avgTimeQ === null ? '—' : `${avgTimeQ}s`, 'bg-blue-50 text-blue-900 border border-blue-200']
    ].map(([lbl, val, cls]) => `<div class="rounded-xl p-3.5 shadow-sm ${cls}">
      <div class="text-[10px] uppercase tracking-wider opacity-75 font-bold">${lbl}</div>
      <div class="text-xl font-extrabold mt-0.5">${val}</div>
    </div>`).join('');

    if (subBars) {
      const colors = { Physics: '#2563eb', Chemistry: '#d97706', Botany: '#16a34a', Zoology: '#7c3aed' };
      subBars.innerHTML = Object.entries(subTotals).map(([sub, d]) => {
        const att = d.c + d.w;
        const pct = att ? Math.round(d.c / att * 100) : 0;
        return `<div>
          <div class="flex justify-between font-bold text-slate-700 mb-1"><span>${sub}</span><span>${att ? pct + '% (' + d.c + '/' + att + ')' : 'No attempts yet'}</span></div>
          <div class="w-full h-3 rounded-full bg-slate-100 overflow-hidden"><div style="width:${pct}%;background:${colors[sub]};height:100%;border-radius:9999px;transition:width 0.3s;"></div></div>
        </div>`;
      }).join('');
    }

    tbody.innerHTML = rows.length
      ? rows.map(r => `<tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-bold text-slate-900">${r.tid}</td>
          <td class="px-3 py-2 font-extrabold text-emerald-700">${r.score}</td>
          <td class="px-3 py-2">${r.c}</td>
          <td class="px-3 py-2 text-rose-600">${r.w}</td>
          <td class="px-3 py-2 text-slate-500">${r.s}</td>
          <td class="px-3 py-2 font-semibold">${r.acc.toFixed(1)}%</td>
          <td class="px-3 py-2 font-mono">${r.avgT.toFixed(0)}s</td>
        </tr>`).join('')
      : '<tr><td colspan="7" class="px-3 py-6 text-center text-slate-500">Submit at least one test to see your live analytics table and score-trend graph.</td></tr>';

    // Offline Canvas Score Trend Graph
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, W, H);

      if (!rows.length) {
        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Score trend appears after your first submitted test', W / 2, H / 2);
        return;
      }

      const padL = 44, padR = 20, padT = 20, padB = 34;
      const gW = W - padL - padR, gH = H - padT - padB;
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
      [0, 180, 360, 540, 720].forEach(val => {
        const y = padT + gH - (val / 720) * gH;
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = '#64748b'; ctx.font = '10px system-ui'; ctx.textAlign = 'right';
        ctx.fillText(String(val), padL - 6, y + 3);
      });

      const step = rows.length > 1 ? gW / (rows.length - 1) : 0;
      ctx.strokeStyle = '#4a0b15'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      rows.forEach((r, i) => {
        const x = rows.length > 1 ? padL + i * step : padL + gW / 2;
        const y = padT + gH - (Math.max(0, r.score) / 720) * gH;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();

      rows.forEach((r, i) => {
        const x = rows.length > 1 ? padL + i * step : padL + gW / 2;
        const y = padT + gH - (Math.max(0, r.score) / 720) * gH;
        ctx.fillStyle = '#d4af37'; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4a0b15'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center';
        ctx.fillText(String(r.score), x, Math.max(12, y - 9));
        ctx.fillStyle = '#475569'; ctx.font = '9px system-ui';
        ctx.fillText(r.tid.replace('PRENEET-','PN'), x, H - 12);
      });
    }
  };

  // ---- Wire up listeners ----
  document.addEventListener('sunny-ready', () => {
    syncNtaHeader();
    applyQFont(parseInt(localStorage.getItem(FONT_KEY) || '15', 10));

    // New tab listeners
    const bindTab = (id, view) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => switchView(view));
    };
    bindTab('tab-mistakes', 'mistakes');
    bindTab('tab-vault', 'vault');
    bindTab('tab-spoken', 'spoken');
    bindTab('tab-progress', 'progress');

    // Save & Mark for Review button (NTA authentic)
    const smBtn = document.getElementById('btn-save-mark');
    if (smBtn) {
      smBtn.addEventListener('click', () => {
        if (state.responses[state.currentQ] === undefined) {
          if (typeof showToast === 'function') showToast('Select an option first for Save & Mark for Review.');
          return;
        }
        state.status[state.currentQ] = 'answered-marked';
        saveState();
        moveRelative(1);
      });
    }

    const nextNav = document.getElementById('btn-next-nav');
    if (nextNav) nextNav.addEventListener('click', () => moveRelative(1));

    // Font buttons
    const fDec = document.getElementById('btn-font-dec');
    const fRst = document.getElementById('btn-font-rst');
    const fInc = document.getElementById('btn-font-inc');
    if (fDec) fDec.addEventListener('click', () => applyQFont(parseInt(localStorage.getItem(FONT_KEY) || '15', 10) - 1));
    if (fRst) fRst.addEventListener('click', () => applyQFont(15));
    if (fInc) fInc.addEventListener('click', () => applyQFont(parseInt(localStorage.getItem(FONT_KEY) || '15', 10) + 1));

    // Sync candidate name when saved
    const saveName = document.getElementById('btn-save-name');
    if (saveName) saveName.addEventListener('click', () => setTimeout(syncNtaHeader, 50));

    // NTA Instructions modal
    const instOv = document.getElementById('nta-instructions-overlay');
    const openInst = document.getElementById('btn-open-instructions');
    const closeInst = document.getElementById('btn-close-nta-inst');
    const proceedInst = document.getElementById('btn-nta-proceed');
    const chkInst = document.getElementById('nta-declare-chk');
    if (openInst && instOv) openInst.addEventListener('click', () => instOv.classList.remove('hidden'));
    if (closeInst && instOv) closeInst.addEventListener('click', () => instOv.classList.add('hidden'));
    if (proceedInst && instOv) {
      proceedInst.addEventListener('click', () => {
        if (chkInst && !chkInst.checked) {
          if (typeof showToast === 'function') showToast('Please check the declaration box first.');
          return;
        }
        instOv.classList.add('hidden');
      });
    }

    // Mistake filters & practice toggle
    ['mistake-filter-type', 'mistake-filter-sub', 'mistake-filter-test'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', window.renderMistakesView);
    });
    const mSearch = document.getElementById('mistake-search');
    if (mSearch) mSearch.addEventListener('input', window.renderMistakesView);
    const mPrac = document.getElementById('btn-mistake-quiz-toggle');
    if (mPrac) {
      mPrac.addEventListener('click', () => {
        mistakePracticeMode = !mistakePracticeMode;
        mPrac.textContent = mistakePracticeMode ? 'Practice Mode: ON' : 'Practice Mode: OFF';
        mPrac.classList.toggle('bg-emerald-700', mistakePracticeMode);
        window.renderMistakesView();
      });
    }

    // Vault tabs & search
    document.querySelectorAll('.vault-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeVaultCat = btn.dataset.vcat;
        document.querySelectorAll('.vault-tab').forEach(b => {
          b.className = b === btn
            ? 'vault-tab px-3 py-1.5 rounded-lg bg-[#4a0b15] text-amber-200 font-bold'
            : 'vault-tab px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold';
        });
        window.renderVaultView();
      });
    });
    const vSearch = document.getElementById('vault-search');
    if (vSearch) vSearch.addEventListener('input', window.renderVaultView);
  });
})();


// =========================================================================
// v3 UPGRADE: Dark Mode, Tablet Scratchpad, Custom Mini-Test Generator,
// Keyboard Shortcuts & Glitch Safeguards
// =========================================================================
(function() {
  const DARK_KEY = 'afmc_cbt_dark_v1';

  // ---- Dark Mode ----
  function applyDarkMode(on) {
    document.body.classList.toggle('dark-mode', !!on);
    const btn = document.getElementById('btn-dark-mode');
    if (btn) btn.textContent = on ? '☀️' : '🌙';
    try { localStorage.setItem(DARK_KEY, on ? '1' : '0'); } catch (e) {}
  }

  // ---- Scratchpad Canvas ----
  let sCanvas, sCtx, sDrawing = false, sColor = '#0f172a', sEraser = false, sSize = 3;
  const sUndoStacks = {};
  const sSavedPages = {};

  function getScratchKey() {
    try { return `${suiteState.activeTestId}__Q${state.currentQ}`; }
    catch (e) { return 'default'; }
  }

  function resizeScratchCanvas() {
    if (!sCanvas) return;
    const rect = sCanvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const prev = sCanvas.toDataURL();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sCanvas.width = Math.round(rect.width * dpr);
    sCanvas.height = Math.round(rect.height * dpr);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sCtx.lineCap = 'round';
    sCtx.lineJoin = 'round';
    const key = getScratchKey();
    const srcImg = sSavedPages[key] || prev;
    if (srcImg && srcImg.startsWith('data:image')) {
      const img = new Image();
      img.onload = () => sCtx.drawImage(img, 0, 0, rect.width, rect.height);
      img.src = srcImg;
    }
  }

  function loadScratchForCurrentQ() {
    if (!sCanvas || !sCtx) return;
    const lbl = document.getElementById('scratch-q-lbl');
    if (lbl) lbl.textContent = `Q${state.currentQ} (${suiteState.activeTestId})`;
    const rect = sCanvas.getBoundingClientRect();
    if (rect.width < 10) return;
    sCtx.clearRect(0, 0, rect.width, rect.height);
    const data = sSavedPages[getScratchKey()];
    if (data) {
      const img = new Image();
      img.onload = () => sCtx.drawImage(img, 0, 0, rect.width, rect.height);
      img.src = data;
    }
  }

  function saveScratchSnapshot() {
    if (!sCanvas) return;
    const key = getScratchKey();
    sSavedPages[key] = sCanvas.toDataURL();
  }

  function pushUndo() {
    if (!sCanvas) return;
    const key = getScratchKey();
    if (!sUndoStacks[key]) sUndoStacks[key] = [];
    sUndoStacks[key].push(sCanvas.toDataURL());
    if (sUndoStacks[key].length > 15) sUndoStacks[key].shift();
  }

  window.openScratchpad = function() {
    const d = document.getElementById('scratch-drawer');
    if (!d) return;
    d.classList.add('open');
    setTimeout(() => { resizeScratchCanvas(); loadScratchForCurrentQ(); }, 60);
  };
  window.closeScratchpad = function() {
    const d = document.getElementById('scratch-drawer');
    if (d) d.classList.remove('open');
  };

  // ---- Custom Mini-Test Generator (PCB 4,605 Pool + Smart Rotation & Wrong Repeat) ----
  const MINI_STORE_KEY = 'pcb_mini_tracker_v1';
  let miniQs = [];
  let miniAns = {};
  let miniTimer = null;
  let miniSecLeft = 0;
  let miniSubmitted = false;

  function loadMiniTracker() {
    try {
      const raw = localStorage.getItem(MINI_STORE_KEY);
      if (!raw) return { seen: {}, wrong: {}, correct: {} };
      const parsed = JSON.parse(raw);
      return {
        seen: parsed.seen || {},
        wrong: parsed.wrong || {},
        correct: parsed.correct || {}
      };
    } catch (e) {
      return { seen: {}, wrong: {}, correct: {} };
    }
  }

  function saveMiniTracker(tr) {
    try {
      localStorage.setItem(MINI_STORE_KEY, JSON.stringify(tr));
    } catch (e) {}
  }

  function getMiniQKey(tid, q) {
    return `${tid}#${q.n}`;
  }

  function getPcbPyqIds() {
    return TEST_IDS.filter(tid =>
      tid.startsWith('PHY-PYQ-') || tid.startsWith('CHEM-PYQ-') || tid.startsWith('BIO-PYQ-')
    );
  }

  function matchesMiniSubject(q, sub) {
    if (sub === 'ALL') return true;
    if (sub === 'Biology') return q.s === 'Botany' || q.s === 'Zoology' || q.s === 'Biology';
    return q.s === sub;
  }

  function updateMiniStatsUI() {
    const pyqIds = getPcbPyqIds();
    const tr = loadMiniTracker();
    let total = 0, seen = 0, correct = 0, wrong = 0;
    pyqIds.forEach(tid => {
      ((TESTS[tid] && TESTS[tid].questions) || []).forEach(q => {
        total++;
        const k = getMiniQKey(tid, q);
        if (tr.wrong[k]) wrong++;
        else if (tr.correct[k]) correct++;
        if (tr.seen[k]) seen++;
      });
    });
    const unseen = Math.max(0, total - seen);
    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val.toLocaleString(); };
    setEl('mini-stat-total', total);
    setEl('mini-stat-unseen', unseen);
    setEl('mini-stat-correct', correct);
    setEl('mini-stat-wrong', wrong);
  }

  function shuffleArr(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  window.initMiniTestView = function() {
    const srcSel = document.getElementById('mini-source');
    if (!srcSel) return;
    const pyqIds = getPcbPyqIds();
    const totalQs = pyqIds.reduce((sum, tid) => sum + ((TESTS[tid] && TESTS[tid].questions) ? TESTS[tid].questions.length : 0), 0);
    srcSel.innerHTML = '';

    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = `All PCB PYQs (${pyqIds.length} Chapters, ${totalQs.toLocaleString()} Qs)`;
    srcSel.appendChild(allOpt);

    const wrongOpt = document.createElement('option');
    wrongOpt.value = 'WRONG_ONLY';
    wrongOpt.textContent = 'Only Wrong Questions (Repeat Practice)';
    srcSel.appendChild(wrongOpt);

    pyqIds.forEach(tid => {
      const opt = document.createElement('option');
      opt.value = tid;
      const t = TESTS[tid];
      const chName = (t.chapters && (
        (t.chapters.Physics && t.chapters.Physics[0]) ||
        (t.chapters.Chemistry && t.chapters.Chemistry[0]) ||
        (t.chapters.Biology && t.chapters.Biology[0])
      )) || tid;
      opt.textContent = `${tid} — ${chName} (${(t.questions || []).length} Qs)`;
      srcSel.appendChild(opt);
    });

    const resetBtn = document.getElementById('btn-mini-reset-progress');
    if (resetBtn && !resetBtn.__bound) {
      resetBtn.__bound = true;
      resetBtn.addEventListener('click', () => {
        if (!confirm('Reset all Mini-Test progress (seen, mastered & wrong queue)?')) return;
        saveMiniTracker({ seen: {}, wrong: {}, correct: {} });
        updateMiniStatsUI();
        if (typeof showToast === 'function') showToast('Mini-Test progress reset.');
      });
    }
    updateMiniStatsUI();
  };

  function stopMiniTimer() {
    if (miniTimer) { clearInterval(miniTimer); miniTimer = null; }
  }

  function updateMiniTimerUI() {
    const b = document.getElementById('mini-timer-badge');
    if (!b) return;
    const m = Math.floor(miniSecLeft / 60);
    const s = miniSecLeft % 60;
    b.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }

  function recordMiniAnswer(item, picked) {
    if (picked === undefined) return;
    const ans = Number(item.q.a);
    const k = getMiniQKey(item.tid, item.q);
    const tr = loadMiniTracker();
    tr.seen[k] = 1;
    if (ans >= 1 && ans <= 4) {
      if (Number(picked) === ans) {
        tr.correct[k] = 1;
        delete tr.wrong[k];
      } else {
        tr.wrong[k] = (tr.wrong[k] || 0) + 1;
        delete tr.correct[k];
      }
    }
    saveMiniTracker(tr);
    updateMiniStatsUI();
  }

  function renderMiniQuestions() {
    const area = document.getElementById('mini-active-area');
    if (!area) return;
    const instant = !!(document.getElementById('mini-instant-chk') || {}).checked;
    area.innerHTML = miniQs.map((item, idx) => {
      const q = item.q;
      const ansNum = Number(q.a);
      const hasKey = ansNum >= 1 && ansNum <= 4;
      const picked = miniAns[idx];
      const reveal = miniSubmitted || (instant && picked !== undefined);
      const opts = (q.o || []).map((oTxt, oi) => {
        const num = oi + 1;
        let cls = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400';
        if (reveal && hasKey) {
          if (num === ansNum) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
          else if (picked === num) cls = 'border-rose-500 bg-rose-50 text-rose-900 font-semibold';
        } else if (picked === num) {
          cls = 'border-blue-600 bg-blue-100 text-blue-950 font-bold';
        }
        return `<button type="button" data-mi="${idx}" data-opt="${num}" class="mini-opt w-full text-left px-3 py-2 rounded-lg border text-xs transition ${cls}"><strong>(${num})</strong> ${String(oTxt).replace(/</g,'&lt;')}</button>`;
      }).join('');
      const repeatBadge = item.isRepeat
        ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-300 font-bold">Repeat (Wrong)</span>`
        : '';
      const noKeyBadge = !hasKey && reveal
        ? `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-300 font-semibold">No Key in PDF</span>`
        : '';
      const imgHtml = q.img && !document.getElementById('toggle-show-qimg')?.checked ? window.SPText?.scan(q) || '' : (q.img) ? `<sunny-scan data-ref="${q.img}" class="mini-q-img max-h-64 rounded-lg border border-slate-200 bg-white p-1 my-2"></sunny-scan>` : '';
      const solHtml = (reveal && hasKey && (q.sol || q.simg))
        ? `<div class="mt-2 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-[11px] text-blue-950 whitespace-pre-line"><strong>Solution:</strong> ${q.simg ? `<sunny-scan data-ref="${q.simg}" alt="Solution" class="max-w-full mt-1 rounded border border-slate-200 bg-white"></sunny-scan>` : String(q.sol).replace(/</g,'&lt;')}</div>`
        : '';
      return `<div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-2">
        <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-bold">Q${idx+1}</span>
          <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold">${item.tid} • #${q.n}</span>
          <span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">${q.s}</span>
          ${q.c ? `<span class="text-slate-500">${q.c}</span>` : ''}
          ${repeatBadge}
          ${noKeyBadge}
        </div>
        <div class="text-xs sm:text-sm text-slate-900 font-medium whitespace-pre-line">${String(q.q || '').replace(/</g,'&lt;')}</div>
        ${imgHtml}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${opts}</div>
        ${solHtml}
      </div>`;
    }).join('') + (!miniSubmitted
      ? `<div class="flex justify-end pt-2"><button id="btn-submit-mini" type="button" class="px-6 py-2.5 rounded-lg bg-[#4a0b15] hover:bg-[#66111f] text-amber-200 text-xs font-extrabold uppercase tracking-wide shadow">Submit Mini-Test</button></div>`
      : '');

    area.querySelectorAll('.mini-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (miniSubmitted) return;
        const mi = Number(btn.dataset.mi);
        const opt = Number(btn.dataset.opt);
        miniAns[mi] = (miniAns[mi] === opt) ? undefined : opt;
        if (instant && miniAns[mi] !== undefined) {
          recordMiniAnswer(miniQs[mi], miniAns[mi]);
        }
        renderMiniQuestions();
      });
    });
    const subBtn = document.getElementById('btn-submit-mini');
    if (subBtn) subBtn.addEventListener('click', finishMiniTest);
  }

  function finishMiniTest() {
    if (miniSubmitted) return;
    miniSubmitted = true;
    stopMiniTimer();
    const tr = loadMiniTracker();
    let c = 0, w = 0, s = 0, unkeyed = 0;
    miniQs.forEach((item, idx) => {
      const p = miniAns[idx];
      const ansNum = Number(item.q.a);
      const hasKey = ansNum >= 1 && ansNum <= 4;
      const k = getMiniQKey(item.tid, item.q);
      if (p === undefined) {
        s++;
      } else if (!hasKey) {
        unkeyed++;
        tr.seen[k] = 1;
      } else if (Number(p) === ansNum) {
        c++;
        tr.seen[k] = 1;
        tr.correct[k] = 1;
        delete tr.wrong[k];
      } else {
        w++;
        tr.seen[k] = 1;
        tr.wrong[k] = (tr.wrong[k] || 0) + 1;
        delete tr.correct[k];
      }
    });
    saveMiniTracker(tr);
    updateMiniStatsUI();

    const scoredCount = miniQs.length - unkeyed;
    const score = c * 4 - w;
    const maxScore = scoredCount * 4;
    const acc = (c + w) ? ((c / (c + w)) * 100).toFixed(1) : '0.0';
    const rc = document.getElementById('mini-result-card');
    if (rc) {
      rc.classList.remove('hidden');
      rc.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-xs font-bold uppercase text-emerald-700">Mini-Test Completed</div>
          <div class="text-2xl font-extrabold text-slate-900 mt-0.5">${score} / ${maxScore}</div>
          <div class="text-xs text-slate-600 mt-1">Correct: <strong>${c}</strong> &bull; Wrong (Queued to Repeat): <strong class="text-rose-600">${w}</strong> &bull; Skipped: <strong>${s}</strong> &bull; Accuracy: <strong>${acc}%</strong>${unkeyed ? ` &bull; Unkeyed: ${unkeyed}` : ''}</div>
        </div>
        <button id="btn-mini-new" type="button" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Next Alternative Mini-Test</button>
      </div>`;
      const nb = document.getElementById('btn-mini-new');
      if (nb) nb.addEventListener('click', () => {
        rc.classList.add('hidden');
        document.getElementById('mini-active-area').classList.add('hidden');
        document.getElementById('mini-timer-badge').classList.add('hidden');
        document.getElementById('mini-setup-card').classList.remove('hidden');
        updateMiniStatsUI();
      });
    }
    renderMiniQuestions();
    if (typeof showToast === 'function') showToast(`Mini-Test done! ${w} wrong Qs saved to repeat.`);
  }

  function startMiniTest() {
    const sub = (document.getElementById('mini-sub') || {}).value || 'ALL';
    const count = parseInt((document.getElementById('mini-count') || {}).value || '20', 10);
    const src = (document.getElementById('mini-source') || {}).value || 'ALL';
    const kw = ((document.getElementById('mini-keyword') || {}).value || '').trim().toLowerCase();
    const repeatWrong = !!(document.getElementById('mini-wrong-repeat-chk') || {}).checked;

    const tr = loadMiniTracker();
    const wrongPool = [];
    const unseenPool = [];
    const seenCorrectPool = [];
    const pyqIds = getPcbPyqIds();

    pyqIds.forEach(tid => {
      if (src !== 'ALL' && src !== 'WRONG_ONLY' && tid !== src) return;
      ((TESTS[tid] && TESTS[tid].questions) || []).forEach(q => {
        if (!matchesMiniSubject(q, sub)) return;
        if (kw) {
          const hay = `${q.q || ''} ${q.c || ''} ${q.t || ''}`.toLowerCase();
          if (!hay.includes(kw)) return;
        }
        const k = getMiniQKey(tid, q);
        if (tr.wrong[k]) {
          wrongPool.push({ tid, q, isRepeat: true });
        } else if (!tr.seen[k]) {
          unseenPool.push({ tid, q, isRepeat: false });
        } else {
          seenCorrectPool.push({ tid, q, isRepeat: false });
        }
      });
    });

    let selected = [];
    if (src === 'WRONG_ONLY') {
      if (!wrongPool.length) {
        if (typeof showToast === 'function') showToast('No wrong questions in repeat queue yet!');
        return;
      }
      shuffleArr(wrongPool);
      selected = wrongPool.slice(0, Math.min(count, wrongPool.length));
    } else {
      shuffleArr(wrongPool);
      shuffleArr(unseenPool);
      shuffleArr(seenCorrectPool);

      // 1. Prioritize wrong questions (up to 40% of the quiz) if Auto-Repeat is ON
      if (repeatWrong && wrongPool.length) {
        const wrongQuota = Math.max(1, Math.min(wrongPool.length, Math.round(count * 0.4)));
        selected.push(...wrongPool.slice(0, wrongQuota));
      }

      // 2. Fill remaining slots with fresh unseen alternative questions
      const needUnseen = count - selected.length;
      if (needUnseen > 0) {
        selected.push(...unseenPool.slice(0, needUnseen));
      }

      // 3. If unseen ran out, fill with remaining wrong questions, then recycle seen-correct
      if (selected.length < count && repeatWrong && wrongPool.length > selected.filter(x => x.isRepeat).length) {
        const usedKeys = new Set(selected.map(x => getMiniQKey(x.tid, x.q)));
        for (const item of wrongPool) {
          if (selected.length >= count) break;
          if (!usedKeys.has(getMiniQKey(item.tid, item.q))) {
            selected.push(item);
            usedKeys.add(getMiniQKey(item.tid, item.q));
          }
        }
      }
      if (selected.length < count && seenCorrectPool.length) {
        // Auto-cycle: reset seen flag for mastered questions in this filter when exhausted
        const needMore = count - selected.length;
        selected.push(...seenCorrectPool.slice(0, needMore));
        if (unseenPool.length === 0) {
          if (typeof showToast === 'function') showToast('All questions in this filter completed — cycling fresh set!');
        }
      }

      if (!selected.length) {
        if (typeof showToast === 'function') showToast('No matching questions found. Try clearing keyword.');
        return;
      }

      shuffleArr(selected);
    }

    miniQs = selected;
    miniAns = {};
    miniSubmitted = false;
    miniSecLeft = miniQs.length * 60;
    stopMiniTimer();
    const tb = document.getElementById('mini-timer-badge');
    if (tb) tb.classList.remove('hidden');
    updateMiniTimerUI();
    miniTimer = setInterval(() => {
      miniSecLeft--;
      updateMiniTimerUI();
      if (miniSecLeft <= 0) finishMiniTest();
    }, 1000);

    document.getElementById('mini-setup-card').classList.add('hidden');
    document.getElementById('mini-result-card').classList.add('hidden');
    document.getElementById('mini-active-area').classList.remove('hidden');
    renderMiniQuestions();
  }

  document.addEventListener('sunny-ready', () => {
    // Dark mode init
    applyDarkMode(localStorage.getItem(DARK_KEY) === '1');
    const dmBtn = document.getElementById('btn-dark-mode');
    if (dmBtn) dmBtn.addEventListener('click', () => applyDarkMode(!document.body.classList.contains('dark-mode')));

    // Mini-test tab & start
    const miniTab = document.getElementById('tab-mini');
    if (miniTab) miniTab.addEventListener('click', () => switchView('mini'));
    const startMiniBtn = document.getElementById('btn-start-mini');
    if (startMiniBtn) startMiniBtn.addEventListener('click', startMiniTest);

    // Scratchpad init
    sCanvas = document.getElementById('scratch-canvas');
    if (sCanvas) {
      sCtx = sCanvas.getContext('2d');
      const getPos = (e) => {
        const r = sCanvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      sCanvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        sCanvas.setPointerCapture(e.pointerId);
        pushUndo();
        sDrawing = true;
        const p = getPos(e);
        sCtx.beginPath();
        sCtx.moveTo(p.x, p.y);
      });
      sCanvas.addEventListener('pointermove', (e) => {
        if (!sDrawing) return;
        e.preventDefault();
        const p = getPos(e);
        sCtx.globalCompositeOperation = sEraser ? 'destination-out' : 'source-over';
        sCtx.strokeStyle = sColor;
        sCtx.lineWidth = sEraser ? sSize * 4.5 : sSize;
        sCtx.lineTo(p.x, p.y);
        sCtx.stroke();
      });
      const endDraw = () => { if (!sDrawing) return; sDrawing = false; saveScratchSnapshot(); };
      sCanvas.addEventListener('pointerup', endDraw);
      sCanvas.addEventListener('pointercancel', endDraw);
      window.addEventListener('resize', () => {
        const d = document.getElementById('scratch-drawer');
        if (d && d.classList.contains('open')) resizeScratchCanvas();
      });
    }

    const sfOpen = document.getElementById('btn-scratch-float');
    const sfClose = document.getElementById('btn-close-scratch');
    if (sfOpen) sfOpen.addEventListener('click', window.openScratchpad);
    if (sfClose) sfClose.addEventListener('click', window.closeScratchpad);

    document.querySelectorAll('.scolor-btn').forEach(b => {
      b.addEventListener('click', () => { sEraser = false; sColor = b.dataset.scolor; });
    });
    const erBtn = document.getElementById('btn-scratch-eraser');
    if (erBtn) erBtn.addEventListener('click', () => { sEraser = true; });
    const szIn = document.getElementById('scratch-size');
    if (szIn) szIn.addEventListener('input', (e) => { sSize = Number(e.target.value || 3); });
    const unBtn = document.getElementById('btn-scratch-undo');
    if (unBtn) unBtn.addEventListener('click', () => {
      const stk = sUndoStacks[getScratchKey()];
      if (!stk || !stk.length || !sCanvas) return;
      const prev = stk.pop();
      const rect = sCanvas.getBoundingClientRect();
      sCtx.clearRect(0, 0, rect.width, rect.height);
      const img = new Image();
      img.onload = () => { sCtx.drawImage(img, 0, 0, rect.width, rect.height); saveScratchSnapshot(); };
      img.src = prev;
    });
    const clBtn = document.getElementById('btn-scratch-clear');
    if (clBtn) clBtn.addEventListener('click', () => {
      if (!sCanvas) return;
      pushUndo();
      const rect = sCanvas.getBoundingClientRect();
      sCtx.clearRect(0, 0, rect.width, rect.height);
      delete sSavedPages[getScratchKey()];
    });

    // Keep scratchpad button hidden outside CBT initially
    if (sfOpen) sfOpen.style.display = (suiteState.view === 'cbt') ? 'inline-flex' : 'none';

    // Sync scratchpad question label when user moves questions
    const origGo = window.goToQuestion;
    if (typeof origGo === 'function') {
      window.goToQuestion = function(n) {
        origGo(n);
        const d = document.getElementById('scratch-drawer');
        if (d && d.classList.contains('open')) loadScratchForCurrentQ();
      };
    }

    // Keyboard shortcuts (great for Bluetooth tablet keyboard / PC)
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        if (typeof window.closeScratchpad === 'function') window.closeScratchpad();
        const pd = document.getElementById('palette-drawer');
        const pb = document.getElementById('palette-backdrop');
        if (pd) pd.classList.remove('open');
        if (pb) pb.classList.add('hidden');
        const io = document.getElementById('nta-instructions-overlay');
        if (io) io.classList.add('hidden');
        return;
      }
      if (suiteState.view !== 'cbt') return;
      if (['1','2','3','4'].includes(e.key)) {
        const btns = document.querySelectorAll('#cbt-options .option-card');
        const idx = parseInt(e.key, 10) - 1;
        if (btns[idx]) btns[idx].click();
      } else if (e.key === 'ArrowRight') {
        moveRelative(1);
      } else if (e.key === 'ArrowLeft') {
        moveRelative(-1);
      } else if (e.key === 'Enter') {
        const sn = document.getElementById('btn-save-next');
        if (sn) sn.click();
      } else if (e.key.toLowerCase() === 'm') {
        const mn = document.getElementById('btn-mark-next');
        if (mn) mn.click();
      } else if (e.key.toLowerCase() === 'c') {
        const cl = document.getElementById('btn-clear');
        if (cl) cl.click();
      } else if (e.key.toLowerCase() === 's') {
        const d = document.getElementById('scratch-drawer');
        if (d && d.classList.contains('open')) window.closeScratchpad();
        else window.openScratchpad();
      } else if (e.key.toLowerCase() === 'p') {
        const fb = document.getElementById('btn-palette-float');
        if (fb) fb.click();
      }
    });
  });
})();


// =========================================================================
// v4 UPGRADE: Weak-Zone Heatmap, Audio Time Alerts (60/30/10/5m),
// NEET Countdown + Daily Streak + Target Meter, Spaced-Repetition Flashcards
// =========================================================================
(function() {
  const EXAM_DATE_KEY = 'afmc_cbt_exam_date_v1';
  const TARGET_KEY = 'afmc_cbt_target_score_v1';
  const STREAK_KEY = 'afmc_cbt_streak_v1';
  const ALERT_KEY = 'afmc_cbt_audio_alerts_v1';
  const SR_KEY = 'afmc_cbt_sr_cards_v1';

  // ---- 1. NEET Countdown, Streak & Target Meter ----
  function updateStreak() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const raw = JSON.parse(localStorage.getItem(STREAK_KEY) || '{}');
      if (raw.lastDate === today) return raw.count || 1;
      const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const next = (raw.lastDate === y) ? ((raw.count || 1) + 1) : 1;
      localStorage.setItem(STREAK_KEY, JSON.stringify({ lastDate: today, count: next }));
      return next;
    } catch (e) { return 1; }
  }

  function refreshGoalBar() {
    const dStr = localStorage.getItem(EXAM_DATE_KEY) || '2026-05-03';
    const dIn = document.getElementById('v4-exam-date-in');
    const dLbl = document.getElementById('v4-exam-date-lbl');
    const cdVal = document.getElementById('v4-countdown-val');
    if (dIn && !dIn.value) dIn.value = dStr;
    if (dLbl) dLbl.textContent = dStr;
    if (cdVal) {
      const targetMs = new Date(dStr + 'T00:00:00').getTime();
      const days = Math.ceil((targetMs - Date.now()) / 86400000);
      cdVal.textContent = days > 0 ? `${days} Days` : (days === 0 ? 'Exam Day!' : `${Math.abs(days)}d ago`);
    }

    const stVal = document.getElementById('v4-streak-val');
    if (stVal) {
      const s = updateStreak();
      stVal.textContent = `${s} ${s === 1 ? 'Day' : 'Days'} 🔥`;
    }

    const tgt = Math.max(100, Math.min(720, parseInt(localStorage.getItem(TARGET_KEY) || '650', 10) || 650));
    const tIn = document.getElementById('v4-target-in');
    if (tIn && document.activeElement !== tIn) tIn.value = String(tgt);

    let best = null;
    try {
      TEST_IDS.forEach(tid => {
        const st = suiteState.tests[tid];
        const t = TESTS[tid];
        if (!st || !st.submitted || !t || !t.questions) return;
        let score = 0;
        t.questions.forEach(q => {
          const r = st.responses ? st.responses[q.n] : undefined;
          if (r !== undefined && r !== null) score += (Number(r) === Number(q.a)) ? 4 : -1;
        });
        if (best === null || score > best) best = score;
      });
    } catch (e) {}

    const fill = document.getElementById('v4-target-fill');
    const msg = document.getElementById('v4-target-msg');
    if (fill && msg) {
      if (best === null) {
        fill.style.width = '0%';
        msg.textContent = `Target: ${tgt}/720 — submit a test to track your gap.`;
      } else {
        const pct = Math.max(0, Math.min(100, (best / tgt) * 100));
        fill.style.width = pct.toFixed(1) + '%';
        const diff = tgt - best;
        msg.textContent = diff <= 0
          ? `Best ${best}/720 — AFMC Target Achieved! (+${Math.abs(diff)})`
          : `Best ${best}/720 — ${diff} marks away from target (${tgt})`;
      }
    }
  }

  // ---- 2. Exam-Day Audio Beep Alerts (Web Audio API, 100% offline) ----
  let alertFired = {};
  function playChime(beeps) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      for (let i = 0; i < beeps; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = beeps >= 3 ? 880 : 660;
        gain.gain.value = 0.08;
        osc.connect(gain);
        gain.connect(ctx.destination);
        const start = ctx.currentTime + i * 0.28;
        osc.start(start);
        osc.stop(start + 0.16);
      }
    } catch (e) {}
  }

  function isAlertsOn() {
    return localStorage.getItem(ALERT_KEY) !== '0';
  }

  function updateAlertsBtn() {
    const b = document.getElementById('btn-audio-alerts');
    if (!b) return;
    const on = isAlertsOn();
    b.textContent = on ? '🔔 Alerts: ON' : '🔕 Alerts: OFF';
    b.className = on
      ? 'px-2 py-1 rounded-md border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-[11px]'
      : 'px-2 py-1 rounded-md border border-slate-300 bg-slate-100 text-slate-600 font-semibold text-[11px]';
  }

  function checkTimerAlerts() {
    if (suiteState.view !== 'cbt' || state.submitted || state.paused || !isAlertsOn()) return;
    const rem = Number(state.timerSec || 0);
    const tid = suiteState.activeTestId;
    const marks = [
      [3600, '60 minutes remaining!', 1],
      [1800, '30 minutes remaining!', 2],
      [600,  '10 minutes remaining — start final review!', 2],
      [300,  '5 minutes remaining!', 3]
    ];
    marks.forEach(([sec, msg, beeps]) => {
      const k = `${tid}_${sec}`;
      if (rem <= sec && rem > sec - 3 && !alertFired[k]) {
        alertFired[k] = true;
        playChime(beeps);
        if (typeof showToast === 'function') showToast('🔔 ' + msg);
      }
    });
  }

  // ---- 3. Chapter-Wise Weak-Zone Heatmap ----
  function renderWeakHeatmap() {
    const grid = document.getElementById('weak-heatmap-grid');
    if (!grid) return;
    const subFilter = (document.getElementById('hm-sub-filter') || {}).value || 'ALL';
    const map = {};
    TEST_IDS.forEach(tid => {
      const st = suiteState.tests[tid];
      const t = TESTS[tid];
      if (!st || !st.submitted || !t || !t.questions) return;
      t.questions.forEach(q => {
        if (subFilter !== 'ALL' && q.s !== subFilter) return;
        const ch = (q.c || 'General').trim();
        const key = `${q.s}|||${ch}`;
        if (!map[key]) map[key] = { sub: q.s, ch, c: 0, w: 0, s: 0 };
        const r = st.responses ? st.responses[q.n] : undefined;
        if (r === undefined || r === null) map[key].s++;
        else if (Number(r) === Number(q.a)) map[key].c++;
        else map[key].w++;
      });
    });

    const arr = Object.values(map).map(x => {
      const att = x.c + x.w;
      const acc = att ? (x.c / att) * 100 : 0;
      const negLost = x.w; // marks lost directly to -1
      return { ...x, att, acc, negLost };
    }).filter(x => x.att > 0);

    arr.sort((a, b) => (a.acc - b.acc) || (b.negLost - a.negLost));

    if (!arr.length) {
      grid.innerHTML = '<div class="col-span-full text-center text-xs text-slate-500 py-4">Submit at least one test to generate your chapter-wise weak-zone heatmap.</div>';
      return;
    }

    grid.innerHTML = arr.slice(0, 30).map(x => {
      const cls = x.acc < 55 ? 'hm-red' : (x.acc < 80 ? 'hm-amber' : 'hm-green');
      return `<div class="hm-cell ${cls}">
        <div class="flex items-start justify-between gap-2">
          <div class="font-extrabold truncate">${x.ch}</div>
          <span class="font-mono font-extrabold shrink-0">${x.acc.toFixed(0)}%</span>
        </div>
        <div class="opacity-80 mt-0.5 text-[10px]">${x.sub} &bull; ✓${x.c} &bull; ✗${x.w} (−${x.negLost}) &bull; ○${x.s}</div>
      </div>`;
    }).join('');
  }

  // ---- 4. Spaced-Repetition Flashcard Mode (Leitner Queue) ----
  const SR_DECK = [
    { id:'sr1', q:'Range vs Max Height ratio in projectile motion?', a:'H / R = ¼ tan(θ). Equal ranges for θ and (90° − θ).' },
    { id:'sr2', q:'Moment of Inertia order for Ring, Disc, Hollow & Solid Sphere?', a:'Ring (MR²) > Hollow Sphere (⅔MR²) > Disc (½MR²) > Solid Sphere (⅖MR²).' },
    { id:'sr3', q:'Photoelectric kinetic energy & threshold equation?', a:'K_max = hν − Φ₀ = eV₀  (Φ₀ = hν₀ = hc/λ₀).' },
    { id:'sr4', q:'Nernst Equation at 298 K?', a:'E_cell = E°_cell − (0.0591 / n) log₁₀ Q.' },
    { id:'sr5', q:'Aldol vs Cannizzaro reaction key condition?', a:'Aldol: α-H present. Cannizzaro: NO α-H (e.g. HCHO, PhCHO).' },
    { id:'sr6', q:'First-order reaction half-life formula?', a:'t½ = 0.693 / k  (independent of initial concentration [A]₀).' },
    { id:'sr7', q:'MOT Bond Order of O₂, O₂⁺, O₂⁻, O₂²⁻?', a:'O₂⁺ = 2.5 | O₂ = 2.0 | O₂⁻ = 1.5 | O₂²⁻ = 1.0.' },
    { id:'sr8', q:'Prophase I sequence in meiosis?', a:'Leptotene → Zygotene → Pachytene (crossing over) → Diplotene → Diakinesis.' },
    { id:'sr9', q:'C₄ plants: where are PEPcase and RuBisCO located?', a:'PEPcase: Mesophyll cells. RuBisCO: Bundle sheath cells (Kranz anatomy).' },
    { id:'sr10', q:'Stop codons & start codon in genetic code?', a:'Start: AUG (Met). Stop: UAA, UAG, UGA.' },
    { id:'sr11', q:'ECG waves: P, QRS, T represent?', a:'P: Atrial depolarization | QRS: Ventricular depolarization | T: Ventricular repolarization.' },
    { id:'sr12', q:'Antibodies: Colostrum vs Placenta vs Allergy?', a:'Colostrum: IgA | Crosses placenta: IgG | Allergy: IgE | Pentamer: IgM.' },
    { id:'sr13', q:'EcoRI restriction recognition sequence?', a:"5'-G|AATTC-3' (produces sticky ends)." },
    { id:'sr14', q:'Factors shifting O₂–Hb dissociation curve RIGHT?', a:'↑pCO₂, ↑H⁺ (↓pH), ↑Temperature, ↑2,3-BPG (Bohr effect).' },
    { id:'sr15', q:'Which hormone triggers ovulation on Day 14?', a:'LH surge (Luteinizing Hormone peak).' }
  ];

  let fcOpen = false, fcQueue = [], fcIdx = 0, fcFlipped = false;

  function loadSRState() {
    try { return JSON.parse(localStorage.getItem(SR_KEY) || '{}'); }
    catch (e) { return {}; }
  }
  function saveSRState(obj) {
    try { localStorage.setItem(SR_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function buildDueQueue() {
    const st = loadSRState();
    const now = Date.now();
    return SR_DECK.filter(c => !st[c.id] || st[c.id] <= now);
  }
  function updateDueBadge() {
    const b = document.getElementById('fc-due-badge');
    if (b) {
      const n = buildDueQueue().length;
      b.textContent = `${n} Due Today`;
    }
  }
  function renderFlashcard() {
    const meta = document.getElementById('fc-meta');
    const box = document.getElementById('fc-card-box');
    const acts = document.getElementById('fc-actions');
    if (!meta || !box || !acts) return;
    updateDueBadge();
    if (!fcQueue.length || fcIdx >= fcQueue.length) {
      meta.innerHTML = '<span>Session complete</span>';
      box.innerHTML = '<div class="text-base font-extrabold text-emerald-700">All due flashcards reviewed!</div><div class="text-xs text-slate-500 mt-1">Come back later or reset progress to practice again.</div>';
      acts.classList.add('hidden');
      return;
    }
    const card = fcQueue[fcIdx];
    meta.innerHTML = `<span>Card ${fcIdx + 1} / ${fcQueue.length}</span><span>${fcFlipped ? 'Answer' : 'Tap card to reveal answer'}</span>`;
    box.innerHTML = fcFlipped
      ? `<div class="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">Answer</div><div class="text-sm sm:text-base font-bold text-slate-900">${card.a}</div>`
      : `<div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Question</div><div class="text-sm sm:text-base font-extrabold text-slate-900">${card.q}</div>`;
    acts.classList.toggle('hidden', !fcFlipped);
  }

  document.addEventListener('sunny-ready', () => {
    updateAlertsBtn();
    updateDueBadge();

    const dIn = document.getElementById('v4-exam-date-in');
    if (dIn) dIn.addEventListener('change', () => {
      if (dIn.value) localStorage.setItem(EXAM_DATE_KEY, dIn.value);
      refreshGoalBar();
    });
    const tIn = document.getElementById('v4-target-in');
    if (tIn) tIn.addEventListener('input', () => {
      const v = parseInt(tIn.value, 10);
      if (v >= 100 && v <= 720) {
        localStorage.setItem(TARGET_KEY, String(v));
        refreshGoalBar();
      }
    });

    const ab = document.getElementById('btn-audio-alerts');
    if (ab) ab.addEventListener('click', () => {
      const next = !isAlertsOn();
      localStorage.setItem(ALERT_KEY, next ? '1' : '0');
      updateAlertsBtn();
      if (next) playChime(1);
    });

    document.addEventListener('sunny-tick',checkTimerAlerts);
    document.addEventListener('sunny-dashboard', refreshGoalBar);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && suiteState.view === 'tests') refreshGoalBar();
    });

    // Hook heatmap into renderProgressView
    const origProg = window.renderProgressView;
    if (typeof origProg === 'function') {
      window.renderProgressView = function() {
        origProg();
        renderWeakHeatmap();
      };
    }
    const hmSel = document.getElementById('hm-sub-filter');
    if (hmSel) hmSel.addEventListener('change', renderWeakHeatmap);

    // Flashcard handlers
    const fcToggle = document.getElementById('btn-toggle-flashcards');
    const fcPanel = document.getElementById('fc-panel');
    const fcBox = document.getElementById('fc-card-box');
    if (fcToggle && fcPanel) {
      fcToggle.addEventListener('click', () => {
        fcOpen = !fcOpen;
        fcPanel.classList.toggle('hidden', !fcOpen);
        fcToggle.textContent = fcOpen ? 'Hide Flashcards' : 'Start Flashcard Review';
        if (fcOpen) {
          fcQueue = buildDueQueue();
          fcIdx = 0;
          fcFlipped = false;
          renderFlashcard();
        }
      });
    }
    if (fcBox) {
      fcBox.addEventListener('click', () => {
        if (!fcQueue.length || fcIdx >= fcQueue.length) return;
        fcFlipped = !fcFlipped;
        renderFlashcard();
      });
    }
    document.querySelectorAll('.fc-rate-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = fcQueue[fcIdx];
        if (!card) return;
        const rate = btn.dataset.rate;
        const st = loadSRState();
        if (rate === 'again') {
          fcQueue.push(card);
        } else if (rate === 'good') {
          st[card.id] = Date.now() + 2 * 86400000;
          saveSRState(st);
        } else if (rate === 'easy') {
          st[card.id] = Date.now() + 5 * 86400000;
          saveSRState(st);
        }
        fcIdx++;
        fcFlipped = false;
        renderFlashcard();
      });
    });
  });
})();


// =========================================================================
// v5 UPGRADE: Confidence Tagging (Sure/50-50/Guess) + Pomodoro Timer
// =========================================================================
(function() {
  const CONF_KEY = 'afmc_cbt_confidence_v1';
  const POMO_KEY = 'afmc_cbt_pomo_v1';

  // ---- 1. Confidence Tagging ----
  function loadConfMap() {
    try { return JSON.parse(localStorage.getItem(CONF_KEY) || '{}'); }
    catch (e) { return {}; }
  }
  function saveConfMap(m) {
    try { localStorage.setItem(CONF_KEY, JSON.stringify(m)); } catch (e) {}
  }
  function confKeyForCurrent() {
    return `${suiteState.activeTestId}__Q${state.currentQ}`;
  }
  function syncConfButtons() {
    const map = loadConfMap();
    const val = map[confKeyForCurrent()] || '';
    const styles = {
      sure:  'border-emerald-600 bg-emerald-600 text-white',
      fifty: 'border-amber-500 bg-amber-500 text-slate-950',
      guess: 'border-rose-600 bg-rose-600 text-white'
    };
    document.querySelectorAll('.conf-btn').forEach(b => {
      const c = b.dataset.conf;
      b.className = 'conf-btn px-2.5 py-1 rounded-full border font-semibold transition ' +
        (c === val ? styles[c] : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50');
    });
    const hint = document.getElementById('conf-saved-hint');
    if (hint) {
      hint.textContent = val ? `Tagged: ${val === 'fifty' ? '50-50' : val.toUpperCase()}` : '';
    }
  }

  function renderConfAnalytics() {
    const grid = document.getElementById('conf-analytics-grid');
    if (!grid) return;
    const map = loadConfMap();
    const stats = {
      sure:  { label: '✓ Sure',  c: 0, w: 0, cls: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
      fifty: { label: '~ 50-50', c: 0, w: 0, cls: 'bg-amber-50 border-amber-200 text-amber-900' },
      guess: { label: '? Guess', c: 0, w: 0, cls: 'bg-rose-50 border-rose-200 text-rose-900' }
    };
    TEST_IDS.forEach(tid => {
      const st = suiteState.tests[tid];
      const t = TESTS[tid];
      if (!st || !st.submitted || !t || !t.questions) return;
      t.questions.forEach(q => {
        const tag = map[`${tid}__Q${q.n}`];
        if (!tag || !stats[tag]) return;
        const r = st.responses ? st.responses[q.n] : undefined;
        if (r === undefined || r === null) return;
        if (Number(r) === Number(q.a)) stats[tag].c++;
        else stats[tag].w++;
      });
    });
    grid.innerHTML = Object.values(stats).map(s => {
      const att = s.c + s.w;
      const acc = att ? ((s.c / att) * 100).toFixed(0) + '%' : '—';
      const net = s.c * 4 - s.w;
      return `<div class="rounded-xl border p-3 ${s.cls}">
        <div class="flex items-center justify-between font-extrabold"><span>${s.label}</span><span>${acc}</span></div>
        <div class="text-[11px] mt-1 opacity-85">Att: ${att} &bull; ✓${s.c} &bull; ✗${s.w} &bull; Net: <strong>${net >= 0 ? '+' + net : net}</strong></div>
      </div>`;
    }).join('');
  }

  // ---- 2. Pomodoro Timer ----
  let pomoFocusMin = 25, pomoBreakMin = 5, pomoPhase = 'focus';
  let pomoSecLeft = 25 * 60, pomoInterval = null;

  function loadPomoCount() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const raw = JSON.parse(localStorage.getItem(POMO_KEY) || '{}');
      return raw.date === today ? (raw.count || 0) : 0;
    } catch (e) { return 0; }
  }
  function incPomoCount() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const n = loadPomoCount() + 1;
      localStorage.setItem(POMO_KEY, JSON.stringify({ date: today, count: n }));
      return n;
    } catch (e) { return 1; }
  }
  function playPomoChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [523, 659, 784].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq; g.gain.value = 0.08;
        osc.connect(g); g.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.18);
        osc.stop(ctx.currentTime + i * 0.18 + 0.16);
      });
    } catch (e) {}
  }
  function formatPomoMMSS(sec) {
    const safe = Math.max(0, sec);
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }
  function updatePomoUI() {
    const formatted = formatPomoMMSS(pomoSecLeft);
    const countStr = String(loadPomoCount());
    const running = !!pomoInterval;
    const totalSec = Math.max(1, (pomoPhase === 'focus' ? pomoFocusMin : pomoBreakMin) * 60);
    const pct = Math.min(100, Math.max(0, ((totalSec - pomoSecLeft) / totalSec) * 100));

    const d = document.getElementById('pomo-display');
    const ph = document.getElementById('pomo-phase');
    const c = document.getElementById('pomo-count');
    const btn = document.getElementById('btn-pomo-start');
    if (d) d.textContent = formatted;
    if (ph) {
      ph.textContent = pomoPhase === 'focus' ? 'Focus' : 'Break';
      ph.className = pomoPhase === 'focus' ? 'text-emerald-700' : 'text-amber-600';
    }
    if (c) c.textContent = countStr;
    if (btn) btn.textContent = running ? 'Pause' : 'Start';

    // Sync Fullscreen Overlay
    const fsOverlay = document.getElementById('pomo-fullscreen-overlay');
    const fsD = document.getElementById('pomo-fs-display');
    const fsPh = document.getElementById('pomo-fs-phase');
    const fsC = document.getElementById('pomo-fs-count');
    const fsStart = document.getElementById('btn-pomo-fs-start');
    const fsPresetLbl = document.getElementById('pomo-fs-preset-label');
    const fsProg = document.getElementById('pomo-fs-progress');
    if (fsOverlay) fsOverlay.classList.toggle('is-break', pomoPhase !== 'focus');
    if (fsD) fsD.textContent = formatted;
    if (fsPh) {
      fsPh.textContent = pomoPhase === 'focus' ? 'Focus Session' : 'Short Break';
      if (pomoPhase === 'focus') {
        fsPh.style.background = 'rgba(252,211,77,0.16)';
        fsPh.style.color = '#fcd34d';
        fsPh.style.borderColor = 'rgba(252,211,77,0.4)';
      } else {
        fsPh.style.background = 'rgba(110,231,183,0.16)';
        fsPh.style.color = '#6ee7b7';
        fsPh.style.borderColor = 'rgba(110,231,183,0.4)';
      }
    }
    if (fsC) fsC.textContent = countStr;
    if (fsPresetLbl) fsPresetLbl.textContent = `${pomoFocusMin} / ${pomoBreakMin} min`;
    if (fsStart) {
      fsStart.textContent = running ? 'Pause' : 'Start';
      fsStart.style.background = running ? '#f59e0b' : '#10b981';
      fsStart.style.color = running ? '#1c1917' : '#042f2e';
    }
    if (fsProg) fsProg.style.width = `${pct.toFixed(2)}%`;

    if (!pomoInterval) pomoPersist(false);
    document.body.classList.toggle('pomo-running', !!pomoInterval);
    document.querySelectorAll('.pomo-preset, .pomo-preset-fs').forEach(b => {
      const pf = parseInt(b.dataset.pf, 10);
      const pb = parseInt(b.dataset.pb, 10);
      b.classList.toggle('is-active', pf === pomoFocusMin && pb === pomoBreakMin);
    });
  }
  /* ===== Background-safe Pomodoro: absolute end time + keep-alive audio + loud alarm + notification ===== */
  const POMO_STATE_KEY = 'afmc_pomo_state_v1';
  let pomoEndAt = 0, pomoAudio = null, pomoAC = null, pomoAlarmGain = null, pomoWake = null, pomoBanner = null;
  function pomoDurSec() { return (pomoPhase === 'focus' ? pomoFocusMin : pomoBreakMin) * 60; }
  function pomoPersist(run) {
    try { localStorage.setItem(POMO_STATE_KEY, JSON.stringify({ run: !!run, endAt: pomoEndAt, left: pomoSecLeft, phase: pomoPhase, f: pomoFocusMin, b: pomoBreakMin })); } catch (e) {}
  }
  function pomoSilentUri() {
    // ~1s of near-silent (not zero) noise; keeps Android treating the app as "playing audio" so timers are not frozen in the background
    const n = 8000, bytes = new Uint8Array(44 + n * 2), dv = new DataView(bytes.buffer);
    const w = (o, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); };
    w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true);
    dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 16000, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
    w(36, 'data'); dv.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, (i % 2 ? 1 : -1), true);
    let bin = ''; for (let i = 0; i < bytes.length; i += 4096) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 4096));
    return 'data:audio/wav;base64,' + btoa(bin);
  }
  function pomoEndLabel() { const d = new Date(pomoEndAt); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  function pomoMediaMeta() {
    try {
      if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: (pomoPhase === 'focus' ? 'Focus' : 'Break') + ' — ends ' + pomoEndLabel(), artist: 'Sunny Prep Pomodoro', album: 'Study timer',
        artwork: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }]
      });
      navigator.mediaSession.playbackState = 'playing';
      navigator.mediaSession.setActionHandler('pause', () => { if (pomoInterval) togglePomoRun(); });
      navigator.mediaSession.setActionHandler('play', () => { if (!pomoInterval) togglePomoRun(); });
    } catch (e) {}
  }
  function pomoKeepAliveStart() {
    try { if (!pomoAudio) { pomoAudio = new Audio(pomoSilentUri()); pomoAudio.loop = true; pomoAudio.volume = 1; } const pr = pomoAudio.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
    try { const AC = window.AudioContext || window.webkitAudioContext; if (AC && !pomoAC) pomoAC = new AC(); if (pomoAC && pomoAC.state === 'suspended') pomoAC.resume(); } catch (e) {}
    pomoWakeAcquire(); pomoMediaMeta();
  }
  function pomoKeepAliveStop() {
    try { if (pomoAudio) pomoAudio.pause(); } catch (e) {}
    try { if (pomoWake) { pomoWake.release(); pomoWake = null; } } catch (e) {}
    try { if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none'; } catch (e) {}
  }
  function pomoWakeAcquire() {
    try { if (navigator.wakeLock && !pomoWake) navigator.wakeLock.request('screen').then(l => { pomoWake = l; l.addEventListener('release', () => { pomoWake = null; }); }).catch(() => {}); } catch (e) {}
  }
  function pomoStopAlarm() {
    try { if (pomoAlarmGain) pomoAlarmGain.gain.value = 0; } catch (e) {}
    try { if (navigator.vibrate) navigator.vibrate(0); } catch (e) {}
    if (pomoBanner && pomoBanner.parentNode) pomoBanner.parentNode.removeChild(pomoBanner);
    pomoBanner = null;
  }
  function pomoRingAlarm(msg) {
    // 1) sound (loud repeating beeps ~18s) 2) vibration 3) system notification 4) tap-to-stop banner
    let ok = false;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!pomoAC) pomoAC = new AC();
        if (pomoAC.state === 'suspended') pomoAC.resume();
        pomoAlarmGain = pomoAC.createGain(); pomoAlarmGain.gain.value = 0.6; pomoAlarmGain.connect(pomoAC.destination);
        const t0 = pomoAC.currentTime + 0.05;
        for (let r = 0; r < 12; r++) {
          [880, 1175, 880, 1175].forEach((f, i) => {
            const o = pomoAC.createOscillator(); o.type = 'square'; o.frequency.value = f;
            const g = pomoAC.createGain(); g.gain.value = 0.35; o.connect(g); g.connect(pomoAlarmGain);
            const st = t0 + r * 1.5 + i * 0.28; o.start(st); o.stop(st + 0.2);
          });
        }
        ok = true;
      }
    } catch (e) {}
    if (!ok) playPomoChime();
    try { if (navigator.vibrate) navigator.vibrate([500, 250, 500, 250, 500, 250, 500]); } catch (e) {}
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        const opts = { body: msg, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'pomo', renotify: true, requireInteraction: true, vibrate: [500, 250, 500] };
        if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(reg => reg.showNotification('⏰ Pomodoro', opts)).catch(() => { try { new Notification('⏰ Pomodoro', opts); } catch (e) {} });
        else new Notification('⏰ Pomodoro', opts);
      }
    } catch (e) {}
    try {
      pomoStopAlarm();
      pomoBanner = document.createElement('div');
      pomoBanner.style.cssText = 'position:fixed;left:12px;right:12px;bottom:18px;z-index:2147482000;background:#b45309;color:#fff;font:700 16px sans-serif;padding:16px;border-radius:14px;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.4)';
      pomoBanner.textContent = '⏰ ' + msg + ' — tap to stop alarm';
      pomoBanner.addEventListener('click', pomoStopAlarm);
      document.body.appendChild(pomoBanner);
      setTimeout(pomoStopAlarm, 20000);
    } catch (e) {}
  }
  function pomoTick() {
    if (!pomoInterval) return;
    const now = Date.now(); let rang = false, msg = '', guard = 0;
    while (now >= pomoEndAt && guard++ < 50) {
      if (pomoPhase === 'focus') { incPomoCount(); pomoPhase = 'break'; msg = 'Focus session done! Time for a short break.'; }
      else { pomoPhase = 'focus'; msg = 'Break over — back to focus!'; }
      pomoEndAt += pomoDurSec() * 1000; rang = true;
    }
    pomoSecLeft = Math.max(0, Math.ceil((pomoEndAt - now) / 1000));
    if (rang) { pomoRingAlarm(msg); pomoMediaMeta(); if (pomoPhase === 'break' && window.spConfetti) window.spConfetti(120); if (typeof showToast === 'function') showToast(msg); }
    pomoPersist(true); updatePomoUI();
  }
  function togglePomoRun() {
    if (pomoInterval) { // pause
      pomoSecLeft = Math.max(1, Math.ceil((pomoEndAt - Date.now()) / 1000));
      stopPomo(); pomoPersist(false); updatePomoUI(); return;
    }
    pomoStopAlarm();
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
    pomoEndAt = Date.now() + pomoSecLeft * 1000;
    pomoInterval = setInterval(pomoTick, 500);
    pomoKeepAliveStart(); pomoPersist(true); updatePomoUI();
  }
  function resetPomo() {
    stopPomo();
    pomoPhase = 'focus';
    pomoSecLeft = pomoFocusMin * 60;
    updatePomoUI();
  }
  function skipPomoPhase() {
    stopPomo();
    if (pomoPhase === 'focus') {
      pomoPhase = 'break';
      pomoSecLeft = pomoBreakMin * 60;
    } else {
      pomoPhase = 'focus';
      pomoSecLeft = pomoFocusMin * 60;
    }
    updatePomoUI();
  }
  function setPomoPreset(pf, pb) {
    stopPomo();
    pomoFocusMin = pf || 25;
    pomoBreakMin = pb || 5;
    pomoPhase = 'focus';
    pomoSecLeft = pomoFocusMin * 60;
    updatePomoUI();
  }
  function openPomoFullscreen() {
    const ov = document.getElementById('pomo-fullscreen-overlay');
    if (!ov) return;
    ov.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    updatePomoUI();
    const el = ov;
    try {
      const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
      if (req && !document.fullscreenElement && !document.webkitFullscreenElement) {
        const res = req.call(el);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (e) {}
  }
  function closePomoFullscreen() {
    const ov = document.getElementById('pomo-fullscreen-overlay');
    if (ov) ov.classList.remove('is-open');
    document.body.style.overflow = '';
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        const ex = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
        if (ex) {
          const res = ex.call(document);
          if (res && typeof res.catch === 'function') res.catch(() => {});
        }
      }
    } catch (e) {}
  }
  function stopPomo() {
    if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
    pomoKeepAliveStop();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && pomoInterval) { pomoTick(); pomoWakeAcquire(); try { if (pomoAC && pomoAC.state === 'suspended') pomoAC.resume(); } catch (e) {} }
  });
  document.addEventListener('sunny-ready', () => {
    try { // restore a timer that was running when the app was closed/killed
      const st = JSON.parse(localStorage.getItem(POMO_STATE_KEY) || 'null');
      if (st) {
        pomoFocusMin = st.f || 25; pomoBreakMin = st.b || 5; pomoPhase = st.phase || 'focus';
        if (st.run && st.endAt) { pomoEndAt = st.endAt; pomoSecLeft = Math.max(1, Math.ceil((st.endAt - Date.now()) / 1000)); pomoInterval = setInterval(pomoTick, 500); pomoTick(); }
        else if (st.left) pomoSecLeft = st.left;
      }
    } catch (e) {}
    syncConfButtons();
    updatePomoUI();

    document.querySelectorAll('.conf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const map = loadConfMap();
        const k = confKeyForCurrent();
        const c = btn.dataset.conf;
        if (map[k] === c) delete map[k];
        else map[k] = c;
        saveConfMap(map);
        syncConfButtons();
      });
    });

    // Keep confidence tags synced whenever CBT renders
    const origRenderCBT = window.renderCBT;
    if (typeof origRenderCBT === 'function') {
      window.renderCBT = function() {
        origRenderCBT();
        syncConfButtons();
      };
    }
    const origGo = window.goToQuestion;
    if (typeof origGo === 'function') {
      window.goToQuestion = function(n) {
        origGo(n);
        syncConfButtons();
      };
    }

    // Hook into Progress/Analytics view
    const origProg = window.renderProgressView;
    if (typeof origProg === 'function') {
      window.renderProgressView = function() {
        origProg();
        renderConfAnalytics();
      };
    }

    // Pomodoro controls (inline + fullscreen)
    document.querySelectorAll('.pomo-preset, .pomo-preset-fs').forEach(btn => {
      btn.addEventListener('click', () => {
        setPomoPreset(parseInt(btn.dataset.pf, 10), parseInt(btn.dataset.pb, 10));
      });
    });
    const psBtn = document.getElementById('btn-pomo-start');
    if (psBtn) psBtn.addEventListener('click', togglePomoRun);
    const prBtn = document.getElementById('btn-pomo-reset');
    if (prBtn) prBtn.addEventListener('click', resetPomo);
    const pfsBtn = document.getElementById('btn-pomo-fullscreen');
    if (pfsBtn) pfsBtn.addEventListener('click', openPomoFullscreen);

    const fsStartBtn = document.getElementById('btn-pomo-fs-start');
    if (fsStartBtn) fsStartBtn.addEventListener('click', togglePomoRun);
    const fsResetBtn = document.getElementById('btn-pomo-fs-reset');
    if (fsResetBtn) fsResetBtn.addEventListener('click', resetPomo);
    const fsSkipBtn = document.getElementById('btn-pomo-fs-skip');
    if (fsSkipBtn) fsSkipBtn.addEventListener('click', skipPomoPhase);
    const fsExitBtn = document.getElementById('btn-pomo-fs-exit');
    if (fsExitBtn) fsExitBtn.addEventListener('click', closePomoFullscreen);

    document.addEventListener('fullscreenchange', () => {
      const ov = document.getElementById('pomo-fullscreen-overlay');
      if (ov && ov.classList.contains('is-open') && !document.fullscreenElement) {
        // Keep overlay open only if user didn't exit fullscreen via browser Esc
        ov.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', (e) => {
      const ov = document.getElementById('pomo-fullscreen-overlay');
      if (!ov || !ov.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closePomoFullscreen();
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        togglePomoRun();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        resetPomo();
      }
    });

    // Show/Hide Question Images toggle (default OFF for clean text Q + options)
    const QIMG_PREF_KEY = 'afmc_optional_scans_v2';
    const qImgToggle = document.getElementById('toggle-show-qimg');
    if (qImgToggle) {
      try {
        qImgToggle.checked = localStorage.getItem(QIMG_PREF_KEY) === '1';
      } catch (e) { qImgToggle.checked = false; }
      qImgToggle.addEventListener('change', () => {
        document.getElementById('cbt-q-img-wrap').dataset.key = '';
        try { localStorage.setItem(QIMG_PREF_KEY, qImgToggle.checked ? '1' : '0'); } catch (e) {}
        if (typeof renderCBT === 'function') renderCBT();
      });
    }
    const peekBtn = document.getElementById('btn-peek-qimg');
    if (peekBtn) {
      peekBtn.addEventListener('click', () => {
        const wrap = document.getElementById('cbt-q-img-wrap');
        if (!wrap) return;
        const willShow = wrap.classList.contains('hidden');
        wrap.classList.toggle('hidden', !willShow);
        window.showScan(document.getElementById('cbt-q-img'), willShow ? getQuestion(state.currentQ)?.img : null);
        peekBtn.textContent = willShow ? 'Hide original scan' : 'View original scan';
        peekBtn.setAttribute('aria-expanded', String(willShow));
      });
    }
  });
})();


;
// ===== English Spoken Practice (fully offline content; uses built-in browser speech if available) =====
(function () {
  const SENT = [
    { cat: 'Greetings', items: [
      ['Good morning. How are you?', 'सुप्रभात। आप कैसे हैं?'],
      ['I am fine, thank you. And you?', 'मैं ठीक हूँ, धन्यवाद। आप?'],
      ['What is your name?', 'आपका नाम क्या है?'],
      ['My name is Rahul.', 'मेरा नाम राहुल है।'],
      ['Nice to meet you.', 'आपसे मिलकर अच्छा लगा।'] ] },
    { cat: 'About me', items: [
      ['I am a student.', 'मैं एक छात्र हूँ।'],
      ['I study at a coaching centre.', 'मैं एक कोचिंग सेंटर में पढ़ता हूँ।'],
      ['I want to become a doctor.', 'मैं डॉक्टर बनना चाहता हूँ।'],
      ['I live in a small town.', 'मैं एक छोटे शहर में रहता हूँ।'],
      ['I like reading books.', 'मुझे किताबें पढ़ना पसंद है।'] ] },
    { cat: 'Daily routine', items: [
      ['I wake up at six o\'clock.', 'मैं छह बजे उठता हूँ।'],
      ['I brush my teeth every morning.', 'मैं हर सुबह दाँत साफ़ करता हूँ।'],
      ['I have breakfast at eight.', 'मैं आठ बजे नाश्ता करता हूँ।'],
      ['I study for three hours every day.', 'मैं हर दिन तीन घंटे पढ़ता हूँ।'],
      ['I go to bed at ten.', 'मैं दस बजे सोने जाता हूँ।'] ] },
    { cat: 'Asking for help', items: [
      ['Can you help me, please?', 'क्या आप मेरी मदद कर सकते हैं, प्लीज़?'],
      ['Excuse me, where is the bathroom?', 'माफ़ कीजिए, बाथरूम कहाँ है?'],
      ['I do not understand. Can you repeat?', 'मुझे समझ नहीं आया। क्या आप दोबारा बोल सकते हैं?'],
      ['Please speak slowly.', 'कृपया धीरे बोलिए।'],
      ['How much does this cost?', 'इसकी कीमत कितनी है?'] ] },
    { cat: 'Shopping and food', items: [
      ['I would like a cup of tea.', 'मुझे एक कप चाय चाहिए।'],
      ['Can I have the bill, please?', 'क्या मुझे बिल मिल सकता है, प्लीज़?'],
      ['This is too expensive.', 'यह बहुत महँगा है।'],
      ['Do you have a smaller size?', 'क्या आपके पास छोटा साइज़ है?'],
      ['I will take this one.', 'मैं यह वाला लूँगा।'] ] },
    { cat: 'At school', items: [
      ['Good morning, ma\'am. May I come in?', 'सुप्रभात मैडम। क्या मैं अंदर आ सकता हूँ?'],
      ['I forgot my notebook at home.', 'मैं अपनी नोटबुक घर पर भूल गया।'],
      ['Can you explain this question again?', 'क्या आप यह सवाल दोबारा समझा सकते हैं?'],
      ['I have a question about the chapter.', 'मेरा इस चैप्टर के बारे में एक सवाल है।'],
      ['The exam is next week.', 'परीक्षा अगले हफ़्ते है।'] ] },
    { cat: 'Travel', items: [
      ['Where is the railway station?', 'रेलवे स्टेशन कहाँ है?'],
      ['How far is the airport from here?', 'यहाँ से एयरपोर्ट कितनी दूर है?'],
      ['I would like a ticket to Pune.', 'मुझे पुणे का टिकट चाहिए।'],
      ['Is this bus going to the city centre?', 'क्या यह बस शहर के सेंटर जाएगी?'],
      ['Please call me a taxi.', 'कृपया मेरे लिए एक टैक्सी बुलाइए।'] ] },
    { cat: 'Health', items: [
      ['I have a headache.', 'मेरे सिर में दर्द है।'],
      ['I feel tired today.', 'आज मुझे थकान महसूस हो रही है।'],
      ['I need to see a doctor.', 'मुझे डॉक्टर को दिखाना है।'],
      ['Drink plenty of water.', 'खूब पानी पीजिए।'],
      ['I did not sleep well last night.', 'मैं कल रात ठीक से नहीं सो पाया।'] ] }
  ];
  SENT.push(...((window.ENG_DATA||{}).sent||[]));
  const WORDS = [
    ['improve', 'सुधारना', 'I want to improve my English.'],
    ['confident', 'आत्मविश्वासी', 'She feels confident when she speaks.'],
    ['practice', 'अभ्यास', 'Practice makes a person perfect.'],
    ['mistake', 'गलती', 'Everyone makes mistakes.'],
    ['schedule', 'समय-सारणी', 'My schedule is busy today.'],
    ['available', 'उपलब्ध', 'Is the doctor available now?'],
    ['explain', 'समझाना', 'Can you explain this topic?'],
    ['between', 'के बीच', 'The school is between the bank and the park.'],
    ['usually', 'आमतौर पर', 'I usually go for a walk in the evening.'],
    ['important', 'ज़रूरी', 'Sleep is important for health.'],
    ['include', 'शामिल करना', 'The price does not include tax.'],
    ['struggle', 'संघर्ष करना', 'Many students struggle with maths at first.'],
    ['decision', 'निर्णय', 'It was a difficult decision to make.'],
    ['journey', 'यात्रा', 'The journey to the hill station took six hours.'],
    ['goal', 'लक्ष्य', 'My goal is to score well in NEET.'],
    ['attention', 'ध्यान', 'Please pay attention in class.'],
    ['progress', 'प्रगति', 'I can see good progress in my English.']
  ];
  WORDS.push(...((window.ENG_DATA||{}).words||[]));
  const DAY = [
    'Today I woke up at ___. (आज मैं ___ बजे उठा।)',
    'In the morning I ___. (सुबह मैं ___ करता हूँ।)',
    'My favourite subject is ___ because ___. (मेरा पसंदीदा विषय ___ है क्योंकि ___।)',
    'Yesterday I ___. (कल मैंने ___ किया।)',
    'Tomorrow I am going to ___. (कल मैं ___ करने वाला हूँ।)'
  ];

  let mode = 'sent';
  const $ = id => document.getElementById(id);
  const esc = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hasTTS = 'speechSynthesis' in window;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function speak(text) {
    if (!hasTTS) { alert('Voice is not supported in this browser.'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN'; u.rate = 0.85;
    speechSynthesis.speak(u);
  }

  const norm = s => s.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
  function checkSpeech(target, btn, out) {
    if (!SR) { out.textContent = 'Mic check is not supported in this browser (try Chrome).'; return; }
    const rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = false;
    btn.textContent = '🎙 Listening…';
    rec.onresult = e => {
      const said = e.results[0][0].transcript;
      const want = norm(target), got = new Set(norm(said));
      const ok = want.filter(w => got.has(w)).length;
      out.textContent = `आपने बोला: "${said}" — ${Math.round(100 * ok / want.length)}% मेल`;
      try { if (window.__spLog) window.__spLog(Math.round(100 * ok / want.length)); } catch (e) {}
      const missed = want.filter(w => !got.has(w));
      if (missed.length) out.textContent += ` • Missed/wrong words: ${missed.join(', ')}`;
    };
    rec.onerror = () => { out.textContent = 'Mic error. Allow microphone access and try again.'; };
    rec.onend = () => { btn.textContent = '🎙 Check speaking'; };
    rec.start();
  }

  // Filter the full data first, including rows that have never been rendered.
  const entries = {
    sent: SENT.flatMap(group => [{heading:group.cat}, ...group.items.map(([en,hi]) =>
      ({text:(en+' '+hi).toLowerCase(), make:()=>card(en,hi,true)}))]),
    words: WORDS.map(([w,hi,ex]) => ({text:[w,hi,ex].join(' ').toLowerCase(),
      make:()=>card(w+' — '+hi, 'उदाहरण: '+ex, false, w+'. '+ex)})),
    days: DAY.map(line=>({text:line.toLowerCase(), make:()=>{
      const d=document.createElement('div');
      d.className='p-3 rounded-lg border border-slate-200 text-sm text-slate-800';
      d.textContent=line;
      return d;
    }}))
  };
  let rendered;
  function render() {
    const list = $('sp-list');
    const query = ($('sp-search')?.value || '').trim().toLowerCase();
    ['sp-tab-sent', 'sp-tab-words', 'sp-tab-days'].forEach(id => {
      const on = id === 'sp-tab-'+mode;
      $(id).className = 'px-3 py-1.5 rounded-lg font-semibold text-xs ' +
        (on ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-700');
    });
    if (rendered === mode+'|'+query) return;
    rendered = mode+'|'+query;
    const filtered = query ? entries[mode].filter(item=>item.text?.includes(query)) : entries[mode];
    list.replaceChildren();
    if (!filtered.length) list.textContent = 'No matching entries.';
    renderBatches(list,filtered,item=>{
      if (!item.heading) return item.make();
      const h=document.createElement('h3');
      h.className='text-xs font-bold text-slate-600 pt-2';
      h.textContent=item.heading;
      return h;
    });
  }
  document.addEventListener('sunny-english-search',render);

  function card(en, hi, withMic, speakText) {
    const d = document.createElement('div');
    d.className = 'p-3 rounded-lg border border-slate-200 bg-white space-y-1.5';
    const top = document.createElement('div');
    top.className = 'flex items-start justify-between gap-2';
    const txt = document.createElement('div');
    txt.innerHTML = `<div class="text-sm font-semibold text-slate-900">${esc(en)}</div><div class="text-xs text-slate-500">${esc(hi)}</div>`;
    const play = document.createElement('button');
    play.type = 'button'; play.textContent = '▶ Listen';
    play.className = 'shrink-0 px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold';
    play.addEventListener('click', () => speak(speakText || en));
    top.appendChild(txt); top.appendChild(play); d.appendChild(top);
    if (withMic) {
      const row = document.createElement('div'); row.className = 'flex items-center gap-2';
      const mic = document.createElement('button');
      mic.type = 'button'; mic.textContent = '🎙 Check speaking';
      mic.className = 'px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-semibold';
      const out = document.createElement('span'); out.className = 'text-[11px] text-slate-600';
      mic.addEventListener('click', () => checkSpeech(en, mic, out));
      row.appendChild(mic); row.appendChild(out); d.appendChild(row);
    }
    return d;
  }

  window.initSpokenView = function () {
    $('sp-mic-note').textContent = (hasTTS ? '' : 'Voice is not supported in this browser. ') +
      (SR ? '' : 'Speech check is not supported in this browser; please open in Chrome.');
    render();
  };
  ['sent', 'words', 'days'].forEach(m => {
    document.addEventListener('click', e => {
      if (e.target && e.target.id === 'sp-tab-' + m) { mode = m; render(); }
    });
  });
})();
;
// ===== Quick features: CBT bookmarks + per-question notes + bookmark list (print) + English search & streak =====
(function () {
  const $ = id => document.getElementById(id);
  const K_BM = 'afmc_bm_v1', K_NOTE = 'afmc_notes_v1', K_DAYS = 'afmc_eng_days_v1';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const qKey = () => suiteState.activeTestId + '|' + state.currentQ;

  // ---------- CBT: bookmark button, bookmark list, per-question note ----------
  const badge = $('cbt-q-status-badge');
  const bar = badge && badge.parentElement;
  const bmBtn = document.createElement('button');
  bmBtn.id = 'btn-bm-q'; bmBtn.type = 'button';
  bmBtn.className = 'px-2.5 py-1 rounded-md border border-amber-400 text-amber-700 text-xs font-semibold';
  const bmListBtn = document.createElement('button');
  bmListBtn.id = 'btn-bm-list'; bmListBtn.type = 'button';
  bmListBtn.className = 'px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold';
  bmListBtn.textContent = '★ Bookmarks';
  if (bar) { bar.appendChild(bmBtn); bar.appendChild(bmListBtn); }

  const note = document.createElement('textarea');
  note.id = 'cbt-note'; note.rows = 2; note.placeholder = 'इस सवाल पर अपना नोट लिखें…';
  note.className = 'w-full mt-3 px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white text-slate-800';
  const optWrap = $('cbt-options');
  if (optWrap) optWrap.insertAdjacentElement('afterend', note);
  note.addEventListener('input', () => {
    const all = load(K_NOTE, {}); all[qKey()] = note.value; save(K_NOTE, all);
  });

  function refreshCbtExtras() {
    const bm = load(K_BM, []);
    const on = bm.indexOf(qKey()) >= 0;
    bmBtn.textContent = on ? '★ Bookmarked' : '☆ Bookmark';
    bmBtn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold ' + (on ? 'bg-amber-500 text-slate-950 border border-amber-500' : 'border border-amber-400 text-amber-700');
    bmListBtn.textContent = `★ Bookmarks (${bm.length})`;
    note.value = (load(K_NOTE, {})[qKey()]) || '';
  }
  bmBtn.addEventListener('click', () => {
    const b = load(K_BM, []); const k = qKey(); const i = b.indexOf(k);
    if (i >= 0) b.splice(i, 1); else b.push(k);
    save(K_BM, b); refreshCbtExtras();
  });

  // Keep extras in sync every time the CBT question is rendered
  const _renderCBT = renderCBT;
  renderCBT = function () { _renderCBT(); refreshCbtExtras(); };

  // Bookmark list panel (with print)
  const panel = document.createElement('div');
  panel.id = 'bm-panel';
  panel.className = 'hidden fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4';
  panel.innerHTML = `<div class="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] flex flex-col">
      <div class="flex items-center justify-between p-3 border-b border-slate-200">
        <strong class="text-sm text-slate-900">★ मेरे Bookmarks</strong>
        <div class="flex gap-2">
          <button id="bm-print-btn" type="button" class="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold">Print</button>
          <button id="bm-close-btn" type="button" class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">बंद करें</button>
        </div>
      </div>
      <div id="bm-items" class="p-3 space-y-2 overflow-y-auto text-xs"></div>
    </div>`;
  document.body.appendChild(panel);
  const printArea = document.createElement('div');
  printArea.id = 'bm-print';
  document.body.appendChild(printArea);

  function findQ(tid, n) {
    const t = TESTS[tid]; return t && t.questions ? t.questions.find(x => x.n == n) : null;
  }
  function openBm() {
    const box = $('bm-items'); box.innerHTML = '';
    const bm = load(K_BM, []);
    if (!bm.length) { box.textContent = 'अभी कोई Bookmark नहीं है। CBT में ☆ Bookmark दबाएँ।'; }
    bm.forEach(k => {
      const [tid, n] = k.split('|'); const q = findQ(tid, n); if (!q) return;
      const row = document.createElement('div');
      row.className = 'p-2 rounded-lg border border-slate-200 flex items-start justify-between gap-2';
      const t = document.createElement('div'); t.className = 'text-slate-800';
      t.textContent = `${tid} · Q${n} — ${String(q.q || '').slice(0, 110)}`;
      const go = document.createElement('button');
      go.type = 'button'; go.textContent = 'खोलें';
      go.className = 'shrink-0 px-2 py-1 rounded-md bg-amber-500 text-slate-950 font-semibold';
      go.addEventListener('click', () => {
        suiteState.activeTestId = tid; state = getTestState(tid); state.currentQ = q.n;
        panel.classList.add('hidden'); switchView('cbt');
      });
      row.appendChild(t); row.appendChild(go); box.appendChild(row);
    });
    panel.classList.remove('hidden');
  }
  bmListBtn.addEventListener('click', openBm);
  $('bm-close-btn').addEventListener('click', () => panel.classList.add('hidden'));
  $('bm-print-btn').addEventListener('click', () => {
    const pa = $('bm-print'); pa.innerHTML = '';
    const h = document.createElement('h2'); h.textContent = 'Bookmarked Questions'; pa.appendChild(h);
    load(K_BM, []).forEach(k => {
      const [tid, n] = k.split('|'); const q = findQ(tid, n); if (!q) return;
      const d = document.createElement('div'); d.className = 'bm-q';
      const hd = document.createElement('div'); hd.textContent = `${tid} · Q${n} (${q.s || ''})`; hd.style.fontWeight = 'bold';
      const body = document.createElement('div'); body.textContent = q.q || '';
      d.appendChild(hd); d.appendChild(body);
      (q.o || []).forEach((o, i) => { const op = document.createElement('div'); op.textContent = `(${i + 1}) ${o}`; d.appendChild(op); });
      pa.appendChild(d);
    });
    window.print();
  });

  // ---------- English: search box + daily streak ----------
  const spView = $('view-spoken');
  const spList = $('sp-list');
  if (spView && spList) {
    const streak = document.createElement('div');
    streak.id = 'sp-streak'; streak.className = 'text-xs font-semibold text-emerald-700';
    const search = document.createElement('input');
    search.id = 'sp-search'; search.type = 'text';
    search.placeholder = 'Search in English or Hindi…';
    search.className = 'w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white';
    spList.parentElement.insertBefore(streak, spList);
    spList.parentElement.insertBefore(search, spList);

    const today = () => new Date().toLocaleDateString('en-CA');
    function markToday() {
      const days = load(K_DAYS, []); const t = today();
      if (days.indexOf(t) < 0) { days.push(t); save(K_DAYS, days); }
      showStreak();
    }
    function showStreak() {
      const days = new Set(load(K_DAYS, []));
      let d = new Date(); let c = 0;
      if (!days.has(today())) d.setDate(d.getDate() - 1);
      while (days.has(d.toLocaleDateString('en-CA'))) { c++; d.setDate(d.getDate() - 1); }
      streak.textContent = c ? `🔥 ${c}-day streak` : 'Start today\'s practice: press ▶ or 🎙';
    }
    function applyFilter() { document.dispatchEvent(new Event('sunny-english-search')); }
    search.addEventListener('input', applyFilter);
    spView.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('button');
      if (b && (b.textContent.includes('▶') || b.textContent.includes('बोलकर'))) markToday();
    });
    const _init = window.initSpokenView;
    window.initSpokenView = function () { if (!spList.classList.contains('hidden')) _init(); showStreak(); };
    showStreak();
  }

  refreshCbtExtras();
})();
;
// ===== Print current test result (summary + wrong/skipped questions with solutions) =====
(function () {
  const view = document.getElementById('view-analysis');
  if (!view) return;
  const bar = document.createElement('div');
  bar.className = 'flex justify-end';
  const btn = document.createElement('button');
  btn.id = 'btn-print-result'; btn.type = 'button';
  btn.textContent = '🖨 इस टेस्ट का रिज़ल्ट प्रिंट करें';
  btn.className = 'px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold';
  bar.appendChild(btn);
  view.insertBefore(bar, view.firstChild);
  const area = document.createElement('div');
  area.id = 'res-print';
  document.body.appendChild(area);

  btn.addEventListener('click', () => {
    const t = activeTest(); const qs = t.questions;
    area.innerHTML = '';
    const h = document.createElement('h2');
    let score = 0, right = 0, wrong = 0, skipped = 0;
    qs.forEach(q => {
      const r = state.responses[q.n];
      if (r == null) skipped++; else if (Number(r) === Number(q.a)) { right++; score += 4; } else { wrong++; score -= 1; }
    });
    h.textContent = `${t.title} — Score: ${score} (सही ${right}, गलत ${wrong}, छोड़े ${skipped})`;
    area.appendChild(h);
    qs.forEach(q => {
      const r = state.responses[q.n];
      if (r != null && Number(r) === Number(q.a)) return; // print only wrong / skipped with solutions
      const d = document.createElement('div'); d.className = 'rq';
      const hd = document.createElement('div');
      hd.textContent = `Q.${q.n} (${q.s}) — आपका उत्तर: ${r === undefined ? 'छोड़ा' : '(' + r + ')'} | सही: (${q.a})`;
      hd.style.fontWeight = 'bold';
      const body = document.createElement('div'); body.textContent = q.q || '';
      d.appendChild(hd); d.appendChild(body);
      (q.o || []).forEach((o, i) => { const op = document.createElement('div'); op.textContent = `(${i + 1}) ${o}`; d.appendChild(op); });
      if (q.sol) { const sl = document.createElement('div'); sl.textContent = 'Solution: ' + q.sol; sl.style.marginTop = '4px'; d.appendChild(sl); }
      area.appendChild(d);
    });
    window.print();
  });
})();
;
// ===== Daily one-tap mini-test (uses existing mini-test generator) =====
(function () {
  const setup = document.getElementById('mini-setup-card');
  if (!setup) return;
  const bar = document.createElement('div');
  bar.className = 'flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-amber-500/40 bg-[#4a0b15] text-amber-100';
  bar.innerHTML = '<div><div class="text-sm font-extrabold text-amber-300">🎯 Today’s Mini-Test</div><div class="text-[11px] text-amber-100/80">20 new questions from all tests, one tap</div></div>';
  const btn = document.createElement('button');
  btn.id = 'btn-daily-mini'; btn.type = 'button';
  btn.textContent = 'Start (20 questions)';
  btn.className = 'px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold';
  bar.appendChild(btn);
  setup.parentElement.insertBefore(bar, setup);
  btn.addEventListener('click', () => {
    const src = document.getElementById('mini-source'), cnt = document.getElementById('mini-count');
    if (src) src.value = 'ALL';
    if (cnt) cnt.value = '20';
    document.getElementById('btn-start-mini').click();
  });
})();
;
// ===== English: more practice modes (quiz, grammar, phrasal verbs, speaking topics, interview, diary, badges) =====
(function () {
  const $ = id => document.getElementById(id);
  const view = $('view-spoken'); const list = $('sp-list'); const tabRow = $('sp-tab-days') && $('sp-tab-days').parentElement;
  if (!view || !list || !tabRow) return;
  const K_DIARY = 'afmc_diary_v1', K_DAYS = 'afmc_eng_days_v1';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const speak = t => { if (!('speechSynthesis' in window)) { alert('Voice is not supported in this browser.'); return; } speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-IN'; u.rate = 0.85; speechSynthesis.speak(u); };

  const WORD_QUIZ = [
    ['Confident', ['डरा हुआ', 'आत्मविश्वासी', 'थका हुआ', 'गुस्से वाला'], 1],
    ['Improve', ['बिगड़ना', 'सुधारना', 'भूलना', 'छोड़ना'], 1],
    ['Available', ['उपलब्ध', 'महँगा', 'खाली', 'दूर'], 0],
    ['Explain', ['छिपाना', 'समझाना', 'जीतना', 'भेजना'], 1],
    ['Usually', ['कभी-कभी', 'आमतौर पर', 'कभी नहीं', 'हमेशा के लिए'], 1],
    ['Important', ['मज़ेदार', 'ज़रूरी', 'छोटा', 'पुराना'], 1]
  ];
  WORD_QUIZ.push(...((window.ENG_DATA||{}).quiz||[]));
  const GRAMMAR = [
    ['She ___ to school every day.', ['go', 'goes', 'going', 'gone'], 1],
    ['I have been waiting ___ two hours.', ['since', 'for', 'from', 'during'], 1],
    ['He is ___ engineer.', ['a', 'an', 'the', '—'], 1],
    ['They ___ playing cricket when it started to rain.', ['was', 'were', 'are', 'is'], 1],
    ['If I ___ time, I will help you.', ['have', 'had', 'will have', 'having'], 0],
    ['The book is ___ the table.', ['in', 'on', 'at', 'to'], 1],
    ['My brother is ___ than me.', ['tall', 'taller', 'tallest', 'more tall'], 1],
    ['We ___ dinner at 8 yesterday.', ['have', 'had', 'has', 'having'], 1],
    ['There are ___ apples in the basket.', ['much', 'many', 'a little', 'little'], 1],
    ['I am looking forward ___ meeting you.', ['to', 'for', 'at', 'on'], 0],
    ['Neither Ravi nor his friends ___ late.', ['was', 'were', 'is', 'be'], 1]
  ];
  GRAMMAR.push(...((window.ENG_DATA||{}).gram||[]));
  const PHRASAL = [
    ['Give up', 'हार मान लेना / छोड़ देना', 'Never give up on your dreams.'],
    ['Look after', 'देखभाल करना', 'She looks after her younger brother.'],
    ['Turn on', 'चालू करना', 'Please turn on the fan.'],
    ['Find out', 'पता लगाना', 'I want to find out the result.'],
    ['Get up', 'उठना', 'I get up early in the morning.'],
    ['Put off', 'टालना', 'Do not put off your studies.'],
    ['Run out of', 'खत्म हो जाना', 'We have run out of milk.'],
    ['Come across', 'अचानक मिलना', 'I came across an old friend.'],
    ['Take care of', 'ध्यान रखना', 'Please take care of yourself.'],
    ['Set up', 'स्थापित करना / शुरू करना', 'They set up a new clinic in our town.'],
    ['Carry on', 'जारी रखना', 'Carry on with your practice every day.']
  ];
  PHRASAL.push(...((window.ENG_DATA||{}).phr||[]));
  const FILL = [
    ['I ___ my homework before dinner.', ['finish', 'finished', 'finishing'], 0],
    ['Could you ___ me the way to the station?', ['show', 'shows', 'showing'], 0],
    ['She is very ___ about her exam.', ['nervous', 'nervously', 'nervousness'], 0]
  ];
  FILL.push(...((window.ENG_DATA||{}).fill||[]));
  const TOPICS = [
    'Introduce yourself in 30 seconds.',
    'Describe your daily routine.',
    'Talk about your favourite teacher.',
    'Describe a place you like to visit.',
    'What is your goal for the next year?',
    'Describe your best friend.',
    'What do you do on a holiday?',
    'Why do you want to become a doctor?'
  ];
  TOPICS.push(...((window.ENG_DATA||{}).topics||[]));
  const INTERVIEW = [
    ['Tell me about yourself.', 'My name is ___. I am from ___. I am a student and I want to become a doctor because I like helping people.'],
    ['What are your strengths?', 'I am hardworking and I stay calm under pressure.'],
    ['What are your weaknesses?', 'Sometimes I spend too much time on one topic, but now I manage my time with a timetable.'],
    ['Why should we select you?', 'I am dedicated, I work hard, and I learn from my mistakes.'],
    ['Where do you see yourself in five years?', 'I see myself as a qualified doctor, serving my country.'],
    ['Why do you want to join this field?', 'I want to help people, and this field gives me that chance.'],
    ['How do you handle stress?', 'I take short breaks, go for a walk, and plan my work step by step.'],
    ['Do you have any questions for us?', 'Yes, could you tell me more about the training schedule?']
  ];
  INTERVIEW.push(...((window.ENG_DATA||{}).interview||[]));

  // container for new panels
  const box = document.createElement('div'); box.id = 'sp-x'; box.className = 'hidden space-y-2';
  list.insertAdjacentElement('afterend', box);

  const tabs = [['quiz', 'Word Quiz'], ['gram', 'Grammar Quiz'], ['phr', 'Phrasal Verbs'], ['fill', 'Listen & Fill'], ['topic', 'Speaking Topics'], ['iv', 'Interview'], ['diary', 'My Diary']];
  tabs.forEach(([id, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'sp-tab-' + id; b.textContent = label;
    b.className = 'px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs';
    tabRow.appendChild(b);
  });
  const oldIds = ['sp-tab-sent', 'sp-tab-words', 'sp-tab-days'];

  function setActive(id) {
    tabRow.querySelectorAll('button').forEach(b => {
      b.className = 'px-3 py-1.5 rounded-lg font-semibold text-xs ' + (b.id === id ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-700');
    });
  }
  function showX(on) {
    list.classList.toggle('hidden', on); box.classList.toggle('hidden', !on);
    const search = $('sp-search'); if (search) search.classList.toggle('hidden', on);
    const streak = $('sp-streak'); if (streak) streak.classList.toggle('hidden', on);
  }

  function quiz(items, title, kind) {
    const wrap = document.createElement('div'); wrap.className = 'space-y-2';
    const h = document.createElement('h3'); h.className = 'text-xs font-bold text-slate-600'; h.textContent = title; wrap.appendChild(h);
    let score = 0; const total = items.length; let answered = 0;
    const sc = document.createElement('div'); sc.className = 'text-xs font-bold text-emerald-700';
    const upd = () => { sc.textContent = `स्कोर: ${score} / ${total} (जवाब ${answered})`; };
    upd(); wrap.appendChild(sc);
    renderBatches(wrap,items,([qText, opts, ai]) => {
      const card = document.createElement('div'); card.className = 'p-3 rounded-lg border border-slate-200 bg-white space-y-1.5';
      const qd = document.createElement('div'); qd.className = 'text-sm font-semibold text-slate-900'; qd.textContent = qText;
      card.appendChild(qd);
      if (kind === 'fill') {
        const pl = document.createElement('button'); pl.type = 'button'; pl.textContent = '▶ Listen';
        pl.className = 'px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold';
        pl.addEventListener('click', () => speak(qText.replace('___', opts[ai])));
        card.appendChild(pl);
      }
      const row = document.createElement('div'); row.className = 'flex flex-wrap gap-1.5';
      opts.forEach((o, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = o;
        b.className = 'px-2.5 py-1 rounded-md border border-slate-300 text-xs text-slate-800';
        b.addEventListener('click', () => {
          if (row.dataset.done) return; row.dataset.done = '1'; answered++;
          if (i === ai) { score++; b.className = 'px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs'; }
          else { b.className = 'px-2.5 py-1 rounded-md bg-rose-600 text-white text-xs'; row.children[ai].className = 'px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs'; }
          upd();
        });
        row.appendChild(b);
      });
      card.appendChild(row); return card;
    });
    return wrap;
  }

  function renderX(id) {
    box._stopPaging?.();
    box.firstElementChild?._stopPaging?.();
    box.innerHTML = '';
    if (id === 'sp-tab-quiz') box.appendChild(quiz(WORD_QUIZ.map(([w, o, a]) => [`"${w}" का मतलब क्या है?`, o, a]), 'Word Quiz — choose the meaning', 'word'));
    if (id === 'sp-tab-gram') box.appendChild(quiz(GRAMMAR, 'Grammar Quiz — choose the correct word', 'gram'));
    if (id === 'sp-tab-fill') box.appendChild(quiz(FILL, 'Listen (▶), then choose the correct word', 'fill'));
    if (id === 'sp-tab-phr') {
      renderBatches(box,PHRASAL,([p, hi, ex]) => {
        const d = document.createElement('div'); d.className = 'p-3 rounded-lg border border-slate-200 bg-white';
        d.innerHTML = `<div class="text-sm font-semibold text-slate-900">${p} — <span class="text-xs text-slate-500">${hi}</span></div><div class="text-xs text-slate-700 mt-1">${ex}</div>`;
        const b = document.createElement('button'); b.type = 'button'; b.textContent = '▶ Listen';
        b.className = 'mt-2 px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold';
        b.addEventListener('click', () => speak(ex)); d.appendChild(b); return d;
      });
    }
    if (id === 'sp-tab-topic') {
      renderBatches(box,TOPICS,t => {
        const d = document.createElement('div'); d.className = 'p-3 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-2';
        const tx = document.createElement('div'); tx.className = 'text-sm text-slate-900'; tx.textContent = t;
        const tm = document.createElement('button'); tm.type = 'button'; tm.textContent = '⏱ 30 sec';
        tm.className = 'shrink-0 px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-semibold';
        tm.addEventListener('click', () => {
          let left = 30; tm.textContent = `⏱ ${left}s`; tm.disabled = true; markToday();
          const iv = setInterval(() => { left--; tm.textContent = left > 0 ? `⏱ ${left}s` : '✔ Done'; if (left <= 0) { clearInterval(iv); tm.disabled = false; } }, 1000);
        });
        d.appendChild(tx); d.appendChild(tm); return d;
      });
    }
    if (id === 'sp-tab-iv') {
      renderBatches(box,INTERVIEW,([q, a]) => {
        const d = document.createElement('div'); d.className = 'p-3 rounded-lg border border-slate-200 bg-white space-y-1.5';
        const qd = document.createElement('div'); qd.className = 'text-sm font-semibold text-slate-900'; qd.textContent = q;
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Show sample answer';
        b.className = 'px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold';
        const ad = document.createElement('div'); ad.className = 'hidden text-xs text-slate-700';
        ad.textContent = a;
        b.addEventListener('click', () => { ad.classList.toggle('hidden'); speak(a); });
        d.appendChild(qd); d.appendChild(b); d.appendChild(ad); return d;
      });
    }
    if (id === 'sp-tab-diary') renderDiary();
  }

  function markToday() {
    const days = load(K_DAYS, []); const t = new Date().toLocaleDateString('en-CA');
    if (days.indexOf(t) < 0) { days.push(t); save(K_DAYS, days); }
  }

  function renderDiary() {
    box.innerHTML = '';
    const form = document.createElement('div'); form.className = 'flex flex-wrap gap-2';
    form.innerHTML = '<input id="dy-w" type="text" placeholder="New word (English)" class="flex-1 min-w-[120px] px-2.5 py-2 rounded-lg border border-slate-300 text-xs" style="min-width:120px" /><input id="dy-m" type="text" placeholder="Meaning (optional)" style="min-width:120px" class="flex-1 px-2.5 py-2 rounded-lg border border-slate-300 text-xs" /><button id="dy-add" type="button" class="px-3 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold">Add</button>';
    box.appendChild(form);
    const items = load(K_DIARY, []);
    if (!items.length) { const e = document.createElement('div'); e.className = 'text-xs text-slate-500'; e.textContent = 'No words yet. Add a new word above.'; box.appendChild(e); }
    items.forEach((it, i) => {
      const d = document.createElement('div'); d.className = 'p-2.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-2';
      const t = document.createElement('div'); t.className = 'text-xs text-slate-800'; t.textContent = `${it.w} — ${it.m}`;
      const bs = document.createElement('div'); bs.className = 'flex gap-1.5';
      const pl = document.createElement('button'); pl.type = 'button'; pl.textContent = '▶'; pl.className = 'px-2 py-1 rounded-md bg-slate-900 text-white text-xs';
      pl.addEventListener('click', () => speak(it.w));
      const del = document.createElement('button'); del.type = 'button'; del.textContent = '✕'; del.className = 'px-2 py-1 rounded-md bg-rose-100 text-rose-700 text-xs';
      del.addEventListener('click', () => { const all = load(K_DIARY, []); all.splice(i, 1); save(K_DIARY, all); renderDiary(); });
      bs.appendChild(pl); bs.appendChild(del); d.appendChild(t); d.appendChild(bs); box.appendChild(d);
    });
    $('dy-add').addEventListener('click', () => {
      const w = $('dy-w').value.trim(), m = $('dy-m').value.trim(); if (!w) return;
      const all = load(K_DIARY, []); all.push({ w, m }); save(K_DIARY, all); renderDiary();
    });
  }

  tabRow.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button'); if (!b) return;
    if (oldIds.indexOf(b.id) >= 0) { showX(false); return; }
    if (b.id.startsWith('sp-tab-') && !oldIds.includes(b.id)) {
      setActive(b.id); showX(true); renderX(b.id);
    }
  });
  // when an old tab is clicked, un-highlight the new ones (old render sets its own classes)
  tabRow.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button');
    if (b && oldIds.indexOf(b.id) >= 0) {
      tabs.forEach(([id]) => { const x = $('sp-tab-' + id); if (x) x.className = 'px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs'; });
    }
  });

  // milestone badges on the streak line
  const streakEl = $('sp-streak');
  if (streakEl) {
    const obs = new MutationObserver(() => {
      const m = /(\d+) दिन/.exec(streakEl.textContent || '');
      if (m) { const n = +m[1]; const badge = n >= 30 ? ' 🏆 30 दिन!' : n >= 7 ? ' 🏅 7 दिन!' : n >= 3 ? ' ⭐ 3 दिन!' : ''; if (!streakEl.textContent.includes('🏆') && badge && !streakEl.textContent.endsWith(badge)) streakEl.textContent += badge; }
    });
    obs.observe(streakEl, { childList: true });
  }
})();
;
// ===== English Chat Practice (offline scripted conversations with keyword replies and grammar hints) =====
(function () {
  const $ = id => document.getElementById(id);
  const tabRow = $('sp-tab-days') && $('sp-tab-days').parentElement;
  const box = $('sp-x'), list = $('sp-list');
  if (!tabRow || !box || !list) return;
  const K_DAYS = 'afmc_eng_days_v1';
  const speak = t => { if (!('speechSynthesis' in window)) { alert('Voice is not supported in this browser.'); return; } speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-IN'; u.rate = 0.9; speechSynthesis.speak(u); };

  const SCENES = {
    'Friends (daily talk)': [
      { bot: 'Hi! I am your English friend. How are you today?', hi: 'नमस्ते! मैं आपका English दोस्त हूँ। आज आप कैसे हैं?', expect: ['fine', 'good', 'well', 'okay', 'ok', 'great', 'tired', 'bad', 'happy', 'sad'], sample: 'I am fine, thank you. And you?' },
      { bot: 'That is nice! What did you do today?', hi: 'बढ़िया! आपने आज क्या किया?', expect: ['study', 'studied', 'played', 'went', 'ate', 'slept', 'watched', 'read', 'did', 'met'], sample: 'I studied English and went for a walk.' },
      { bot: 'Great! What is your favourite food?', hi: 'बहुत अच्छा! आपका पसंदीदा खाना क्या है?', expect: ['like', 'love', 'favourite', 'favorite', 'prefer', 'is', 'am'], sample: 'My favourite food is pizza.' },
      { bot: 'Nice choice! Do you like to travel?', hi: 'अच्छी पसंद! क्या आपको घूमना पसंद है?', expect: ['yes', 'no', 'like', 'love', 'do', 'not', "don't"], sample: 'Yes, I like to travel with my family.' },
      { bot: 'Where would you like to travel one day?', hi: 'आप किसी दिन कहाँ घूमने जाना चाहेंगे?', expect: ['want', 'like', 'go', 'visit', 'to', 'would'], sample: 'I would like to visit Goa one day.' }
    ],
    'School': [
      { bot: 'Good morning! Are you ready for class today?', hi: 'सुप्रभात! क्या आप आज की क्लास के लिए तैयार हैं?', expect: ['yes', 'no', 'ready', 'not', 'sure', 'okay'], sample: 'Yes, I am ready.' },
      { bot: 'What subject do you like the most?', hi: 'आपको कौन सा विषय सबसे ज़्यादा पसंद है?', expect: ['like', 'love', 'favourite', 'favorite', 'maths', 'physics', 'chemistry', 'biology', 'english'], sample: 'I like biology the most.' },
      { bot: 'Why do you like it?', hi: 'आपको वह क्यों पसंद है?', expect: ['because', 'easy', 'interesting', 'fun', 'good', 'useful'], sample: 'I like it because it is interesting.' },
      { bot: 'Do you have any exam soon?', hi: 'क्या आपकी जल्दी कोई परीक्षा है?', expect: ['yes', 'no', 'next', 'soon', 'week', 'month', 'exam'], sample: 'Yes, my exam is next month.' }
    ],
    'Café': [
      { bot: 'Hello! Welcome to our café. What would you like?', hi: 'नमस्ते! हमारे कैफ़े में स्वागत है। आप क्या लेंगे?', expect: ['tea', 'coffee', 'juice', 'water', 'sandwich', 'please', 'like', 'have'], sample: 'I would like a cup of tea, please.' },
      { bot: 'Would you like something to eat with it?', hi: 'क्या आप इसके साथ कुछ खाना चाहेंगे?', expect: ['yes', 'no', 'sandwich', 'biscuit', 'samosa', 'thanks', 'thank'], sample: 'Yes, one sandwich, please.' },
      { bot: 'That will be fifty rupees. Will you pay now?', hi: 'कुल पचास रुपये हुए। क्या आप अभी पेमेंट करेंगे?', expect: ['yes', 'pay', 'here', 'card', 'cash', 'sure', 'okay'], sample: 'Yes, here you are.' }
    ],
    'Travel': [
      { bot: 'Hi! Where are you going?', hi: 'नमस्ते! आप कहाँ जा रहे हैं?', expect: ['going', 'go', 'to', 'pune', 'delhi', 'city', 'home', 'station'], sample: 'I am going to Pune.' },
      { bot: 'How will you travel?', hi: 'आप कैसे जाएँगे?', expect: ['train', 'bus', 'car', 'bike', 'flight', 'taxi', 'walk'], sample: 'I will travel by train.' },
      { bot: 'How long will you stay there?', hi: 'आप वहाँ कितने दिन रुकेंगे?', expect: ['day', 'days', 'week', 'weekend', 'hour', 'hours', 'night', 'nights'], sample: 'I will stay there for three days.' }
    ]
  };
  // common mistakes -> better form
  const FIXES = [
    [/\bi am go\b/i, 'I am going'], [/\bi is\b/i, 'I am'], [/\bhe go\b/i, 'he goes'], [/\bshe go\b/i, 'she goes'],
    [/\bdidn'?t went\b/i, "didn't go"], [/\bi have went\b/i, 'I have gone'], [/\bmore better\b/i, 'better'],
    [/\bi am agree\b/i, 'I agree'], [/\bi am having\b.*\bsince\b/i, 'I have been having'], [/\bfor the first time i am\b/i, 'this is the first time I am']
  ];

  let scene = null, idx = 0, misses = 0, msgs = [], lastBot = '';
  const tabBtn = document.createElement('button');
  tabBtn.id = 'sp-tab-chat'; tabBtn.type = 'button'; tabBtn.textContent = 'Chat Practice';
  tabBtn.className = 'px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs';
  tabRow.appendChild(tabBtn);

  function setTabs() {
    tabRow.querySelectorAll('button').forEach(b => {
      b.className = 'px-3 py-1.5 rounded-lg font-semibold text-xs ' + (b === tabBtn ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-700');
    });
  }
  function markToday() {
    const days = JSON.parse(localStorage.getItem(K_DAYS) || '[]'); const t = new Date().toLocaleDateString('en-CA');
    if (days.indexOf(t) < 0) { days.push(t); localStorage.setItem(K_DAYS, JSON.stringify(days)); }
  }
  function openChat() {
    setTabs(); list.classList.add('hidden'); box.classList.remove('hidden');
    const se = $('sp-search'); if (se) se.classList.add('hidden');
    const st = $('sp-streak'); if (st) st.classList.add('hidden');
    menu();
  }
  function menu() {
    scene = null; box.innerHTML = '';
    const h = document.createElement('div'); h.className = 'text-sm font-semibold text-slate-900'; h.textContent = 'Choose a topic to chat (works offline):';
    box.appendChild(h);
    Object.keys(SCENES).forEach(name => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = name;
      b.className = 'w-full text-left px-3 py-3 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800';
      b.addEventListener('click', () => start(name));
      box.appendChild(b);
    });
  }
  function start(name) {
    scene = SCENES[name]; idx = 0; misses = 0; msgs = [];
    markToday(); build();
    addBot(scene[0]);
  }
  let feed, input, hint;
  function build() {
    box.innerHTML = '';
    const top = document.createElement('div'); top.className = 'flex items-center justify-between';
    const back = document.createElement('button'); back.type = 'button'; back.textContent = '← Topics';
    back.className = 'px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold';
    back.addEventListener('click', menu);
    const again = document.createElement('button'); again.type = 'button'; again.textContent = '↺ Restart';
    again.className = 'px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold';
    again.addEventListener('click', () => { const n = Object.keys(SCENES).find(k => SCENES[k] === scene); start(n); });
    top.appendChild(back); top.appendChild(again); box.appendChild(top);
    feed = document.createElement('div'); feed.className = 'space-y-2 max-h-96 overflow-y-auto p-2 rounded-lg bg-slate-50 border border-slate-200';
    box.appendChild(feed);
    hint = document.createElement('div'); hint.className = 'text-xs text-amber-700 min-h-[1rem]'; box.appendChild(hint);
    const row = document.createElement('div'); row.className = 'flex gap-2';
    input = document.createElement('input'); input.type = 'text'; input.placeholder = 'Type your English reply…';
    input.className = 'flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm';
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
    const send_ = document.createElement('button'); send_.type = 'button'; send_.textContent = 'Send';
    send_.className = 'px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold';
    send_.addEventListener('click', send);
    row.appendChild(input); row.appendChild(send_); box.appendChild(row);
  }
  function bubble(who, en, sub) {
    const d = document.createElement('div');
    d.className = who === 'me' ? 'ml-auto max-w-[85%] px-3 py-2 rounded-xl bg-amber-100 text-slate-900 text-sm' : (who === 'fix' ? 'max-w-[90%] px-3 py-2 rounded-xl bg-rose-50 text-rose-800 text-xs border border-rose-200' : 'max-w-[85%] px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900');
    const t = document.createElement('div'); t.textContent = en; d.appendChild(t);
    if (sub) { const s2 = document.createElement('div'); s2.className = 'text-[11px] text-slate-500 mt-0.5'; s2.textContent = sub; d.appendChild(s2); }
    if (who === 'bot') {
      const pl = document.createElement('button'); pl.type = 'button'; pl.textContent = '▶';
      pl.className = 'mt-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[11px]';
      pl.addEventListener('click', () => speak(en)); d.appendChild(pl);
    }
    feed.appendChild(d); feed.scrollTop = feed.scrollHeight;
  }
  function addBot(n) { lastBot = n.bot; bubble('bot', n.bot, n.hi); }
  function send() {
    if (!scene) return;
    const text = input.value.trim(); if (!text) return;
    input.value = ''; hint.textContent = '';
    bubble('me', text);
    FIXES.forEach(([re, fix]) => { if (re.test(text)) bubble('fix', `Better: "${fix}"`, 'आम गलती: सही रूप ऊपर है।'); });
    const words = (text.toLowerCase().match(/[a-z']+/g) || []);
    const node = scene[idx];
    const hit = node.expect.some(k => words.indexOf(k) >= 0 || (k.indexOf(' ') > 0 && text.toLowerCase().indexOf(k) >= 0));
    if (!hit && misses < 1) {
      misses++;
      hint.textContent = `Try something like: "${node.sample}"`;
      return;
    }
    misses = 0;
    idx++;
    if (idx < scene.length) {
      setTimeout(() => addBot(scene[idx]), 250);
    } else {
      setTimeout(() => { bubble('bot', 'Great job! That was a lovely chat. Restart to practice again.', 'बहुत बढ़िया! फिर से अभ्यास के लिए Restart दबाएँ।'); input.disabled = true; }, 250);
    }
  }

  tabRow.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button');
    if (b === tabBtn) { openChat(); return; }
    if (b && b !== tabBtn && b.id && b.id.indexOf('sp-tab-') === 0) { scene = null; tabBtn.className = 'px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs'; }
  });
})();

// English exercises include several thousand examples. Keep a short initial
// list, then extend it as the user scrolls or activates the accessible button.
function renderBatches(list, items, make) {
  list._stopPaging?.();
  let cursor=0;
  const more=document.createElement('button');
  more.type='button';
  more.className='px-3 py-2 rounded-lg bg-slate-900 text-white text-sm';
  more.textContent='Show more';
  const observer = new IntersectionObserver(entries => {
    if (entries.some(e=>e.isIntersecting) && more.isConnected) append();
  },{rootMargin:'350px 0px'});
  list._stopPaging = () => observer.disconnect();
  function append(){
    observer.disconnect();
    more.remove();
    const part=document.createDocumentFragment();
    const end=Math.min(cursor+24,items.length);
    while(cursor<end) part.appendChild(make(items[cursor++]));
    if (cursor<items.length) part.appendChild(more);
    list.appendChild(part);
    if (cursor<items.length) observer.observe(more);
  }
  more.onclick=append;
  append();
}
