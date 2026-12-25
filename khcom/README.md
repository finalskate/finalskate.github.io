# Guide KH Re:Chain of Memories

Guide complet des deux histoires (Sora, puis Riku), pour téléphone, installable et utilisable hors ligne. Aucune compilation : GitHub Pages sert les fichiers tels quels.

| Fichier | Rôle |
|---|---|
| `data.js` | Tout le contenu. Seul fichier à modifier pour corriger un texte, une porte ou une capture |
| `app.js` | Affichage, ordre des mondes, tournées, recherche, sauvegarde |
| `sw.js` | Fonctionnement hors ligne |
| `index.html` | Structure et styles |

**À savoir avant de modifier :** dans ce jeu, les portes dépendent du palier (`FLOORS`) et l'histoire dépend du monde (`STORY`). Le joueur choisit quel monde poser sur quel palier, et `app.js` assemble les deux.

Dans `FLOORS`, une porte s'écrit ainsi : `R` rouge, `V` verte, `B` bleue ; `>=5`, `<=3`, `=9` pour une carte ; `T15` pour un total. Exemple : `"R=9 V=9"`.

Les captures ne sont pas copiées ici : elles s'affichent depuis Gamer Guides et sont gardées dans le cache du téléphone. La progression reste sur chaque téléphone.

Sources : KHDestiny (FR), Wiki KH, Wiki KH Speedruns, Gamer Guides et Destiny Islands (EN). Projet non officiel ; Kingdom Hearts appartient à Square Enix et Disney.

Police des titres : Philosopher (licence SIL OFL), fichier `titre.woff2`. Manoir, cartes, symboles et icône : dessins originaux.
