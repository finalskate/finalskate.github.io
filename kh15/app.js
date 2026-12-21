/* ============================================================================
   app.js — affichage, filtres, sauvegarde et mode hors ligne
   Principe : un seul objet `S` (l'état), une fonction render() qui redessine
   l'onglet courant, et une délégation d'événements sur <main>.
   ========================================================================== */
"use strict";
const $ = id => document.getElementById(id);
const KEY = "kh15-guide-v2";

/* ---------- État sauvegardé ------------------------------------------------ */
const DEFAULTS = { done: {}, v: 3, stage: 0, jaune: false, future: false, tab: "story", kind: "all", world: "all", now: true, hide: false, bossKind: "story", synthKind: "recipes" };
let S = { ...DEFAULTS };
try {
  const old = JSON.parse(localStorage.getItem(KEY) || "null");
  if (old && !old.v) { old.stage = (old.stage || 0) + 8; old.v = 3; }      // 1re version : l'étape 0 était Atlantica
  S = { ...DEFAULTS, ...old };
} catch { /* stockage indisponible : on repart de zéro */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast("Sauvegarde impossible sur ce navigateur."); } };

/* ---------- Index des éléments cochables ----------------------------------- */
SYNTH.forEach((l, i) => l.items.forEach((r, j) => r.push(`y${i}${j}`)));   // r = [nom, recette, id]
/* FINDS : liste unique « à trouver », tous types confondus, avec leur monde */
const FINDS = [
  ...DALM.flatMap(g => g.items.map(i => ({ ...i, k: "dalm", w: g.w }))),
  ...TRIO.flatMap(g => g.items.map(i => ({ ...i, k: "trio", w: g.w }))),
  ...PAGES.map(i => ({ ...i, k: "page", w: i.t, t: "Page déchirée" })),
  ...CARDS.map(i => ({ ...i, k: "card", w: "Ville de Traverse" })),
  ...SUMMONS.map(i => ({ ...i, k: "inv" })),
  ...CHESTS.flatMap(g => g.items.map(i => ({ ...i, k: "chest", w: g.w }))),
  ...COLISEE.map(i => ({ ...i, k: "cup", w: "Colisée de l'Olympe" }))
];
const WORLDS = DALM.map(g => g.w).toSpliced(6, 0, "Atlantica");
const ALL = [...FINDS, ...BOSS, ...STORY.flatMap(s => s.items), ...SYNTH.flatMap(l => l.items.map(r => ({ id: r[2] })))].map(i => i.id);
const KNOWN = new Set(ALL);
/* Soluce illustrée par monde, pour les coffres (qui n'ont pas de capture) */
const GUIDE = { "Ville de Traverse": "ville-de-traverse", "Pays des Merveilles": "pays-des-merveilles", "Colisée de l'Olympe": "colisee", "Jungle Profonde": "jungle-profonde", "Agrabah": "agrabah", "Monstro": "monstro" };
/* Étapes obligatoires et boss d'histoire des mondes déjà passés, pas encore cochés */
const backlog = () => [...STORY.filter(s => s.st < S.stage).flatMap(s => s.items.filter(i => !i.o)), ...BOSS.filter(b => !b.x && b.st < S.stage)].filter(i => !done(i.id));

const done = id => !!S.done[id];
const count = list => list.filter(i => done(i.id)).length;
/* Accessible à l'étape choisie ? Les Trio jaunes demandent en plus la Coupe Hercule. */
const reachable = i => i.st <= S.stage && (!i.y || S.jaune);

/* ---------- Petits composants HTML ----------------------------------------- */
/* Tout le texte vient de data.js : aucun contenu saisi n'est injecté ici. */
const tick = (id, title, desc = "", extra = "") =>
  `<button class="tick" role="checkbox" aria-checked="${done(id)}" data-tick="${id}"><span class="box">✓</span><span>${extra}<b>${title}</b>${desc ? `<span class="d">${desc}</span>` : ""}</span></button>`;
const chips = (key, opts, cls = "") => `<div class="chips">` + opts.map(([v, l]) =>
  `<button class="chip ${cls}" data-set="${key}" data-val="${v}" aria-pressed="${S[key] === v}">${l}</button>`).join("") + `</div>`;
