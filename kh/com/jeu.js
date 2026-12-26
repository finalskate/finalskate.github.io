/* ============================================================================
   com/jeu.js — règles propres à Re:Chain of Memories
   Particularité de ce jeu : le joueur choisit quel monde poser sur quel palier.
   Tout ce qui parle d'une porte passe donc par floorOf() et worldAt().
   Le reste (coches, tournées, gestes, sauvegarde) est dans moteur.js, partagé.
   ========================================================================== */
"use strict";
/* ---------- État sauvegardé --------------------------------------------------- */
const DEFAULTS = { v: 1, hero: "sora", done: {}, stage: { sora: 1, riku: 1 }, order: { sora: { ...ORDER.sora }, riku: { ...ORDER.riku } }, days: false,
  future: false, tab: "home", kind: "all", world: "all", now: true, hide: true, gearKind: "tour" };
const fresh = () => structuredClone(DEFAULTS);
let S = fresh();
const H = () => S.hero;
const LAST = { sora: 13, riku: 12 };
const stage = () => S.stage[H()];                                          // palier en cours ; LAST + 1 = histoire terminée
const worldAt = (f, h = H()) => S.order[h][f];
const floorOf = (w, h = H()) => Number(Object.keys(S.order[h]).find(f => S.order[h][f] === w)) || 1;
/* « Palier 3 » pour Sora, « Sous-sol 11 » pour Riku */
const floorName = (f, h = H()) => h === "sora" ? `Palier ${f}` : `Sous-sol ${13 - f}`;
const stageName = f => f > LAST[H()] ? "Histoire terminée" : `${floorName(f)} : ${WORLDS[worldAt(f)].n}`;

/* ---------- Éléments suivis ------------------------------------------------------ */
/* h : héros ; w : monde ; fl : palier fixe (Halls) ; by : arrive tout seul avec un autre élément */
const FINDS = [];
const put = o => { FINDS.push({ h: "sora", ...o }); };
const isCoffre = s => s === "paix" || s === "conf";
BLADES.forEach(([id, t, w, src, el, a, b, c, brk, pc, d, need, fl]) => put({ id, k: "atk", t, w, src, d, need, fl, base: src === "base", s: `${el}. Coup ${a}, estoc ${b}, fin de combo ${c}, reprise ${brk}, coût en PC ${pc}` }));
CARDS.forEach(([id, k, t, w, src, e, d, fl]) => put({ id, k, t, w, src, d: `${e} ${d}`, fl, base: /dès le début/.test(d) }));
MALUS.forEach(([id, t, pc, e, dur, ws, d]) => put({ id, k: "malus", t, ws: ws.split(" "), src: "malus", s: `${e}. ${dur}, ${pc} PC`, d: d || "Bats cet ennemi en dernier, dans un Lieu grouillant, vaillant ou brutal." }));
MALUSB.forEach(([id, t, pc, e, dur, src, w, d, need]) => {
  const b = BOSS[src]; put({ id, k: "malus", t, w: b ? b.w : w, fl: b?.hall, src: b ? "boss" : src, by: b ? src : "", s: `${e}. ${dur}, ${pc} PC`, d: b ? `Donnée par ${b.n}.` : d, need });
});
TOURS.forEach(([id, t, combo, note, e, src, x, fl]) => put({ id, k: "tour", t, combo, note, d: e, src, w: src === "niv" ? "" : x, lvl: src === "niv" ? x : 0, fl }));
/* Tours automatiques : leur id est dans data.js ; le rang ne sert qu'avec un ancien data.js resté en cache */
DUOS.forEach(([card, t2, t3, c, e, id], n) => [t2, t3].forEach((t, i) => put({ id: `${id || "d" + n}-${i + 2}`, k: "tour", t, combo: Array(i + 2).fill(c).join("+"), d: e, src: "auto", by: card || (c === "Pluto" ? "vt4" : "vt1"), w: "" })));
DUOX.forEach(([t, combo, e, id], n) => put({ id: id || `dx${n}`, k: "tour", t, combo, d: e, src: "auto", by: "vt1", w: "" }));
Object.entries(BOSS).forEach(([b, o]) => { if (o.gad && o.h !== "riku") put({ id: `gad-${b}`, k: "gad", t: `Carte Gadget : ${o.n}`, w: o.w, src: "gad", boss: b, d: `${o.gad[0]} ${o.gad[1]}`, cap: o.cap }); });
MAPS.forEach(([id, t, col, e, d]) => put({ id, k: "lieu", t, col, w: "", src: "lieu", d: [e, d].filter(Boolean).join(" ") }));
GAMES.forEach(([id, t, need, score, , how, cap]) => put({ id, k: "game", t: `${t} : ${score}`, w: "fr", src: "score", how, cap, d: `Histoire : ${need}.<ps> Trophée : ${score}.</ps>` }));
KINDS.game = ["Score de mini-jeu", "Scores de mini-jeux"];
/* Riku */
RTOURS.forEach(([t, combo, note, e, id], n) => put({ id: id || `rt${n}`, h: "riku", k: "tour", t, combo, note, d: e, src: "hist", by: "rh1", w: "" }));
RMALUS.forEach(([id, t, w, e, boss]) => put({ id, h: "riku", k: "malus", t, w: boss ? BOSS[boss].w : w, fl: boss ? BOSS[boss].hall : 0, by: boss || "", src: boss ? "boss" : "hist", s: e, d: boss ? `Donnée par ${BOSS[boss].n}.` : "Dans le jeu imposé de ce monde." }));
put({ id: "f-roi", h: "riku", k: "ami", t: "Le Roi Mickey", w: "", src: "hist", d: "Te soigne, recharge tes cartes et étourdit les ennemis." });
MAPS.filter(m => !["l-extra", "l-blanche", "l-apaisant", "l-protegee", "l-trompeur", "l-mogs"].includes(m[0])).forEach(([id, t, col, e]) => put({ id: "r" + id, h: "riku", k: "lieu", t, col, w: "", src: "lieu", d: id === "l-noire" ? `${e} Pour Riku, seulement à la Forteresse Oubliée.` : e }));

