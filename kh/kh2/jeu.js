/* ============================================================================
   kh2/jeu.js — règles propres à Kingdom Hearts II Final Mix
   Deux particularités :
   - chaque monde se visite plusieurs fois : STAGES suit les visites, pas les mondes ;
   - beaucoup de choses demandent une mobilité (Super saut, Double saut…) gagnée
     en montant les fusions : voir mob() et lack().
   Le reste (coches, tournées, gestes, sauvegarde) est dans moteur.js, partagé.
   ========================================================================== */
"use strict";
/* ---------- État sauvegardé --------------------------------------------------- */
const DEFAULTS = { v: 1, done: {}, stage: 0, future: false, tab: "home", kind: "all", world: "all", now: true, hide: true, bossKind: "story", gearKind: "fus", synthKind: "tips" };
let S = structuredClone(DEFAULTS);
const LAST = STAGES.length - 1;
const stW = st => STAGES[st][0], stN = st => STAGES[st][1];

/* ---------- Éléments suivis ------------------------------------------------------ */
/* { id, k: type, t: titre, w: monde, st: étape, d: texte, mob: mobilité demandée, need: éléments requis, by: source } */
const FINDS = [];
PIECES.trim().split("\n").forEach(l => {
  const [id, zone, text, mob, pz, st, pg] = l.split("|"), m = text.match(/^(.*?)\s*\[(.*)\]$/);
  /* Les pièces de la Caverne du Souvenir sont rangées avec elle, pas avec la ville */
  FINDS.push({ id: "p-" + id, k: "puz", w: /^fo(1[3-9]|2\d)$/.test(id) ? "ca" : id.slice(0, 2), zone, t: `Puzzle ${PUZZLES[pz - 1][0]} : ${zone}`, d: m ? m[1] : text, tip: m ? m[2] : "", mob, pz: Number(pz), st: Number(st), need: pg ? [pg.startsWith("pg") ? "#" + pg.slice(2) : pg] : [] });
});
FORMES.forEach(([id, n, st, how, , mobn, , xp, lv]) => {
  FINDS.push({ id, k: "fus", w: "", st, t: `Fusion ${n}`, d: id === "f-sup" ? SUPREME : how });
  [[3, 1], [5, 3], [7, 5]].forEach(([niv, x], i) => FINDS.push({ id: id + niv, k: "fus", w: "", st: Math.max(st, [1, 13, 27][i]), f: id, t: `${n} niveau ${niv} : ${mobn} niveau ${i + 1}`, d: `${lv[x]} points. ${xp}`, need: i ? [id + (niv - 2)] : [id] }));
});
THINGS.forEach(([id, k, t, w, st, d = "", o = {}]) => FINDS.push({ id, k, t, w, st, d, ...o }));
/* tard : [étape conseillée, raison] pour ce qui est déjà ouvert mais trop dur (absent d'un ancien data.js en cache) */
if (typeof TROP_TOT !== "undefined") FINDS.forEach(i => { i.tard = TROP_TOT[i.id]; });
FINDS.push({ id: "x-fin", k: "fin", w: "", st: 27, t: "Jeu terminé", d: "" });

/* Étapes de l'histoire : { id, t, d, w, st, b, g, cap, warn }. L'id vient des options (...o) ;
   le rang ne sert qu'avec un ancien data.js resté en cache, comme pour l'atelier plus bas. */
const STEPS = STORY.flatMap((s, st) => s.l.map(([t, d, o], n) => ({ id: `s${st}-${n}`, t, d, ...o, w: stW(st), st })));
const stepsAt = st => STEPS.filter(s => s.st === st);
const BOSSES = [...Object.entries(BOSS).map(([k, b]) => ({ id: "b-" + k, ...b, t: b.n })),
  ...REPLIQUES.map(([k, n, u, r, s]) => ({ id: "q-" + k, n: `Réplique de ${n}`, t: `Réplique de ${n}`, w: "ca", st: 28, x: "rep", u: `Jardin de l'Assemblée. ${u}`, r, s: [s], cap: (BOSS[k] || BOSS[k + "2"] || BOSS[k + "1"])?.cap || [] }))];
const BY_ID = new Map([...FINDS, ...STEPS, ...BOSSES].map(i => [i.id, i]));
/* Créations de l'atelier : la recette, puis sa version améliorée */
SYNTH.forEach(([, l], a) => l.forEach((r, b) => { r[5] ||= `y${a}-${b}`; }));
const CRAFT = SYNTH.flatMap(([, l]) => l.flatMap(r => [{ id: r[5], r }, ...(r[3] ? [{ id: r[5] + "s", r, up: 1 }] : [])]));
const TRO = TROPHIES.map(([id, t, d, tip, auto]) => ({ id, t, d, tip, auto }));
const BASE = new Set(FINDS.filter(i => i.base).map(i => i.id));
/* Tous les id cochables, pour les tests */
const KNOWN = new Set([...BY_ID.keys(), ...CRAFT.map(c => c.id), ...TRO.map(t => t.id)]);

/* ---------- Liens : cocher une étape coche son boss et ce qu'elle donne ------------ */
const LINK = {}, FROM = {};
const link = (a, b) => (LINK[a] ||= []).push(b);
STEPS.forEach(s => { if (s.b) { link(s.id, "b-" + s.b); link("b-" + s.b, s.id); } (s.g || []).forEach(g => { link(s.id, g); FROM[g] = s; }); });
FINDS.forEach(i => { if (i.by) link(i.by, i.id); });
/* Un niveau de fusion prouve les niveaux d'avant (et la fusion elle-même), dans ce sens seulement */
const IMPLY = {}; FINDS.filter(i => i.f).forEach(i => { IMPLY[i.id] = i.need; }); IMPLY.v7 = ["v5"];

