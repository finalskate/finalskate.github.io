/* ============================================================================
   app.js — affichage, filtres, tournées, sauvegarde et mode hors ligne
   Principe : un objet `S` (l'état), render() redessine l'onglet courant, et une
   seule écoute de clic (data-…) pour tout le contenu.
   ========================================================================== */
"use strict";
const $ = id => document.getElementById(id);
const KEY = "kh15-guide-v2";

/* ---------- Éléments suivis -------------------------------------------------- */
SYNTH.forEach((l, i) => l.items.forEach((r, j) => r.push(`y${i}${j}`)));   // r = [nom, recette, id]
const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n);
const BLADES = KEYS.map(k => { const [id, w, by] = KEYX[k[0]]; return { id, w, by, st: k[5], t: k[0], s: `Att. +${k[1]}, MP ${signed(k[2])}, portée ${k[3].toLowerCase()}`, d: KEYHOW[k[0]] || k[4] + ".", base: k[0] === "Chaîne royale" }; });
const flat = l => l.flatMap(g => g.items.map(i => ({ ...i, w: g.w })));
const tag = (l, k) => l.map(i => ({ ...i, k }));
/* FINDS : tout ce qui se trouve quelque part. L'ordre des types = ordre des tournées. */
const FINDS = [
  ...tag(BLADES, "key"), ...tag(SUMMONS, "inv"), ...tag(RARE, "rare"), ...tag(STAFFS, "staff"), ...tag(SHIELDS, "shield"), ...tag(BREVETS, "brev"), ...tag(ACCS, "acc"),
  ...tag(flat(TRIO), "trio"), ...tag(flat(DALM), "dalm"), ...tag(PAGES.map(i => ({ ...i, w: i.t, t: "Page déchirée" })), "page"),
  ...tag(CARDS.map(i => ({ ...i, w: "Ville de Traverse" })), "card"), ...tag(GAMES, "game"), ...tag(COLISEE.map(i => ({ ...i, w: "Colisée de l'Olympe" })), "cup"), ...tag(REPORTS, "rap")
];
const KINDS = { key: "Keyblade", inv: "Invocation", rare: "Objet rare", staff: "Sceptre", shield: "Bouclier", brev: "Brevet", acc: "Accessoire", trio: "Marque Trio", dalm: "Dalmatiens", page: "Page", card: "Carte postale", game: "Mini-jeu", cup: "Coupe", rap: "Rapport" };
const PLURAL = { key: "Keyblades", inv: "Invocations", rare: "Objets rares", staff: "Sceptres", shield: "Boucliers", brev: "Brevets", acc: "Accessoires", trio: "Trio", dalm: "Dalmatiens", page: "Pages", card: "Cartes postales", game: "Mini-jeux", cup: "Coupes", rap: "Rapports" };
const WORLDS = ["Ville de Traverse", "Pays des Merveilles", "Colisée de l'Olympe", "Jungle Profonde", "Forêt des Rêves Bleus", "Agrabah", "Monstro", "Atlantica", "Ville d'Halloween", "Pays Imaginaire", "Forteresse Oubliée", "Fin du Monde"];
const STEPS = STORY.flatMap(s => s.items);
const BY_ID = new Map([...FINDS, ...BOSS, ...STEPS, ...TROPHIES.filter(t => t.id)].map(i => [i.id, i]));
/* Complète chaque élément : accès détaillé, et capture du même lieu s'il n'en a pas */
for (const [p, l] of Object.entries(AT)) l.forEach(id => { BY_ID.get(id).at = PLACES[p]; });
for (const [id, l] of Object.entries(HD)) BY_ID.get(id).img ||= l;
for (const [id, [p, l]] of Object.entries(HDLOC)) { const i = BY_ID.get(id); if (!i.img) { i.img = l; i.loc = `${i.w}, ${p}`; } }
FINDS.forEach(i => { const b = i.by?.[0] === "b" && BY_ID.get(i.by); if (!i.img && b?.img) { i.img = b.img; i.duel = 1; } });   // butin d'un boss : capture du combat
for (const [id, from] of Object.entries(LOC)) { const i = BY_ID.get(id), f = BY_ID.get(from); if (!i.img) { i.img = [f.img.at(-1)]; i.loc = `${f.w}, ${f.t}`; } }
/* Page illustrée la plus utile, pour les éléments sans aucune capture */
const SITE = { game: "quetes-foret-des-reves-bleus", rap: "quetes-rapports-ansem", acc: "inventaire-accessoires" };
const guideOf = i => i.url || (SITE[i.k] ? KHD + SITE[i.k] + ".html" : (STORY.filter(s => s.w.startsWith(i.w)).at(-1) || STORY[1]).url);
const BASE = new Set(FINDS.filter(i => i.base).map(i => i.id));            // armes de départ : toujours acquises
const ALL = [...FINDS, ...BOSS, ...STEPS].map(i => i.id).concat(synthIds()).filter(i => !BASE.has(i));
const KNOWN = new Set([...ALL, ...TROPHIES.map(t => t.id).filter(Boolean)]);

/* ---------- Liens entre éléments (voir LINKS dans data.js) -------------------- */
const LINK = {};
const link = (a, b) => (LINK[a] ||= []).push(b);
for (const p of LINKS.split(/\s+/)) { const [, a, op, b] = p.match(/^(\w+)([=>])(\w+)$/); link(a, b); if (op === "=") link(b, a); }
FINDS.forEach(i => { if (!i.by) return; link(i.by, i.id); if (i.by[0] === "t") link(i.id, i.by); });   // butin d'une Trio : les deux vont ensemble
/* Preuves (voir PROOF dans data.js) : en montant seulement, et seulement quand on coche */
const IMPLY = {};
const imply = (x, y) => (IMPLY[x] ||= []).push(y);
for (const p of PROOF.split(/\s+/)) imply(...p.split(">"));
FINDS.forEach(i => { if (i.by && !SOFT.includes(i.id)) imply(i.id, i.by); if (i.y) imply(i.id, "c3"); });
const LOOT = id => FINDS.filter(i => i.by === id && i.k !== "rap");         // ce qu'un élément rapporte en même temps
const isTrio = id => id?.[0] === "t";

/* ---------- État sauvegardé --------------------------------------------------- */
const DEFAULTS = { v: 7, done: {}, stage: 0, future: false, tab: "home", kind: "all", world: "all", now: true, hide: true, bossKind: "story", gearKind: "key", synthKind: "recipes" };
let S = { ...DEFAULTS };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast("Sauvegarde impossible sur ce navigateur."); } };
const done = id => BASE.has(id) || !!S.done[id];
/* Coche (ou décoche) un élément et tout ce qui arrive avec lui */
function setDone(id, v, seen = new Set()) {
  if (seen.has(id)) return; seen.add(id);
  if (v) S.done[id] = 1; else delete S.done[id];
  (LINK[id] || []).forEach(x => setDone(x, v, seen));
  if (v) (IMPLY[id] || []).forEach(x => { if (!done(x)) setDone(x, true, seen); });
}
/* Remet un état chargé au format actuel, quelle que soit la version d'origine */
function load(o) {
  if (!o.v) o.stage = (o.stage || 0) + 8;                                 // 1re version : l'étape 0 était Atlantica
  const list = Object.keys(o.done || {}).filter(i => KNOWN.has(i));
  if (o.jaune) list.push("c3");                                           // ancienne case « J'ai la Trio jaune »
  const old = (o.v || 0) < 4;
  S = { ...DEFAULTS, ...o, v: 7, done: {}, stage: STAGES[o.stage] ? o.stage : 0 };
  if (old) Object.assign(S, { tab: "home", kind: "all", world: "all", hide: true });
  if ((o.v || 0) < 5) S.hide = true;                                       // cochés masqués par défaut
  if ((o.v || 0) < 6) ["a601", "a604", "s302", "s505", "s506"].filter(x => S.done[x] || list.includes(x)).forEach(x => list.push(...LINK[x].filter(isTrio)));   // Trio imposées par l'histoire
  delete S.jaune;
  list.forEach(i => old ? setDone(i, true) : (S.done[i] = 1));            // ajoute ce que les anciennes versions ne liaient pas
  if ((o.v || 0) < 7) list.forEach(i => (IMPLY[i] || []).forEach(x => { if (!done(x)) setDone(x, true); }));   // rattrape les coupes gagnées en solo, etc.
}
try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) load(o); } catch { /* stockage illisible : on repart de zéro */ }

