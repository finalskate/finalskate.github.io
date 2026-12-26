/* ============================================================================
   bbs/jeu.js — règles propres à Birth by Sleep Final Mix
   Particularité de ce jeu : trois héros, trois histoires, trois sauvegardes. Presque
   tout existe donc en trois exemplaires : l'id contient le héros (t, v ou a).
   Le reste (coches, tournées, gestes, sauvegarde) est dans moteur.js, partagé.
   ========================================================================== */
"use strict";
const HH = ["t", "v", "a"], FINI = "fin";                                   // étape « fin » : histoire terminée
/* ---------- État sauvegardé --------------------------------------------------- */
/* L'étape en cours est rangée par son id, jamais par son rang */
const DEFAULTS = { v: 1, hero: "t", done: {}, stage: { t: "t-de", v: "v-de", a: "a-de" },
  future: false, tab: "home", kind: "all", world: "all", now: true, hide: true, gearKind: "tips", cat: "att", type: "A" };
const FIN = { t: FINI, v: FINI, a: FINI };                                  // les trois histoires finies, pour les tests
const fresh = () => structuredClone(DEFAULTS);
let S = fresh();
const H = () => S.hero;

/* ---------- Étapes ------------------------------------------------------------- */
const LISTE = Object.fromEntries(HH.map(h => [h, ETAPES[h].map(([id, w, n, page]) => ({ id, w, n, page, h }))]));
const rang = (id, h) => { const n = LISTE[h].findIndex(e => e.id === id); return n < 0 ? LISTE[h].length : n; };   // FINI : après la dernière
const ici = (h = H()) => rang(S.stage[h], h);
const etape = (h = H()) => LISTE[h][ici(h)];
const nomEtape = id => id === FINI ? "Histoire terminée" : LISTE[id[0]].find(e => e.id === id).n;
/* Étape qui suit la visite d'un monde : c'est là que ses missions s'ouvrent */
const apres = (w, h) => { const n = LISTE[h].findIndex(e => e.w === w); return LISTE[h][n + 1]?.id || FINI; };

/* ---------- Éléments suivis ------------------------------------------------------ */
/* id, h : héros, k : catégorie, t : titre, w : monde, z : zone, st : étape où il s'ouvre, d : texte */
const FINDS = [], FROM = {}, LINK = {};
const put = o => { FINDS.push(o); return o; };
const link = (a, b) => (LINK[a] ||= []).push(b);
/* a donne b : cocher a coche b, et b sait d'où il vient */
const donne = (a, b) => { link(a, b); (FROM[b] ||= []).push(a); };
const pour = (x, h) => x && typeof x === "object" && !Array.isArray(x) ? x[h] || "" : x;

RAPPORTS.forEach(([id, h, t, w, st, d]) => put({ id, h, k: "rap", t, w, st: st === "+do" ? apres("do", h) : st, d }));
/* Commandes, et leurs recettes par héros */
const CMD = {};                                                             // héros → nom → id
for (const h of HH) CMD[h] = {};
COMMANDES.forEach(([s, t, hs, cat, el, lv, cp, debut]) => [...hs].forEach(h => {
  const id = `c-${h}-${s}`; if (!(CMD[h][t] && cat === "tir")) CMD[h][t] = id;
  put({ id, h, k: "cmd", t, s, cat, el, lv, cp, w: "", base: debut.includes(h), d: "" });
}));
const COM = new Map(COMMANDES.map(c => [c[0], c]));
const RECETTE = Object.fromEntries(HH.map(h => [h, {}]));
RECETTES.forEach(r => [...r[3]].forEach(h => (RECETTE[h][r[0]] ||= []).push(r)));

KEYS.forEach(([s, hs, t, att, mag, por, d]) => [...hs].forEach(h => put({ id: `ke-${h}-${s}`, h, k: "key", t, w: "", d, base: ["trembleterre", "brise", "larme"].includes(s), s: `Attaque ${att}, magie ${String(mag).replace("-", "−")}, portée ${por}` })));
STYLES.forEach(([s, hs, t, rg, cmds, d, src]) => [...hs].forEach(h => { const i = put({ id: `st-${h}-${s}`, h, k: "sty", t, w: "", rg, cmds, d }); if (src[h]) donne(src[h], i.id); }));
LIENS.forEach(([s, hs, t, d, jeux, cdg, capa, how]) => [...hs].forEach(h => put({ id: `li-${h}-${s}`, h, k: "lien", t, w: "", d, jeux, cdg, capa, where: how || "" })));
HH.forEach(h => GRACES[h].forEach(([s, lv, t, d, eq]) => put({ id: `cg-${h}-${s}`, h, k: "cdg", t, w: "", lv, d, eq })));
GLACES.forEach(([s, hs, t, sty, ing]) => [...hs].forEach(h => put({ id: `gl-${h}-${s}`, h, k: "gla", t, w: "", d: `Déclenche tout de suite le Style ${sty}.`, ing })));
CAPACITES.forEach(([s, t, d, nb]) => HH.forEach(h => put({ id: `ca-${h}-${s}`, h, k: "capa", t, s, w: "", d, nb })));

/* Une récompense écrite en toutes lettres désigne une commande, un Style, une Keyblade ou un Rapport */
const cible = (h, txt) => {
  const n = txt.replace(/\(.*\)/, "").trim().replace(/^(une |un |le |la )/i, "").replace(/^(Tir visé|commande|Style|Keyblade) /i, "").trim();
  if (/^Rapport \d+$/.test(n)) return "ra-" + n.slice(8);
  if (/^Tir visé Pluie/.test(txt.trim())) return `c-${h}-tir-pluie-de-meteores`;
  return CMD[h][n] || FINDS.find(i => i.h === h && (i.k === "sty" || i.k === "key") && i.t === n)?.id;
};
const recompense = (id, h, txt) => (txt || "").split(/, | et (?:la |le |une |un )?/).forEach(p => { const c = cible(h, p); if (c && !(LINK[id] || []).includes(c)) donne(id, c); });

