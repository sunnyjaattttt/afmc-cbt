/* ============================================================================
 * AFMC Pune Edition — NEET 2026 FTS & Pre-NEET CBT Service Worker (v7)
 * Production-grade offline engine for Android Tablet Chrome PWA
 * ============================================================================ */

const CACHE_VERSION = 'afmc-neet-cbt-16-v58';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

// Core files required for full offline CBT launch
const PRECACHE_URLS = [
  './',
  './index.html',
  './question-text.js',
  './q-images-1.js',
  './q-images-2.js',
  './tests-extra.js',
  './sol-images.js',
  './english-data.js',
  './features.js',
  './intro.js',
  './studio.css',
  './auth.js',
  './intro-worker.js',
  './anim.js',
  './readmark.js',
  './home.js',
  './notes-botany.js',
  './notes-others.js',
  './bgdots.js',
  './fx2.js',
  './fx3.js',
  './fx4.js',
  './bg-worker.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Max wait time for network-first HTML updates before falling back to cache
const NAVIGATION_TIMEOUT_MS = 4500; // (no longer blocks app start; see handleNavigationRequest)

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
    <p>Please connect to Wi-Fi once and tap Retry so all 16 NEET CBT tests can be cached for offline use.</p>
    <button onclick="location.reload()">Retry</button>
  </div>
</body>
</html>`;

/* ----------------------------------------------------------------------------
 * Utility Helpers
 * ---------------------------------------------------------------------------- */

function isSameOrigin(requestUrl) {
  try {
    return new URL(requestUrl).origin === self.location.origin;
  } catch (err) {
    return false;
  }
}

function isNavigationRequest(request) {
  return (
    request.mode === 'navigate' ||
    (request.method === 'GET' &&
      (request.headers.get('accept') || '').includes('text/html'))
  );
}

function isStaticAsset(urlString) {
  return /\.(png|jpg|jpeg|webp|svg|ico|json|css|js|woff2?)(\?.*)?$/i.test(urlString);
}

async function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(request, { signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timer);
  }
}

async function safeCachePut(cacheName, request, response) {
  if (!response || (!response.ok && response.type !== 'opaque')) return;
  try {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  } catch (err) {
    // Ignore quota or transient storage errors without breaking fetch
  }
}

async function precacheCoreAssets() {
  const cache = await caches.open(STATIC_CACHE);
  const results = await Promise.allSettled(
    PRECACHE_URLS.map(async (url) => {
      const req = new Request(url, { cache: 'reload' });
      const res = await fetch(req);
      if (res && res.ok) {
        await cache.put(url, res);
      }
    })
  );
  const failed = results.filter((r) => r.status === 'rejected').length;
  if (failed > 0) {
    console.warn(`[AFMC SW] ${failed} precache asset(s) skipped.`);
  }
}

async function cleanupOldCaches() {
  const keys = await caches.keys();
  const allowed = new Set([STATIC_CACHE, RUNTIME_CACHE]);
  await Promise.all(
    keys
      .filter((key) => !allowed.has(key))
      .map((key) => caches.delete(key))
  );
}

/* ----------------------------------------------------------------------------
 * Caching Strategies
 * ---------------------------------------------------------------------------- */

/**
 * Network-First with timeout for HTML / navigation requests.
 * Ensures users get new GitHub Pages deployments automatically when online,
 * while launching instantaneously from cache when offline or on slow Wi-Fi.
 */
async function handleNavigationRequest(request, event) {
  // Serve the cached app instantly (no waiting for the 4 MB HTML over slow Wi-Fi),
  // and refresh the cache in the background so the next open gets the newest version.
  const cached =
    (await caches.match(request, { ignoreSearch: true })) ||
    (await caches.match('./index.html', { ignoreSearch: true })) ||
    (await caches.match('./', { ignoreSearch: true }));

  const refresh = fetchWithTimeout(request, 60000)
    .then(async (networkResponse) => {
      if (networkResponse && networkResponse.ok) {
        await safeCachePut(STATIC_CACHE, './index.html', networkResponse.clone());
        await safeCachePut(STATIC_CACHE, request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => null);

  if (cached) {
    if (event && event.waitUntil) event.waitUntil(refresh);
    return cached;
  }

  const fresh = await refresh;
  if (fresh && fresh.ok) return fresh;

  return new Response(OFFLINE_FALLBACK_HTML, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

/**
 * Stale-While-Revalidate for icons, manifest, scripts, and stylesheets.
 * Serves instantly from cache and refreshes silently in the background.
 */
async function handleStaticAsset(request, event) {
  const cached = await caches.match(request, { ignoreSearch: true });
  const networkPromise = fetch(request)
    .then(async (response) => {
      await safeCachePut(RUNTIME_CACHE, request, response);
      return response;
    })
    .catch(() => null);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const fresh = await networkPromise;
  if (fresh) return fresh;

  return new Response('', { status: 504, statusText: 'Offline' });
}

/**
 * Safe Cache-First for external CDNs (optional Tailwind/Chart.js fallback).
 * Never crashes the app when offline.
 */
async function handleExternalAsset(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    await safeCachePut(RUNTIME_CACHE, request, response);
    return response;
  } catch (err) {
    return new Response('', { status: 204 });
  }
}

/* ----------------------------------------------------------------------------
 * Service Worker Lifecycle Events
 * ---------------------------------------------------------------------------- */

self.addEventListener('install', (event) => {
  event.waitUntil(
    precacheCoreAssets().then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    cleanupOldCaches().then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = request.url;
  if (!url.startsWith('http://') && !url.startsWith('https://')) return;

  if (isNavigationRequest(request)) {
    event.respondWith(handleNavigationRequest(request, event));
    return;
  }

  if (isSameOrigin(url) && isStaticAsset(url)) {
    event.respondWith(handleStaticAsset(request, event));
    return;
  }

  if (!isSameOrigin(url)) {
    event.respondWith(handleExternalAsset(request));
    return;
  }

  event.respondWith(handleStaticAsset(request, event));
});

/* ----------------------------------------------------------------------------
 * Message Channel (manual update / cache management support)
 * ---------------------------------------------------------------------------- */

self.addEventListener('message', (event) => {
  const data = event.data || {};

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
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