const count = list => list.filter(i => done(i.id)).length;
/* Accessible à l'étape choisie ? Les Trio jaunes demandent en plus la Coupe Hercule. */
const reachable = i => i.st <= S.stage && (!i.y || done("c3"));
/* `by` : arrive tout seul avec un autre élément. `shop` : s'achète. Inutile de les chercher. */
const hunt = i => !i.shop && !i.base && !(i.by && !done(i.by));            // source faite mais objet pas coché : on le remontre
/* Conditions qui se comptent : chiots sauvés pour la 1re page, Pages trouvées pour la Forêt */
const PUPS = () => count(FINDS.filter(i => i.k === "dalm")) * 3, SHEETS = () => count(FINDS.filter(i => i.k === "page"));
function short(i) {
  if (i.id === "p1") { const n = 51 - PUPS(); return n > 0 ? `${n} Dalmatiens de plus` : ""; }
  const need = { f2: 1, f3: 2, f4: 3, f5: 4, f6: 5 }[i.id], n = need ? need - SHEETS() : 0;
  return n > 0 ? `${n} Page${n > 1 ? "s" : ""} déchirée${n > 1 ? "s" : ""} de plus` : "";
}
const blocked = i => missing(i).length > 0 || !!short(i);
const missing = i => (NEED[i.id] || []).filter(n => !done(n));
/* Intérêt d'un détour : 0 si l'arme n'apporte rien de mieux que celles déjà obtenues */
const own = n => Math.max(...KEYS.filter(k => done(KEYX[k[0]][0])).map(k => k[n]));
function gain(i) {
  if (!GAIN[i.id] || done(i.id)) return 0;
  const k = i.k === "key" && KEYS.find(x => x[0] === i.t);
  return k && k[1] <= own(1) && k[2] <= own(2) ? 0 : GAIN[i.id][0];
}
const why = i => GAIN[i.id][1].replace("{n}", FINDS.filter(x => !done(x.id) && (NEED[x.id] || []).includes(i.id)).length);
/* Tournée : l'utile d'abord, chaque Trio juste avant ce qu'elle ouvre, et en dernier ce qui bloque encore */
function todo(w) {
  const l = FINDS.filter(i => i.w === w && hunt(i) && reachable(i) && !done(i.id)), here = new Set(l.map(i => i.id)), out = [];
  const stuck = i => !!short(i) || missing(i).some(n => !here.has(n));
  const add = i => { if (out.includes(i)) return; missing(i).forEach(n => here.has(n) && add(l.find(x => x.id === n))); out.push(i); l.filter(x => (NEED[x.id] || []).includes(i.id) && missing(x).length === 1 && isTrio(i.id)).forEach(add); };
  [...l].sort((a, b) => stuck(a) - stuck(b) || gain(b) - gain(a)).forEach(add);
  return out;
}
const backlog = () => [...STORY.filter(s => s.st < S.stage).flatMap(s => s.items.filter(i => !i.o)), ...BOSS.filter(b => !b.x && b.st < S.stage)].filter(i => !done(i.id));

/* ---------- Mondes : une couleur et un symbole chacun, repris partout ----------- */
/* Dessins originaux, en traits simples sur une grille de 24. Ordre de WORLDS. */
const GLYPH = {
  "Ville de Traverse": ["#f2a33c", "M12 2v3M8 5h8l1.5 3h-11zM8 8l1 10h6l1-10M7 18h10M12 11v4"],                                  // lanterne
  "Pays des Merveilles": ["#ee6a92", "M12 3c4 4 7 6.5 7 10a3.5 3.5 0 0 1-6.2 2.2L14.5 21h-5l1.7-5.8A3.5 3.5 0 0 1 5 13c0-3.5 3-6 7-10z"],  // pique
  "Colisée de l'Olympe": ["#f4d35e", "M4 4h16v3H4zM6 20h12M7 7v13M17 7v13M10.5 7v13M13.5 7v13"],                                // colonne
  "Jungle Profonde": ["#46c57c", "M5 20C4 10 9 4 20 4c0 11-6 16-15 16zM5 20 14 10"],                                              // feuille
  "Forêt des Rêves Bleus": ["#b4d957", "M6 8h12M7 8c-3 4-2 12 2 12h6c4 0 5-8 2-12M8 5h8v3H8zM8 13c2 2 3-1 4 1s3 0 4-1"],          // pot
  "Agrabah": ["#f58342", "M18 15.5A8 8 0 1 1 11 4a6.5 6.5 0 0 0 7 11.5zM17 4l.8 2.2L20 7l-2.200.8L17 10l-.8-2.2L14 7l2.2-.8z"],                // croissant
  "Monstro": ["#7d9cf0", "M12 20c0-5-1-7-3-9-3 1-6-1-6-6 4-.5 7 1 9 4 2-3 5-4.5 9-4 0 5-3 7-6 6-2 2-3 4-3 9z"],                       // queue de baleine
  "Atlantica": ["#2fc4d2", "M12 21V4M12 4l-2 3M12 4l2 3M5 6v4a7 7 0 0 0 14 0V6M5 6 3.5 8.5M19 6l1.5 2.500"],                             // trident
  "Ville d'Halloween": ["#a77df0", "M12 7c-9-3-11 12-4 13h8c7-1 5-16-4-13zM12 7c0-2 1-4 3-4M7.5 12l3 1.5-3 1zM16.5 12l-3 1.5 3 1zM8 17h8"],  // citrouille
  "Pays Imaginaire": ["#5cb0f5", "M11 3v13M11 4c5 2 7 6 7 10h-7M11 6c-3 2-5 5-5 8h5M3 17h18l-3 4H6z"],                             // voilier
  "Forteresse Oubliée": ["#cf74dd", "M7 21V9l5-6 5 6v12zM4 21h16M10.5 21v-4a1.5 1.5 0 0 1 3 0v4M12 9v3"],                          // tour
  "Fin du Monde": ["#d5def5", "M12 4a4 4 0 0 1 2.3 7.3L16 20H8l1.7-8.7A4 4 0 0 1 12 4z"]                                        // serrure
};
const STAR = ["#f2c14e", "M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"];                                             // hors des mondes
/* Retrouve le monde derrière un libellé libre (« Colisée, Match d'Or »…). La Caverne d'abord : elle est « aux Merveilles ». */
const WHERE = [[/Caverne|Agrabah/, 5], [/Traverse/, 0], [/Merveilles/, 1], [/Colisée/, 2], [/Jungle/, 3], [/Rêves/, 4], [/Monstro/, 6], [/Atlantica/, 7], [/Halloween/, 8], [/Imaginaire/, 9], [/Forteresse/, 10], [/Fin du Monde/, 11]];
const worldOf = s => WORLDS[WHERE.find(x => x[0].test(s))?.[1]];
const tint = s => (GLYPH[worldOf(s)] || STAR)[0];
const glyph = s => { const [c, p] = GLYPH[worldOf(s)] || STAR; return `<svg class="gl" viewBox="0 0 24 24" style="color:${c}" aria-hidden="true"><path d="${p}"/></svg>`; };

