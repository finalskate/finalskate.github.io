/* ============================================================================
   jeux.js — la liste des jeux, dans l'ordre de sortie
   Lue par l'accueil, par demarre.js et par le service worker.

   Ajouter un guide :
   1. créer un dossier (par exemple kh2/) avec data.js, jeu.js, style.css et icone.png ;
   2. compléter la ligne du jeu ci-dessous avec `id` (nom du dossier), `court`, `cle`
      (emplacement de la sauvegarde), `fond`, `teinte`, `onglets` et `sources`.
      Dans les textes, écrire les boutons comme sur PlayStation : moteur.js les traduit pour la Switch.
      Un film se déclare avec `film` : son histoire est dans films.js, sous ce nom.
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
  { id: "kh2", titre: "Kingdom Hearts II Final Mix", court: "Kingdom Hearts II", ou: "Compilation 2.5", cle: "kh2-guide-v1", fond: "#1f1219", teinte: "#ff8a4c",
    onglets: { home: "M9 21V8l3-5 3 5v13zM5 21h14M12 10v3l2 1", gear: "M12 3c3 2 5 2.500 8 2.500 0 8-2 12.500-8 15.500-6-3-8-7.500-8-15.500 3 0 5-.5 8-2.500zM12 7v9M8.500 11h7" },
    sources: `Captures affichées depuis <a href="https://www.gamerguides.com/kingdom-hearts-hd-25-remix/guide/kingdom-hearts-ii-final-mix" target="_blank" rel="noopener">Gamer Guides</a> (version HD). Parcours, noms français, récompenses et synthèse : <a href="https://www.khdestiny.fr/kingdom-hearts-ii-final-mix-hd-2-5-remix-solution.html" target="_blank" rel="noopener">KHDestiny</a>. Pièces de puzzle et mobilité recoupées avec le guide de Thundaka, sur <a href="https://www.supercheats.com/playstation2/walkthroughs/kingdomheartsiifinalmix-walkthrough06.txt" target="_blank" rel="noopener">SuperCheats</a>. Compétences par niveau et petits boulots : <a href="https://www.khguides.com/kh2/combat/abilities/dream-weapon-selection/" target="_blank" rel="noopener">KHGuides</a>. Ce qui est faisable à chaque visite est recoupé avec <a href="https://www.khwiki.com/Puzzle" target="_blank" rel="noopener">KH Wiki</a>, <a href="https://www.khdatabase.com/Walkthrough:Kingdom_Hearts_II/Puzzle_Piece_Locations" target="_blank" rel="noopener">KH Database</a> et <a href="https://underbuffed.com/kingdom-hearts-2/puzzle-pieces/" target="_blank" rel="noopener">Underbuffed</a>.` },
  /* Pas encore de guide : affichés à leur place, sans lien */
  { titre: "358/2 Days", ou: "Compilation 1.5", film: "days" },
  { id: "bbs", titre: "Birth by Sleep Final Mix", court: "Birth by Sleep", ou: "Compilation 2.5", cle: "bbs-guide-v1", fond: "#0e1828", teinte: "#6fb7ff",
    onglets: { home: "M12 2l2.400 6.200L21 8.500l-5 4.300 1.600 6.700L12 16l-5.600 3.500L8 12.800 3 8.500l6.600-.3z", gear: "M12 3c3 2 5 2.500 8 2.500 0 8-2 12.500-8 15.500-6-3-8-7.500-8-15.500 3 0 5-.5 8-2.500zM12 7v9M8.500 11h7" },
    sources: `Captures affichées depuis <a href="https://www.gamerguides.com/kingdom-hearts-hd-25-remix/guide/birth-by-sleep-final-mix" target="_blank" rel="noopener">Gamer Guides</a> (version HD). Parcours, noms français, trésors, mixage et Arène : <a href="https://www.khdestiny.fr/kingdom-hearts-birth-by-sleep-final-mix-hd-2-5-remix-solution.html" target="_blank" rel="noopener">KHDestiny</a>. Coffres, boss, missions et épisode secret recoupés avec le <a href="https://www.khwiki.com/Kingdom_Hearts_Birth_by_Sleep" target="_blank" rel="noopener">Wiki KH</a> et <a href="https://strategywiki.org/wiki/Kingdom_Hearts:_Birth_by_Sleep/Secret_Episode" target="_blank" rel="noopener">StrategyWiki</a>.` },
  { titre: "Re:coded", ou: "Compilation 2.5", film: "coded" },
  { titre: "Dream Drop Distance HD", ou: "Compilation 2.8" },
  { titre: "0.2 Birth by Sleep", ou: "Compilation 2.8" },
  { titre: "χ Back Cover", ou: "Compilation 2.8", film: "back" },
  { titre: "Kingdom Hearts III et Re Mind", ou: "Jeu seul" }
];
const PRETS = JEUX.filter(j => j.id);