/* Étapes de l'histoire, aplaties : { id, t, d, k, b, g, cap, w ou fl, h } */
const STEPS = [];
for (const h of ["sora", "riku"]) {
  for (const [w, l] of Object.entries(STORY[h])) l.forEach(([id, t, d, o]) => STEPS.push({ id, t, d, ...o, h, w }));
  for (const [f, l] of Object.entries(HALL[h])) l.forEach(([id, t, d, o]) => STEPS.push({ id, t, d, ...o, h, fl: Number(f), hall: 1 }));
}
const stepsAt = (f, h = H()) => [...STEPS.filter(s => s.h === h && s.w === worldAt(f, h)), ...STEPS.filter(s => s.h === h && s.hall && s.fl === f)];
const BOSSES = Object.entries(BOSS).map(([id, b]) => ({ id, h: "sora", ...b, fl: b.hall }));
const BY_ID = new Map([...FINDS, ...STEPS, ...BOSSES].map(i => [i.id, i]));
const floorIt = i => i.fl || (i.w ? floorOf(i.w, i.h) : i.ws ? Math.min(...i.ws.map(w => floorOf(w, "sora"))) : 1);
const TRO = TROPHIES.map(([id, t, d, tip, auto, miss]) => ({ id, t, d, tip, auto, miss }));
const FLAGS = ["x-finsora", "x-finriku"];
const BASE = new Set(FINDS.filter(i => i.base).map(i => i.id));            // cartes de départ : toujours acquises
/* Tous les id cochables, pour les tests */
const KNOWN = new Set([...BY_ID.keys(), ...TRO.map(t => t.id), ...FLAGS]);
const mine = () => FINDS.filter(i => i.h === H());

/* ---------- Liens : cocher une étape coche son boss et ce qu'elle donne ------------ */
const LINK = {};
const link = (a, b) => (LINK[a] ||= []).push(b);
STEPS.forEach(s => { if (s.b) { link(s.id, s.b); link(s.b, s.id); } (s.g || []).forEach(g => link(s.id, g)); });
FINDS.forEach(i => { if (i.by) link(i.by, i.id); });
const FROM = {}; STEPS.forEach(s => (s.g || []).forEach(g => FROM[g] = s.id));   // élément donné par une étape

const done = id => BASE.has(id) || !!S.done[id];
function setDone(id, v, seen = new Set()) {
  if (seen.has(id)) return; seen.add(id);
  if (v) S.done[id] = 1; else delete S.done[id];
  (LINK[id] || []).forEach(x => setDone(x, v, seen));
}
/* Remet un état chargé au format attendu, avec un ordre des mondes toujours valide.
   Un id inconnu est gardé tel quel : si une version fautive
   en perd un, ses coches reviennent dès qu'elle est corrigée */
function load(o) {
  const n = { ...fresh(), ...o, v: 1, done: {}, stage: { ...DEFAULTS.stage, ...o.stage }, order: structuredClone(ORDER) };
  Object.keys(o.done || {}).forEach(i => n.done[i] = 1);
  for (const h of ["sora", "riku"]) {
    const w = o.order?.[h];
    if (w && FREE[h].every(g => g.map(f => w[f]).sort().join() === g.map(f => ORDER[h][f]).sort().join())) FREE[h].flat().forEach(f => n.order[h][f] = w[f]);
    if (!(n.stage[h] >= 1 && n.stage[h] <= LAST[h] + 1)) n.stage[h] = 1;
  }
  if (!["sora", "riku"].includes(n.hero)) n.hero = "sora";
  S = n;
}
/* ---------- Ce qui est accessible, et ce qui manque --------------------------------- */
const count = l => l.filter(i => done(i.id)).length;
const NEEDTXT = { days: "Il faut avoir vu les scènes de 358/2 Days et consulté ses rapports et ses personnages.", riku: "Il faut avoir fini l'histoire de Riku et sauvegardé.", marlu: "Il faut avoir battu Marluxia une fois, au palier 13.", tout: "Il faut avoir toutes les autres cartes du Carnet." };
const CARNET = FINDS.filter(i => i.h === "sora" && i.need !== "tout" && ["atk", "mag", "inv", "obj", "ami", "malus", "lieu", "gad"].includes(i.k));
const needOk = i => !i.need || (i.need === "days" ? S.days : i.need === "riku" ? done("x-finriku") : i.need === "marlu" ? done("ma4") : CARNET.every(c => done(c.id)));
/* Local apaisant : dès le palier 2. Clé réconfort : dès le palier 7. */
const minStage = i => i.src === "conf" ? Math.max(7, floorIt(i)) : i.src === "paix" ? Math.max(2, floorIt(i)) : floorIt(i);
const reachable = i => minStage(i) <= S.stage[i.h] && needOk(i);
/* À chercher soi-même : ni donné par l'histoire, ni automatique, ni appris en montant de niveau */
const HUNT = ["paix", "conf", "decor", "malus", "score"];
const hunt = i => HUNT.includes(i.src) && !i.base;
const inWorld = (i, w) => i.w === w || i.ws?.includes(w);
const gain = i => !done(i.id) && GAIN[i.id] ? GAIN[i.id][0] : 0;
/* Tournée : coffres d'abord (les plus utiles en tête), puis le décor, les scores et les cartes Malus */
const RANK = { paix: 0, conf: 1, decor: 2, score: 3, malus: 4 };
const todo = w => FINDS.filter(i => i.h === H() && hunt(i) && inWorld(i, w) && reachable(i) && !done(i.id)).sort((a, b) => RANK[a.src] - RANK[b.src] || gain(b) - gain(a));
const backlog = () => { const l = []; for (let f = 1; f < stage(); f++) l.push(...stepsAt(f)); return l.filter(s => !done(s.id)); };
const TRACK = h => [...FINDS.filter(i => i.h === h && !i.base), ...STEPS.filter(s => s.h === h)];
/* Complétion d'un palier : son histoire, plus ce qui se trouve dans son monde */
const FLOORSET = (f, h = H()) => [...stepsAt(f, h), ...FINDS.filter(i => i.h === h && hunt(i) && i.src !== "malus" && i.w === worldAt(f, h)), ...FINDS.filter(i => i.h === h && i.src === "gad" && i.w === worldAt(f, h))];