/* Le vitrail : un pétale par monde, qui s'allume du centre vers le bord selon ce qui y est coché */
function rose() {
  const C = 160, step = Math.PI / 6, at = (r, t) => `${(C + r * Math.sin(t)).toFixed(1)} ${(C - r * Math.cos(t)).toFixed(1)}`;
  const here = worldOf(STAGES[S.stage]);
  let defs = "", glass = "", ring = "";
  WORLDS.forEach((w, n) => {
    const all = FINDS.filter(i => i.w === w && !i.shop && !i.base), ok = count(all), f = ok / all.length, [c, p] = GLYPH[w];
    const a = (n - .5) * step, b = (n + .5) * step, m = n * step, edge = 50 + 104 * f;
    const petal = `M${at(50, a)}L${at(124, a)}Q${at(150, a + .06)} ${at(154, m)}Q${at(150, b - .06)} ${at(124, b)}L${at(50, b)}A50 50 0 0 0 ${at(50, a)}Z`;
    /* Dégradé à arête nette : allumé jusqu'à `edge`, éteint au-delà */
    defs += `<radialGradient id="r${n}" gradientUnits="userSpaceOnUse" cx="${C}" cy="${C}" r="154"><stop offset=".3" stop-color="${c}"/><stop offset="${(edge / 154).toFixed(3)}" stop-color="${c}" stop-opacity="${f ? .82 : .27}"/><stop offset="${(edge / 154).toFixed(3)}" stop-color="${c}" stop-opacity=".27"/></radialGradient>`;
    glass += `<g class="petal${w === here ? " here" : ""}" role="button" tabindex="0" data-rose="${w}" aria-label="${w} : ${ok} sur ${all.length}">
      <path class="pane" d="${petal}" fill="url(#r${n})"/>
      <path class="shard" d="M${at(50, a)}L${at(92, m)}L${at(124, a)}Z"/><path class="shard two" d="M${at(92, m)}L${at(124, b)}Q${at(150, b - .06)} ${at(154, m)}Z"/>
      <path class="lead" d="M${at(50, a)}L${at(92, m)}L${at(50, b)}M${at(124, a)}L${at(92, m)}L${at(124, b)}M${at(92, m)}L${at(154, m)}"/>
      <path class="lead" d="${petal}"/>
      <g transform="translate(${at(118, m).replace(" ", ",")}) scale(1.05) translate(-12,-12)"><circle cx="12" cy="12" r="16"/><path class="sym" d="${p}" style="stroke:${c}"/></g></g>`;
    if (w === here) ring = `<path class="gilt" d="${petal}"/>`;
  });
  const pc = Math.floor(ALL.filter(done).length / ALL.length * 100);
  return `<section class="rose"><svg viewBox="0 0 320 320" role="group" aria-label="Complétion par monde"><defs>${defs}</defs>${glass}${ring}
    <circle class="hub" cx="${C}" cy="${C}" r="46"/><circle class="hub in" cx="${C}" cy="${C}" r="40"/><text x="${C}" y="${C + 4}">${pc} %</text><text class="sub" x="${C}" y="${C + 21}">du jeu</text></svg>
    <p>Touche un monde pour voir ce qu'il y reste.</p></section>`;
}

/* ---------- Petits composants HTML -------------------------------------------- */
/* Tout le texte vient de data.js ; la recherche n'est jamais réinjectée dans la page. */
const tick = (id, title, desc = "", extra = "") =>
  `<button class="tick" role="checkbox" aria-checked="${done(id)}" data-tick="${id}"><span class="box">✓</span><span>${extra}<b>${title}</b>${desc ? `<span class="d">${desc}</span>` : ""}</span></button>`;
const chips = (key, opts, cls = "") => `<div class="chips ${cls}">` + opts.map(([v, l]) =>
  `<button class="chip" data-set="${key}" data-val="${v}" aria-pressed="${S[key] === v}">${l}</button>`).join("") + `</div>`;
const toggle = (key, label) => `<button class="chip soft" data-flip="${key}" aria-pressed="${S[key]}">${label}</button>`;
const where = () => `<label class="where"><span>Où en es-tu ?</span><select data-stage>` +
  STAGES.map((s, i) => `<option value="${i}" ${i === S.stage ? "selected" : ""}>${s}</option>`).join("") + `</select></label>`;
const ext = (url, label) => `<a class="go" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const COLORS = { bleu: "bleue", rouge: "rouge", vert: "verte", jaune: "jaune", blanc: "blanche" };
/* Étiquette : type, puis ce qui vient avec. Tout ce qui dépend d'une Trio porte sa pastille. */
const dot = c => `<i class="dot" style="background:var(--${c})"></i>`;
const name = i => KINDS[i.k] + (i.k === "trio" ? " " + COLORS[i.c] : i.n ? " " + i.n : "");
const kindOf = i => {
  const loot = LOOT(i.id).map(x => x.k === "dalm" || x.k === "card" ? name(x) : x.t), trio = [i.by, ...(NEED[i.id] || [])].filter(isTrio).map(t => BY_ID.get(t));
  const seals = missing(i).filter(n => n[0] === "w");                      // brevets manquants, résumés en une ligne
  const lack = [short(i), seals.length && `${seals.length} brevet${seals.length > 1 ? "s" : ""} (${seals.map(n => BY_ID.get(n).t.slice(7)).join(", ")})`, ...missing(i).filter(n => SHORT[n]).map(n => SHORT[n])].filter(Boolean);
  return `<span class="kind">${i.c ? dot(i.c) : ""}${name(i)}${loot.length ? " + " + loot.join(", ") : ""}</span>`
    + trio.map(t => `<span class="kind req">${dot(t.c)}Trio ${COLORS[t.c]}${done(t.id) ? " ✓" : " : " + (t.w === i.w ? "" : t.w + ", ") + t.t}</span>`).join("")
    + (lack.length ? `<span class="late">Il te faut d'abord : ${lack.join(", ")}</span>` : "");
};
const lateOf = i => reachable(i) ? "" : `<span class="late">${i.y && i.st <= S.stage ? "Demande la Trio jaune (Coupe Hercule)" : "Plus tard : " + STAGES[i.st]}</span>`;
const img = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
const moreOf = i => MORE[i.id] ? `<details class="way"><summary>En détail</summary><ul>${MORE[i.id].map(x => `<li>${x}</li>`).join("")}</ul></details>` : "";
const atOf = i => i.at ? `<details class="way"><summary>Comment y aller</summary><p>${i.at[0].toUpperCase() + i.at.slice(1)}</p></details>` : "";
/* Ligne : la vignette ouvre la capture en grand, le reste coche. « Lieu » = capture du même endroit. */
const row = i => `<article class="row">${i.img
  ? `<button class="thumb${i.loc ? " loc" : ""}" data-view="${i.id}" aria-label="Voir la capture : ${i.t}">${img(i.img[0], "")}${i.loc ? "<em>Même lieu</em>" : i.duel ? "<em>Le boss</em>" : i.img.length > 1 ? `<em>${i.img.length} vues</em>` : ""}</button>`
  : `<a class="thumb none" href="${guideOf(i)}" target="_blank" rel="noopener noreferrer">Soluce ↗</a>`}${
  tick(i.id, i.t, (i.s ? `<i>${i.s}</i><br>` : "") + i.d + lateOf(i), kindOf(i))}${atOf(i)}${moreOf(i)}</article>`;