const toggle = (key, label) => `<button class="chip soft" data-flip="${key}" aria-pressed="${S[key]}">${label}</button>`;
const where = () => `<label class="where"><span>Où en es-tu ?</span><select data-stage>` +
  STAGES.map((s, i) => `<option value="${i}" ${i === S.stage ? "selected" : ""}>${s}</option>`).join("") + `</select></label>`;
const ext = (url, label) => `<a class="go" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;

function shots(i) {
  if (!i.img) return "";
  const many = i.img.length > 1;
  return `<div class="shots${many ? " many" : ""}">` + i.img.map((src, n) =>
    `<button class="shot" data-view="${i.id}" data-n="${n}" aria-label="Agrandir la capture${many ? " " + (n + 1) : ""} : ${i.t}">
      <img src="${src}" alt="${i.t}, ${i.w}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
      ${many ? `<em>Étape ${n + 1}/${i.img.length}</em>` : ""}</button>`).join("") + `</div>`;
}

/* ---------- Onglets --------------------------------------------------------- */
const VIEWS = {
  story() {
    const card = s => `
      <details class="card" data-sec="${s.id}" ${s.st === S.stage ? "open" : ""}>
        <summary><span class="g"><b>${s.w}</b></span><small data-count="${s.id}">${count(s.items)}/${s.items.length}</small></summary>
        <div class="in"><p class="dim">${s.tip}</p>${ext(s.url, "Soluce illustrée de ce monde ↗")}</div>
        <div class="list">${s.items.map(i => tick(i.id, i.t, i.d)).join("")}</div>
      </details>`;
    const past = STORY.filter(s => s.st < S.stage), next = STORY.filter(s => s.st > S.stage), n = backlog().length;
    return where()
      + (n ? `<p class="note">Tu as déjà joué les mondes d'avant ? <button class="link" data-catch>Cocher leur histoire et leurs boss</button><br><span class="dim">Les objets à trouver et les étapes facultatives restent à cocher toi-même.</span></p>` : "")
      + (past.length ? `<details class="fold"><summary>Mondes précédents (${past.length})</summary>${past.map(card).join("")}</details>` : "")
      + STORY.filter(s => s.st === S.stage).map(card).join("")
      + (next.length ? `<details class="fold"><summary>La suite (spoilers)</summary>${next.map(card).join("")}</details>` : "");
  },

  find() {
    const label = { trio: "Marque Trio", dalm: "Dalmatiens", page: "Page", cup: "Colisée", card: "Carte postale", inv: "Invocation", chest: "Coffre ou objet" };
    const list = FINDS.filter(i => (S.kind === "all" || i.k === S.kind) && (S.world === "all" || i.w === S.world)
      && (!S.now || reachable(i)) && (!S.hide || !done(i.id)));
    const pups = count(FINDS.filter(i => i.k === "dalm")) * 3;
    const next = DALM_REWARDS.find(r => r[0] > pups);
    let h = where() + chips("kind", [["all", "Tout"], ["dalm", "Dalmatiens"], ["trio", "Trio"], ["chest", "Coffres"], ["card", "Cartes postales"], ["page", "Pages"], ["inv", "Invocations"], ["cup", "Colisée"]])
      + chips("world", [["all", "Tous les mondes"], ...WORLDS.map(w => [w, w])], "soft")
      + `<div class="chips">${toggle("now", "Faisable maintenant")}${toggle("hide", "Masquer les trouvés")}${toggle("jaune", "J'ai la Trio jaune")}</div>`;
    if (S.kind === "card") h += `<p class="note"><b>À glisser dans la boîte aux lettres rouge du Premier Quartier.</b> Peu importe l'ordre, seul le total compte : ${CARD_REWARDS}.</p>`;
    if (S.kind === "chest") h += `<p class="note">Coffres et objets décrits par la soluce, de la Ville de Traverse à Monstro. Le jeu ne les compte pas : si le coffre est déjà ouvert, coche-le.</p>`;
    if (S.kind === "all" || S.kind === "dalm") h += `<p class="note"><b>${pups} Dalmatiens sur 99.</b> ${next ? `À ${next[0]} : ${next[1]}.` : "Tous retrouvés !"} Vérifie les numéros manquants dans le Carnet de Jiminy.</p>`;
    if (!list.length) return h + `<p class="note">Rien à afficher avec ces filtres.${S.now ? " Désactive « Faisable maintenant » pour voir la suite." : ""}</p>`;
    for (const w of WORLDS) {
      const g = list.filter(i => i.w === w);
      if (!g.length) continue;
      h += `<div class="sec"><h2>${w}</h2><small data-wcount="${w}">${count(g)}/${g.length}</small><button class="link" data-all="${w}">Tout cocher</button></div>`;
      h += g.map(i => {
        const dot = i.k === "trio" ? `<i class="dot" style="background:var(--${i.c})"></i>` : "";
        const kind = `<span class="kind">${dot}${label[i.k]}${i.k === "trio" ? " " + { bleu: "bleue", rouge: "rouge", vert: "verte", jaune: "jaune", blanc: "blanche" }[i.c] : i.n ? " " + i.n : ""}</span>`;
        const late = reachable(i) ? "" : `<span class="late">${i.y && i.st <= S.stage ? "Demande la Trio jaune (Coupe Hercule)" : "Plus tard : " + STAGES[i.st]}</span>`;
        return `<article class="card">${shots(i)}${tick(i.id, i.t, i.d + late, kind)}</article>`;
      }).join("");
      if (GUIDE[w] && g.some(i => i.k === "chest")) h += `<p class="more">${ext(KHD + "solution-" + GUIDE[w] + ".html", "Coffres : soluce illustrée ↗")}</p>`;
    }
    return h;
  },

  boss() {
    const kind = BOSS.filter(b => S.bossKind === "secret" ? b.x : !b.x);
    const list = kind.filter(b => S.future || b.st <= S.stage).sort((a, b) => a.st - b.st);
    return where() + chips("bossKind", [["story", "Histoire"], ["secret", "Secrets"]]) + `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div>`
      + (list.length ? "" : `<p class="note">Aucun pour l'instant : ils s'ouvrent à la Fin du Monde.</p>`) + list.map(b => `
      <details class="card" data-sec="${b.id}"><summary><span class="g"><b>${done(b.id) ? "✓ " : ""}${b.n}</b><small>${b.w}</small></span></summary>
        <div class="in"><p>${b.m ? `<span class="dim">Magie :</span> ${b.m}<br>` : ""}<span class="dim">Récompense :</span> ${b.r}</p>
        <ul>${b.s.map(x => `<li>${x}</li>`).join("")}</ul>${ext(b.url, "Page illustrée du combat ↗")}
        ${tick(b.id, "Vaincu")}</div></details>`).join("");
  },

  synth() {
    const tabs = chips("synthKind", [["recipes", "Recettes"], ["need", "À réunir"], ["farm", "Où trouver"]]);
    if (S.synthKind === "farm") return tabs + `<p class="note">Ils n'apparaissent pas à chaque passage : quitte la zone et reviens. ${ext(FARM_URL, "Fiches illustrées ↗")}</p>` + FARM.map(f => `
      <details class="card"><summary><span class="g"><b>${f.n}</b><small>${f.g}</small></span></summary><div class="in"><p class="dim">${f.w}</p><p>${f.h}</p>
      ${f.tab ? `<table><tr><th>Mime</th><th>Sort</th></tr>${f.tab.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join("")}</table>` : ""}</div></details>`).join("");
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
      + SYNTH.map((l, i) => `<div class="sec"><h2>${l.l}</h2><small>${l.c}</small></div><div class="card list">${l.items.map(r => tick(r[2], r[0], r[1].replace(/ (?=\d|\()/g, "\u00a0"))).join("")}</div>`).join("");
  },

  gear() {
    const best = KEYS.filter(k => k[5] <= S.stage)[0];
    const sign = n => n > 0 ? "+" + n : n < 0 ? "−" + -n : "0";
    const rows = KEYS.filter(k => S.future || k[5] <= S.stage);
    return where() + `<div class="chips">${toggle("future", "Montrer la suite (spoilers)")}</div><p class="note"><b>La plus forte à ta portée : ${best[0]}</b> (attaque +${best[1]}, MP ${sign(best[2])}).<br><span class="dim">${best[4]}</span></p>
      <div class="card in"><table><tr><th>Keyblade</th><th>Att.</th><th>MP</th><th>Portée</th></tr>${rows.map(k => `<tr${k[5] > S.stage ? ' class="dim"' : ""}><td><b>${k[0]}</b><br><span class="dim">${k[4]}</span></td><td class="n">+${k[1]}</td><td class="n">${sign(k[2])}</td><td>${k[3]}</td></tr>`).join("")}</table></div>`
      + TIPS.map(t => `<p class="note"><b>${t[0]}</b><br>${t[1]}</p>`).join("");
  }
};

