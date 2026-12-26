/* ============================================================================
   moteur.js — ce que tous les guides ont en commun : affichage, coches,
   tournées, captures, gestes, réglages, sauvegarde et mode hors ligne.

   Chaque guide (dossier kh1/, com/…) fournit dans son jeu.js :
     S, DEFAULTS, load(o)          son état, et sa remise en forme au chargement
     VIEWS                         un onglet = une fonction qui rend du HTML
     done(id), setDone(id, v)      lire et cocher un élément
     glyph(m), tint(m)             symbole et couleur d'un monde
     results(q), backlog()         recherche ; histoire non cochée des étapes passées
     JEU                           les réponses propres au jeu (liste ci-dessous)
   puis appelle demarrer().

   JEU.monde()        monde en cours             JEU.ou()          « Palier 3 : Agrabah »
   JEU.total()        [cochés, total]            JEU.compte(k)     texte d'un compteur data-count
   JEU.etat()         photo avant une coche      JEU.fete(avant)   animation si un cap est passé
   JEU.clic(d, el)    clics propres au jeu, rend true si traité
   JEU.aller(k)       ouvre une catégorie        JEU.boss(id)      ouvre la fiche d'un boss
   JEU.suite()        passe à l'étape suivante   JEU.change(el)    listes et cases à cocher
   JEU.types(), JEU.mondes()                     choix de la fenêtre Filtres
   JEU.vues(d)        captures derrière un bouton data-view : [{ src, alt, txt, note }]
   JEU.vuesDe(i)      les mêmes, pour une fiche de tournée
   JEU.liste(w, only) éléments d'une tournée     JEU.neuf(i)       à ajouter en cours de tournée ?
   JEU.nom(m)         nom d'un monde             JEU.fiche(i)      contenu d'une fiche
   JEU.verbe(i)       texte du bouton            JEU.fin(w, n, only) [titre, phrase] de fin
   JEU.captures()     toutes les adresses        JEU.effacer()     remise à zéro
   JEU.exporter(), JEU.importer(o)               sauvegarde en texte (importer refuse par une erreur)
   ========================================================================== */
"use strict";
const $ = id => document.getElementById(id);
const save = () => { try { localStorage.setItem(GUIDE.cle, JSON.stringify(S)); protege(); } catch { toast("Sauvegarde impossible sur ce navigateur."); } };
/* Demande au navigateur de ne pas effacer les coches quand la place manque. Il peut refuser
   sans rien dire : on réessaie donc à chaque ouverture, une seule fois, dès qu'il y a une coche. */
let demandee = false;
function protege() {
  if (demandee || !Object.keys(S.done).length) return;
  demandee = true;
  navigator.storage?.persisted?.().then(oui => oui || navigator.storage.persist()).catch(() => {});
}
/* Recherche sans accents ni majuscules */
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/’/g, "'");

/* ---------- Version du jeu ------------------------------------------------------
   Un seul réglage (« kh-manette » : switch ou ps), commun à tous les guides. Il décide :
   - des boutons. Les data.js les nomment comme sur PlayStation, touches() les traduit à
     l'affichage. Sur Switch, Attaque est sur A et Saut sur B : ✕ devient A, ○ devient B ;
   - des trophées. La Switch n'en a pas : leur liste disparaît, ainsi que les morceaux de
     texte écrits entre <ps> et </ps>. Les trophées déjà cochés restent enregistrés.
   ◯ et ✗ (autres caractères) ne sont pas des boutons (jeu de Luxord, listes) : jamais traduits. */
const SWITCH = { "△": "Ⓧ", "✕": "Ⓐ", "○": "Ⓑ", "▢": "Ⓨ", "□": "Ⓨ", L1: "L", R1: "R", L2: "ZL", R2: "ZR" };
let manette = lire("kh-manette") || "switch";
const touches = s => manette === "switch" && s ? s.replace(/<ps>.*?<\/ps>/g, "").replace(/[△✕○▢□]|\b[LR][12]\b/g, b => SWITCH[b]) : s;
const trophees = () => manette !== "switch";

