/* ============================================================================
   data.js — TOUT LE CONTENU DU GUIDE (aucune logique ici)
   Pour corriger un texte ou une image, c'est le seul fichier à modifier.

   Sources recoupées en décembre 2026 (version Final Mix / HD 1.5 ReMIX) :
   - KHDestiny (FR)      : noms français, recettes, statistiques, soluce, boss
   - Destiny Islands (EN): emplacements et captures d'écran fléchées

   Champ `st` = étape de l'histoire à partir de laquelle l'objet est accessible.
   Il correspond à l'index dans STAGES. `y: 1` = Marque Trio jaune requise en plus.
   ========================================================================== */

/* Étapes proposées dans le sélecteur « Où en es-tu ? » */
const STAGES = [
  "Atlantica — en cours",
  "Atlantica terminée → Ville d'Halloween",
  "Halloween terminée → Pays Imaginaire",
  "Pays Imaginaire terminé → Forteresse Oubliée",
  "Riku battu → retour Ville de Traverse",
  "Serrure de la Forteresse scellée → Fin du Monde"
];

/* Bases d'adresses : évite de répéter 90 fois la même longue URL */
const DI = "https://www.destinyislands.com/images/games/kingdom-hearts/";
const T = f => DI + "trinity-marks/" + f + ".jpg";
const D = f => DI + "dalmatians/" + f + ".jpg";
const KHD = "https://www.khdestiny.fr/kingdom-hearts-final-mix-hd-1-5-remix-";

/* ---------------------------------------------------------------------------
   1. MARQUES TRIO (46) — c = couleur, img = capture(s)
   ------------------------------------------------------------------------- */