/* ---------- Onglets ------------------------------------------------------------ */
const VIEWS = {
  /* Accueil : la suite de l'histoire, ce qui manque par monde, puis la complétion */
  home() {
    const secs = STORY.filter(s => s.st === S.stage), steps = secs.flatMap(s => s.items.map(i => ({ ...i, sec: s })));
    const next = steps.find(i => !i.o && !done(i.id)) || steps.find(i => !done(i.id)), n = backlog().length;
    const boss = next && (LINK[next.id] || []).find(x => x[0] === "b" && !done(x));
    let h = rose() + where(), early = "";
    if (n) early = `<p class="note">Tu as déjà joué les mondes d'avant ? <button class="link" data-catch>Cocher leur histoire et leurs boss</button></p>`;
    h += next ? `<section class="next"><small>${glyph(next.sec.w)}Prochaine étape, ${next.sec.w}</small><h2>${next.t}</h2><p>${next.d}</p>
        <div class="two"><button class="btn main" data-step="${next.id}">Fait ✓</button>${boss ? `<button class="btn" data-boss="${boss}">Fiche du boss</button>` : `<button class="btn" data-go="story">Voir tout</button>`}</div></section>`
      : `<section class="next"><small>${STAGES[S.stage]}</small><h2>Histoire terminée ici</h2><p>${S.stage < STAGES.length - 1 ? "Fais tes tournées, ou passe à la suite." : "Il reste la complétion, juste en dessous."}</p>
        ${S.stage < STAGES.length - 1 ? `<button class="btn main" data-stage-next>Continuer : ${STAGES[S.stage + 1]}</button>` : ""}</section>`;

    h += early;
    /* Détours rentables, regroupés par monde pour voyager le moins possible */
    const trips = WORLDS.map(w => [w, todo(w).filter(i => gain(i) && !blocked(i))]).filter(x => x[1].length)
      .map(([w, l]) => [w, l, Math.max(...l.map(gain)) + 6 * (l.length - 1) + (STAGES[S.stage].startsWith(w) ? 200 : 0)])   // le monde en cours d'abord : zéro trajet
     .sort((a, b) => b[2] - a[2]);
    h += `<div class="sec"><h2>Détours rentables</h2><small>${trips.length ? "ça t'aide pour la suite" : ""}</small></div>`;
    h += trips.length ? trips.slice(0, 3).map(([w, l]) => `<section class="card trip"><div class="triph">${glyph(w)}<h3>${w}${STAGES[S.stage].startsWith(w) ? ' <span class="new">Tu y es</span>' : ""}</h3><button class="btn small" data-tour="${w}" data-only="1">J'y vais</button></div>
        <ul>${l.slice(0, 4).map(i => `<li><b>${i.k === "trio" ? dot(i.c) + "Trio " + COLORS[i.c] + ", " + i.t.toLowerCase() : i.t}</b>${i.st === S.stage && S.stage ? ' <span class="new">Nouveau</span>' : ""}<br><span class="dim">${why(i)}</span></li>`).join("")}</ul></section>`).join("")
        + (trips.length > 3 ? `<p class="note dim">Ensuite : ${trips.slice(3).map(x => x[0]).join(", ")}.</p>` : "")
      : `<p class="note">Rien d'urgent : avance dans l'histoire, je te préviens dès qu'un détour vaut le coup.</p>`;

    const left = WORLDS.map(w => [w, todo(w)]).filter(x => x[1].length), sweep = S.stage >= SWEEP;
    if (left.length) h += `<details class="card" ${sweep ? "open" : ""}><summary><span class="g"><b>Complétion, monde par monde</b><small>${left.reduce((a, x) => a + x[1].length, 0)} à prendre dans ${left.length} monde${left.length > 1 ? "s" : ""}</small></span></summary>
      <p class="in dim">${sweep ? "C'est le bon moment : tout est accessible, un seul tour des mondes suffit." : `Rien ne presse. Après la 1re visite de la Forteresse, un seul tour suffira pour toutes les Trio et tous les Dalmatiens. D'ici là, prends ce qui est sur ta route.`}</p>
      <div class="list">${left.map(([w, l]) => {
      const by = {}; l.flatMap(i => [i, ...LOOT(i.id)]).filter(i => !done(i.id)).forEach(i => by[i.k] = (by[i.k] || 0) + (i.k === "dalm" ? 3 : 1));
      return `<button class="world" data-tour="${w}">${glyph(w)}<span><b>${w}</b><small>${Object.entries(by).map(([k, c]) => `${c} ${c > 1 ? PLURAL[k] : KINDS[k]}`).join(", ")}</small></span><strong>${l.length}</strong></button>`;
    }).join("")}</div></details>`;

    const c = (label, list, go, mul = 1) => { const ok = list.filter(done).length; return `<button class="stat${ok === list.length ? " full" : ""}" data-goto="${go}"><b>${ok * mul}<small>/${list.length * mul}</small></b><span>${label}</span></button>`; };
    const k = x => FINDS.filter(i => i.k === x).map(i => i.id);
    h += `<div class="sec"><h2>Complétion</h2></div><div class="stats">
      ${c("Dalmatiens", k("dalm"), "find:dalm", 3)}${c("Marques Trio", k("trio"), "find:trio")}${c("Keyblades", k("key"), "gear:key")}
      ${c("Rapports", k("rap"), "find:rap")}${c("Sceptres", k("staff"), "gear:staff")}${c("Boucliers", k("shield"), "gear:shield")}
      ${c("Invocations", k("inv"), "find:inv")}${c("Pages", k("page"), "find:page")}${c("Synthèse", synthIds(), "gear:synth")}
      ${c("Coupes", k("cup"), "find:cup")}${c("Mini-jeux", k("game"), "find:game")}${c("Brevets", k("brev"), "find:brev")}${c("Objets rares", k("rare"), "find:rare")}${c("Boss secrets", BOSS.filter(b => b.x).map(b => b.id), "boss:secret")}</div>`;

    const li = (ok, t) => `<li class="${ok ? "ok" : ""}">${ok ? "✓" : "○"} ${t}</li>`;
    const locks = LOCKS.filter(l => done(l[1])).length, pups = k("dalm").filter(done).length * 3;
    const tro = TROPHIES.map(t => { if (!t.n) return { ...t, ok: done(t.id) }; const l = t.n(), g = l.filter(done).length, m = t.min || l.length; return { ...t, ok: g >= m, g: Math.min(g, m), m }; });
    h += `<details class="card"><summary><span class="g"><b>Fins secrètes</b><small>${locks}/10 Serrures, ${pups}/99 Dalmatiens</small></span></summary><div class="in">
        <p class="dim">À remplir avant le combat final. Impossible en Débutant.</p>
        <h3>Normal, 1re scène</h3><ul class="need">${li(locks === 10, "Les dix Serrures")}${li(pups === 99, "Les 99 Dalmatiens")}</ul>
        <h3>Normal, 2e scène</h3><ul class="need">${li(false, "Les deux conditions ci-dessus, et tout le Carnet de Jiminy")}</ul>
        <h3>Expert ou Critique</h3><ul class="need"><li>○ 1re scène : finir le jeu suffit</li>${li(locks === 10 && done("c5"), "2e scène : les dix Serrures et la Coupe Hadès")}</ul>
        <h3>Les Serrures</h3><ul class="need">${LOCKS.map(l => li(done(l[1]), l[0])).join("")}</ul></div></details>
      <details class="card"><summary><span class="g"><b>Trophées</b><small>${tro.filter(t => t.ok).length}/${tro.length}, une partie se coche toute seule</small></span></summary>
        <div class="list">${tro.sort((a, b) => a.ok - b.ok).map(t => t.id ? tick(t.id, t.t, t.d) : `<div class="tick auto" data-ok="${t.ok}"><span class="box">✓</span><span><b>${t.t}</b><span class="d">${t.d}${t.m > 1 ? `, ${t.g}/${t.m}` : ""}</span></span></div>`).join("")}</div></details>`;
    return h;
  },

  story() {
    const card = s => `
      <details class="card" ${s.st === S.stage ? "open" : ""}>
        <summary>${glyph(s.w)}<span class="g"><b>${s.w}</b></span><small data-count="${s.id}">${count(s.items)}/${s.items.length}</small></summary>
        <div class="in"><p class="dim">${s.tip}</p>${ext(s.url, "Soluce illustrée de ce monde ↗")}</div>
        <div class="list">${s.items.map(i => tick(i.id, i.t, i.d)).join("")}</div>
      </details>`;
    const past = STORY.filter(s => s.st < S.stage), next = STORY.filter(s => s.st > S.stage);
    return (past.length ? `<details class="fold"><summary>Mondes précédents (${past.length})</summary>${past.map(card).join("")}</details>` : "")
      + STORY.filter(s => s.st === S.stage).map(card).join("")
      + (next.length ? `<details class="fold"><summary>La suite (spoilers)</summary>${next.map(card).join("")}</details>` : "");
  },

  find() {
    const on = [S.world !== "all" && S.world, S.kind !== "all" && PLURAL[S.kind], !S.now && "Tout le jeu"].filter(Boolean);
    return `<div class="tools"><input id="q" type="search" placeholder="Rechercher" aria-label="Rechercher un objet, un lieu, un boss" enterkeyhint="search" autocomplete="off">
      <button class="btn" data-open="filters">Filtres${on.length ? ` (${on.length})` : ""}</button></div>
      ${on.length ? `<p class="active">${on.join(" · ")} <button class="link" data-reset>Réinitialiser</button></p>` : ""}<div id="res">${results("")}</div>`;
  },

  boss() {
    const kind = BOSS.filter(b => S.bossKind === "secret" ? b.x : !b.x), list = kind.filter(b => S.future || b.st <= S.stage).sort((a, b) => a.st - b.st);
    const card = b => `
      <details class="card" id="card-${b.id}"><summary>${glyph(b.w)}<span class="g"><b>${b.n}</b><small>${b.w}</small></span></summary>
        <div class="in">${b.img ? `<div class="shots">${b.img.map((s, x) => `<button class="thumb" data-view="${b.id}" data-n="${x}" aria-label="Voir la capture ${x + 1} : ${b.n}">${img(s, "")}</button>`).join("")}</div>` : ""}${b.u ? `<p><span class="dim">Y aller :</span> ${b.u}</p>` : ""}<p>${b.m ? `<span class="dim">Magie :</span> ${b.m}<br>` : ""}<span class="dim">Récompense :</span> ${b.r}</p>
        <ul>${b.s.map(x => `<li>${x}</li>`).join("")}</ul>${ext(b.url, "Page illustrée du combat ↗")}
        ${tick(b.id, "Vaincu")}</div></details>`;
    const beat = list.filter(b => done(b.id)), left = list.filter(b => !done(b.id));
    return chips("bossKind", [["story", "Histoire"], ["secret", "Secrets"]]) + left.map(card).join("")
      + (left.length ? "" : `<p class="note">${list.length ? "Tous battus à cette étape." : "Aucun pour l'instant : ils s'ouvrent à la Fin du Monde."}</p>`)
      + (beat.length ? `<details class="fold"><summary>Déjà vaincus (${beat.length})</summary>${beat.map(card).join("")}</details>` : "")
      + (kind.length > list.length || S.future ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
  },

  gear() {
    const tabs = chips("gearKind", [["key", "Keyblades"], ["staff", "Donald"], ["shield", "Dingo"], ["acc", "Accessoires"], ["synth", "Synthèse"], ["tips", "Conseils"]]);
    if (S.gearKind === "tips") return tabs + TIPS.map(t => `<p class="note"><b>${t[0]}</b><br>${t[1]}</p>`).join("");
    if (S.gearKind === "synth") return tabs + synth();
    const all = FINDS.filter(i => i.k === S.gearKind), seen = all.filter(i => S.future || i.st <= S.stage);
    let h = tabs;
    if (S.gearKind === "key") {
      const best = BLADES.filter(k => done(k.id))[0], up = BLADES.slice(0, BLADES.indexOf(best)).filter(k => k.st <= S.stage)[0];
      h += `<p class="note"><b>Ta meilleure : ${best.t}</b> (${best.s}).${up ? `<br><b>À ta portée : ${up.t}</b> (${up.s}). <span class="dim">${up.d}</span>` : ""}</p>`;
    }
    if (S.gearKind === "acc") h += `<p class="note">Seulement ceux qui ne s'achètent pas et ne se fabriquent pas. Les meilleurs à fabriquer sont dans Synthèse.</p>`;
    const part = (t, l) => l.length ? `<div class="sec"><h2>${t}</h2><small>${count(l)}/${l.length}</small></div><div class="card list">${l.map(i => i.shop ? tick(i.id, i.t, `<i>${i.s}</i><br>${i.d}${lateOf(i)}`) : row({ ...i, d: `<i>${i.w}</i>. ${i.d}` })).join("")}</div>` : "";
    const mine = seen.filter(i => !i.base);
    h += part("À trouver", mine.filter(i => !i.shop)) + part("Boutique d'objets, Ville de Traverse", mine.filter(i => i.shop));
    return h + (all.some(i => i.st > S.stage) ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
  }
};

/* Recherche sans accents ni majuscules, sur tout le guide ; sinon filtres habituels */
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/’/g, "'");
const INDEX = [...FINDS.filter(i => !i.base), ...BOSS.map(b => ({ ...b, k: "boss", t: b.n, d: b.r }))].map(i => [norm([i.t, i.w, i.d, i.at || "", i.s && !Array.isArray(i.s) ? i.s : "", KINDS[i.k] || "boss", i.c ? COLORS[i.c] : ""].join(" ")), i]);
function results(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  document.body.classList.toggle("searching", words.length > 0);           // une recherche montre aussi les cochés
  if (words.length) {
    const hit = INDEX.filter(([t]) => words.every(w => t.includes(w))).map(x => x[1]).filter(i => S.future || i.k !== "boss" || i.st <= S.stage);
    return hit.length ? `<p class="dim">${hit.length} résultat${hit.length > 1 ? "s" : ""}, tout le jeu compris</p><div class="card list">${hit.slice(0, 60).map(i => i.k === "boss"
      ? `<button class="world" data-boss="${i.id}"><span><small>Boss, ${i.w}</small><b>${i.t}</b></span><strong>›</strong></button>` : row({ ...i, d: `<i>${i.w}</i>. ${i.d}` })).join("")}</div>`
      : `<p class="note">Rien trouvé. Essaie un mot plus court.</p>`;
  }
  /* Un type choisi montre aussi ce qui arrive tout seul (rapports, armes de boss…) */
  const list = FINDS.filter(i => !i.base && !i.shop && (S.kind === "all" ? hunt(i) : i.k === S.kind) && (S.world === "all" || i.w === S.world) && (!S.now || reachable(i)) && (!S.hide || !done(i.id)));
  let h = "";
  if (S.kind === "card") h += `<p class="note"><b>À glisser dans la boîte aux lettres rouge du Premier Quartier.</b> Seul le total compte : ${CARD_REWARDS}.</p>`;
  if (S.kind === "dalm") { const p = count(FINDS.filter(i => i.k === "dalm")) * 3, n = DALM_REWARDS.find(r => r[0] > p); h += `<p class="note"><b>${p} Dalmatiens sur 99.</b> ${n ? `À ${n[0]} : ${n[1]}.` : "Tous retrouvés !"} Vérifie les numéros dans le Carnet de Jiminy.</p>`; }
  if (S.kind === "page" || S.kind === "game") h += `<p class="note">Les Pages ouvrent la Forêt une par une. ${ext(KHD + "quetes-foret-des-reves-bleus.html", "Forêt des Rêves Bleus illustrée ↗")}</p>`;
  if (S.kind === "brev") h += `<p class="note"><b>Les sept brevets donnent la Targe des rêves</b> (Dingo, attaque +5, magie +1). ${ext(US + "1125", "Bolets blancs illustrés ↗")}</p>`;
  if (!list.length) return h + `<p class="note">Rien à afficher ici.${S.hide || S.now ? " Tout est trouvé, ou se débloque plus tard." : ""}</p>`;
  return h + WORLDS.map(w => {
    const g = list.filter(i => i.w === w);
    return g.length ? `<div class="sec">${glyph(w)}<h2>${w}</h2><button class="link" data-all="${w}">Tout cocher</button><button class="btn small" data-tour="${w}">Tournée</button></div><div class="card list" data-group="${w}">${g.map(row).join("")}</div>` : "";
  }).join("");
}

