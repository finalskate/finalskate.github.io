/* ============================================================================
   accueil.js — tous les jeux, avec la progression de chacun
   Les pourcentages viennent du résumé que chaque guide écrit en se dessinant
   (« kh-resume ») : l'accueil n'a donc aucun guide à charger pour s'afficher.
   ========================================================================== */
"use strict";
function accueil() {
  const resume = lire("kh-resume") || {}, dernier = lire("kh-dernier");
  $("app").innerHTML = `<ol class="route">` + JEUX.map(j => {
    /* Film : son histoire se déplie sur place. La mise en garde passe avant le récit. */
    if (j.film) { const f = FILMS[j.film]; return `<li><details class="film" id="film-${j.film}"><summary class="plus"><i></i><span class="g"><b>${j.titre}</b><small>Film, ${j.ou.toLowerCase()}</small><em>Lire l'histoire, ${f.duree}</em></span></summary>
      <div class="recit"><p class="quand">${f.quand}</p>${f.texte.map(([t, l]) => `<h3>${t}</h3>${l.map(p => `<p>${p}</p>`).join("")}`).join("")}<h3>À retenir pour la suite</h3><ul>${f.suite.map(p => `<li>${p}</li>`).join("")}</ul></div></details></li>`; }
    if (!j.id) return `<li><div class="plus"><i></i><span><b>${j.titre}</b><small>${j.ou}, guide à venir</small></span></div></li>`;
    const r = resume[j.id], ici = j.id === dernier, commence = !!lire(j.cle);
    return `<li class="pret"><a class="jeu${ici ? " ici" : ""}" href="./?jeu=${j.id}" style="--t:${j.teinte};--p:${r?.pc || 0}"><span class="medal"><img src="${j.id}/icone.png" alt="" width="54" height="54"></span>
      <span class="g"><b>${j.titre}</b><small>${commence && r ? r.ou : j.ou}</small><em>${commence ? `${ici ? "Continuer" : "Reprendre"}${r ? `, ${r.pc} %` : ""}` : "Commencer"}</em></span></a></li>`;
  }).join("") + `</ol>`;
}
/* Sauvegarde venue d'une ancienne appli, sans résumé : on ouvre ce guide une fois en coulisses pour le calculer */
function rattrape() {
  const r = lire("kh-resume") || {};
  PRETS.filter(j => lire(j.cle) && !r[j.id]).forEach(j => { const f = document.createElement("iframe"); f.hidden = true; f.src = `./?jeu=${j.id}&discret`; f.onload = () => setTimeout(() => f.remove(), 4000); document.body.append(f); });
}
addEventListener("storage", e => { if (e.key === "kh-resume") accueil(); });
addEventListener("pageshow", e => { if (e.persisted) accueil(); });          // retour depuis un guide

/* Sauvegarde de tous les jeux d'un coup, pour changer de téléphone */
const JEU = {
  exporter: () => ({ kh: 1, jeux: Object.fromEntries(PRETS.map(j => [j.id, lire(j.cle)]).filter(x => x[1])) }),
  importer(o) {
    const l = o.kh === 1 && o.jeux ? PRETS.filter(j => o.jeux[j.id]?.done && typeof o.jeux[j.id].done === "object") : [];
    if (!l.length) throw o.kh15 || o.khcom ? "Sauvegarde d'un seul jeu : importe-la depuis son guide" : 0;
    l.forEach(j => ecrire(j.cle, o.jeux[j.id])); localStorage.removeItem("kh-resume"); accueil(); rattrape();
  }
};
$("sauv").textContent = "La progression de tous les jeux, en un seul texte à recopier sur un autre appareil.";
$("src").textContent = "Les sources de chaque guide sont dans ses propres réglages.";
accueil(); rattrape();
/* « ?film=days » : lien venu d'un guide, ouvre directement le récit */
const voulu = $("film-" + demande.get("film")); if (voulu) { voulu.open = true; voulu.scrollIntoView(); }