const TRIO = [
  { w: "Ville de Traverse", items: [
    { id: "t01", c: "bleu", st: 0, t: "Premier Quartier, café", d: "Devant les tables. Donne une carte postale.", img: [T("01-kh1-5-blue-first-district-cafe")] },
    { id: "t02", c: "bleu", st: 0, t: "Premier Quartier, sortie du monde", d: "Près de la grande porte. 120 munnies.", img: [T("02-kh1-5-blue-first-district-near-the-world-exit")] },
    { id: "t03", c: "bleu", st: 0, t: "Troisième Quartier", d: "Derrière la fontaine. Pavillon et munnies.", img: [T("03-kh1-5-blue-third-district-behind-the-fountain")] },
    { id: "t04", c: "bleu", st: 0, t: "Manoir de Merlin (intérieur)", d: "Près du point de sauvegarde. Mégaéther.", img: [T("04-kh1-5-blue-magicians-study-near-the-save-point")] },
    { id: "t05", c: "rouge", st: 0, t: "Premier Quartier, derrière la boutique d'objets", d: "Sur la palissade en bois. Ouvre l'accès aux Dalmatiens 4-6.", img: [T("05-kh1-5-red-first-district-on-a-wooden-barricade")] },
    { id: "t06", c: "rouge", st: 0, t: "Ruelle, devant la grille", d: "Dans l'eau. Ouvre la Grotte Secrète.", img: [T("06-kh1-5-red-alleyway-in-the-water-near-the-grate")] },
    { id: "t07", c: "rouge", st: 0, t: "Deuxième Quartier, toit de la boutique de gadgets", d: "Sur les planches. Ouvre l'accès à la cloche.", img: [T("07-kh1-5-red-second-district-on-some-wooden-planks")] },
    { id: "t08", c: "vert", st: 0, t: "Boutique d'accessoires", d: "Au centre de la pièce. Fait descendre l'échelle de l'Atelier des Mogs.", img: [T("08-kh1-5-green-accessory-shop-on-the-floor")] },
    { id: "t09", c: "jaune", st: 3, y: 1, t: "Manoir aux hiboux, derrière la maison", d: "Près des caisses. Donne un Bonus PC.", img: [T("09-kh1-5-yellow-mystical-house-behind-the-house")] },
    { id: "t10", c: "blanc", st: 4, t: "Grotte Secrète", d: "Au sol, là où Léon s'entraînait. Orichalque.", img: [T("10-kh1-5-white-secret-waterway-on-the-ground")] }
  ]},
  { w: "Pays des Merveilles", items: [
    { id: "t11", c: "bleu", st: 0, t: "Forêt des lotus, côté est", d: "Dans le renfoncement aux champignons jaunes.", img: [T("11-kh1-5-blue-lotus-forest-in-a-semienclosed-area")] },
    { id: "t12", c: "bleu", st: 0, t: "Forêt des lotus, zone cachée à l'ouest", d: "Accessible après le procès d'Alice.", img: [T("12-kh1-5-blue-lotus-forest-in-a-hidden-area-to-the-west")] },
    { id: "t13", c: "vert", st: 0, t: "Terrier", d: "Près du point de sauvegarde. Élixir.", img: [T("13-kh1-5-green-rabbit-hole-near-the-save-point")] },
    { id: "t14", c: "vert", st: 0, t: "Pièce mystérieuse", d: "Dans la cheminée, pièce à l'endroit. Bout de mithril.", img: [T("14-kh1-5-green-bizarre-room-upright-inside-the-fireplace")] },
    { id: "t15", c: "blanc", st: 4, t: "Forêt des lotus, zone fermée", d: "Passe par le tableau de la Pièce mystérieuse renversée. Donne la Keyblade As de cœur !", img: [T("15-kh1-5-white-lotus-forest-in-the-enclosed-area")] }
  ]},
  { w: "Colisée de l'Olympe", items: [
    { id: "t16", c: "bleu", st: 0, t: "Entrée, statue ouest", d: "Bout de mithril.", img: [T("16-kh1-5-blue-coliseum-gates-in-front-of-the-western-gladiator-statue-1")] },
    { id: "t17", c: "bleu", st: 0, t: "Entrée, statue est", d: "Fait apparaître les Dalmatiens 22-24.", img: [T("17-kh1-5-blue-coliseum-gates-in-front-of-the-eastern-gladiator-statue-2")] },
    { id: "t18", c: "vert", st: 0, t: "Entrée, coin sud-ouest", d: "Entre les deux braseros. Mithril.", img: [T("18-kh1-5-green-coliseum-gates-in-the-southwestern-corner")] },
    { id: "t19", c: "jaune", st: 3, y: 1, t: "Hall, gros bloc de pierre", d: "Révèle la Serrure du Colisée : à ne pas oublier pour la fin secrète.", img: [T("19-kh1-5-yellow-lobby-in-front-of-the-massive-stone-block")] },
    { id: "t20", c: "blanc", st: 4, t: "Entrée, au centre", d: "Sceptre Masse fatale pour Donald.", img: [T("20-kh1-5-white-coliseum-gates-in-the-center-of-the-area")] }
  ]},
  { w: "Jungle Profonde", items: [
    { id: "t21", c: "bleu", st: 0, t: "Campement", d: "Près de la table de laboratoire. Fait apparaître les Dalmatiens 34-36.", img: [T("21-kh1-5-blue-camp-near-the-table-of-lab-equipment")] },
    { id: "t22", c: "bleu", st: 0, t: "Zone d'escalade sous la cabane", d: "Juste devant la sortie vers la cabane.", img: [T("22-kh1-5-blue-climbing-trees-directly-in-front-of-the-exit")] },
    { id: "t23", c: "vert", st: 0, t: "Cime des arbres", d: "Au centre, la marque se confond avec le décor.", img: [T("23-kh1-5-green-treetop-in-the-center-of-the-area")] },
    { id: "t24", c: "blanc", st: 4, t: "Grotte de la Serrure", d: "Derrière la grotte de la cascade. Orichalque.", img: [T("24-kh1-5-white-waterfall-cavern-on-the-ground")] }
  ]},
  { w: "Agrabah", items: [
    { id: "t25", c: "bleu", st: 0, t: "Bazar", d: "Au sol, au centre. Mégaéther.", img: [T("25-kh1-5-blue-bazaar-on-the-ground-in-the-center-of-the-area")] },
    { id: "t26", c: "bleu", st: 0, t: "Caverne, sous-sol sombre", d: "Plate-forme où se rejoignent trois escaliers.", img: [T("26-kh1-5-blue-cave-of-wonders-dark-cavern-on-the-platform")] },
    { id: "t27", c: "rouge", st: 0, t: "Caverne, Salle du trésor", d: "Devant la statue ouest. Bout de mithril et munnies.", img: [T("27-kh1-5-red-cave-of-wonders-treasure-room-on-the-ground")] },
    { id: "t28", c: "vert", st: 0, t: "Entrepôt", d: "Au fond de la pièce. Bonus PC.", img: [T("28-kh1-5-green-storage-room-on-the-floor")] },
    { id: "t29", c: "jaune", st: 3, y: 1, t: "Caverne, Salle principale", d: "Pousse la statue. Ouvre la route des Dalmatiens 46-48.", img: [T("29-kh1-5-yellow-cave-of-wonders-hall-in-front-of-a-statue")] },
    { id: "t30", c: "blanc", st: 4, t: "Caverne, Entrée", d: "Juste devant l'entrée, à gauche. Ceinture d'Ifrit.", img: [T("30-kh1-5-white-cave-of-wonders-entrance-just-in-front-of-the-entrance")] }
  ]},
  { w: "Monstro", items: [
    { id: "t31", c: "bleu", st: 0, t: "Bouche", d: "Plate-forme en bois au nord-est, quand l'eau a baissé.", img: [T("31-kh1-5-blue-mouth-on-a-wooden-platform-to-the-northeast")] },
    { id: "t32", c: "bleu", st: 0, t: "Gorge", d: "Au centre du niveau le plus bas.", img: [T("32-kh1-5-blue-throat-in-the-center-of-the-ground-floor")] },
    { id: "t33", c: "bleu", st: 0, t: "Ventre 5", d: "Au centre, au sol. Pavillon et munnies.", img: [T("33-kh1-5-blue-chamber-5-in-the-center-of-the-ground-floor")] },
    { id: "t34", c: "vert", st: 0, t: "Bouche, toit du bateau de Geppetto", d: "Super Saut nécessaire. Bout de mithril.", img: [T("34-kh1-5-green-mouth-on-the-roof-of-gepettos-ships-cabin")] },
    { id: "t35", c: "blanc", st: 4, t: "Ventre 6", d: "À une extrémité, près de l'accès haut vers le Ventre 5. Matière noire.", img: [T("35-kh1-5-white-chamber-6-at-one-end-of-the-chamber")] }
  ]},
  { w: "Atlantica", items: [
    { id: "t36", c: "blanc", st: 4, t: "Chemin du palais de Triton", d: "Sous le coquillage violet géant. Orichalque. Impossible à ta première visite.", img: [T("36-kh1-5-white-tritons-palace-on-the-walkway")] }
  ]},
  { w: "Ville d'Halloween", items: [
    { id: "t37", c: "rouge", st: 1, t: "Pied du manoir d'Oogie", d: "Sur l'arche en pierre, près de la rivière. En Final Mix, elle n'est plus manquable.", img: [T("37-kh1-5-red-oogies-manor-on-the-stone-archway")] },
    { id: "t38", c: "blanc", st: 4, t: "Colline aux citrouilles", d: "Au sol, à côté de la colline. Dalmatiens 67-69.", img: [T("38-kh1-5-white-moonlight-hill-on-the-ground")] }
  ]},
  { w: "Pays Imaginaire", items: [
    { id: "t39", c: "vert", st: 2, t: "Cabine", d: "Au centre. Obligatoire : ouvre l'accès à la Cabine du Capitaine.", img: [T("39-kh1-5-green-ship-cabin-in-the-center-of-the-room")] },
    { id: "t40", c: "jaune", st: 3, y: 1, t: "Cale", d: "Porte de la pièce ouest. Derrière : Rafale +, Dalmatiens 85-87, Orichalque, Matière noire.", img: [T("40-kh1-5-yellow-ship-hold-in-front-of-the-door-to-the-western-room")] },
    { id: "t41", c: "blanc", st: 4, t: "Pont du bateau", d: "Près du gouvernail. Dalmatiens 43-45.", img: [T("41-kh1-5-white-pirate-ship-on-the-floor-near-the-steering-wheel")] }
  ]},
  { w: "Forteresse Oubliée", items: [
    { id: "t42", c: "bleu", st: 3, t: "Rempart de l'emblème", d: "Après le grand élévateur. Mégalixir et deux Pavillons.", img: [T("42-kh1-5-blue-great-crest-on-the-ground")] },
    { id: "t43", c: "bleu", st: 3, t: "Cellule (sous-sols)", d: "Près du chandelier. Reviens-y avec Donald et Dingo.", img: [T("43-kh1-5-blue-dungeon-near-the-candelabra")] },
    { id: "t44", c: "rouge", st: 3, t: "Hall, étage", d: "Devant la statue. Obligatoire : donne un bout d'emblème.", img: [T("44-kh1-5-red-entrance-hall-in-front-of-the-tusked-statue")] },
    { id: "t45", c: "vert", st: 3, t: "Salle de lecture, étage", d: "Près du bureau. Donne le livre Azar volume 3.", img: [T("45-kh1-5-green-library-on-the-second-floor")] },
    { id: "t46", c: "blanc", st: 4, t: "Chutes montantes", d: "Dans la petite fontaine où Riku a pris la Keyblade.", img: [T("46-kh1-5-white-rising-falls-on-the-platform")] }
  ]}
];

/* ---------------------------------------------------------------------------
   2. DALMATIENS (33 coffres × 3) — plusieurs images = étapes dans l'ordre
   ------------------------------------------------------------------------- */
