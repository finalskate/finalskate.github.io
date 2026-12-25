/* ============================================================================
   jeux.js — la liste des jeux, dans l'ordre de sortie
   Lue par l'accueil, par demarre.js et par le service worker.

   Ajouter un guide :
   1. créer un dossier (par exemple kh2/) avec data.js, jeu.js, style.css et icone.png ;
   2. compléter la ligne du jeu ci-dessous avec `id` (nom du dossier), `court`, `cle`
      (emplacement de la sauvegarde), `fond`, `teinte`, `onglets` et `sources`.
   Le reste suit : accueil, hors ligne, sauvegarde globale.
   ⚠ Ne jamais changer une `cle` : la progression des joueurs y est rangée.
   ========================================================================== */
"use strict";
const JEUX = [
  { id: "kh1", titre: "Kingdom Hearts Final Mix", court: "Kingdom Hearts", ou: "Compilation 1.5", cle: "kh15-guide-v2", fond: "#0a0f2c", teinte: "#2fc4d2",
    /* Dessins des onglets Accueil et Équiper, les trois autres sont communs */
    onglets: { home: "M12 3v18M3 12h18M12 12 5.6 5.600M12 12l6.400-6.400M12 12l-6.4 6.400M12 12l6.4 6.400M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", gear: "M12 3c3 2 5 2.5 8 2.5 0 8-2 12.500-8 15.500-6-3-8-7.500-8-15.5 3 0 5-.500 8-2.500zM12 7v9M8.5 11h7" },
    sources: `Captures affichées depuis <a href="https://www.destinyislands.com/kh-fm/collectables/" target="_blank" rel="noopener">Destiny Islands</a>, <a href="https://universalsoluce.com/18/kh/guide" target="_blank" rel="noopener">Universal Soluce</a> (Bolets blancs) et <a href="https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide" target="_blank" rel="noopener">Gamer Guides</a> (version HD : boss, Forêt des Rêves Bleus, Surf). Détails du Surf et des lianes : Universal Soluce. Noms, recettes et soluce vérifiés sur <a href="https://www.khdestiny.fr/kingdom-hearts-final-mix-hd-1-5-remix-solution.html" target="_blank" rel="noopener">KHDestiny</a>.` },
  { id: "com", titre: "Re:Chain of Memories", court: "Chain of Memories", ou: "Compilation 1.5", cle: "khcom-guide-v1", fond: "#17111f", teinte: "#f2a33c",
    onglets: { home: "M7 21V9l5-6 5 6v12zM4 21h16M10 13h4M10 17h4", gear: "M5 21V4l3.500 3L12 3l3.500 4L19 4v17zM12 11v6M9 14h6" },
    sources: `Captures affichées depuis <a href="https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-re-chain-of-memories" target="_blank" rel="noopener">Gamer Guides</a> (version HD). Noms français, portes, cartes et soluce : <a href="https://www.khdestiny.fr/kingdom-hearts-re-chain-of-memories-hd-1-5-remix-solution.html" target="_blank" rel="noopener">KHDestiny</a>. Portes, niveaux et taux recoupés avec le <a href="https://www.khwiki.com/Map_Card" target="_blank" rel="noopener">Wiki KH</a> et le <a href="https://khspeedruns.fandom.com/" target="_blank" rel="noopener">Wiki KH Speedruns</a> ; vie des boss : <a href="https://www.destinyislands.com/re-com/bestiary/bosses/" target="_blank" rel="noopener">Destiny Islands</a>.` },
  /* Pas encore de guide : affichés à leur place, sans lien */
  { titre: "Kingdom Hearts II Final Mix", ou: "Compilation 2.5" },
  { titre: "358/2 Days", ou: "Compilation 1.5", film: 1 },
  { titre: "Birth by Sleep Final Mix", ou: "Compilation 2.5" },
  { titre: "Re:coded", ou: "Compilation 2.5", film: 1 },
  { titre: "Dream Drop Distance HD", ou: "Compilation 2.8" },
  { titre: "0.2 Birth by Sleep", ou: "Compilation 2.8" },
  { titre: "χ Back Cover", ou: "Compilation 2.8", film: 1 },
  { titre: "Kingdom Hearts III et Re Mind", ou: "Jeu seul" }
];
const PRETS = JEUX.filter(j => j.id);
