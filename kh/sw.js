/* ============================================================================
   sw.js — service worker : fait fonctionner tous les guides sans connexion
   - Fichiers : réseau d'abord (toujours à jour), cache si hors ligne ou si le
     réseau met plus de 3 secondes. La liste suit jeux.js : rien à ajouter ici.
   - Captures : cache d'abord, elles ne changent pas. Celles gardées par les deux
     anciennes applis (caches kh15-img et khcom-img) servent encore.
   ========================================================================== */
importScripts("jeux.js");
const APP = "kh-app", IMG = "kh-img", SITES = ["www.destinyislands.com", "universalsoluce.com", "www.gamerguides.com"];
const FILES = ["./", "commun.css", "legendes.css", "accueil.css", "jeux.js", "demarre.js", "moteur.js", "films.js", "accueil.js", "manifest.webmanifest", "titre.woff2", "icon-192.png", "icon-512.png",
  ...PRETS.flatMap(j => ["data.js", "jeu.js", "style.css", "icone.png"].map(f => `${j.id}/${f}`))];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;

  if (SITES.includes(url.hostname)) {
    e.respondWith((async () => {
      const key = e.request.url.split("#")[0];                // « #g » et « #d » : même fichier
      const hit = await caches.match(key);                    // cherche dans tous les caches, anciens compris
      if (hit) return hit;
      const res = await fetch(e.request);
      /* Réponse « opaque » : le navigateur cache son statut, moteur.js retire les ratées */
      if (res.ok || res.type === "opaque") { const copie = res.clone(); e.waitUntil(caches.open(IMG).then(c => c.put(key, copie)).catch(() => {})); }
      return res;
    })());
    return;
  }

  /* On ne touche qu'aux fichiers de CE dossier : pas à tes autres pages GitHub */
  if (!e.request.url.startsWith(self.registration.scope)) return;
  const key = url.origin + url.pathname;                      // « ?jeu=… » : toujours la même page
  e.respondWith((async () => {
    const c = await caches.open(APP);
    const net = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) { const copie = r.clone(); e.waitUntil(c.put(key, copie)); } return r; });
    const late = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([net, late]); }
    catch { return (await c.match(key)) || net; }
  })());
});