/* Trophées qui se calculent seuls */
function trophy(t) {
  if (done(t.id)) return { ok: true };
  const set = { "@carnet": CARNET, "@tours": FINDS.filter(i => i.h === "sora" && i.k === "tour"), "@rcartes": FINDS.filter(i => i.h === "riku" && ["malus", "lieu"].includes(i.k)), "@coffres": FINDS.filter(i => i.src === "conf") }[t.auto];
  if (!set) return { ok: !!t.auto && done(t.auto) };
  const g = count(set), m = t.auto === "@coffres" ? 10 : set.length;
  return { ok: g >= m, g: Math.min(g, m), m };
}

/* ---------- Captures --------------------------------------------------------------------- */
const src = k => { const [n, s, side] = CAP[k]; return `https://www.gamerguides.com/assets/media/17/70/${n}-${SERIE[s]}.jpg${side && "#" + side}`; };
const legend = k => CAP[k][3];
/* Captures génériques : à quoi ressemble ce qu'on cherche */
const CAPSRC = { paix: ["coffre"], conf: ["porteFo"] };
const capOf = i => i.cap || CAPSRC[i.src] || (i.by && BOSS[i.by]?.cap) || (FROM[i.id] && BY_ID.get(FROM[i.id]).cap) || [];
const img = (k, lazy = true) => `<img src="${src(k)}" alt="${legend(k)}" ${lazy ? 'loading="lazy"' : ""} decoding="async" referrerpolicy="no-referrer">`;
const shots = (l, title) => l?.length ? `<div class="shots">${l.map((k, n) => `<figure><button class="thumb" data-view="${l.join()}" data-n="${n}" data-title="${title}" aria-label="Agrandir : ${legend(k)}">${img(k)}</button><figcaption>${legend(k)}</figcaption></figure>`).join("")}</div>` : "";

/* ---------- Petits composants --------------------------------------------------------------- */
const tint = w => WORLDS[w]?.c || "#f2c14e";
const glyph = w => { const o = WORLDS[w] || { c: "#f2c14e", p: "M5 21V8l3.500 3L12 4l3.500 7L19 8v13z" }; return `<svg class="gl" viewBox="0 0 24 24" style="color:${o.c}" aria-hidden="true"><path d="${o.p}"/></svg>`; };
/* Cartes dessinées : couronne en haut, couleur du jeu, valeur au centre */
const COLN = { R: ["rouge", "rouges"], V: ["verte", "vertes"], B: ["bleue", "bleues"], "": ["", ""] };
const parse = s => s.split(" ").filter(Boolean).map(x => { const m = x.match(/^([RVB]?)(>=|<=|=|T)?(\d+)?$/); return { c: m[1], op: m[2] || "", n: m[3] || "" }; });
const SYM = { ">=": "≥", "<=": "≤", "=": "=", T: "Σ" };
const spell = ({ c, op, n }) => op === "T" ? `des cartes ${COLN[c][1] ? COLN[c][1] + " " : ""}pour un total de ${n}`
  : `une carte${c ? " " + COLN[c][0] : ""}${op === ">=" ? ` de ${n} ou plus` : op === "<=" ? ` de ${n} ou moins` : op === "=" ? ` de valeur ${n} exactement` : c ? ", valeur au choix" : ""}`;
const mini = p => `<span class="kc c${p.c || "X"}"><b>${p.op ? SYM[p.op] + (p.op === "T" ? " " : "") + p.n : "★"}</b></span>`;
/* Bloc « porte » : la Clé, les cartes à fournir en dessin puis en toutes lettres, et l'emplacement */
function door(f, k, h = H()) {
  const F = FLOORS[h][f]; if (!F || F[k] === undefined) return "";
  const l = parse(F[k]), txt = l.map(spell).join(", plus ");
  return `<div class="door"><div class="keys"><span class="kc cG"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 11l8 8M16 16l2.500-2.500"/></svg></span>${l.map(p => `<i>+</i>${mini(p)}`).join("")}</div>
    <p><b>${KEYNAME[k]}</b>${txt ? `, plus ${txt}` : " seule"}.${F.p?.[k] ? ` <span class="pos">${F.p[k]}</span>` : ""}${F.n?.[k] ? `<br><span class="dim">${F.n[k]}</span>` : ""}</p></div>`;
}
const CARDCOL = { Attaque: "R", Donald: "V", Dingo: "V", Mickey: "V", Jack: "V", Aladdin: "V", Ariel: "V", "Peter Pan": "V", "La Bête": "V", Pluto: "V", Objet: "V", Mégaéther: "V", Mégalixir: "V", Duel: "X" };
const combo = (s, note) => `<span class="combo">${s.split("+").map(c => `<span class="kc name c${CARDCOL[c] || "B"}"><b>${c}</b></span>`).join("<i>+</i>")}</span>${note ? `<span class="d note2">${note}</span>` : ""}`;

const sol = (w, h = H()) => KHD + "solution-" + SOL[h][w] + ".html";
const cost = i => i.fl ? floorName(i.fl, i.h) : i.w ? `${WORLDS[i.w].n}, ${floorName(floorIt(i), i.h).toLowerCase()}` : "";

