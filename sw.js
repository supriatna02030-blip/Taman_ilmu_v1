/* TamanIlmu - service worker.
   Utamakan jaringan (isi selalu terbaru). Jika offline, pakai salinan terakhir yang pernah dibuka.
   Font Google disimpan setelah pertama dimuat supaya huruf Arab tetap tampil saat offline.
   Jika file situs diubah banyak, naikkan angka pada CACHE agar salinan lama dibersihkan. */
const CACHE = "tamanilmu-v4";
const SHELL = ["./", "index.html", "css/style.css", "js/loader.js", "js/app.js", "data/manifest.json", "manifest.webmanifest", "icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf("tamanilmu") === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const keep = (c, req, res) => { if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; };
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(r => keep(c, req, r)))));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(r => caches.open(CACHE).then(c => keep(c, req, r)))
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
