/* ============================================================================
   demarre.js — choisit quoi ouvrir, puis charge seulement ces fichiers
   ./            l'accueil, avec tous les jeux
   ./?reprendre  le dernier guide ouvert (c'est ce que lance l'icône du téléphone)
   ./?jeu=com    un guide précis
   Chaque guide a ses propres variables : on n'en charge donc qu'un par page.
   ========================================================================== */
"use strict";
/* Petites lectures et écritures du téléphone, jamais bloquantes */
const lire = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage refusé : l'appli marche, sans mémoire */ } };

const demande = new URLSearchParams(location.search);
const GUIDE = PRETS.find(j => j.id === (demande.get("jeu") || (demande.has("reprendre") && lire("kh-dernier")))) || null;   // null = accueil
/* Ouvert en coulisses par l'accueil, juste pour recalculer un pourcentage */
const DISCRET = demande.has("discret");

(() => {
  const d = document, dossier = GUIDE ? GUIDE.id + "/" : "";
  d.documentElement.dataset.jeu = GUIDE ? GUIDE.id : "accueil";
  if (GUIDE) {
    d.title = `${GUIDE.titre}, guide`; d.querySelector("meta[name=theme-color]").content = GUIDE.fond;
    if (!DISCRET) ecrire("kh-dernier", GUIDE.id);
    if (demande.has("reprendre")) history.replaceState(null, "", "?jeu=" + GUIDE.id);   // une adresse claire, à recharger ou à partager
  }
  const pret = new Promise(ok => d.readyState === "loading" ? d.addEventListener("DOMContentLoaded", ok) : ok());
  const style = new Promise((ok, non) => { const l = d.createElement("link"); l.rel = "stylesheet"; l.href = GUIDE ? dossier + "style.css" : "accueil.css"; l.onload = ok; l.onerror = non; d.head.append(l); });
  const script = src => new Promise((ok, non) => { const s = d.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = non; d.head.append(s); });
  Promise.all([pret, style])
    .then(() => Promise.all((GUIDE ? ["moteur.js", dossier + "data.js", dossier + "jeu.js"] : ["moteur.js", "films.js", "accueil.js"]).map(script)))
    .catch(() => { d.getElementById("app").innerHTML = `<p class="note">Le guide n'a pas pu se charger. Vérifie ta connexion, puis recharge la page.</p>`; });
})();