/* ---------- Petits composants HTML -------------------------------------------- */
/* Tout le texte vient des data.js ; la recherche n'est jamais réinjectée dans la page. */
const tick = (id, title, desc = "", extra = "") =>
  `<button class="tick" role="checkbox" aria-checked="${done(id)}" data-tick="${id}"><span class="box">✓</span><span>${extra}<b>${title}</b>${desc ? `<span class="d">${desc}</span>` : ""}</span></button>`;
const chips = (key, opts, cls = "") => `<div class="chips ${cls}">` + opts.map(([v, l]) => `<button class="chip" data-set="${key}" data-val="${v}" aria-pressed="${S[key] === v}">${l}</button>`).join("") + `</div>`;
const toggle = (key, label) => `<button class="chip soft" data-flip="${key}" aria-pressed="${S[key]}">${label}</button>`;
const ext = (url, label) => `<a class="go" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;

/* ---------- Affichage ------------------------------------------------------------ */
const TITLES = { story: "Histoire", find: "Trouver", boss: "Boss", gear: "Équipement" };
function render(top) {
  clearTimeout(later);
  if (!VIEWS[S.tab]) S.tab = "home";
  const m = JEU.monde();
  $("world").innerHTML = glyph(m); document.body.dataset.tab = S.tab; document.body.style.setProperty("--w", tint(m));   // l'ambiance suit le monde en cours
  $("app").innerHTML = touches(VIEWS[S.tab]());
  /* À l'accueil d'un guide, le titre est le nom du jeu : le toucher mène à tous les jeux */
  $("title").innerHTML = S.tab === "home" ? `<a href="./" aria-label="${GUIDE.court}. Changer de jeu">${GUIDE.court}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.500l6 6 6-6"/></svg></a>` : TITLES[S.tab];
  document.querySelectorAll("nav button").forEach(b => b.dataset.tab === S.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  document.querySelectorAll("#app .chips .chip[data-set][aria-pressed=true]").forEach(c => { c.parentNode.scrollLeft = c.offsetLeft - 60; });
  tidy(); progress();
  if (top) { scrollTo(0, 0); bars(true); }
}
/* Cochés masqués : le CSS cache les lignes, ici on cache les titres de listes devenues vides */
function tidy() {
  document.body.classList.toggle("hidedone", S.hide); $("eye").setAttribute("aria-pressed", !S.hide);
  document.querySelectorAll("#app .list").forEach(l => {
    const t = [...l.children].map(c => c.matches("[data-tick]") ? c : c.querySelector(":scope > [data-tick]")).filter(Boolean), empty = S.hide && t.length > 0 && t.every(x => x.getAttribute("aria-checked") === "true" && !x.closest(".bye"));
    l.classList.toggle("empty", empty);
    if (l.previousElementSibling?.matches(".sec")) l.previousElementSibling.classList.toggle("empty", empty);
  });
}
/* Remet toutes les cases visibles en accord avec l'état, sans redessiner : la page ne saute pas */
function sync() {
  document.querySelectorAll("[data-tick]").forEach(t => t.setAttribute("aria-checked", done(t.dataset.tick)));
  document.querySelectorAll("[data-count]").forEach(c => { c.textContent = JEU.compte(c.dataset.count); });
  tidy(); progress();
}
/* Pourcentage de l'en-tête, et résumé pour l'accueil général */
function progress() {
  const [ok, n] = JEU.total(), pc = Math.floor(ok / n * 100), r = lire("kh-resume") || {}, neuf = { pc, ou: JEU.ou() };
  $("fill").style.width = pc + "%"; $("pct").textContent = pc + " %";
  if (JSON.stringify(r[GUIDE.id]) !== JSON.stringify(neuf)) ecrire("kh-resume", { ...r, [GUIDE.id]: neuf });
}
/* Après une coche, l'écran entier est redessiné : conditions, compteurs, éléments débloqués.
   On garde la position, les volets ouverts, la recherche et les images déjà chargées.
   Jamais pendant un appui : le doigt taperait à côté. */