const done = id => BASE.has(id) || !!S.done[id];
function setDone(id, v, seen = new Set()) {
  if (seen.has(id)) return; seen.add(id);
  if (v) S.done[id] = 1; else delete S.done[id];
  (LINK[id] || []).forEach(x => setDone(x, v, seen));
  if (v) (IMPLY[id] || []).forEach(x => { if (!done(x)) setDone(x, true, seen); });
}
/* Remet un état chargé au format attendu. Un id inconnu est gardé tel quel : si une version fautive
   en perd un, ses coches reviennent dès qu'elle est corrigée */
function load(o) {
  S = { ...structuredClone(DEFAULTS), ...o, v: 1, done: {}, stage: STAGES[o.stage] ? o.stage : 0 };
  Object.keys(o.done || {}).forEach(i => S.done[i] = 1);
}

/* ---------- Ce qui est accessible, et ce qui manque --------------------------------- */
const count = l => l.filter(i => done(i.id)).length;
/* Niveau de mobilité de Sora, de 0 à 3, d'après les fusions cochées */
const mob = c => { const f = MOBI[c][1]; return done(f + 7) ? 3 : done(f + 5) ? 2 : done(f + 3) ? 1 : 0; };
const wants = i => (i.mob || "").split(" ").filter(Boolean).map(x => [x[0], Number(x[1])]);
const pages = () => count(FINDS.filter(i => i.k === "page"));
const nameOf = id => { const i = BY_ID.get(id); return i.t || i.n; };
/* Liste en clair de ce qui manque ; vide = rien ne bloque */
function lack(i) {
  const l = wants(i).filter(([c, n]) => mob(c) < n).map(([c, n]) => `${MOBI[c][0]} niveau ${n} (${nameOf(MOBI[c][1]).slice(7)} niveau ${[3, 5, 7][n - 1]})`);
  (i.need || []).forEach(n => {
    if (n[0] === "#") { const m = Number(n[1]) - pages(); if (m > 0) l.push(`${m} Page${m > 1 ? "s" : ""} déchirée${m > 1 ? "s" : ""} de plus`); }
    else if (!done(n)) l.push(nameOf(n));
  });
  if (i.pz && i.k !== "puz" && FINDS.some(p => p.k === "puz" && p.pz === i.pz && !done(p.id))) l.push(`toutes les pièces du puzzle ${PUZZLES[i.pz - 1][0]}`);
  return l.length > 4 ? [...l.slice(0, 3), `et ${l.length - 3} autres`] : l;
}
/* Étape à partir de laquelle l'élément est vraiment faisable, et non plus seulement ouvert */
const quand = i => Math.max(i.st, i.tard?.[0] || 0);
const reachable = i => quand(i) <= S.stage && !lack(i).length;
/* À chercher soi-même : ni acquis d'office, ni donné par une étape, ni par un autre élément */
const hunt = i => !i.base && !FROM[i.id] && !i.by && i.k !== "fin";
const gain = i => !done(i.id) && GAIN[i.id] && reachable(i) ? GAIN[i.id][0] : 0;
const why = i => GAIN[i.id][1].replace("{S}", FINDS.filter(p => p.k === "puz" && !done(p.id) && wants(p).some(([c, n]) => c === "S" && n === 2)).length);
const RANK = Object.keys(KINDS);
/* Tournée d'un monde : le plus utile d'abord, puis zone par zone pour marcher le moins possible */
const todo = w => FINDS.filter(i => i.w === w && hunt(i) && reachable(i) && !done(i.id)).sort((a, b) => gain(b) - gain(a) || RANK.indexOf(a.k) - RANK.indexOf(b.k) || (a.zone || "").localeCompare(b.zone || "", "fr"));
const backlog = () => STEPS.filter(s => s.st < S.stage && !done(s.id));
const TRACK = [...FINDS.filter(i => !i.base && i.k !== "fin"), ...STEPS, ...BOSSES.filter(b => b.x)];
const setOf = w => TRACK.filter(i => i.w === w);

/* Trophées qui se calculent seuls : '#8' = histoire de l'étape 8, '@…' = une collection, sinon un élément */
const SETS = { "@rep": BOSSES.filter(b => b.x === "rep"), "@rap": FINDS.filter(i => i.k === "rap"), "@puz": FINDS.filter(i => i.k === "puz"), "@syn": CRAFT };
function trophy(t) {
  if (done(t.id)) return { ok: true };
  if (!t.auto) return { ok: false };
  const l = t.auto[0] === "#" ? stepsAt(Number(t.auto.slice(1))) : SETS[t.auto] || [{ id: t.auto }], g = count(l);
  return { ok: g === l.length, g, m: l.length };
}

/* ---------- Captures ------------------------------------------------------------------ */
const src = k => { const [f, side] = CAP[k]; return `https://www.gamerguides.com/assets/media/17/68/${f}.jpg${side && "#" + side}`; };
const legend = k => CAP[k][2];
const PCAP = { "p-dr3": ["piecedr2"], "p-dr6": ["piecedr1"], "p-dr7": ["vent"], "p-ag10": ["chute"], "p-ag11": ["chute"], "p-li10": ["sautlion"], "f-sou3": ["mille1"] };
const capOf = i => i.cap || PCAP[i.id] || [];
const img = (k, lazy = true) => `<img src="${src(k)}" alt="${legend(k)}" ${lazy ? 'loading="lazy"' : ""} decoding="async" referrerpolicy="no-referrer">`;
const shots = (l, title) => l?.length ? `<div class="shots">${l.map((k, n) => `<figure><button class="thumb" data-view="${l.join()}" data-n="${n}" data-title="${title}" aria-label="Agrandir : ${legend(k)}">${img(k)}</button><figcaption>${legend(k)}</figcaption></figure>`).join("")}</div>` : "";