const DALM = [
  { w: "Ville de Traverse", items: [
    { id: "d01", n: "1-3", st: 1, t: "Îlot derrière le Manoir aux hiboux", d: "Super Nage (gagnée contre Ursula) ou Vol Plané.", img: [D("03-kh-final-mix-1-3-traverse-town-mystical-house")] },
    { id: "d04", n: "4-6", st: 0, t: "Ruelle", d: "Active la Trio rouge derrière la boutique d'objets, puis ouvre le coffre près des caisses.", img: [D("04-kh-final-mix-4-6-traverse-town-alleyway-1"), D("05-kh-final-mix-4-6-traverse-town-alleyway-2")] },
    { id: "d07", n: "7-9", st: 0, t: "Atelier des Mogs", d: "Coffre de gauche, sur la table du fond (Trio verte pour monter).", img: [D("06-kh-final-mix-7-9-traverse-town-item-workshop")] },
    { id: "d10", n: "10-12", st: 0, t: "Grotte Secrète", d: "Dans l'escalier qui monte chez Merlin.", img: [D("07-kh-final-mix-10-12-traverse-town-secret-waterway")] }
  ]},
  { w: "Pays des Merveilles", items: [
    { id: "d13", n: "13-15", st: 0, t: "Jardin royal", d: "Après le procès, passe par la zone cachée à l'ouest de la Forêt des lotus. Coffre sur la haie.", img: [D("08-kh-final-mix-13-15-wonderland-queens-castle"), D("09-kh-final-mix-13-15-wonderland-queens-castle-open-the-chest")] },
    { id: "d16", n: "16-18", st: 0, t: "Forêt des lotus", d: "Sur une corniche au centre de la zone.", img: [D("10-kh-final-mix-16-18-wonderland-lotus-forest")] },
    { id: "d19", n: "19-21", st: 3, t: "Jardin privé", d: "Plane jusqu'au passage en hauteur au sud-ouest de la forêt, puis coffre est sur la haie sud.", img: [D("11-kh-final-mix-19-21-wonderland-tea-party-garden"), D("12-kh-final-mix-19-21-wonderland-tea-party-garden-open-the-eastern-chest")] },
    { id: "d58", n: "58-60", st: 4, t: "Forêt des lotus, zone fermée", d: "Entre par le tableau de la Pièce mystérieuse, puis lance Foudre sur les clochettes. À faire avec la Trio blanche juste à côté.", img: [D("29-kh-final-mix-58-60-wonderland-lotus-forest"), D("30-kh-final-mix-58-60-wonderland-lotus-forest-cast-thunder-on-the-pink-flowers")] }
  ]},
  { w: "Colisée de l'Olympe", items: [
    { id: "d22", n: "22-24", st: 0, t: "Entrée du Colisée", d: "Trio bleue devant la statue est.", img: [D("13-kh-final-mix-22-24-olympus-coliseum-gates")] }
  ]},
  { w: "Jungle Profonde", items: [
    { id: "d25", n: "25-27", st: 0, t: "Marais aux hippopotames", d: "Au bout du marais, en sautant sur les hippopotames.", img: [D("14-kh-final-mix-25-27-deep-jungle-hippos-lagoon")] },
    { id: "d28", n: "28-30", st: 0, t: "Jungle de lianes Nord", d: "En haut d'un arbre, près de l'accès à la première zone de lianes.", img: [D("15-kh-final-mix-28-30-deep-jungle-vines")] },
    { id: "d31", n: "31-33", st: 0, t: "Grotte de la cascade", d: "Une corniche au-dessus de celle du Bout de mithril.", img: [D("16-kh-final-mix-31-33-deep-jungle-waterfall-cavern")] },
    { id: "d34", n: "34-36", st: 0, t: "Campement", d: "Trio bleue près de la table de laboratoire.", img: [D("17-kh-final-mix-34-36-deep-jungle-camp")] }
  ]},
  { w: "Agrabah", items: [
    { id: "d37", n: "37-39", st: 0, t: "Salle du trésor", d: "Plate-forme au-dessus de l'entrée. Saute depuis la montagne d'or.", img: [D("18-kh-final-mix-37-39-agrabah-cave-of-wonders-treasure-room")] },
    { id: "d46", n: "46-48", st: 3, y: 1, t: "Salle secrète de la Caverne", d: "Trio jaune, puis monte par la Salle du silence, touche la gemme de la statue et ouvre le coffre de gauche.", img: [D("22-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room"), D("23-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room-enter-the-hidden-room"), D("24-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room-touch-the-gemstone"), D("25-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room-open-the-lefthand-chest")] },
    { id: "d49", n: "49-51", st: 0, t: "Entrée de la Caverne", d: "Corniche isolée à l'est. Super Saut depuis un tonneau, ou plus simple avec Vol Plané.", img: [D("26-kh-final-mix-49-51-agrabah-cave-of-wonders-entrance")] },
    { id: "d52", n: "52-54", st: 0, t: "Portes du palais", d: "Corniche la plus haute, au sud-ouest. Super Saut ; si tu bloques, reviens avec Vol Plané.", img: [D("27-kh-final-mix-52-54-agrabah-palace-gates")] }
  ]},
  { w: "Monstro", items: [
    { id: "d55", n: "55-57", st: 0, t: "Ventre 3", d: "Plate-forme bleue au-dessus des accès au Ventre 2. Super Saut.", img: [D("28-kh-final-mix-55-57-monstro-chamber-3")] },
    { id: "d73", n: "73-75", st: 0, t: "Bouche", d: "Haute plate-forme en bois au sud-est, près du bateau. Super Saut.", img: [D("36-kh-final-mix-73-75-monstro-mouth")] },
    { id: "d76", n: "76-78", st: 0, t: "Ventre 6", d: "Niveau le plus bas, près de l'entrée du Ventre 5.", img: [D("37-kh-final-mix-76-78-monstro-chamber-6")] },
    { id: "d79", n: "79-81", st: 0, t: "Ventre 5", d: "Sur un tonneau, corniche la plus haute. Super Saut.", img: [D("38-kh-final-mix-79-81-monstro-chamber-5")] }
  ]},
  { w: "Ville d'Halloween", items: [
    { id: "d40", n: "40-42", st: 1, t: "Manoir d'Oogie Boogie", d: "Après Am, Stram et Gram, frappe le levier, puis coffre dans l'alcôve à mi-hauteur. Raté ? Il t'attend dans la cavité une fois le manoir détruit.", img: [D("19-kh-final-mix-40-42-halloween-town-oogies-manor"), D("20-kh-final-mix-40-42-halloween-town-oogies-manor-open-the-chest")] },
    { id: "d64", n: "64-66", st: 2, t: "Jardin des tombeaux", d: "Serrure scellée, quitte le monde et reviens : une tombe de la Colline s'ouvre. Coffre devant la stèle « RIP ».", img: [D("32-kh-final-mix-64-66-halloween-town-cemetery")] },
    { id: "d67", n: "67-69", st: 4, t: "Colline aux citrouilles", d: "Trio blanche au pied de la colline.", img: [D("33-kh-final-mix-67-69-halloween-town-moonlight-hill")] },
    { id: "d70", n: "70-72", st: 3, t: "Place de la guillotine", d: "Plane jusqu'à la bouche de la citrouille géante, coffre de droite.", img: [D("34-kh-final-mix-70-72-halloween-town-guillotine-square"), D("35-kh-final-mix-70-72-halloween-town-guillotine-square-open-the-righthand-chest")] }
  ]},
  { w: "Pays Imaginaire", items: [
    { id: "d43", n: "43-45", st: 4, t: "Pont du bateau", d: "Trio blanche près du gouvernail.", img: [D("21-kh-final-mix-43-45-neverland-pirate-ship")] },
    { id: "d82", n: "82-84", st: 3, t: "Cale, sur la poutre", d: "En hauteur, contre le mur est. Vol Plané.", img: [D("39-kh-final-mix-82-84-neverland-hold-in-the-upper-rafters")] },
    { id: "d85", n: "85-87", st: 3, y: 1, t: "Cale, pièce fermée", d: "Trio jaune sur la porte, puis coffre vert à droite.", img: [D("40-kh-final-mix-85-87-neverland-hold-activate-the-yellow-trinity-mark"), D("41-kh-final-mix-85-87-neverland-hold-open-the-green-chest-to-the-right")] },
    { id: "d88", n: "88-90", st: 2, t: "Cabine du Capitaine", d: "Coffre vert à la tête du lit, après Anti Sora.", img: [D("42-kh-final-mix-88-90-neverland-captains-captain")] }
  ]},
  { w: "Forteresse Oubliée", items: [
    { id: "d61", n: "61-63", st: 4, t: "Grand Hall", d: "À gauche du portail vers les ténèbres, à la deuxième visite.", img: [D("31-kh-final-mix-61-63-hollow-bastion-grand-hall")] },
    { id: "d91", n: "91-93", st: 3, t: "Chutes montantes", d: "Vers le premier quart de la montée : plane depuis le rocher mobile.", img: [D("43-kh-final-mix-91-93-hollow-bastion-rising-falls")] },
    { id: "d94", n: "94-96", st: 3, t: "Portes de la Forteresse", d: "Cristal rouge, plate-forme mobile, puis Gravité pour faire descendre le coffre.", img: [D("44-kh-final-mix-94-96-hollow-bastion-castle-gates")] },
    { id: "d97", n: "97-99", st: 3, t: "Tour des passerelles", d: "Passage ouvert par l'énigme complète des livres, puis Gravité sur le coffre.", img: [D("45-kh-final-mix-97-99-hollow-bastion-lift-stop")] }
  ]}
];