let later = 0, touching = false;
for (const [n, v] of [["pointerdown", true], ["pointerup", false], ["pointercancel", false]]) addEventListener(n, () => { touching = v; }, true);
function settle(ms = 650) { clearTimeout(later); later = setTimeout(() => touching ? settle(200) : refresh(), ms); }
function refresh() {
  clearTimeout(later);
  const app = $("app"), q = $("q")?.value || "", typing = document.activeElement?.id === "q", all = s => [...app.querySelectorAll(s)];
  /* Un volet se reconnaît à sa ligne ou à sa fiche, plus son titre sans les nombres */
  const key = d => (d.closest(".row")?.querySelector("[data-tick]").dataset.tick || d.closest("[id]")?.id || "") + "|" + (d.querySelector("summary b") || d.querySelector("summary")).textContent.replace(/\d+/g, "");
  const photo = t => [t.dataset.view, t.dataset.n, t.dataset.title].join("|");
  const open = new Set(all("details[open]").map(key)), shut = new Set(all("details:not([open])").map(key));
  const thumbs = new Map(all(".thumb[data-view]").map(t => [photo(t), t])), strips = all(".chips").map(c => c.scrollLeft);
  const near = all("[data-tick]").filter(t => t.checkVisibility() && t.getBoundingClientRect().top > 60).map(t => [t.dataset.tick, t.getBoundingClientRect().top]);
  render();
  if (q) { $("q").value = q; $("res").innerHTML = touches(results(q)); tidy(); }
  if (typing) $("q")?.focus({ preventScroll: true });
  all(".thumb[data-view]").forEach(t => { const old = thumbs.get(photo(t)); if (old) t.replaceWith(old); });
  all("details").forEach(d => { const k = key(d); if (open.has(k)) d.open = true; else if (shut.has(k)) d.open = false; });
  all(".chips").forEach((c, i) => { c.scrollLeft = strips[i] || 0; });
  for (const [id, top] of near) { const t = app.querySelector(`[data-tick="${id}"]`); if (t?.checkVisibility()) { scrollBy(0, t.getBoundingClientRect().top - top); break; } }   // rien ne saute sous le doigt
}
/* Ouvre une fiche dépliable, même rangée dans un volet fermé, et la met en haut de l'écran */
function deplie(id) { const c = $(id); if (!c) return; const f = c.closest(".fold"); if (f) f.open = true; c.open = true; c.scrollIntoView({ block: "start" }); }