/* ---------- Petits composants ------------------------------------------------------------ */
const NOWHERE = { c: "#ffb454", p: "M12 3l2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z" };
const tint = w => (WORLDS[w] || NOWHERE).c;
const glyph = w => { const o = WORLDS[w] || NOWHERE; return `<svg class="gl" viewBox="0 0 24 24" style="color:${o.c}" aria-hidden="true"><path d="${o.p}"/></svg>`; };
const warn = t => t ? `<div class="warn plain"><b>À savoir avant</b><p>${t}</p></div>` : "";
/* D'où vient un élément donné par l'histoire ou par un autre */
const origin = i => FROM[i.id] ? `Donné par l'histoire : ${stN(FROM[i.id].st)}, étape « ${FROM[i.id].t} ».` : i.by && !i.d ? `Obtenu avec : ${nameOf(i.by)}.` : "";
const kindOf = i => {
  const l = lack(i), late = quand(i) > S.stage;
  return `<span class="kind">${KINDS[i.k]?.[0] || ""}${i.w ? " · " + WORLDS[i.w].n : ""}</span>`
    + (done(i.id) ? "" : late ? `<span class="late">${i.st > S.stage ? "Plus tard" : "Déjà ouvert, mais trop tôt. Reviens à l'étape"} : ${stN(quand(i))}</span>` : "") + (l.length && !done(i.id) ? `<span class="late">Il te faut : ${l.join(", ")}</span>` : "");
};
const body = i => `${i.stat ? `<span class="d stat1">${i.stat}.</span>` : ""}${i.d ? `<span class="d">${i.d}</span>` : ""}${i.tip ? `<span class="d tipin">${i.tip}</span>` : ""}${i.tard && quand(i) > S.stage && !done(i.id) ? `<span class="d tipin">${i.tard[1]}</span>` : ""}${origin(i) ? `<span class="d">${origin(i)}</span>` : ""}`;
const row = i => `<article class="row"><button class="tick" role="checkbox" aria-checked="${done(i.id)}" data-tick="${i.id}"><span class="box">✓</span><span>${kindOf(i)}<b>${i.t}</b>${body(i)}</span></button>${shots(capOf(i), i.t)}</article>`;
/* L'avertissement passe avant le texte : il doit être lu avant d'agir */
const step = s => `<article class="row step">${warn(s.warn)}${tick(s.id, s.t, s.d)}${s.b ? `<button class="link inl" data-boss="b-${s.b}">Voir comment le battre</button>` : ""}${shots(s.cap, s.t)}</article>`;

/* ---------- Accueil : l'atlas au crépuscule, un astre par monde, relié par la route conseillée ------------ */
const ROUTE = ["cr", "fo", "dr", "be", "co", "di", "ri", "po", "ag", "ha", "li", "at", "re", "sp", "il", "ca"];
function atlas() {
  const X = [42, 121, 199, 278], at = n => { const r = n >> 2, c = n % 4; return [X[r % 2 ? 3 - c : c], 34 + r * 82]; }, here = stW(S.stage), len = 2 * Math.PI * 25;
  const road = ROUTE.map((_, n) => at(n)).map(([x, y], n, l) => { if (!n) return `M${x} ${y}`; const [px, py] = l[n - 1]; return py === y ? `L${x} ${y}` : `C${px + (px > 160 ? 34 : -34)} ${py + 20} ${x + (x > 160 ? 34 : -34)} ${y - 20} ${x} ${y}`; }).join("");
  const stars = ROUTE.map((w, n) => {
    const [x, y] = at(n), all = setOf(w), ok = count(all), p = ok / all.length, c = tint(w), open = FINDS.some(i => i.w === w && i.st <= S.stage) || STEPS.some(s => s.w === w && s.st <= S.stage);
    return `<g class="astre${w === here ? " here" : ""}${open ? "" : " far"}" role="button" tabindex="0" data-world="${w}" aria-label="${WORLDS[w].n} : ${ok} sur ${all.length}">
      <circle class="fond" cx="${x}" cy="${y}" r="25"/><circle cx="${x}" cy="${y}" r="21" fill="${c}" opacity="${.1 + .4 * p}"/>
      <circle class="tour" cx="${x}" cy="${y}" r="25" stroke="${c}" stroke-dasharray="${(len * p).toFixed(1)} ${len.toFixed(1)}" transform="rotate(-90 ${x} ${y})"/>
      <g transform="translate(${x - 14},${y - 14}) scale(1.167)"><path class="sym" d="${WORLDS[w].p}" style="stroke:${c}"/></g>
      ${w === here ? `<circle class="gilt" cx="${x}" cy="${y}" r="30"/>` : ""}<text x="${x}" y="${y + 43}">${WORLDS[w].s}</text></g>`;
  }).join("");
  const pc = Math.floor(count(TRACK) / TRACK.length * 100);
  /* En bas : la colline, les toits et l'horloge de la gare. L'horloge donne la complétion. */
  return `<section class="atlas"><svg viewBox="0 0 320 424" role="group" aria-label="Complétion par monde"><defs><linearGradient id="soir" x2="0" y2="1"><stop offset="0" stop-color="#ffb454" stop-opacity="0"/><stop offset="1" stop-color="#ff8a4c" stop-opacity=".55"/></linearGradient></defs>
    <rect x="-40" y="300" width="400" height="124" fill="url(#soir)"/><path class="ville" d="M-40 424v-34l30-8 26 6v-16l22-10 22 10v12l28 4v-22h14l8-10 8 10h10V424zM320 424h40v-44l-24 4v-14l-20-9-20 9v16l-26-4v-14l-14-8-14 8v14l-18-2v44z"/>
    <path class="ville" d="M128 424v-64l6-6v-8l26-22 26 22v8l6 6v64z"/><circle class="heure" cx="160" cy="376" r="27"/><path class="cran" d="M160 352v5M160 395v5M136 376h5M179 376h5"/><text class="pc" x="160" y="382">${pc} %</text>
    <path class="chemin" d="${road}"/>${stars}</svg><p>Touche un monde pour voir ce qu'il y reste.</p></section>`;
}
/* Mobilité : toucher une case fait passer au niveau suivant, puis revient à zéro */
const mobility = () => `<div class="sec"><h2>Ta mobilité</h2></div><p class="dim sub2">Touche pour indiquer ton niveau hors fusion. Le guide en déduit ce que tu peux atteindre.</p>
  <div class="mobs">${[...Object.entries(MOBI).map(([c, [n, f]]) => [n, f, mob(c)]), ["Roulade", "f-sou", done("f-sou7") ? 3 : done("f-sou5") ? 2 : done("f-sou3") ? 1 : 0]]
    .map(([n, f, v]) => `<button class="mobi" data-mobi="${f}" aria-label="${n}, niveau ${v}"><b>${n}</b><span>${[1, 2, 3].map(x => `<i class="${x <= v ? "on" : ""}"></i>`).join("")}</span></button>`).join("")}</div>`;