/* Récompenses à réclamer chez Pongo et Perdita (Final Mix) */
const DALM_REWARDS = [
  [12, "Bloc Soin X"], [21, "Bloc Brasier X"], [30, "Bloc Foudre +"], [42, "Bout de mithril"],
  [51, "Page déchirée + Mithril"], [60, "Mégalixir"], [72, "Orichalque"], [81, "Bloc Ultima"],
  [90, "Compétence Boost Tech"], [99, "Rafale X + blocs Gummi"]
];

/* ---------------------------------------------------------------------------
   3. PAGES DÉCHIRÉES ET COLISÉE
   ------------------------------------------------------------------------- */
const PAGES = [
  { id: "p1", st: 0, t: "Ville de Traverse", d: "Offerte par Pongo et Perdita après 51 Dalmatiens." },
  { id: "p2", st: 0, t: "Agrabah", d: "Coffre dans la Salle des ombres de la Caverne." },
  { id: "p3", st: 0, t: "Monstro", d: "Coffre dans le Ventre 6." },
  { id: "p4", st: 0, t: "Atlantica", d: "Coffre dans la Cachette d'Ariel. C'est maintenant !" },
  { id: "p5", st: 1, t: "Ville d'Halloween", d: "Laboratoire du Dr Finkelstein : examine la bibliothèque." }
];
const COLISEE = [
  { id: "c1", st: 0, t: "Coupe Philoctète", d: "Normal : Gravité. Seul : Combo. Temps limité : Boost Tech." },
  { id: "c2", st: 0, t: "Coupe Pégase", d: "Normal : Diskobolos. Seul : Orichalque. Temps limité : Matière noire." },
  { id: "c3", st: 3, t: "Coupe Hercule", d: "Normal : Targe d'Hercule et Marques Trio jaunes. Seul : Coups critiques. Temps limité : Break Gravité. Cloud vaincu : Chocobo d'acier." },
  { id: "c4", st: 3, t: "Coffre du Hall : Âme de héros", d: "S'ouvre après les trois premières coupes. Attaque +10 : ta meilleure Keyblade pour la Forteresse." },
  { id: "c5", st: 5, t: "Coupe Hadès (49 rangs)", d: "Normal : Trinité. Seul : Save the Queen. Temps limité : Save the King. En route : Glacier X, Foudre X, Gravité X et Lionheart." }
];

/* ---------------------------------------------------------------------------
   4. HISTOIRE, À PARTIR D'ATLANTICA
   `url` = page de soluce française illustrée correspondant exactement au monde
   ------------------------------------------------------------------------- */
