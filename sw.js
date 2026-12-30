// Garde l'appli disponible hors connexion (les données en direct restent en cache côté page).
const CACHE = "mon-quotidien-v265";
const PHOTOS = "mon-quotidien-photos"; // photos des recettes : gardées après la première visite, même sans internet
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon.svg", "apple-touch-icon.png", "jsbarcode.min.js", "dhikr.json", "airports.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== PHOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method === "GET" && url.hostname === "upload.wikimedia.org") {
    e.respondWith(caches.open(PHOTOS).then(c => c.match(url.href).then(hit => hit || fetch(url.href, { mode: "cors", credentials: "omit" }).then(r => { if (r.ok) c.put(url.href, r.clone()); return r; }))));
    return;
  }
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(self.clients.openWindow("./#agenda")); });
