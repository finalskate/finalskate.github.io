/* ============================================================================
   data.js — TOUT LE CONTENU DU GUIDE (aucune logique ici)
   Pour corriger un texte ou une image, c'est le seul fichier à modifier.

   Sources recoupées en décembre 2026 (version Final Mix / HD 1.5 ReMIX) :
   - KHDestiny (FR)      : noms français, recettes, statistiques, soluce, boss
   - Destiny Islands (EN): emplacements et captures d'écran fléchées
   - Universal Soluce (FR) : Bolets blancs, Truffes, Fungus, Surf et lianes (d'après la version PS2,
     les récompenses du Surf restent celles de Final Mix)

   Champ `st` = étape de l'histoire à partir de laquelle l'objet est accessible.
   Il correspond à l'index dans STAGES. `y: 1` = Coupe Hercule (c3) requise en plus. Pour les boss secrets, `u` = comment lancer le combat.
   ========================================================================== */

/* Étape = monde en cours. Un objet gagné en terminant un monde compte pour l'étape suivante.
   Textes volontairement neutres : un débutant voit cette liste. */
/* Étapes proposées dans le sélecteur « Où en es-tu ? » */
const STAGES = [
  "Début du jeu : Îles du Destin",
  "Ville de Traverse, 1re visite",
  "Pays des Merveilles",
  "Colisée de l'Olympe",
  "Jungle Profonde",
  "Ville de Traverse, 2e visite",
  "Agrabah",
  "Monstro",
  "Atlantica",
  "Ville d'Halloween",
  "Pays Imaginaire",
  "Forteresse Oubliée, 1re visite",
  "Ville de Traverse, 3e visite, puis Forteresse",
  "Fin du Monde"
];

/* Bases d'adresses : évite de répéter 90 fois la même longue URL */
const DI = "https://www.destinyislands.com/images/games/kingdom-hearts/";
const T = f => DI + "trinity-marks/" + f + ".jpg";
const P = f => DI + "postcards/" + f + ".jpg";
const D = f => DI + "dalmatians/" + f + ".jpg";
const KHD = "https://www.khdestiny.fr/kingdom-hearts-final-mix-hd-1-5-remix-";

/* ---------------------------------------------------------------------------
   1. MARQUES TRIO (46) — c = couleur, img = capture(s)
   ------------------------------------------------------------------------- */
const TRIO = [
  { w: "Ville de Traverse", items: [
    { id: "t01", c: "bleu", st: 2, t: "Premier Quartier, café", d: "Devant les tables. Donne une carte postale.", img: [T("01-kh1-5-blue-first-district-cafe")] },
    { id: "t02", c: "bleu", st: 2, t: "Premier Quartier, sortie du monde", d: "Près de la grande porte. 120 munnies.", img: [T("02-kh1-5-blue-first-district-near-the-world-exit")] },
    { id: "t03", c: "bleu", st: 2, t: "Troisième Quartier", d: "Derrière la fontaine. Pavillon et munnies.", img: [T("03-kh1-5-blue-third-district-behind-the-fountain")] },
    { id: "t04", c: "bleu", st: 2, t: "Manoir de Merlin (intérieur)", d: "Près du point de sauvegarde. Mégaéther.", img: [T("04-kh1-5-blue-magicians-study-near-the-save-point")] },
    { id: "t05", c: "rouge", st: 5, t: "Premier Quartier, derrière la boutique d'objets", d: "Sur la palissade en bois. Ouvre l'accès aux Dalmatiens 4-6.", img: [T("05-kh1-5-red-first-district-on-a-wooden-barricade")] },
    { id: "t06", c: "rouge", st: 5, t: "Ruelle, devant la grille", d: "Dans l'eau. Ouvre la Grotte Secrète.", img: [T("06-kh1-5-red-alleyway-in-the-water-near-the-grate")] },
    { id: "t07", c: "rouge", st: 5, t: "Deuxième Quartier, toit de la boutique de gadgets", d: "Sur les planches. Ouvre l'accès à la cloche.", img: [T("07-kh1-5-red-second-district-on-some-wooden-planks")] },
    { id: "t08", c: "vert", st: 7, t: "Boutique d'accessoires", d: "Au centre de la pièce. Fait descendre l'échelle de l'Atelier des Mogs.", img: [T("08-kh1-5-green-accessory-shop-on-the-floor")] },
    { id: "t09", c: "jaune", st: 11, y: 1, t: "Manoir aux hiboux, derrière la maison", d: "Près des caisses, dans l'île derrière la porte à la flamme du Troisième Quartier. Donne un Bonus PC.", img: [T("09-kh1-5-yellow-mystical-house-behind-the-house")] },
    { id: "t10", c: "blanc", st: 12, t: "Grotte Secrète", d: "Au sol, là où Léon s'entraînait. Orichalque.", img: [T("10-kh1-5-white-secret-waterway-on-the-ground")] }
  ]},
  { w: "Pays des Merveilles", items: [
    { id: "t11", c: "bleu", st: 2, t: "Forêt des lotus, côté est", d: "Dans le renfoncement aux champignons jaunes.", img: [T("11-kh1-5-blue-lotus-forest-in-a-semienclosed-area")] },
    { id: "t12", c: "bleu", st: 2, t: "Forêt des lotus, zone cachée à l'ouest", d: "Accessible après le procès d'Alice.", img: [T("12-kh1-5-blue-lotus-forest-in-a-hidden-area-to-the-west")] },
    { id: "t13", c: "vert", st: 7, t: "Terrier", d: "Près du point de sauvegarde. Élixir.", img: [T("13-kh1-5-green-rabbit-hole-near-the-save-point")] },
    { id: "t14", c: "vert", st: 7, t: "Pièce mystérieuse", d: "Dans la cheminée, pièce à l'endroit. Bout de mithril.", img: [T("14-kh1-5-green-bizarre-room-upright-inside-the-fireplace")] },
    { id: "t15", c: "blanc", st: 12, t: "Forêt des lotus, zone fermée", d: "Passe par le tableau de la Pièce mystérieuse renversée. Donne la Keyblade As de cœur !", img: [T("15-kh1-5-white-lotus-forest-in-the-enclosed-area")] }
  ]},
  { w: "Colisée de l'Olympe", items: [
    { id: "t16", c: "bleu", st: 3, t: "Entrée, statue ouest", d: "Bout de mithril.", img: [T("16-kh1-5-blue-coliseum-gates-in-front-of-the-western-gladiator-statue-1")] },
    { id: "t17", c: "bleu", st: 3, t: "Entrée, statue est", d: "Fait apparaître les Dalmatiens 22-24.", img: [T("17-kh1-5-blue-coliseum-gates-in-front-of-the-eastern-gladiator-statue-2")] },
    { id: "t18", c: "vert", st: 7, t: "Entrée, coin sud-ouest", d: "Entre les deux braseros. Mithril.", img: [T("18-kh1-5-green-coliseum-gates-in-the-southwestern-corner")] },
    { id: "t19", c: "jaune", st: 11, y: 1, t: "Hall, gros bloc de pierre", d: "Révèle la Serrure du Colisée : à ne pas oublier pour la fin secrète.", img: [T("19-kh1-5-yellow-lobby-in-front-of-the-massive-stone-block")] },
    { id: "t20", c: "blanc", st: 12, t: "Entrée, au centre", d: "Sceptre Masse fatale pour Donald.", img: [T("20-kh1-5-white-coliseum-gates-in-the-center-of-the-area")] }
  ]},
  { w: "Jungle Profonde", items: [
    { id: "t21", c: "bleu", st: 4, t: "Campement", d: "Près de la table de laboratoire. Fait apparaître les Dalmatiens 34-36.", img: [T("21-kh1-5-blue-camp-near-the-table-of-lab-equipment")] },
    { id: "t22", c: "bleu", st: 4, t: "Zone d'escalade sous la cabane", d: "Juste devant la sortie vers la cabane.", img: [T("22-kh1-5-blue-climbing-trees-directly-in-front-of-the-exit")] },
    { id: "t23", c: "vert", st: 7, t: "Cime des arbres", d: "Au centre, la marque se confond avec le décor.", img: [T("23-kh1-5-green-treetop-in-the-center-of-the-area")] },
    { id: "t24", c: "blanc", st: 12, t: "Grotte de la Serrure", d: "Derrière la grotte de la cascade. Orichalque.", img: [T("24-kh1-5-white-waterfall-cavern-on-the-ground")] }
  ]},
  { w: "Agrabah", items: [
    { id: "t25", c: "bleu", st: 6, t: "Bazar", d: "Au sol, au centre. Mégaéther.", img: [T("25-kh1-5-blue-bazaar-on-the-ground-in-the-center-of-the-area")] },
    { id: "t26", c: "bleu", st: 6, t: "Caverne, sous-sol sombre", d: "Plate-forme où se rejoignent trois escaliers.", img: [T("26-kh1-5-blue-cave-of-wonders-dark-cavern-on-the-platform")] },
    { id: "t27", c: "rouge", st: 6, t: "Caverne, Salle du trésor", d: "Devant la statue ouest. Bout de mithril et munnies.", img: [T("27-kh1-5-red-cave-of-wonders-treasure-room-on-the-ground")] },
    { id: "t28", c: "vert", st: 7, t: "Entrepôt", d: "Au fond de la pièce. Bonus PC.", img: [T("28-kh1-5-green-storage-room-on-the-floor")] },
    { id: "t29", c: "jaune", st: 11, y: 1, t: "Caverne, Salle principale", d: "Pousse la statue. Ouvre la route des Dalmatiens 46-48.", img: [T("29-kh1-5-yellow-cave-of-wonders-hall-in-front-of-a-statue")] },
    { id: "t30", c: "blanc", st: 12, t: "Caverne, Entrée", d: "Juste devant l'entrée, à gauche. Ceinture d'Ifrit.", img: [T("30-kh1-5-white-cave-of-wonders-entrance-just-in-front-of-the-entrance")] }
  ]},
  { w: "Monstro", items: [
    { id: "t31", c: "bleu", st: 7, t: "Bouche", d: "Plate-forme en bois au nord-est, quand l'eau a baissé.", img: [T("31-kh1-5-blue-mouth-on-a-wooden-platform-to-the-northeast")] },
    { id: "t32", c: "bleu", st: 7, t: "Gorge", d: "Au centre du niveau le plus bas.", img: [T("32-kh1-5-blue-throat-in-the-center-of-the-ground-floor")] },
    { id: "t33", c: "bleu", st: 7, t: "Ventre 5", d: "Au centre, au sol. Pavillon et munnies.", img: [T("33-kh1-5-blue-chamber-5-in-the-center-of-the-ground-floor")] },
    { id: "t34", c: "vert", st: 7, t: "Bouche, toit du bateau de Geppetto", d: "Super Saut nécessaire. Bout de mithril.", img: [T("34-kh1-5-green-mouth-on-the-roof-of-gepettos-ships-cabin")] },
    { id: "t35", c: "blanc", st: 12, t: "Ventre 6", d: "À une extrémité, près de l'accès haut vers le Ventre 5. Matière noire.", img: [T("35-kh1-5-white-chamber-6-at-one-end-of-the-chamber")] }
  ]},
  { w: "Atlantica", items: [
    { id: "t36", c: "blanc", st: 12, t: "Chemin du palais de Triton", d: "Sous le coquillage violet géant. Orichalque. Impossible à ta première visite.", img: [T("36-kh1-5-white-tritons-palace-on-the-walkway")] }
  ]},
  { w: "Ville d'Halloween", items: [
    { id: "t37", c: "rouge", st: 9, t: "Pied du manoir d'Oogie", d: "Sur l'arche en pierre, près de la rivière. En Final Mix, elle n'est plus manquable.", img: [T("37-kh1-5-red-oogies-manor-on-the-stone-archway")] },
    { id: "t38", c: "blanc", st: 12, t: "Colline aux citrouilles", d: "Au sol, à côté de la colline. Dalmatiens 67-69.", img: [T("38-kh1-5-white-moonlight-hill-on-the-ground")] }
  ]},
  { w: "Pays Imaginaire", items: [
    { id: "t39", c: "vert", st: 10, t: "Cabine", d: "Au centre. Obligatoire : ouvre l'accès à la Cabine du Capitaine.", img: [T("39-kh1-5-green-ship-cabin-in-the-center-of-the-room")] },
    { id: "t40", c: "jaune", st: 11, y: 1, t: "Cale", d: "Porte de la pièce ouest. Derrière : Rafale +, Dalmatiens 85-87, Orichalque, Matière noire.", img: [T("40-kh1-5-yellow-ship-hold-in-front-of-the-door-to-the-western-room")] },
    { id: "t41", c: "blanc", st: 12, t: "Pont du bateau", d: "Près du gouvernail. Dalmatiens 43-45.", img: [T("41-kh1-5-white-pirate-ship-on-the-floor-near-the-steering-wheel")] }
  ]},
  { w: "Forteresse Oubliée", items: [
    { id: "t42", c: "bleu", st: 11, t: "Rempart de l'emblème", d: "Après le grand élévateur. Mégalixir et deux Pavillons.", img: [T("42-kh1-5-blue-great-crest-on-the-ground")] },
    { id: "t43", c: "bleu", st: 11, t: "Cellule (sous-sols)", d: "Près du chandelier. Reviens-y avec Donald et Dingo.", img: [T("43-kh1-5-blue-dungeon-near-the-candelabra")] },
    { id: "t44", c: "rouge", st: 11, t: "Hall, étage", d: "Devant la statue. Obligatoire : donne un bout d'emblème.", img: [T("44-kh1-5-red-entrance-hall-in-front-of-the-tusked-statue")] },
    { id: "t45", c: "vert", st: 11, t: "Salle de lecture, étage", d: "Près du bureau. Donne le livre Azar volume 3.", img: [T("45-kh1-5-green-library-on-the-second-floor")] },
    { id: "t46", c: "blanc", st: 12, t: "Chutes montantes", d: "Dans la petite fontaine où Riku a pris la Keyblade.", img: [T("46-kh1-5-white-rising-falls-on-the-platform")] }
  ]}
];

/* ---------------------------------------------------------------------------
   2. DALMATIENS (33 coffres × 3) — plusieurs images = étapes dans l'ordre
   ------------------------------------------------------------------------- */