/* ---------- Clics ------------------------------------------------------------------ */
/* Applique un changement groupé avec « Annuler » */
function bulk(msg, fn) { const before = structuredClone(S); fn(); save(); render(); toast(msg, "Annuler", () => { S = before; save(); render(); }); }
function onClick(e) {
  const el = e.target.closest(JEU.cibles + ",[data-tick],[data-set],[data-flip],[data-view],[data-catch],[data-step],[data-boss],[data-goto],[data-tour],[data-open],[data-reset],[data-stage-next]");
  if (!el) return;
  const d = el.dataset;
  if (JEU.clic(d, el)) return;
  if (d.tick) {
    const before = structuredClone(S), on = !done(d.tick), was = JEU.etat(), line = el.closest(".row") || el;
    setDone(d.tick, on); save();
    /* La ligne reste visible un instant, le temps de voir ce qu'on a coché */
    if (on && S.hide) { line.classList.add("bye"); setTimeout(() => { line.classList.remove("bye"); tidy(); }, 600); }
    JEU.fete(was); sync(); settle(); navigator.vibrate?.(on ? 15 : 0);
    toast(`${el.querySelector("b").textContent} : ${on ? "coché" : "décoché"}.`, "Annuler", () => { S = before; save(); refresh(); });
  } else if (d.set) { S[d.set] = d.val; save(); render(); if (el.closest("#filters")) drawFilters(); }
  else if (d.flip) { S[d.flip] = !S[d.flip]; save(); render(); if (el.closest("#filters")) drawFilters(); }
  else if (d.step) { const was = JEU.etat(); bulk("Étape cochée.", () => setDone(d.step, true)); JEU.fete(was); }
  else if ("catch" in d) bulk("Histoire et boss précédents cochés.", () => backlog().forEach(i => setDone(i.id, true)));
  else if ("stageNext" in d) JEU.suite();
  else if ("reset" in d) { Object.assign(S, { kind: "all", world: "all", now: true }); save(); render(); }
  else if (d.goto) { JEU.aller(d.goto); save(); render(true); }
  else if (d.boss) { JEU.boss(d.boss); save(); render(true); deplie("card-" + d.boss); }
  else if (d.tour) openTour(d.tour, !!d.only);
  else if (d.open) { drawFilters(); show($(d.open)); }
  else if (d.view) openView(JEU.vues(d), Number(d.n || 0));
}
/* Pages d'un guide seulement : l'accueil général a ses propres liens */
if (GUIDE) {
  $("app").addEventListener("click", onClick);
  $("app").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest("g[role=button]")) { e.preventDefault(); onClick(e); } });
  $("filters").addEventListener("click", onClick);
  $("app").addEventListener("input", e => { if (e.target.id === "q") { $("res").innerHTML = touches(results(e.target.value)); tidy(); } });
  $("app").addEventListener("change", e => JEU.change(e.target));
  document.querySelector("nav").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { $("toast").hidden = true; S.tab = b.dataset.tab; save(); render(true); } });
  $("eye").onclick = () => { S.hide = !S.hide; save(); render(); toast(S.hide ? "Éléments cochés masqués." : "Éléments cochés affichés."); };
  /* Même guide ouvert deux fois : on reprend la progression de l'autre page au lieu de l'écraser */
  addEventListener("storage", e => { if (e.key !== GUIDE.cle || !e.newValue) return; const { tab } = S; try { load(JSON.parse(e.newValue)); S.tab = tab; refresh(); } catch { /* illisible : on garde la nôtre */ } });
}
function drawFilters() {
  $("fbody").innerHTML = `<h3>Afficher</h3><div class="wrap">${toggle("now", "Faisable maintenant")}${toggle("hide", "Masquer les cochés")}</div>
    <h3>Type</h3>${chips("kind", JEU.types(), "wrap")}<h3>Monde</h3>${chips("world", [["all", "Tous"], ...JEU.mondes().map(m => [m, JEU.nom(m)])], "wrap")}`;
}

/* Capture introuvable (hors ligne ou retirée du site) : message clair à la place. */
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

/* ---------- Visionneuse : la capture en grand, avec sa légende ------------------------ */
let V = null;                                                               // { l: captures, n: rang }
function openView(l, n) { V = { l, n }; drawView(); show($("view")); }
function drawView() {
  const { l, n } = V, v = l[n];
  $("vimg").src = v.src; $("vimg").alt = touches(v.alt); $("vcap").innerHTML = touches(v.txt);
  $("vloc").hidden = !v.note; $("vloc").textContent = touches(v.note) || "";
  $("vprev").hidden = $("vnext").hidden = l.length < 2;
  $("vprev").disabled = n === 0; $("vnext").disabled = n === l.length - 1;
}
$("vprev").onclick = () => { V.n--; drawView(); };
$("vnext").onclick = () => { V.n++; drawView(); };

