// LuSchu Übungsecke – Offline-Cache.
// Statische Teile (Schriften, Icons) werden sofort aus dem Cache bedient.
// Seiten, Skript und Themen-Daten werden zuerst aus dem Netz geholt, damit neue Inhalte sofort erscheinen;
// nur ohne Netz (offline) wird auf die zuletzt gespeicherte Fassung zurückgegriffen.
// Wichtig: Bei jeder inhaltlichen Änderung die Versionsnummer hochzählen (v6 → v7 …).
// Das lässt den Service Worker eine neue Version erkennen und den Update-Hinweis in index.html auslösen.
const CACHE = "luschu-v13";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png",
  "fonts/andika-latin-400-normal.woff2", "fonts/andika-latin-700-normal.woff2", "fonts/fredoka-latin-600-normal.woff2",
  "icon-512.png", "einrichtung.html", "impressum.html", "datenschutz.html",
  "themen/index.json", "proben/index.json", "generatoren.js", "i18n-erzieher.js", "i18n-ui.js", "i18n-erzieher-ru.js", "schreibwerkstatt.js", "lernwoerter.json", "qrcode.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // YouTube & Statistik nie cachen
  const path = url.pathname;
  const isFresh = /\.(html|json)$/i.test(path) || path === "/" || path.endsWith("/") || path.endsWith("generatoren.js") || path.endsWith("i18n-erzieher.js") || path.endsWith("i18n-ui.js") || path.endsWith("i18n-erzieher-ru.js") || path.endsWith("schreibwerkstatt.js");

  e.respondWith(caches.open(CACHE).then(async cache => {
    if (isFresh) {
      // Network-first / Stale-while-revalidate: neue Inhalte erscheinen sofort, offline greift der letzte Stand.
      try { const fresh = await fetch(e.request); if (fresh.ok) cache.put(e.request, fresh.clone()); return fresh; }
      catch (err) { const cached = await cache.match(e.request, { ignoreSearch: true }); if (cached) return cached; throw err; }
    }
    // Cache-first für statische Assets (Schriften, Icons): schnell, ändert sich praktisch nie.
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => cached);
    return cached || fresh;
  }));
});