for (const h of HH) {
  for (const [k, src] of [["cof", CHESTS[h]], ["sti", STICKS[h]]]) for (const [e, l] of Object.entries(src)) l.forEach(([id, t, z, d, o = {}]) => {
    const w = LISTE[h].find(x => x.id === e).w;
    put({ id, h, k, t, w, z, d, st: o.st || e, mob: o.mob, util: k === "cof" ? UTILES[t] : "" });
    if (o.id) { link(id, o.id); link(o.id, id); (FROM[o.id] ||= []).push(id); }
    if (k === "cof" && CMD[h][t]) donne(id, CMD[h][t]);
  });
  MISSIONS.forEach(([s, w, t, z, d, seuil, r, how]) => { const id = `mi-${h}-${s}`; put({ id, h, k: "mis", t, w, z: pour(z, h), st: apres(w, h), d: `${d} ${seuil}`, gain: pour(r, h), how: [how] }); recompense(id, h, pour(r, h)); });
  MINIJEUX.forEach(([s, w, t, r, how, cap]) => { const id = `mj-${h}-${s}`; put({ id, h, k: "jeu", t, w, st: w === "ol" ? apres(w, h) : LISTE[h].find(e => e.w === w).id, d: "", gain: r, how: [how], cap }); recompense(id, h, r); });
  PLATEAUX.forEach(([s, t, d, pts, adv, sp, rare, w]) => {
    const r = Object.entries(rare).filter(([k]) => k.includes(h)).map(x => x[1]);
    put({ id: `pl-${h}-${s}`, h, k: "pla", t, w, st: s === "miel" ? LISTE[h].find(e => e.w === w).id : apres(w, h), d: `S'ouvre ainsi : ${d.replace(/^./, x => x.toLowerCase())}. Points à atteindre : ${pts}. Adversaires : ${adv}. Case spéciale : ${sp}.`, gain: r.join(", "), rare: 1 });
  });
  ALBUM.forEach(([pts, ...r]) => { const id = `al-${h}-${pts}`, g = r[HH.indexOf(h)]; put({ id, h, k: "alb", t: `${pts} points`, w: "", d: `Récompense : ${g}.`, need: Math.ceil(pts / 7) }); recompense(id, h, g); });
  ARENES.forEach(([s, t, lv, et, rd, boss, med, r, opt, need, how]) => { const id = `ar-${h}-${s}`, g = pour(r, h); put({ id, h, k: "are", t, w: "ar", lv, et, rd, boss, med, gain: g, opt, besoin: need[h], st: LISTE[h][2].id, d: "", how }); recompense(id, h, g); });
  NIVEAUX.forEach(([s, t]) => put({ id: `ni-${h}-${s}`, h, k: "niv", t, w: "", d: "" }));
}
/* Étapes de l'histoire, aplaties : { id, t, d, b: boss, g: ce qu'elle donne, cap, warn, st: étape } */
const STEPS = HH.flatMap(h => Object.entries(STORY[h]).flatMap(([st, { l }]) => l.map(([id, t, d, o]) => ({ id, t, d, ...o, h, st, w: LISTE[h].find(e => e.id === st).w }))));
STEPS.forEach(s => { if (s.b) { link(s.id, s.b); link(s.b, s.id); } (s.g || []).forEach(g => donne(s.id, g)); });
const BOSSES = [...Object.entries(BOSS).map(([id, b]) => { const s = STEPS.find(x => x.b === id); return { id, h: id[2], k: "boss", ...b, t: b.n, w: s.w, st: s.st }; }),
  ...HH.flatMap(h => SECRETS.map(([s, n, w, where, r, cap, l]) => ({ id: `b-${h}-${s}`, h, k: "boss", n, t: n, w, where, r, cap, s: l, st: FINI, secret: 1 })))];
HH.forEach(h => { donne(`b-${h}-vest`, `ke-${h}-clavis`); donne(`b-${h}-inco`, `ke-${h}-innommee`); });

const BY_ID = new Map([...FINDS, ...STEPS, ...BOSSES].map(i => [i.id, i]));
const TRO = TROPHIES.map(([id, t, d, tip, auto]) => ({ id, t, d, tip, auto }));
const BASE = new Set(FINDS.filter(i => i.base).map(i => i.id));            // au départ : toujours acquis
/* Tous les id cochables, pour les tests */
const KNOWN = new Set([...BY_ID.keys(), ...TRO.map(t => t.id), ...TITRES.map(t => t[0])]);
const mine = k => FINDS.filter(i => i.h === H() && (!k || i.k === k));
const stepsAt = st => STEPS.filter(s => s.st === st);

/* ---------- Coches ----------------------------------------------------------------- */
const done = id => BASE.has(id) || !!S.done[id];
/* Cocher une source coche ce qu'elle donne. Décocher ne retire que ce qui n'a pas d'autre source cochée. */
function setDone(id, v, seen = new Set()) {
  if (seen.has(id)) return; seen.add(id);
  if (v) S.done[id] = 1; else delete S.done[id];
  (LINK[id] || []).forEach(x => { if (v || !(FROM[x] || []).some(f => f !== id && S.done[f])) setDone(x, v, seen); });
}
/* Remet un état chargé au format attendu. Un id inconnu est gardé tel quel : si une version
   fautive en perd un, ses coches reviennent dès qu'elle est corrigée */
function load(o) {
  const n = { ...fresh(), ...o, v: 1, done: {}, stage: { ...DEFAULTS.stage, ...o.stage } };
  Object.keys(o.done || {}).forEach(i => n.done[i] = 1);
  for (const h of HH) if (n.stage[h] !== FINI && !LISTE[h].some(e => e.id === n.stage[h])) n.stage[h] = DEFAULTS.stage[h];
  if (!HH.includes(n.hero)) n.hero = "t";
  S = n;
}

/* ---------- Ce qui est accessible, et ce qui manque --------------------------------- */
const count = l => l.filter(i => done(i.id)).length;
/* Niveau d'arène : 1 au départ, puis 1 par mission gagnée (sauf Vengeance des boss) et par autre objectif */
const niveau = h => 1 + count(FINDS.filter(i => i.h === h && (i.k === "niv" || i.k === "are" && !i.id.endsWith("vengeance"))));
const FINS = { "@t": "b-t-fin", "@a": "b-a-van3", "@f": "b-a-final" };
const FINTXT = { "@t": "Il faut avoir terminé l'histoire de Terra.", "@a": "Il faut avoir terminé l'histoire d'Aqua.", "@f": "Il faut avoir terminé l'épisode final." };
/* Ce qui empêche de prendre un élément maintenant, en une phrase ; vide si rien */
function manque(i) {
  if (i.st && rang(i.st, i.h) > ici(i.h)) return i.st === FINI ? "Plus tard : une fois cette histoire terminée." : `Plus tard : quand tu arriveras à l'étape « ${nomEtape(i.st)} ».`;
  const der = (i.k === "cof" || i.k === "sti") && PERDUS[i.h]?.[i.w];
  if (der && ici(i.h) > rang(der, i.h)) return "Ce monde n'est plus accessible : reprends une sauvegarde plus ancienne.";
  if (i.mob) { const l = i.mob.split(" ").filter(m => !MOBI[m][1].some(c => done(`c-${i.h}-${c}`))); if (l.length) return `Il te manque : ${l.map(m => MOBI[m][0]).join(", ")}.`; }
  if (i.besoin) { if (FINS[i.besoin]) { if (!done(FINS[i.besoin])) return FINTXT[i.besoin]; } else { const w = i.besoin.slice(1); if (rang(apres(w, i.h), i.h) > ici(i.h)) return `Il faut avoir terminé ce monde : ${WORLDS[w].n}.`; } }
  if (i.lv && i.k === "are" && niveau(i.h) < i.lv) return `Il te faut le niveau d'arène ${i.lv}. Tu es au niveau ${niveau(i.h)}, d'après tes coches.`;
  if (i.secret && !done("b-a-final")) return FINTXT["@f"];
  return "";
}
const reachable = i => !manque(i);
/* À chercher soi-même, dans un monde précis */
const HUNT = ["cof", "sti", "mis", "jeu", "pla", "are"], hunt = i => HUNT.includes(i.k);
const RANK = { cof: 0, sti: 1, mis: 2, jeu: 3, pla: 4, are: 5 };
const todo = w => FINDS.filter(i => i.h === H() && i.w === w && hunt(i) && !done(i.id) && reachable(i)).sort((a, b) => RANK[a.k] - RANK[b.k] || !!b.util - !!a.util);
const backlog = () => LISTE[H()].slice(0, ici()).flatMap(e => stepsAt(e.id)).filter(s => !done(s.id));
const TRACK = h => [...FINDS.filter(i => i.h === h && !i.base), ...STEPS.filter(s => s.h === h), ...BOSSES.filter(b => b.h === h && b.secret)];
/* Un monde sur la route : son histoire, ses coffres et ses Stickers */
const SETOF = e => [...stepsAt(e.id), ...FINDS.filter(i => i.h === e.h && i.st === e.id && (i.k === "cof" || i.k === "sti"))];
const mondes = (h = H()) => [...new Set([...LISTE[h].map(e => e.w), "ar"])];