function synth() {
  const tabs = chips("synthKind", [["recipes", "Recettes"], ["need", "À réunir"], ["farm", "Où trouver"]], "sub");
  if (S.synthKind === "farm") return tabs + `<p class="note">Ils n'apparaissent pas à chaque passage : quitte la zone et reviens. ${ext(FARM_URL, "Fiches illustrées ↗")}</p>` + FARM.map(f => `
    <details class="card"><summary><span class="g"><b>${f.n}</b><small>${f.g}</small></span></summary><div class="in"><p class="dim">${f.w}</p><p>${f.h}</p>
    ${f.tab ? `<table><tr><th>${(f.th || ["Mime", "Sort"])[0]}</th><th>${(f.th || ["Mime", "Sort"])[1]}</th></tr>${f.tab.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join("")}</table>` : ""}</div></details>`).join("");
  if (S.synthKind === "need") {
    /* Liste de courses : additionne les ingrédients des recettes non cochées */
    const sum = {};
    SYNTH.forEach(l => l.items.filter(r => !done(r[2])).forEach(r => r[1].split(", ").forEach(p => {
      const m = p.match(/^(.+?) (\d+)/); sum[m[1]] = (sum[m[1]] || 0) + Number(m[2]);
    })));
    const rows = Object.entries(sum).sort((a, b) => a[0].localeCompare(b[0], "fr"));
    return tabs + `<p class="note">Total pour fabriquer une fois chaque objet pas encore coché. Mithril et Matière noire peuvent aussi être synthétisés.</p>
      <div class="card in"><table><tr><th>Ingrédient</th><th>Reste</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join("")}</table></div>`;
  }
  return tabs + `<p class="note">Fabrique les 30 premiers objets une fois chacun pour débloquer Ultima. (*) Quantité qui diffère selon les sources : fie-toi à l'écran du Mog.</p>`
    + SYNTH.map(l => `<div class="sec"><h2>${l.l}</h2><small>${l.c}</small></div><div class="card list">${l.items.map(r => tick(r[2], r[0], r[1].replace(/ (?=\d|\()/g, "\u00a0"))).join("")}</div>`).join("");
}