/* Résumé de Chain of Memories : sur l'accueil pendant le Prologue, et toujours dans Histoire, sous le Prologue */
const recap = () => `<div class="in">${RECAP.map(p => `<p>${p}</p>`).join("")}</div>`;

/* ---------- Onglets ----------------------------------------------------------------------------- */
const VIEWS = {
  home() {
    const st = S.stage, l = stepsAt(st), next = l.find(s => !done(s.id)), n = backlog().length, w = stW(st);
    let h = atlas() + `<label class="where"><span>Où en es-tu ?</span><select data-stage>${STAGES.map((s, i) => `<option value="${i}" ${i === st ? "selected" : ""}>${s[1]}</option>`).join("")}</select></label>`;
    if (!st) h += `<details class="card sub"><summary><span class="g"><b>Pas fini Chain of Memories ?</b><small>Lis son résumé avant de commencer</small></span></summary>${recap()}</details>`;
    h += next ? `<section class="next"><small>${glyph(w)}Prochaine étape, ${stN(st)}</small><h2>${next.t}</h2>${warn(next.warn)}<p>${next.d}</p>${shots(next.cap, next.t)}
        <div class="two"><button class="btn main" data-step="${next.id}">Fait ✓</button>${next.b ? `<button class="btn" data-boss="b-${next.b}">Battre ce boss</button>` : `<button class="btn" data-go="story">Voir tout</button>`}</div></section>`
      : `<section class="next"><small>${glyph(w)}${stN(st)}</small><h2>${st < LAST ? "Cette visite est finie" : "Tout est accompli"}</h2><p>${st < LAST ? "Fais d'abord les détours utiles, ou passe à la suite." : "Il reste la complétion, juste en dessous."}</p>
        ${st < LAST ? `<button class="btn main" data-stage-next>Continuer : ${stN(st + 1)}</button>` : ""}</section>`;
    if (n) h += `<p class="note">Tu as déjà joué ce qui précède ? <button class="link" data-catch>Cocher l'histoire et les boss d'avant</button></p>`;

    /* Détours : ce qui rend Sora plus fort maintenant, groupé par monde */
    const good = FINDS.filter(gain), by = [...new Set(good.map(i => i.w))].map(x => [x, good.filter(i => i.w === x).sort((a, b) => gain(b) - gain(a))]).sort((a, b) => (b[0] === w) - (a[0] === w) || gain(b[1][0]) - gain(a[1][0]));
    h += `<div class="sec"><h2>Détours utiles</h2></div>` + (by.length ? by.slice(0, 4).map(([x, l2]) => `<section class="card trip"><div class="triph">${glyph(x)}<h3>${x ? WORLDS[x].n : "Monter tes fusions"}${x && x === w ? ' <span class="new">Tu y es</span>' : ""}</h3>${x ? `<button class="btn small" data-tour="${x}" data-only="1">J'y vais</button>` : `<button class="btn small" data-goto="gear:fus">Comment</button>`}</div>
        <ul>${l2.slice(0, 4).map(i => `<li><b>${i.t}</b><br><span class="dim">${why(i)}</span></li>`).join("")}</ul></section>`).join("") : `<p class="note">Rien d'urgent : avance dans l'histoire. Un détour s'affichera ici dès qu'il en vaut la peine.</p>`);
    h += mobility();

    const left = ROUTE.map(x => [x, todo(x)]).filter(x => x[1].length);
    if (left.length) h += `<details class="card" ${st === LAST ? "open" : ""}><summary><span class="g"><b>Complétion, monde par monde</b><small>À prendre dès maintenant : ${left.reduce((a, x) => a + x[1].length, 0)}</small></span></summary>
      ${st < 26 ? `<p class="in dim">Prends ce qui est sur ta route. Un grand tour des mondes sera bien plus rapide avec Double saut et Vol plané.</p>` : ""}<div class="list">${left.map(([x, l2]) => {
        const c = {}; l2.forEach(i => c[i.k] = (c[i.k] || 0) + 1);
        return `<button class="world" data-tour="${x}">${glyph(x)}<span><b>${WORLDS[x].n}</b><small>${Object.entries(c).map(([k, v]) => `${v} ${KINDS[k][v > 1 ? 1 : 0].replace(/^./, c => c.toLowerCase())}`).join(", ")}</small></span><strong>${l2.length}</strong></button>`; }).join("")}</div></details>`;

    const stat = (label, list, go) => { const ok = count(list); return `<button class="stat${ok === list.length ? " full" : ""}" data-goto="${go}"><b>${ok}<small>/${list.length}</small></b><span>${label}</span></button>`; }, k = x => FINDS.filter(i => i.k === x);
    h += `<div class="sec"><h2>Collection</h2></div><div class="stats">${stat("Puzzles", k("puz"), "find:puz")}${stat("Keyblades", k("key"), "gear:key")}${stat("Fusions", k("fus"), "gear:fus")}${stat("Magies", k("mag"), "gear:mag")}${stat("Invocations", k("inv"), "find:inv")}${stat("Pages", k("page"), "find:page")}
      ${stat("Rapports", k("rap"), "find:rap")}${stat("Trésors", k("tres"), "find:tres")}${stat("Orichalque +", k("ori"), "find:ori")}${stat("Coupes", k("cup"), "find:cup")}${stat("Mini-jeux", k("jeu"), "find:jeu")}${stat("Bolets", k("bolet"), "find:bolet")}
      ${stat("Formules", k("form"), "find:form")}${stat("Atelier", CRAFT, "gear:synth")}${stat("Boss cachés", BOSSES.filter(b => b.x), "boss:sil")}</div>`;
    h += `<details class="card"><summary><span class="g"><b>Les six puzzles</b><small>Pose les pièces dans le Carnet de Jiminy</small></span></summary><div class="in">${PUZZLES.map(([p, m, r], i) => { const l2 = k("puz").filter(x => x.pz === i + 1), ok = count(l2); return `<p class="pzl"><b>${p}</b> <span class="${ok === m ? "why" : "dim"}">${ok}/${m}</span><br><span class="dim">Récompense : ${r}.</span></p>`; }).join("")}</div></details>`;
    const cour = [["Preuve de connexion", "b-volonte", "La Volonté Persistante"], ["Preuve de non-existence", "@rep", "Les 13 Répliques"], ["Preuve de tranquillité", "n13", "Les 13 Bolets"]].map(([a, x, b]) => [a, b, x[0] === "@" ? count(SETS[x]) === 13 : done(x)]);
    h += `<details class="card"><summary><span class="g"><b>Couronnes et film secret</b><small>${cour.filter(c => c[2]).length}/3 couronnes</small></span></summary><div class="in"><ul class="need">${cour.map(c => `<li class="${c[2] ? "ok" : ""}">${c[2] ? "✓" : "◯"} ${c[0]} : ${c[1]}</li>`).join("")}</ul>
      <h3>Le film secret</h3><ul><li><b>Facile :</b> impossible.</li><li><b>Normal :</b> Carnet de Jiminy complet, et toutes les missions gummi.</li><li><b>Expert :</b> Carnet de Jiminy complet.</li><li><b>Maître :</b> finir le jeu et obtenir la couronne d'or.</li></ul></div></details>`;
    const tro = TRO.map(t => ({ ...t, r: trophy(t) })).sort((a, b) => a.r.ok - b.r.ok);
    if (trophees()) h += `<details class="card"><summary><span class="g"><b>Trophées</b><small>${tro.filter(t => t.r.ok).length}/${tro.length}, une partie se coche toute seule</small></span></summary><div class="list">${tro.map(t => {
      const d = `${t.d}${t.tip ? `<br>${t.tip}` : ""}${t.r.m > 1 ? `<br>${t.r.g}/${t.r.m}` : ""}`;
      return t.auto ? `<div class="tick auto" data-ok="${t.r.ok}"><span class="box">✓</span><span><b>${t.t}</b><span class="d">${d}</span></span></div>` : tick(t.id, t.t, d); }).join("")}</div></details>`;
    return h;
  },

  story() {
    const card = st => {
      const l = stepsAt(st), page = STAGES[st][2];
      return `<details class="card" id="st-${st}" ${st === S.stage ? "open" : ""}><summary>${glyph(stW(st))}<span class="g"><b>${stN(st)}</b>${LEVELS[st] ? `<small>Ennemis de niveau ${LEVELS[st]}</small>` : ""}</span><small data-count="${st}">${count(l)}/${l.length}</small></summary>
        <p class="in dim">${STORY[st].tip}</p>
        ${st ? "" : `<details class="sub"><summary>Pas fini Chain of Memories ? Le résumé</summary>${recap()}</details>`}
        <div class="list">${l.map(step).join("")}</div>${page ? `<div class="in">${ext(KHD + "solution-" + page + ".html", "Lire aussi la soluce KHDestiny ↗")}</div>` : ""}</details>`;
    };
    const past = STAGES.map((_, i) => i).filter(i => i < S.stage), next = STAGES.map((_, i) => i).filter(i => i > S.stage);
    return (past.length ? `<details class="fold"><summary>Visites précédentes (${past.length})</summary>${past.map(card).join("")}</details>` : "") + card(S.stage)
      + (next.length ? `<details class="fold"><summary>La suite (spoilers)</summary>${next.map(card).join("")}</details>` : "");
  },

  find() {
    const on = [S.world !== "all" && WORLDS[S.world].n, S.kind !== "all" && KINDS[S.kind][1], !S.now && "Tout le jeu"].filter(Boolean);
    return `<div class="tools"><input id="q" type="search" placeholder="Rechercher" aria-label="Rechercher un objet, un lieu, un boss" enterkeyhint="search" autocomplete="off">
      <button class="btn" data-open="filters">Filtres${on.length ? ` (${on.length})` : ""}</button></div>
      ${on.length ? `<p class="active">${on.join(" · ")} <button class="link" data-reset>Réinitialiser</button></p>` : ""}<div id="res">${results("")}</div>`;
  },

  boss() {
    const kind = BOSSES.filter(b => S.bossKind === "story" ? !b.x : b.x === S.bossKind), seen = kind.filter(b => S.future || b.st <= S.stage), left = seen.filter(b => !done(b.id)), beat = seen.filter(b => done(b.id));
    const card = b => `<details class="card" id="card-${b.id}"><summary>${glyph(b.w)}<span class="g"><b>${b.n}</b><small>${b.x === "rep" ? "Niveau 99 conseillé" : stN(b.st) + (b.x === "sil" ? ", vers le niveau 50" : "")}</small></span></summary><div class="in">${shots(b.cap, b.n)}${b.u ? `<p><b>Y aller :</b> ${b.u}</p>` : ""}<ul>${b.s.map(x => `<li>${x}</li>`).join("")}</ul>
      ${b.bon ? `<p><b>Sora gagne :</b> ${b.bon}.</p>` : ""}${b.r ? `<p><b>Récompense :</b> ${b.r}.</p>` : ""}${b.mk ? `<p class="dim">Le Roi peut venir t'aider si tu perds.</p>` : ""}</div>${tick(b.id, "Vaincu")}</details>`;
    const intro = { sil: "Cinq membres de l'Organisation, battus au Manoir Oblivion. Très forts lors de ta première visite : reviens vers le niveau 50. Chacun ouvre sa Réplique.", sec: "Les deux plus grands combats du jeu.", rep: "Treize combats au bout de la Caverne du Souvenir. Fusions au niveau 7 conseillées." }[S.bossKind];
    return chips("bossKind", [["story", "Histoire"], ["sil", "Silhouettes"], ["sec", "Secrets"], ["rep", "Répliques"]]) + (intro ? `<p class="note">${intro}</p>` : "") + left.map(card).join("")
      + (left.length ? "" : `<p class="note">${seen.length ? "Tous battus à cette étape." : "Pas encore accessibles à cette étape."}</p>`)
      + (beat.length ? `<details class="fold"><summary>Déjà vaincus (${beat.length})</summary>${beat.map(card).join("")}</details>` : "") + (kind.length > seen.length || S.future ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
  },

  gear() {
    const tabs = chips("gearKind", [["fus", "Fusions"], ["key", "Keyblades"], ["mag", "Magies"], ["arme", "Équipe"], ["synth", "Atelier"], ["tips", "Conseils"]]);
    const notes = l => l.map(([t, x]) => `<section class="card tip"><h3>${t}</h3><ul>${x.map(y => `<li>${y}</li>`).join("")}</ul></section>`).join("");
    if (S.gearKind === "tips") return tabs + notes(TIPS);
    if (S.gearKind === "synth") return tabs + synth(notes);
    if (S.gearKind === "fus") return tabs + FORMES.filter(f => S.future || f[2] <= S.stage).map(([id, n, , how, fx, mobn, , xp, lv, bon, fast]) => `<section class="card forme"><div class="in"><h3>${n}</h3><p>${fx}</p><p class="dim">${how}${id === "f-sup" ? ` ${SUPREME}` : ""}</p>
        <p><b>Expérience :</b> ${xp}</p><p><b>Méthode rapide :</b> ${fast}</p><p><b>Sora garde :</b> ${mobn} aux niveaux 3, 5 et 7. Aussi : ${bon}.</p>
        <table><tr><th>Niveau</th>${lv.map((_, i) => `<th>${i + 2}</th>`).join("")}</tr><tr><td>Points</td>${lv.map(x => `<td class="n">${x}</td>`).join("")}</tr></table></div>
        <div class="list">${[id, id + 3, id + 5, id + 7].map(x => BY_ID.get(x)).map(i => tick(i.id, i.f ? i.t.split(" : ")[0].replace(n, "Niveau").replace("Niveau niveau", "Niveau") + `, ${mobn} niveau ${{ 3: 1, 5: 2, 7: 3 }[i.id.at(-1)]}` : "Fusion obtenue")).join("")}</div></section>`).join("")
      + (S.stage < 27 ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
    const all = FINDS.filter(i => i.k === S.gearKind), seen = all.filter(i => S.future || i.st <= S.stage), mine = seen.filter(i => done(i.id));
    let h = tabs;
    if (S.gearKind === "key") { const f = i => Number(i.stat.match(/Force (\d+)/)[1]), m = i => Number(i.stat.match(/magie (\d+)/)[1]), top = (g, l) => [...l].sort((a, b) => g(b) - g(a))[0]; if (mine.length) h += `<p class="note"><b>Ta meilleure en force :</b> ${top(f, mine).t} (${f(top(f, mine))}).<br><b>Ta meilleure en magie :</b> ${top(m, mine).t} (${m(top(m, mine))}).</p>`; }
    const part = (t, l) => l.length ? `<div class="sec"><h2>${t}</h2><small>${count(l)}/${l.length}</small></div><div class="card list">${l.map(row).join("")}</div>` : "";
    h += part("À chercher soi-même", seen.filter(hunt)) + part("Avec l'histoire et les quêtes", seen.filter(i => !hunt(i) && !i.base));
    return h + (seen.length < all.length || S.future ? `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>` : "");
  }
};
/* Atelier : méthode, recettes à cocher, liste de courses, et où trouver les matériaux */
function synth(notes) {
  const tabs = chips("synthKind", [["tips", "Méthode"], ["recipes", "Recettes"], ["need", "À réunir"], ["farm", "Où trouver"]], "sub");
  if (S.synthKind === "farm") return tabs + `<p class="note">Équipe Chance et Lampe magique : les ennemis laissent bien plus d'objets.</p>` + FARM.map(([f, ...l]) => `<details class="card"><summary><span class="g"><b>${f}</b></span></summary><div class="in"><table>${["Éclat", "Pierre", "Gemme", "Cristal"].map((n, i) => `<tr><td class="dim">${n}</td><td>${l[i]}</td></tr>`).join("")}</table></div></details>`).join("");
  if (S.synthKind === "need") {
    const sum = {};
    CRAFT.filter(c => !done(c.id)).forEach(({ r, up }) => { r[1].split(", ").forEach(p => { const m = p.match(/^(.+) (\d+)$/); sum[m[1]] = (sum[m[1]] || 0) + Number(m[2]); }); if (up) r[4].split(", ").forEach(p => { const m = p.match(/^(.+) (\d+)$/) || [0, p, 1]; sum[m[1]] = (sum[m[1]] || 0) + Number(m[2]); }); });
    return tabs + `<p class="note">Pour créer une fois chaque objet pas encore coché. Un cristal de fougue par création divise les quantités par deux.</p><div class="card in"><table><tr><th>Ingrédient</th><th>Reste</th></tr>${Object.entries(sum).sort((a, b) => a[0].localeCompare(b[0], "fr")).map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join("")}</table></div>`;
  }
  if (S.synthKind === "recipes") return tabs + SYNTH.map(([t, l]) => `<div class="sec"><h2>${t}</h2></div><div class="card list">${l.map(r => tick(r[5], r[0], `${r[1]}. Rang ${r[2]}.`) + (r[3] ? tick(r[5] + "s", r[3], `La même recette, avec ${r[4]} en plus.`) : "")).join("")}</div>`).join("");
  return tabs + notes(ATELIER);
}

/* ---------- Recherche et filtres ------------------------------------------------------------------- */
const INDEX = [...FINDS.filter(i => !i.base && i.k !== "fin").map(i => ({ ...i, z: "find" })), ...BOSSES.map(b => ({ ...b, z: "boss" })), ...STEPS.map(s => ({ ...s, z: "step" }))]
  .map(i => [norm([i.t, i.d || "", i.z === "boss" ? i.s.join(" ") : "", i.stat || "", i.tip || "", i.r || "", i.w ? WORLDS[i.w].n : "", KINDS[i.k]?.[0] || ""].join(" ")), i]);
function results(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  document.body.classList.toggle("searching", words.length > 0);           // une recherche montre aussi les cochés
  if (words.length) {
    const hit = INDEX.filter(([t, i]) => words.every(w => t.includes(w)) && (i.z === "find" || S.future || i.st <= S.stage)).map(x => x[1]);
    const title = i => words.every(w => norm(i.t).includes(w)) ? 0 : 1; hit.sort((a, b) => title(a) - title(b));
    return hit.length ? `<p class="dim">${hit.length} résultat${hit.length > 1 ? "s" : ""}</p><div class="card list">${hit.slice(0, 60).map(i => i.z === "find" ? row(i)
      : `<button class="world" ${i.z === "boss" ? `data-boss="${i.id}"` : `data-visit="${i.st}"`}>${glyph(i.w)}<span><small>${i.z === "boss" ? "Boss" : "Histoire"}, ${stN(i.st)}</small><b>${i.t}</b></span><strong>›</strong></button>`).join("")}</div>` : `<p class="note">Rien trouvé. Essaie un mot plus court.</p>`;
  }
  const tout = FINDS.filter(i => !i.base && i.k !== "fin" && (S.kind === "all" ? hunt(i) : i.k === S.kind) && (S.world === "all" || i.w === S.world) && (!S.hide || !done(i.id))), l = tout.filter(i => !S.now || reachable(i));
  /* Ouvert mais trop dur : rangé à part, pour qu'on sache quoi laisser sans le chercher */
  const tot = S.now ? tout.filter(i => i.st <= S.stage && quand(i) > S.stage && !lack(i).length) : [];
  const attente = tot.length ? `<details class="fold"><summary>Déjà ouvert, mais trop tôt (${tot.length})</summary><div class="card list">${tot.map(row).join("")}</div></details>` : "";
  if (!l.length) return `<p class="note">Rien à afficher ici.${S.hide || S.now ? " Tout est trouvé, ou se débloque plus tard." : ""}</p>` + attente;
  const far = S.now && FINDS.filter(i => i.k === "puz" && i.st <= S.stage && !done(i.id) && lack(i).length).length;
  return (far && ["all", "puz"].includes(S.kind) ? `<p class="note dim">${far} pièce${far > 1 ? "s" : ""} de puzzle attend${far > 1 ? "ent" : ""} une meilleure mobilité.</p>` : "")
    + [...ROUTE, ""].map(w => {
      const g = l.filter(i => i.w === w).sort((a, b) => RANK.indexOf(a.k) - RANK.indexOf(b.k)); return g.length ? `<div class="sec">${glyph(w)}<h2>${w ? WORLDS[w].n : "Partout"}</h2>${w && todo(w).length ? `<button class="btn small" data-tour="${w}">Tournée</button>` : ""}</div><div class="card list">${g.map(row).join("")}</div>` : ""; }).join("") + attente;
}

/* ---------- Réponses au moteur (rôle de chacune : voir moteur.js) ------------------- */
/* Une visite vient d'être terminée : son symbole s'allume au milieu de l'écran, sans rien bloquer */
const visits = () => STAGES.map((_, i) => i).filter(st => stepsAt(st).every(s => done(s.id)));
function bravo(before) {
  const st = visits().find(x => !before.includes(x)); if (st === undefined) return;
  const w = stW(st), d = document.createElement("div"); d.className = "seal"; d.setAttribute("role", "status"); d.style.setProperty("--w", tint(w));
  d.innerHTML = `<div class="lune"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WORLDS[w].p}"/></svg></div><b>${stN(st).split(",")[0].split(" :")[0]}</b><span>Visite terminée</span>`;
  (stack.at(-1) || document.body).append(d); navigator.vibrate?.([20, 60, 40]); setTimeout(() => d.remove(), 2300);
}
const vues = (l, t) => l.map((k, n) => ({ src: src(k), alt: legend(k), txt: `<b>${t}</b>${l.length > 1 ? ` (${n + 1}/${l.length})` : ""}<br>${legend(k)}` }));
const JEU = {
  cibles: "[data-world],[data-go],[data-visit],[data-mobi]",               // boutons propres à ce guide
  monde: () => stW(S.stage), ou: () => stN(S.stage),
  total: () => [count(TRACK), TRACK.length],
  compte(st) { const l = stepsAt(Number(st)); return `${count(l)}/${l.length}`; },
  etat: visits, fete: bravo,
  clic(d) {
    if (d.world) {
      if (todo(d.world).length) openTour(d.world);
      else { const l = FINDS.filter(i => i.w === d.world && hunt(i) && !done(i.id)); toast(!l.length ? `${WORLDS[d.world].n} : tout est pris.` : l.some(i => i.st <= S.stage) ? `${WORLDS[d.world].n} : le reste est trop dur pour l'instant, ou demande une meilleure mobilité ou une autre quête.` : `${WORLDS[d.world].n} : plus tard dans l'histoire.`); }
    } else if (d.go) { S.tab = d.go; save(); render(true); }
    else if (d.visit) { S.tab = "story"; save(); render(true); deplie("st-" + d.visit); }
    else if (d.mobi) {
      const f = d.mobi, lv = [3, 5, 7].filter(n => done(f + n)).length;
      if (lv === 3) [3, 5, 7].forEach(n => setDone(f + n, false)); else setDone(f + [3, 5, 7][lv], true);
      save(); refresh();
    } else return false;
    return true;
  },
  aller(goto) {
    const [t, k] = goto.split(":"); S.tab = t;
    if (t === "find") Object.assign(S, { kind: k, world: "all", now: false }); else S[t === "gear" ? "gearKind" : "bossKind"] = k;
  },
  boss(id) { const b = BY_ID.get(id); S.tab = "boss"; S.bossKind = b.x || "story"; if (b.st > S.stage) S.future = true; },
  suite() { S.stage++; save(); render(true); const n = FINDS.filter(i => quand(i) === S.stage && gain(i)).length; if (n) toast(`${n} nouveau${n > 1 ? "x" : ""} détour${n > 1 ? "s" : ""} utile${n > 1 ? "s" : ""}.`); },
  change(el) { if (el.matches("[data-stage]")) { S.stage = Number(el.value); save(); render(); } },
  types: () => [["all", "À chercher"], ...Object.entries(KINDS).map(([k, v]) => [k, v[1]])], mondes: () => ROUTE, nom: w => WORLDS[w].n,
  vues: d => vues(d.view.split(","), d.title), vuesDe: i => vues(capOf(i), i.t),
  /* `only` : seulement les détours utiles, le reste est proposé à la fin */
  liste: (w, only) => only ? todo(w).filter(gain) : todo(w),
  neuf: () => true,
  fiche(i) {
    const c = capOf(i);
    return (c.length ? `<div class="slides">${c.map((k, x) => `<figure><div class="slide" data-n="${x}">${img(k, false)}</div><figcaption>${legend(k)}</figcaption></figure>`).join("")}</div>` : "")
      + `<div class="txt">${kindOf(i)}<h2>${i.t}</h2>${gain(i) ? `<p class="why">${why(i)}</p>` : ""}${body(i)}</div>`;
  },
  verbe: i => i.k === "cup" ? "Gagnée ✓" : ["jeu", "bolet"].includes(i.k) ? "Réussi ✓" : "Trouvé ✓",
  fin: (w, left, only) => [only ? "L'essentiel est fait" : left ? "Tour terminé" : "Tout est pris ici", left ? `Il reste ${left} chose${left > 1 ? "s" : ""} à trouver ici.` : "À ce stade de l'histoire."],
  captures: () => Object.keys(CAP).map(src),
  exporter: () => ({ kh2: 1, done: Object.keys(S.done), stage: S.stage }),
  importer(o) { if (o.kh2 !== 1 || !Array.isArray(o.done)) throw 0; load({ stage: o.stage, done: Object.fromEntries(o.done.map(i => [i, 1])) }); save(); render(); },
  effacer() { S.done = {}; S.stage = 0; }
};

demarrer();