/* Où et comment : une phrase entière, avec la vraie condition de la porte */
function howTo(i) {
  if (i.src === "paix") return `Crée une salle avec un <b>Local apaisant</b>${S.stage.sora >= 7 ? ", une <b>Zone protégée</b> ou un <b>Local trompeur</b>" : ""} dans ce monde, puis ouvre le coffre.${i.w === "at" ? " Atlantica a deux coffres : il faut donc deux cartes, une par Tour." : ""}${i.id === "t-rageuse" ? " C'est le premier coffre du palier 13." : ""}`;
  if (i.src === "conf") return `Porte de la Pièce des récompenses, ${floorName(floorIt(i)).toLowerCase()}. Elle brille en bleu sur la carte du monde quand tu portes une Clé réconfort.`;
  if (i.src === "malus") return `Mondes : ${i.ws.map(w => WORLDS[w].n).join(", ")}.`;
  if (i.src === "niv") return `Appris au <b>niveau ${i.lvl}</b> : choisis le Tour, et non les HP ou les PC.`;
  if (i.src === "auto") return "Tu l'as dès que tu possèdes la carte.";
  if (FROM[i.id]) { const s = BY_ID.get(FROM[i.id]); return `Étape « ${s.t} »${s.w ? `, ${WORLDS[s.w].n}` : `, ${floorName(s.fl, s.h).toLowerCase()}`}.`; }
  return "";
}
const kindOf = i => `<span class="kind">${KINDS[i.k][0]}${i.col ? `, ${{ R: "rouge", V: "verte", B: "bleue", J: "spéciale" }[i.col]}` : ""}${cost(i) ? " · " + cost(i) : ""}</span>`
  + (i.need && !needOk(i) ? `<span class="late">${NEEDTXT[i.need]}</span>` : !reachable(i) && hunt(i) ? `<span class="late">Plus tard : ${floorName(minStage(i), i.h).toLowerCase()}.</span>` : "");