/* ---------- Tournée : une fiche à la fois, écran allumé -------------------------------- */
let R = null, lock = null;                                                  // { w: monde, list, n: rang, only: seulement les détours utiles }
async function awake() { try { lock = await navigator.wakeLock?.request("screen"); } catch { /* refusé ou batterie faible : sans gravité */ } }
document.addEventListener("visibilitychange", () => { if (R && document.visibilityState === "visible") awake(); });   // Android le coupe quand on change d'appli
function openTour(w, only) {
  R = { w, list: JEU.liste(w, only), n: 0, only }; awake(); drawTour();
  if (!$("tour").open) show($("tour"));
}
function endTour() { R = null; lock?.release().catch(() => {}); lock = null; render(); bars(true); }
function drawTour() {
  const { w, list, n, only } = R, i = list[n];
  $("tname").innerHTML = glyph(w) + JEU.nom(w); $("tour").style.setProperty("--w", tint(w)); $("tnum").textContent = i ? `${n + 1}/${list.length}` : "";
  $("tfill").style.width = (list.length ? n / list.length * 100 : 100) + "%";
  $("tprev").disabled = n === 0; $("tskip").hidden = $("tdone").hidden = !i;
  $("tbody").scrollTop = 0;
  if (!i) {
    const left = JEU.liste(w).length, [titre, phrase] = JEU.fin(w, left, only);
    const other = JEU.mondes().filter(x => x !== w).map(x => [x, JEU.liste(x).length]).filter(x => x[1]);
    $("tbody").innerHTML = `<div class="end"><h2>${titre}</h2><p class="dim">${phrase}</p>
      ${left ? `<button class="btn main" data-w="${w}">${only ? "Prendre le reste" : "Revoir ce que j'ai passé"}</button>` : ""}${other.slice(0, 5).map(o => `<button class="btn" data-w="${o[0]}">${JEU.nom(o[0])} (${o[1]})</button>`).join("")}<button class="btn" data-close>Fermer</button></div>`;
    return;
  }
  $("tbody").innerHTML = touches(JEU.fiche(i));
  $("tdone").textContent = done(i.id) ? "Déjà coché, décocher" : JEU.verbe(i);
  const nx = list[n + 1] && JEU.vuesDe(list[n + 1])[0]; if (nx) { const p = new Image(); p.referrerPolicy = "no-referrer"; p.src = nx.src; }   // la capture suivante arrive sans attente
}
$("tbody").addEventListener("click", e => {
  const b = e.target.closest("[data-w]"), s = e.target.closest(".slide:not(.ko)");
  if (b) openTour(b.dataset.w); else if (s) openView(JEU.vuesDe(R.list[R.n]), Number(s.dataset.n));
});
$("tprev").onclick = () => { R.n--; drawTour(); };
$("tskip").onclick = () => { R.n++; drawTour(); };
$("tdone").onclick = () => {
  const n = R.n, list = R.list, { id, t } = list[n], was = done(id), before = structuredClone(S), cap = JEU.etat();
  setDone(id, !was); save(); JEU.fete(cap);
  if (!was) {
    /* La suite tient compte de cette trouvaille : on retire ce qui vient d'être coché avec, on ajoute ce qui s'ouvre */
    const seen = list.slice(0, n + 1), next = list.slice(n + 1).filter(i => !done(i.id));
    const fresh = JEU.liste(R.w, R.only).filter(i => !list.includes(i) && JEU.neuf(i));
    R.list = [...seen, ...fresh, ...next]; R.n++; navigator.vibrate?.(20);
  }
  drawTour();
  toast(`${t} : ${was ? "décoché" : "coché"}.`, "Annuler", () => { S = before; save(); if (R) { R.n = n; R.list = list; drawTour(); } else refresh(); });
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
if (GUIDE) swipe($("app"), way => {
  const t = TABS[TABS.indexOf(S.tab) + way]; if (!t) return;                 // pas de boucle aux extrémités
  $("toast").hidden = true; S.tab = t; save(); render(true); slide($("app"), way);
}, ".chips, .shots:has(> :nth-child(2)), input, select, textarea");
/* En tournée : fiche suivante ou précédente, sans rien cocher. Une rangée de plusieurs captures garde son propre glissé. */
swipe($("tbody"), way => { if (!R || R.n + way < 0 || R.n + way > R.list.length) return; R.n += way; drawTour(); slide($("tbody"), way); }, ".slides:has(> :nth-child(2))");
swipe($("view"), way => { if (V && V.l[V.n + way]) { V.n += way; drawView(); slide($("vimg"), way); } }, "button");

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
  const url = location.origin + location.pathname + (GUIDE ? "?jeu=" + GUIDE.id : "");
  try { if (navigator.share) await navigator.share({ title: document.title, url }); else { await navigator.clipboard.writeText(url); $("share").textContent = "Lien copié"; } } catch { /* partage annulé */ }
};