/* Trophées qui se calculent seuls. « Avec un seul héros » : on montre le mieux avancé des trois */
const MIEUX = { "@mis": i => i.k === "mis", "@gla": i => i.k === "gla", "@pla": i => i.k === "pla", "@gogo": i => i.k === "jeu" && /gogo-.*-m$/.test(i.id), "@course": i => i.k === "jeu" && /course/.test(i.id), "@fruit": i => i.k === "jeu" && /fruit/.test(i.id),
  "@ar1": i => i.et === 1, "@ar2": i => i.et === 2, "@ar3": i => i.et === 3, "@ar4": i => i.et === 4 };
function trophy(t) {
  if (done(t.id)) return { ok: true };
  const a = t.auto; if (!a) return { ok: false };
  if (a[0] !== "@") return { ok: a.split("|").some(x => x[0] === "#" ? stepsAt(x.slice(1)).every(s => done(s.id)) : done(x)) };
  const f = MIEUX[a], sets = f ? HH.map(h => FINDS.filter(i => i.h === h && f(i))) : [FINDS.filter(a === "@rap" ? i => i.k === "rap" : a === "@sti" ? i => i.k === "sti" : i => i.k === "cdg" && i.h === a.at(-1))];
  const g = Math.max(...sets.map(count)), m = sets[0].length;
  return { ok: g >= m, g, m };
}

/* ---------- Captures --------------------------------------------------------------------- */
const src = k => `https://www.gamerguides.com/assets/media/17/68/${CAP[k][0]}.jpg`;
const legend = k => CAP[k][1];
const capOf = i => i.cap || [];
const img = (k, lazy = true) => `<img src="${src(k)}" alt="${legend(k)}" ${lazy ? 'loading="lazy"' : ""} decoding="async" referrerpolicy="no-referrer">`;
const shots = (l, title) => l?.length ? `<div class="shots">${l.map((k, n) => `<figure><button class="thumb" data-view="${l.join()}" data-n="${n}" data-title="${title}" aria-label="Agrandir : ${legend(k)}">${img(k)}</button><figcaption>${legend(k)}</figcaption></figure>`).join("")}</div>` : "";

/* ---------- Petits composants --------------------------------------------------------------- */
const tint = w => WORLDS[w]?.c || HEROS[H()].c;
const glyph = w => { const o = WORLDS[w] || { c: HEROS[H()].c, p: "M12 2l2.400 6.200L21 8.500l-5 4.300 1.600 6.700L12 16l-5.600 3.500L8 12.800 3 8.500l6.600-.3z" }; return `<svg class="gl" viewBox="0 0 24 24" style="color:${o.c}" aria-hidden="true"><path d="${o.p}"/></svg>`; };
const ul = (l, c = "") => `<ul${c ? ` class="${c}"` : ""}>${l.map(x => `<li>${x}</li>`).join("")}</ul>`;
const warn = t => `<div class="warn plain"><b>Avant de continuer</b><p>${t}</p></div>`;
const sub = (t, html) => html ? `<details class="sub"><summary>${t}</summary>${html}</details>` : "";
const nomDe = s => COM.get(s)[1];

/* D'où vient un élément : ses sources, écrites en phrases */
const PLAT = Object.fromEntries(HH.map(h => [h, {}]));                      // commandes rares des plateaux
HH.forEach(h => FINDS.filter(i => i.h === h && i.k === "pla").forEach(p => p.gain.split(/, | et /).forEach(x => { const c = cible(h, x) || (/Pluie de/.test(x) ? `c-${h}-tir-pluie-de-meteores` : ""); if (c) (PLAT[h][c] ||= []).push(p.t); })));
const prix = i => MEDAILLES.find(([n]) => n === i.t || n === `${i.t} (${HEROS[i.h].n})`)?.[1];
function sources(i) {
  const l = [];
  if (i.base) l.push("Tu l'as dès le début.");
  const de = (FROM[i.id] || []).map(f => BY_ID.get(f)), parBoss = de.some(s => s.k === "boss");
  for (const s of de) { if (parBoss && !s.k) continue;                     // le boss suffit : son étape dirait la même chose
    l.push(s.k === "cof" ? `Coffre : ${WORLDS[s.w].n}, ${s.z}.` : s.k === "boss" ? `Donné par un boss : ${s.st === FINI || rang(s.st, s.h) <= ici(s.h) || S.future ? s.n : "à l'étape « " + nomEtape(s.st) + " »"}.` : s.k === "are" ? `Arène des Mirages, mission ${s.t}.` : s.k === "alb" ? `Album de Stickers, ${s.t}.` : s.k === "mis" ? `Mission des Nescients : ${s.t}, ${WORLDS[s.w].n}, avec trois étoiles.` : s.k === "jeu" ? `Mini-jeu : ${s.t}.` : `Histoire : ${nomEtape(s.st)}.`); }
  (PLAT[i.h][i.id] || []).forEach(p => l.push(`Commande rare du ${p.replace(/^./, x => x.toLowerCase())}, à la Chasse aux commandes.`));
  if (i.lv && i.k === "cmd") l.push(`Boutique du Mog, au niveau ${i.lv} : après ${i.lv - 1 ? `${i.lv - 1} monde${i.lv > 2 ? "s" : ""} terminé${i.lv > 2 ? "s" : ""}` : "le début du jeu"}.`);
  if (i.k === "cmd" && prix(i)) l.push(`Boutique de l'Arène des Mirages : ${prix(i)} médailles.`);
  return l;
}
/* Une recette : les deux commandes, le type de capacité et les chances */
const recette = r => `<li><b>${nomDe(r[1])}</b> + <b>${nomDe(r[2])}</b><small>${r[4] ? `Type ${r[4]}, ` : "Sans capacité, "}${r[5]} % de chances</small></li>`;
const recettes = i => { const l = RECETTE[i.h][i.s] || []; return l.length ? sub(`Mixage : ${l.length} recette${l.length > 1 ? "s" : ""}`, `<ul class="mix">${l.map(recette).join("")}</ul>`) : ""; };
/* Types qui donnent une capacité, et le cristal à ajouter */
const typesDe = s => Object.entries(TYPES).flatMap(([t, l]) => l.map((x, n) => x === s ? [t, n] : 0).filter(Boolean));
function capaHow(s) {
  const by = {}; typesDe(s).forEach(([t, n]) => (by[n] ||= []).push(t));
  return Object.entries(by).map(([n, l]) => `Cristal ${CRISTAUX[n]}, mixage de type ${l.map(t => `<button class="link inl" data-type="${t}">${t}</button>`).join("")}`).join("<br>");
}
const monde = w => { const e = Object.entries(INGREDIENTS); return e.filter(([, x]) => x.split(" ").includes(w)).map(x => x[0]); };