const DALM = [
  { w: "Ville de Traverse", items: [
    { id: "d01", n: "1-3", st: 9, t: "Îlot derrière le Manoir aux hiboux", d: "Super Nage (gagnée contre Ursula) ou Vol Plané.", img: [D("03-kh-final-mix-1-3-traverse-town-mystical-house")] },
    { id: "d04", n: "4-6", st: 5, t: "Ruelle", d: "Active la Trio rouge derrière la boutique d'objets, puis ouvre le coffre près des caisses.", img: [D("04-kh-final-mix-4-6-traverse-town-alleyway-1"), D("05-kh-final-mix-4-6-traverse-town-alleyway-2")] },
    { id: "d07", n: "7-9", st: 7, t: "Atelier des Mogs", d: "Coffre de gauche, sur la table du fond (Trio verte pour monter).", img: [D("06-kh-final-mix-7-9-traverse-town-item-workshop")] },
    { id: "d10", n: "10-12", st: 5, t: "Grotte Secrète", d: "Dans l'escalier qui monte chez Merlin.", img: [D("07-kh-final-mix-10-12-traverse-town-secret-waterway")] }
  ]},
  { w: "Pays des Merveilles", items: [
    { id: "d13", n: "13-15", st: 2, t: "Jardin royal", d: "Après le procès, passe par la zone cachée à l'ouest de la Forêt des lotus. Coffre sur la haie.", img: [D("08-kh-final-mix-13-15-wonderland-queens-castle"), D("09-kh-final-mix-13-15-wonderland-queens-castle-open-the-chest")] },
    { id: "d16", n: "16-18", st: 2, t: "Forêt des lotus", d: "Sur une corniche au centre de la zone.", img: [D("10-kh-final-mix-16-18-wonderland-lotus-forest")] },
    { id: "d19", n: "19-21", st: 11, t: "Jardin privé", d: "Plane jusqu'au passage en hauteur au sud-ouest de la forêt, puis coffre est sur la haie sud.", img: [D("11-kh-final-mix-19-21-wonderland-tea-party-garden"), D("12-kh-final-mix-19-21-wonderland-tea-party-garden-open-the-eastern-chest")] },
    { id: "d58", n: "58-60", st: 12, t: "Forêt des lotus, zone fermée", d: "Entre par le tableau de la Pièce mystérieuse, puis lance Foudre sur les clochettes. À faire avec la Trio blanche juste à côté.", img: [D("29-kh-final-mix-58-60-wonderland-lotus-forest"), D("30-kh-final-mix-58-60-wonderland-lotus-forest-cast-thunder-on-the-pink-flowers")] }
  ]},
  { w: "Colisée de l'Olympe", items: [
    { id: "d22", by: "t17", n: "22-24", st: 3, t: "Entrée du Colisée", d: "Trio bleue devant la statue est.", img: [D("13-kh-final-mix-22-24-olympus-coliseum-gates")] }
  ]},
  { w: "Jungle Profonde", items: [
    { id: "d25", n: "25-27", st: 4, t: "Marais aux hippopotames", d: "Au bout du marais, en sautant sur les hippopotames.", img: [D("14-kh-final-mix-25-27-deep-jungle-hippos-lagoon")] },
    { id: "d28", n: "28-30", st: 4, t: "Jungle de lianes Nord", d: "En haut d'un arbre, près de l'accès à la première zone de lianes.", img: [D("15-kh-final-mix-28-30-deep-jungle-vines")] },
    { id: "d31", n: "31-33", st: 4, t: "Grotte de la cascade", d: "Une corniche au-dessus de celle du Bout de mithril.", img: [D("16-kh-final-mix-31-33-deep-jungle-waterfall-cavern")] },
    { id: "d34", by: "t21", n: "34-36", st: 4, t: "Campement", d: "Trio bleue près de la table de laboratoire.", img: [D("17-kh-final-mix-34-36-deep-jungle-camp")] }
  ]},
  { w: "Agrabah", items: [
    { id: "d37", n: "37-39", st: 6, t: "Salle du trésor", d: "Plate-forme au-dessus de l'entrée. Saute depuis la montagne d'or.", img: [D("18-kh-final-mix-37-39-agrabah-cave-of-wonders-treasure-room")] },
    { id: "d46", n: "46-48", st: 11, y: 1, t: "Salle secrète de la Caverne", d: "Trio jaune, puis monte par la Salle du silence, touche la gemme de la statue et ouvre le coffre de gauche.", img: [D("22-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room"), D("23-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room-enter-the-hidden-room"), D("24-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room-touch-the-gemstone"), D("25-kh-final-mix-46-48-agrabah-cave-of-wonders-hidden-room-open-the-lefthand-chest")] },
    { id: "d49", n: "49-51", st: 8, t: "Entrée de la Caverne", d: "Corniche isolée à l'est. Super Saut depuis un tonneau, ou plus simple avec Vol Plané.", img: [D("26-kh-final-mix-49-51-agrabah-cave-of-wonders-entrance")] },
    { id: "d52", n: "52-54", st: 8, t: "Portes du palais", d: "Corniche la plus haute, au sud-ouest. Super Saut ; si tu bloques, reviens avec Vol Plané.", img: [D("27-kh-final-mix-52-54-agrabah-palace-gates")] }
  ]},
  { w: "Monstro", items: [
    { id: "d55", n: "55-57", st: 7, t: "Ventre 3", d: "Plate-forme bleue au-dessus des accès au Ventre 2. Super Saut.", img: [D("28-kh-final-mix-55-57-monstro-chamber-3")] },
    { id: "d73", n: "73-75", st: 7, t: "Bouche", d: "Haute plate-forme en bois au sud-est, près du bateau. Super Saut.", img: [D("36-kh-final-mix-73-75-monstro-mouth")] },
    { id: "d76", n: "76-78", st: 7, t: "Ventre 6", d: "Niveau le plus bas, près de l'entrée du Ventre 5.", img: [D("37-kh-final-mix-76-78-monstro-chamber-6")] },
    { id: "d79", n: "79-81", st: 7, t: "Ventre 5", d: "Sur un tonneau, corniche la plus haute. Super Saut.", img: [D("38-kh-final-mix-79-81-monstro-chamber-5")] }
  ]},
  { w: "Ville d'Halloween", items: [
    { id: "d40", n: "40-42", st: 9, t: "Manoir d'Oogie Boogie", d: "Après Am, Stram et Gram, frappe le levier, puis coffre dans l'alcôve à mi-hauteur. Raté ? Il t'attend dans la cavité une fois le manoir détruit.", img: [D("19-kh-final-mix-40-42-halloween-town-oogies-manor"), D("20-kh-final-mix-40-42-halloween-town-oogies-manor-open-the-chest")] },
    { id: "d64", n: "64-66", st: 10, t: "Jardin des tombeaux", d: "Serrure scellée, quitte le monde et reviens : une tombe de la Colline s'ouvre. Coffre devant la stèle « RIP ».", img: [D("32-kh-final-mix-64-66-halloween-town-cemetery")] },
    { id: "d67", by: "t38", n: "67-69", st: 12, t: "Colline aux citrouilles", d: "Trio blanche au pied de la colline.", img: [D("33-kh-final-mix-67-69-halloween-town-moonlight-hill")] },
    { id: "d70", n: "70-72", st: 11, t: "Place de la guillotine", d: "Plane jusqu'à la bouche de la citrouille géante, coffre de droite.", img: [D("34-kh-final-mix-70-72-halloween-town-guillotine-square"), D("35-kh-final-mix-70-72-halloween-town-guillotine-square-open-the-righthand-chest")] }
  ]},
  { w: "Pays Imaginaire", items: [
    { id: "d43", by: "t41", n: "43-45", st: 12, t: "Pont du bateau", d: "Trio blanche près du gouvernail.", img: [D("21-kh-final-mix-43-45-neverland-pirate-ship")] },
    { id: "d82", n: "82-84", st: 11, t: "Cale, sur la poutre", d: "En hauteur, contre le mur est. Vol Plané.", img: [D("39-kh-final-mix-82-84-neverland-hold-in-the-upper-rafters")] },
    { id: "d85", n: "85-87", st: 11, y: 1, t: "Cale, pièce fermée", d: "Trio jaune sur la porte, puis coffre vert à droite.", img: [D("40-kh-final-mix-85-87-neverland-hold-activate-the-yellow-trinity-mark"), D("41-kh-final-mix-85-87-neverland-hold-open-the-green-chest-to-the-right")] },
    { id: "d88", n: "88-90", st: 10, t: "Cabine du Capitaine", d: "Coffre vert à la tête du lit, après Anti Sora.", img: [D("42-kh-final-mix-88-90-neverland-captains-captain")] }
  ]},
  { w: "Forteresse Oubliée", items: [
    { id: "d61", n: "61-63", st: 12, t: "Grand Hall", d: "À gauche du portail vers les ténèbres, à la deuxième visite.", img: [D("31-kh-final-mix-61-63-hollow-bastion-grand-hall")] },
    { id: "d91", n: "91-93", st: 11, t: "Chutes montantes", d: "Vers le premier quart de la montée : plane depuis le rocher mobile.", img: [D("43-kh-final-mix-91-93-hollow-bastion-rising-falls")] },
    { id: "d94", n: "94-96", st: 11, t: "Portes de la Forteresse", d: "Cristal rouge, plate-forme mobile, puis Gravité pour faire descendre le coffre.", img: [D("44-kh-final-mix-94-96-hollow-bastion-castle-gates")] },
    { id: "d97", n: "97-99", st: 11, t: "Tour des passerelles", d: "Passage ouvert par l'énigme complète des livres, puis Gravité sur le coffre.", img: [D("45-kh-final-mix-97-99-hollow-bastion-lift-stop")] }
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
  { id: "p1", st: 8, t: "Ville de Traverse", d: "Ramène 51 Dalmatiens, puis parle à Pongo et Perdita." },
  { id: "p2", st: 6, t: "Agrabah", d: "Caverne aux Merveilles, Salle des ombres. Depuis la Salle principale, saute dans le vide à droite." },
  { id: "p3", st: 7, t: "Monstro", d: "Ventre 6, coffre sur une plate-forme verte en hauteur. Super Saut nécessaire." },
  { id: "p4", st: 8, t: "Atlantica", d: "Cachette d'Ariel : au fond à gauche du Canyon sous-marin, derrière le rocher. La page est dans un coffre." },
  { id: "p5", st: 9, t: "Ville d'Halloween", d: "Laboratoire du Dr Finkelstein : parle-lui, puis examine la bibliothèque." }
];
const COLISEE = [
  { id: "c1", st: 6, t: "Coupe Philoctète", d: "S'ouvre après la Serrure de la Ville de Traverse. Donne Gravité." },
  { id: "c1s", st: 6, t: "Coupe Philoctète, en solo", d: "Après avoir gagné la coupe : seul, sans Donald ni Dingo. Donne Combo." },
  { id: "c1t", st: 6, t: "Coupe Philoctète, temps limité", d: "Après avoir gagné la coupe : contre la montre. Donne Boost Tech." },
  { id: "c2", st: 8, t: "Coupe Pégase", d: "S'ouvre après Monstro. Donne Diskobolos." },
  { id: "c2s", st: 8, t: "Coupe Pégase, en solo", d: "Après avoir gagné la coupe : seul, sans Donald ni Dingo. Donne un Orichalque." },
  { id: "c2t", st: 8, t: "Coupe Pégase, temps limité", d: "Après avoir gagné la coupe : contre la montre. Donne une Matière noire." },
  { id: "c3", st: 11, t: "Coupe Hercule", d: "S'ouvre après la Serrure du Pays Imaginaire. Donne la Targe d'Hercule et les Marques Trio jaunes. Cloud laisse la Keyblade Chocobo d'acier." },
  { id: "c3s", st: 11, t: "Coupe Hercule, en solo", d: "Après avoir gagné la coupe : seul, sans Donald ni Dingo. Donne Coups critiques." },
  { id: "c3t", st: 11, t: "Coupe Hercule, temps limité", d: "Après avoir gagné la coupe : contre la montre. Donne Break Gravité." },
  { id: "c4", st: 11, t: "Coffre du Hall : Âme de héros", d: "S'ouvre après les coupes Philoctète, Pégase et Hercule. Attaque +10 : ta meilleure Keyblade pour la Forteresse." },
  { id: "c5", st: 13, t: "Coupe Hadès (49 rangs)", d: "S'ouvre après la Serrure de la Forteresse. Sauvegarde de reprise tous les dix rangs. Donne Trinité. En route : Bouclier Genji, Glacier X, Foudre X, Lionheart, Gravité X et le Rapport 8." },
  { id: "c5s", st: 13, t: "Coupe Hadès, en solo", d: "Après avoir gagné la coupe : seul, sans Donald ni Dingo. Donne Save the Queen (Donald)." },
  { id: "c5t", st: 13, t: "Coupe Hadès, temps limité", d: "Après avoir gagné la coupe : contre la montre, 20 minutes maximum. Donne Save the King (Dingo)." }
];

/* ---------------------------------------------------------------------------
   3 bis. CARTES POSTALES ET INVOCATIONS
   ------------------------------------------------------------------------- */
const CARDS = [
  { id: "e01", n: "1", st: 1, t: "Boutique d'objets", d: "Frappe le ventilateur du plafond.", img: [P("02-kh-final-mix-first-district-1")] },
  { id: "e02", n: "2", st: 1, t: "Toit de la Joaillerie", d: "Depuis le haut du Premier Quartier, saute sur le toit et passe derrière : la carte est dans un coffre.", img: [P("03-kh-final-mix-first-district-2-1"), P("04-kh-final-mix-first-district-2-2")] },
  { id: "e03", by: "t01", n: "3", st: 2, t: "Balcon du café", d: "La Trio bleue devant le café t'y fait monter. Coffre à côté.", img: [P("05-kh-final-mix-first-district-3-1"), P("06-kh-final-mix-first-district-3-2")] },
  { id: "e04", n: "4", st: 1, t: "Coffre-fort bleu", d: "Parle à Youfie dans la Chambre verte de l'Hôtel, puis examine le coffre-fort du Premier Quartier.", img: [P("07-kh-final-mix-first-district-4-1"), P("08-kh-final-mix-first-district-4-2")] },
  { id: "e05", n: "5", st: 7, t: "Atelier des Mogs", d: "Affiche à gauche du fourneau. Il faut la Trio verte pour monter.", img: [P("09-kh-final-mix-first-district-5")] },
  { id: "e06", n: "6", st: 8, t: "Maison de Geppetto", d: "Petit pot sur l'étagère. Geppetto s'installe en ville après Monstro.", img: [P("10-kh-final-mix-first-district-6")] },
  { id: "e07", n: "7", st: 1, t: "Deuxième Quartier, auvent", d: "Au-dessus du magasin de chaussures. Passe par la lampe.", img: [P("11-kh-final-mix-second-district-7")] },
  { id: "e08", n: "8 et 9", st: 4, t: "Horloge de la Salle des Machines", d: "Foudre sur le câble coupé du Troisième Quartier, puis les trois interrupteurs en hauteur, puis le cadran. Deux cartes d'un coup.", img: [P("12-kh-final-mix-second-district-8-9-1"), P("13-kh-final-mix-second-district-8-9-2-a"), P("14-kh-final-mix-second-district-8-9-2-b"), P("15-kh-final-mix-second-district-8-9-2-c"), P("16-kh-final-mix-second-district-8-9-3")] },
  { id: "e10", n: "10", st: 2, t: "Troisième Quartier, balcon", d: "Traverse la Salle des Machines, monte à l'échelle et rejoins le balcon par les toits. La carte est dans l'angle.", img: [P("17-kh-final-mix-third-district-10-1"), P("18-kh-final-mix-third-district-10-2"), P("19-kh-final-mix-third-district-10-3")] }
];
const CARD_REWARDS = "1 Pavillon, 2 Bout de mithril, 3 Mégapotion, 4 Mégaéther, 5 Mithril, 6 Élixir, 7 Mégalixir, 8 Orichalque, 9 Bonus PC, 10 Bonus Défense";

const SUMMONS = [
  { id: "v1", st: 5, w: "Ville de Traverse", t: "Simba", d: "Parle deux fois à Léon dans la Grotte Secrète, à ta 2e visite : il te donne l'Orbe de la terre. Apporte-la à la Bonne Fée." },
  { id: "v2", by: "a708", st: 6, w: "Agrabah", t: "Génie", d: "Automatique, à la fin d'Agrabah." },
  { id: "v3", by: "f2", st: 6, w: "Forêt des Rêves Bleus", t: "Bambi", d: "L'Orbe de la nature se gagne dans la Forêt des Rêves Bleus (le livre de Merlin), avec les Pages déchirées. Puis Bonne Fée." },
  { id: "v4", st: 7, w: "Monstro", t: "Dumbo", d: "Monstro, Bouche, une fois l'eau baissée (après le 1er combat contre Parasitocage) : un des coffres contient l'Orbe de l'eau. Apporte-la à la Bonne Fée." },
  { id: "v5", by: "s305", st: 10, w: "Pays Imaginaire", t: "Clochette", d: "Automatique, à la fin du monde." },
  { id: "v6", st: 12, w: "Ville de Traverse", t: "Mushu", d: "Le Dragon de la Forteresse laisse l'Orbe de feu. Apporte-la à la Bonne Fée." }
];

/* ---------------------------------------------------------------------------
   3 ter. OBJETS RARES, MINI-JEUX, RAPPORTS
   Volontairement sans les coffres ordinaires (potions, blocs Gummi, bouts de mithril).
   ------------------------------------------------------------------------- */
const RARE = [
  { id: "h07", st: 3, w: "Ville de Traverse", t: "Bonus Défense", d: "Éteins avec Glacier les quatre lampes devant la boutique du Premier Quartier." },
  { id: "h15", st: 2, w: "Pays des Merveilles", t: "Bonus Défense", d: "Pièce mystérieuse, par le trou de la cheminée grise : allume la lampe de gauche. Celle de droite fait apparaître le tableau vers la zone fermée." },
  { id: "h70", st: 11, w: "Pays des Merveilles", t: "Orichalque", d: "Forêt des lotus : plane depuis le grand lotus jusqu'à la plate-forme d'en face." },
  { id: "h35", st: 4, w: "Jungle Profonde", t: "Orichalque", d: "Grotte de la cascade, un des quatre coffres au fil de la montée." },
  { id: "h44", st: 6, w: "Agrabah", t: "Bague Brasier", d: "Hauteurs du Souk, de volet en volet. Sinon 450 munnies à la Joaillerie." },
  { id: "h49", st: 6, w: "Agrabah", t: "Bague Foudre", d: "Caverne, Salle des reliques, en face de l'arrivée. Sinon 450 munnies à la Joaillerie." },
  { id: "h55", st: 6, w: "Agrabah", t: "Bonus Défense", d: "Caverne, Salle du trésor, sur la cheminée." },
  { id: "h57", st: 7, w: "Monstro", t: "Super Saut", d: "Bouche de Monstro, coffre sur le bateau de Geppetto. L'eau baisse après le 1er combat contre Parasitocage. Il ouvre presque tout le reste du monde." },
  { id: "h71", st: 8, w: "Atlantica", t: "Orichalque", d: "Canyon sous-marin : frappe le point lumineux au sol, un gros coffre apparaît en hauteur. Pas besoin du dauphin." },
  { id: "h72", st: 9, w: "Ville d'Halloween", t: "Bonus Attaque", d: "Longe le mur à gauche de la Cour du laboratoire, puis accroche-toi à la paroi avec Super Saut." },
  { id: "h73", st: 9, w: "Ville d'Halloween", t: "Bonus Défense", d: "Colline aux citrouilles : Brasier sur la plate-forme métallique pour l'activer, puis coffre en hauteur." },
  { id: "h74", st: 9, w: "Ville d'Halloween", t: "Orichalque", d: "Manoir d'Oogie, dans une cage. Passerelle à droite de l'entrée, après Am, Stram et Gram." },
  { id: "h75", st: 11, w: "Pays Imaginaire", t: "Orichalque", d: "Nid-de-pie, en haut du mât." },
  { id: "h76", st: 11, w: "Forteresse Oubliée", t: "Bonus PC", d: "Après Riku, en haut des escaliers : rebord du pilier de droite, en sautant." },
  { id: "h77", st: 11, w: "Forteresse Oubliée", t: "Bonus PC", d: "Salle de lecture : grimpe sur les bibliothèques jusqu'au pilier à gauche du rayon K." },
  { id: "h78", st: 11, w: "Forteresse Oubliée", t: "Orichalque", d: "Sous-sols : cristal rouge pour dévier l'ascenseur, puis Gravité pour faire descendre le coffre." },
  { id: "h79", st: 11, w: "Forteresse Oubliée", t: "Orichalque", d: "Balcon, par les plates-formes." },
  { id: "h80", st: 11, w: "Forteresse Oubliée", t: "Orichalque", d: "Rempart de l'emblème, à gauche, avant d'activer le cristal bleu." },
  { id: "h81", st: 12, w: "Forteresse Oubliée", t: "Bonus Défense", d: "Bas des Chutes montantes : saute dans la bulle face à l'arche de pierre, elle t'emmène sous l'eau." },
  { id: "h82", st: 13, w: "Fin du Monde", t: "Bonus PC", d: "Dimension du Néant, après les ennemis, derrière le coffre précédent." },
  { id: "h83", st: 13, w: "Fin du Monde", t: "Bonus PC", d: "Pandémonium, pilier d'Atlantica : coffre posé au sol." },
  /* Tour de l'Horloge : une porte par heure du chrono de jeu (source unique : Gamer Guides). Seules les portes utiles sont listées. */
  { id: "h84", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 1 h : Orichalque", d: "1, 13, 25, 37, 49 h… au chrono de jeu." },
  { id: "h85", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 2 h : Bonus Attaque", d: "2, 14, 26, 38, 50 h… au chrono de jeu." },
  { id: "h86", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 4 h : Bonus Attaque", d: "4, 16, 28, 40, 52 h… au chrono de jeu." },
  { id: "h87", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 5 h : Bonus PC", d: "5, 17, 29, 41, 53 h… au chrono de jeu." },
  { id: "h88", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 7 h : Bonus PC", d: "7, 19, 31, 43, 55 h… au chrono de jeu." },
  { id: "h89", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 8 h : Bonus Défense", d: "8, 20, 32, 44, 56 h… au chrono de jeu." },
  { id: "h90", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 9 h : Orichalque", d: "9, 21, 33, 45, 57 h… au chrono de jeu." },
  { id: "h91", st: 11, w: "Pays Imaginaire", t: "Horloge, porte de 10 h : Bonus Défense", d: "10, 22, 34, 46, 58 h… au chrono de jeu." }
];

/* Mini-jeux : score utile et récompense. La Forêt s'ouvre page par page. */
const FO = "Forêt des Rêves Bleus";
const GAMES = [
  { id: "g1", st: 5, w: "Jungle Profonde", t: "Surf de la Jungle, 5 parcours", d: "Serrure scellée, saute dans l'arbre creux. En Final Mix, dans l'ordre : Élixir, Bonus PC, Matière noire, Bonus Défense, Bonus Attaque.", url: KHD + "quetes-mini-jeux-jungle-profonde.html" },
  { id: "g2", st: 5, w: "Jungle Profonde", t: "Course de lianes, 4 modes", d: "Touche la fleur du point de sauvegarde de la Jungle de lianes Sud. Rien à gagner, mais compte dans le Carnet.", url: KHD + "quetes-mini-jeux-jungle-profonde.html" },
  { id: "f1", st: 5, w: FO, t: "Maison de Winnie", d: "Par le livre de Merlin. Tronc couché : Bout de mithril. Cheminée : Mégaéther. Placard : Élixir." },
  { id: "f2", st: 6, w: FO, t: "Arbre à Miel (1 page)", d: "Protège le ballon des abeilles. Donne l'Orbe de la nature (Bambi). Vise 100 points pour Transe." },
  { id: "f3", st: 7, w: FO, t: "Bloque-Tigrou (2 pages)", d: "Saute là où Tigrou va retomber pour sauver les carottes. Vise 150 points pour Transe." },
  { id: "f4", st: 8, w: FO, t: "Balançoire de Winnie (3 pages)", d: "Entre 20 et 29 m, tu retrouves la queue de Bourriquet : Stop s'améliore. Vise 40 m pour Transe." },
  { id: "f5", st: 8, w: FO, t: "Terrain de jeu (4 pages)", d: "Suis Tigrou de souche en souche, puis casse le pot. Cinq noix rares à rapporter une par une à Maître Hibou : dont Bonus PC, Bonus Défense et Orichalque. Garde un Bonus Attaque, l'une d'elles s'échange contre." },
  { id: "f6", st: 9, w: FO, t: "Chemin boueux, puis la Serrure (5 pages)", d: "Retrouve les cinq amis de Winnie, en moins de 5 minutes pour Transe. Donne la Bague d'XP. La Serrure compte pour la fin secrète." }
];

/* ---------------------------------------------------------------------------
   3 quater. BREVETS DES BOLETS BLANCS — les sept réunis donnent la Targe des rêves
   Chaque monde ne demande que certains sorts. `w` = le trajet le plus court :
   quatre brevets dans la Jungle, puis un à Agrabah, Atlantica et Halloween.
   ------------------------------------------------------------------------- */
const U = n => "https://universalsoluce.com/images/games/kh/secrets/boletsblancs" + n + ".jpg";
const US = "https://universalsoluce.com/18/kh/guide/quetesannexes/";
const PARTOUT = "Aussi : Ville de Traverse (Hôtel, Chambre rouge), Forêt des lotus, Salle du trésor, Épave d'Atlantica, Cimetière d'Halloween.";
const BREVETS = [
  { id: "w01", st: 5, w: "Jungle Profonde", t: "Brevet Brasier", d: "Campement ou Cabane. Il tremble de froid : lance Brasier trois fois. " + PARTOUT, img: [U(4)] },
  { id: "w02", st: 5, w: "Jungle Profonde", t: "Brevet Glacier", d: "Campement ou Cabane. Il a chaud et s'évente : lance Glacier trois fois. " + PARTOUT, img: [U(3)] },
  { id: "w03", st: 5, w: "Jungle Profonde", t: "Brevet Foudre", d: "Campement ou Cabane. Une lumière s'allume au-dessus de lui : lance Foudre trois fois. " + PARTOUT, img: [U(5)] },
  { id: "w04", st: 5, w: "Jungle Profonde", t: "Brevet Soin", d: "Campement ou Cabane. Il s'allonge au sol : lance Soin trois fois. Seul autre endroit : la Fin du Monde.", img: [U(7)] },
  { id: "w05", st: 6, w: "Agrabah", t: "Brevet Gravité", d: "Caverne, Salle du trésor. Il flotte en l'air : lance Gravité trois fois. Seul autre endroit : la Fin du Monde.", img: [U(9)] },
  { id: "w06", st: 8, w: "Atlantica", t: "Brevet Stop", d: "Soute de l'Épave ou Grotte sous-marine. Il ne bouge plus : lance Stop trois fois. Seul autre endroit : la Fin du Monde.", img: [U(8)] },
  { id: "w07", st: 9, w: "Ville d'Halloween", t: "Brevet Rafale", d: "Cimetière. Il tourne sur lui-même : lance Rafale trois fois. Seul autre endroit : la Fin du Monde.", img: [U(6)] }
].map(i => ({ ...i, url: US + "1125" }));

/* Rapports d'Ansem : tous liés à un boss ou à Aerith (champ `by`, voir LINKS) */
const REPORTS = [
  ["r01", 1, 6, "Agrabah", "Génie Jafar", "b33"], ["r02", 2, 12, "Forteresse Oubliée", "Aerith, Salle de lecture", "s606"],
  ["r03", 3, 8, "Atlantica", "Triton, après Ursula", "b02"], ["r04", 4, 12, "Forteresse Oubliée", "Aerith, Salle de lecture", "s606"],
  ["r05", 5, 11, "Forteresse Oubliée", "Maléfique", "b09"], ["r06", 6, 12, "Forteresse Oubliée", "Aerith, Salle de lecture", "s606"],
  ["r07", 7, 9, "Ville d'Halloween", "Oogie Boogie", "b04"], ["r08", 8, 13, "Colisée de l'Olympe", "Hadès, Coupe Hadès, rang 10", "c5"],
  ["r09", 9, 10, "Pays Imaginaire", "Capitaine Crochet", "b07"], ["r10", 10, 12, "Forteresse Oubliée", "Aerith, Salle de lecture", "s606"],
  ["r11", 11, 13, "Agrabah", "Kurt Ziza", "b15"], ["r12", 12, 13, "Colisée de l'Olympe", "Séphiroth, Match de Platine", "b18"],
  ["r13", 13, 13, "Forteresse Oubliée", "L'Inconnu", "b19"]
].map(([id, n, st, w, d, by]) => ({ id, st, w, by, t: "Rapport " + n, d }));

/* ---------------------------------------------------------------------------
   4. HISTOIRE — `o: 1` = étape facultative (jamais cochée d'office)
   `url` = page de soluce française illustrée correspondant exactement au monde
   ------------------------------------------------------------------------- */
const STORY = [
  { id: "a1", st: 0, w: "Salle de l'Éveil et Îles du Destin", url: KHD + "solution-iles-du-destin.html",
    tip: "Tu ne reviendras jamais ici : finis les étapes marquées « avant de partir ». Bouclier ou épée ? Rien n'est un mauvais choix. En mode Critique, le bouclier apprend tôt Parade, Pétale garde et Dernières Forces.",
    items: [
      { id: "a101", t: "Choisir l'arme gardée et l'arme abandonnée", d: "Épée : attaque. Bouclier : défense et 8 emplacements d'objets. Sceptre : MP. Celle que tu abandonnes baisse sa statistique." },
      { id: "a102", t: "Répondre aux trois enfants", d: "Toujours la 1re réponse : niveaux rapides jusqu'à 50. Toujours la 2e : rythme constant. Toujours la 3e : lent, puis rapide après 50." },
      { id: "a103", t: "Boss : Darkside", d: "Perdre ne change rien à l'histoire." },
      { id: "a104", t: "Jour 1 : le radeau", d: "Un rondin sur la plage, un sur l'îlot de Riku, la corde près de Tidus, le drap dans la cabane de l'arbre. N'accepte pas les indices de Kairi : tu auras une Potion + au lieu d'une Potion." },
      { id: "a105", o: 1, t: "Avant de partir : duels", d: "Tidus, Selphie et Wakka, puis les trois ensemble. Battre Riku donne 5 XP et une Potion à chaque fois." },
      { id: "a106", o: 1, t: "Avant de partir : course contre Riku", d: "Gagner donne une Jolie pierre. Évite le pont, longe la tour de bois par la droite, touche l'étoile et reviens entre les arbres." },
      { id: "a107", t: "Jour 2 : les provisions", d: "3 champignons (cavité près du radeau, bosquet à gauche de la tour, Cachette Secrète), 1 œuf (grand palmier près de la cabane), 2 noix de coco jaunes, 3 poissons, l'eau derrière la cabane." },
      { id: "a108", o: 1, t: "Avant de partir : Collier Carapace", d: "Dans la Baie, lance la caisse contre le mur du fond et saute dans la petite grotte en hauteur." },
      { id: "a109", t: "La tempête, puis Darkside", d: "L'épée en bois ne sert à rien : fuis vers l'îlot de Riku pour obtenir la Keyblade, puis va à la Cachette Secrète." }
    ]},
  { id: "a2", st: 1, w: "Ville de Traverse, 1re visite", url: KHD + "solution-ville-de-traverse.html",
    tip: "Les cartes postales se glissent dans la boîte rouge du Premier Quartier, contre des objets. Elles sont dans la tournée de la Ville de Traverse.",
    items: [
      { id: "a201", t: "Parler à Cid", d: "Joaillerie du Premier Quartier. C'est aussi un point de sauvegarde." },
      { id: "a202", t: "Explorer les trois quartiers", d: "Deuxième Quartier avec l'Hôtel et la Salle des Machines, puis le Troisième. Reviens ensuite à la Joaillerie." },
      { id: "a203", t: "Boss : Léon", d: "Gagner rapporte 30 XP et un Élixir. Perdre ne bloque rien." },
      { id: "a204", t: "Boss : Armure Gardienne", d: "Au Troisième Quartier. Donald et Dingo te rejoignent. Débloque Brasier, Roulade et les Marques Trio bleues." }
    ]},
  { id: "a3", st: 2, w: "Pays des Merveilles", url: KHD + "solution-pays-des-merveilles.html",
    tip: "Sur la table : bouteille bleue pour rapetisser, rouge pour grandir. En forêt : donne une Potion à la fleur jaune pour grandir, mange la noix de l'arbre central pour rapetisser.",
    items: [
      { id: "a301", t: "Entrer au Jardin royal", d: "Pousse le lit de la Pièce mystérieuse avant de rapetisser : il cache le passage." },
      { id: "a302", t: "Réunir les quatre preuves", d: "Trace de pas : boîte rose de l'espace fermé, en forêt. Marque de griffes : sur la cheminée, en sautant depuis le robinet. Épine : au fond de la forêt, sur une feuille. Odeur : par le trou de l'arbre central. Au passage, le Chat t'offre le sort Glacier." },
      { id: "a303", t: "Procès et boss : la Reine et sa tour", d: "Plus tu as de preuves, moins tu risques de voir Donald ou Dingo enfermé." },
      { id: "a304", t: "Rouvrir le fond de la forêt", d: "Redeviens grand et pousse le rocher dans l'eau : tu gagnes l'accès à une Trio bleue et aux Dalmatiens 13-15." },
      { id: "a305", t: "Allumer les deux lampes", d: "Jardin privé, porte de gauche, Pièce mystérieuse à l'envers : passe par la cheminée puis la table." },
      { id: "a306", t: "Boss : Maître des Tours, puis la Serrure", d: "Sauvegarde avant de reparler au Chat dans la pièce normale." }
    ]},
  { id: "a4", st: 3, w: "Colisée de l'Olympe", url: KHD + "solution-colisee.html",
    tip: "Va d'abord ici, pas dans la Jungle : là-bas, tu ne peux pas repartir avant d'avoir retrouvé Donald et Dingo.",
    items: [
      { id: "a401", t: "L'entraînement de Philoctète", d: "Deux séries de tonneaux à casser contre la montre. Donne Foudre." },
      { id: "a402", t: "Le billet d'Hadès", d: "Ressors du Hall, puis montre le billet à Philoctète." },
      { id: "a403", t: "Éliminatoires et boss : Cloud", d: "Sept combats. Perdre contre Cloud ne bloque rien." },
      { id: "a404", t: "Boss : Cerbère", d: "Fais le plein d'objets de soin avant." },
      { id: "a405", t: "Parler à Cloud en sortant", d: "Donne Aquilon, une excellente attaque." }
    ]},
  { id: "a5", st: 4, w: "Jungle Profonde", url: KHD + "solution-jungle-profonde.html",
    tip: "Avec Tarzan dans l'équipe, les Marques Trio ne marchent plus. Garde Donald et Dingo pour les activer.",
    items: [
      { id: "a501", t: "Sabor, puis le Campement", d: "L'issue du premier combat ne compte pas. Sors de la cabane, saute dans le vide, puis dans l'arbre creux." },
      { id: "a502", t: "Les six diapositives", d: "Toutes au Campement : sommet de la Tente, bout de l'espace à gauche, toile juste au-dessus, près du tableau noir, bagages face à l'entrée, bagages près du globe." },
      { id: "a503", t: "Trouver Kerchak", d: "Marais, dos des hippopotames, liane, puis la vigne jusqu'au Dôme du Grand Arbre et la Cabane." },
      { id: "a504", t: "Sauver les gorilles", d: "Campement, Dôme, Cabane, Fourré de bambous, Falaise. Retourne ensuite voir Jane." },
      { id: "a505", t: "Boss : Sabor", d: "Au Fourré de bambous." },
      { id: "a506", t: "Libérer Jane", d: "Dôme du Grand Arbre : casse le gros fruit noir du tronc." },
      { id: "a507", t: "Boss : Clayton et le Furtif", d: "À la Falaise. Donne le sort Soin." },
      { id: "a508", t: "Sceller la Serrure", d: "Tout en haut de la Grotte de la cascade. Donne la Keyblade Primitive et les Marques Trio rouges." }
    ]},
  { id: "a6", st: 5, w: "Ville de Traverse, 2e visite", url: KHD + "solution-retour-ville-de-traverse.html",
    tip: "Rends les Dalmatiens à Pongo et Perdita à chaque passage : les récompenses tombent par paliers.",
    items: [
      { id: "a601", t: "Rejoindre Léon dans la Grotte Secrète", d: "Par la Ruelle : une Trio rouge ouvre la grille. Parle-lui deux fois pour l'Orbe de la terre." },
      { id: "a602", t: "Cid, puis Merlin", d: "Apporte à Merlin le livre que Cid te confie." },
      { id: "a603", t: "Retrouver le groupe", d: "Au Troisième Quartier, dans la Maisonnette en haut des marches." },
      { id: "a604", t: "Sonner la cloche trois fois", d: "Deuxième Quartier, toit de la Salle des Machines : une Trio rouge dégage la corde." },
      { id: "a605", t: "Boss : Armure Inversée, puis la Serrure", d: "Donne Rafale." },
      { id: "a606", o: 1, t: "Bonus : Coupe Philoctète", d: "Au Colisée. Donne Gravité." }
    ]},
  { id: "a7", st: 6, w: "Agrabah", url: KHD + "solution-agrabah.html",
    tip: "Les rues se ferment : circule par les toits. Les volets en bois cèdent si tu restes dessus. Aladdin est indispensable pour les statues de la Caverne.",
    items: [
      { id: "a701", t: "Libérer le Tapis", d: "Maison d'Aladdin, par la Ruelle puis les stores de la Rue principale. Déplace le meuble." },
      { id: "a702", t: "Sauver Aladdin", d: "Dans le Désert, avec le Tapis." },
      { id: "a703", t: "Ouvrir la route du palais", d: "Deux serrures : derrière un meuble chez Aladdin pour le Souk, puis en hauteur dans le Souk pour les Portes du palais." },
      { id: "a704", t: "Boss : Mille-pots", d: "Des Portes du palais jusqu'à l'Entrée de la ville." },
      { id: "a705", t: "Boss : Tête de Tigre", d: "Dans le Désert. Vise les yeux." },
      { id: "a706", t: "Ouvrir la Salle du trésor", d: "Salle principale, saute à droite vers la Salle des ombres (Page déchirée), remonte la cascade vers la Salle du silence, puis Brasier sur le pilier de la Salle secrète." },
      { id: "a707", t: "Boss : Jafar, puis Génie Jafar", d: "Sauvegarde dans la Salle du trésor entre les deux. Améliore Glacier, puis Brasier." },
      { id: "a708", t: "S'enfuir en tapis", d: "Débloque Lampe magique, l'invocation Génie et les Marques Trio vertes." }
    ]},
  { id: "a8", st: 7, w: "Monstro", url: KHD + "solution-monstro.html",
    tip: "Perdu ? Choisis les passages gardés par un Requiem vert, le petit Sans-cœur soigneur. La baleine t'avale quand tu voles vers Atlantica.",
    items: [
      { id: "a801", t: "Suivre Pinocchio", d: "Parle à Geppetto sur l'épave, puis entre dans le Ventre 1." },
      { id: "a802", t: "Traverser les ventres", d: "1 (en haut à gauche) → 2 → 3 → 2 en hauteur → 5 → 6 → 5 en hauteur → derrière les tonneaux → Intestin." },
      { id: "a803", t: "Boss : Parasitocage", d: "Riku se bat avec toi." },
      { id: "a804", o: 1, t: "Prendre Super Saut et le reste", d: "L'eau de la Bouche a baissé : coffre du bateau d'abord. C'est le bon moment pour vider les ventres avant de finir." },
      { id: "a805", t: "Boss : Parasitocage, dans l'Estomac", d: "Par la Gorge, au-dessus de l'entrée du Ventre 1. Donne Stop." },
      { id: "a806", o: 1, t: "Bonus : deux Keyblades en ville", d: "Bonne étoile chez Geppetto, derrière la Joaillerie. Clairvoyante chez Merlin, avec les sept sorts de base." },
      { id: "a807", o: 1, t: "Bonus : Coupe Pégase", d: "Au Colisée. Donne Diskobolos." }
    ]},
  { id: "s1", st: 8, w: "Atlantica", url: KHD + "solution-atlantica.html",
    tip: "Le bouton de saut fait monter ; Carré (Y sur Switch) fait descendre. Coquillages : frappe les blancs, Brasier sur les rouges, Foudre sur les jaunes, Glacier sur les bleus.",
    items: [
      { id: "s101", t: "Rejoindre le palais", d: "Mer d'Atlantica → Couloir des Courants (longe la paroi de droite) → grotte → Canyon sous-marin → Chemin du palais. Suis les tridents dorés." },
      { id: "s102", o: 1, t: "Fouiller la Cachette d'Ariel", d: "Au fond à gauche du Canyon, derrière le rocher. La Page déchirée est dans un coffre." },
      { id: "s103", t: "S'accrocher au dauphin", d: "D'abord dans le Canyon, puis dans la Mer d'Atlantica une fois les ennemis éliminés : il te fait passer le courant jusqu'à l'Épave." },
      { id: "s104", t: "Prendre le Cristal royal dans l'Épave", d: "Coffre près des fenêtres du grand navire. Le requin attaque : tu peux le combattre dehors." },
      { id: "s105", t: "Retour chez Ariel, puis au palais", d: "Triton détruit le cristal ; Ursula vole ensuite le Trident." },
      { id: "s106", t: "Ouvrir le Repaire d'Ursula", d: "Chasse le requin, puis examine l'interrupteur à gauche dans la zone de l'Épave : Sébastien l'active." },
      { id: "s107", t: "Boss : Ursula", d: "Récompense : Super Nage. Voir la fiche boss." },
      { id: "s108", t: "Remonter le Couloir des Courants", d: "Avec la Super Nage. Boss : Ursula géante, qui donne Foudre +." },
      { id: "s109", t: "Sceller la Serrure chez Ariel", d: "Donne la Keyblade Trésor des mers. Repars en passant par Agrabah, sinon le bateau pirate peut t'intercepter." }
    ]},
  { id: "s2", st: 9, w: "Ville d'Halloween", url: KHD + "solution-ville-halloween.html",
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
  { id: "s3", st: 10, w: "Pays Imaginaire", url: KHD + "solution-pays-imaginaire.html",
    tip: "Le monde le plus rentable : Soin +, Arcanes, Vol Plané, l'invocation Clochette et la Harpe féérique (attaque +8).",
    items: [
      { id: "s301", t: "Sortir de la cale", d: "Échelle → porte à droite → trou au sol → Frigo → Cuisine → trou du plafond → Cabine." },
      { id: "s302", t: "Trio verte de la Cabine", d: "Fait descendre l'échelle vers la Cabine du Capitaine." },
      { id: "s303", t: "Boss : Anti Sora", d: "Ouvre ensuite le coffre du lit : Dalmatiens 88-90." },
      { id: "s304", t: "Boss : Capitaine Crochet", d: "Tu sais voler. Donne Arcanes." },
      { id: "s305", t: "Tour de l'Horloge", d: "Un cadran affiche une heure différente : frappe sa grande aiguille pour révéler la Serrure." }
    ]},
  { id: "s4", st: 11, w: "Avant la Forteresse : le grand tour", url: KHD + "solution-pays-imaginaire.html",
    tip: "Le meilleur moment pour rattraper : le Vol Plané ouvre presque tout. Fais les tournées de l'accueil, monde par monde.",
    items: [
      { id: "s401", o: 1, t: "Coupe Hercule", d: "Débloque les Marques Trio jaunes. Coche-la et elles apparaissent dans le guide." },
      { id: "s402", o: 1, t: "Prendre Âme de héros", d: "Coffre du Hall du Colisée, une fois les coupes Philoctète, Pégase et Hercule gagnées." },
      { id: "s403", o: 1, t: "Rafale + au Pays Imaginaire", d: "Derrière la Trio jaune de la Cale. Très utile pour les boss qui suivent." },
      { id: "s404", o: 1, t: "Réclamer la page des 51 Dalmatiens", d: "Chez Pongo et Perdita." },
      { id: "s405", t: "Faire installer le Navigummi par Cid", d: "Premier Quartier de la Ville de Traverse. Ouvre la route de la Forteresse." }
    ]},
  { id: "s5", st: 11, w: "Forteresse Oubliée, 1re visite", url: KHD + "solution-forteresse-oubliee.html",
    tip: "Fais le plein d'Élixirs et d'Éthers. Tu enchaînes Maléfique, le Dragon puis Riku.",
    items: [
      { id: "s501", t: "Monter les Chutes avec la Bête", d: "Tu n'as plus qu'une épée en bois : laisse la Bête frapper." },
      { id: "s502", t: "Ouvrir la grande porte par les sous-sols", d: "Laisse-toi tomber dans les Fondations, prends la bulle, la Bête brise les grilles, puis active les interrupteurs." },
      { id: "s503", t: "Boss : Riku (Hall)", d: "Débloque les Marques Trio blanches." },
      { id: "s504", t: "Livres : ouvrir la suite", d: "Khama 8 dans le rayon K. Prends Taon 6 sur le bureau de l'étage, échange-le contre Mava 6 dans le rayon T, puis l'interrupteur derrière." },
      { id: "s505", o: 1, t: "Livres : ouvrir le passage bonus", d: "Azar 3 (Trio verte) → A. Mava 6 → M. Saleg 6 → S. Nahara 5 → N. Mava 3 → M. Hafé 4 → H. Mène aux Dalmatiens 97-99." },
      { id: "s506", t: "Quatre bouts d'emblème (Hall)", d: "1. Brise les vases près de la statue. 2. Trio rouge. 3. Pousse la statue sur la marque au sol. 4. Allume les huit bougies avec Brasier." },
      { id: "s507", t: "Monter à la Chapelle", d: "Cristaux rouges et bleus. Dalmatiens 94-96 en chemin." },
      { id: "s508", t: "Boss : Maléfique, puis le Dragon", d: "Sauvegarde entre les deux." },
      { id: "s509", t: "Boss : Riku possédé (Grand Hall)", d: "Le mur du jeu. Seul, sans invocation. Donne Ragnarok." },
      { id: "s510", t: "Redescendre en Ombre", d: "Laisse-toi tomber de niveau en niveau jusqu'au Hall et rejoins Kairi." }
    ]},
  { id: "s6", st: 12, w: "Ville de Traverse, puis Forteresse", url: KHD + "solution-ville-de-traverse-3.html",
    tip: "Les Sans-cœur sont plus forts partout et les espèces spéciales pour la synthèse apparaissent.",
    items: [
      { id: "s601", t: "Grotte Secrète : Navigummi et Tendre promesse", d: "Parle à Cid, examine le dessin au fond de la grotte, puis Kairi." },
      { id: "s602", o: 1, t: "Mushu chez la Bonne Fée", d: "Échange l'Orbe de feu du Dragon." },
      { id: "s603", o: 1, t: "Tournée des Trio blanches", d: "Commence par le Pays des Merveilles : As de cœur (+7, MP +2)." },
      { id: "s604", o: 1, t: "Retour au Grand Hall", d: "Coffre tout en haut : Souvenir perdu (+11, MP −1). Dalmatiens 61-63." },
      { id: "s605", t: "Boss : Béhémoth, puis la Serrure", d: "Donne Brasier X." },
      { id: "s606", o: 1, t: "Aerith et Belle (Salle de lecture)", d: "Aerith : Soin X, en lui parlant plusieurs fois. Belle : Rose éternelle, attaque +13 !" }
    ]},
  { id: "s7", st: 13, w: "Fin du Monde", url: KHD + "solution-fin-du-monde.html",
    tip: "Avant le dernier combat, regarde « Fins secrètes » sur l'accueil : les conditions changent selon la difficulté.",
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
  { id: "b20", st: 0, n: "Darkside", w: "Salle de l'Éveil, puis Îles du Destin", r: "Suite de l'histoire", url: KHD + "solution-salle-de-eveil.html",
    s: ["Frappe ses mains quand il enfonce le poing dans le sol.", "À genoux, il tire des projectiles lents : renvoie-les d'un coup bien placé.", "Les petits Sans-cœur qu'il fait naître laissent de quoi te soigner."] },
  { id: "b21", st: 1, n: "Léon", w: "Ville de Traverse", r: "30 XP, Élixir", url: KHD + "solution-ville-de-traverse.html",
    s: ["Reste près de lui et tourne autour.", "Frappe juste après un coup raté.", "Une défaite ne change rien à l'histoire."] },
  { id: "b22", st: 1, n: "Armure Gardienne", w: "Ville de Traverse, Troisième Quartier", r: "Cor de bravoure, Brasier, Roulade, Trio bleues", url: KHD + "solution-ville-de-traverse.html",
    s: ["Élimine d'abord les pieds et les bras, le torse en dernier.", "Recule quand les bras tournoient ou que les pieds s'élèvent.", "Seul, le torse charge en tournant : tu peux le parer."] },
  { id: "b23", st: 2, n: "La Reine et sa tour", w: "Pays des Merveilles", r: "Suite de l'histoire", url: KHD + "solution-pays-des-merveilles.html",
    s: ["Assomme la Reine : ses cartes tombent avec elle.", "Profite du calme pour casser les cages, puis les engrenages de la tour.", "Dès qu'elle se réveille, retourne la sonner."] },
  { id: "b24", st: 2, n: "Maître des Tours", w: "Pays des Merveilles", m: "Surtout pas Brasier", r: "Sceau Atomnium", url: KHD + "solution-pays-des-merveilles.html",
    s: ["Seule la tête est fragile : monte sur la table ou fais-le tomber.", "Il allume ses bras au foyer : ses boules de feu se renvoient à la Keyblade.", "Colle-le et enchaîne les combos aériens."] },
  { id: "b25", st: 3, n: "Cloud", w: "Colisée, Éliminatoires", r: "Suite de l'histoire", url: KHD + "solution-colisee.html",
    s: ["Saute pour éviter ses charges.", "Attaque dès qu'il rate.", "Perdre ne bloque rien."] },
  { id: "b26", st: 3, n: "Cerbère", w: "Colisée", r: "Souffle de l'Enfer, puis Aquilon", url: KHD + "solution-colisee.html",
    s: ["Deux coups sur une tête, puis roulade arrière avant la morsure.", "Il se cabre ? Saute : l'onde de choc arrive.", "Son dos est l'endroit le plus sûr pour frapper."] },
  { id: "b27", st: 4, n: "Sabor", w: "Jungle Profonde", r: "Dent de fauve", url: KHD + "solution-jungle-profonde.html",
    s: ["Roulade sur ses bonds, puis riposte aussitôt.", "Aquilon l'étourdit.", "S'il disparaît dans les fourrés, ne reste pas immobile."] },
  { id: "b28", st: 4, n: "Clayton et le Furtif", w: "Jungle Profonde, Falaise", r: "Soin", url: KHD + "solution-jungle-profonde.html",
    s: ["Roule pour éviter les tirs et vise Clayton, il se soigne.", "Il revient à plein HP sur une monture invisible : frappe-la jusqu'à ce qu'il tombe.", "Concentre-toi ensuite sur le Furtif, bien plus dangereux que lui."] },
  { id: "b29", st: 5, n: "Armure Inversée", w: "Ville de Traverse, Deuxième Quartier", m: "Soin", r: "Rafale", url: KHD + "solution-retour-ville-de-traverse.html",
    s: ["Quelques coups suffisent pour qu'elle se retourne.", "Casse les bras, puis les pieds, puis le torse.", "Le torse tire des sphères de lumière : roule derrière lui."] },
  { id: "b30", st: 6, n: "Mille-pots", w: "Agrabah", m: "Soin", r: "Lazurite", url: KHD + "solution-agrabah.html",
    s: ["Commence par la tête, loin des coups de queue.", "Quand il se disloque, détruis vite les cruches : elles se remplacent.", "Aquilon marche très bien."] },
  { id: "b31", st: 6, n: "Tête de Tigre", w: "Agrabah, Désert", m: "Soin", r: "Accès à la Caverne", url: KHD + "solution-agrabah.html",
    s: ["Monte sur le cou ou le museau et vise les yeux, en combos courts.", "Quand elle se secoue, arrête de frapper et tiens bon.", "Ses lasers se parent. Ne reste pas face à la gueule."] },
  { id: "b32", st: 6, n: "Jafar", w: "Caverne aux Merveilles", m: "Soin. Il se protège de la magie", r: "Glacier +", url: KHD + "solution-agrabah.html",
    s: ["Ignore le Génie, invincible. Ses coups laissent des sphères de HP.", "Cours sur Jafar quand il prépare un sort, saute des plates-formes pour l'atteindre.", "Grande attaque de glace : colle-toi au mur."] },
  { id: "b33", st: 6, n: "Génie Jafar", w: "Caverne aux Merveilles", m: "Soin", r: "Brasier +, Rapport 1", url: KHD + "solution-agrabah.html",
    s: ["Ne frappe pas Jafar : seule la lampe compte.", "C'est Iago qui la porte. Attends qu'il passe à portée.", "Il la pose parfois au sol : fonce."] },
  { id: "b34", st: 7, n: "Parasitocage", w: "Monstro, Intestin", m: "Soin", r: "Transe (Dingo)", url: KHD + "solution-monstro.html",
    s: ["Son dos ne craint rien : vise le torse et la tête.", "Il n'attaque qu'avec les bras.", "Riku t'aide."] },
  { id: "b35", st: 7, n: "Parasitocage, 2e combat", w: "Monstro, Estomac", m: "Soin", r: "Stop, puis la fin du monde", url: KHD + "solution-monstro.html",
    s: ["Le sol acide blesse : reste collé au monstre.", "Attaque en sautant pour passer au-dessus des bras.", "Quand il s'effondre, frappe la bouche."] },
  { id: "b01", st: 8, n: "Ursula", w: "Atlantica", m: "Brasier, Soin", r: "Super Nage", url: KHD + "solution-atlantica.html",
    s: ["Vise le chaudron avec Brasier, le sort le moins cher en MP. Après environ huit tirs, il s'illumine.", "Ursula est sonnée : frappe-la à fond, puis recommence.", "À court de MP ? Frappe ses deux murènes, elles en rendent."] },
  { id: "b02", st: 8, n: "Ursula géante", w: "Atlantica", m: "Rafale, Soin", r: "Foudre +, Rapport 3", url: KHD + "solution-atlantica.html",
    s: ["Frappe la tête par les côtés ou l'arrière, sous Rafale.", "Si elle t'aspire, fuis vers le bas en Super Nage.", "Une réplique avant une attaque annonce les éclairs : éloigne-toi.", "Meilleure ouverture : juste après son rayon."] },
  { id: "b03", st: 9, n: "Am, Stram et Gram", w: "Ville d'Halloween", m: "Rafale, Soin", r: "Accès à la suite", url: KHD + "solution-ville-halloween.html",
    s: ["Ordre pour gagner le plus d'XP : Stram, Am, puis Gram.", "Ils sont faibles : le plus dur est de les attraper."] },
  { id: "b04", st: 9, n: "Oogie Boogie", w: "Ville d'Halloween", m: "Soin", r: "Talisman, Rapport 7", url: KHD + "solution-ville-halloween.html",
    s: ["Garde ta magie pour toi : il ne craint que les coups.", "Quand les cases centrales s'allument, marche sur la plus proche de lui : le sol se soulève.", "Frapper les dés avant qu'ils retombent t'évite l'attaque."] },
  { id: "b05", st: 9, n: "Manoir d'Oogie Boogie", w: "Ville d'Halloween", m: "Soin, Rafale", r: "Gravité amélioré", url: KHD + "solution-ville-halloween.html",
    s: ["Détruis les sept orbes sombres.", "Grimpe par la racine à droite, près de la rivière.", "Un orbe est caché sous la structure creuse, un autre derrière le toit aux fenêtres violettes."] },
  { id: "b06", st: 10, n: "Anti Sora", w: "Pays Imaginaire", m: "Foudre, Rafale", r: "Griffe de corbeau", url: KHD + "solution-pays-imaginaire.html",
    s: ["Ses clones tombent en un coup : Foudre les nettoie d'un seul sort.", "La compétence Scan montre lequel est le vrai.", "Il plonge dans le sol : roulade, puis frappe-le de dos."] },
  { id: "b07", st: 10, n: "Capitaine Crochet", w: "Pays Imaginaire", m: "Rafale, Soin +", r: "Arcanes, Rapport 9", url: KHD + "solution-pays-imaginaire.html",
    s: ["Reste en vol et garde-le en l'air avec tes combos.", "Brasier le fait courir partout, mais il blesse au passage : évite, ou prends de la hauteur.", "Projette-le à l'eau : le crocodile s'en occupe.", "Ignore les galions, ils reviennent sans fin."] },
  { id: "b08", st: 11, n: "Riku", w: "Forteresse, Hall", m: "Rafale, Soin +", r: "Marques Trio blanches", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Donald et Dingo l'occupent, attaque de dos.", "Aquilon et Arcanes l'empêchent de riposter.", "Les jarres sur les côtés contiennent des HP."] },
  { id: "b09", st: 11, n: "Maléfique", w: "Forteresse, Chapelle", m: "Gravité, Rafale, Soin +", r: "Transe (Donald), Rapport 5", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Frappe sa plate-forme ou lance Gravité pour la faire descendre, puis monte dessus.", "Pluie de météores : colle-toi au mur extérieur.", "Les Sans-cœur invoqués te rendent HP et MP."] },
  { id: "b10", st: 11, n: "Dragon Maléfique", w: "Forteresse", m: "Rafale, Soin +", r: "Orbe de feu (Mushu)", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Invoque Clochette d'abord : elle soigne et te relève une fois.", "Lance Rafale APRÈS : une invocation annule la protection.", "Vise la tête en sautant, puis éloigne-toi en planant.", "Les flammes vertes restent au sol : change de côté."] },
  { id: "b11", st: 11, n: "Riku possédé", w: "Forteresse, Grand Hall", m: "Soin +, Rafale", r: "Ragnarok", url: KHD + "solution-forteresse-oubliee.html",
    s: ["Combat seul. Équipe Roulade, Parade, Vol Plané et remplis tes objets d'Élixirs.", "Meilleure arme disponible : Âme de héros (+10).", "La salle s'assombrit et il devient invincible : saute et plane en cercle jusqu'à la fin.", "Garde Aquilon et Arcanes pour ses derniers HP."] },
  { id: "b12", st: 12, n: "Béhémoth", w: "Forteresse", m: "Rafale +", r: "Accessoire, puis Brasier X", url: KHD + "solution-retour-forteresse-oubliee.html",
    s: ["Seule sa corne est vulnérable : grimpe par les pattes arrière.", "Quand il s'effondre, continue depuis le sol, puis recule avant qu'il se relève.", "Beaucoup plus simple que Riku."] },
  { id: "b13", st: 13, n: "Chernabog", w: "Fin du Monde", m: "Rafale, Soin X", r: "Super Vol Plané", url: KHD + "solution-fin-du-monde.html",
    s: ["Pose-toi à ses pieds pour pouvoir invoquer Clochette, puis lance Rafale.", "Attaque la tête par le côté ; derrière elle quand il crache.", "Son corps s'illumine : éloigne-toi tout de suite."] },
  { id: "b14", st: 13, n: "Ansem (combats finaux)", w: "Fin du Monde", m: "Rafale, Soin X", r: "Fin du jeu", url: KHD + "solution-fin-du-monde.html",
    s: ["« Soumets-toi ! » : roulade immédiate, sinon son gardien te paralyse.", "Au premier combat, Clochette est disponible. Au suivant, tu es seul.", "Monde chaotique : dans chaque salle noire, élimine les ennemis puis le noyau. Dingo puis Donald reviennent.", "Dernière phase : pose-toi, invoque Clochette, puis Rafale."] },

  { id: "b15", u: "Agrabah, maison d'Aladdin : parle au Tapis, il t'emmène dans le Désert.", st: 13, x: 1, n: "Kurt Ziza", w: "Agrabah, maison d'Aladdin (Tapis)", m: "Brasier, Foudre", r: "Zantetsuken, Rapport 11", url: KHD + "quetes-kurt-ziza.html",
    s: ["Accès : après la Serrure de la Forteresse.", "Au début, la magie est bloquée : prévois des objets de soin et détruis les deux sphères dans ses mains.", "Il tombe : frappe la boule dans la gueule du serpent.", "Il lévite sous sa barrière : seule la magie passe (Mushu et Dumbo aussi). C'est le moment d'invoquer Clochette."] },
  { id: "b16", u: "Pays Imaginaire, Cabine : parle à Clochette avec Peter Pan dans l'équipe.", st: 13, x: 1, n: "Le Fantôme", w: "Pays Imaginaire (Clochette, avec Peter Pan)", m: "Stop, Brasier, Glacier, Foudre", r: "Stop X", url: KHD + "quetes-fantome.html",
    s: ["Lance Stop sur l'aiguille des minutes dès le début, puis toutes les 60 secondes : le décompte de la malédiction est mortel.", "Couleur du cœur : blanc = Keyblade, rouge = Brasier, bleu = Glacier, jaune = Foudre.", "Pars avec beaucoup d'Éthers et d'Élixirs ; Dingo avec Don de MP."] },
  { id: "b17", u: "Gagne la Coupe Hadès, puis parle à Philoctète dans le Hall : Match d'Or. Sora est seul.", st: 13, x: 1, n: "Titan de glace", w: "Colisée, Match d'Or", m: "Soin, Gravité", r: "Gemme de glace", url: KHD + "quetes-titan-glace.html",
    s: ["Accès : gagner la Coupe Hadès.", "Renvoie ses projectiles à la Keyblade ou avec Parade, depuis les tribunes.", "Reste face à lui pour l'empêcher de marcher.", "Il s'évanouit : Ragnarok et combos aériens sur la tête."] },
  { id: "b18", u: "Gagne la Coupe Hadès, puis parle à Philoctète dans le Hall : Match de Platine. Sora est seul.", st: 13, x: 1, n: "Séphiroth", w: "Colisée, Match de Platine", m: "Soin, Rafale", r: "Monoptéryx", url: KHD + "quetes-sephiroth.html",
    s: ["Accès : après la Forteresse et la Coupe Hadès.", "Équipe Pétale garde, Dernières Forces, Vaillance et Rapprocheur.", "Il lève le bras dans un halo : interromps-le vite, sinon tu tombes à 1 HP et 1 MP. Trop loin ? Prépare un Élixir.", "Dès qu'il se téléporte : roulade. En fin de combat, Diskobolos te rend invulnérable."] },
  { id: "b19", u: "Atteins l'Antichambre de la Fin du Monde, puis entre dans le portail de la Chapelle, à la Forteresse.", st: 13, x: 1, n: "L'Inconnu", w: "Forteresse, Chapelle", m: "Rafale, Soin, Gravité", r: "Collier XP, Rapport 13", url: KHD + "quetes-inconnu.html",
    s: ["Accès : avoir atteint l'Antichambre de la Fin du Monde.", "Rose éternelle ou Ultima, Contre, Pétale garde. Retire les Combo.", "Emprisonné dans l'éclair : choisis « Se libérer » immédiatement.", "Gravité le paralyse quelques secondes : c'est ta meilleure ouverture."] }
];

/* ---------------------------------------------------------------------------
   6. SYNTHÈSE — recettes Final Mix (Atelier des Mogs, Ville de Traverse)
   ------------------------------------------------------------------------- */
/* [nom, ingrédients, id définitif] */
const SYNTH = [
  { l: "Liste 1", c: "Disponible dès le départ", items: [
    ["Mégapotion", "Éclat d'audace 1, Éclat de force 1, Bout de mithril 4 (*)", "y00"], ["Pavillon", "Éclat hyalin 1, Éclat de vie 1", "y01"],
    ["Bracelet d'énergie", "Éclat d'audace 2, Éclat de vie 1", "y02"], ["Chaîne d'argent", "Éclat de force 2, Éclat hyalin 1", "y03"],
    ["Poignet magique", "Éclat ardent 3, Éclat glacial 3, Éclat grondant 3", "y04"],
    ["Anneaux XP", "Gemme colère 1, Gemme force 1, Gemme mithril 1, Cristal serein 1, Matière noire 3", "y05"] ]},
  { l: "Liste 2", c: "Après 3 objets différents", items: [
    ["Mégaéther", "Éclat ardent 1, Éclat glacial 1, Éclat grondant 1, Mithril 2", "y10"], ["Anneau d'artisan", "Éclat de vie 3, Éclat glacial 1, Bout de mithril 3", "y11"],
    ["Bracelet d'ange", "Éclat grondant 3, Roc de vie 1", "y12"], ["Chaîne d'or", "Éclat ardent 3, Roc d'audace 1", "y13"],
    ["Poignet runique", "Roc ardent 3, Roc glacial 3, Roc grondant 3", "y14"],
    ["Badge Mog", "Gemme feu 1, Gemme glace 1, Gemme foudre 1, Mithril 5, Orichalque 3", "y15"] ]},
  { l: "Liste 3", c: "Après 9 objets différents", items: [
    ["Bonus PC", "Roc ardent 2, Roc glacial 2, Roc grondant 2, Mithril 4", "y20"], ["Bague Ténébra", "Roc hyalin 2, Roc de vie 2", "y21"],
    ["Anneau de maître", "Éclat d'audace 5, Roc d'audace 3, Gemme colère 1", "y22"], ["Bracelet de Gaïa", "Éclat hyalin 5, Roc hyalin 3, Gemme foudre 1", "y23"],
    ["Chaîne de platine", "Éclat de force 5, Roc de force 3, Gemme force 1", "y24"], ["Mithril", "Bout de mithril 5, Gemme mithril 1, Larme de joie 1", "y25"] ]},
  { l: "Liste 4", c: "Après 15 objets différents", items: [
    ["Élixir", "Cristal fougue 1, Cristal pur 1, Cristal vie 2 (*), Orichalque 3", "y30"], ["Bonus Défense", "Éclat hyalin 3, Éclat de vie 3, Roc de vie 2, Cristal fougue 1, Orichalque 5", "y31"],
    ["Protège-cœur", "Roc hyalin 3, Cristal hyalin 1, Cristal vie 1", "y32"], ["Tristella", "Roc de force 5, Larme de joie 3, Cristal pur 1", "y33"],
    ["Poignet astral", "Éclat ardent 5, Éclat glacial 5, Éclat grondant 5, Larme de joie 1, Matière noire 3", "y34"],
    ["Tiare de cristal", "Cristal hyalin 5, Cristal fougue 1, Cristal pur 1, Gemme feu 3, Gemme glace 3", "y35"] ]},
  { l: "Liste 5", c: "Après 21 objets différents", items: [
    ["Matière noire", "Éclat hyalin 9, Vent déchaîné 1, Mithril 2", "y40"], ["Mégalixir", "Roc hyalin 5, Cristal hyalin 3, Vent déchaîné 2, Matière noire 1", "y41"],
    ["Bonus Attaque", "Éclat d'audace 5, Roc d'audace 3, Éclat de force 5, Roc de force 3, Matière noire 1", "y42"],
    ["Amulette cosmique", "Éclat de vie 5, Roc de vie 3, Cristal vie 1, Gemme mithril 3", "y43"],
    ["Bracelet XP", "Gemme fougue 1, Gemme pure 1, Gemme vent 1, Orichalque 8, Matière noire 3", "y44"],
    ["Ruban", "Roc ardent 5 (*), Roc glacial 5 (*), Roc grondant 5 (*), Vent déchaîné 1, Cristal serein 3", "y45"] ]},
  { l: "Liste 6", c: "Après les 30 objets précédents", items: [
    ["Fantasista (Donald)", "Gemme colère 3, Gemme force 3, Gemme mithril 3, Gemme fougue 5", "y50"],
    ["Sept éléments (Dingo)", "Gemme feu 3, Gemme glace 3, Gemme foudre 3, Gemme pure 5", "y51"],
    ["★ Keyblade ULTIMA", "Roc grondant 5, Larme de joie 5, Cristal serein 3, Gemme vent 3, Matière noire 3", "y52"] ]}
];

/* Sans-cœur spéciaux : n = nom, g = butin, w = lieu, h = méthode */
const FARM_URL = KHD + "quetes-sans-coeur-speciaux.html";
const FARM = [
  { n: "Bolet blanc", g: "Larme de joie, brevets", w: "Hôtel de Traverse (Chambre rouge), Forêt des lotus, Campement et Cabane, Salle du trésor, Épave, Cimetière. Le plus souvent : Fin du Monde, Croisée des Mondes", h: "Il mime un sort : lance-le trois fois de suite. Une erreur ou un coup de Keyblade et il fuit.",
    tab: [["Il frissonne", "Brasier"], ["Il s'évente", "Glacier"], ["Lumière au-dessus de sa tête", "Foudre"], ["Allongé au sol", "Soin"], ["Il flotte", "Gravité"], ["Il ne bouge plus", "Stop"], ["Il tourne sur lui-même", "Rafale"]] },
  { n: "Truffe bleue", g: "Élixir, Larme de joie, beaucoup d'XP", w: "Monstro (Gorge), Halloween (Pont), Pays Imaginaire (pont du bateau). Le plus souvent : Fin du Monde, Croisée des Mondes", h: "Frappe-la, puis saute et refrappe-la avant qu'elle touche le sol, toujours au même rythme. Chaque coup rapporte autant d'XP que son numéro : 100 coups font 5050 XP. Déséquipe les combos aériens et Cyclone. Autre méthode : lance Rafale et laisse-la rebondir sur toi. Meilleur endroit, le Pont d'Halloween, dans la rivière : dos à la paroi, un peu écarté de la grille. Relance Rafale tous les 20 rebonds.",
    th: ["Coups", "Butin"], tab: [["Moins de 10", "Rien"], ["10 à 50", "Élixir, Larme de joie à 20 %"], ["50 à 100", "Élixir, Prix Shiitake, Larme de joie à 40 %"], ["Plus de 100", "Élixir, Prix Matsutake, Larme de joie"]] },
  { n: "Fungus noir", g: "Étrange objet, Larme de joie", w: "Agrabah (Souk), Halloween (Colline aux citrouilles, Pont). Le plus souvent : Fin du Monde, Croisée des Mondes", h: "Il empoisonne ceux qui l'approchent et se change en pierre, invulnérable, si tu traînes. Il ne laisse quelque chose que si tu l'achèves d'un coup critique : équipe Coups critiques. Même là, 4 fois sur 5 il ne donne rien. À ne chasser que si tu veux tous les objets du jeu." },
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
  ["Ultima", 14, 2, "Longue", "Synthèse, liste 6", 13],
  ["Rose éternelle", 13, 0, "Courte", "Belle, Salle de lecture, après Béhémoth", 13],
  ["Souvenir perdu", 11, -1, "Longue", "Coffre en haut du Grand Hall", 12],
  ["Lionheart", 10, 1, "Longue", "Cloud et Léon, Coupe Hadès", 13],
  ["Âme de héros", 10, 0, "Moyenne", "Coffre du Hall après 3 coupes", 11],
  ["Tendre promesse", 9, 1, "Moyenne", "Kairi, Grotte Secrète", 12],
  ["Chocobo d'acier", 9, -1, "Longue", "Cloud, Coupe Hercule", 11],
  ["Harpe féérique", 8, 1, "Courte", "Serrure du Pays Imaginaire", 11],
  ["Monoptéryx", 8, -2, "Longue", "Séphiroth", 13],
  ["As de cœur", 7, 2, "Moyenne", "Trio blanche, Merveilles", 12],
  ["Tête de citrouille", 7, 0, "Longue", "Serrure d'Halloween", 10],
  ["Trésor des mers", 6, 1, "Moyenne", "Serrure d'Atlantica", 9],
  ["Lampe magique", 6, 0, "Moyenne", "Serrure d'Agrabah", 7],
  ["Primitive", 5, 0, "Longue", "Serrure de la Jungle", 5],
  ["Bonne étoile", 5, 0, "Courte", "Geppetto, Ville de Traverse", 8],
  ["Clairvoyante", 4, 2, "Moyenne", "Merlin, avec les sept sorts", 8],
  ["Gemme de glace", 3, 3, "Moyenne", "Titan de glace", 13],
  ["Chaîne royale", 3, 0, "Moyenne", "Départ", 0]
];
/* ---------------------------------------------------------------------------
   7 bis. ARMES DE DONALD ET DINGO, ACCESSOIRES SPÉCIAUX
   s = bonus affiché, shop = s'achète en ville, base = possédé dès le départ,
   by = arrive tout seul avec cet élément (coché ensemble)
   ------------------------------------------------------------------------- */
const TT = "Ville de Traverse", FB = "Forteresse Oubliée", CO = "Colisée de l'Olympe";
/* Keyblades : identifiant, monde et lien, dans l'ordre du tableau KEYS */
const KEYX = {
  "Ultima": ["k01", TT, "y52"], "Rose éternelle": ["k02", FB], "Souvenir perdu": ["k03", FB], "Lionheart": ["k04", CO, "c5"],
  "Âme de héros": ["k05", CO, "c4"], "Tendre promesse": ["k06", TT, "s601"], "Chocobo d'acier": ["k07", CO, "c3"],
  "Harpe féérique": ["k08", "Pays Imaginaire", "s305"], "Monoptéryx": ["k09", CO, "b18"], "As de cœur": ["k10", "Pays des Merveilles", "t15"],
  "Tête de citrouille": ["k11", "Ville d'Halloween", "s207"], "Trésor des mers": ["k12", "Atlantica", "s109"], "Lampe magique": ["k13", "Agrabah", "a708"],
  "Primitive": ["k14", "Jungle Profonde", "a508"], "Bonne étoile": ["k15", TT], "Clairvoyante": ["k16", TT],
  "Gemme de glace": ["k17", CO, "b17"], "Chaîne royale": ["k18", TT]
};
const STAFFS = [
  { id: "m01", st: 13, w: "Fin du Monde", t: "Frappe météore", s: "Att. +12", d: "Fin du Monde, Ravin de cristal : va jusqu'à la plate-forme du fond, descends par le lierre, avance vers le gros cristal du rebord. Le coffre est sur la plate-forme isolée, plus bas." },
  { id: "m02", st: 12, w: CO, t: "Masse fatale", s: "Att. +10, magie −1", d: "Trio blanche de la cour.", by: "t20" },
  { id: "m03", st: 13, w: CO, t: "Save the Queen", s: "Att. +9, magie +2", d: "Coupe Hadès en solo.", by: "c5s" },
  { id: "m04", st: 11, w: FB, t: "Sceptre de sorcier", s: "Att. +7, magie +2", d: "Butin rare des Sorciers, à la Forteresse Oubliée. Équipe Chance sur tout le monde." },
  { id: "m05", st: 12, w: TT, t: "Bonne fortune", s: "Att. +6, magie +1", d: "Parle à la Bonne Fée quand tu as les six invocations. Mushu est en général la dernière." },
  { id: "m06", st: 13, w: TT, t: "Sceptre des rêves", s: "Att. +4, magie +2", d: "Parle à Merlin quand tous tes sorts sont au niveau X." },
  { id: "m07", st: 7, w: TT, t: "Fantasista", s: "Att. +2, magie +3", d: "Synthèse, liste 6.", by: "y50" },
  { id: "m08", st: 1, w: TT, shop: 1, t: "Étoile du matin", s: "Att. +1", d: "300 munnies." },
  { id: "m09", st: 1, w: TT, shop: 1, t: "Marteau de bois", s: "Att. +3, magie −1", d: "450 munnies." },
  { id: "m10", st: 7, w: TT, shop: 1, t: "Étoile filante", s: "Att. +3", d: "800 munnies, après Agrabah." },
  { id: "m11", st: 7, w: TT, shop: 1, t: "Bâton de mage", s: "Att. +2, magie +1", d: "1200 munnies, après Agrabah." },
  { id: "m12", st: 7, w: TT, shop: 1, t: "Marteau de fer", s: "Att. +6, magie −1", d: "1200 munnies, après Agrabah." },
  { id: "m13", st: 13, w: TT, shop: 1, t: "Bâton de sage", s: "Att. +4, magie +1", d: "4000 munnies, Serrure de la Forteresse scellée." },
  { id: "m14", st: 13, w: TT, shop: 1, t: "Marteau de guerre", s: "Att. +8, magie −1", d: "4000 munnies, Serrure de la Forteresse scellée." },
  { id: "m15", st: 0, w: TT, base: 1, t: "Bâton de magicien", s: "Arme de départ", d: "" }
];
const SHIELDS = [
  { id: "q01", st: 13, w: "Fin du Monde", t: "Écu vaillant", s: "Att. +14", d: "Fin du Monde, Pandémonium, pilier du Pays Imaginaire : traverse les flammes, puis va à la porte de la Cuisine, tout au fond du bateau. Flammes bleues ? Bats d'abord les ennemis." },
  { id: "q02", st: 11, w: FB, t: "Défenseur", s: "Att. +12, magie +1", d: "Butin rare des Défenseurs, à la Forteresse Oubliée. Équipe Chance sur tout le monde." },
  { id: "q03", st: 13, w: CO, t: "Save the King", s: "Att. +10, magie +2", d: "Coupe Hadès en temps limité.", by: "c5t" },
  { id: "q04", st: 13, w: CO, t: "Bouclier Genji", s: "Att. +9", d: "Youfie, Coupe Hadès.", by: "c5" },
  { id: "q05", st: 11, w: CO, t: "Targe d'Hercule", s: "Att. +8", d: "Coupe Hercule.", by: "c3" },
  { id: "q06", st: 9, w: TT, t: "Targe des rêves", s: "Att. +5, magie +1", d: "Réunis les sept brevets des Bolets blancs, puis parle à Merlin. Le dernier, Rafale, s'obtient à Halloween." },
  { id: "q07", st: 7, w: TT, t: "Sept éléments", s: "Att. +3, magie +3", d: "Synthèse, liste 6.", by: "y51" },
  { id: "q08", st: 1, w: TT, shop: 1, t: "Poing de fer", s: "Att. +2", d: "450 munnies." },
  { id: "q09", st: 1, w: TT, shop: 1, t: "Grand écu", s: "Sans bonus", d: "450 munnies." },
  { id: "q10", st: 7, w: TT, shop: 1, t: "Targe de mithril", s: "Att. +3", d: "800 munnies, après Agrabah." },
  { id: "q11", st: 7, w: TT, shop: 1, t: "Poing de titan", s: "Att. +6", d: "1200 munnies, après Agrabah." },
  { id: "q12", st: 7, w: TT, shop: 1, t: "Écu de golem", s: "Att. +2", d: "1200 munnies, après Agrabah." },
  { id: "q13", st: 13, w: TT, shop: 1, t: "Targe de platine", s: "Att. +5", d: "2800 munnies, Serrure de la Forteresse scellée." },
  { id: "q14", st: 13, w: TT, shop: 1, t: "Écu d'adamante", s: "Att. +4", d: "4000 munnies, Serrure de la Forteresse scellée." },
  { id: "q15", st: 0, w: TT, base: 1, t: "Targe royale", s: "Arme de départ", d: "" }
];
/* Accessoires qu'on ne trouve ni en boutique ni en synthèse */
const ACCS = [
  { id: "x01", st: 12, w: FB, t: "Joyau Oméga", s: "HP +3, att. +3, déf. +3", d: "Béhémoth.", by: "b12" },
  { id: "x02", st: 10, w: "Pays Imaginaire", t: "Griffe de corbeau", s: "Att. +2, déf. +2, Ténèbres", d: "Anti Sora.", by: "b06" },
  { id: "x03", st: 12, w: "Agrabah", t: "Ceinture d'Ifrit", s: "Att. +3, 40 % contre le feu", d: "Trio blanche de la Caverne.", by: "t30" },
  { id: "x04", st: 13, w: CO, t: "Ceinture de Shiva", s: "MP +2, 40 % contre la glace", d: "Éteins tous les braseros de la cour avec Glacier X." },
  { id: "x05", st: 12, w: FB, t: "Ceinture de Ramuh", s: "PC +2, 40 % contre la foudre", d: "Salle de lecture, étage : ouverture face au bureau, cristal bleu, ascenseur, puis Gravité sur le coffre." },
  { id: "x06", st: 11, w: FB, t: "Couronne royale", s: "MP +2, 20 % feu, glace, foudre", d: "Tour des passerelles : laisse-toi tomber et plane vers la porte cachée sous les deux gros blocs, puis Gravité sur le coffre." },
  { id: "x07", st: 13, w: FB, t: "Collier XP", s: "MP +2, 30 % d'XP en plus", d: "L'Inconnu.", by: "b19" },
  { id: "x08", st: 9, w: FO, t: "Bague d'XP", s: "MP +1, 20 % d'XP en plus", d: "Dernier mini-jeu de la Forêt.", by: "f6" },
  { id: "x09", st: 9, w: "Ville d'Halloween", t: "Talisman", s: "PC +3, feu, glace, foudre", d: "Oogie Boogie.", by: "b04" },
  { id: "x10", st: 6, w: "Agrabah", t: "Lazurite", s: "HP +3, MP +1", d: "Mille-pots.", by: "b30" },
  { id: "x11", st: 4, w: "Jungle Profonde", t: "Dent de fauve", s: "PC +1, att. +1, déf. +1", d: "Sabor.", by: "b27" },
  { id: "x12", st: 3, w: CO, t: "Souffle de l'Enfer", s: "Déf. +2, feu, Ténèbres", d: "Cerbère.", by: "b26" },
  { id: "x13", st: 2, w: "Pays des Merveilles", t: "Sceau Atomnium", s: "PC +1, déf. +1, feu", d: "Maître des Tours.", by: "b24" },
  { id: "x14", st: 1, w: TT, t: "Cor de bravoure", s: "HP +3, att. +1", d: "Armure Gardienne.", by: "b22" },
  { id: "x15", st: 13, w: "Jungle Profonde", t: "Couvre-chef luxe", s: "Att. −5, déf. +5", d: "Butin de l'Agaric rose, dans la Cabane ou à Atlantica. Voir Synthèse, « Où trouver »." }
];

/* ---------------------------------------------------------------------------
   7 ter. ACCÈS — « Y aller » : comment rejoindre les lieux qu'on ne devine pas
   AT relie un élément à un lieu ; LOC lui prête la capture d'un autre élément
   situé au même endroit (affichée comme « Lieu », car la flèche vise autre chose).
   ------------------------------------------------------------------------- */
const PLACES = {
  geppetto: "maison de Geppetto, Premier Quartier de la Ville de Traverse, derrière la Joaillerie. Il s'y installe après Monstro.",
  merlin: "maison de Merlin. Troisième Quartier, porte du fond ornée d'une flamme : lance Brasier dessus, saute de rocher en rocher jusqu'à l'île, puis entre par le trou dans le mur. Raccourci : la plate-forme de la Grotte Secrète.",
  fee: "Bonne Fée, chez Merlin : examine la petite calèche posée au sol près de l'entrée. La maison est derrière la porte à la flamme du Troisième Quartier (Brasier).",
  livre: "chez Merlin (porte à la flamme du Troisième Quartier, Brasier), examine le vieux livre. Cid te le confie à ta 2e visite et tu l'apportes à Merlin.",
  mogs: "Atelier des Mogs, au-dessus de la Joaillerie du Premier Quartier. Active la Trio verte au centre de la boutique : l'échelle descend.",
  pongo: "maison de Pongo et Perdita, Deuxième Quartier de la Ville de Traverse.",
  grotte: "Grotte Secrète. Deuxième Quartier, Ruelle derrière l'Hôtel : la Trio rouge dans l'eau ouvre la grille.",
  phil: "Hall du Colisée, parle à Philoctète."
};
const AT = {
  geppetto: ["k15", "e06"], merlin: ["k16", "m06", "q06"], fee: ["v1", "v4", "v6", "m05"], livre: ["f1", "f2", "f3", "f4", "f5", "f6"],
  mogs: ["k01", "m07", "q07", "e05", "d07"], pongo: ["p1"], grotte: ["k06", "d10", "t10"],
  phil: ["c1", "c1s", "c1t", "c2", "c2s", "c2t", "c3", "c3s", "c3t", "c5", "c5s", "c5t"]
};
const LOC = {
  k15: "e06", k16: "t04", m05: "t04", m06: "t04", q06: "t04", v1: "t10", v6: "t04", f1: "t04", f2: "t04", f3: "t04", f4: "t04", f5: "t04", f6: "t04",
  k01: "e05", m07: "e05", q07: "e05", k06: "t10", k10: "t15", m02: "t20", x03: "t30", x04: "t18", h15: "t14", h70: "d16", h35: "d31", h44: "t25", h55: "t27",
  h57: "t34", v4: "t31", p3: "t35", h73: "t38", h74: "d40", h75: "t41", h76: "t44", h77: "t45", h79: "d94", h80: "t42", h81: "t46", x05: "d97", k02: "t45",
  c1: "t19", c1s: "t19", c1t: "t19", c2: "t19", c2s: "t19", c2t: "t19", c3: "t19", c3s: "t19", c3t: "t19", c4: "t19", c5: "t19", c5s: "t19", c5t: "t19", k03: "d61"
};
/* ---------------------------------------------------------------------------
   7 quater. CAPTURES HD — Gamer Guides, version 1.5 HD du jeu.
   Chaque fichier contient deux vues côte à côte : « #g » montre la gauche,
   « #d » la droite (découpe faite par le CSS, voir index.html).
   HD = la capture montre bien l'élément ; HDLOC = seulement le même endroit.
   ------------------------------------------------------------------------- */
const G = (n, t, v = "gd") => [...v].map(c => `https://www.gamerguides.com/assets/media/17/70/${n}-${t}.jpg#${c}`);
const T1 = 1411945200, T2 = 1412204400, T3 = 1412377200, T4 = 1412550000, T5 = 1412809200, T6 = 1412895600, T7 = 1412982000;
const HD = {
  x06: G(80338, T3, "g"), h70: G(80317, T3, "g"), g1: G(82083, 1413586800),
  f1: G(80394, T4), f2: G(80395, T4), f3: G(80396, T4, "g"), f4: G(80397, T4, "d"), f5: [...G(80399, T4), ...G(80400, T4)], f6: G(80401, T4),
  b30: G(79441, T1), b31: G(79442, T1), b32: G(79447, T1), b33: G(79448, T1), b01: G(80175, T2), b02: G(80176, T2),
  b03: G(80298, T3), b04: G(80299, T3), b05: G(80300, T3), b06: G(80307, T3), b07: G(80309, T3),
  b08: G(80333, T3), b09: G(80339, T3), b10: G(80340, T3), b11: G(80341, T3),
  b13: G(80962, T7), b14: [...G(80965, T7), ...G(80967, T7), ...G(80968, T7)],
  b15: [...G(80796, T5), ...G(80797, T6)], b16: [...G(80794, T5), ...G(80795, T5)], b19: [...G(80799, T6), ...G(80801, T6)]
};
const CLOCK = ["h84", "h85", "h86", "h87", "h88", "h89", "h90", "h91"];
const HDLOC = {
  m01: ["Ravin de cristal", G(80961, T7)], h72: ["Place de la Guillotine", G(80319, T3, "g")],
  ...Object.fromEntries(CLOCK.map(id => [id, ["Tour de l'Horloge", G(80310, T3)]]))
};
/* Keyblades : comment les obtenir, en détail (remplace la version courte du tableau KEYS) */
const KEYHOW = {
  "Bonne étoile": "Ouvre le coffre chez Geppetto, une fois Monstro terminé.",
  "Clairvoyante": "Parle à Merlin quand tu as les sept sorts : Brasier, Glacier, Foudre, Soin, Rafale, Gravité (Coupe Philoctète) et Stop (Monstro).",
  "Rose éternelle": "Forteresse Oubliée, 2e visite : la Bête retrouve Belle dans la Salle de lecture. Parle à Belle.",
  "Souvenir perdu": "Forteresse Oubliée, 2e visite, Grand Hall : escalier de gauche jusqu'en haut, puis longe le mur jusqu'au coffre, face au cercueil de verre.",
  "Tendre promesse": "Ville de Traverse, 3e visite : examine le dessin au fond de la Grotte Secrète, puis parle à Kairi.",
  "Âme de héros": "Coffre du Hall du Colisée. Il s'ouvre quand tu as gagné les coupes Philoctète, Pégase et Hercule.",
  "Chocobo d'acier": "Bats Cloud au rang 4 de la Coupe Hercule. La coupe s'ouvre après le Pays Imaginaire.",
  "Lionheart": "Bats Cloud et Léon au rang 20 de la Coupe Hadès. La coupe s'ouvre après la Serrure de la Forteresse.",
  "Monoptéryx": "Bats Séphiroth, Match de Platine : parle à Philoctète après avoir gagné la Coupe Hadès. Sora est seul.",
  "Gemme de glace": "Bats le Titan de glace, Match d'Or : parle à Philoctète après avoir gagné la Coupe Hadès. Sora est seul.",
  "As de cœur": "Trio blanche de la zone fermée de la Forêt des lotus. Entre par le tableau de la Pièce mystérieuse : cheminée, puis lampe de droite.",
  "Ultima": "Synthèse, liste 6. Fabrique d'abord les 30 autres objets une fois chacun."
};

/* Explications longues, dans un dépliant « En détail » */
const BOLET = [
  "Ne le frappe jamais, il est inoffensif. Une erreur de sort ou trop d'attente, et il disparaît.",
  "Le même sort trois fois de suite donne le brevet à coup sûr, et parfois une Larme de joie. Il change souvent de mime : dans ce cas, réponds juste mais tu n'auras pas le brevet.",
  "Il n'est pas là ? Éloigne-toi de deux zones et reviens. Même chose s'il t'a échappé.",
  "Mets les sorts demandés sur tes raccourcis avant d'entrer, et garde des Éthers.",
  "Ne vends aucun brevet : Merlin veut les sept dans ton inventaire en même temps."
];
/* Portes de l'Horloge : même explication pour les huit */
const HOUR = [
  "Seule la porte qui correspond à l'heure de ton chrono de jeu s'ouvre. Regarde ton temps de jeu dans le menu et retire 12 autant de fois que possible : à 33 h, c'est la porte de 9 h.",
  "Chaque porte reste ouverte une heure de jeu. Passe quand ton chrono tombe bien, inutile d'attendre sur place.",
  "Les autres portes : 3 h et 11 h, Bout de mithril. 6 h, Mithril. 12 h, Mégalixir."
];
const MORE = {
  ...Object.fromEntries(CLOCK.map(id => [id, HOUR])),
  h72: ["Autre accès, avec Vol Plané : du rebord près de l'entrée du labo, plane jusqu'au rebord d'en face, puis saute dans la citrouille."],
  w01: BOLET, w02: BOLET, w03: BOLET, w04: BOLET, w05: BOLET, w06: BOLET, w07: BOLET, q06: BOLET,
  g1: [
    "Dix fruits par parcours. Il faut tous ceux des parcours précédents pour ouvrir le suivant : on refait donc le début à chaque fois.",
    "Gain de temps : le dernier fruit pris, attends le petit son, puis Pause et « Recommencer ». Pas besoin de finir ni de revenir à l'arbre.",
    "<b>1. Cimes :</b> trois fruits à gauche, trois à droite dans la courbe, trois au milieu. Saute les deux branches, puis la suivante : le dernier est juste derrière. Ensuite, bifurque à gauche.",
    "<b>2. Grotte :</b> six fruits au milieu, évite les stalagmites. Dans la grande salle : tout droit, puis à gauche, puis vite à droite près de la colonne. Reste ensuite à gauche.",
    "<b>3. Spirale :</b> trois au milieu, trois tout à gauche, quatre au milieu. Prends ensuite à droite.",
    "<b>4. Cascade :</b> trois au milieu, un derrière la petite branche (inutile de sauter), deux à droite, quatre à gauche. Reste ensuite à gauche.",
    "<b>5. Grotte de la cascade :</b> fruits très rapprochés. Freine tout le long, stick vers le bas."
  ],
  g2: [
    "Du Campement, entre dans le Marais et grimpe à l'arbre juste à gauche. La fleur est à côté du point de sauvegarde.",
    "« Sauter » n'apparaît dans le menu que près de la liane suivante, en te balançant.",
    "Une liane tient 50 secondes, un serpent 2 : sur un serpent, saute aussitôt. Il y en a 22 en tout.",
    "Mode Acrobatique : la dernière liane manque. Saute à la main depuis l'avant-dernière.",
    "Astuce : avec le Vol Plané, tu passes de plate-forme en plate-forme sans les lianes."
  ]
};

/* ---------------------------------------------------------------------------
   8. LIENS — cocher à gauche coche aussi à droite (et inversement si `=`)
   ------------------------------------------------------------------------- */
const LINKS = `s107=b01 s108=b02 s205=b03 s206=b04 s207=b05 s303=b06 s304=b07 s503=b08 s508>b09 s508>b10 s509=b11 s605>b12 s703=b13 s705=b14
 a103=b20 a203=b21 a204=b22 a303=b23 a306>b24 a403=b25 a404=b26 a505=b27 a507=b28 a605>b29 a704=b30 a705=b31 a707>b32 a707>b33 a803=b34 a805=b35
 s102=p4 s201=p5 s404=p1 s401=c3 s402=c4 a606=c1 a807=c2 a804>h57 s403>t40 s602>v6 a806>k15 a806>k16 s604>k03 s604>d61 s606>k02 a708>v2 s305>v5 f2>v3
 a601>t06 a604>t07 s302>t39 s505>t45 s506>t44
 q06>w01 q06>w02 q06>w03 q06>w04 q06>w05 q06>w06 q06>w07`;

/* Ce qu'un élément PROUVE : cocher à gauche coche aussi à droite, jamais l'inverse
   (décocher « en solo » n'enlève pas la coupe). jeu.js y ajoute tout seul :
   le butin d'une source (sauf SOFT), et les Trio jaunes, qui supposent la Coupe Hercule. */
const PROOF = `c1s>c1 c1t>c1 c2s>c2 c2t>c2 c3s>c3 c3t>c3 c5s>c5 c5t>c5 c4>c1 c4>c2 c4>c3 b17>c5 b18>c5
 k16>c1 w05>c1 h78>c1 x05>c1 x06>c1 d94>c1`;
/* Gagnés en cours de coupe : ils ne prouvent pas que la coupe entière est finie */
const SOFT = ["k04", "k07", "q04", "r08"];

/* Ce qu'il faut avoir avant. Sert à ordonner les tournées et à étiqueter les fiches. */
const NEED = {
  d04: ["t05"], d07: ["t08"], e05: ["t08"], d10: ["t06"], t10: ["t06"], v1: ["t06"], d46: ["t29"], d85: ["t40"], d97: ["t45"],
  d49: ["h57"], d52: ["h57"], d55: ["h57"], d73: ["h57"], d79: ["h57"], t34: ["h57"], p3: ["h57"], h72: ["h57"],
  h78: ["c1"], x05: ["c1"], x06: ["c1"], d94: ["c1"], k16: ["c1"], w05: ["c1"], q06: ["w01", "w02", "w03", "w04", "w05", "w06", "w07"], c4: ["c1", "c2", "c3"], c5s: ["c5"], c5t: ["c5"]
};
const SHORT = { h57: "Super Saut", c1: "Gravité (Coupe Philoctète)", c2: "Coupe Pégase", c3: "Coupe Hercule", c5: "Coupe Hadès" };

/* Détours rentables : [intérêt sur 100, pourquoi]. Rien ici = pure complétion, ça peut attendre.
   {n} = nombre d'éléments pas encore trouvés que ça ouvre. */
const GAIN = {
  h57: [100, "Ouvre {n} autres trouvailles, dont une Page déchirée."],
  k02: [98, "Attaque +13, la plus forte hors Ultima. Au même endroit, Aerith améliore Soin."],
  c3: [95, "Débloque les Marques Trio jaunes, la Targe d'Hercule (+8) et Chocobo d'acier (+9)."],
  c4: [94, "Attaque +10 avant les gros boss de la Forteresse."],
  c1: [92, "Gravité : fait descendre les coffres hauts de la Forteresse, et mène à Clairvoyante."],
  t40: [90, "Rafale + : bien meilleure défense contre les boss qui suivent."],
  k03: [88, "Attaque +11, longue portée."],
  t15: [85, "As de cœur : attaque +7 et MP +2, le meilleur équilibre pour la magie."],
  t20: [80, "Donald : attaque +10."],
  k16: [76, "MP +2 : plus de Soin et de Rafale en combat."],
  h72: [75, "Bonus Attaque, définitif."],
  h07: [72, "Bonus Défense, définitif."], h15: [72, "Bonus Défense, définitif."], h55: [72, "Bonus Défense, définitif."], h73: [72, "Bonus Défense, définitif."], h81: [72, "Bonus Défense, définitif."],
  t28: [68, "Bonus PC : une compétence de plus."], t09: [68, "Bonus PC : une compétence de plus."], h76: [68, "Bonus PC : une compétence de plus."], h77: [68, "Bonus PC : une compétence de plus."],
  p1: [66, "Récompense des 51 Dalmatiens : Page déchirée et Mithril. Les paliers d'avant paient aussi."],
  g1: [64, "Au bout des parcours : Bonus PC, Défense et Attaque."],
  x06: [62, "MP +2 et résistance au feu, à la glace et à la foudre."],
  t30: [58, "Ceinture d'Ifrit : attaque +3."], x05: [55, "PC +2, forte résistance à la foudre."],
  f4: [54, "Améliore le sort Stop."], f6: [54, "Bague d'XP : 20 % d'expérience en plus."],
  w06: [50, "Brevet Stop : avant la Fin du Monde, il ne s'obtient qu'à Atlantica."], w07: [50, "Brevet Rafale : avant la Fin du Monde, il ne s'obtient qu'ici."],
  c3s: [52, "Compétence Coups critiques."]
};
/* À partir de cette étape, toutes les Marques Trio et tous les Dalmatiens sont accessibles :
   un seul tour des mondes suffit alors pour la complétion. */
const SWEEP = 12;

/* ---------------------------------------------------------------------------
   9. COMPLÉTION — Serrures, fins secrètes, trophées (liste de la version PS3)
   ------------------------------------------------------------------------- */
const LOCKS = [["Ville de Traverse", "a605"], ["Pays des Merveilles", "a306"], ["Colisée (Trio jaune du Hall)", "t19"], ["Jungle Profonde", "a508"], ["Agrabah", "a708"],
  ["Atlantica", "s109"], ["Ville d'Halloween", "s207"], ["Pays Imaginaire", "s305"], ["Forêt des Rêves Bleus", "f6"], ["Forteresse Oubliée", "s605"]];
/* n = éléments du guide qui le valident tout seuls, min = combien il en faut (tous par défaut) */
const ids = l => l.map(i => i.id), synthIds = () => SYNTH.flatMap(l => l.items.map(r => r[2]));
const TROPHIES = [
  { t: "Maître ès Keyblade", d: "Toutes les Keyblades", n: () => Object.values(KEYX).map(k => k[0]) },
  { t: "Maître ès magie", d: "Tous les sceptres de Donald", n: () => ids(STAFFS) },
  { t: "Maître ès défense", d: "Tous les boucliers de Dingo", n: () => ids(SHIELDS) },
  { t: "Fin limier", d: "Les 99 Dalmatiens", n: () => DALM.flatMap(g => ids(g.items)) },
  { t: "Meilleur ami", d: "Les 46 Marques Trio", n: () => TRIO.flatMap(g => ids(g.items)) },
  { t: "Investigateur", d: "Les 13 Rapports d'Ansem", n: () => ids(REPORTS) },
  { t: "Maître ès création", d: "Chaque objet de la synthèse", n: synthIds },
  { t: "Créateur confirmé", d: "30 objets différents", n: synthIds, min: 30 }, { t: "Créateur aguerri", d: "15 objets différents", n: synthIds, min: 15 },
  { t: "Créateur novice", d: "3 objets différents", n: synthIds, min: 3 }, { t: "Première création", d: "Un objet", n: synthIds, min: 1 },
  { t: "Héros en herbe", d: "Coupe Philoctète", n: () => ["c1"] }, { t: "Héros naissant", d: "Coupe Pégase", n: () => ["c2"] },
  { t: "Héros confirmé", d: "Coupe Hercule", n: () => ["c3"] }, { t: "Champion du Colisée", d: "Coupe Hadès", n: () => ["c5"] },
  { t: "Combattant solitaire", d: "Une coupe en solo", n: () => ["c1s", "c2s", "c3s", "c5s"], min: 1 },
  { t: "Contre-la-montre", d: "Une coupe en temps limité", n: () => ["c1t", "c2t", "c3t", "c5t"], min: 1 },
  { t: "Le géant de glace", d: "Titan de glace", n: () => ["b17"] }, { t: "Monoptéryx", d: "Séphiroth", n: () => ["b18"] },
  { t: "Celui qui n'existe pas", d: "L'Inconnu", n: () => ["b19"] }, { t: "L'ombre dissimulée", d: "Le Fantôme", n: () => ["b16"] },
  { t: "La menace des sables", d: "Kurt Ziza", n: () => ["b15"] },
  { t: "Là où sonne le glas", d: "Serrure de la Ville de Traverse", n: () => ["a605"] }, { t: "Le Terrier", d: "Serrure des Merveilles", n: () => ["a306"] },
  { t: "Héros junior", d: "Serrure du Colisée", n: () => ["t19"] }, { t: "Membre de la tribu", d: "Serrure de la Jungle", n: () => ["a508"] },
  { t: "Lampe magique", d: "Serrure d'Agrabah", n: () => ["a708"] }, { t: "Âme courageuse", d: "Sortir de Monstro", n: () => ["a805"] },
  { t: "Maître des mers", d: "Serrure d'Atlantica", n: () => ["s109"] }, { t: "Roi des citrouilles", d: "Serrure d'Halloween", n: () => ["s207"] },
  { t: "Poussière de fée", d: "Serrure du Pays Imaginaire", n: () => ["s305"] }, { t: "Ami de Winnie", d: "Serrure de la Forêt", n: () => ["f6"] },
  { t: "Fin du Monde", d: "Serrure de la Forteresse", n: () => ["s605"] }, { t: "Tendre Promesse", d: "La Keyblade de Kairi", n: () => ["k06"] },
  { id: "z01", t: "Pro des mini-jeux", d: "Page « Records » du Carnet : Jungle, Forêt et les quatre coupes" },
  { id: "z02", t: "Conteur", d: "Tous les résumés du Carnet" }, { id: "z03", t: "Érudit", d: "Tous les personnages, Séphiroth et L'Inconnu compris" },
  { id: "z04", t: "Archiviste", d: "Le Carnet de Jiminy à 100 %" },
  { id: "z05", t: "Chasseur de trésors", d: "100 coffres ouverts" }, { id: "z06", t: "Chasseur de Sans-cœur", d: "2000 Sans-cœur battus" },
  { id: "z07", t: "Parti de rien", d: "Avoir 10 000 munnies sur soi" }, { id: "z08", t: "Niveau 100", d: "Avec Sora" },
  { id: "z09", t: "As de Final Mix", d: "Finir en Normal" }, { id: "z10", t: "Joueur expert", d: "Finir en mode difficile" }, { id: "z11", t: "Joueur novice", d: "Finir en Débutant" },
  { id: "z12", t: "Expéditif", d: "Battre le boss final en moins de 15 heures" }, { id: "z13", t: "Invaincu", d: "Finir sans jamais utiliser Continuer" },
  { id: "z14", t: "Comme d'habitude", d: "Finir sans changer d'équipement" },
  { id: "z15", t: "Collectionneur de vaisseau gummi", d: "Tous les plans" }, { id: "z16", t: "Pilote de chasse", d: "2500 ennemis abattus en vaisseau" },
  { id: "z17", t: "Personnalisation", d: "Modifier un vaisseau et enregistrer" }, { id: "z18", t: "As du pilotage", d: "Chaque route au moins une fois" },
  { id: "z19", t: "Pilote novice", d: "Mission gummi de rang 1" }, { id: "z20", t: "Pilote aguerri", d: "Mission gummi de rang 2" }, { id: "z21", t: "Pilote confirmé", d: "Mission gummi de rang 3" },
  { id: "z22", t: "As de KINGDOM HEARTS", d: "Tous les autres trophées" }
];
const TIPS = [
  ["Rafale avant tout", "Divise les dégâts par deux. Rafale + : Trio jaune du Pays Imaginaire. Rafale X : 99 Dalmatiens. Attention, une invocation l'annule : invoque d'abord."],
  ["Raccourcis pour les boss", "Soin, Rafale, et Stop ou Gravité selon le combat."],
  ["Compétences à équiper", "Roulade, Parade et Contre ; Dernières Forces (tu gardes 1 HP) ; Pétale garde (Soin ininterrompu) ; Concentration et Vaillance (MP en encaissant)."],
  ["Pour la synthèse", "Chance sur Sora, Donald et Dingo : chaque exemplaire ajoute +50 % au taux de butin de base. Audace (15 objets synthétisés) fait apparaître plus d'ennemis."],
  ["Orichalque", "S'achète aussi 5000 munnies à la boutique d'objets de la Ville de Traverse."]
];