const TITLES = { home: "Maintenant", story: "Histoire", find: "Trouver", boss: "Boss", gear: "Équipement" };
function render(top) {
  clearTimeout(later);
  if (!VIEWS[S.tab]) S.tab = "home";
  $("world").innerHTML = glyph(STAGES[S.stage]); document.body.dataset.tab = S.tab; document.body.style.setProperty("--w", tint(STAGES[S.stage]));   // l'ambiance suit le monde en cours
  $("app").innerHTML = VIEWS[S.tab](); $("title").textContent = TITLES[S.tab];
  document.querySelectorAll("nav button").forEach(b => b.dataset.tab === S.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  document.querySelectorAll(".chips .chip[data-set][aria-pressed=true]").forEach(c => { c.parentNode.scrollLeft = c.offsetLeft - 60; });
  tidy(); progress();
  if (top) { scrollTo(0, 0); bars(true); }
}
/* Cochés masqués : le CSS cache les lignes, ici on cache les titres de listes devenues vides */
function tidy() {
  document.body.classList.toggle("hidedone", S.hide); $("eye").setAttribute("aria-pressed", !S.hide);
  document.querySelectorAll("#app .list").forEach(l => {
    const t = l.querySelectorAll("[data-tick]"), empty = S.hide && t.length > 0 && [...t].every(x => x.getAttribute("aria-checked") === "true" && !x.closest(".bye"));
    l.classList.toggle("empty", empty);
    if (l.previousElementSibling?.matches(".sec")) l.previousElementSibling.classList.toggle("empty", empty);
  });
}
/* Remet toutes les cases visibles en accord avec l'état, sans redessiner : la page ne saute pas */
function sync() {
  document.querySelectorAll("[data-tick]").forEach(t => t.setAttribute("aria-checked", done(t.dataset.tick)));
  document.querySelectorAll("[data-count]").forEach(c => { const s = STORY.find(x => x.id === c.dataset.count); c.textContent = `${count(s.items)}/${s.items.length}`; });
  tidy(); progress();
}
/* Après une coche, l'écran entier est redessiné : conditions, compteurs, éléments débloqués.
   On garde la position, les volets ouverts, la recherche et les images déjà chargées.
   Jamais pendant un appui : le doigt taperait à côté. */
let later = 0, touching = false;
for (const [n, v] of [["pointerdown", true], ["pointerup", false], ["pointercancel", false]]) addEventListener(n, () => { touching = v; }, true);
function settle(ms = 650) { clearTimeout(later); later = setTimeout(() => touching ? settle(200) : refresh(), ms); }
function refresh() {
  clearTimeout(later);
  const key = d => (d.id || d.closest(".row")?.querySelector("[data-tick]").dataset.tick || "") + (d.querySelector("summary b") || d.querySelector("summary")).textContent.replace(/\d+/g, "");
  const app = $("app"), q = $("q")?.value || "", typing = document.activeElement?.id === "q";
  const open = new Set([...app.querySelectorAll("details[open]")].map(key)), thumbs = new Map([...app.querySelectorAll(".row .thumb[data-view]")].map(t => [t.dataset.view, t]));
  const near = [...app.querySelectorAll("[data-tick]")].filter(t => t.checkVisibility() && t.getBoundingClientRect().top > 60).map(t => [t.dataset.tick, t.getBoundingClientRect().top]);
  const strips = [...app.querySelectorAll(".chips")].map(c => c.scrollLeft);
  render();
  if (q) { $("q").value = q; $("res").innerHTML = results(q); tidy(); }
  if (typing) $("q")?.focus({ preventScroll: true });
  app.querySelectorAll(".row .thumb[data-view]").forEach(t => { const old = thumbs.get(t.dataset.view); if (old) t.replaceWith(old); });
  app.querySelectorAll("details").forEach(d => { if (open.has(key(d))) d.open = true; });
  app.querySelectorAll(".chips").forEach((c, i) => { c.scrollLeft = strips[i] || 0; });
  for (const [id, top] of near) { const t = app.querySelector(`[data-tick="${id}"]`); if (t?.checkVisibility()) { scrollBy(0, t.getBoundingClientRect().top - top); break; } }   // rien ne saute sous le doigt
}
function progress() {
  const p = Math.floor(ALL.filter(done).length / ALL.length * 100);
  $("fill").style.width = p + "%"; $("pct").textContent = p + " %";
}

$("eye").onclick = () => { S.hide = !S.hide; save(); render(); toast(S.hide ? "Éléments cochés masqués." : "Éléments cochés affichés."); };

/* ---------- Clics --------------------------------------------------------------- */
/* Une Serrure vient d'être scellée : un éclat de lumière, sans bloquer l'écran */
const sealed = () => LOCKS.filter(l => done(l[1])).length;
function seal(before) {
  const n = sealed(); if (n <= before) return;
  const d = document.createElement("div"); d.className = "seal"; d.setAttribute("role", "status");
  d.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><g class="rays">${[...Array(12)].map((_, i) => `<path d="M100 100 94 0h12z" transform="rotate(${i * 30} 100 100)"/>`).join("")}</g><path class="hole" d="M100 52a24 24 0 0 1 13 44l9 50H78l9-50a24 24 0 0 1 13-44z"/></svg><b>Serrure scellée</b><span>${n} sur ${LOCKS.length}</span>`;
  (stack.at(-1) || document.body).append(d); navigator.vibrate?.([20, 60, 40]); setTimeout(() => d.remove(), 2300);
}
/* Applique un changement groupé avec « Annuler » */
function bulk(msg, fn) {
  const before = { ...S.done }; fn(); save(); render();
  toast(msg, "Annuler", () => { S.done = before; save(); render(); });
}
function onClick(e) {
  const el = e.target.closest("[data-rose],[data-tick],[data-set],[data-flip],[data-all],[data-view],[data-catch],[data-step],[data-boss],[data-go],[data-goto],[data-tour],[data-open],[data-reset],[data-stage-next]");
  if (!el) return;
  const d = el.dataset;
  if (d.rose) {
    if (todo(d.rose).length) openTour(d.rose);
    else toast(FINDS.some(i => i.w === d.rose && reachable(i)) ? `${d.rose} : tout est pris à cette étape.` : `${d.rose} : plus tard dans l'histoire.`);
  } else if (d.tick) {
    const before = { ...S.done }, on = !done(d.tick), was = sealed(), line = el.closest(".row") || el;
    setDone(d.tick, on); save();
    /* La ligne reste visible un instant, le temps de voir ce qu'on a coché */
    if (on && S.hide) { line.classList.add("bye"); setTimeout(() => { line.classList.remove("bye"); tidy(); }, 600); }
    seal(was); sync(); settle(); navigator.vibrate?.(on ? 15 : 0);
    toast(`${el.querySelector("b").textContent} : ${on ? "coché" : "décoché"}.`, "Annuler", () => { S.done = before; save(); refresh(); });
  } else if (d.set) { S[d.set] = d.val; save(); render(); if (el.closest("#filters")) drawFilters(); }
  else if (d.flip) { S[d.flip] = !S[d.flip]; save(); render(); if (el.closest("#filters")) drawFilters(); }
  else if (d.step) { const was = sealed(); bulk("Étape cochée.", () => setDone(d.step, true)); seal(was); }
  else if ("catch" in d) bulk("Histoire et boss précédents cochés.", () => backlog().forEach(i => setDone(i.id, true)));
  /* Coche seulement ce qui est affiché dans ce monde */
  else if (d.all) bulk(`${d.all} : tout est coché.`, () => document.querySelectorAll(`[data-group="${d.all}"] [data-tick]`).forEach(t => setDone(t.dataset.tick, true)));
  else if ("stageNext" in d) {
    S.stage++; save(); render(true);
    const n = FINDS.filter(i => i.st === S.stage && reachable(i) && gain(i)).length; if (n) toast(`${n} nouveau${n > 1 ? "x" : ""} détour${n > 1 ? "s" : ""} rentable${n > 1 ? "s" : ""}.`);
  }
  else if ("reset" in d) { Object.assign(S, { kind: "all", world: "all", now: true }); save(); render(); }
  else if (d.go) { S.tab = d.go; save(); render(true); }
  else if (d.goto) {
    const [t, k] = d.goto.split(":"); S.tab = t;
    if (t === "find") Object.assign(S, { kind: k, world: "all", now: false }); else S[t === "gear" ? "gearKind" : "bossKind"] = k;
    save(); render(true);
  } else if (d.boss) {
    const b = BY_ID.get(d.boss); S.tab = "boss"; S.bossKind = b.x ? "secret" : "story"; save(); render(true);
    const c = $("card-" + d.boss); if (c) { const f = c.closest(".fold"); if (f) f.open = true; c.open = true; c.scrollIntoView({ block: "start" }); }
  } else if (d.tour) openTour(d.tour, !!d.only);
  else if (d.open) { drawFilters(); show($(d.open)); }
  else if (d.view) openView(BY_ID.get(d.view), Number(d.n || 0));
}
$("app").addEventListener("click", onClick);
$("app").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.dataset.rose) { e.preventDefault(); onClick(e); } });
$("filters").addEventListener("click", onClick);
$("app").addEventListener("input", e => { if (e.target.id === "q") $("res").innerHTML = results(e.target.value); });
$("app").addEventListener("change", e => { if (e.target.matches("[data-stage]")) { S.stage = Number(e.target.value); save(); render(); } });
document.querySelector("nav").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { $("toast").hidden = true; S.tab = b.dataset.tab; save(); render(true); } });