function render(top) {
  $("app").innerHTML = (VIEWS[S.tab] || VIEWS.story)();
  document.querySelectorAll("nav button").forEach(b => b.dataset.tab === S.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  /* Ramène la puce active dans le champ visible */
  document.querySelectorAll(".chips .chip[data-set][aria-pressed=true]").forEach(c => { c.parentNode.scrollLeft = c.offsetLeft - 60; });
  progress();
  if (top) scrollTo(0, 0);
}
function progress() {
  const p = Math.round(ALL.filter(done).length / ALL.length * 100);
  $("fill").style.width = p + "%"; $("pct").textContent = p + " %";
}

/* ---------- Interactions ---------------------------------------------------- */
function setDone(id, v) { if (v) S.done[id] = 1; else delete S.done[id]; }

$("app").addEventListener("click", e => {
  const el = e.target.closest("[data-tick],[data-set],[data-flip],[data-all],[data-view],[data-catch]");
  if (!el) return;
  const d = el.dataset;
  if (d.tick) {
    /* On met à jour la ligne sans tout redessiner : la page ne saute pas */
    setDone(d.tick, !done(d.tick)); save();
    el.setAttribute("aria-checked", done(d.tick));
    const sec = STORY.find(s => s.items.some(i => i.id === d.tick));
    if (sec) document.querySelector(`[data-count="${sec.id}"]`).textContent = `${count(sec.items)}/${sec.items.length}`;
    if (S.tab === "find") {
      const w = FINDS.find(i => i.id === d.tick).w;
      const boxes = [...document.querySelectorAll(".sec")].find(s => s.querySelector("[data-wcount]").dataset.wcount === w);
      let n = 0, ok = 0;
      for (let x = boxes.nextElementSibling; x && x.matches("article"); x = x.nextElementSibling) { n++; ok += x.querySelector(".tick").getAttribute("aria-checked") === "true"; }
      boxes.querySelector("[data-wcount]").textContent = `${ok}/${n}`;
    }
    progress();
  } else if (d.set) { S[d.set] = d.val; save(); render(); }
  else if (d.flip) { S[d.flip] = !S[d.flip]; save(); render(); }
  else if (d.all) {
    /* Coche seulement ce qui est affiché dans ce monde, avec annulation possible */
    const before = { ...S.done };
    const head = el.closest(".sec");
    for (let x = head.nextElementSibling; x && x.matches("article"); x = x.nextElementSibling) setDone(x.querySelector(".tick").dataset.tick, true);
    save(); render();
    toast(`${d.all} : tout est coché.`, "Annuler", () => { S.done = before; save(); render(); });
  } else if ("catch" in d) {
    const before = { ...S.done };
    backlog().forEach(i => setDone(i.id, true)); save(); render();
    toast("Histoire et boss précédents cochés.", "Annuler", () => { S.done = before; save(); render(); });
  } else if (d.view) openView(d.view, Number(d.n));
});
$("app").addEventListener("change", e => { if (e.target.matches("[data-stage]")) { S.stage = Number(e.target.value); save(); render(); } });
document.querySelector("nav").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { S.tab = b.dataset.tab; save(); render(true); } });

