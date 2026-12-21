/* ============================================================================
   sw.js — service worker : fait fonctionner le guide sans connexion
   - Fichiers du guide : réseau d'abord (toujours à jour), cache si hors ligne
     ou si le réseau met plus de 3 secondes.
   - Captures : cache d'abord, elles ne changent pas.
   ========================================================================== */
const APP = "kh15-app", IMG = "kh15-img";
const FILES = ["./", "index.html", "data.js", "app.js", "manifest.webmanifest", "titre.woff2", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;

  if (["www.destinyislands.com", "universalsoluce.com", "www.gamerguides.com"].includes(url.hostname)) {
    e.respondWith(caches.open(IMG).then(async c => {
      const key = e.request.url.split("#")[0];                // « #g » et « #d » : même fichier
      const hit = await c.match(key);
      if (hit) return hit;
      const res = await fetch(e.request);
      /* Réponse « opaque » : le navigateur cache son statut, app.js retire les ratées */
      if (res.ok || res.type === "opaque") e.waitUntil(c.put(key, res.clone()).catch(() => {}));
      return res;
    }));
    return;
  }

  /* On ne touche qu'aux fichiers de CE dossier : pas à tes autres pages GitHub */
  if (!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(APP);
    const net = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; });
    const late = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([net, late]); }
    catch { return (await c.match(e.request, { ignoreSearch: true })) || net; }
  })());
});
