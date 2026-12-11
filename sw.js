/* Cache is namespaced per app so activating this worker never deletes another app's offline copy. */
const P = 'buthoor-';
const V = P + 'v29';
const F = ['apple-touch-icon.png', './', 'index.html', 'pics.js', 'style.css', 'data.js', 'svg.js', 'app.js', 'bfx.js', 'games2.js', 'care.js', 'Cairo.ttf', 'icon.svg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.indexOf(P) === 0 && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || /bclips/.test(e.request.url)) return; e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(e.request, cp)); return res }).catch(() => caches.match('index.html')))); });
