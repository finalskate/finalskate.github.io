/* Ancienne adresse du guide : ne garde plus que la page qui mène au nouveau (dossier kh/).
   Les captures déjà téléchargées (cache « khcom-img ») restent : le nouveau guide s'en sert. */
const APP = "khcom-app", FILES = ["./", "index.html"];
self.addEventListener("install", e => { e.waitUntil(caches.delete(APP).then(() => caches.open(APP)).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate" && e.request.url.startsWith(self.registration.scope)) e.respondWith(fetch(e.request, { cache: "no-cache" }).catch(() => caches.match("./")));
});