/* Texte complet d'un élément, partagé par les listes et les tournées */
const body = i => `${i.combo ? combo(i.combo, i.note) : ""}${i.s ? `<span class="d stat1">${i.s}.</span>` : ""}<span class="d">${i.d}</span>${howTo(i) ? `<span class="d">${howTo(i)}</span>` : ""}`;
const row = i => `<article class="row"><button class="tick" role="checkbox" aria-checked="${done(i.id)}" data-tick="${i.id}"><span class="box">✓</span><span>${kindOf(i)}<b>${i.t}</b>${body(i)}</span></button>${i.src === "conf" ? door(floorIt(i), "r") : ""}${i.how ? `<ul class="how">${i.how.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${isCoffre(i.src) || i.k === "game" ? shots(capOf(i), i.t) : ""}</article>`;
/* Étape de l'histoire : texte, porte, puis captures */
const step = (s, f) => `<article class="row step">${tick(s.id, s.t, s.d)}${s.k ? door(f, s.k, s.h) : ""}${s.b && BOSS[s.b].gad && s.h === "sora" ? gadBox(s.b) : ""}${s.b ? `<button class="link inl" data-boss="${s.b}">Voir comment le battre</button>` : ""}${shots(s.b ? [] : s.cap, s.t)}</article>`;
const gadBox = b => `<div class="warn"><b>À ne pas rater : la carte Gadget</b><p>${BOSS[b].gad[0]} Ramasse-la avant de finir le combat : elle compte pour le Carnet de Jiminy et ce combat ne se refait pas.</p>${tick("gad-" + b, "Carte Gadget ramassée")}</div>`;

/* ---------- Le Manoir : un étage par palier, éclairé selon ce qui est coché -------------------- */
function castle() {
  const h = H(), N = LAST[h], up = h === "sora", R = 28, top = up ? 74 : 26, C = 160;
  let g = "", defs = "";
  for (let f = 1; f <= N; f++) {
    const w = worldAt(f), all = FLOORSET(f), ok = count(all), p = ok / all.length, c = tint(w);
    const y = up ? top + (N - f) * R : top + (f - 1) * R, lvl = f - 1;
    /* La tour s'affine en montant (Sora) ou en s'enfonçant (Riku) ; un étage sur trois déborde */
    const half = 142 - lvl * 1.5 + (f % 3 === 1 ? 7 : 0), L = C - half, W = half * 2, here = f === stage();
    defs += `<linearGradient id="g${f}"><stop offset="${p}" stop-color="${c}" stop-opacity=".62"/><stop offset="${p}" stop-color="${c}" stop-opacity=".13"/></linearGradient>`;
    g += `<g class="floor${here ? " here" : ""}${f > stage() ? " far" : ""}" role="button" tabindex="0" data-floor="${f}" aria-label="${floorName(f)}, ${WORLDS[w].n} : ${ok} sur ${all.length}">
      <rect class="stone" x="${L}" y="${y}" width="${W}" height="${R - 3}" rx="2"/><rect x="${L}" y="${y}" width="${W}" height="${R - 3}" rx="2" fill="url(#g${f})"/>
      <path class="edge" d="M${L - 4} ${y + R - 2}h${W + 8}"/>
      <text class="num" x="${L + 17}" y="${y + 17.500}">${up ? f : "−" + (13 - f)}</text>
      <g transform="translate(${L + 32},${y + 4}) scale(.72)"><path class="sym" d="${WORLDS[w].p}" style="stroke:${c}"/></g>
      <text class="lab" x="${L + 55}" y="${y + 17.500}">${WORLDS[w].n}</text><text class="cnt" x="${L + W - 10}" y="${y + 17.500}">${ok}/${all.length}</text>
      ${here ? `<rect class="gilt" x="${L}" y="${y}" width="${W}" height="${R - 3}" rx="2"/>` : ""}</g>`;
  }
  const end = top + N * R, t = TRACK(h), pc = Math.floor(count(t) / t.length * 100);
  /* Flèches du Manoir, ou racines du sous-sol : dessin original */
  const spire = up ? `<path class="roof" d="M58 ${top}V52l9-20 9 20v${top - 52}M244 ${top}V52l9-20 9 20v${top - 52}M96 ${top}V44l12-26 12 26v${top - 44}M200 ${top}V44l12-26 12 26v${top - 44}M132 ${top}V38l28-34 28 34v${top - 38}"/><text class="pc" x="160" y="62">${pc} %</text>`
    : `<path class="roof" d="M6 22h308M20 22l8-8M300 22l-8-8"/><path class="roof" d="M80 ${end}l10 26 10-26M118 ${end}l14 40 12-40M176 ${end}l12 40 14-40M220 ${end}l10 26 10-26M146 ${end}l14 52 14-52"/><text class="pc" x="160" y="16">${pc} %</text>`;
  return `<section class="castle"><svg viewBox="0 0 320 ${up ? end + 6 : end + 56}" role="group" aria-label="Le Manoir, palier par palier"><defs>${defs}</defs>${spire}${g}</svg><p>Touche un palier pour ouvrir sa fiche.</p></section>`;
}

/* ---------- Fiche d'un palier : portes, histoire, puis ce qu'il y a à prendre -------------------- */
function floorCard(f, open) {
  const w = worldAt(f), h = H(), st = stepsAt(f), F = FLOORS[h][f];
  const loot = FINDS.filter(i => i.h === h && i.w === w && (isCoffre(i.src) || i.src === "decor") && !i.base);
  const heart = h === "sora" ? MALUS.filter(m => m[5].split(" ").includes(w)).map(m => m[1]) : [];
  return `<details class="card" id="fl-${f}" ${open ? "open" : ""}><summary>${glyph(w)}<span class="g"><b>${WORLDS[w].n}</b><small>${floorName(f)}</small></span><small data-count="${f}">${count(st)}/${st.length}</small></summary>
    ${w === "fr" ? `<p class="in dim">Pas de porte à Clé dans ce monde : les conditions du ${floorName(f).toLowerCase()} ne te concernent pas.</p>` : `<details class="sub"><summary>Toutes les portes à couronne</summary>${Object.keys(KEYNAME).map(k => door(f, k)).join("")}</details>`}
    <div class="list">${st.map(s => step(s, f)).join("")}</div>
    ${heart.length ? `<p class="in heart"><b>Ennemis :</b> ${heart.join(", ")}.</p>` : ""}
    ${loot.length ? `<details class="sub"><summary>À prendre ici : ${loot.length}</summary><div class="list">${loot.map(row).join("")}</div></details>` : ""}
    <div class="in">${ext(sol(w), "Lire aussi la soluce KHDestiny ↗")}</div></details>`;
}

/* ---------- Onglets ----------------------------------------------------------------------------- */
const VIEWS = {
  home() {
    const f = stage(), h = H(), over = f > LAST[h];
    const st = over ? [] : stepsAt(f), next = st.find(s => !done(s.id)), n = backlog().length;
    let out = `<div class="hero" role="group" aria-label="Avec qui joues-tu ?"><button data-hero="sora" aria-pressed="${h === "sora"}">Sora</button><button data-hero="riku" aria-pressed="${h === "riku"}">Riku</button></div>` + castle();
    out += `<label class="where"><span>Où en es-tu ?</span><select data-stage>${Array.from({ length: LAST[h] + 1 }, (_, i) => `<option value="${i + 1}" ${i + 1 === f ? "selected" : ""}>${stageName(i + 1)}</option>`).join("")}</select></label>`;
    if (next) out += `<section class="next"><small>${glyph(worldAt(f))}Prochaine étape, ${floorName(f).toLowerCase()}, ${next.hall ? "Hall de sortie" : WORLDS[worldAt(f)].n}</small><h2>${next.t}</h2><p>${next.d}</p>
        ${next.k ? door(f, next.k) : ""}${next.b && BOSS[next.b].gad && h === "sora" ? gadBox(next.b) : ""}${shots(next.cap, next.t)}
        <div class="two"><button class="btn main" data-step="${next.id}">Fait ✓</button>${next.b ? `<button class="btn" data-boss="${next.b}">Battre ce boss</button>` : `<button class="btn" data-floor="${f}">Tout le palier</button>`}</div></section>`;
    else out += `<section class="next"><small>${stageName(f)}</small><h2>${over ? "Place à la complétion" : "Ce palier est fini"}</h2><p>${over ? (h === "sora" && !done("x-finriku") ? "Joue maintenant l'histoire de Riku : elle débloque Ultima, Ansem, Zexion et Lexaeus pour Sora." : "Il reste les coffres, les cartes Malus et les trophées, juste en dessous.") : "Fais d'abord les détours utiles, ou passe à la suite."}</p>
        ${over ? (h === "sora" && !done("x-finriku") ? `<button class="btn main" data-hero="riku">Passer à Riku</button>` : "") : `<button class="btn main" data-stage-next>Continuer : ${stageName(f + 1)}</button>`}</section>`;
    out += `<button class="btn wide" data-open="order">Changer l'ordre des mondes</button>`;
    if (n) out += `<p class="note">Tu as déjà joué les paliers d'avant ? <button class="link" data-catch>Cocher leur histoire et leurs boss</button></p>`;

    const allW = [...new Set(Object.values(S.order[h]))];
    if (h === "sora") {
      const trips = allW.map(w => [w, todo(w).filter(gain)]).filter(x => x[1].length).sort((a, b) => (worldAt(f) === b[0]) - (worldAt(f) === a[0]) || Math.max(...b[1].map(gain)) - Math.max(...a[1].map(gain)));
      out += `<div class="sec"><h2>Détours utiles</h2></div>` + (trips.length ? trips.map(([w, l]) => `<section class="card trip"><div class="triph">${glyph(w)}<h3>${WORLDS[w].n}${worldAt(f) === w ? ' <span class="new">Tu y es</span>' : ""}</h3><button class="btn small" data-tour="${w}" data-only="1">J'y vais</button></div>
          <ul>${l.map(i => `<li><b>${i.t}</b> <span class="dim">(${i.src === "paix" ? "Local apaisant" : "Clé réconfort"})</span><br>${GAIN[i.id][1]}</li>`).join("")}</ul></section>`).join("") : `<p class="note">Rien d'urgent : avance dans l'histoire. Un détour s'affichera ici dès qu'il en vaut la peine.</p>`);
      out += `<label class="switch"><input type="checkbox" data-days ${S.days ? "checked" : ""}><span><b>J'ai vu les scènes de 358/2 Days</b><small>Avec les rapports et les fiches de personnages. Cela ouvre 12 seconds coffres. Si tu le fais plus tard, rien n'est perdu : il faudra juste une deuxième Clé réconfort par monde.</small></span></label>`;
      const left = allW.map(w => [w, todo(w)]).filter(x => x[1].length);
      if (left.length) out += `<details class="card" ${over ? "open" : ""}><summary><span class="g"><b>Complétion, monde par monde</b><small>Ce que tu peux prendre dès maintenant</small></span></summary><div class="list">${left.map(([w, l]) => {
        const by = {}; l.forEach(i => by[i.k] = (by[i.k] || 0) + 1);
        return `<button class="world" data-tour="${w}">${glyph(w)}<span><b>${WORLDS[w].n}</b><small>${Object.entries(by).map(([k, c]) => `${c} ${KINDS[k][c > 1 ? 1 : 0]}`).join(", ")}</small></span><strong>${l.length}</strong></button>`; }).join("")}</div></details>`;
    }
    const all = mine(), c = (label, l, kind) => { const ok = count(l); return l.length ? `<button class="stat${ok === l.length ? " full" : ""}" data-goto="${kind}"><b>${ok}<small>/${l.length}</small></b><span>${label}</span></button>` : ""; };
    out += `<div class="sec"><h2>Collection</h2></div><div class="stats">${Object.keys(KINDS).map(k => c(KINDS[k][1], all.filter(i => i.k === k), k)).join("")}</div>`;
    const tro = TRO.map(t => ({ ...t, r: trophy(t) })).sort((a, b) => a.r.ok - b.r.ok || !!b.miss - !!a.miss);
    if (trophees()) out += `<details class="card"><summary><span class="g"><b>Trophées</b><small>${tro.filter(t => t.r.ok).length}/${tro.length}, une partie se coche toute seule</small></span></summary><div class="list">${tro.map(t => {
      const d = `${t.d}${t.tip ? `<br>${t.tip}` : ""}${t.r.m ? `<br>${t.r.g}/${t.r.m}` : ""}`, x = t.miss ? '<span class="late">Peut se rater</span>' : "";
      return t.auto ? `<div class="tick auto" data-ok="${t.r.ok}"><span class="box">✓</span><span>${x}<b>${t.t}</b><span class="d">${d}</span></span></div>` : tick(t.id, t.t, d, x); }).join("")}</div></details>`;
    return out;
  },

  story() {
    const f = stage(), n = LAST[H()], past = [], next = [];
    for (let i = 1; i <= n; i++) if (i < f) past.push(i); else if (i > f) next.push(i);
    return (past.length ? `<details class="fold" ${f > n ? "open" : ""}><summary>${H() === "sora" ? "Paliers" : "Sous-sols"} précédents (${past.length})</summary>${past.map(i => floorCard(i)).join("")}</details>` : "")
      + (f <= n ? floorCard(f, true) : "") + (next.length ? `<details class="fold"><summary>La suite (spoilers)</summary>${next.map(i => floorCard(i)).join("")}</details>` : "");
  },

  find() {
    const on = [S.world !== "all" && WORLDS[S.world].n, S.kind !== "all" && KINDS[S.kind][1], !S.now && "Tout le jeu"].filter(Boolean);
    return `<div class="tools"><input id="q" type="search" placeholder="Rechercher" aria-label="Rechercher une carte, un Tour, un boss" enterkeyhint="search" autocomplete="off">
      <button class="btn" data-open="filters">Filtres${on.length ? ` (${on.length})` : ""}</button></div>
      ${on.length ? `<p class="active">${on.join(" · ")} <button class="link" data-reset>Réinitialiser</button></p>` : ""}<div id="res">${results("")}</div>`;
  },

  boss() {
    const l = BOSSES.filter(b => b.h === H()).map(b => ({ ...b, f: b.fl || floorOf(b.w) })), seen = l.filter(b => S.future || b.f <= stage()).sort((a, b) => a.f - b.f || !!a.fl - !!b.fl);
    const left = seen.filter(b => !done(b.id)), beat = seen.filter(b => done(b.id));
    return left.map(bossCard).join("") + (left.length ? "" : `<p class="note">Tous battus jusqu'à ce palier.</p>`)
      + (beat.length ? `<details class="fold"><summary>Déjà vaincus (${beat.length})</summary>${beat.map(bossCard).join("")}</details>` : "")
      + (seen.length < l.length || S.future ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
  },

  gear() {
    const h = H(), kinds = h === "sora" ? [["tour", "Tours"], ["atk", "Keyblades"], ["malus", "Cartes Malus"], ["tips", "Conseils"]] : [["tour", "Tours"], ["malus", "Cartes Malus"], ["tips", "Conseils"]];
    if (!kinds.some(k => k[0] === S.gearKind)) S.gearKind = "tour";
    const tabs = chips("gearKind", kinds), all = mine().filter(i => i.k === S.gearKind);
    if (S.gearKind === "tips") return tabs + TIPS[h].map(([t, l, c]) => `<section class="card tip"><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>${shots(c, t)}</section>`).join("");
    const part = (t, l, sub = "") => l.length ? `<div class="sec"><h2>${t}</h2><small>${count(l)}/${l.length}</small></div>${sub ? `<p class="dim sub2">${sub}</p>` : ""}<div class="card list">${l.map(row).join("")}</div>` : "";
    if (S.gearKind === "tour") return tabs + (h === "riku" ? part("Tours de Riku", all, "Tu les as tous après la leçon d'Ansem, au Hall du sous-sol 12.")
      : part("En montant de niveau", all.filter(i => i.src === "niv"), "À choisir à la place des HP ou des PC.") + part("Local apaisant", all.filter(i => i.src === "paix")) + part("Pièce des récompenses", all.filter(i => i.src === "conf")) + part("Histoire et mini-jeux", all.filter(i => i.src === "hist")) + part("Automatiques, avec deux ou trois fois la même carte", all.filter(i => i.src === "auto")));
    if (S.gearKind === "atk") return tabs + `<p class="note">Les notes vont de D à A, et ★ est la meilleure. « Reprise » : le temps qu'il te faut pour repartir quand ta carte est brisée.</p>` + part("Dans le décor", all.filter(i => i.src === "decor")) + part("Histoire", all.filter(i => i.src === "hist")) + part("Coffres", all.filter(i => isCoffre(i.src)));
    return tabs + part("Données par un boss", all.filter(i => i.src === "boss")) + part("Coffres", all.filter(i => isCoffre(i.src))) + part(h === "sora" ? "Sans-cœur" : "Dans le jeu de chaque monde", all.filter(i => i.src === "malus" || i.src === "hist"), h === "sora" ? "Seul le dernier ennemi battu peut laisser sa carte." : "");
  }
};
const bossCard = b => `<details class="card" id="card-${b.id}"><summary>${glyph(b.w)}<span class="g"><b>${b.n}</b><small>${floorName(b.f)}, ${b.hall ? "Hall de sortie" : WORLDS[b.w].n}${b.pv?.[b.f] ? `, ${b.pv[b.f]} HP` : ""}</small></span></summary>
  <div class="in">${shots(b.cap, b.n)}<ul>${b.s.map(x => `<li>${x}</li>`).join("")}</ul>
  ${b.gad ? (b.h === "sora" ? gadBox(b.id) + `<p><b>Effet :</b> ${b.gad[1]}</p>` : `<p><b>Carte Gadget :</b> ${b.gad.join(" ")}</p>`) : ""}<p><b>Récompense :</b> ${b.r}.</p></div>${tick(b.id, "Vaincu")}</details>`;

