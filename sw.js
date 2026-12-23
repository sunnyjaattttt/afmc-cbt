/* ============================================================================
 * AFMC Pune Edition — NEET 2026 FTS & Pre-NEET CBT Service Worker (v7)
 * Production-grade offline engine for Android Tablet Chrome PWA
 * ============================================================================ */

const CACHE_VERSION = 'afmc-neet-cbt-16-v79';
const release = CACHE_VERSION.split('-v').pop();
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

// One version per release. The data files containing the scans are unchanged
// from v60 and may be reused from that cache instead of downloading them twice.
const PRECACHE_URLS = [
  'index.html', 'utilities.css', 'platform.css','platform.js', 'boot.js', 'auth.js',
  'motion.js', 'motion.css', 'scenes.js', 'scenes.css', 'stardust.svg', 'spectrum.svg', 'current.svg', 'manifest.json',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon.png', 'halo.webp', 'blue.webp', 'aqua.webp',
  'rose.webp', 'amber.webp', 'papers.js', 'question-text.js', 'scan-index.js',
  'scans.js', 'problem-sets.js', 'concept-sets.js', 'practice.js', 'study.js', 'deck.js', 'insights.js', 'sessions.js', 'recovery.js', 'english-data.js', 'features.js', 'readmark.js',
  'home.js', 'notes-botany.js', 'notes-others.js', 'trading.js'
];
const SCAN_CACHE = 'afmc-neet-cbt-scans-v1';
const SCAN_URLS = ['q-images-1.js','q-images-2.js','tests-extra.js','sol-images.js'];
const absolute = file => new URL(file, self.registration.scope).href;
const core = new Set(PRECACHE_URLS.map(absolute));
const scans = new Set(SCAN_URLS.map(absolute));

// Clean offline fallback page shown only if app was never cached yet
const OFFLINE_FALLBACK_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AFMC NEET CBT — Offline</title>
  <style>
    body {
      margin: 0; min-height: 100vh; display: flex; align-items: center;
      justify-content: center; background: #f6f1f2; color: #1e293b;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      padding: 20px; text-align: center;
    }
    .card {
      max-width: 380px; background: #fff; border: 1px solid #e2e8f0;
      border-top: 5px solid #4a0b15; border-radius: 16px; padding: 28px 22px;
      box-shadow: 0 10px 30px rgba(74, 11, 21, 0.12);
    }
    h1 { margin: 0 0 8px; font-size: 20px; color: #4a0b15; }
    p { margin: 0 0 18px; font-size: 13px; color: #475569; line-height: 1.5; }
    button {
      background: #4a0b15; color: #fef3c7; border: none; border-radius: 10px;
      padding: 10px 20px; font-size: 13px; font-weight: 700; cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>You are currently offline</h1>
    <p>Connect to the internet and tap Retry to save the current test library for offline use.</p>
    <button onclick="location.reload()">Retry</button>
  </div>
</body>
</html>`;

/* ----------------------------------------------------------------------------
 * Utility Helpers
 * ---------------------------------------------------------------------------- */

async function precacheCoreAssets() {
  const cache = await caches.open(STATIC_CACHE);
  // Confirm the new page has reached the CDN before downloading the rest.
  const shell = await fetch(absolute('./?release='+release), {cache:'no-cache'});
  if (!shell.ok || !(await shell.clone().text()).includes('data-release="'+release+'"')) {
    throw Error('The matching app version is not yet available');
  }
  await cache.put(absolute('index.html'), shell);
  const queue = PRECACHE_URLS.filter(file=>file!=='index.html');
  async function copyNext() {
    while (queue.length) {
      const url = absolute(queue.shift());
      const res = await fetch(url+'?release='+release, {cache:'no-cache'});
      if (!res.ok) throw Error('Incomplete app cache');
      await cache.put(url, res);
    }
  }
  await Promise.all([copyNext(),copyNext(),copyNext()]);
}

const loading = new Map();
async function scanFile(url) {
  const cache = await caches.open(SCAN_CACHE);
  const cached = await cache.match(url);
  if (cached) return cached;
  if (!loading.has(url)) {
    const request = (async () => {
      const old = await caches.match(url,{cacheName:'afmc-neet-cbt-16-v60-static'}) ||
                  await caches.match(url,{cacheName:'afmc-neet-cbt-16-v60-runtime'});
      const res = old || await fetch(url);
      if (res.ok) {
        try { await cache.put(url, res.clone()); } catch {}
      }
      return res;
    })();
    loading.set(url,request);
  }
  try { return (await loading.get(url)).clone(); }
  finally { loading.delete(url); }
}

async function offlineScans() {
  // Fill offline scans one file at a time, after the app is already usable.
  for (const url of scans) {
    try { await scanFile(url); } catch {}
  }
  const keep = [STATIC_CACHE,RUNTIME_CACHE,SCAN_CACHE];
  for (const name of await caches.keys()) {
    if (name.startsWith('afmc-neet-cbt-16-v') && !keep.includes(name)) await caches.delete(name);
  }
}

async function appFile(url) {
  const cache = await caches.open(STATIC_CACHE);
  const existing = await cache.match(url);
  if (existing) return existing;
  try {
    const res = await fetch(url);
    if (res.ok) {
      try { await cache.put(url,res.clone()); } catch {}
    }
    return res;
  } catch {
    return new Response(OFFLINE_FALLBACK_HTML, {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
  }
}

async function externalAsset(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    try { await cache.put(request,response.clone()); } catch {}
  }
  return response;
}

self.addEventListener('install',event=>{
  event.waitUntil(precacheCoreAssets().then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if (request.method !== 'GET') return;
  const url=new URL(request.url);
  if (url.origin!==self.location.origin) {
    if (request.destination==='script') event.respondWith(externalAsset(request));
    return;
  }
  url.search='';
  if (request.mode==='navigate' && url.href===absolute('./')) url.pathname+='index.html';
  if (core.has(url.href)) event.respondWith(appFile(url.href));
  else if (scans.has(url.href)) event.respondWith(scanFile(url.href));
});

/* ----------------------------------------------------------------------------
 * Message Channel (manual update / cache management support)
 * ---------------------------------------------------------------------------- */

self.addEventListener('message', (event) => {
  const data = event.data || {};

  if (data.type === 'PREPARE_OFFLINE_SCANS') {
    event.waitUntil(offlineScans());
    return;
  }

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.filter(k => [STATIC_CACHE,RUNTIME_CACHE,SCAN_CACHE].includes(k)).map(k => caches.delete(k))))
    );
    return;
  }

  if (data.type === 'GET_CACHE_INFO' && event.ports && event.ports[0]) {
    event.waitUntil(
      caches.keys().then((keys) => {
        event.ports[0].postMessage({
          version: CACHE_VERSION,
          caches: keys
        });
      })
    );
  }
});