/* ---------- Réglages : sauvegarde ------------------------------------------------------- */
$("gear").onclick = () => show($("set"));
/* Choix de la version : gardé hors de la progression, donc jamais effacé avec elle */
const drawPad = () => document.querySelectorAll("[data-pad]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pad === manette));
document.querySelectorAll("[data-pad]").forEach(b => { b.onclick = () => { manette = b.dataset.pad; ecrire("kh-manette", manette); drawPad(); if (GUIDE) render(); }; });
drawPad();
$("exp").onclick = async () => {
  const txt = JSON.stringify(JEU.exporter());
  $("imp").value = txt;
  try { await navigator.clipboard.writeText(txt); $("exp").textContent = "Copié"; } catch { $("imp").select(); $("exp").textContent = "Copie le texte ci-dessous"; }
  setTimeout(() => { $("exp").textContent = "Copier ma progression"; }, 2500);
};
$("doimp").onclick = () => {
  try {
    const o = JSON.parse($("imp").value);
    if (GUIDE && o.kh) throw "Sauvegarde de tous les jeux : importe-la depuis l'accueil";
    JEU.importer(o); hide(); toast("Progression importée.");
  } catch (e) { $("doimp").textContent = typeof e === "string" ? e : "Texte non reconnu"; setTimeout(() => { $("doimp").textContent = "Importer"; }, 3500); }
};
$("rst").onclick = () => { hide(); bulk("Progression effacée.", () => JEU.effacer()); };

/* ---------- Hors ligne --------------------------------------------------------------------- */
if ("serviceWorker" in navigator && !DISCRET) navigator.serviceWorker.register("sw.js").catch(() => {});
/* Charge chaque capture une par une ; le service worker les garde au passage. Séquentiel, pour ménager les sites sources.
   Les captures déjà gardées par les deux anciennes applis sont reprises telles quelles. */
$("dl").onclick = async () => {
  const b = $("dl");
  if (!navigator.serviceWorker?.controller) { b.textContent = "Recharge la page puis réessaie"; return; }
  b.disabled = true; navigator.storage?.persist?.();                        // évite l'effacement automatique
  const urls = [...new Set(JEU.captures().map(u => u.split("#")[0]))], c = await caches.open("kh-img");
  let ko = 0;
  for (let n = 0; n < urls.length; n++) {
    const u = urls[n]; b.textContent = `Téléchargement ${n + 1}/${urls.length}`;
    const ok = await new Promise(r => { const im = new Image(); im.referrerPolicy = "no-referrer"; im.onload = () => r(true); im.onerror = () => r(false); im.src = u; });
    if (!ok) { ko++; for (const k of await caches.keys()) if (k.endsWith("-img")) await (await caches.open(k)).delete(u); }   // ne garde pas une réponse en erreur
    /* Une capture déjà en mémoire ne repasse pas par le service worker : on l'ajoute ici */
    else if (!await caches.match(u)) { try { await c.put(u, await fetch(u, { mode: "no-cors", referrerPolicy: "no-referrer" })); } catch { ko++; } }
  }
  b.disabled = false; b.textContent = ko ? `${ko} non gardée(s) : réessaie, hors navigation privée` : "Toutes les captures sont prêtes";
};

/* ---------- Départ : appelé à la fin du jeu.js de chaque guide -------------------------------- */
function demarrer() {
  for (const [t, p] of Object.entries(GUIDE.onglets)) document.querySelector(`nav [data-tab=${t}] path`).setAttribute("d", p);
  $("src").innerHTML = GUIDE.sources;
  /* Sauvegarde illisible : on repart de zéro, mais on la met de côté avant qu'une coche ne l'écrase */
  const o = lire(GUIDE.cle), brut = JSON.stringify(o); if (o) try { load(o); } catch { ecrire(GUIDE.cle + "-secours", JSON.parse(brut)); }
  render();
}
