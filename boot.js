// The public shell and carousel need neither exam data nor the study UI.
(() => {
  function include(src, ordered = true) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = !ordered;
      script.src = ordered ? Platform.asset(src) : src;
      script.onload = resolve;
      script.onerror = () => reject(new Error('Could not load ' + src));
      document.head.append(script);
    });
  }
  async function start() {
    const screen = document.getElementById('study-opening');
    try {
      // Request in parallel. Ordered scripts execute after their dependencies.
      await Promise.all([
        'papers.js', 'question-text.js', 'scan-index.js', 'scans.js', 'english-data.js',
        'problem-sets.js', 'concept-sets.js', 'practice.js', 'study.js', 'deck.js', 'insights.js', 'sessions.js', 'recovery.js', 'features.js', 'readmark.js', 'notes-botany.js', 'notes-others.js', 'home.js', 'trading.js'
      ].map(src => include(src)));
      document.body.removeAttribute('data-starting');
      window.startStudy();
      screen.remove();
      // The built-in canvas renderer remains available offline.
      include('https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js', false).catch(() => {});
    } catch (error) {
      console.error('Study startup', error);
      screen.querySelector('span').textContent = 'Could not load the study material. Check your connection.';
      const retry = document.createElement('button');
      retry.textContent = 'Try again';
      retry.onclick = () => location.reload();
      screen.append(retry);
    }
  }
  function waitForLogin() {
    const gate = () => document.getElementById('sp-gate');
    if (!gate()) return start();
    const watch = new MutationObserver(() => {
      if (gate()) return;
      watch.disconnect();
      start();
    });
    watch.observe(document.body, {childList:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', waitForLogin, {once:true});
  else waitForLogin();
})();
