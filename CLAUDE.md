# Guides Kingdom Hearts

PWA statique sans compilation, dans `kh/`, servie par GitHub Pages depuis `main` : <https://finalskate.github.io/kh>.
Tout ce qui est poussé sur `main` est mis en ligne par `.github/workflows/tests.yml` si tous les tests passent (environ deux minutes) ; sinon, la version précédente reste. Le workflow ne publie que `index.html`, `kh/`, `kh15/` et `khcom/`. Montrer le résultat avant de commiter.

À lire d'abord : `kh/README.md`, puis les en-têtes de `kh/jeux.js`, `kh/moteur.js` et `kh/demarre.js`. `kh/kh2/` est le modèle pour tout nouveau guide.

## Contenu

- Exhaustif : aucun détail manquant, parcours clair étape par étape.
- Phrases complètes, jamais coupées ni télégraphiques.
- Une légende sous chaque image, vérifiée en regardant l'image.
- Les avertissements viennent AVANT l'action concernée.
- Noms français officiels. Sources : KHDestiny (toute la soluce) et Gamer Guides.
- Ne rien inventer : si les sources se contredisent, le signaler.
- Pas de spoiler sur les jeux suivants sans prévenir.

## Technique

- Ne jamais renommer les clés de sauvegarde : `kh15-guide-v2`, `khcom-guide-v1`, `kh2-guide-v1`, `bbs-guide-v1`.
- Ne jamais changer un id déjà publié, sinon les coches sont perdues.
- Tous les id sont écrits en dur dans `data.js` : on peut insérer ou déplacer un élément, avec un id neuf, jamais réutilisé même après un retrait. Le calcul par rang qui reste dans les `jeu.js` ne sert qu'aux anciens `data.js` en cache.
- ⚠ Le RANG des visites de KH1 et KH2 (`STAGES`) est sauvegardé : ne rien y insérer, retirer ni déplacer, seulement ajouter à la fin.
- Birth by Sleep n'a pas cette limite : son étape en cours est sauvegardée par son id (`ETAPES`).
- `kh15/` et `khcom/` ne sont que des redirections : ne pas les supprimer.
- Images affichées depuis leur site, jamais copiées dans le dépôt. Un nouveau site d'images se déclare à deux endroits : la CSP de `kh/index.html` et `SITES` dans `kh/sw.js`.
- Écrire les boutons comme sur PlayStation : `moteur.js` les traduit pour la Switch. ◯ et ✗ ne sont pas des boutons. Texte sur les trophées entre `<ps>` et `</ps>`.
- Code commenté en français.

## Tests avant publication

`node --check` sur chaque `.js` modifié, puis, dans `tests/` (`npm install` la première fois) :

- `npm test` : tous les guides à 390 et 340 px, débordements, erreurs console, légendes, sauvegarde, hors ligne, et comparaison avec l'état publié.
- `npm run reference -- kh2` : enregistre le nouvel état d'un guide modifié exprès. Ne jamais le faire pour un guide qu'on ne voulait pas toucher.

## État

- Faits : KH1, Chain of Memories, KH2, Birth by Sleep Final Mix, résumés des trois films.
- KH1 peut être retravaillé, mais Brendan a de vraies coches sur KH1 et un peu sur Chain of Memories : elles doivent toujours survivre.
- Prochain guide : seulement quand Brendan le demande.