function drawFilters() {
  $("fbody").innerHTML = `<h3>Afficher</h3><div class="wrap">${toggle("now", "Faisable maintenant")}${toggle("hide", "Masquer les cochés")}</div>
    <h3>Type</h3>${chips("kind", [["all", "Tout"], ...Object.entries(PLURAL)], "wrap")}<h3>Monde</h3>${chips("world", [["all", "Tous"], ...WORLDS.map(w => [w, w])], "wrap")}`;
}

/* Capture introuvable (hors ligne ou retirée du site) : message clair à la place.
   L'événement « error » ne remonte pas, d'où l'écoute en phase de capture. */
document.addEventListener("error", e => {
  if (e.target.tagName !== "IMG") return;
  const b = e.target.parentNode;
  if (b.matches(".thumb")) { b.classList.add("ko"); e.target.remove(); }
  else if (b.matches(".slide")) { b.classList.add("ko"); b.textContent = "Capture indisponible. Hors ligne ? Télécharge-les depuis les réglages."; }
}, true);

/* ---------- Fenêtres : le bouton Retour ferme toujours celle du dessus ----------- */
const stack = [];
function show(d) { d.showModal(); stack.push(d); history.pushState({ d: stack.length }, ""); }
const hide = () => { if (stack.length) history.back(); };
addEventListener("popstate", () => { const d = stack.pop(); if (d) { document.body.append($("toast")); d.close(); if (d === $("tour")) endTour(); } });
document.querySelectorAll("dialog").forEach(d => {
  d.addEventListener("cancel", e => { e.preventDefault(); hide(); });       // touche Échap
  d.addEventListener("click", e => { if (e.target === d && d.id !== "view" && d.id !== "tour" || e.target.closest("[data-close]")) hide(); });
});
if (history.state?.d) history.replaceState(null, "");                       // page rechargée avec une fenêtre ouverte

/* ---------- Visionneuse ------------------------------------------------------------ */
let V = null;
function openView(it, n) { V = { it, n }; drawView(); show($("view")); }
function drawView() {
  const { it, n } = V, many = it.img.length > 1;
  $("vimg").src = it.img[n]; $("vimg").alt = it.t || it.n;
  $("vcap").textContent = `${it.w} : ${it.t || it.n}${many ? ` (${n + 1}/${it.img.length})` : ""}`;
  $("vloc").hidden = !it.loc; $("vloc").textContent = it.loc ? `Repère : c'est le même endroit (${it.loc}). La flèche, elle, vise autre chose.` : "";
  $("vprev").hidden = $("vnext").hidden = !many;
  $("vprev").disabled = n === 0; $("vnext").disabled = n === it.img.length - 1;
}
$("vprev").onclick = () => { V.n--; drawView(); };
$("vnext").onclick = () => { V.n++; drawView(); };