const STORY = [
  { id: "s1", st: 0, w: "Atlantica", url: KHD + "solution-atlantica.html",
    tip: "Le bouton de saut fait monter ; Carré (Y sur Switch) fait descendre. Coquillages : frappe les blancs, Brasier sur les rouges, Foudre sur les jaunes, Glacier sur les bleus.",
    items: [
      { id: "s101", t: "Rejoindre le palais", d: "Mer d'Atlantica → Couloir des Courants (longe la paroi de droite) → grotte → Canyon sous-marin → Chemin du palais. Suis les tridents dorés." },
      { id: "s102", t: "Fouiller la Cachette d'Ariel", d: "Au fond à gauche du Canyon, derrière le rocher. La Page déchirée est dans un coffre." },
      { id: "s103", t: "S'accrocher au dauphin", d: "D'abord dans le Canyon, puis dans la Mer d'Atlantica une fois les ennemis éliminés : il te fait passer le courant jusqu'à l'Épave." },
      { id: "s104", t: "Prendre le Cristal royal dans l'Épave", d: "Coffre près des fenêtres du grand navire. Le requin attaque : tu peux le combattre dehors." },
      { id: "s105", t: "Retour chez Ariel, puis au palais", d: "Triton détruit le cristal ; Ursula vole ensuite le Trident." },
      { id: "s106", t: "Ouvrir le Repaire d'Ursula", d: "Chasse le requin, puis examine l'interrupteur à gauche dans la zone de l'Épave : Sébastien l'active." },
      { id: "s107", t: "Boss : Ursula", d: "Récompense : Super Nage. Voir la fiche boss." },
      { id: "s108", t: "Remonter le Couloir des Courants", d: "Avec la Super Nage. Boss : Ursula géante, qui donne Foudre +." },
      { id: "s109", t: "Sceller la Serrure chez Ariel", d: "Donne la Keyblade Trésor des mers. Repars en passant par Agrabah, sinon le bateau pirate peut t'intercepter." }
    ]},
  { id: "s2", st: 1, w: "Ville d'Halloween", url: KHD + "solution-ville-halloween.html",
    tip: "Tu ne peux rien rater définitivement : ce qui reste dans le manoir se récupère dans la cavité après sa destruction.",
    items: [
      { id: "s201", t: "Laboratoire et Page déchirée", d: "Parle au Dr Finkelstein, puis examine la bibliothèque." },
      { id: "s202", t: "Myosotis de Sally", d: "Au Cimetière, puis retour au labo." },
      { id: "s203", t: "Boîte à surprises du Maire", d: "Examine les tombes dans l'ordre d'apparition des fantômes, puis la citrouille géante." },
      { id: "s204", t: "Poursuivre les voleurs", d: "Cimetière → Colline aux citrouilles → examine la petite tombe → Pont → manoir." },
      { id: "s205", t: "Boss : Am, Stram et Gram", d: "Frappe ensuite le levier pour ouvrir la Salle des tortures et libérer les Dalmatiens 40-42." },
      { id: "s206", t: "Boss : Oogie Boogie", d: "Marche sur la case allumée la plus proche de lui." },
      { id: "s207", t: "Boss : le manoir", d: "Sept orbes à détruire. Améliore Gravité ; la Serrure donne Tête de citrouille." }
    ]},
  { id: "s3", st: 2, w: "Pays Imaginaire", url: KHD + "solution-pays-imaginaire.html",
    tip: "Le monde le plus rentable : Soin +, Arcanes, Vol Plané, l'invocation Clochette et la Harpe féérique (attaque +8).",
    items: [
      { id: "s301", t: "Sortir de la cale", d: "Échelle → porte à droite → trou au sol → Frigo → Cuisine → trou du plafond → Cabine." },
      { id: "s302", t: "Trio verte de la Cabine", d: "Fait descendre l'échelle vers la Cabine du Capitaine." },
      { id: "s303", t: "Boss : Anti Sora", d: "Ouvre ensuite le coffre du lit : Dalmatiens 88-90." },
      { id: "s304", t: "Boss : Capitaine Crochet", d: "Tu sais voler. Donne Arcanes." },
      { id: "s305", t: "Tour de l'Horloge", d: "Un cadran affiche une heure différente : frappe sa grande aiguille pour révéler la Serrure." }
    ]},
  { id: "s4", st: 3, w: "Avant la Forteresse : le grand tour", url: KHD + "solution-pays-imaginaire.html",
    tip: "Le meilleur moment pour rattraper : le Vol Plané ouvre presque tout. Active le filtre « Faisable maintenant » dans l'onglet Trouver.",
    items: [
      { id: "s401", t: "Coupe Hercule", d: "Débloque les Marques Trio jaunes. Coche la case « Trio jaune » en haut de l'onglet Trouver." },
      { id: "s402", t: "Prendre Âme de héros", d: "Coffre du Hall du Colisée, une fois les coupes Philoctète, Pégase et Hercule gagnées." },
      { id: "s403", t: "Rafale + au Pays Imaginaire", d: "Derrière la Trio jaune de la Cale. Très utile pour les boss qui suivent." },
      { id: "s404", t: "Réclamer la page des 51 Dalmatiens", d: "Chez Pongo et Perdita." },
      { id: "s405", t: "Faire installer le Navigummi par Cid", d: "Premier Quartier de la Ville de Traverse. Ouvre la route de la Forteresse." }
    ]},
  { id: "s5", st: 3, w: "Forteresse Oubliée, 1re visite", url: KHD + "solution-forteresse-oubliee.html",
    tip: "Fais le plein d'Élixirs et d'Éthers. Tu enchaînes Maléfique, le Dragon puis Riku.",
    items: [
      { id: "s501", t: "Monter les Chutes avec la Bête", d: "Tu n'as plus qu'une épée en bois : laisse la Bête frapper." },
      { id: "s502", t: "Ouvrir la grande porte par les sous-sols", d: "Laisse-toi tomber dans les Fondations, prends la bulle, la Bête brise les grilles, puis active les interrupteurs." },
      { id: "s503", t: "Boss : Riku (Hall)", d: "Débloque les Marques Trio blanches." },
      { id: "s504", t: "Livres : ouvrir la suite", d: "Khama 8 dans le rayon K. Prends Taon 6 sur le bureau de l'étage, échange-le contre Mava 6 dans le rayon T, puis l'interrupteur derrière." },
      { id: "s505", t: "Livres : ouvrir le passage bonus", d: "Azar 3 (Trio verte) → A. Mava 6 → M. Saleg 6 → S. Nahara 5 → N. Mava 3 → M. Hafé 4 → H. Mène aux Dalmatiens 97-99." },
      { id: "s506", t: "Quatre bouts d'emblème (Hall)", d: "1. Brise les vases près de la statue. 2. Trio rouge. 3. Pousse la statue sur la marque au sol. 4. Allume les huit bougies avec Brasier." },
      { id: "s507", t: "Monter à la Chapelle", d: "Cristaux rouges et bleus. Dalmatiens 94-96 en chemin." },
      { id: "s508", t: "Boss : Maléfique, puis le Dragon", d: "Sauvegarde entre les deux." },
      { id: "s509", t: "Boss : Riku possédé (Grand Hall)", d: "Le mur du jeu. Seul, sans invocation. Donne Ragnarok." },
      { id: "s510", t: "Redescendre en Ombre", d: "Laisse-toi tomber de niveau en niveau jusqu'au Hall et rejoins Kairi." }
    ]},
  { id: "s6", st: 4, w: "Ville de Traverse, puis Forteresse", url: KHD + "solution-ville-de-traverse-3.html",
    tip: "Les Sans-cœur sont plus forts partout et les espèces spéciales pour la synthèse apparaissent.",
    items: [
      { id: "s601", t: "Grotte Secrète : Navigummi et Tendre promesse", d: "Parle à Cid, examine le dessin au fond de la grotte, puis Kairi." },
      { id: "s602", t: "Mushu chez la Bonne Fée", d: "Échange l'Orbe de feu du Dragon." },
      { id: "s603", t: "Tournée des Trio blanches", d: "Commence par le Pays des Merveilles : As de cœur (+7, MP +2)." },
      { id: "s604", t: "Retour au Grand Hall", d: "Coffre tout en haut : Souvenir perdu (+11, MP −1). Dalmatiens 61-63." },
      { id: "s605", t: "Boss : Béhémoth, puis la Serrure", d: "Donne Brasier X." },
      { id: "s606", t: "Aerith et Belle (Salle de lecture)", d: "Aerith : Soin X, en lui parlant plusieurs fois. Belle : Rose éternelle, attaque +13 !" }
    ]},
  { id: "s7", st: 5, w: "Fin du Monde", url: KHD + "solution-fin-du-monde.html",
    tip: "Pour voir la fin secrète : toutes les Serrures (Colisée et Forêt des Rêves Bleus comprises), les 99 Dalmatiens et la Coupe Hadès.",
    items: [
      { id: "s701", t: "Dimension du Néant", d: "Chemin invisible de coffre en coffre. Un Béhémoth garde la sortie." },
      { id: "s702", t: "Ravin et piliers des mondes", d: "Entre dans chaque pilier : un coffre par monde. Sauvegarde dans la Forêt des Rêves Bleus." },
      { id: "s703", t: "Boss : Chernabog", d: "Donne Super Vol Plané." },
      { id: "s704", t: "Croisée des Mondes → Antichambre", d: "Vagues d'ennemis puis dernière sauvegarde. Atteindre l'Antichambre débloque L'Inconnu." },
      { id: "s705", t: "Boss final : Ansem", d: "Compte entre 30 minutes et une heure de combats enchaînés." }
    ]}
];