/* ---------- Recherche et filtres ------------------------------------------------------------------- */
const INDEX = [...FINDS.map(i => ({ ...i, z: "find" })), ...BOSSES.map(b => ({ ...b, z: "boss", t: b.n, d: b.r + " " + b.s.join(" ") })), ...STEPS.map(s => ({ ...s, z: "step" }))]
  .map(i => [norm([i.t, i.d, i.s && !Array.isArray(i.s) ? i.s : "", i.combo || "", i.note || "", i.w ? WORLDS[i.w].n : "", (i.ws || []).map(w => WORLDS[w].n).join(" "), i.k && KINDS[i.k] ? KINDS[i.k][0] : ""].join(" ").replace(/<[^>]+>/g, "")), i]);
function results(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  document.body.classList.toggle("searching", words.length > 0);           // une recherche montre aussi les cochés
  if (words.length) {
    const hit = INDEX.filter(([t, i]) => i.h === H() && words.every(w => t.includes(w))).map(x => x[1]);
    const title = i => words.every(w => norm(i.t).includes(w)) ? 0 : 1; hit.sort((a, b) => title(a) - title(b));
    return hit.length ? `<p class="dim">${hit.length} résultat${hit.length > 1 ? "s" : ""} avec ${H() === "sora" ? "Sora" : "Riku"}</p><div class="card list">${hit.map(i => i.z === "find" ? row(i)
      : `<button class="world" ${i.z === "boss" ? `data-boss="${i.id}"` : `data-floor="${i.fl || floorOf(i.w)}"`}>${glyph(i.w)}<span><small>${i.z === "boss" ? "Boss" : "Histoire"}</small><b>${i.t}</b></span><strong>›</strong></button>`).join("")}</div>` : `<p class="note">Rien trouvé. Essaie un mot plus court.</p>`;
  }
  const l = mine().filter(i => !i.base && (S.kind === "all" ? hunt(i) : i.k === S.kind) && (S.world === "all" || inWorld(i, S.world)) && (!S.now || reachable(i)) && (!S.hide || !done(i.id)));
  if (!l.length) return `<p class="note">Rien à afficher ici.${H() === "riku" && S.kind === "all" ? " Riku n'a aucun coffre : ses cartes viennent avec l'histoire. Choisis un type dans les filtres pour les voir." : S.hide || S.now ? " Tout est trouvé, ou se débloque plus tard." : ""}</p>`;
  const ws = Object.values(S.order[H()]), used = new Set();
  /* Une carte Malus présente dans plusieurs mondes n'est listée qu'une fois : dans le premier */
  const group = (name, w, g) => g.length ? `<div class="sec">${glyph(w)}<h2>${name}</h2>${w && todo(w).length ? `<button class="btn small" data-tour="${w}">Tournée</button>` : ""}</div><div class="card list">${g.map(row).join("")}</div>` : "";
  return ws.map(w => { const g = l.filter(i => !used.has(i.id) && inWorld(i, w)); g.forEach(i => used.add(i.id)); return group(WORLDS[w].n, w, g); }).join("") + group("Partout", "", l.filter(i => !used.has(i.id)));
}

