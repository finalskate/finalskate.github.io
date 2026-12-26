/* outils.js — ce que les tests et reference.js ont en commun. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const RACINE = path.join(__dirname, "..");
/* La liste des guides vient de jeux.js : un nouveau guide est testé sans rien ajouter ici */
const GUIDES = vm.runInNewContext(fs.readFileSync(path.join(RACINE, "kh/jeux.js"), "utf8") + ";PRETS.map(j => ({ id: j.id, cle: j.cle }))");
const fichierRef = id => path.join(__dirname, "reference", id + ".json");
const lireRef = id => fs.existsSync(fichierRef(id)) ? JSON.parse(fs.readFileSync(fichierRef(id), "utf8")) : null;

/* Les sites des captures ne sont jamais sollicités par les tests : une image locale répond à leur place */
async function sansReseau(ctx) {
  await ctx.route(u => u.hostname !== "127.0.0.1", r => r.fulfill({ path: path.join(RACINE, "kh/icon-192.png") }));
}
/* Note toute erreur : exception, message d'erreur de la console, fichier du site introuvable */
function ecoute(page) {
  const l = [];
  page.on("pageerror", e => l.push("exception : " + e.message));
  page.on("console", m => { if (m.type() === "error") l.push("console : " + m.text()); });
  page.on("response", r => { if (r.status() >= 400) l.push(`${r.status()} : ${r.url()}`); });
  return l;
}
async function ouvre(page, id) {
  await page.goto(`/kh/${id ? "?jeu=" + id : ""}`);
  await page.locator("#app > *").first().waitFor();
}

/* Les id que data.js doit écrire en dur (jeu.js les calculerait par rang s'ils manquaient) : [où, id] */
function idsEnDur(id) {
  const lit = l => vm.runInNewContext(fs.readFileSync(path.join(RACINE, "kh", id, "data.js"), "utf8") + ";" + l);
  if (id === "kh1") return lit("SYNTH.flatMap(l => l.items.map(r => [r[0], r[2]]))");
  if (id === "com") return lit("[...DUOS.map(r => [r[1], r[5]]), ...DUOX.map(r => [r[0], r[3]]), ...RTOURS.map(r => [r[0], r[4]])]");
  if (id === "kh2") return lit("[...STORY.flatMap(s => s.l.map(r => [r[0], r[2]?.id])), ...SYNTH.flatMap(([, l]) => l.map(r => [r[0], r[5]]))]");
  return [];                                                               // guide plus récent : aucun calcul par rang dans son jeu.js
}

/* --- Les fonctions ci-dessous s'exécutent DANS la page d'un guide --------------------- */

/* id → titre, pour tout ce qui peut être coché. Un id qui change de titre = un décalage probable. */
function releveIds() {
  const o = {};
  for (const id of KNOWN) { const i = BY_ID.get(id); o[id] = i ? i.t || i.n || "" : ""; }
  if (typeof CRAFT !== "undefined") CRAFT.forEach(c => { o[c.id] = c.r[0] + (c.up ? " (améliorée)" : ""); });
  else if (typeof SYNTH !== "undefined") SYNTH.forEach(l => l.items.forEach(r => { o[r[2]] = r[0]; }));
  TROPHIES.forEach(t => { const [id, n] = Array.isArray(t) ? t : [t.id, t.t]; if (id) o[id] = n; });
  /* Les visites (paliers) sont elles aussi sauvegardées par leur rang */
  if (typeof STAGES !== "undefined") STAGES.forEach((s, n) => { o["étape n° " + n] = Array.isArray(s) ? s[1] : s.n || s.t || String(s); });
  return o;
}

/* Parcourt tous les écrans : début et fin du jeu, chaque onglet, chaque sous-onglet, volets ouverts.
   Rend l'empreinte de chaque écran, et les défauts trouvés. */
function parcours(version) {
  manette = version;
  const large = document.documentElement.clientWidth, ecrans = {}, defauts = new Set();
  const empreinte = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(16) + (b >>> 0).toString(16); };
  const fin = { future: true, now: false, hide: false };
  const etats = DEFAULTS.hero
    ? Object.keys(DEFAULTS.stage).flatMap(h => [[h + " début", { hero: h }], [h + " fin", { hero: h, ...fin, stage: typeof FIN !== "undefined" ? FIN : { sora: LAST.sora + 1, riku: LAST.riku + 1 } }]])
    : [["début", {}], ["fin", { ...fin, stage: STAGES.length - 1 }]];
  /* main rogne ce qui dépasse (overflow-x: clip) : la largeur de la page ne dirait rien, on mesure chaque élément */
  const deborde = (racine, nom) => {
    for (const e of racine.querySelectorAll("*")) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height || r.right <= large + 1 && r.left >= -1 || e.ownerSVGElement) continue;
      let p = e.parentElement; while (p && p !== racine && getComputedStyle(p).overflowX === "visible") p = p.parentElement;
      if (p && p !== racine) continue;                                     // rangée qui défile de côté, ou décor rogné exprès
      if (e.matches("svg") || getComputedStyle(e).position === "absolute") continue;
      defauts.add(`débordement : ${nom}, <${e.tagName.toLowerCase()} class="${e.getAttribute("class") || ""}"> de ${Math.round(r.left)} à ${Math.round(r.right)} : ${e.textContent.trim().slice(0, 50)}`);
    }
  };
  for (const [etat, val] of etats) {
    load({ ...structuredClone(DEFAULTS), ...val });
    for (const tab of TABS) {
      const vus = new Set(), file = [[tab, {}]];
      while (file.length) {
        const [nom, choix] = file.shift(), avant = structuredClone(S);
        Object.assign(S, choix, { tab }); render();
        const app = $("app"), ecran = `${etat} / ${nom}`;
        ecrans[ecran] = empreinte(app.innerHTML);
        app.querySelectorAll("details").forEach(d => { d.open = true; });
        deborde(app, ecran);
        if (version === "switch") { const b = app.textContent.match(/.{0,30}([△✕○▢□]|\b[LR][12]\b).{0,20}/); if (b) defauts.add(`bouton PlayStation sur Switch : ${ecran}, « ${b[0]} »`); }
        if (GUIDE.id !== "kh1") {                                          // KH1 est plus ancien : ses captures n'ont pas de légende
          app.querySelectorAll(".thumb").forEach(t => { if (!t.closest("figure")?.querySelector("figcaption")?.textContent.trim()) defauts.add(`capture sans légende : ${ecran}, ${t.dataset.title}`); });
        }
        app.querySelectorAll(".chips [data-set]").forEach(c => { const { set, val: v } = c.dataset, k = set + "=" + v; if (!vus.has(k)) { vus.add(k); file.push([`${tab} ${k}`, { ...choix, [set]: v }]); } });
        S = avant;
      }
    }
  }
  /* Fenêtres : réglages, filtres, ordre des mondes, et une fiche de tournée par élément du premier monde fourni */
  $("set").showModal(); deborde($("set"), "réglages"); $("set").close();
  drawFilters(); $("filters").showModal(); deborde($("filters"), "filtres"); $("filters").close();
  for (const m of JEU.mondes()) {
    const l = JEU.liste(m); if (!l.length) continue;
    openTour(m); for (R.n = 0; R.n <= l.length; R.n++) { drawTour(); deborde($("tour"), `tournée ${JEU.nom(m)}, fiche ${R.n + 1}`); }
    $("tour").close(); stack.length = 0; R = null;
  }
  return { ecrans, defauts: [...defauts] };
}
module.exports = { RACINE, GUIDES, fichierRef, lireRef, sansReseau, ecoute, ouvre, idsEnDur, releveIds, parcours };