/* ---------------------------------------------------------------------------
   5. BOSS — s = conseils, r = récompense, url = page illustrée exacte
   ------------------------------------------------------------------------- */
const BOSS = [
  { id: "b01", st: 0, n: "Ursula", w: "Atlantica", m: "Brasier, Soin", r: "Super Nage", url: KHD + "solution-atlantica.html",
    s: ["Vise le chaudron avec Brasier, le sort le moins cher en MP. Après environ huit tirs, il s'illumine.", "Ursula est sonnée : frappe-la à fond, puis recommence.", "À court de MP ? Frappe ses deux murènes, elles en rendent."] },
  { id: "b02", st: 0, n: "Ursula géante", w: "Atlantica", m: "Rafale, Soin", r: "Foudre +, Rapport 3", url: KHD + "solution-atlantica.html",
    s: ["Frappe la tête par les côtés ou l'arrière, sous Rafale.", "Si elle t'aspire, fuis vers le bas en Super Nage.", "Une réplique avant une attaque annonce les éclairs : éloigne-toi.", "Meilleure ouverture : juste après son rayon."] },
  { id: "b03", st: 1, n: "Am, Stram et Gram", w: "Ville d'Halloween", m: "Rafale, Soin", r: "Accès à la suite", url: KHD + "solution-ville-halloween.html",
    s: ["Ordre pour gagner le plus d'XP : Stram, Am, puis Gram.", "Ils sont faibles : le plus dur est de les attraper."] },
  { id: "b04", st: 1, n: "Oogie Boogie", w: "Ville d'Halloween", m: "Soin", r: "Talisman, Rapport 7", url: KHD + "solution-ville-halloween.html",
    s: ["Garde ta magie pour toi : il ne craint que les coups.", "Quand les cases centrales s'allument, marche sur la plus proche de lui : le sol se soulève.", "Frapper les dés avant qu'ils retombent t'évite l'attaque."] },
  { id: "b05", st: 1, n: "Manoir d'Oogie Boogie", w: "Ville d'Halloween", m: "Soin, Rafale", r: "Gravité amélioré", url: KHD + "solution-ville-halloween.html",
    s: ["Détruis les sept orbes sombres.", "Grimpe par la racine à droite, près de la rivière.", "Un orbe est caché sous la structure creuse, un autre derrière le toit aux fenêtres violettes."] },
  { id: "b06", st: 2, n: "Anti Sora", w: "Pays Imaginaire", m: "Foudre, Rafale", r: "Griffe de corbeau", url: KHD + "solution-pays-imaginaire.html",
    s: ["Ses clones tombent en un coup : Foudre les nettoie d'un seul sort.", "La compétence Scan montre lequel est le vrai.", "Il plonge dans le sol : roulade, puis frappe-le de dos."] },
  { id: "b07", st: 2, n: "Capitaine Crochet", w: "Pays Imaginaire", m: "Rafale, Soin +", r: "Arcanes, Rapport 9", url: KHD + "solution-pays-imaginaire.html",
    s: ["Reste en vol et garde-le en l'air avec tes combos.", "Brasier le fait courir partout, mais il blesse au passage : évite, ou prends de la hauteur.", "Projette-le à l'eau : le crocodile s'en occupe.", "Ignore les galions, ils reviennent sans fin."] },
  { id: "b08", st: 3, n: "Riku", w: "Forteresse, Hall", m: "Rafale, Soin +", r: "Marques Trio blanches", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Donald et Dingo l'occupent, attaque de dos.", "Aquilon et Arcanes l'empêchent de riposter.", "Les jarres sur les côtés contiennent des HP."] },
  { id: "b09", st: 3, n: "Maléfique", w: "Forteresse, Chapelle", m: "Gravité, Rafale, Soin +", r: "Transe (Donald), Rapport 5", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Frappe sa plate-forme ou lance Gravité pour la faire descendre, puis monte dessus.", "Pluie de météores : colle-toi au mur extérieur.", "Les Sans-cœur invoqués te rendent HP et MP."] },
  { id: "b10", st: 3, n: "Dragon Maléfique", w: "Forteresse", m: "Rafale, Soin +", r: "Orbe de feu (Mushu)", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Invoque Clochette d'abord : elle soigne et te relève une fois.", "Lance Rafale APRÈS : une invocation annule la protection.", "Vise la tête en sautant, puis éloigne-toi en planant.", "Les flammes vertes restent au sol : change de côté."] },
  { id: "b11", st: 3, n: "Riku possédé", w: "Forteresse, Grand Hall", m: "Soin +, Rafale", r: "Ragnarok", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Combat seul. Équipe Roulade, Parade, Vol Plané et remplis tes objets d'Élixirs.", "Meilleure arme disponible : Âme de héros (+10).", "La salle s'assombrit et il devient invincible : saute et plane en cercle jusqu'à la fin.", "Garde Aquilon et Arcanes pour ses derniers HP."] },
  { id: "b12", st: 4, n: "Béhémoth", w: "Forteresse", m: "Rafale +", r: "Accessoire, puis Brasier X", url: KHD + "solution-retour-forteresse-oubliee.html",
    s: ["Seule sa corne est vulnérable : grimpe par les pattes arrière.", "Quand il s'effondre, continue depuis le sol, puis recule avant qu'il se relève.", "Beaucoup plus simple que Riku."] },
  { id: "b13", st: 5, n: "Chernabog", w: "Fin du Monde", m: "Rafale, Soin X", r: "Super Vol Plané", url: KHD + "solution-fin-du-monde.html",
    s: ["Pose-toi à ses pieds pour pouvoir invoquer Clochette, puis lance Rafale.", "Attaque la tête par le côté ; derrière elle quand il crache.", "Son corps s'illumine : éloigne-toi tout de suite."] },
  { id: "b14", st: 5, n: "Ansem (combats finaux)", w: "Fin du Monde", m: "Rafale, Soin X", r: "Fin du jeu", url: KHD + "solution-fin-du-monde.html",
    s: ["« Soumets-toi ! » : roulade immédiate, sinon son gardien te paralyse.", "Au premier combat, Clochette est disponible. Au suivant, tu es seul.", "Monde chaotique : dans chaque salle noire, élimine les ennemis puis le noyau. Dingo puis Donald reviennent.", "Dernière phase : pose-toi, invoque Clochette, puis Rafale."] },

  { id: "b15", st: 5, x: 1, n: "Kurt Ziza", w: "Agrabah, maison d'Aladdin (Tapis)", m: "Brasier, Foudre", r: "Zantetsuken, Rapport 11", url: KHD + "quetes-kurt-ziza.html",
    s: ["Accès : après la Serrure de la Forteresse.", "Au début, la magie est bloquée : prévois des objets de soin et détruis les deux sphères dans ses mains.", "Il tombe : frappe la boule dans la gueule du serpent.", "Il lévite sous sa barrière : seule la magie passe (Mushu et Dumbo aussi). C'est le moment d'invoquer Clochette."] },
  { id: "b16", st: 5, x: 1, n: "Le Fantôme", w: "Pays Imaginaire (Clochette, avec Peter Pan)", m: "Stop, Brasier, Glacier, Foudre", r: "Stop X", url: KHD + "quetes-fantome.html",
    s: ["Lance Stop sur l'aiguille des minutes dès le début, puis toutes les 60 secondes : le décompte de la malédiction est mortel.", "Couleur du cœur : blanc = Keyblade, rouge = Brasier, bleu = Glacier, jaune = Foudre.", "Pars avec beaucoup d'Éthers et d'Élixirs ; Dingo avec Don de MP."] },
  { id: "b17", st: 5, x: 1, n: "Titan de glace", w: "Colisée, Match d'Or", m: "Soin, Gravité", r: "Gemme de glace", url: KHD + "quetes-titan-glace.html",
    s: ["Accès : gagner la Coupe Hadès.", "Renvoie ses projectiles à la Keyblade ou avec Parade, depuis les tribunes.", "Reste face à lui pour l'empêcher de marcher.", "Il s'évanouit : Ragnarok et combos aériens sur la tête."] },
  { id: "b18", st: 5, x: 1, n: "Séphiroth", w: "Colisée, Match de Platine", m: "Soin, Rafale", r: "Monoptéryx", url: KHD + "quetes-sephiroth.html",
    s: ["Accès : après la Forteresse et la Coupe Hadès.", "Équipe Pétale garde, Dernières Forces, Vaillance et Rapprocheur.", "Il lève le bras dans un halo : interromps-le vite, sinon tu tombes à 1 HP et 1 MP. Trop loin ? Prépare un Élixir.", "Dès qu'il se téléporte : roulade. En fin de combat, Diskobolos te rend invulnérable."] },
  { id: "b19", st: 5, x: 1, n: "L'Inconnu", w: "Forteresse, Chapelle", m: "Rafale, Soin, Gravité", r: "Collier XP, Rapport 13", url: KHD + "quetes-inconnu.html",
    s: ["Accès : avoir atteint l'Antichambre de la Fin du Monde.", "Rose éternelle ou Ultima, Contre, Pétale garde. Retire les Combo.", "Emprisonné dans l'éclair : choisis « Se libérer » immédiatement.", "Gravité le paralyse quelques secondes : c'est ta meilleure ouverture."] }
];

/* ---------------------------------------------------------------------------
   6. SYNTHÈSE — recettes Final Mix (Atelier des Mogs, Ville de Traverse)
   ------------------------------------------------------------------------- */
const SYNTH = [
  { l: "Liste 1", c: "Disponible dès le départ", items: [
    ["Mégapotion", "Éclat d'audace 1, Éclat de force 1, Bout de mithril 4 (*)"], ["Pavillon", "Éclat hyalin 1, Éclat de vie 1"],
    ["Bracelet d'énergie", "Éclat d'audace 2, Éclat de vie 1"], ["Chaîne d'argent", "Éclat de force 2, Éclat hyalin 1"],
    ["Poignet magique", "Éclat ardent 3, Éclat glacial 3, Éclat grondant 3"],
    ["Anneaux XP", "Gemme colère 1, Gemme force 1, Gemme mithril 1, Cristal serein 1, Matière noire 3"] ]},
  { l: "Liste 2", c: "Après 3 objets différents", items: [
    ["Mégaéther", "Éclat ardent 1, Éclat glacial 1, Éclat grondant 1, Mithril 2"], ["Anneau d'artisan", "Éclat de vie 3, Éclat glacial 1, Bout de mithril 3"],
    ["Bracelet d'ange", "Éclat grondant 3, Roc de vie 1"], ["Chaîne d'or", "Éclat ardent 3, Roc d'audace 1"],
    ["Poignet runique", "Roc ardent 3, Roc glacial 3, Roc grondant 3"],
    ["Badge Mog", "Gemme feu 1, Gemme glace 1, Gemme foudre 1, Mithril 5, Orichalque 3"] ]},
  { l: "Liste 3", c: "Après 9 objets différents", items: [
    ["Bonus PC", "Roc ardent 2, Roc glacial 2, Roc grondant 2, Mithril 4"], ["Bague Ténébra", "Roc hyalin 2, Roc de vie 2"],
    ["Anneau de maître", "Éclat d'audace 5, Roc d'audace 3, Gemme colère 1"], ["Bracelet de Gaïa", "Éclat hyalin 5, Roc hyalin 3, Gemme foudre 1"],
    ["Chaîne de platine", "Éclat de force 5, Roc de force 3, Gemme force 1"], ["Mithril", "Bout de mithril 5, Gemme mithril 1, Larme de joie 1"] ]},
  { l: "Liste 4", c: "Après 15 objets différents", items: [
    ["Élixir", "Cristal fougue 1, Cristal pur 1, Cristal vie 2 (*), Orichalque 3"], ["Bonus Défense", "Éclat hyalin 3, Éclat de vie 3, Roc de vie 2, Cristal fougue 1, Orichalque 5"],
    ["Protège-cœur", "Roc hyalin 3, Cristal hyalin 1, Cristal vie 1"], ["Tristella", "Roc de force 5, Larme de joie 3, Cristal pur 1"],
    ["Poignet astral", "Éclat ardent 5, Éclat glacial 5, Éclat grondant 5, Larme de joie 1, Matière noire 3"],
    ["Tiare de cristal", "Cristal hyalin 5, Cristal fougue 1, Cristal pur 1, Gemme feu 3, Gemme glace 3"] ]},
  { l: "Liste 5", c: "Après 21 objets différents", items: [
    ["Matière noire", "Éclat hyalin 9, Vent déchaîné 1, Mithril 2"], ["Mégalixir", "Roc hyalin 5, Cristal hyalin 3, Vent déchaîné 2, Matière noire 1"],
    ["Bonus Attaque", "Éclat d'audace 5, Roc d'audace 3, Éclat de force 5, Roc de force 3, Matière noire 1"],
    ["Amulette cosmique", "Éclat de vie 5, Roc de vie 3, Cristal vie 1, Gemme mithril 3"],
    ["Bracelet XP", "Gemme fougue 1, Gemme pure 1, Gemme vent 1, Orichalque 8, Matière noire 3"],
    ["Ruban", "Roc ardent 5 (*), Roc glacial 5 (*), Roc grondant 5 (*), Vent déchaîné 1, Cristal serein 3"] ]},
  { l: "Liste 6", c: "Après les 30 objets précédents", items: [
    ["Fantasista (Donald)", "Gemme colère 3, Gemme force 3, Gemme mithril 3, Gemme fougue 5"],
    ["Sept éléments (Dingo)", "Gemme feu 3, Gemme glace 3, Gemme foudre 3, Gemme pure 5"],
    ["★ Keyblade ULTIMA", "Roc grondant 5, Larme de joie 5, Cristal serein 3, Gemme vent 3, Matière noire 3"] ]}
];

/* Sans-cœur spéciaux : n = nom, g = butin, w = lieu, h = méthode */
const FARM_URL = KHD + "quetes-sans-coeur-speciaux.html";
const FARM = [
  { n: "Bolet blanc", g: "Larme de joie, brevets", w: "Forêt des lotus, Campement, Salle du trésor, Épave, Cimetière…", h: "Il mime un sort : lance-le trois fois de suite. Une erreur ou un coup de Keyblade et il fuit.",
    tab: [["Il frissonne", "Brasier"], ["Il s'évente", "Glacier"], ["Lumière au-dessus de sa tête", "Foudre"], ["Allongé au sol", "Soin"], ["Il flotte", "Gravité"], ["Il ne bouge plus", "Stop"], ["Il tourne sur lui-même", "Rafale"]] },
  { n: "Truffe bleue", g: "Larme de joie", w: "Halloween (Pont), Pays Imaginaire (pont du bateau), Monstro (Gorge)", h: "Fais-la rebondir sans qu'elle touche le sol. Avec Rafale X, coince-la dans un angle : elle rebondit toute seule." },
  { n: "Agaric rose", g: "Cristal serein (pour Ultima)", w: "Jungle Profonde (Cabane), Atlantica (Couloir des Courants)", h: "Satisfais trois Bolets blancs figés avec Stop. Ensuite Rafale X sur toi, Stop X sur sa tête, Ragnarok puis combos aériens. À 100 coups, le cristal est garanti. Tes alliés ne doivent pas le toucher." },
  { n: "Primate patrouilleur", g: "Gemme force", w: "Ville de Traverse, Deuxième Quartier", h: "Ne te fais jamais voir. Stop, élimine-le, puis deux, puis trois, et ça recommence. 24 éliminés = gemme garantie." },
  { n: "Giga-Ombre", g: "Gemme colère", w: "Pièce mystérieuse (Merveilles)", h: "Bats trois vagues d'Ombres. Ensuite, chaque Giga-Ombre qui te touche disparaît : utilise Stop." },
  { n: "Ballade noire", g: "Gemme foudre", w: "Jungle Profonde, fourrés de bambous", h: "Elle crée des copies et les mélange. Suis celle qui sautille. Quatre bonnes réponses = gemme garantie." },
  { n: "Scorpiobaril", g: "Gemme mithril", w: "Agrabah, Portes du palais", h: "Parmi les 12 cruches, celle qui ne bouge pas quand tu la pousses, c'est lui : casse les 11 autres d'abord. Puis pare ses pinces, ou Rafale X." },
  { n: "Grand spectre", g: "Gemme glace", w: "Monstro, Estomac", h: "Insensible aux coups et à la magie : utilise des objets de soin sur lui. Élixir 35 %, Mégalixir 100 %." },
  { n: "Chimère", g: "Gemme feu", w: "Halloween, ruines du manoir", h: "Renvoie-lui ses trois têtes avec la Keyblade ou Rafale. 9 renvois = 40 % de chances." },
  { n: "Ballon jet", g: "Gemme pure", w: "Pays Imaginaire, bateau pirate", h: "Protège-toi avec Rafale et fonce : il reste peu de temps." },
  { n: "Soldat furtif", g: "Gemme fougue", w: "Forteresse, Hall et Grand Hall", h: "Invisible et rapide. Stop dès que tu le vois, frappe, puis recommence." },
  { n: "Crypto-Ombre", g: "Gemme vent (pour Ultima)", w: "Fin du Monde, Croisée des Mondes", h: "Élimine-les une par une. 35 % de chances sur la septième." }
];

/* ---------------------------------------------------------------------------
   7. ÉQUIPEMENT — [nom, attaque, MP, portée, où, étape]
   ------------------------------------------------------------------------- */
const KEYS = [
  ["Ultima", 14, 2, "Longue", "Synthèse, liste 6", 5],
  ["Rose éternelle", 13, 0, "Courte", "Belle, Salle de lecture, après Béhémoth", 5],
  ["Souvenir perdu", 11, -1, "Longue", "Coffre en haut du Grand Hall", 4],
  ["Lionheart", 10, 1, "Longue", "Cloud et Léon, Coupe Hadès", 5],
  ["Âme de héros", 10, 0, "Moyenne", "Coffre du Hall après 3 coupes", 3],
  ["Tendre promesse", 9, 1, "Moyenne", "Kairi, Grotte Secrète", 4],
  ["Chocobo d'acier", 9, -1, "Longue", "Cloud, Coupe Hercule", 3],
  ["Harpe féérique", 8, 1, "Courte", "Serrure du Pays Imaginaire", 2],
  ["Monoptéryx", 8, -2, "Longue", "Séphiroth", 5],
  ["As de cœur", 7, 2, "Moyenne", "Trio blanche, Merveilles", 4],
  ["Tête de citrouille", 7, 0, "Longue", "Serrure d'Halloween", 1],
  ["Trésor des mers", 6, 1, "Moyenne", "Serrure d'Atlantica", 0],
  ["Lampe magique", 6, 0, "Moyenne", "Serrure d'Agrabah", 0],
  ["Primitive", 5, 0, "Longue", "Serrure de la Jungle", 0],
  ["Bonne étoile", 5, 0, "Courte", "Geppetto, Ville de Traverse", 0],
  ["Clairvoyante", 4, 2, "Moyenne", "Merlin, avec les sept sorts", 0],
  ["Gemme de glace", 3, 3, "Moyenne", "Titan de glace", 5],
  ["Chaîne royale", 3, 0, "Moyenne", "Départ", 0]
];
const TIPS = [
  ["Rafale avant tout", "Divise les dégâts par deux. Rafale + : Trio jaune du Pays Imaginaire. Rafale X : 99 Dalmatiens. Attention, une invocation l'annule : invoque d'abord."],
  ["Raccourcis pour les boss", "Soin, Rafale, et Stop ou Gravité selon le combat."],
  ["Compétences à équiper", "Roulade, Parade et Contre ; Dernières Forces (tu gardes 1 HP) ; Pétale garde (Soin ininterrompu) ; Concentration et Vaillance (MP en encaissant)."],
  ["Pour la synthèse", "Chance sur Sora, Donald et Dingo : chaque exemplaire ajoute +50 % au taux de butin de base. Audace (15 objets synthétisés) fait apparaître plus d'ennemis."],
  ["Orichalque", "S'achète aussi 5000 munnies à la boutique d'objets de la Ville de Traverse."]
];