/* ---------- Tournée : une fiche à la fois, écran allumé ------------------------------ */
let R = null, lock = null;
async function awake() { try { lock = await navigator.wakeLock?.request("screen"); } catch { /* refusé ou batterie faible : sans gravité */ } }
document.addEventListener("visibilitychange", () => { if (R && document.visibilityState === "visible") awake(); });   // Android le coupe quand on change d'appli
function openTour(w, only) {
  /* `only` : seulement les détours rentables, le reste est proposé à la fin */
  R = { w, list: only ? todo(w).filter(i => gain(i) && !blocked(i)) : todo(w), n: 0, only }; awake(); drawTour();
  if (!$("tour").open) show($("tour"));
}
function endTour() { R = null; lock?.release().catch(() => {}); lock = null; render(); bars(true); }
function drawTour() {
  const { w, list, n } = R, i = list[n];
  $("tname").innerHTML = glyph(w) + w; $("tour").style.setProperty("--w", tint(w)); $("tnum").textContent = i ? `${n + 1}/${list.length}` : "";
  $("tfill").style.width = (list.length ? n / list.length * 100 : 100) + "%";
  $("tprev").disabled = n === 0; $("tskip").hidden = $("tdone").hidden = !i;
  if (!i) {
    const left = todo(w).length, other = WORLDS.filter(x => x !== w).map(x => [x, todo(x).length]).filter(x => x[1]);
    $("tbody").innerHTML = `<div class="end"><h2>${R.only ? "L'essentiel est fait" : left ? "Tour terminé" : w + " : tout est pris"}</h2><p class="dim">${left ? `Il reste ${left} trouvaille${left > 1 ? "s" : ""} ici${R.only ? ", pour la complétion. Tant que tu y es ?" : ", passées pour l'instant."}` : "À cette étape de l'histoire."}</p>
      ${left ? `<button class="btn main" data-w="${w}">${R.only ? "Prendre le reste" : "Revoir ce que j'ai passé"}</button>` : ""}${other.slice(0, 3).map(o => `<button class="btn" data-w="${o[0]}">${o[0]} (${o[1]})</button>`).join("")}<button class="btn" data-close>Fermer</button></div>`;
    return;
  }
  const ok = done(i.id), guide = (i.url || !i.img || i.loc) && guideOf(i);
  $("tbody").innerHTML = (i.img ? `<div class="slides">${i.img.map((s, x) => `<div class="slide" data-n="${x}">${img(s, `${i.t}, étape ${x + 1}`)}${i.loc ? "<em>Même lieu</em>" : i.duel ? "<em>Le boss</em>" : i.img.length > 1 ? `<em>${i.img[0].includes("#") ? "Vue" : "Étape"} ${x + 1}/${i.img.length}</em>` : ""}</div>`).join("")}</div>` : "")
    + `<div class="txt">${kindOf(i)}<h2>${i.t}</h2>${i.s ? `<p><i>${i.s}</i></p>` : ""}${gain(i) ? `<p class="why">${why(i)}</p>` : ""}<p>${i.d}</p>${i.at ? `<p class="at"><i>Y aller :</i> ${i.at}</p>` : ""}${MORE[i.id] ? `<ul class="steps">${MORE[i.id].map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${guide ? ext(guide, "Soluce illustrée ↗") : ""}</div>`;
  $("tbody").scrollTop = 0;
  $("tdone").textContent = ok ? "Déjà coché, décocher" : i.k === "cup" && i.id !== "c4" ? "Gagnée ✓" : i.k === "game" ? "Réussi ✓" : i.k === "rap" ? "Obtenu ✓" : "Trouvé ✓";
  const nx = list[n + 1]?.img?.[0]; if (nx) { const p = new Image(); p.referrerPolicy = "no-referrer"; p.src = nx; }   // la capture suivante arrive sans attente
}
$("tbody").addEventListener("click", e => {
  const b = e.target.closest("[data-w]"), s = e.target.closest(".slide:not(.ko)");
  if (b) openTour(b.dataset.w); else if (s) openView(R.list[R.n], Number(s.dataset.n));
});
$("tprev").onclick = () => { R.n--; drawTour(); };
$("tskip").onclick = () => { R.n++; drawTour(); };
$("tdone").onclick = () => {
  const n = R.n, list = R.list, { id, t } = list[n], was = done(id), before = { ...S.done }, locks = sealed();
  setDone(id, !was); save(); seal(locks);
  if (!was) {
    /* La suite du tour tient compte de cette victoire : on retire ce qui vient d'être coché avec, on ajoute ce qui s'ouvre */
    const seen = list.slice(0, n + 1), next = list.slice(n + 1).filter(i => !done(i.id));
    const fresh = todo(R.w).filter(i => !list.includes(i) && !blocked(i) && (!R.only || gain(i)));
    R.list = [...seen, ...fresh, ...next]; R.n++; navigator.vibrate?.(20);
  }
  drawTour();
  toast(`${t} : ${was ? "décoché" : "coché"}.`, "Annuler", () => { S.done = before; save(); if (R) { R.n = n; R.list = list; drawTour(); } else refresh(); });
};

/* ---------- Glissé gauche / droite -------------------------------------------------------- */
/* go(±1) si le geste est net : assez long, bien horizontal, rapide, et pas parti du bord
   (réservé au Retour d'Android) ni d'une zone qui défile elle-même de côté. */
function swipe(el, go, skip) {
  let p = null;
  el.addEventListener("touchstart", e => {
    const t = e.touches[0];
    p = e.touches.length > 1 || t.clientX < 28 || t.clientX > innerWidth - 28 || e.target.closest(skip) ? null : { x: t.clientX, y: t.clientY, at: Date.now() };
  }, { passive: true });
  el.addEventListener("touchmove", e => { if (e.touches.length > 1) p = null; }, { passive: true });
  el.addEventListener("touchend", e => {
    if (!p) return;
    const t = e.changedTouches[0], x = t.clientX - p.x, y = t.clientY - p.y, ms = Date.now() - p.at; p = null;
    if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y) && ms < 700) go(x < 0 ? 1 : -1);
  }, { passive: true });
  el.addEventListener("touchcancel", () => { p = null; });
}
const slide = (el, way) => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate([{ transform: `translateX(${way * 36}px)`, opacity: .3 }, { transform: "none", opacity: 1 }], { duration: 170, easing: "ease-out" }); };
const TABS = [...document.querySelectorAll("nav button")].map(b => b.dataset.tab);
swipe($("app"), way => {
  const t = TABS[TABS.indexOf(S.tab) + way]; if (!t) return;                 // pas de boucle aux extrémités
  $("toast").hidden = true; S.tab = t; save(); render(true); slide($("app"), way);
}, ".chips, input, select, textarea");
/* En tournée : fiche suivante ou précédente, sans rien cocher */
swipe($("tbody"), way => { if (!R || R.n + way < 0 || R.n + way > R.list.length) return; R.n += way; drawTour(); slide($("tbody"), way); }, ".slides:has(.slide + .slide)");
swipe($("view"), way => { if (V && V.it.img[V.n + way]) { V.n += way; drawView(); slide($("vimg"), way); } }, "button");

/* ---------- Message temporaire ------------------------------------------------------- */
let timer;
function toast(msg, action, fn) {
  const t = $("toast"); (stack.at(-1) || document.body).append(t);          // au-dessus de la fenêtre ouverte, s'il y en a une
  t.textContent = msg;
  if (action) { const b = document.createElement("button"); b.textContent = action; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); }
  t.hidden = false; clearTimeout(timer); timer = setTimeout(() => { t.hidden = true; }, action ? 8000 : 3000);
}

/* ---------- Barres : cachées en descendant, de retour dès qu'on remonte --------------- */
let lastY = 0;
const bars = on => document.body.classList.toggle("bare", !on);
addEventListener("scroll", () => {
  const y = Math.max(0, scrollY), end = innerHeight + y >= document.documentElement.scrollHeight - 40;
  if (y < 60 || end) bars(true); else if (Math.abs(y - lastY) > 8) bars(y < lastY);
  if (Math.abs(y - lastY) > 8 || y < 60) lastY = y;
}, { passive: true });
document.addEventListener("focusin", e => { if (e.target.closest("header,nav")) bars(true); });

/* En plein écran, Android cache l'heure : on la remet dans l'en-tête */
const full = matchMedia("(display-mode: fullscreen)");
const clock = () => { document.documentElement.classList.toggle("full", full.matches); $("clock").hidden = !full.matches; $("clock").textContent = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }); };
clock(); setInterval(clock, 15000); full.addEventListener("change", clock);

/* ---------- Installation et partage ----------------------------------------------------- */
let ask = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e; $("install").hidden = false; });
addEventListener("appinstalled", () => { ask = null; $("install").hidden = true; });
$("install").onclick = async () => { if (ask) { ask.prompt(); await ask.userChoice; ask = null; $("install").hidden = true; } };
if (full.matches || matchMedia("(display-mode: standalone)").matches || navigator.standalone) $("howto").hidden = true;
$("share").onclick = async () => {
  const url = location.origin + location.pathname;
  try { if (navigator.share) await navigator.share({ title: document.title, url }); else { await navigator.clipboard.writeText(url); $("share").textContent = "Lien copié"; } } catch { /* partage annulé */ }
};

/* ---------- Réglages : sauvegarde --------------------------------------------------------- */
$("gear").onclick = () => show($("set"));
$("exp").onclick = async () => {
  const txt = JSON.stringify({ kh15: 7, done: Object.keys(S.done), stage: S.stage });
  $("imp").value = txt;
  try { await navigator.clipboard.writeText(txt); $("exp").textContent = "Copié"; } catch { $("imp").select(); $("exp").textContent = "Copie le texte ci-dessous"; }
  setTimeout(() => { $("exp").textContent = "Copier ma progression"; }, 2500);
};
$("doimp").onclick = () => {
  try {
    const o = JSON.parse($("imp").value);
    if (![2, 3, 4, 5, 6, 7].includes(o.kh15) || !Array.isArray(o.done)) throw 0;     // refuse tout autre format
    load({ v: o.kh15 === 2 ? 0 : o.kh15, stage: o.stage, jaune: o.jaune, done: Object.fromEntries(o.done.map(i => [i, 1])) });
    save(); render(); hide(); toast("Progression importée.");
  } catch { $("doimp").textContent = "Texte non reconnu"; setTimeout(() => { $("doimp").textContent = "Importer"; }, 2500); }
};
$("rst").onclick = () => { hide(); bulk("Progression effacée.", () => { S.done = {}; }); };

/* ---------- Hors ligne ------------------------------------------------------------------------ */
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
/* Charge chaque capture une par une ; le service worker les met en cache au passage.
   Volontairement séquentiel, pour ménager le site qui les héberge. */
$("dl").onclick = async () => {
  const b = $("dl");
  if (!navigator.serviceWorker?.controller) { b.textContent = "Recharge la page puis réessaie"; return; }
  b.disabled = true;
  navigator.storage?.persist?.();                              // évite l'effacement automatique
  const urls = [...new Set([...FINDS, ...BOSS].flatMap(i => i.img || []).map(u => u.split("#")[0]))];
  let ko = 0;
  for (let n = 0; n < urls.length; n++) {
    b.textContent = `Téléchargement ${n + 1}/${urls.length}`;
    const ok = await new Promise(r => { const im = new Image(); im.referrerPolicy = "no-referrer"; im.onload = () => r(true); im.onerror = () => r(false); im.src = urls[n]; });
    const c = await caches.open("kh15-img");
    if (!ok) { ko++; await c.delete(urls[n]); }                // ne garde pas une réponse en erreur
    /* Une capture déjà en mémoire ne repasse pas par le service worker : on l'ajoute ici */
    else if (!await c.match(urls[n])) {
      try { await c.put(urls[n], await fetch(urls[n], { mode: "no-cors", referrerPolicy: "no-referrer" })); } catch { ko++; }
    }
  }
  b.disabled = false; b.textContent = ko ? `${ko} non gardée(s) : réessaie, hors navigation privée` : "Toutes les captures sont prêtes";
};

render();
