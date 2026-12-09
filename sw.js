// Online Exam: the site opens instantly and works without internet (pages only; exam data still needs internet)
const C = 'oe-v25';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './eng-data.js', './config.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const keep = u.origin === location.origin || /fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net/.test(u.host);
  if (!keep) return; // Apps Script data always comes fresh from the internet
  // the Apps Script link file: always try the internet first, so a new link works at once
  if (u.origin === location.origin && /config\.js$/.test(u.pathname)) { e.respondWith(fetch(r, { cache: 'no-store' }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put('./config.js', cp)); } return res; }).catch(() => caches.match('./config.js', { ignoreSearch: true }))); return; }
  // show the saved copy at once, refresh it in the background for next time
  e.respondWith(caches.open(C).then(c => c.match(r, { ignoreSearch: u.origin === location.origin }).then(hit => {
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit || c.match('./index.html'));
    return hit || net;
  })));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(ws => ws.length ? ws[0].focus() : self.clients.openWindow('./'))); });
