// Généré au build par src/pwa/service-worker.ts : ne pas modifier à la main.
const VERSION = 'mv2-1h51hcw'
const FICHIERS = ["./","index.html","assets/index-DPHB0qbJ.js","assets/big-shoulders-display-latin-ext-wght-normal-EP2r9iG4.woff2","assets/big-shoulders-display-latin-wght-normal-Bn_gnr7w.woff2","assets/big-shoulders-display-vietnamese-wght-normal-B-JM5mJH.woff2","assets/index-BZSjfOgU.css","assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","assets/plus-jakarta-sans-vietnamese-wght-normal-qRpaaN48.woff2","manifest.webmanifest","icons/icone.svg","icons/icone-192.png","icons/icone-512.png","icons/apple-touch-icon.png"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('mv2-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  // Toute ouverture de page (avec ou sans ?r=..., #/route) reçoit la page de l'app en cache.
  const cle = req.mode === 'navigate' ? 'index.html' : req
  // ignoreVary : le serveur répond « Vary: Origin » et la page envoie un Origin que l'installation n'envoyait pas.
  e.respondWith(caches.match(cle, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(req)))
})