const kindOf = i => `<span class="kind">${KINDS[i.k][0]}${i.k === "cmd" ? `, ${CATS[i.cat].toLowerCase()}${i.el ? `, ${i.el.toLowerCase()}` : ""}` : i.k === "sty" || i.k === "cdg" ? `, niveau ${i.rg || i.lv}` : ""}${i.w ? ` · ${WORLDS[i.w].n}` : ""}</span>${manque(i) ? `<span class="late">${manque(i)}</span>` : ""}`;
const p = t => t ? `<span class="d">${t}</span>` : "";
/* Texte complet d'un élément, partagé par les listes et les tournées */
function body(i) {
  const z = i.z ? p(`<i>${i.z}.</i> ${i.d}`) : p(i.d);
  if (i.k === "cmd" || i.k === "key" || i.k === "sty" || i.k === "lien") return (i.k === "key" ? `<span class="d stat1">${i.s}.</span>` : "") + z + (i.cmds ? p(`<b class="in1">Pour le déclencher :</b> ${i.cmds}`) : "") + p([...sources(i), i.where].filter(Boolean).join("<br>") || (i.k === "cmd" && RECETTE[i.h][i.s] ? "Seulement par mixage." : ""));
  if (i.k === "cdg") return z + p(`À garder équipé pendant ce temps : ${i.eq}.`);
  if (i.k === "are") return p(`Niveau d'arène ${i.lv}, ${"★".repeat(i.et)}. ${i.rd} round${i.rd === 1 ? "" : "s"}.${i.boss ? ` À la fin : ${i.boss}.` : ""}`) + p(`${i.med} médailles${i.gain ? `, et ${i.gain}` : ""}.`) + p(`Mission optionnelle : ${i.opt.replace(/^./, x => x.toLowerCase())}.`);
  if (i.k === "gla") return z + p(i.ing.map(([n, q]) => `${q} ${n} (${INGREDIENTS[n].split(" ").map(w => WORLDS[w].n).join(" ou ")})`).join("<br>"));
  if (i.k === "capa") return z + (i.nb ? p(`Vise ${i.nb} exemplaire${i.nb > 1 ? "s" : ""}, selon Gamer Guides.`) : "");
  if (i.k === "alb") return z + p(`Il faut au moins ${i.need} Stickers bien placés.`);
  return z + (i.gain ? p(`${i.rare ? "Commandes rares" : "Récompense"} : ${i.gain}.`) : "");
}
const row = i => `<article class="row"><button class="tick" role="checkbox" aria-checked="${done(i.id)}" data-tick="${i.id}"><span class="box">✓</span><span>${kindOf(i)}<b>${i.t}</b>${body(i)}</span></button>${i.how ? `${ul(i.how, "how")}` : ""}${i.k === "capa" ? `<p class="how">${capaHow(i.s)}</p>` : ""}${i.k === "cmd" ? recettes(i) : ""}${i.jeux ? sub("Ses commandes et ses capacités", `<div class="in"><p><b>Au départ :</b> ${i.jeux[0]}.</p><p><b>Avec un symbole :</b> ${i.jeux[1]}.</p><p><b>Avec deux symboles :</b> ${i.jeux[2]}.</p><p><b>Coups de grâce :</b> ${i.cdg.join(", puis ")}.</p><p><b>Capacité, jusqu'à un symbole :</b> ${i.capa[0]}.</p><p><b>Capacité, avec deux symboles :</b> ${i.capa[1]}.</p></div>`) : ""}${shots(capOf(i), i.t)}</article>`;
/* Étape de l'histoire : l'avertissement d'abord, puis l'action */
const step = s => `<article class="row step">${s.warn ? warn(s.warn) : ""}${tick(s.id, s.t, s.d)}${s.b ? `<button class="link inl" data-boss="${s.b}">Voir comment le battre</button>` : ""}${shots(s.b ? [] : s.cap, s.t)}</article>`;

/* ---------- La route entre les mondes, autour de l'Éclaireuse ---------------------------------- */
function route() {
  const h = H(), l = LISTE[h], me = ici(), t = TRACK(h), pc = Math.floor(count(t) / t.length * 100), COL = 4, X = 84, Y = 88;
  const at = n => { const r = Math.floor(n / COL), c = n % COL; return [46 + (r % 2 ? COL - 1 - c : c) * X, 176 + r * Y]; };
  const pts = l.map((_, n) => at(n)), C = 2 * Math.PI * 24;
  /* L'Éclaireuse : cinq pétales de verre, éclairés un par un avec la complétion */
  const petale = Array.from({ length: 5 }, (_, n) => `<path class="petale${pc >= n * 20 && pc > 0 ? " on" : ""}" transform="rotate(${n * 72} 172 68)" d="M172 60C158 48 156 28 172 8c16 20 14 40 0 52z"/>`).join("");
  return `<section class="route" style="--h:${HEROS[h].c}"><svg viewBox="0 0 344 ${176 + Math.floor((l.length - 1) / COL) * Y + 50}" role="group" aria-label="La route de ${HEROS[h].n}, monde par monde">
    <g aria-hidden="true">${petale}<circle class="coeur" cx="172" cy="68" r="19"/></g><text class="pc" x="172" y="73">${pc} %</text>
    <path class="chemin" d="M${pts.map(x => x.join(" ")).join("L")}"/>${l.map((e, n) => {
      const all = SETOF(e), ok = count(all), [x, y] = pts[n], c = tint(e.w);
      return `<g class="astre${n === me ? " here" : ""}${n > me ? " far" : ""}" role="button" tabindex="0" data-etape="${e.id}" aria-label="${e.n} : ${ok} sur ${all.length}"><circle class="fond" cx="${x}" cy="${y}" r="24"/><circle class="tour" cx="${x}" cy="${y}" r="24" stroke="${c}" stroke-dasharray="${ok / all.length * C} ${C}" transform="rotate(-90 ${x} ${y})"/>${n === me ? `<circle class="gilt" cx="${x}" cy="${y}" r="29"/>` : ""}<g transform="translate(${x - 14},${y - 14}) scale(1.17)"><path class="sym" d="${WORLDS[e.w].p}" style="stroke:${c}"/></g><text x="${x}" y="${y + 43}">${e.id === "t-d2" ? "Départ 2" : e.id === "a-ef" ? "Final" : e.id === "a-se" ? "Secret" : WORLDS[e.w].s}</text></g>`; }).join("")}</svg><p>Touche un monde pour ouvrir sa fiche.</p></section>`;
}