/* Capture introuvable (hors ligne ou retirée du site) : message clair à la place.
   L'événement « error » ne remonte pas, d'où l'écoute en phase de capture. */
$("app").addEventListener("error", e => {
  if (e.target.tagName !== "IMG") return;
  const b = e.target.parentNode;
  b.classList.add("ko"); b.textContent = "Capture indisponible. Hors ligne ? Télécharge-les depuis les réglages.";
  b.removeAttribute("data-view");
}, true);

/* ---------- Visionneuse (le bouton Retour d'Android la ferme) --------------- */
let V = null;
function openView(id, n) { V = { it: FINDS.find(i => i.id === id), n }; drawView(); $("view").showModal(); history.pushState({ v: 1 }, ""); }
function drawView() {
  const { it, n } = V, many = it.img.length > 1;
  $("vimg").src = it.img[n]; $("vimg").alt = it.t;
  $("vcap").textContent = `${it.w} : ${it.t}${many ? ` (${n + 1}/${it.img.length})` : ""}`;
  $("vprev").hidden = $("vnext").hidden = !many;
  $("vprev").disabled = n === 0; $("vnext").disabled = n === it.img.length - 1;
}
$("vprev").onclick = () => { V.n--; drawView(); };
$("vnext").onclick = () => { V.n++; drawView(); };
$("vclose").onclick = $("vimg").onclick = () => $("view").close();
$("view").addEventListener("close", () => { if (history.state?.v) history.back(); });
addEventListener("popstate", () => { if ($("view").open) $("view").close(); });

