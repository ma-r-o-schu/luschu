// LuSchu Übungsecke – Offline-Cache.
// Seiten und Themen werden beim ersten Öffnen gespeichert und danach auch ohne WLAN angezeigt.
// Bei Netz wird im Hintergrund aktualisiert (neue Themen erscheinen beim nächsten Öffnen).
const CACHE = "luschu-v4";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png",
  "fonts/andika-latin-400-normal.woff2", "fonts/andika-latin-700-normal.woff2", "fonts/fredoka-latin-600-normal.woff2",
  "icon-512.png", "einrichtung.html", "impressum.html", "datenschutz.html",
  "themen/index.json", "generatoren.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // YouTube & Statistik nie cachen
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => cached);
    return cached || fresh;
  }));
});