/* ---------- Fiche d'une étape : histoire, puis ce qu'il y a à prendre -------------------- */
function etapeCard(e, open) {
  const st = stepsAt(e.id), loot = FINDS.filter(i => i.h === e.h && i.st === e.id && (i.k === "cof" || i.k === "sti" || i.k === "jeu" && i.w === e.w)), ing = RECELEURS[e.w]?.[e.h];
  return `<details class="card" id="et-${e.id}" ${open ? "open" : ""}><summary>${glyph(e.w)}<span class="g"><b>${e.n}</b><small>Étape ${rang(e.id, e.h) + 1} sur ${LISTE[e.h].length}</small></span><small data-count="${e.id}">${count(st)}/${st.length}</small></summary>
    <p class="in tipin">${STORY[e.h][e.id].tip}</p><div class="list">${st.map(step).join("")}</div>
    ${loot.length ? sub(`À prendre pendant cette étape : ${loot.length}`, `<div class="list">${loot.map(row).join("")}</div>`) : ""}
    ${ing ? sub("Les Recéleurs et leurs ingrédients", `<div class="in"><p><b>${ing[0]}.</b> ${ing[1]}</p><p>Ils lâchent : ${monde(e.w).join(", ")}.</p></div>`) : ""}
    <div class="in">${ext(KHD + "solution-" + e.page + ".html", "Lire aussi la soluce KHDestiny ↗")}</div></details>`;
}

/* Épisodes final et secret : ce qu'il faut, et où on en est, avec les trois héros */
function episodes() {
  const r = FINDS.filter(i => i.k === "rap"), ok = count(r), li = (v, t) => `<li class="${v ? "ok" : ""}">${v ? "✓" : "·"} ${t}</li>`;
  const nom = id => id === "b-a-final" ? "Terminer l'épisode final" : id.startsWith("al-") ? `Album de Stickers de ${HEROS[id[3]].n} : 140 points` : (t => `${t[1]} : ${t[2].replace(/^./, x => x.toLowerCase()).replace(/\.$/, "")}`)(TITRES.find(t => t[0] === id));
  return `<details class="card" id="episodes"><summary><span class="g"><b>Épisode final et épisode secret</b><small>${ok}/${r.length} Rapports trouvés</small></span></summary><div class="in"><h3>Pour l'épisode final</h3><ul class="need">${li(done("b-t-fin"), "Finir l'histoire de Terra")}${li(done("b-v-van2"), "Finir l'histoire de Ventus")}${li(done("b-a-van3"), "Finir l'histoire d'Aqua")}${li(ok === r.length, `Avoir la Lettre et les douze Rapports (${ok}/${r.length})`)}</ul><p>Il manque un Rapport quand tu finis une histoire ? Prends-le, puis bats à nouveau le dernier boss de ce héros.</p></div>
    ${sub("Où sont les treize Rapports", `<div class="list">${r.map(i => tick(i.id, i.t, i.d, `<span class="kind">${HEROS[i.h].n}</span>`)).join("")}</div>`)}
    <div class="in"><h3>Pour l'épisode secret, selon ta difficulté</h3>${SECRET.map(([n, l]) => `<p class="diff"><b>${n}</b></p><ul class="need">${l.map(id => li(done(id), nom(id))).join("")}</ul>`).join("")}<p class="dim">${SECRET_NOTE}</p></div></details>`;
}