/* ---------- Message temporaire ---------------------------------------------- */
let timer;
function toast(msg, action, fn) {
  const t = $("toast"); t.textContent = msg;
  if (action) { const b = document.createElement("button"); b.textContent = action; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); }
  t.hidden = false; clearTimeout(timer); timer = setTimeout(() => { t.hidden = true; }, action ? 7000 : 3000);
}

/* ---------- Réglages : sauvegarde -------------------------------------------- */
$("gear").onclick = () => $("set").showModal();
$("setclose").onclick = () => $("set").close();
$("set").addEventListener("click", e => { if (e.target === $("set")) $("set").close(); });
$("exp").onclick = async () => {
  const txt = JSON.stringify({ kh15: 3, done: Object.keys(S.done), stage: S.stage, jaune: S.jaune });
  $("imp").value = txt;
  try { await navigator.clipboard.writeText(txt); $("exp").textContent = "Copié"; } catch { $("imp").select(); $("exp").textContent = "Copie le texte ci-dessous"; }
  setTimeout(() => { $("exp").textContent = "Copier ma progression"; }, 2500);
};
$("doimp").onclick = () => {
  try {
    const o = JSON.parse($("imp").value);
    if (![2, 3].includes(o.kh15) || !Array.isArray(o.done)) throw 0;   // refuse tout autre format
    if (o.kh15 === 2) o.stage += 8;                                    // ancien export, qui commençait à Atlantica
    S.done = Object.fromEntries(o.done.filter(i => KNOWN.has(i)).map(i => [i, 1]));
    S.stage = STAGES[o.stage] ? o.stage : 0; S.jaune = !!o.jaune;
    save(); render(); $("set").close(); toast("Progression importée.");
  } catch { $("doimp").textContent = "Texte non reconnu"; setTimeout(() => { $("doimp").textContent = "Importer"; }, 2500); }
};
$("rst").onclick = () => {
  const before = S.done; S.done = {}; save(); render(); $("set").close();
  toast("Progression effacée.", "Annuler", () => { S.done = before; save(); render(); });
};

/* ---------- Hors ligne -------------------------------------------------------- */
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
/* Charge chaque capture une par une ; le service worker les met en cache au passage.
   Volontairement séquentiel, pour ménager le site qui les héberge. */
$("dl").onclick = async () => {
  const b = $("dl");
  if (!navigator.serviceWorker?.controller) { b.textContent = "Recharge la page puis réessaie"; return; }
  b.disabled = true;
  navigator.storage?.persist?.();                              // évite l'effacement automatique
  const urls = [...new Set(FINDS.flatMap(i => i.img || []))];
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
