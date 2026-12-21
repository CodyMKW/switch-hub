// Switch Hub service worker.
// Goal: make the app installable and let the shell open offline (so you can
// still browse a locally loaded SD card without a connection). Strategy is
// stale-while-revalidate for the app itself: it opens instantly from the saved
// copy, and a newer one is fetched in the background. When the background copy
// differs, the page is told so it can offer a Reload. The notice page's
// status.json is always network-first so a maintenance notice is never stale.
const CACHE = 'switch-hub-v9';
const SHARE = 'switch-hub-share'; // files shared into the app from another app, held until the page picks them up
const SHELL = ['./', 'index.html', 'app.html', 'notice.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'logo.png', 'favicon.svg', 'game_ids.json'].concat(['mario', 'luigi', 'peach', 'yoshi', 'bowser', 'l', 'light', 'monica', 'amelia', 'jinshi', 'maomao', 'myne', 'tanya', 'ganon', 'kirby', 'link', 'donkeykong', 'goku', 'inkling', 'kanna', 'momo', 'octoling', 'pikachu', 'senku'].map((id) => 'Avatars/' + id + '.webp'));
// The one cross-origin script the app needs to start (PeerJS).
const CDN_ALLOW = ['https://unpkg.com/peerjs@'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method === 'POST' && new URL(req.url).searchParams.has('share')) { event.respondWith(takeShare(event)); return; }
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const allowedCdn = CDN_ALLOW.some((p) => req.url.startsWith(p));
  if (!sameOrigin && !allowedCdn) return; // presence APIs, Discord, fonts etc. always go straight to the network
  if (url.pathname.endsWith('/status.json')) { event.respondWith(networkFirst(req)); return; }
  if (req.headers.has('range') || url.pathname.includes('/music/')) return; // big media streams straight from the network
  event.respondWith(staleWhileRevalidate(event, req));
});

// Share target: another app shares a picture or clip to Switch Hub. Park the files in a cache, then open the app.
async function takeShare(event) {
  try {
    const form = await event.request.formData();
    const cache = await caches.open(SHARE);
    await Promise.all((await cache.keys()).map((k) => cache.delete(k)));
    let i = 0;
    for (const f of form.getAll('media')) {
      if (!f || !f.size) continue;
      await cache.put('shared/' + (i++), new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(f.name || 'shared') } }));
    }
  } catch (e) { /* fall through: the app tells the person nothing arrived */ }
  return Response.redirect('app?shared=1', 303);
}

function networkFirst(req) {
  return fetch(req)
    .then((res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); } return res; })
    .catch(() => caches.match(req).then((hit) => hit || Response.error()));
}

const versionOf = (res) => res && (res.headers.get('etag') || res.headers.get('last-modified') || res.headers.get('content-length'));

function staleWhileRevalidate(event, req) {
  const nav = req.mode === 'navigate';
  return caches.open(CACHE).then((cache) =>
    cache.match(req, { ignoreSearch: nav }).then((hit) => {
      const update = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const before = versionOf(hit), after = versionOf(res), copy = res.clone();
            const done = cache.put(nav ? req.url.split('?')[0] : req, copy).catch(() => {});
            if (hit && nav && before && after && before !== after) {
              done.then(() => self.clients.matchAll({ type: 'window' })).then((cs) => cs.forEach((c) => c.postMessage({ type: 'hub-update' })));
            }
          }
          return res;
        })
        .catch(() => null);
      if (hit) { event.waitUntil(update); return hit; }
      return update.then((res) => res || (nav ? cache.match('app.html') : null) || Response.error());
    })
  );
}
