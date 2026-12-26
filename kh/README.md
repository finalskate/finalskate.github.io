# Guide Kingdom Hearts

Tous les guides dans une seule application, pour téléphone, installable et utilisable hors ligne. Aucune compilation : GitHub Pages sert les fichiers tels quels.

| Fichier | Rôle |
|---|---|
| `jeux.js` | Liste des jeux. C'est ici qu'on déclare un nouveau guide |
| `demarre.js` | Choisit quoi ouvrir et ne charge que ce guide |
| `moteur.js` | Tout ce qui est commun : coches, tournées, captures, gestes, sauvegarde |
| `commun.css` | Styles communs |
| `accueil.js`, `accueil.css` | Accueil avec tous les jeux |
| `films.js` | Histoires des films, lues depuis l'accueil |
| `sw.js` | Fonctionnement hors ligne |
| `legendes.css` | Captures légendées et avertissements, importé par `com/`, `kh2/` et `bbs/` |
| `kh1/`, `com/`, `kh2/`, `bbs/` | Un dossier par jeu |

Dans chaque dossier de jeu :

| Fichier | Rôle |
|---|---|
| `data.js` | Tout le contenu. Seul fichier à modifier pour corriger un texte |
| `jeu.js` | Règles propres au jeu et dessin de son accueil |
| `style.css` | Couleurs et formes propres au jeu |
| `icone.png` | Son médaillon |

La progression reste sur chaque téléphone. Elle est rangée sous `kh15-guide-v2` (KH1), `khcom-guide-v1` (Chain of Memories), `kh2-guide-v1` (KH2) et `bbs-guide-v1` (Birth by Sleep) : ne jamais renommer ces emplacements, sinon les coches sont perdues.

Les captures ne sont pas copiées ici : elles s'affichent depuis leurs sites, cités dans les réglages de chaque guide, et sont gardées dans le cache du téléphone. Projet non officiel ; Kingdom Hearts appartient à Square Enix et Disney.

Police des titres : Philosopher (licence SIL OFL), fichier `titre.woff2`. Vitrail, Manoir, Éclaireuse, symboles et icônes : dessins originaux.