/* ---------- Onglets ----------------------------------------------------------------------------- */
const VIEWS = {
  home() {
    const h = H(), e = etape(), over = !e, st = e ? stepsAt(e.id) : [], next = st.find(s => !done(s.id)), n = backlog().length;
    let out = `<div class="hero" role="group" aria-label="Avec qui joues-tu ?">${HH.map(x => `<button data-hero="${x}" aria-pressed="${h === x}" style="--h:${HEROS[x].c}">${HEROS[x].n}</button>`).join("")}</div>` + route();
    out += `<label class="where"><span>Où en est ${HEROS[h].n} ?</span><select data-stage>${[...LISTE[h].map(x => x.id), FINI].map(id => `<option value="${id}" ${id === S.stage[h] ? "selected" : ""}>${nomEtape(id)}</option>`).join("")}</select></label>`;
    if (next) out += `<section class="next"><small>${glyph(e.w)}Prochaine étape, ${e.n}</small><h2>${next.t}</h2>${next.warn ? warn(next.warn) : ""}<p>${next.d}</p>${shots(next.cap, next.t)}
        <div class="two"><button class="btn main" data-step="${next.id}">Fait ✓</button>${next.b ? `<button class="btn" data-boss="${next.b}">Battre ce boss</button>` : `<button class="btn" data-etape="${e.id}">Toute l'étape</button>`}</div></section>`;
    else {
      const suivant = HH[HH.indexOf(h) + 1], apr = e && LISTE[h][ici() + 1];
      out += `<section class="next"><small>${over ? "Histoire terminée" : e.n}</small><h2>${over ? "Place à la complétion" : "Cette étape est finie"}</h2><p>${over ? (suivant ? `Commence maintenant l'histoire de ${HEROS[suivant].n}, ou finis d'abord les collections de ${HEROS[h].n}.` : "Il reste les boss secrets, l'Arène et les collections.") : "Fais d'abord les détours utiles, ou passe à la suite."}</p>
        ${over ? (suivant ? `<button class="btn main" data-hero="${suivant}">Passer à ${HEROS[suivant].n}</button>` : "") : `<button class="btn main" data-stage-next>Continuer${apr ? ` : ${apr.n}` : ""}</button>`}</section>`;
    }
    if (n) out += `<p class="note">Tu as déjà joué les étapes d'avant ? <button class="link" data-catch>Cocher leur histoire et leurs boss</button></p>`;
    const trips = mondes().map(w => [w, todo(w).filter(i => i.util)]).filter(x => x[1].length).sort((a, b) => (e?.w === b[0]) - (e?.w === a[0]));
    out += `<div class="sec"><h2>Détours utiles</h2></div>` + (trips.length ? trips.map(([w, l]) => `<section class="card trip"><div class="triph">${glyph(w)}<h3>${WORLDS[w].n}${e?.w === w ? ' <span class="new">Tu y es</span>' : ""}</h3><button class="btn small" data-tour="${w}" data-only="1">J'y vais</button></div>${ul(l.map(i => `<b>${i.t}</b> <span class="dim">(${i.z})</span><br>${i.util}`))}</section>`).join("") : `<p class="note">Rien d'urgent : avance dans l'histoire. Un détour s'affichera ici dès qu'il en vaut la peine.</p>`);
    const left = mondes().map(w => [w, todo(w)]).filter(x => x[1].length);
    if (left.length) out += `<details class="card" ${over ? "open" : ""}><summary><span class="g"><b>Complétion, monde par monde</b><small>Ce que tu peux prendre dès maintenant</small></span></summary><div class="list">${left.map(([w, l]) => {
      const by = {}; l.forEach(i => by[i.k] = (by[i.k] || 0) + 1);
      return `<button class="world" data-tour="${w}">${glyph(w)}<span><b>${WORLDS[w].n}</b><small>${Object.entries(by).map(([k, c]) => `${c} ${KINDS[k][c > 1 ? 1 : 0]}`).join(", ")}</small></span><strong>${l.length}</strong></button>`; }).join("")}</div></details>`;
    out += episodes();
    const c = k => { const l = mine(k), ok = count(l); return l.length ? `<button class="stat${ok === l.length ? " full" : ""}" data-goto="${k}"><b>${ok}<small>/${l.length}</small></b><span>${KINDS[k][1]}</span></button>` : ""; };
    out += `<div class="sec"><h2>Collection de ${HEROS[h].n}</h2></div><div class="stats">${["cof", "sti", "rap", "cmd", "capa", "sty", "cdg", "lien", "key", "gla", "mis", "jeu", "pla", "are", "alb"].map(c).join("")}</div>`;
    const tro = TRO.map(t => ({ ...t, r: trophy(t) })).sort((a, b) => a.r.ok - b.r.ok);
    if (trophees()) out += `<details class="card"><summary><span class="g"><b>Trophées</b><small>${tro.filter(t => t.r.ok).length}/${tro.length}, une partie se coche toute seule</small></span></summary><div class="list">${tro.map(t => {
      const d = `${t.d}${t.tip ? `<br>${t.tip}` : ""}${t.r.m ? `<br>${t.r.g}/${t.r.m}` : ""}`;
      return t.auto ? `<div class="tick auto" data-ok="${t.r.ok}"><span class="box">✓</span><span><b>${t.t}</b><span class="d">${d}</span></span></div>` : tick(t.id, t.t, d); }).join("")}</div></details>`;
    out += `<details class="card"><summary><span class="g"><b>Archives du trio</b><small>${TITRES.filter(t => done(t[0])).length}/${TITRES.length} titres, gravés dans le jeu lui-même</small></span></summary><div class="list">${TITRES.map(t => tick(...t)).join("")}</div></details>`;
    return out;
  },

  story() {
    const l = LISTE[H()], f = ici(), past = l.slice(0, f), next = l.slice(f + 1), e = l[f];
    return (past.length ? `<details class="fold" ${e ? "" : "open"}><summary>Étapes précédentes (${past.length})</summary>${past.map(x => etapeCard(x)).join("")}</details>` : "")
      + (e ? etapeCard(e, true) : "") + (next.length ? `<details class="fold"><summary>La suite (spoilers)</summary>${next.map(x => etapeCard(x)).join("")}</details>` : "");
  },

  find() {
    const on = [S.world !== "all" && WORLDS[S.world].n, S.kind !== "all" && KINDS[S.kind][1], !S.now && "Tout le jeu"].filter(Boolean);
    return `<div class="tools"><input id="q" type="search" placeholder="Rechercher" aria-label="Rechercher une commande, un coffre, un boss" enterkeyhint="search" autocomplete="off">
      <button class="btn" data-open="filters">Filtres${on.length ? ` (${on.length})` : ""}</button></div>
      ${on.length ? `<p class="active">${on.join(" · ")} <button class="link" data-reset>Réinitialiser</button></p>` : ""}<div id="res">${results("")}</div>`;
  },

  boss() {
    const l = BOSSES.filter(b => b.h === H()), seen = l.filter(vu), left = seen.filter(b => !done(b.id)), beat = seen.filter(b => done(b.id));
    return left.map(bossCard).join("") + (left.length ? "" : `<p class="note">Tous battus jusqu'à cette étape.</p>`)
      + (beat.length ? `<details class="fold"><summary>Déjà vaincus (${beat.length})</summary>${beat.map(bossCard).join("")}</details>` : "")
      + `<p class="note">Les boss de l'Arène des Mirages sont dans Équiper, Arène.</p>` + (seen.length < l.length || S.future ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
  },

  gear() {
    const h = H(), g = S.gearKind, KG = [["tips", "Conseils"], ["cmd", "Commandes"], ["mix", "Mixage"], ["capa", "Capacités"], ["sty", "Styles"], ["cdg", "Coups de grâce"], ["lien", "Liens-D"], ["key", "Keyblades"], ["gla", "Glaces"], ["are", "Arène"], ["jeu", "Mini-jeux"], ["alb", "Album"]];
    const tabs = chips("gearKind", KG);
    const part = (t, l, s = "") => l.length ? `<div class="sec"><h2>${t}</h2><small>${count(l)}/${l.length}</small></div>${s ? `<p class="dim sub2">${s}</p>` : ""}<div class="card list">${l.map(row).join("")}</div>` : "";
    const table = (tete, l) => `<div class="card"><div class="in"><table><thead><tr>${tete.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${l.map(r => `<tr>${r.map((x, n) => `<td${n ? ' class="n"' : ""}>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
    if (g === "cmd") return tabs + chips("cat", Object.entries(CATS), "sub") + part(`Commandes : ${CATS[S.cat].toLowerCase()}`, mine("cmd").filter(i => i.cat === S.cat), S.cat === "ent" ? "Ces commandes servent surtout à plusieurs, à l'Arène des Mirages." : "Un coffre coché coche aussi sa commande.");
    if (g === "mix") {
      const l = RECETTES.filter(r => r[4] === S.type && r[3].includes(h)).sort((a, b) => b[5] - a[5]), dit = Object.fromEntries(CAPACITES.map(c => [c[0], c[1]]));
      return tabs + `<section class="card tip"><h3>Comment mixer</h3>${ul(["Il faut deux commandes assez montées. Le menu les signale quand un mixage est possible.", "Ajoute un cristal : il décide de la capacité, selon le <b>type</b> de la recette. Sans cristal, aucune capacité.", "Un pourcentage sous 100 : le résultat peut être une autre commande. Sauvegarde avant.", "Pour une commande précise, cherche son nom dans Trouver. Pour une capacité, passe par l'onglet Capacités."])}</section>`
        + chips("type", Object.keys(TYPES).map(t => [t, `Type ${t}`]), "sub") + `<div class="sec"><h2>Capacités du type ${S.type}</h2></div>` + table(["Cristal", "Capacité"], TYPES[S.type].map((c, n) => [CRISTAUX[n].replace(/^./, x => x.toUpperCase()), dit[c]]))
        + `<div class="sec"><h2>Recettes de type ${S.type}</h2><small>${l.length}</small></div><ul class="card mix">${l.map(r => `<li><b>${nomDe(r[1])}</b> + <b>${nomDe(r[2])}</b><small>Donne ${nomDe(r[0])}, ${r[5]} % de chances</small></li>`).join("")}</ul><p class="note">Le Cristal chaotique et la Gemme secrète donnent une capacité au hasard. Avec la Gemme, la nouvelle commande est déjà au niveau maximum.</p>`;
    }
    if (g === "capa") return tabs + part("Capacités, les plus utiles d'abord", mine("capa"), "Coche une capacité quand la commande qui la porte a atteint son niveau maximum. Touche une lettre pour voir les recettes.") + `<p class="note">${CAPA_NOTE}</p><div class="sec"><h2>Où trouver les cristaux</h2></div>` + table(["Cristal", "Ennemis qui le lâchent"], CRISTAUX.map((c, n) => [c.replace(/^./, x => x.toUpperCase()), CRISTAL_OU[n]])).replaceAll(' class="n"', "");
    if (g === "sty") return tabs + part("Niveau 1", mine("sty").filter(i => i.rg === 1), "Remplis la jauge avec les bonnes commandes.") + part("Niveau 2", mine("sty").filter(i => i.rg === 2), "Remplis encore la jauge pendant un Style de niveau 1. Une glace y mène directement.");
    if (g === "cdg") return tabs + `<p class="note">Choisis ton coup de grâce dans le menu des commandes. Le suivant ne s'apprend que si le bon est équipé pendant que tu remplis la condition.</p>` + [2, 3, 4, 5, 6].map(n => part(`Niveau ${n}`, mine("cdg").filter(i => i.lv === n))).join("");
    if (g === "lien") return tabs + part("Liens-D", mine("lien"), "Chaque Lien-D a des symboles, laissés par certains ennemis quand la jauge est pleine. Deux symboles lui donnent toutes ses commandes.");
    if (g === "key") return tabs + `<p class="note">Les notes d'attaque et de magie s'ajoutent à la force du héros. Une longue portée touche de plus loin.</p>` + part("Keyblades", mine("key"));
    if (g === "gla") return tabs + `<section class="card tip"><h3>Trouver les ingrédients</h3>${ul(GLACES_CONSEILS)}</section>` + part("Glaces", mine("gla")) + `<div class="sec"><h2>Où sont les Recéleurs</h2></div><div class="card list">${Object.entries(RECELEURS).map(([w, o]) => `<div class="in zone">${glyph(w)}<div><b>${WORLDS[w].n} : ${o[h][0]}</b><p>${o[h][1]}</p><p class="dim">${monde(w).join(", ")}.</p></div></div>`).join("")}</div>`;
    if (g === "are") return tabs + `<section class="card tip"><h3>Arène des Mirages : niveau ${niveau(h)}, d'après tes coches</h3>${ul(["Les missions s'ouvrent avec le niveau d'arène. Un Ticket de la boutique ouvre une mission tout de suite, sans attendre.", "Chaque mission gagnée donne un niveau, sauf Vengeance des boss. Les autres niveaux sont listés plus bas. Le maximum est 30.", "Les médailles dépensées comptent encore pour les niveaux.", "Avant d'y aller : un ou deux Soin X, une commande de zone comme Foudre X, et un Tir visé rapide. Gamer Guides déconseille Impact sonique et les autres glissades d'attaque.", "Une mission optionnelle réussie compte à part : elle n'est pas obligatoire."])}</section>`
      + part("Missions", mine("are")) + part("Autres niveaux d'arène", mine("niv"), "Les pistes doivent d'abord être ouvertes à Disneyville.") + `<div class="sec"><h2>Boutique de l'Arène</h2></div>` + table(["Article", "Médailles"], MEDAILLES);
    if (g === "jeu") return tabs + part("Disneyville et Colisée", mine("jeu")) + part("Missions des Nescients", mine("mis"), "Elles apparaissent dans un monde une fois son histoire finie.") + part("Plateaux de la Chasse aux commandes", mine("pla"), "Coche un plateau quand tu y as gagné une partie.") + `<section class="card tip"><h3>Gagner à la Chasse aux commandes</h3>${ul(CHASSE)}</section>`;
    if (g === "alb") return tabs + `<section class="card tip"><h3>Coller ses Stickers</h3>${ul(["Ouvre l'album dans le Rapport du menu. Chaque Sticker bien placé rapporte sept points.", "Colle-les au fur et à mesure.<ps> Selon le Wiki KH, attendre de les avoir tous peut bloquer le trophée Stickophile à cause d'un bug.</ps>", "Les vingt Stickers du héros valent donc 140 points : il les faut tous pour la dernière récompense."])}</section>` + part("Récompenses", mine("alb")) + part("Stickers", mine("sti"));
    return tabs + TIPS.map(([t, l, c]) => `<section class="card tip"><h3>${t}</h3>${ul(l)}${shots(c, t)}</section>`).join("");
  }
};
/* Un boss à venir reste caché tant qu'on ne demande pas la suite */
const vu = b => S.future || (b.secret ? done("b-a-final") : rang(b.st, b.h) <= ici(b.h));
const bossCard = b => `<details class="card" id="card-${b.id}"><summary>${glyph(b.w)}<span class="g"><b>${b.n}</b><small>${b.secret ? "Boss secret" : nomEtape(b.st)}</small></span></summary>
  <div class="in">${b.where ? `<p><b>Où :</b> ${b.where}</p>` : ""}${shots(b.cap, b.n)}${ul(b.s)}<p><b>Récompense :</b> ${b.r}.</p></div>${tick(b.id, "Vaincu")}</details>`;

/* ---------- Recherche et filtres ------------------------------------------------------------------- */
const INDEX = [...FINDS.map(i => ({ ...i, y: "find" })), ...BOSSES.map(b => ({ ...b, y: "boss", d: b.r + " " + b.s.join(" ") })), ...STEPS.map(s => ({ ...s, y: "step" }))]
  .map(i => [norm([i.t, i.d, i.z || "", i.gain || "", i.cmds || "", i.where || "", i.boss || "", (i.ing || []).map(x => x[0]).join(" "), i.w ? WORLDS[i.w].n : "", KINDS[i.k]?.[0] || "", i.cat ? CATS[i.cat] : ""].join(" ").replace(/<[^>]+>/g, "")), i]);
const MAXI = 60;
function results(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  document.body.classList.toggle("searching", words.length > 0);           // une recherche montre aussi les cochés
  if (words.length) {
    const passe = i => i.y === "find" || (i.y === "boss" ? vu(i) : S.future || rang(i.st, i.h) <= ici(i.h));   // rien de l'histoire à venir
    const hit = INDEX.filter(([t, i]) => i.h === H() && passe(i) && words.every(w => t.includes(w))).map(x => x[1]);
    const title = i => norm(i.t) === norm(q).trim() ? -1 : words.every(w => norm(i.t).includes(w)) ? 0 : 1; hit.sort((a, b) => title(a) - title(b) || (b.k === "cmd") - (a.k === "cmd"));
    return hit.length ? `<p class="dim">${hit.length} résultat${hit.length > 1 ? "s" : ""} avec ${HEROS[H()].n}${hit.length > MAXI ? `, les ${MAXI} premiers sont affichés` : ""}</p><div class="card list">${hit.slice(0, MAXI).map(i => i.y === "find" ? row(BY_ID.get(i.id))
      : `<button class="world" ${i.y === "boss" ? `data-boss="${i.id}"` : `data-etape="${i.st}"`}>${glyph(i.w)}<span><small>${i.y === "boss" ? "Boss" : "Histoire"}</small><b>${i.t}</b></span><strong>›</strong></button>`).join("")}</div>` : `<p class="note">Rien trouvé avec ${HEROS[H()].n}. Essaie un mot plus court.</p>`;
  }
  const l = mine().filter(i => !i.base && (S.kind === "all" ? hunt(i) : i.k === S.kind) && (S.world === "all" || i.w === S.world) && (!S.now || reachable(i)) && (!S.hide || !done(i.id)));
  if (!l.length) return `<p class="note">Rien à afficher ici. Tout est trouvé, ou se débloque plus tard.</p>`;
  const group = (name, w, g) => g.length ? `<div class="sec">${glyph(w)}<h2>${name}</h2>${w && todo(w).length ? `<button class="btn small" data-tour="${w}">Tournée</button>` : ""}</div><div class="card list">${g.map(row).join("")}</div>` : "";
  return mondes().map(w => group(WORLDS[w].n, w, l.filter(i => i.w === w))).join("") + group("Partout", "", l.filter(i => !i.w));
}

/* ---------- Réponses au moteur (rôle de chacune : voir moteur.js) ------------------- */
/* Une étape vient d'être terminée : l'Éclaireuse s'allume, sans bloquer l'écran */
const finies = () => LISTE[H()].filter(e => stepsAt(e.id).every(s => done(s.id)));
function flip(before) {
  const e = finies().find(x => !before.includes(x)); if (!e) return;
  const d = document.createElement("div"); d.className = "seal"; d.setAttribute("role", "status"); d.style.setProperty("--w", tint(e.w));
  d.innerHTML = `<div class="etoile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WORLDS[e.w].p}"/></svg></div><b>Étape terminée</b><span>${e.n}</span>`;
  (stack.at(-1) || document.body).append(d); navigator.vibrate?.([20, 60, 40]); setTimeout(() => d.remove(), 2300);
}
/* Captures avec leur légende, à partir de leurs noms dans CAP */
const vues = (l, t) => l.map((k, n) => ({ src: src(k), alt: legend(k), txt: `<b>${t}</b>${l.length > 1 ? ` (${n + 1}/${l.length})` : ""}<br>${legend(k)}` }));
const JEU = {
  cibles: "[data-hero],[data-etape],[data-type]",                         // boutons propres à ce guide
  monde: () => etape()?.w || "", ou: () => `${HEROS[H()].n}, ${(etape()?.n || "Histoire terminée").replace(/^Histoire/, "histoire")}`,
  total() { const t = HH.flatMap(TRACK); return [count(t), t.length]; },
  compte(e) { const s = stepsAt(e); return `${count(s)}/${s.length}`; },
  etat: finies, fete: flip,
  clic(d) {
    if (d.hero) { S.hero = d.hero; Object.assign(S, { kind: "all", world: "all", future: false }); save(); render(true); }
    else if (d.etape) { S.tab = "story"; save(); render(true); deplie("et-" + d.etape); }
    else if (d.type) { Object.assign(S, { tab: "gear", gearKind: "mix", type: d.type }); save(); render(true); }
    else return false;
    return true;
  },
  /* Les collections détaillées ont leur page dans Équiper, le reste est dans Trouver */
  aller(k) {
    if (["cmd", "capa", "sty", "cdg", "lien", "key", "gla", "are", "alb"].includes(k)) Object.assign(S, { tab: "gear", gearKind: k });
    else Object.assign(S, { tab: "find", kind: k, world: "all", now: false });
  },
  boss(id) { const b = BY_ID.get(id); S.tab = "boss"; if (!vu(b)) S.future = true; },
  suite() { S.stage[H()] = LISTE[H()][ici() + 1]?.id || FINI; save(); render(true); },
  change(el) { if (el.matches("[data-stage]")) { S.stage[H()] = el.value; save(); render(); } },
  types() { const has = new Set(mine().map(i => i.k)); return [["all", "À chercher"], ...Object.entries(KINDS).filter(([k]) => has.has(k)).map(([k, v]) => [k, v[1]])]; },
  mondes, nom: w => WORLDS[w].n,
  vues: d => vues(d.view.split(","), d.title), vuesDe: i => vues(capOf(i), i.t),
  /* `only` : seulement les détours utiles, le reste est proposé à la fin */
  liste: (w, only) => only ? todo(w).filter(i => i.util) : todo(w),
  neuf: () => true,
  fiche(i) {
    const c = capOf(i);
    return (c.length ? `<div class="slides">${c.map((k, x) => `<figure><div class="slide" data-n="${x}">${img(k, false)}</div><figcaption>${legend(k)}</figcaption></figure>`).join("")}</div>` : "")
      + `<div class="txt">${kindOf(i)}<h2>${i.t}</h2>${i.util ? `<p class="why">${i.util}</p>` : ""}${body(i)}${i.how ? ul(i.how, "steps") : ""}</div>`;
  },
  verbe: i => ["mis", "jeu", "pla", "are"].includes(i.k) ? "Réussi ✓" : "Trouvé ✓",
  fin: (w, left, only) => [only ? "L'essentiel est fait" : left ? "Tour terminé" : "Tout est pris ici", left ? `Il reste ${left} chose${left > 1 ? "s" : ""} à faire ici.` : "À ce stade de l'histoire."],
  captures: () => Object.keys(CAP).map(src),
  exporter: () => ({ khbbs: 1, done: Object.keys(S.done), stage: S.stage, hero: S.hero }),
  importer(o) {
    if (o.khbbs !== 1 || !Array.isArray(o.done)) throw 0;                   // refuse tout autre format
    load({ stage: o.stage, hero: o.hero, done: Object.fromEntries(o.done.map(i => [i, 1])) }); save(); render();
  },
  effacer() { S = fresh(); }
};

demarrer();