/* Ordre des mondes : choisir un monde déjà placé échange les deux paliers */
function drawOrder() {
  const h = H();
  $("obody").innerHTML = `<p class="dim">${ORDERWHY[h]}</p>` + FREE[h].map(g => `<h3>${floorName(g[0]).replace(" ", "s ")} à ${13 - (h === "riku" ? g.at(-1) : 13 - g.at(-1))}</h3>` + g.map(f =>
    `<label class="ord"><span>${floorName(f)}</span>${glyph(worldAt(f))}<select data-ord="${f}">${g.map(x => ORDER[h][x]).map(w => `<option value="${w}" ${worldAt(f) === w ? "selected" : ""}>${WORLDS[w].n}</option>`).join("")}</select></label>`).join("")).join("");
}
$("obody").addEventListener("change", e => {
  const f = Number(e.target.dataset.ord), o = S.order[H()], w = e.target.value, other = Object.keys(o).find(x => o[x] === w);
  o[other] = o[f]; o[f] = w; save(); drawOrder(); render();
});
$("oreset").onclick = () => { S.order[H()] = { ...ORDER[H()] }; save(); drawOrder(); render(); };

/* ---------- Réponses au moteur (rôle de chacune : voir moteur.js) ------------------- */
/* Un palier vient d'être terminé : sa carte se retourne, sans bloquer l'écran */
const floorsDone = () => Array.from({ length: LAST[H()] }, (_, i) => i + 1).filter(f => stepsAt(f).every(s => done(s.id)));
function flip(before) {
  const f = floorsDone().find(x => !before.includes(x)); if (!f) return;
  const w = worldAt(f), d = document.createElement("div"); d.className = "seal"; d.setAttribute("role", "status"); d.style.setProperty("--w", tint(w));
  d.innerHTML = `<div class="flip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WORLDS[w].p}"/></svg></div><b>${floorName(f)} terminé</b><span>${WORLDS[w].n}</span>`;
  (stack.at(-1) || document.body).append(d); navigator.vibrate?.([20, 60, 40]); setTimeout(() => d.remove(), 2300);
}
/* Captures avec leur légende, à partir de leurs noms dans CAP */
const vues = (l, t) => l.map((k, n) => ({ src: src(k), alt: legend(k), txt: `<b>${t}</b>${l.length > 1 ? ` (${n + 1}/${l.length})` : ""}<br>${legend(k)}` }));
const JEU = {
  cibles: "[data-hero],[data-floor],[data-open=order]",                    // boutons propres à ce guide
  monde: () => worldAt(Math.min(stage(), LAST[H()])), ou: () => `${H() === "sora" ? "Sora" : "Riku"}, ${stageName(stage()).replace(/^./, x => x.toLowerCase())}`,
  total() { const t = TRACK(H()); return [count(t), t.length]; },
  compte(f) { const s = stepsAt(Number(f)); return `${count(s)}/${s.length}`; },
  etat: floorsDone, fete: flip,
  clic(d) {
    if (d.hero) { S.hero = d.hero; Object.assign(S, { kind: "all", world: "all", future: false }); save(); render(true); }
    else if (d.floor) { S.tab = "story"; save(); render(true); deplie("fl-" + d.floor); }
    else if (d.open === "order") { drawOrder(); show($("order")); }
    else return false;
    return true;
  },
  aller(k) { Object.assign(S, { tab: "find", kind: k, world: "all", now: false }); },
  boss(id) { const b = BY_ID.get(id); S.tab = "boss"; if ((b.fl || floorOf(b.w)) > stage()) S.future = true; },
  suite() { S.stage[H()]++; save(); render(true); },
  change(el) {
    if (el.matches("[data-stage]")) { S.stage[H()] = Number(el.value); save(); render(); }
    if (el.matches("[data-days]")) { S.days = el.checked; save(); refresh(); }
  },
  types() { const has = new Set(mine().map(i => i.k)); return [["all", "À chercher"], ...Object.entries(KINDS).filter(([k]) => has.has(k)).map(([k, v]) => [k, v[1]])]; },
  mondes: () => [...new Set(Object.values(S.order[H()]))], nom: w => WORLDS[w].n,
  vues: d => vues(d.view.split(","), d.title), vuesDe: i => vues(capOf(i), i.t),
  /* `only` : seulement les détours utiles, le reste est proposé à la fin */
  liste: (w, only) => only ? todo(w).filter(gain) : todo(w),
  neuf: () => true,
  fiche(i) {
    const c = capOf(i);
    return (c.length ? `<div class="slides">${c.map((k, x) => `<figure><div class="slide" data-n="${x}">${img(k, false)}</div><figcaption>${legend(k)}</figcaption></figure>`).join("")}</div>` : "")
      + `<div class="txt">${kindOf(i)}<h2>${i.t}</h2>${gain(i) ? `<p class="why">${GAIN[i.id][1]}</p>` : ""}${body(i)}${i.src === "conf" ? door(floorIt(i), "r") : ""}${i.how ? `<ul class="steps">${i.how.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}</div>`;
  },
  verbe: i => i.k === "game" ? "Réussi ✓" : "Trouvé ✓",
  fin: (w, left, only) => [only ? "L'essentiel est fait" : left ? "Tour terminé" : "Tout est pris ici", left ? `Il reste ${left} chose${left > 1 ? "s" : ""} à trouver ici.` : "À ce stade de l'histoire."],
  captures: () => Object.keys(CAP).map(src),
  exporter: () => ({ khcom: 1, done: Object.keys(S.done), stage: S.stage, order: S.order, days: S.days, hero: S.hero }),
  importer(o) {
    if (o.khcom !== 1 || !Array.isArray(o.done)) throw 0;                   // refuse tout autre format
    load({ stage: o.stage, order: o.order, days: !!o.days, hero: o.hero, done: Object.fromEntries(o.done.map(i => [i, 1])) }); save(); render();
  },
  effacer() { S = { ...fresh(), order: S.order }; }
};

demarrer();
