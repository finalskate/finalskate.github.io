/* ============================================================================
   data.js — TOUT LE CONTENU DU GUIDE Re:Chain of Memories (aucune logique ici)
   Pour corriger un texte, une porte ou une capture, c'est le seul fichier à modifier.

   Sources recoupées en décembre 2026 (version HD 1.5 ReMIX) :
   - KHDestiny (FR)         : noms français, soluce, portes, coffres, cartes, Tours, trophées
   - Wiki KH / khwiki (EN)  : niveaux des Tours, taux d'apparition, cartes Gadget, cartes de Riku
   - Wiki KH Speedruns (EN) : second relevé des portes de Sora
   - Gamer Guides (EN)      : captures HD légendées et conseils de boss
   - Destiny Islands (EN)   : PV des boss, statistiques des Keyblades

   ORGANISATION DU JEU, donc du guide
   - La PORTE dépend du palier. L'HISTOIRE dépend du monde. Comme le joueur choisit
     quel monde poser sur quel palier, les deux sont décrits séparément (FLOORS et
     WORLDS) et jeu.js les assemble selon l'ordre choisi.
   ========================================================================== */

/* ---------------------------------------------------------------------------
   1. CAPTURES — [numéro, série, moitié, légende]
   Gamer Guides publie deux vues par fichier : « g » = moitié gauche, « d » = droite,
   « » = image entière. La légende dit toujours ce qu'il faut regarder.
   ------------------------------------------------------------------------- */
const SERIE = { a: 1412982000, b: 1413068400, c: 1413154800, d: 1413500400, e: 1413586800 };
const CAP = {
  /* Bases */
  caisse:   [80988, "a", "g", "Le symbole vert △ apparaît devant la caisse : soulève-la, puis lance-la sur un Sans-cœur."],
  brise:    [80988, "a", "d", "« Card Break » : ta carte bat celle de l'ennemi, son attaque est annulée."],
  carte:    [81967, "d", "g", "La carte du monde. La salle qui scintille est ta destination, le cube bleu est la salle où tu es."],
  porteAg:  [80998, "a", "d", "Une salle à Clé se reconnaît à la couronne blanche sur sa porte. Ici, à Agrabah."],
  porteCr:  [81964, "d", "d", "Porte à couronne : approche-toi, puis appuie sur △ pour choisir tes cartes."],
  porteFo:  [81978, "d", "d", "Porte à couronne vue de près. Le mini-plan en haut à droite montre les sorties de la salle."],
  coffre:   [81019, "a", "d", "Un Local apaisant : le coffre est au milieu de la salle. Ouvre-le avec △."],
  garde:    [81022, "b", "d", "Une Zone protégée : des Sans-cœur gardent le trésor. Au fond, une porte à couronne."],
  dort:     [81022, "b", "g", "Un Lieu assoupi : les Sans-cœur dorment, tu peux les frapper en premier."],
  extra:    [81001, "a", "d", "Une Salle Extra. Attention au tonneau : c'est un Arachnobaril déguisé."],
  /* Sora, mondes */
  vtArmG:   [80990, "a", "g", "Vise d'abord les bras et les jambes. Ici, le Tour Rapprocheur."],
  vtArmD:   [80990, "a", "d", "La carte Gadget fait s'écrouler l'armure : frappe tout ce que tu peux."],
  axel1G:   [80991, "a", "g", "Au corps à corps, Axel enchaîne ses chakrams : roule sur le côté."],
  axel1D:   [80991, "a", "d", "Le Mur de feu : trois cartes stockées, donc brise-le avec un 0."],
  agEntree: [80998, "a", "g", "L'arrivée à Agrabah : bats les Sans-cœur qui encerclent Aladdin."],
  jafarG:   [80999, "a", "g", "La cible n'est pas Jafar mais Iago, qui vole avec la lampe noire."],
  jafarD:   [80999, "a", "d", "La carte Gadget met toutes les plates-formes à la hauteur de Iago."],
  colPil:   [80995, "c", "g", "Frappe les colonnes : elles s'écroulent et lâchent cartes et points Mog."],
  colBloc:  [80995, "c", "d", "Monte sur les gros blocs de pierre : ils donnent aussi des récompenses."],
  cloudG:   [80996, "a", "g", "Cross-slash : trois coups sur place, écarte-toi."],
  cloudD:   [80996, "a", "d", "Omnislash : roule sans t'arrêter, ou brise-le avec un 0."],
  hadesG:   [80997, "a", "g", "Hadès tourne en crachant du feu : cours dans le même sens que lui."],
  hadesD:   [80997, "a", "d", "La grosse boule de feu : c'est le Tour à briser en priorité."],
  merFleur: [80992, "a", "g", "La grande fleur violette : détruis-la pour libérer les portes bloquées par les ronces."],
  soldats:  [80992, "a", "d", "Les Soldats arrivent par vagues, ceux de Cœur d'abord."],
  maitreG:  [80994, "a", "g", "Quelques coups au torse et le Maître des Tours est étourdi."],
  maitreD:  [80994, "a", "d", "Ses bâtons enflammés touchent loin : saute."],
  monPlaie: [81001, "a", "g", "Frappe les boursouflures et saute dessus : cartes, HP et points Mog."],
  paraG:    [81002, "a", "g", "Carte Gadget jouée : plus d'acide, tu peux attaquer au sol."],
  paraD:    [81002, "a", "d", "Il va se jeter sur toi : change de plate-forme."],
  halRue:   [81011, "a", "g", "Beaucoup d'ennemis ici : un bon endroit pour gagner des niveaux."],
  halFont:  [81011, "a", "d", "Les fontaines te tirent dessus : ne reste pas dans l'axe."],
  oogieG:   [81014, "a", "g", "Oogie lance ses dés : brise sa carte, la grille descend d'un tiers."],
  oogieD:   [81014, "a", "d", "La carte Gadget abaisse la grille d'un coup."],
  larxG:    [81015, "a", "g", "Le Tour Diskobolos étourdit Larxene."],
  larxD:    [81015, "a", "d", "Son gros Tour de foudre : à briser avant qu'il parte."],
  atlCrab:  [81016, "a", "g", "Les coquillages blancs au sol donnent la carte Trésor des mers."],
  atlSans:  [81016, "a", "d", "Les Sans-cœur d'Atlantica absorbent la foudre : utilise autre chose."],
  ursG:     [81017, "a", "g", "Les tentacules d'abord : elles protègent son visage."],
  ursD:     [81017, "a", "d", "La carte Gadget fait disparaître les tentacules et l'assomme."],
  rik7G:    [81018, "a", "g", "Diskobolos fait très mal à Riku."],
  rik7D:    [81018, "a", "d", "Ses combos de trois coups peuvent t'étourdir : contre après son saut."],
  crochetG: [81020, "a", "g", "Aquilon traverse Crochet sans lui laisser le temps de répondre."],
  crochetD: [81020, "a", "d", "Peter Pan frappe dans le dos de Crochet pendant que tu recharges."],
  rik8G:    [81021, "b", "g", "Aquilon touche Riku plusieurs fois de suite."],
  rik8D:    [81021, "b", "d", "Riku riposte dès que tu recharges : garde tes distances."],
  dragG:    [81023, "b", "g", "La carte Gadget crée une plate-forme volante : elle t'amène à la tête du dragon."],
  dragD:    [81023, "b", "d", "Brise carte sur carte : Maléfique ne peut plus attaquer."],
  legG:     [81024, "b", "g", "Choux à gauche avec □, citrouilles à droite avec ○."],
  legD:     [81024, "b", "d", "Winnie traverse le chemin : appuie sur △ quand « Press! » s'affiche."],
  balG:     [81025, "b", "g", "Les ballons te font monter jusqu'à la cime."],
  balD:     [81025, "b", "d", "Une abeille touchée, un ballon en moins."],
  tigG:     [81026, "b", "g", "Regarde Tigrou sauter de souche en souche."],
  tigD:     [81026, "b", "d", "Refais le même parcours : chaque souche a sa touche."],
  angeG:    [81027, "b", "g", "Ramasse les pièces pendant la chute, avec Winnie accroché à toi."],
  angeD:    [81027, "b", "d", "Winnie t'a lâché : approche-toi et rappelle-le avec △."],
  abeG:     [81028, "b", "g", "La carte Vent repousse les abeilles."],
  abeD:     [81028, "b", "d", "Tempête de miel : les pots de miel balaient l'essaim."],
  vex10G:   [81030, "b", "g", "Aquilon passe le bouclier de Vexen."],
  vex10D:   [81030, "b", "d", "De face, son bouclier te repousse et te frappe."],
  cre:      [81964, "d", "g", "Les Sans-cœur de la Cité donnent beaucoup d'expérience."],
  vex11G:   [81965, "d", "g", "L'épée de glace : brise ce Tour, il peut te tuer d'un coup."],
  vex11D:   [81965, "d", "d", "Les pics de glace suivent tes pas : ne t'arrête pas de courir."],
  rik11G:   [81966, "d", "g", "Aquilon en boucle contre Riku."],
  rik11D:   [81966, "d", "d", "Un coup reçu et il enchaîne : garde un Soin prêt."],
  ile:      [81967, "d", "d", "Les Sans-cœur de l'Île : parfaits pour gagner des niveaux."],
  darkG:    [81968, "d", "g", "Quand il plante le poing, des Ombres sortent : frappe la main."],
  darkD:    [81968, "d", "d", "La carte Gadget dresse des piliers jusqu'à sa tête."],
  rik12G:   [81969, "d", "g", "Aquilon reste ta meilleure arme contre Riku."],
  rik12D:   [81969, "d", "d", "Il prépare Brise-casque : attends avec un 0, puis brise."],
  larx2G:   [81970, "d", "g", "Elle frappe juste après ton Tour : recule tout de suite."],
  larx2D:   [81970, "d", "d", "Un 0 au bon moment annule son gros Tour de foudre."],
  man13:    [81971, "d", "g", "Le plan du palier 13. La salle à couronne est tout à l'ouest."],
  man13b:   [81971, "d", "d", "Nocturnes, Rhapsodies, Boules noires et Crypto-ombres : les ennemis du palier 13."],
  axel2G:   [81972, "d", "g", "La pluie de flammes vide presque ta barre : brise-la."],
  axel2D:   [81972, "d", "d", "Éloigne-toi du Mur de feu par des roulades."],
  mar1G:    [81973, "d", "g", "Les tourbillons de pétales : cours sur le côté."],
  mar1D:    [81973, "d", "d", "Pétales fatals : brise-les dès la première téléportation."],
  mar2G:    [81974, "d", "g", "Les deux faux ont leur propre barre de vie : détruis-les d'abord."],
  mar2D:    [81974, "d", "d", "Les boutons de rose tirent des lasers : détruis-les vite."],
  mar3G:    [81976, "d", "g", "Bague de rupture (8-8-8) : le vent te repousse, avance contre lui."],
  mar3D:    [81976, "d", "d", "Malédiction (6-6-6) : brise les six cartes avant la fin du compte."],
  mar3E:    [81977, "d", "g", "Tourbillon dans le vide (7-7-7) : tes cartes volent partout, ramasse-les."],
  mar3F:    [81977, "d", "d", "Projection en cercle (5-5-5) : saute et plane au dernier moment."],
  /* Riku : écran-titre de chaque monde, puis combats */
  tFo: [82052, "e", "", "La Forteresse Oubliée, premier monde de Riku."],
  tAg: [82053, "e", "", "Agrabah avec Riku."], tMo: [81988, "d", "", "Monstro avec Riku."], tPi: [82046, "e", "", "Le Pays Imaginaire avec Riku."],
  tVt: [82051, "e", "", "La Ville de Traverse avec Riku."], tAt: [82059, "e", "", "Atlantica avec Riku."], tCo: [82057, "e", "", "Le Colisée avec Riku."],
  tMe: [82055, "e", "", "Le Pays des Merveilles avec Riku."], tHa: [82064, "e", "", "La Ville d'Halloween avec Riku."], tIl: [82067, "e", "", "L'Île du Destin avec Riku."],
  tCr: [82072, "e", "", "La Cité du Crépuscule avec Riku."], tMa: [82076, "e", "", "Le Manoir Oblivion avec Riku."],
  rFoCbt:   [81978, "d", "g", "Le jeu de cartes de Riku est imposé : apprends où sont tes cartes fortes."],
  rDragG:   [81980, "d", "g", "Commence par briser une carte de Maléfique."],
  rDragD:   [81980, "d", "d", "Sur la plate-forme de la carte Gadget, les flammes ne te touchent plus."],
  rAnsG:    [81981, "d", "g", "Brise la carte d'Ansem dès qu'elle apparaît."],
  rAnsD:    [81981, "d", "d", "Le Duel : bats toutes ses cartes avant la fin."],
  rAgG:     [81984, "d", "g", "Les Arachnobarils arrivent en groupe."],
  rAgD:     [81984, "d", "d", "Élan sidéral, avec Mickey, nettoie la zone."],
  rJafG:    [81985, "d", "g", "Même principe qu'avec Sora : la cible est Iago."],
  rJafD:    [81985, "d", "d", "En mode Dark, tes coups atteignent Iago en l'air."],
  rParG:    [81987, "d", "g", "Un Duel gagné déclenche un Tour puissant."],
  rParD:    [81987, "d", "d", "La boule de poison : change de plate-forme."],
  rVexG:    [81986, "d", "g", "Dards de glace : cours sans t'arrêter."],
  rVexD:    [81986, "d", "d", "Dark Aura (9-9-9) passe à travers le bouclier de Vexen."],
  rCroG:    [82049, "e", "g", "Joue une carte de même valeur que la sienne pour lancer un Duel."],
  rCroD:    [82049, "e", "d", "Duel gagné : Crochet encaisse Dark Maelström."],
  rArmG:    [81983, "d", "g", "Dark Brasier X ne touche qu'une partie de l'armure à la fois."],
  rArmD:    [81983, "d", "d", "Elle se laisse tomber sur toi : éloigne-toi."],
  rRepG:    [82050, "e", "g", "Brise-casque : esquive juste avant l'impact."],
  rRepD:    [82050, "e", "d", "Dark Aura retourne le combat."],
  rUrsG:    [82062, "e", "g", "Dark Break sur les tentacules : appuie sur △ quand « Press! » s'affiche."],
  rUrsD:    [82062, "e", "d", "Plus de tentacules : Ursula se penche, frappe son visage."],
  rHadG:    [82058, "e", "g", "Duel gagné : Barrage touche Hadès de plein fouet."],
  rHadD:    [82058, "e", "d", "Dark Brasier X, à distance."],
  rMaiG:    [82056, "e", "g", "Riku saute assez haut pour frapper le torse."],
  rMaiD:    [82056, "e", "d", "L'onde de feu au sol : saute au moment de l'impact."],
  rOogG:    [82065, "e", "g", "Grille baissée : enchaîne tant qu'elle est ouverte."],
  rOogD:    [82065, "e", "d", "Ses dés se brisent facilement avec tes 7 et tes 9."],
  rLexG:    [82066, "e", "g", "Lexaeus encaisse surtout les Tours : ici, Dark Aura."],
  rLexD:    [82066, "e", "d", "Dark Aura peut briser l'un de ses Tours."],
  rDarG:    [82068, "e", "g", "Le poing au sol est une cible facile."],
  rDarD:    [82068, "e", "d", "Dark Brasier X se dirige tout seul vers lui."],
  rZexG:    [82069, "e", "g", "Saisie cyclonique : elle vole tes cartes, brise-la."],
  rZexD:    [82069, "e", "d", "Catastrophe : les clones tirent vers le centre."],
  rRe2G:    [82075, "e", "g", "Dark Break en l'air au-dessus de Néo Riku."],
  rRe2D:    [82075, "e", "d", "Duel gagné : Dark Barrage."],
  rMan:     [82077, "e", "g", "Le plan du dernier sous-sol : quelques salles seulement."],
  rManb:    [82077, "e", "d", "Le meilleur endroit pour monter Riku de niveau."],
  rFinG:    [82078, "e", "g", "Dark Brasier X touche Ansem quand le Gardien est derrière lui."],
  rFinD:    [82078, "e", "d", "Dark Ruée : une charge très rapide, à briser avec un 0."]
};

/* ---------------------------------------------------------------------------
   2. PORTES À CLÉ, PAR PALIER
   o = Clé d'ouverture, c = Clé conseillère, v = Clé véridique, r = Clé réconfort.
   Notation : R rouge, V verte, B bleue, rien = n'importe quelle couleur ;
   >=5  <=3  =9 : valeur d'UNE carte ; T15 : total de plusieurs cartes.
   Plusieurs conditions = toutes sont à remplir. `n` = précision affichée.
   `p` = où se trouve la porte : le plan est le même quel que soit le monde posé.
   ------------------------------------------------------------------------- */
const KEYNAME = { o: "Clé d'ouverture", c: "Clé conseillère", v: "Clé véridique", r: "Clé réconfort" };
const FLOORS = {
  sora: {
    1:  { o: ">=1", c: ">=3", v: "V", r: "", n: { r: "Aucune carte à fournir : seule la Clé réconfort est demandée.", v: "Juste avant, une porte ordinaire demande une carte de 9 ou plus. Une carte 0 l'ouvre aussi." } },
    2:  { o: "V", c: "T15", v: "R", r: "B", p: { o: "Tout près de la salle de départ.", c: "Quelques salles plus loin.", v: "Reviens vers la salle de départ." } },
    3:  { o: ">=5 >=7", c: "V", v: "<=3", r: "R=0", p: { o: "Plusieurs salles à traverser.", c: "Reviens vers la salle de départ." } },
    4:  { o: ">=8", c: ">=1", v: "R V", r: "R=9 V=9" },
    5:  { o: "T20", c: "R <=5", v: "=0", r: "VT15" },
    6:  { o: "=3 =4", c: "=6 =7", v: "R<=3 VT30", r: "RT20", p: { c: "Deux salles à créer avant d'y arriver." } },
    7:  { o: "R", c: "V", v: "B", r: "T30", p: { v: "Tout à gauche de la carte du monde." } },
    8:  { o: "=5", c: "=6", v: "T30", r: "BT15", p: { v: "Tout en haut de la carte du monde." } },
    9:  { o: "R", c: "=9", v: "=1", r: "B=2", p: { o: "À l'autre bout de la carte du monde." } },
    10: { o: "B<=3", c: "V>=7", v: "R=0", r: "V=3 R=7", n: { o: "Une de nos deux sources compte ici deux cartes séparées : une bleue et une de 3 ou moins. Garde-en une de plus.", c: "Une de nos deux sources compte deux cartes séparées : une verte et une de 7 ou plus.", v: "Une de nos deux sources compte deux cartes séparées : une rouge et un 0." } },
    11: { o: ">=5 <=5 B", r: "B=8 R=1 VT20" },
    12: { o: "=2 =8", c: "T50", r: "BT33 RT33 VT33" },
    13: { o: "B=1 R=3 T99", r: "BT30 RT40 VT20", p: { o: "Tout à l'ouest de la carte du monde." } }
  },
  /* Pour Riku, le numéro est l'ordre de passage : 1 = sous-sol 12 … 12 = sous-sol 1 */
  riku: {
    1: { o: "R", c: "V", v: ">=5", p: { c: "Au nord-ouest de la carte du monde." } }, 2: { o: "R>=3" }, 3: { o: "V>=5" }, 4: { o: "B", p: { o: "Trajet très court." } }, 5: { o: "R=0", p: { o: "Dans un coin de la carte du monde." } }, 6: { o: "BT20" }, 7: { o: "R V" },
    8: { o: "RT30", p: { o: "En haut à gauche de la carte du monde." } }, 9: { o: "B<=5" }, 10: { o: "V>=7" }, 11: { o: "B=0", c: "T50" }, 12: { o: "T13" }
  }
};

/* Mondes à placer librement : ordre conseillé, et pourquoi */
const ORDER = {
  sora: { 1: "vt", 2: "ag", 3: "ha", 4: "co", 5: "mo", 6: "me", 7: "at", 8: "pi", 9: "fo", 10: "fr", 11: "cr", 12: "il", 13: "ma" },
  riku: { 1: "fo", 2: "ag", 3: "mo", 4: "vt", 5: "pi", 6: "me", 7: "at", 8: "co", 9: "ha", 10: "il", 11: "cr", 12: "ma" }
};
const FREE = { sora: [[2, 3, 4, 5, 6], [7, 8, 9, 10]], riku: [[2, 3, 4, 5], [6, 7, 8, 9]] };
const ORDERWHY = {
  sora: "Agrabah d'abord : la carte Jafar empêche de briser tes attaques, elle sert contre presque tous les boss. Le Pays des Merveilles en dernier : son boss est pénible sans Super saut, que Monstro t'apprend. La Forêt des Rêves Bleus au palier 10 : elle n'a pas de porte, tu évites donc les plus exigeantes.",
  riku: "Chaque monde impose son propre jeu de cartes. Agrabah d'abord, pour la carte Jafar : elle empêche de briser tes attaques et te servira jusqu'à la fin."
};

/* ---------------------------------------------------------------------------
   3. MONDES — couleur, symbole (dessins originaux, grille de 24), et histoire
   Étape = [id, titre, texte, options]
     k : porte à Clé à ouvrir (o, c, v)       b : boss (voir BOSS)
     g : cartes reçues, cochées avec l'étape   cap : captures     tip : 1 = conseil encadré
   ------------------------------------------------------------------------- */
const WORLDS = {
  vt: { n: "Ville de Traverse", c: "#f2a33c", p: "M12 2v3M8 5h8l1.5 3h-11zM8 8l1 10h6l1-10M7 18h10M12 11v4" },
  ag: { n: "Agrabah", c: "#f58342", p: "M18 15.5A8 8 0 1 1 11 4a6.5 6.5 0 0 0 7 11.5zM17 4l.8 2.2L20 7l-2.2.8L17 10l-.8-2.2L14 7l2.2-.8z" },
  co: { n: "Colisée de l'Olympe", c: "#f4d35e", p: "M4 4h16v3H4zM6 20h12M7 7v13M17 7v13M10.5 7v13M13.5 7v13" },
  me: { n: "Pays des Merveilles", c: "#ee6a92", p: "M12 3c4 4 7 6.5 7 10a3.5 3.5 0 0 1-6.2 2.2L14.5 21h-5l1.7-5.8A3.5 3.5 0 0 1 5 13c0-3.5 3-6 7-10z" },
  mo: { n: "Monstro", c: "#7d9cf0", p: "M12 20c0-5-1-7-3-9-3 1-6-1-6-6 4-.5 7 1 9 4 2-3 5-4.5 9-4 0 5-3 7-6 6-2 2-3 4-3 9z" },
  ha: { n: "Ville d'Halloween", c: "#a77df0", p: "M12 7c-9-3-11 12-4 13h8c7-1 5-16-4-13zM12 7c0-2 1-4 3-4M7.5 12l3 1.5-3 1zM16.5 12l-3 1.5 3 1zM8 17h8" },
  at: { n: "Atlantica", c: "#2fc4d2", p: "M12 21V4M12 4l-2 3M12 4l2 3M5 6v4a7 7 0 0 0 14 0V6M5 6 3.5 8.5M19 6l1.5 2.5" },
  pi: { n: "Pays Imaginaire", c: "#5cb0f5", p: "M11 3v13M11 4c5 2 7 6 7 10h-7M11 6c-3 2-5 5-5 8h5M3 17h18l-3 4H6z" },
  fo: { n: "Forteresse Oubliée", c: "#cf74dd", p: "M7 21V9l5-6 5 6v12zM4 21h16M10.5 21v-4a1.500 1.500 0 0 1 3 0v4M12 9v3" },
  fr: { n: "Forêt des Rêves Bleus", c: "#b4d957", p: "M6 8h12M7 8c-3 4-2 12 2 12h6c4 0 5-8 2-12M8 5h8v3H8zM8 13c2 2 3-1 4 1s3 0 4-1" },
  cr: { n: "Cité du Crépuscule", c: "#ff9f5a", p: "M4 18h16M6.500 18a5.500 5.500 0 0 1 11 0M12 5v4M4.500 9.500l2.500 2.500M19.500 9.500 17 12M8 21h8" },
  il: { n: "Île du Destin", c: "#46c5a0", p: "M12 20c0-6 0-9 1-13M13 7c-3-3-7-2-9 1 3-1 6-1 9-1zM13 7c2-3 6-3 8 0-3 0-5 0-8 0zM13 7c2 1 4 3 4 6-1-3-2-4-4-6zM4 20h16" },
  ma: { n: "Manoir Oblivion", c: "#d9dff2", p: "M8 21V10l4-7 4 7v11M4 21v-7l4-3M20 21v-7l-4-3M3 21h18M12 12v4" }
};

const STORY = {
  sora: {
    vt: [
      ["vt1", "Utiliser la carte Ville de Traverse", "C'est ta seule carte Monde. Donald et Dingo ne sont pas encore là : l'arrivée sert de leçon de combat. Ramasse leurs cartes quand elles traversent l'arène pour les appeler en renfort.", {}],
      ["vt2", "Lancer une caisse sur un Sans-cœur", "Approche-toi de la caisse, soulève-la avec △, puis lance-la sur un ennemi avant que le combat commence. Tu l'assommes<ps>, et tu gagnes le trophée Pro du lancer</ps>. Frappe aussi le tonneau et les lampadaires.", { cap: ["caisse", "brise"] }],
      ["vt3", "Créer ta première salle", "Devant une porte, choisis une carte Lieu dont la valeur est égale ou supérieure à celle demandée. Pour commencer, la seule qui convient est Espace sécurisant : elle crée une salle avec un point de sauvegarde.", {}],
      ["vt4", "Troisième Quartier : Léon et Youfie", "Léon t'apprend à briser les cartes et à en stocker trois. Il te laisse la carte Simba. En sortant, tu reçois la Clé conseillère.", { k: "o", g: ["i-simba"], cap: ["porteAg"] }],
      ["vt5", "Maisonnette : Aerith", "La carte du monde montre la nouvelle salle qui scintille. Aerith, Léon et Youfie t'y attendent et te donnent la Clé véridique.", { k: "c", cap: ["carte"] }],
      ["vt6", "Boss : Armure Gardienne", "Vise le niveau 7 avant d'entrer : tu apprends le Tour Dôme d'impact, très pratique ici. Cid t'accueille, la cloche sonne, et le combat démarre.", { k: "v", b: "armure" }],
      ["vt7", "Repos du conquérant", "Monte à l'échelle, sauvegarde, puis passe la porte du Manoir. Axel t'attend juste derrière.", {}]
    ],
    ag: [
      ["ag1", "Sauver Aladdin", "Des vagues de Sans-cœur l'entourent dès ton arrivée. Le Génie finit le travail et tu reçois la Clé d'ouverture. La carte Aladdin peut maintenant apparaître en combat : ses attaques passent la garde des Gros Bandits.", { g: ["f-aladdin"], cap: ["agEntree"] }],
      ["ag2", "Le récit d'Aladdin", "Une simple scène : il explique comment il a eu la lampe. Tu ressors avec la Clé conseillère.", { k: "o", cap: ["porteAg"] }],
      ["ag3", "Secourir Jasmine", "Plusieurs vagues de Sans-cœur, avec deux Gros Bandits à la fin : garde tes meilleurs Tours pour eux et frappe-les dans le dos. Tu gagnes la carte Éther, puis la Clé véridique.", { k: "c", g: ["o-ether"] }],
      ["ag4", "Boss : Génie Jafar", "Jafar t'attend devant les Portes du Palais. Après le combat, Aladdin libère le Génie et tu reçois sa carte Invocation.", { k: "v", b: "jafar", g: ["i-genie"] }]
    ],
    co: [
      ["co1", "S'inscrire à la Coupe", "Un panneau dans la cour annonce la Coupe de l'Olympe. Tu reçois la Clé d'ouverture. En chemin, frappe les colonnes et monte sur les gros blocs : tu peux y trouver la carte Âme de héros.", { cap: ["colPil", "colBloc"] }],
      ["co2", "Philoctète et la course", "Tu rencontres Philoctète et Hercule, puis Cloud s'inscrit à la course d'obstacles. Tu reçois la Clé conseillère.", { k: "o" }],
      ["co3", "Boss : Cloud", "Sauvegarde avant d'entrer : le combat démarre aussitôt. Tu gagnes la carte Potion +, puis la Clé véridique.", { k: "c", b: "cloud", g: ["o-potionp"] }],
      ["co4", "Boss : Hadès", "Retire tes cartes Brasier et mets des Glacier à la place. Après la victoire, Cloud te laisse sa carte Invocation.", { k: "v", b: "hades", g: ["i-cloud"] }]
    ],
    me: [
      ["me1", "Suivre le Lapin Blanc", "Tu reçois la Clé d'ouverture. Si des ronces bloquent une porte, détruis la grande fleur violette de la salle. Les fleurs et les champignons jaunes peuvent donner la carte As de cœur.", { cap: ["merFleur"] }],
      ["me2", "Boss : les Soldats de la Reine", "Sora s'accuse à la place d'Alice. Trois groupes de trois Soldats attaquent. Tu reçois ensuite la Clé conseillère.", { k: "o", b: "soldats" }],
      ["me3", "Alice et le Chat de Cheshire", "Une simple scène. Tu reçois la Clé véridique. Sauvegarde avant la suite.", { k: "c" }],
      ["me4", "Boss : Maître des Tours", "La Reine vous retrouve dans la Pièce Mystérieuse, et le Maître des Tours apparaît.", { k: "v", b: "maitre" }]
    ],
    mo: [
      ["mo1", "Suivre Pinocchio", "Tu reçois la Clé d'ouverture. Évite l'acide et les lianes : ils te font perdre des points Mog. Frapper un pendule au sol fige les Sans-cœur.", { cap: ["monPlaie"] }],
      ["mo2", "Retrouver Geppetto", "Tu apprends Super saut, utile dans tous les mondes suivants, et tu reçois la Clé conseillère. Fais le plein de cartes Soin : le boss est derrière la porte suivante.", { k: "o", g: ["a-saut"] }],
      ["mo3", "Boss : Parasitocage", "Attention, le boss est ici derrière la porte conseillère, et non derrière la véridique. Tu reçois ensuite la Clé véridique.", { k: "c", b: "parasite" }],
      ["mo4", "Lutte Intestine de Monstro", "Un mini-jeu : élimine les Sans-cœur en deux minutes pour remplir la jauge. Elle redescend toute seule, donc enchaîne sans pause. Tu gagnes la carte Dumbo.", { k: "v", g: ["i-dumbo"] }]
    ],
    ha: [
      ["ha1", "Se battre avec Jack", "Une horde attaque près de la fontaine. Tu gagnes le Tour Terreur et la Clé d'ouverture. La carte Jack peut maintenant apparaître en combat. Frappe le décor pour trouver la carte Tête de citrouille.", { g: ["f-jack", "t-terreur"], cap: ["halRue", "halFont"] }],
      ["ha2", "Le laboratoire du Dr Finkelstein", "Le docteur a perdu sa potion. Tu reçois la Clé conseillère.", { k: "o" }],
      ["ha3", "Sally au cimetière", "Oogie Boogie vole la potion et tu reçois la Clé véridique.", { k: "c" }],
      ["ha4", "Boss : Oogie Boogie", "Sa carte est l'une des plus utiles du jeu : elle te soigne petit à petit.", { k: "v", b: "oogie" }]
    ],
    at: [
      ["at1", "Croiser Ariel", "Elle s'enfuit et tu reçois la Clé d'ouverture. Frappe les coquillages blancs au sol : ils donnent la carte Trésor des mers. N'utilise pas la foudre, les ennemis l'absorbent.", { cap: ["atlCrab", "atlSans"] }],
      ["at2", "Le palais du roi Triton", "Le trident a été volé. Sébastien te remet la Clé conseillère.", { k: "o" }],
      ["at3", "La cachette d'Ariel", "Ariel rejoint l'équipe : sa carte peut maintenant apparaître en combat. Elle te donne la Clé véridique.", { k: "c", g: ["f-ariel"] }],
      ["at4", "Boss : Ursula", "Direction le repaire d'Ursula. Garde tes cartes Allié pour les tentacules.", { k: "v", b: "ursula" }]
    ],
    pi: [
      ["pi1", "La cale du bateau", "Clochette t'accueille. Tu apprends Vol plané et tu reçois la Clé d'ouverture. Les ennemis frappent fort ici : mets des cartes de haute valeur dans ton jeu.", { g: ["a-vol"] }],
      ["pi2", "Peter Pan", "Il vous prend pour des pirates, puis se joint à vous : sa carte peut maintenant apparaître en combat. Tu reçois la Clé conseillère.", { k: "o", g: ["f-peter"] }],
      ["pi3", "Wendy", "Elle veut rentrer à Londres et Peter s'en va, fâché. Tu reçois la Clé véridique.", { k: "c" }],
      ["pi4", "Boss : Capitaine Crochet", "La porte mène au pont du bateau. Après le combat, Clochette te donne sa carte Invocation.", { k: "v", b: "crochet", g: ["i-clochette"] }]
    ],
    fo: [
      ["fo1", "La Bête et Belle", "Belle repousse la Bête et tu reçois la Clé d'ouverture. Frappe les cristaux bleus pour faire venir des plates-formes. Le décor donne la carte Rose éternelle : prends-en plusieurs.", {}],
      ["fo2", "Belle à la salle de lecture", "Les Sorciers absorbent la magie élémentaire : bats-les à la Keyblade. Tu reçois la Clé conseillère.", { k: "o", cap: ["garde"] }],
      ["fo3", "Belle s'interpose", "Maléfique veut le cœur de la Bête. Celle-ci rejoint l'équipe : sa carte peut maintenant apparaître en combat. Tu reçois la Clé véridique.", { k: "c", g: ["f-bete"] }],
      ["fo4", "Boss : Maléfique en dragon", "Emporte quatre ou cinq cartes Soin.", { k: "v", b: "dragon" }]
    ],
    fr: [
      ["fr1", "Porcinet, derrière la maison de Winnie", "Aucun Sans-cœur dans ce monde, et aucune porte à Clé. Porcinet passe de buisson en buisson : approche-toi et parle-lui avec △ quand il s'arrête. Il te donne le Tour Folie.", { g: ["t-folie"] }],
      ["fr2", "Coco Lapin : Panique potagère", "Traverse le pont et parle à Coco Lapin. Trie 30 légumes pour gagner le Tour Cross-slash +. Au passage, casse les pots du terrier : c'est une bonne source de points Mog.", { g: ["t-crossp"], cap: ["legG", "legD"] }],
      ["fr3", "L'Arbre à miel : Ballons flottants", "Examine le tronc aux ballons et monte jusqu'à la cime. Maître Hibou te donne le Tour Éclatement Brasier X.", { g: ["t-eclat"], cap: ["balG", "balD"] }],
      ["fr4", "Le coffre du Terrain de jeu", "Saute sur la souche derrière Tigrou, puis sur celle de gauche. Saute vers le coffre et plane pour l'atteindre : il contient la carte Clairvoyante. Il te faut Vol plané, donc le Pays Imaginaire avant.", { g: ["k-clair"] }],
      ["fr5", "Tigrou : Défi bondissant", "Refais les bonds de Tigrou dans l'ordre. À 25 bonds, tu gagnes le Tour Balade confuse.", { g: ["t-balade"], cap: ["tigG", "tigD"] }],
      ["fr6", "Le puits : Saut de l'ange", "Suis les traces de pas sur le Chemin boueux jusqu'au puits, et saute dedans. En bas, tu retrouves Petit Gourou et la carte Mégaéther.", { g: ["o-megaether"], cap: ["angeG", "angeD"] }],
      ["fr7", "Bourriquet : Chasse aux abeilles", "Bourriquet est derrière le puits, sur les rochers en escalier. Examine ensuite le trou de l'arbre. Élimine 50 essaims pour gagner la carte Élixir.", { g: ["o-elixir"], cap: ["abeG", "abeD"] }],
      ["fr8", "Grande prairie : Winnie", "Passe par le tronc couché vers la sortie d'en face. Sauvegarde, puis parle à Winnie : il te donne la carte Bambi.", { g: ["i-bambi"] }]
    ],
    cr: [
      ["cr1", "Arrivée à la Cité du Crépuscule", "Le monde est court et n'a qu'une porte à couronne. Prends le temps de gagner des niveaux : les ennemis rapportent beaucoup, et KHDestiny conseille d'être entre les niveaux 55 et 60. Sauvegarde avant d'entrer.", { cap: ["cre"] }],
      ["cr2", "Boss : Vexen, devant le manoir", "Il est plus rapide que la première fois et possède un nouveau Tour.", { k: "o", b: "vexen2", cap: ["porteCr"] }]
    ],
    il: [
      ["il1", "Les amis de l'île", "Donald et Dingo ne sont plus là : tu n'as aucune carte Allié. Après la scène avec Naminé, tu reçois la Clé d'ouverture.", { cap: ["ile"] }],
      ["il2", "Le Riku des souvenirs", "Une secousse interrompt la discussion et tu reçois la Clé conseillère. La porte suivante demande un total de 50 : garde tes grosses cartes Lieu.", { k: "o" }],
      ["il3", "Boss : Darkside", "Après le combat, tu reçois la carte Tendre promesse. Sauvegarde au Repos du conquérant : deux gros boss t'attendent dans le Hall.", { k: "c", b: "darkside", g: ["k-tendre"], cap: ["carte"] }]
    ],
    ma: [
      ["ma1", "Retour de Donald et Dingo", "Tu apprends le Tour Trinité et tu reçois la Clé d'ouverture. C'est le dernier palier, avec 18 salles : pose un Espace sécurisant près de la porte à couronne.", { g: ["t-trinite"], cap: ["man13", "man13b"] }],
      ["ma2", "Réunir les cartes de la porte", "Il faut une bleue de 1, une rouge de 3, et un total de 99 en plus. Garde tes 7, 8 et 9 dès le palier 11, et bats-toi dans de grandes salles pour refaire ton stock.", {}],
      ["ma3", "Boss : Axel", "Ton jeu doit être tourné vers la glace : Glacier, Glacier X, Glace splash.", { k: "o", b: "axel2" }],
      ["ma4", "Boss : Marluxia", "Dans la dernière salle, au sud-est de la carte du monde. C'est une illusion, mais elle donne bien la carte Marluxia. Tu peux sauvegarder ensuite.", { b: "marluxia" }],
      ["ma5", "Boss : Marluxia, combat final", "Sauvegarde avant la porte blanche : deux combats s'enchaînent sans pause. Retire Aquilon pour celui-ci.", { b: "marluxia2" }],
      ["ma6", "Sauvegarder après le générique", "Cette sauvegarde débloque le mode Théâtre et Reverse/Rebirth, l'histoire de Riku. Ne la saute pas.", { g: ["x-finsora"] }]
    ]
  },
  riku: {
    fo: [
      ["rfo1", "La voix dans l'ombre", "Riku se réveille au fond du Manoir. Sauvegarde, puis utilise la carte Forteresse Oubliée. La première salle te donne la Clé d'ouverture. Ton jeu de cartes est imposé : prends quelques combats faciles pour l'apprendre.", { cap: ["tFo", "rFoCbt"], g: ["rm-defenseur"] }],
      ["rfo2", "La chambre de Riku", "Riku retrouve sa chambre et s'enfuit. Tu reçois la Clé conseillère.", { k: "o", cap: ["porteFo"] }],
      ["rfo3", "Le prix des ténèbres", "La voix explique à Riku ce qu'il a perdu, et tu reçois la Clé véridique.", { k: "c" }],
      ["rfo4", "Boss : Maléfique en dragon", "Aucun soin possible ici : esquive et brise ses cartes.", { k: "v", b: "rdragon" }],
      ["rfo5", "Repos du conquérant", "La porte est au nord. Sauvegarde avant de rejoindre le Hall.", {}]
    ],
    ag: [["rag1", "Traverser Agrabah", "Dès l'arrivée, tu as la Clé d'ouverture, comme dans tous les mondes de Riku. Tes cartes sont surtout des 3 et des 4. Frappe les Gros Bandits dans le dos : ta carte Malus Gros Bandit renforce justement ces coups.", { cap: ["tAg", "rAgG", "rAgD"], g: ["rm-bandit"] }],
         ["rag2", "Boss : Génie Jafar", "Ensuite, passe par les salles restantes pour rejoindre le Repos du conquérant.", { k: "o", b: "rjafar" }]],
    mo: [["rmo1", "Traverser Monstro", "Monde très court. Ta meilleure carte est un 7. La carte Malus Spectre Fureteur vole des HP : garde-la pour le boss.", { cap: ["tMo"], g: ["rm-spectre"] }],
         ["rmo2", "Boss : Parasitocage", "Sauvegarde après : selon le sous-sol, un autre combat peut suivre dans le Hall.", { k: "o", b: "rparasite" }]],
    vt: [["rvt1", "Traverser la Ville de Traverse", "Tu n'as que trois grosses cartes : un 9, un 8 et un 7. La carte Malus Ombre ajoute 1 à toutes tes cartes, joue-la tôt. Les ennemis sont faciles : gagne des niveaux.", { cap: ["tVt"], g: ["rm-ombre"] }],
         ["rvt2", "Boss : Armure Gardienne", "Essaie de gagner quelques AP et DP avant d'entrer.", { k: "o", b: "rarmure" }]],
    pi: [["rpi1", "Traverser le Pays Imaginaire", "Les ennemis sont nombreux : Élan sidéral les balaie. La carte Malus Pirate met toutes tes cartes à 0. C'est utile seulement pour briser beaucoup et passer vite en mode Dark.", { cap: ["tPi"], g: ["rm-pirate"] }],
         ["rpi2", "Boss : Capitaine Crochet", "Joue la carte Jafar dès le début, si tu l'as déjà.", { k: "o", b: "rcrochet" }]],
    me: [["rme1", "Traverser le Pays des Merveilles", "Peu de cartes, et faibles, face à des ennemis qui jouent des 6. Compte sur Mickey et Élan sidéral. Une carte Hall combatif renforce tes attaques. Ta carte Malus est Rondouillard : elle bloque les coups de face.", { cap: ["tMe"], g: ["rm-rond"] }],
         ["rme2", "Boss : Maître des Tours", "Garde tes cartes Mickey pour te soigner.", { k: "o", b: "rmaitre" }]],
    at: [["rat1", "Traverser Atlantica", "Ta meilleure carte est un 7. Néon Marin change la valeur de tes cartes au hasard. Boule Noire lance un Duel à chaque carte, mais ton jeu est trop faible pour en gagner beaucoup. Élan sidéral est très efficace sur ces gros ennemis.", { cap: ["tAt"], g: ["rm-neon", "rm-boule"] }],
         ["rat2", "Boss : Ursula", "Facile si tu as une carte Mickey.", { k: "o", b: "rursula" }]],
    co: [["rco1", "Traverser le Colisée", "Tu as six cartes 1, qui semblent inutiles. Joue-les en dernier avec la carte Malus Primate Costaud : elle inverse les valeurs et les transforme en six 9. C'est la clé de ce monde.", { cap: ["tCo"], g: ["rm-primate"] }],
         ["rco2", "Boss : Hadès", "Le même jeu de cartes permet de lancer deux Dark Aura de suite.", { k: "o", b: "rhades" }]],
    ha: [["rha1", "Traverser la Ville d'Halloween", "Ton meilleur jeu jusqu'ici : beaucoup de 9 et de 7, et deux 0. Profites-en pour gagner des niveaux. Les deux 4 servent à lancer des Duels contre les Gargouilles.", { cap: ["tHa"], g: ["rm-momie"] }],
         ["rha2", "Boss : Oogie Boogie", "Sa carte Malus te soignera jusqu'à la fin du jeu.", { k: "o", b: "roogie" }]],
    il: [["ril1", "Traverser l'Île du Destin", "Les ennemis montent jusqu'à 6. Enchaîne des combos de trois cartes, recharge, puis récupère tout avec la Potion +. La carte Lexaeus renforce le dernier coup de tes combos.", { cap: ["tIl"] }],
         ["ril2", "Boss : Darkside", "Kairi disparaît comme une illusion, puis l'île sombre.", { k: "o", b: "rdarkside" }],
         ["ril3", "Sauvegarder avant Sora", "Une porte s'ouvre après Darkside : sors, soigne-toi et sauvegarde. Parler à Sora déclenche le combat suivant.", {}],
         ["ril4", "Boss : Zexion", "Il se cache derrière l'image de Sora.", { b: "zexion" }]],
    cr: [["rcr1", "L'homme aux bandages", "Riku comprend que l'Ansem qui l'accueille n'est pas le vrai : c'est DiZ. Les Soldats et Soldats Volants donnent beaucoup d'expérience.", { cap: ["tCr"] }],
         ["rcr2", "Boss : Néo Riku", "Trajet très court. Tu reçois ensuite la Clé conseillère.", { k: "o", b: "rreplica2" }],
         ["rcr3", "Naminé et Sora endormi", "La porte demande un total de 50 : si tu manques de cartes, bats-toi encore un peu. Riku choisit d'affronter les ténèbres.", { k: "c" }]],
    ma: [["rma1", "Le dernier sous-sol", "Peu de salles, mais un jeu rempli de cartes fortes : tu passes en mode Dark en quelques secondes. C'est l'endroit pour viser le niveau 99.", { cap: ["tMa", "rMan", "rManb"] }],
         ["rma2", "Boss : Ansem", "Sauvegarde avant d'ouvrir : le combat final est juste derrière la porte.", { k: "o", b: "ansem" }],
         ["rma3", "Sauvegarder après le générique", "Cette sauvegarde débloque quatre cartes dans la partie de Sora : Ultima, Ansem, Zexion et Lexaeus.", { g: ["x-finriku"] }]]
  }
};

/* Ce qui se passe dans le Hall de sortie dépend du palier, pas du monde */
const HALL = {
  sora: {
    1: [["h1", "Hall de sortie. Boss : Axel", "Il te donne ensuite cinq cartes Monde. Choisis l'ordre qui te convient dans le guide : les portes affichées suivront.", { b: "axel1", g: ["m-brasier"] }]],
    2: [["h2", "Hall de sortie", "Une courte scène avec la jeune fille qui dessine. La sphère violette des Halls permet de revenir à n'importe quel palier déjà visité.", {}]],
    3: [["h3", "Hall de sortie", "Sora perd le fil de ses souvenirs. Aucun combat.", {}]],
    4: [["h4", "Hall de sortie", "Sora cherche un prénom oublié. Aucun combat.", {}]],
    5: [["h5", "Hall de sortie", "Sora se souvient d'une fille de son île. Aucun combat.", {}]],
    6: [["h6", "Hall de sortie. Boss : Larxene", "Sauvegarde au Repos du conquérant avant d'y aller. Tu reçois ensuite les cartes Monde des paliers 7 à 10.", { b: "larxene1", g: ["m-foudre"] }]],
    7: [["h7", "Hall de sortie. Boss : Riku", "Sauvegarde avant : le combat démarre dès l'entrée dans le Hall.", { b: "riku7", g: ["m-rafale"] }]],
    8: [["h8", "Hall de sortie. Boss : Riku", "Deuxième combat, avec de nouveaux Tours.", { b: "riku8", g: ["t-spirale"] }]],
    9: [["h9", "Hall de sortie", "Aucun combat. C'est le bon moment pour redescendre utiliser tes Clés réconfort.", {}]],
    10: [["h10", "Hall de sortie. Boss : Vexen", "Il te laisse la carte Monde Cité du Crépuscule.", { b: "vexen1", g: ["t-gel"] }]],
    11: [["h11", "Hall de sortie. Boss : Riku", "Il te laisse la carte Monde Île du Destin. Donald et Dingo restent en arrière.", { b: "riku11", g: ["o-megapotion"] }]],
    12: [["h12a", "Hall de sortie. Boss : Riku", "Le plus dur des quatre combats contre lui. Ensuite, retourne sauvegarder sur l'Île du Destin avant de lui parler.", { b: "riku12" }],
         ["h12b", "Hall de sortie. Boss : Larxene", "Le combat démarre quand tu parles à Riku. Tu gagnes la carte Souvenir perdu et l'accès au palier 13.", { b: "larxene2", g: ["k-souvenir"] }]]
  },
  riku: {
    1: [["rh1", "Hall de sortie. Leçon : Ansem", "Pas un vrai boss. Brise ses cartes dès qu'elles apparaissent, puis joue un 7 pour égaler la sienne et lancer un Duel. Les 9 sont à la fin de ton jeu. Tu gagnes le mode Dark, tous tes Tours et quatre cartes Monde.", { g: ["f-roi"], cap: ["rAnsG", "rAnsD"] }]],
    2: [["rh2", "Hall de sortie", "Une scène entre Zexion, Lexaeus et Vexen. Aucun combat.", {}]],
    3: [["rh3", "Hall de sortie. Boss : Vexen", "Soigne-toi et sauvegarde au Repos du conquérant avant d'entrer.", { b: "rvexen" }]],
    4: [["rh4", "Hall de sortie", "Aucun combat.", {}]],
    5: [["rh5", "Hall de sortie. Boss : Néo Riku", "Sauvegarde avant. Tu reçois ensuite les cartes Monde des sous-sols 7 à 4.", { b: "rreplica1" }]],
    6: [["rh6", "Hall de sortie", "Aucun combat.", {}]],
    7: [["rh7", "Hall de sortie", "Aucun combat.", {}]],
    8: [["rh8", "Hall de sortie", "Aucun combat.", {}]],
    9: [["rh9", "Hall de sortie. Boss : Lexaeus", "Un combat long. Sauvegarde avant. Tu reçois ensuite la carte Monde Île du Destin.", { b: "lexaeus" }]],
    10: [["rh10", "Hall de sortie", "Ansem tente de contrôler Riku, et Mickey l'en empêche. Tu reçois la carte Cité du Crépuscule.", {}]],
    11: [["rh11", "Hall de sortie", "DiZ et Mickey t'attendent. Tu reçois la carte du dernier sous-sol.", {}]]
  }
};

/* ---------------------------------------------------------------------------
   4. BOSS — pv : selon le palier (Destiny Islands) ; r = récompense ; s = conseils
   gad = carte Gadget : comment l'obtenir et son effet. Côté Sora, elle compte pour le
   Carnet de Jiminy et le combat ne se refait pas : jeu.js en fait une case à cocher.
   ------------------------------------------------------------------------- */
const GG = "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-re-chain-of-memories/";
const KHD = "https://www.khdestiny.fr/kingdom-hearts-re-chain-of-memories-hd-1-5-remix-";
const SOL = { // page de soluce KHDestiny de chaque monde
  sora: { vt: "sora-palier-1-ville-de-traverse", ag: "sora-agrabah", co: "sora-colisee-olympe", me: "sora-pays-des-merveilles", mo: "sora-monstro", ha: "sora-ville-halloween", at: "sora-atlantica", pi: "sora-pays-imaginaire", fo: "sora-forteresse-oubliee", fr: "sora-foret-des-reves-bleus", cr: "sora-palier-11-cite-du-crepuscule", il: "sora-palier-12-ile-du-destin", ma: "sora-palier-13-manoir-oblivion" },
  riku: { fo: "riku-reverse-rebirth-sous-sol-12-forteresse-oubliee", ag: "riku-reverse-rebirth-agrabah", mo: "riku-reverse-rebirth-monstro", vt: "riku-reverse-rebirth-ville-de-traverse", pi: "riku-reverse-rebirth-pays-imaginaire", me: "riku-reverse-rebirth-pays-des-merveilles", at: "riku-reverse-rebirth-atlantica", co: "riku-reverse-rebirth-colisee-olympe", ha: "riku-reverse-rebirth-ville-halloween", il: "riku-reverse-rebirth-sous-sol-3-ile-du-destin", cr: "riku-reverse-rebirth-sous-sol-2-cite-du-crepuscule", ma: "riku-reverse-rebirth-sous-sol-1-manoir-oblivion" }
};
const BOSS = {
  armure: { n: "Armure Gardienne", w: "vt", pv: { 1: 200 }, r: "Carte Malus Armure Gardienne", cap: ["vtArmG", "vtArmD"],
    s: ["Elle a cinq parties, chacune avec sa barre de vie. Le torse ne craint rien tant que les bras et les jambes tiennent.", "Joue tes cartes de plus de 5, et stocke les petites par trois pour qu'elles ne soient pas brisées.", "Attrape les cartes Donald et Dingo : elles ouvrent de bons Tours.", "Une fois seul, le torse tourne très vite : éloigne-toi, puis reviens frapper."],
    gad: ["Brise ses cartes : une chance sur trois environ.", "L'armure s'écroule et ne bouge plus pendant 10 secondes."] },
  axel1: { n: "Axel", w: "ma", hall: 1, pv: { 1: 320 }, r: "Carte Magie Brasier", cap: ["axel1G", "axel1D"],
    s: ["Il absorbe le feu et craint la glace : joue tes cartes Glacier.", "Garde un 0 pour son Mur de feu, qu'il lance en stockant trois cartes.", "Frappe vite, avant qu'il se téléporte, et soigne-toi quand il s'éloigne."] },
  jafar: { n: "Génie Jafar", w: "ag", pv: { 2: 550, 3: 600, 4: 650, 5: 700, 6: 750 }, r: "Carte Malus Génie Jafar : pendant 20 attaques, tes cartes Attaque ne peuvent plus être brisées", cap: ["jafarG", "jafarD"],
    s: ["Jafar est invincible. Verrouille Iago avec R2 : c'est la lampe qu'il porte qui prend les coups.", "Monte sur les blocs qui se soulèvent pour l'atteindre.", "Jafar attaque lentement : passe sur un 0 pour briser son coup, ou cache-toi derrière un bloc."],
    gad: ["Touche le corps de Jafar avec un sort de glace : elle apparaît à coup sûr. Sinon, brise ses cartes (une chance sur quatre).", "Tous les blocs montent au plus haut, jusqu'à la fin de ses deux attaques suivantes."] },
  cloud: { n: "Cloud", w: "co", r: "Carte Objet Potion +", cap: ["cloudG", "cloudD"],
    s: ["Omnislash est son Tour dangereux : brise-le avec un 0, puis enchaîne.", "Cross-slash se fait sur place : écarte-toi, pas besoin de le briser.", "Il lance aussi son épée sans stocker de cartes. Roule, puis attaque pendant qu'il se relève.", "Attaque sans relâche avec des cartes fortes."] },
  hades: { n: "Hadès", w: "co", pv: { 2: 440, 3: 480, 4: 520, 5: 560, 6: 600 }, r: "Carte Malus Hadès", cap: ["hadesG", "hadesD"],
    s: ["Enlève toutes tes cartes Brasier et mets des Glacier.", "Quand il tourne en crachant du feu, cours en petits cercles dans le même sens que lui.", "Brise sa grosse boule de feu : elle fait très mal et s'esquive mal.", "Mets la Potion + de Cloud dans ton jeu. Il n'y a pas de carte Gadget dans ce combat."] },
  soldats: { n: "Soldats de la Reine", w: "me", pv: { 2: 88, 3: 96, 4: 104, 5: 112, 6: 120 }, r: "Carte Malus Carte Soldat", cap: ["soldats"],
    s: ["Trois vagues de trois. Bats d'abord les Soldats de Cœur, plus forts que ceux de Pique.", "Garde tes Potions pour la dernière vague, quand le compteur de recharge est haut."] },
  maitre: { n: "Maître des Tours", w: "me", pv: { 2: 550, 3: 600, 4: 650, 5: 700, 6: 750 }, r: "Carte Malus Maître des Tours", cap: ["maitreG", "maitreD"],
    s: ["Seul son torse prend des coups : attaque depuis la table, en sautant.", "La carte Jafar rend le combat facile, car il t'interrompt avec des 0.", "Il finit par détruire la table. Super saut permet quand même de l'atteindre.", "Saute par-dessus son onde de choc au sol."],
    gad: ["Attends qu'il ait détruit la table et les chaises, puis brise ses cartes : une chance sur trois environ.", "La table et une chaise réapparaissent au centre."] },
  parasite: { n: "Parasitocage", w: "mo", pv: { 2: 605, 3: 660, 4: 715, 5: 770, 6: 825 }, r: "Carte Malus Parasitocage", cap: ["paraG", "paraD"],
    s: ["Mets plusieurs cartes Soin : l'acide autour de toi fait mal.", "Les quatre plates-formes disparaissent si tu y restes : change souvent.", "Attaque en l'air pour éviter de tomber, et brise ses coups pour te rapprocher."],
    gad: ["Brise ses cartes : une chance sur trois environ.", "L'acide et les plates-formes disparaissent pendant 10 secondes : tu l'attaques au sol."] },
  oogie: { n: "Oogie Boogie", w: "ha", pv: { 2: 550, 3: 600, 4: 650, 5: 700, 6: 750 }, r: "Carte Malus Oogie Boogie : elle te rend des HP petit à petit", cap: ["oogieG", "oogieD"],
    s: ["Brise trois de ses lancers de dés : la grille descend d'un tiers à chaque fois, puis monte le frapper.", "Dé 1 : trois scies, saute. Dé 4 : des dagues de droite à gauche, roule.", "Dés 2, 3 ou 5 : trois Sans-cœur, élimine-les. Dé 6 : il se soigne."],
    gad: ["Brise l'attaque des dés, puis détruis un dé tombé au sol : une chance sur deux.", "La grille s'abaisse 13 secondes et il ne bouge plus. Joue-la juste après avoir baissé la grille toi-même, pour attaquer deux fois de suite."] },
  larxene1: { n: "Larxene", w: "ma", hall: 6, pv: { 6: 1120 }, r: "Carte Magie Foudre, et les cartes Monde des paliers 7 à 10", cap: ["larxG", "larxD"],
    s: ["Son gros Tour de foudre se brise avec un 0. Aquilon et Diskobolos la touchent bien.", "Sa téléportation donne beaucoup de petits coups : roule dès qu'elle disparaît.", "Elle résiste à la foudre."] },
  ursula: { n: "Ursula", w: "at", pv: { 7: 640, 8: 680, 9: 720, 10: 760 }, r: "Carte Malus Ursula", cap: ["ursG", "ursD"],
    s: ["Détruis d'abord les quatre tentacules, avec tes cartes Allié.", "Elle se penche alors vers toi : frappe son visage avec la carte Jafar active.", "Ses cartes 7 et 8 brisent souvent tes combos : joue des 9.", "Brise ses éclairs, et cours en cercle pour éviter les bulles."],
    gad: ["Détruis une tentacule : une chance sur quatre à chaque fois.", "Les tentacules disparaissent et elle est assommée 8 secondes. Garde-la pour le moment où elles repoussent."] },
  riku7: { n: "Riku, 1er combat", w: "ma", hall: 7, pv: { 7: 1120 }, r: "Carte Magie Rafale", cap: ["rik7G", "rik7D"],
    s: ["Pas de Tour, mais des combos de trois coups qui étourdissent : contre après son saut.", "À la moitié de sa vie, il joue la carte Ombre : toutes ses cartes gagnent 1. Joue la carte Jafar à ce moment-là.", "Il attend souvent : profites-en pour te soigner."] },
  crochet: { n: "Capitaine Crochet", w: "pi", pv: { 7: 640, 8: 680, 9: 720, 10: 760 }, r: "Carte Malus Capitaine Crochet", cap: ["crochetG", "crochetD"],
    s: ["Garde tes distances et roule pour éviter les cadeaux piégés.", "Quand il lance six barils, évite-les : ils roulent et l'étourdissent au retour. Tu peux aussi briser ce Tour avec un 0.", "Sa carte Malus mélange ses valeurs ou les met à 0 : laisse-le jouer d'abord, puis brise.", "Aquilon suffit presque à lui seul."] },
  riku8: { n: "Riku, 2e combat", w: "ma", hall: 8, pv: { 8: 1120 }, r: "Tour Spirale aimantée", cap: ["rik8G", "rik8D"],
    s: ["Nouveau Tour, Brise-casque : son troisième choc étourdit. Garde un 0 pour le briser.", "Joue la carte Jafar tôt, et plane pour éviter ses attaques au sol.", "Aquilon marche très bien."] },
  dragon: { n: "Maléfique en dragon", w: "fo", pv: { 7: 960, 8: 1020, 9: 1080, 10: 1140 }, r: "Carte Malus Maléfique : attaques plus fortes, recharge plus lente", cap: ["dragG", "dragD"],
    s: ["Vise la tête, en l'air. Tant que tu brises ses cartes, elle ne peut rien faire.", "Saute puis plane quand elle frappe le sol du pied : l'onde parcourt toute la salle.", "Fuis tout de suite les flammes vertes : elles restent au sol et te blessent en continu.", "Il faut des cartes de plus de 7 pour briser les siennes."],
    gad: ["Brise ses cartes : une chance sur trois environ.", "Une plate-forme apparaît 8 secondes : monte dessus. Elle te porte 17 secondes, et □ la fait foncer."] },
  vexen1: { n: "Vexen, 1er combat", w: "ma", hall: 10, pv: { 10: 1120 }, r: "Tour Gel, et la carte Monde Cité du Crépuscule", cap: ["vex10G", "vex10D"],
    s: ["Son bouclier arrête tes attaques de face : brise une de ses cartes pour baisser sa garde.", "La magie et les Tours passent le bouclier. Il craint le feu : Brasier X fait très mal, encore plus avec la carte Nocturne Rouge.", "Cours sans t'arrêter quand les pics de glace te suivent.", "Il joue des cartes de plus de 7 : apporte des 8, des 9 et des 0."] },
  vexen2: { n: "Vexen, 2e combat", w: "cr", pv: { 11: 1120 }, r: "Carte Malus Vexen : elle te ranime une fois si tu tombes", cap: ["vex11G", "vex11D"],
    s: ["Quand sa vie est basse, il fonce avec une épée de glace : brise ce Tour, il peut te tuer.", "Brise aussitôt l'anneau de glace au sol avec un 0.", "Il peut se ranimer avec sa propre carte. La carte Parasitocage détruit cette carte.", "Aquilon et Brasier X restent les meilleurs choix."] },
  riku11: { n: "Riku, 3e combat", w: "ma", hall: 11, pv: { 11: 1120 }, r: "Carte Objet Mégapotion, et la carte Monde Île du Destin", cap: ["rik11G", "rik11D"],
    s: ["Il ajoute une boule de feu noire lancée à la main : brise-la avec un 0.", "Peu de temps pour recharger : emporte des Potions, un Éther et beaucoup de Soin.", "Aquilon et Arcanes font les plus gros dégâts.", "La carte Oogie Boogie aide à tenir."] },
  darkside: { n: "Darkside", w: "il", pv: { 12: 1920 }, r: "Carte Malus Darkside, et la carte Attaque Tendre promesse", cap: ["darkG", "darkD"],
    s: ["Frappe seulement ses mains et sa tête. Les Tours sont peu utiles ici.", "Brise ses boules de ténèbres avec des cartes fortes, et saute par-dessus l'onde de choc."],
    gad: ["Quand il plante le poing, des Ombres sortent : élimine-les toutes et la carte apparaît à coup sûr.", "Le sol forme des marches jusqu'à sa tête et il ne bouge plus pendant 17 secondes."] },
  riku12: { n: "Riku, dernier combat", w: "ma", hall: 12, pv: { 12: 1680 }, r: "Carte Malus Néo Riku", cap: ["rik12G", "rik12D"],
    s: ["Aucune carte Allié ici. Emporte des 0, des Soin, une Mégapotion ou un Mégalixir.", "Dark Aura traverse toute l'arène plusieurs fois : c'est le Tour à briser coûte que coûte.", "Joue la carte Vexen pour survivre à une erreur, puis la carte Jafar pour attaquer.", "Aquilon en boucle reste la façon la plus sûre de gagner."] },
  larxene2: { n: "Larxene, 2e combat", w: "ma", hall: 12, pv: { 12: 1570 }, r: "Cartes Malus Larxene et Attaque Souvenir perdu", cap: ["larx2G", "larx2D"],
    s: ["Enlève tes cartes Foudre et évite Donald : la foudre ne lui fait presque rien.", "Nouveau Tour : une toile électrique qui t'enferme et t'étourdit. Brise-la, sinon c'est souvent la fin.", "Les cartes Capitaine Crochet (résiste à la foudre) et Vexen (te ranime) aident beaucoup.", "Aquilon et Arcanes sont efficaces."] },
  axel2: { n: "Axel, 2e combat", w: "ma", pv: { 13: 1680 }, r: "Carte Malus Axel", cap: ["axel2G", "axel2D"],
    s: ["Joue la glace : Glacier X, Glace splash, et la carte Rhapsodie Bleue pour les renforcer.", "La pluie de flammes peut vider ta barre d'un coup : brise-la avec un 0.", "Sous la moitié de sa vie, ses boules de feu rebondissent sur les murs : brise-les aussi.", "Cartes Malus utiles : Jafar et Néo Riku."] },
  marluxia: { n: "Marluxia", w: "ma", pv: { 13: 2240 }, r: "Carte Malus Marluxia", cap: ["mar1G", "mar1D"],
    s: ["Trois coups, puis une roulade en arrière : ne reste jamais collé à lui.", "Pétales fatals (deux bleues, une rouge) : brise-les dès la première téléportation.", "Moisson mortelle (deux rouges, une bleue) : des lames en arc, roule ou brise.", "Tir lâché (trois rouges) : saute au moment où il frappe le sol.", "Trinité, avec Donald et Dingo, fait très mal."] },
  marluxia2: { n: "Marluxia, combat final", w: "ma", r: "La fin de l'histoire de Sora", cap: ["mar2G", "mar2D", "mar3G", "mar3D", "mar3E", "mar3F"],
    s: ["Premier combat, sur sa monture : détruis les deux faux, puis les boutons de rose, avant de viser le corps. Brise ses charges.", "Deuxième combat, la grande faux : regarde la valeur de ses trois cartes, elle annonce le Tour.", "4-4-4, Omnilaser : à briser toujours, avec un 0 ou trois cartes qui dépassent 12 au total.", "5-5-5, Projection en cercle : saute puis plane au dernier moment.", "6-6-6, Malédiction : un compte à rebours, brise six cartes avant la fin. Joue tes 0 et tes 9.", "7-7-7, Tourbillon : tes cartes s'éparpillent, reste loin et ramasse-les vite.", "8-8-8, Bague de rupture : le vent te repousse, peu de dégâts.", "Emporte des Mégapotions, un Mégalixir, des Soin X et la carte Oogie Boogie."] },

  /* ----- Riku ----- */
  rdragon: { h: "riku", n: "Maléfique en dragon", w: "fo", r: "Carte Malus Maléfique", cap: ["rDragG", "rDragD"],
    s: ["Aucun soin dans ce combat : la patience d'abord.", "Brise ses cartes, puis place un combo. Riku saute plus haut que Sora, la tête est facile à atteindre.", "Certaines de ses cartes valent 7 ou 8 : garde tes 9 pour elles."],
    gad: ["Brise ses cartes, surtout quand elle crache du feu : une chance sur cinq.", "Une plate-forme volante t'amène à sa tête, au-dessus des flammes."] },
  rjafar: { h: "riku", n: "Génie Jafar", w: "ag", r: "Carte Malus Génie Jafar", cap: ["rJafG", "rJafD"],
    s: ["Vise Iago et la lampe, jamais Jafar.", "Joue la carte Maléfique dès le début pour frapper plus fort.", "Attention en mode Dark : les Tours visent parfois Jafar au lieu de la lampe. Les coups simples sont plus sûrs. Dark Break atteint Iago quand il est bien placé.", "Mickey étourdit Iago."],
    gad: ["Brise ses cartes : une chance sur quatre.", "Les blocs montent au plus haut et ne bougent plus."] },
  rparasite: { h: "riku", n: "Parasitocage", w: "mo", r: "Carte Malus Parasitocage", cap: ["rParG", "rParD"],
    s: ["Joue la carte Jafar, si tu l'as, puis Maléfique.", "Passe vite en mode Dark : Dark Break est idéal, car il bouge peu.", "Mickey te soigne ; Élan inversé peut l'étourdir."],
    gad: ["Brise ses cartes : une chance sur trois environ.", "L'acide disparaît pendant 10 secondes."] },
  rarmure: { h: "riku", n: "Armure Gardienne", w: "vt", r: "Carte Malus Armure Gardienne", cap: ["rArmG", "rArmD"],
    s: ["Elle joue surtout des 7 : utilise la carte Ombre pour gagner 1 partout, puis passe en mode Dark.", "Les bras et les jambes d'abord.", "Les coups simples valent mieux que les Tours, qui la ratent souvent. Élan inversé fait exception."],
    gad: ["Brise ses cartes : une chance sur trois environ.", "Elle s'écroule. Joue-la juste après être passé en mode Dark."] },
  rcrochet: { h: "riku", n: "Capitaine Crochet", w: "pi", r: "Carte Malus Capitaine Crochet", cap: ["rCroG", "rCroD"],
    s: ["Commence avec la carte Jafar et enchaîne tes combos.", "Ensuite, brise avec tes 0 ou la carte Pirate pour passer en mode Dark.", "Brise les six barils avec un 0, ou laisse-les lui revenir dessus.", "Garde Mickey pour te soigner."] },
  rvexen: { h: "riku", n: "Vexen", w: "ma", hall: 3, r: "La suite de l'histoire", cap: ["rVexG", "rVexD"],
    s: ["Son bouclier arrête tes coups normaux : brise ses cartes, ou passe en mode Dark, qui traverse le bouclier.", "Dark Aura demande trois 9 et fait très mal.", "Garde tes 0 pour ses trois Tours : Gel, Dards de glace et Gemme de glace. Le dernier est le plus dangereux.", "Mickey te soigne et l'étourdit."] },
  rreplica1: { h: "riku", n: "Néo Riku, 1er combat", w: "ma", hall: 5, r: "Les cartes Monde des sous-sols 7 à 4", cap: ["rRepG", "rRepD"],
    s: ["Son seul Tour est Brise-casque : saute juste avant l'impact, ou brise-le avec un 0.", "Joue Jafar, puis Maléfique, et passe en mode Dark au plus vite.", "Dark Aura et Élan inversé font basculer le combat.", "Lance un Duel si tu peux."] },
  rursula: { h: "riku", n: "Ursula", w: "at", r: "Carte Malus Ursula", cap: ["rUrsG", "rUrsD"],
    s: ["Détruis les tentacules avec Élan inversé ou Dark Break.", "Frappe ensuite son visage avec la carte Jafar active.", "Elle joue souvent des 8 et des 9 : attends ses cartes plus faibles."],
    gad: ["Détruis une tentacule : une chance sur cinq à chaque fois.", "Les tentacules disparaissent et elle est assommée."] },
  rhades: { h: "riku", n: "Hadès", w: "co", r: "Carte Malus Hadès", cap: ["rHadG", "rHadD"],
    s: ["Brise ses attaques avec tes trois 0 pour passer en mode Dark.", "Joue ensuite Primate Costaud : tes six 1 deviennent des 9. Lance deux Dark Aura de suite.", "Recharge avec la Potion + et recommence.", "Quand il tourne en crachant du feu, cours dans le même sens. Brise sa grosse boule de feu."] },
  rmaitre: { h: "riku", n: "Maître des Tours", w: "me", r: "Carte Malus Maître des Tours", cap: ["rMaiG", "rMaiD"],
    s: ["Il joue des 6 et des 8, et tes cartes sont faibles : esquive, puis attaque avec la carte Jafar.", "Reste derrière la table du centre, et saute quand il frappe le sol.", "Riku saute assez haut pour toucher le torse. Le mode Dark est peu utile ici."],
    gad: ["Attends qu'il ait détruit la table, puis brise ses cartes : une chance sur trois environ.", "La table et une chaise réapparaissent."] },
  roogie: { h: "riku", n: "Oogie Boogie", w: "ha", r: "Carte Malus Oogie Boogie", cap: ["rOogG", "rOogD"],
    s: ["Brise trois lancers de dés pour baisser la grille, puis monte sur sa plate-forme.", "Dé 1 : trois scies, saute. Dé 4 : des dagues, roule. Dés 2, 3 ou 5 : trois Sans-cœur. Dé 6 : il se soigne.", "Le mode Dark termine vite le combat."],
    gad: ["Brise l'attaque des dés, puis détruis un dé au sol : une chance sur dix.", "La grille s'abaisse complètement."] },
  lexaeus: { h: "riku", n: "Lexaeus", w: "ma", hall: 9, r: "Carte Malus Lexaeus", cap: ["rLexG", "rLexD"],
    s: ["Tes coups normaux ne lui font presque rien : il faut le mode Dark et ses Tours.", "Brise deux attaques avec tes 0, recharge, et recommence jusqu'au mode Dark. Lance alors Dark Brasier X.", "Garde Dark Aura pour briser l'un de ses Tours. Élan inversé marche bien aussi.", "Séisme d'impact et Impact au sol : à briser toujours. Exploroche : reste entre les rochers.", "S'il joue sa carte Malus, ses coups étourdissent : détruis-la avec Parasitocage."] },
  rdarkside: { h: "riku", n: "Darkside", w: "il", r: "Carte Malus Darkside", cap: ["rDarG", "rDarD"],
    s: ["Frappe la main quand elle est plantée au sol.", "Brise ses boules de ténèbres et saute par-dessus l'onde de choc.", "Dark Brasier X se dirige tout seul vers lui."],
    gad: ["Élimine toutes les Ombres sorties de son poing : elle apparaît à coup sûr.", "Des marches mènent à sa tête pendant 17 secondes."] },
  zexion: { h: "riku", n: "Zexion", w: "il", r: "Carte Malus Zexion", cap: ["rZexG", "rZexD"],
    s: ["Tu commences en mode Dark : attaque fort tout de suite, avec Élan inversé et Dark Brasier X.", "Il vole tes cartes avec des boules de lumière. Brise Saisie cyclonique à tout prix. Une des cartes volées est piégée.", "Quand trois clones apparaissent, frappe les livres posés au sol : détruis les trois et il est étourdi, ses cartes tombent.", "Joue Jafar au début, puis Oogie Boogie quand tu perds des HP."] },
  rreplica2: { h: "riku", n: "Néo Riku, 2e combat", w: "cr", r: "La Clé conseillère", cap: ["rRe2G", "rRe2D"],
    s: ["Il a maintenant tous ses Tours. Brise Dark Aura et Dark Brasier X.", "S'il joue la carte Ombre, détruis-la avec Parasitocage.", "Joue Jafar, puis Maléfique, puis Oogie Boogie si ta vie baisse. La carte Zexion peut l'étourdir.", "Garde Mickey pour Miracle MM : soin et étourdissement en même temps."] },
  ansem: { h: "riku", n: "Ansem", w: "ma", pv: { 12: 2240 }, r: "La fin de l'histoire de Riku", cap: ["rFinG", "rFinD"],
    s: ["Le Gardien le protège si tu attaques sans arrêt : attends qu'Ansem frappe, brise sa carte, puis enchaîne.", "Dark Ruée, une charge en plusieurs coups : garde toujours un 0 pour la briser.", "Dark Ombre, le Gardien surgit sous toi : brise-la aussi.", "Entaille assommante, des anneaux d'éclairs : décale-toi sur le côté, de loin.", "En mode Dark, enchaîne les Dark Aura. Cartes utiles : Jafar, Maléfique, Oogie Boogie.", "Zexion et Lexaeus ne servent à rien ici."] }
};

/* ---------------------------------------------------------------------------
   5. CARTES ET OBJETS
   k  : type (voir KINDS)       w : monde, ou clé de palier pour ce qui ne dépend pas d'un monde
   src : comment on l'obtient
     paix  = coffre d'un Local apaisant (ou Zone protégée, Local trompeur)
     conf  = Pièce des récompenses, avec une Clé réconfort (à partir du palier 7)
     decor = au hasard en frappant le décor     hist = donnée par l'histoire
     malus = lâchée par le DERNIER ennemi       boss = donnée par un boss
     niv   = gain de niveau                     auto = vient avec une carte
   need : days = scènes de 358/2 Days vues ; riku = histoire de Riku finie ; marlu = Marluxia battu
   ------------------------------------------------------------------------- */
const KINDS = {
  atk: ["Keyblade", "Keyblades"], mag: ["Magie", "Magies"], inv: ["Invocation", "Invocations"], obj: ["Objet", "Objets"], ami: ["Allié", "Alliés"],
  tour: ["Tour", "Tours"], malus: ["Carte Malus", "Cartes Malus"], gad: ["Carte Gadget", "Cartes Gadget"], lieu: ["Carte Lieu", "Cartes Lieu"], cap: ["Capacité", "Capacités"]
};
/* Keyblades : [id, nom, monde, src, élément, coup, estoc, fin de combo, reprise, PC, précision, need] */
const BLADES = [
  ["k-chaine", "Chaîne royale", "vt", "base", "Physique", "D+", "D+", "D+", "B", "★", "Tu l'as dès le début."],
  ["k-lampe", "Lampe magique", "ag", "decor", "Physique", "C+", "D+", "B", "B", "A", "Frappe les tonneaux, les étals et les jarres d'Agrabah."],
  ["k-ame", "Âme de héros", "co", "decor", "Physique", "C+", "D+", "B", "A", "A", "Frappe les colonnes et monte sur les gros blocs du Colisée."],
  ["k-as", "As de cœur", "me", "decor", "Physique", "C+", "C+", "D", "B", "A", "Frappe les fleurs et les champignons jaunes."],
  ["k-etoile", "Bonne étoile", "mo", "decor", "Physique", "C", "C", "D+", "A", "A", "Frappe les boursouflures et les caisses de Monstro. Les sources diffèrent sur ses deux premières notes (C ou C+)."],
  ["k-tete", "Tête de citrouille", "ha", "decor", "Physique", "C+", "C+", "D+", "A", "A", "Frappe les citrouilles, les tombes et les lanternes."],
  ["k-tresor", "Trésor des mers", "at", "decor", "Physique", "C", "C", "B+", "★", "B", "Frappe les coquillages blancs au sol. Excellente en fin de combo."],
  ["k-harpe", "Harpe féérique", "pi", "decor", "Physique", "C+", "C+", "C", "★", "B", "Frappe les tonneaux et les caisses du bateau."],
  ["k-rose", "Rose éternelle", "fo", "decor", "Physique", "A", "D+", "C", "C", "B", "Frappe le décor de la Forteresse. Prends-en plusieurs : son premier coup est très fort."],
  ["k-clair", "Clairvoyante", "fr", "hist", "Foudre", "D+", "A", "D+", "A", "B", "Coffre du Terrain de jeu, près des souches de Tigrou. Vol plané nécessaire."],
  ["k-tendre", "Tendre promesse", "il", "hist", "Physique", "B", "★", "B+", "B", "C", "Donnée après Darkside."],
  ["k-souvenir", "Souvenir perdu", "ma", "hist", "Neutre", "A", "A", "D", "A", "C", "Donnée après le 2e combat contre Larxene, au palier 12.", "", 12],
  ["k-lion", "Lionheart", "vt", "conf", "Feu", "B", "B", "B", "A", "B", "Premier coffre."],
  ["k-choco", "Chocobo d'acier", "co", "conf", "Neutre", "C+", "C+", "B+", "B", "B", "Premier coffre."],
  ["k-glace", "Gemme de glace", "ma", "paix", "Glace", "B+", "B+", "B", "★", "C", "Local apaisant aux paliers 11 à 13, ou Salle Mogs du palier 13.", "marlu"],
  ["k-mono", "Monoptéryx", "cr", "paix", "Feu", "C", "C", "★", "A", "C", "Deuxième Local apaisant à la Cité du Crépuscule. KHDestiny la signale aussi aux paliers 12 et 13 et dans la Salle Mogs du palier 13.", "marlu"],
  ["k-ultima", "Ultima", "ma", "paix", "Physique", "★", "★", "A", "B", "D", "Deuxième Local apaisant du palier 13, une fois l'histoire de Riku finie et sauvegardée.", "riku"],
  ["k-eclat", "Éclat dissident", "vt", "paix", "Physique", "D+", "C+", "B+", "A", "B", "Apporte un Local apaisant d'un autre monde : la Ville de Traverse n'en donne pas.", "days"],
  ["k-eclipse", "Éclipse totale", "co", "conf", "Neutre", "D+", "B", "B+", "C", "B", "Second coffre.", "days"],
  ["k-ign", "Ignescence", "ha", "conf", "Feu", "★", "C+", "B+", "B", "C", "Second coffre.", "days"],
  ["k-hurle", "Hurlement de minuit", "pi", "conf", "Physique", "C+", "A", "D", "A", "B", "Second coffre.", "days"],
  ["k-deux", "Deux pour une", "il", "conf", "Physique", "B+", "B+", "B+", "B", "B", "Second coffre.", "days"],
  ["k-stella", "Stella", "ma", "conf", "Physique", "C", "D+", "B+", "★", "A", "Second coffre.", "days"]
];
/* Magie, Invocation, Objet, Allié, capacités : [id, type, nom, monde, src, effet, précision, palier fixe] */
const CARDS = [
  ["m-glacier", "mag", "Glacier", "vt", "hist", "Un cristal de glace droit devant.", "Tu l'as dès le début."],
  ["m-soin", "mag", "Soin", "vt", "hist", "Te rend des HP.", "Tu l'as dès le début."],
  ["m-brasier", "mag", "Brasier", "ma", "hist", "Une boule de feu.", "Donnée par Axel, palier 1.", 1],
  ["m-foudre", "mag", "Foudre", "ma", "hist", "Des éclairs autour de Sora.", "Donnée par Larxene, palier 6.", 6],
  ["m-rafale", "mag", "Rafale", "ma", "hist", "Un bouclier de vent qui protège et blesse.", "Donnée par Riku, palier 7.", 7],
  ["m-gravite", "mag", "Gravité", "ag", "paix", "Retire une part de la vie de l'ennemi.", "Coffre du Local apaisant. Prends-la vite : sept Tours l'utilisent."],
  ["m-stop", "mag", "Stop", "me", "paix", "Fige l'ennemi.", "Coffre du Local apaisant. Indispensable au Tour Instant fatal, l'un des meilleurs du jeu."],
  ["i-simba", "inv", "Simba", "vt", "hist", "Rugit et blesse les ennemis devant toi.", "Donnée par Léon."],
  ["i-genie", "inv", "Génie", "ag", "hist", "Lance un sort au hasard.", "Donnée à la fin d'Agrabah."],
  ["i-cloud", "inv", "Cloud", "co", "hist", "Deux coups d'épée très forts.", "Donnée à la fin du Colisée."],
  ["i-dumbo", "inv", "Dumbo", "mo", "hist", "Arrose les ennemis, dégâts de glace.", "Donnée après la Lutte Intestine."],
  ["i-clochette", "inv", "Clochette", "pi", "hist", "Te soigne pendant un moment. Appuie sur △ pour accélérer.", "Donnée à la fin du Pays Imaginaire."],
  ["i-bambi", "inv", "Bambi", "fr", "hist", "Sème des orbes de HP.", "Donnée par Winnie, à la Grande prairie."],
  ["i-mushu", "inv", "Mushu", "fo", "conf", "Crache du feu devant toi.", "Premier coffre. Prends-la dès que possible : elle permet Méga Atomnium, le meilleur Tour pour gagner des niveaux."],
  ["o-potion", "obj", "Potion", "vt", "hist", "Recharge tes cartes Attaque.", "Tu l'as dès le début."],
  ["o-ether", "obj", "Éther", "ag", "hist", "Recharge tes cartes Magie.", "Donnée après avoir sauvé Jasmine."],
  ["o-potionp", "obj", "Potion +", "co", "hist", "Recharge toutes tes cartes Attaque, même celles perdues dans un Tour.", "Donnée par Cloud."],
  ["o-megaether", "obj", "Mégaéther", "fr", "hist", "Recharge toute ta magie et remet le compteur à zéro.", "Saut de l'ange."],
  ["o-elixir", "obj", "Élixir", "fr", "hist", "Recharge toutes tes cartes Attaque et Magie.", "Chasse aux abeilles."],
  ["o-megapotion", "obj", "Mégapotion", "ma", "hist", "Recharge toutes tes cartes Attaque et remet le compteur à zéro.", "Donnée par Riku, palier 11.", 11],
  ["o-megalixir", "obj", "Mégalixir", "il", "conf", "Recharge tout et remet le compteur à zéro.", "Premier coffre. Nécessaire au Tour Sidéral."],
  ["f-aladdin", "ami", "Aladdin", "ag", "hist", "Coups de sabre qui passent la garde, et points Mog.", "Agrabah seulement."],
  ["f-jack", "ami", "Jack", "ha", "hist", "Sorts de feu, glace, foudre ou gravité.", "Ville d'Halloween seulement."],
  ["f-ariel", "ami", "Ariel", "at", "hist", "Nage à travers les ennemis.", "Atlantica seulement."],
  ["f-peter", "ami", "Peter Pan", "pi", "hist", "Coups de dague et points Mog.", "Pays Imaginaire seulement."],
  ["f-bete", "ami", "La Bête", "fo", "hist", "Renvoie les ennemis vers toi.", "Forteresse Oubliée seulement."],
  ["a-saut", "cap", "Super saut", "mo", "hist", "Tu sautes bien plus haut.", "Appris avec Geppetto."],
  ["a-vol", "cap", "Vol plané", "pi", "hist", "Tu planes en gardant le bouton de saut.", "Appris en arrivant."],
  ["a-super", "cap", "Super Vol plané", "ma", "conf", "Tu planes plus vite et plus loin.", "Premier coffre."]
];
/* Cartes Malus ordinaires : [id, nom, PC, effet, durée, mondes] */
const MALUS = [
  ["e-ombre", "Ombre", 25, "Ajoute 1 à chaque carte", "2 recharges", "vt ag co me mo ha pi fo cr il ma"],
  ["e-soldat", "Soldat", 15, "Un coup de plus dans les combos", "3 recharges", "vt me cr"],
  ["e-rond", "Rondouillard", 40, "Bloque les coups de face", "1 recharge", "co me mo"],
  ["e-nocturne", "Nocturne Rouge", 20, "Renforce le feu", "1 recharge", "vt me ma"],
  ["e-rhapsodie", "Rhapsodie Bleue", 20, "Renforce la glace", "1 recharge", "vt co ma"],
  ["e-opera", "Opéra Jaune", 20, "Renforce la foudre", "1 recharge", "ag mo pi ma"],
  ["e-requiem", "Requiem Vert", 20, "Renforce les soins", "1 recharge", "ag mo ma"],
  ["e-costaud", "Primate Costaud", 30, "Inverse les valeurs : 1 devient 9, 2 devient 8…", "1 recharge", "co"],
  ["e-chipie", "Primate Chipie", 10, "Attire à toi les cartes et les orbes", "5 recharges", "co"],
  ["e-volant", "Soldat Volant", 30, "Recharge en marchant", "3 recharges", "ag mo cr"],
  ["e-bandit", "Bandit", 30, "Change les coups normaux en coups forts", "1 recharge", "ag"],
  ["e-grosb", "Gros Bandit", 40, "Coups dans le dos plus forts", "2 recharges", "ag"],
  ["e-arachno", "Arachnobaril", 30, "Recharge instantanée", "3 recharges", "co pi cr"],
  ["e-spectre", "Spectre Fureteur", 35, "Tes attaques volent des HP", "1 recharge", "mo ha at"],
  ["e-neon", "Néon Marin", 20, "Valeurs des cartes au hasard", "1 recharge", "at"],
  ["e-torpilote", "Torpilote", 15, "Retire 1 à chaque carte", "1 recharge", "at"],
  ["e-aquatank", "Aquatank", 30, "Recharge toute seule quand le jeu est vide", "1 recharge", "at"],
  ["e-momie", "Chevalier Momie", 15, "Sauts plus hauts", "3 recharges", "ha"],
  ["e-gargouille", "Gargouille", 30, "Te rend invisible", "1 recharge", "ha"],
  ["e-pirate", "Pirate", 30, "Toutes tes cartes valent 0", "1 recharge", "pi"],
  ["e-piratev", "Pirate Volant", 30, "Tes objets ne peuvent pas être brisés", "3 recharges", "pi"],
  ["e-boule", "Boule Noire", 25, "La carte suivante lance un Duel (sans effet pour Sora)", "3 recharges", "at pi fo il ma"],
  ["e-defenseur", "Défenseur", 30, "Réduit les dégâts physiques reçus", "1 recharge", "fo ma"],
  ["e-vouivre", "Vouivre", 20, "Le compteur de recharge n'augmente plus", "1 recharge", "fo ma"],
  ["e-sorcier", "Sorcier", 30, "Magie plus forte, invocations annulées", "1 recharge", "fo ma"],
  ["e-crypto", "Crypto Ombre", 30, "La vie des ennemis baisse peu à peu", "1 recharge", "ma"],
  ["e-bolet", "Bolet Blanc", 40, "Les cartes Allié rendent des HP", "3 recharges", "co mo at pi fo il", "Il n'apparaît que dans une Salle blanche."],
  ["e-fungus", "Fungus Noir", 40, "Active une carte Malus au hasard", "1 recharge", "vt co mo ha at pi fo il", "Il n'apparaît que dans une Salle noire. La Forteresse Oubliée en donne le plus (16 %)."],
  ["e-fleur", "Fleur Bloquante", 35, "Tes Soin ne peuvent pas être brisés", "1 recharge", "me ha il"],
  ["e-rotor", "Rotor Mou", 30, "Retire 2 au compteur de recharge", "1 recharge", "mo fo il"],
  ["e-crescendo", "Crescendo", 30, "Invocations plus fortes, magie annulée", "1 recharge", "me pi il"]
];
/* Cartes Malus de boss et spéciales : [id, nom, PC, effet, durée, boss ou src, monde, précision, need] */
const MALUSB = [
  ["b-armure", "Armure Gardienne", 30, "Allonge un peu la portée des attaques", "30 coups", "armure"],
  ["b-jafar", "Génie Jafar", 65, "Tes cartes Attaque ne peuvent pas être brisées", "20 coups", "jafar"],
  ["b-hades", "Hadès", 40, "Attaques plus fortes quand ta vie est basse", "30 attaques", "hades"],
  ["b-soldats", "Carte Soldat", 55, "Coups plus rapides", "30 coups", "soldats"],
  ["b-maitre", "Maître des Tours", 25, "Affaiblit la carte ennemie qui a brisé la tienne", "10 fois", "maitre"],
  ["b-parasite", "Parasitocage", 60, "Détruit la carte Malus de l'adversaire", "1 fois", "parasite"],
  ["b-oogie", "Oogie Boogie", 40, "Rend des HP peu à peu", "10 fois", "oogie"],
  ["b-ursula", "Ursula", 50, "Divise par deux les dégâts de magie", "5 coups reçus", "ursula"],
  ["b-crochet", "Capitaine Crochet", 35, "Te laisse 1 HP après un coup mortel", "3 fois", "crochet"],
  ["b-malefique", "Maléfique", 70, "Attaques plus fortes, recharge plus lente", "30 coups", "dragon"],
  ["b-vexen", "Vexen", 60, "Te ranime une fois", "1 fois", "vexen2"],
  ["b-darkside", "Darkside", 99, "Copie la carte Malus de l'adversaire", "1 fois", "darkside"],
  ["b-riku", "Néo Riku", 80, "Les cartes jouées dans un Tour se rechargent", "5 Tours", "riku12"],
  ["b-larxene", "Larxene", 65, "Tu bouges plus vite", "15 cartes", "larxene2"],
  ["b-axel", "Axel", 75, "Tu peux jouer une carte même en étant frappé", "10 coups reçus", "axel2"],
  ["b-marluxia", "Marluxia", 99, "Tes Tours se lancent deux fois", "3 Tours", "marluxia"],
  ["b-saix", "Saïx", 80, "Attaques de plus en plus fortes à chaque coup", "20 coups", "conf", "vt", "Second coffre.", "days"],
  ["b-luxord", "Luxord", 99, "Toutes les cartes ennemies peuvent être brisées", "15 fois", "conf", "ag", "Second coffre.", "days"],
  ["b-xaldin", "Xaldin", 65, "Rafale reste active autour de toi", "3 coups reçus", "conf", "mo", "Second coffre.", "days"],
  ["b-xemnas", "Xemnas", 65, "Pare le deuxième coup d'un combo", "3 recharges", "conf", "me", "Second coffre.", "days"],
  ["b-demyx", "Demyx", 80, "Glace et eau plus fortes", "2 recharges", "conf", "at", "Second coffre.", "days"],
  ["b-xigbar", "Xigbar", 80, "Attaques à distance plus fortes", "2 recharges", "conf", "fo", "Second coffre.", "days"],
  ["b-roxas", "Roxas", 99, "Dégâts des attaques doublés", "20 coups", "conf", "cr", "Second coffre.", "days"],
  ["b-ansem", "Ansem", 40, "L'ennemi ne voit plus tes cartes", "10 fois", "paix", "cr", "Un nouveau Local apaisant, une fois l'histoire de Riku finie et sauvegardée.", "riku"],
  ["b-zexion", "Zexion", 65, "Plus de chances de désorienter", "50 attaques", "paix", "il", "Un nouveau Local apaisant (ou Zone protégée), une fois l'histoire de Riku finie et sauvegardée.", "riku"],
  ["b-lexaeus", "Lexaeus", 99, "Coup très fort en fin de combo", "50 attaques", "paix", "ma", "Troisième Local apaisant du palier 13, après Tempête rageuse et Ultima.", "riku"],
  ["b-or", "Carte Or", 99, "Recharge les cartes Extra", "5 recharges", "paix", "ma", "Un Local apaisant dans n'importe quel monde, quand tu as toutes les autres cartes.", "tout"],
  ["b-platine", "Carte Platine", 99, "Aucun dégât", "20 coups", "paix", "ma", "Un autre Local apaisant, après la Carte Or.", "tout"]
];
/* Cartes Lieu : [id, nom, couleur, effet, où la trouver] */
const MAPS = [
  ["l-paisible", "Lieu paisible", "R", "Peu de Sans-cœur.", ""], ["l-grouillant", "Lieu grouillant", "R", "Beaucoup de Sans-cœur. Cartes Malus deux fois et demie plus fréquentes.", ""],
  ["l-mollasson", "Lieu mollasson", "R", "Ennemis avec des cartes faibles.", ""], ["l-vaillant", "Lieu vaillant", "R", "Ennemis avec des cartes fortes. Cartes Malus deux fois et demie plus fréquentes.", "Surtout Atlantica, Forteresse Oubliée et Île du Destin (12 %)."],
  ["l-assoupi", "Lieu assoupi", "R", "Les Sans-cœur dorment.", ""], ["l-brutal", "Lieu brutal", "R", "Sans-cœur agressifs. Cartes Malus deux fois et demie plus fréquentes.", "Surtout Pays Imaginaire et Île du Destin (12 %)."],
  ["l-extra", "Salle Extra", "R", "La victoire change souvent une carte en carte Extra.", "Surtout au Pays Imaginaire (16 %)."], ["l-blanche", "Salle blanche", "R", "Seulement des Bolets Blancs.", "Surtout à Atlantica (15 %)."],
  ["l-noire", "Salle noire", "R", "Seulement des Fungus Noirs.", "Surtout à la Forteresse Oubliée (16 %)."], ["l-abyssal", "Lieu abyssal", "R", "Une salle sombre pleine de Sans-cœur.", ""],
  ["l-tirage", "Salle tirage", "R", "Un tirage bonus de cartes Lieu après la victoire.", "Agrabah, Cité du Crépuscule et palier 13 (10 %)."],
  ["l-combatif", "Hall combatif", "V", "Cartes Attaque plus fortes.", ""], ["l-esoterique", "Hall ésotérique", "V", "Cartes Magie plus fortes.", ""], ["l-materiel", "Hall matériel", "V", "Cartes Objet plus fortes.", ""],
  ["l-amitie", "Terre d'amitié", "V", "Une carte Allié apparaît au début du combat.", ""], ["l-pesanteur", "Zone de pesanteur", "V", "Les Sans-cœur bougent lentement.", ""],
  ["l-agressif", "Coin agressif", "V", "Frapper en premier fait plus de dégâts.", ""], ["l-assommant", "Coin assommant", "V", "Frapper en premier étourdit tous les ennemis.", ""],
  ["l-apaisant", "Local apaisant", "B", "Un coffre, sans combat.", "Surtout Monstro (17 %), Agrabah (15 %), Ville d'Halloween (13 %)."], ["l-protegee", "Zone protégée", "B", "Le même coffre, gardé par des Sans-cœur.", "À partir du palier 7."],
  ["l-trompeur", "Local trompeur", "B", "Plusieurs coffres, un seul est vrai. Les faux lancent un combat.", "À partir du palier 7."], ["l-securisant", "Espace sécurisant", "B", "Un point de sauvegarde.", ""],
  ["l-perplexe", "Domaine perplexe", "B", "Tout peut arriver.", ""], ["l-mogs", "Salle Mogs", "B", "La boutique : achète des paquets, vends tes cartes en trop.", "Agrabah et palier 13 (10 %)."],
  ["l-joker", "Joker aléatoire", "J", "Remplace n'importe quelle carte Lieu, sauf une carte Clé.", "Partout, très rare : 4 % en Débutant, 1,3 % en Normal, 0,7 % en Expert. Elle ne tombe que tant qu'il te manque des cartes Lieu."]
];
const BOOST = "Lieu grouillant, Lieu vaillant ou Lieu brutal";

/* ---------------------------------------------------------------------------
   6. TOURS — [id, nom, cartes, précision, effet, src, détail]
   Cartes séparées par « + ». src : niv (niveau N) | paix/conf + monde | hist | auto (carte à posséder)
   ------------------------------------------------------------------------- */
const TOURS = [
  ["t-rappro", "Rapprocheur", "Attaque+Attaque+Attaque", "Trois fois la même Keyblade, total 10 à 15", "Fonce sur un ennemi éloigné.", "niv", 2],
  ["t-dome", "Dôme d'impact", "Attaque+Attaque+Attaque", "Trois fois la même Keyblade, total 20 à 23", "Étourdit tout autour de toi.", "niv", 7],
  ["t-disko", "Diskobolos", "Attaque+Attaque+Attaque", "N'importe lesquelles, total 24 à 26", "Lance la Keyblade plusieurs fois et étourdit.", "niv", 12],
  ["t-grace", "Coup de grâce", "Attaque+Attaque+Attaque", "Trois Keyblades différentes, total 10 à 15", "Trois coups sautés.", "niv", 17],
  ["t-zante", "Zantetsuken", "Attaque+Attaque+Attaque", "N'importe lesquelles, total 0 ou 27", "Détruit la carte ennemie pour tout le combat.", "niv", 22],
  ["t-aquilon", "Aquilon", "Attaque+Attaque+Attaque", "Trois Keyblades différentes, total 20 à 23", "Jusqu'à sept charges : appuie sur △ à chaque passage. Le meilleur Tour contre les boss humains.", "niv", 27],
  ["t-instant", "Instant fatal", "Stop+Attaque+Attaque", "", "Fige le temps et frappe en série. Excellent.", "niv", 32],
  ["t-tornade", "Tornade", "Rafale+Gravité+Invocation", "N'importe quelle invocation", "Un tourbillon qui blesse et étourdit tout le monde.", "niv", 37],
  ["t-arcanes", "Arcanes", "Attaque+Attaque+Attaque", "N'importe lesquelles, total 1 à 6", "Jusqu'à treize coups.", "niv", 42],
  ["t-sideral", "Sidéral", "Mégaéther+Mégalixir+Objet", "N'importe quel objet en troisième", "Énormes dégâts autour de la cible.", "niv", 47],
  ["t-ragna", "Ragnarok", "Attaque+Attaque+Attaque", "N'importe lesquelles, total 7 à 9", "Un saut, puis une volée de rayons.", "niv", 52],
  ["t-mega", "Méga Atomnium", "Mushu+Brasier+Brasier", "Il te faut la carte Mushu", "Une explosion sur toute la salle. Le meilleur pour gagner des niveaux.", "niv", 57],
  ["t-trinite", "Trinité", "Attaque+Donald+Dingo", "La Keyblade en premier", "Attaque à trois sur tous les ennemis visibles.", "hist", "ma"],
  ["t-estglace", "Estoc Glacier", "Glacier+Attaque+Attaque", "", "Keyblade lancée, glace.", "paix", "co"],
  ["t-estfeu", "Estoc Feu", "Brasier+Attaque+Attaque", "", "Keyblade lancée, feu.", "paix", "mo"],
  ["t-miracle", "Miracle mitigé", "Invocation+Magie+Jack", "Ou bien Bambi, Glacier et un objet", "Recharge tes cartes, mais soigne aussi les ennemis.", "paix", "ha"],
  ["t-glacib", "Glacier + ciblé", "Rafale+Glacier+Magie", "N'importe quelle magie en troisième", "De la glace qui suit l'ennemi.", "paix", "at"],
  ["t-stopi", "Stop Impact", "Simba+Attaque+Attaque", "", "Un rugissement qui projette et fige.", "paix", "at"],
  ["t-traitre", "Coup en traître", "Magie+Magie+Peter Pan", "Ou bien Stop, Rafale et un objet", "Te place dans le dos de l'ennemi et l'étourdit.", "paix", "pi"],
  ["t-boomer", "Estoc Boomerang", "Cloud+Attaque+Attaque", "", "La Keyblade rebondit d'ennemi en ennemi.", "paix", "fo"],
  ["t-monozap", "Monozap", "Stop+Gravité+Rafale", "", "Élimine parfois l'ennemi le plus proche.", "paix", "cr"],
  ["t-jugement", "Jugement", "Rafale+Attaque+Attaque", "", "La Keyblade tourne et frappe plusieurs fois.", "paix", "il"],
  ["t-rageuse", "Tempête rageuse", "Rafale+Brasier+Brasier", "", "Trois tornades de feu autour de toi.", "paix", "ma"],
  ["t-zappeur", "Zappeur", "Stop+Rafale+Rafale", "", "Élimine parfois tous les ennemis visibles.", "conf", "ag"],
  ["t-splash", "Glace splash", "Glacier+Brasier+Rafale", "", "Une vague glacée. Très fort contre Axel.", "conf", "mo"],
  ["t-synchro", "Synchro", "Soin+Gravité+Rafale", "", "Donne à tous les ennemis la vie de la cible.", "conf", "me"],
  ["t-ficelage", "Ficelage", "Gravité+Stop+Magie", "N'importe quelle magie en troisième", "Immobilise les ennemis.", "conf", "ha"],
  ["t-seisme", "Séisme", "Gravité+Simba+Magie", "N'importe quelle magie en troisième", "Un tremblement de terre.", "conf", "at"],
  ["t-estfoudre", "Estoc Foudre", "Foudre+Attaque+Attaque", "", "Keyblade lancée, foudre.", "conf", "pi"],
  ["t-relance", "Relance sidérale", "Donald+Brasier", "", "Renvoie à la Keyblade les boules de feu de Donald.", "conf", "cr"],
  ["t-terreur", "Terreur", "Invocation+Invocation+Jack", "Ou bien Simba, Mushu et un objet", "Fait fuir les ennemis.", "hist", "ha"],
  ["t-folie", "Folie", "Génie+Clochette+Invocation", "N'importe quelle invocation en troisième", "Désoriente les ennemis.", "hist", "fr"],
  ["t-crossp", "Cross-slash +", "Cloud+Stop+Attaque", "", "Cloud apparaît dans le dos de l'ennemi.", "hist", "fr"],
  ["t-eclat", "Éclatement Brasier X", "Brasier+Brasier+Gravité", "", "Une grosse boule de feu, puis une pluie de flammes.", "hist", "fr"],
  ["t-balade", "Balade confuse", "Bambi+Attaque+Attaque", "", "Bambi court partout et désoriente.", "hist", "fr"],
  ["t-spirale", "Spirale aimantée", "Gravité+Gravité+Attaque", "", "Attire les ennemis et les frappe.", "hist", "ma", 8],
  ["t-gel", "Gel", "Glacier+Glacier+Stop", "", "Gèle autour de toi : les ennemis gelés prennent plus de dégâts.", "hist", "ma", 10]
];
/* Tours qui viennent tout seuls avec une carte : [carte à posséder, nom ×2, nom ×3, carte, effet, id définitif (suivi de -2 ou -3)] */
const DUOS = [
  ["m-glacier", "Glacier +", "Glacier X", "Glacier", "Glace, de plus en plus forte.", "d0"], ["m-soin", "Soin +", "Soin X", "Soin", "Gros soin.", "d1"],
  ["m-brasier", "Brasier +", "Brasier X", "Brasier", "Feu, de plus en plus fort.", "d2"], ["m-foudre", "Foudre +", "Foudre X", "Foudre", "Foudre, de plus en plus forte.", "d3"],
  ["m-gravite", "Gravité +", "Gravité X", "Gravité", "Retire une grosse part de la vie.", "d4"], ["m-stop", "Stop +", "Stop X", "Stop", "Fige plus longtemps. Avec Aladdin, idéal pour les points Mog.", "d5"], ["m-rafale", "Rafale +", "Rafale X", "Rafale", "Repousse et blesse autour de toi.", "d6"],
  ["i-simba", "Rugissement Niv.2", "Rugissement Niv.3", "Simba", "Rugissement plus fort.", "d7"], ["i-genie", "Pitreries Niv.2", "Pitreries Niv.3", "Génie", "Deux ou trois sorts.", "d8"], ["i-cloud", "Cross-slash", "Omnislash", "Cloud", "Enchaînement d'épée.", "d9"],
  ["i-dumbo", "Asperger Niv.2", "Asperger Niv.3", "Dumbo", "Arrose plus longtemps.", "d10"], ["i-clochette", "Scintillement Niv.2", "Scintillement Niv.3", "Clochette", "Soin plus fort.", "d11"], ["i-bambi", "Paradis Niv.2", "Paradis Niv.3", "Bambi", "Plus d'orbes de HP.", "d12"], ["i-mushu", "Air Atomnium Niv.2", "Air Atomnium Niv.3", "Mushu", "Plus de flammes.", "d13"],
  ["f-aladdin", "Tempête de sabre Niv.2", "Tempête de sabre Niv.3", "Aladdin", "Beaucoup de points Mog.", "d14"], ["f-jack", "Surprise ! Niv.2", "Surprise ! Niv.3", "Jack", "Deux ou trois sorts.", "d15"], ["f-ariel", "Tourbillon Niv.2", "Tourbillon Niv.3", "Ariel", "Plusieurs charges.", "d16"],
  ["f-peter", "Dague furieuse Niv.2", "Dague furieuse Niv.3", "Peter Pan", "Rafale de coups et points Mog.", "d17"], ["f-bete", "Projection vive Niv.2", "Projection vive Niv.3", "La Bête", "Renvoie l'ennemi deux ou trois fois.", "d18"],
  ["", "Duo magic Niv.2", "Duo magic Niv.3", "Donald", "Deux sorts, dont des sorts X au niveau 3.", "d19"], ["", "Dingo-tornade Niv.2", "Dingo-tornade Niv.3", "Dingo", "Tournoie plus longtemps.", "d20"], ["", "Fouille faste Niv.2", "Fouille faste Niv.3", "Pluto", "Déterre des cartes et des HP.", "d21"]
];
/* [nom, combinaison, effet, id définitif] */
const DUOX = [["Dingo-frappe", "Dingo+Attaque", "Une attaque à deux qui projette.", "dx0"], ["Coup de bélier", "Dingo+Donald+Attaque", "Porte Dingo et charge.", "dx1"]];
/* Tours de Riku : tous acquis après la leçon d'Ansem, au Hall du sous-sol 12. [nom, combinaison, condition, effet, id définitif] */
const RTOURS = [
  ["Dark Break", "Attaque+Attaque+Attaque", "Total 5 à 15, mode Dark", "Jusqu'à six coups plongeants : appuie sur △ quand « Press! » s'affiche.", "rt0"],
  ["Dark Brasier X", "Attaque+Attaque+Attaque", "Total 16 à 25, mode Dark", "Une explosion qui suit la cible. Ton Tour de base.", "rt1"],
  ["Dark Aura", "Attaque+Attaque+Attaque", "Trois 9, mode Dark", "Le plus fort de tous.", "rt2"],
  ["Miracle MM Niv.2", "Mickey+Mickey", "", "Soigne, étourdit tout le monde et recharge tes cartes.", "rt3"],
  ["Miracle MM Niv.3", "Mickey+Mickey+Mickey", "", "La même chose, avec un très gros soin.", "rt4"],
  ["Élan sidéral", "Mickey+Attaque+Attaque", "Mode normal", "Des tirs dos à dos avec Mickey : idéal contre les groupes.", "rt5"],
  ["Élan inversé", "Mickey+Attaque+Attaque", "Mode Dark", "Le même Tour, plus fort, et il désoriente.", "rt6"],
  ["Impulsion, Dark Impulsion", "Duel", "Duel de 3 cartes gagné", "Projette puis écrase les ennemis.", "rt7"],
  ["Maelström, Dark Maelström", "Duel", "Duel de 5 cartes gagné", "Concentre les coups sur un ennemi.", "rt8"],
  ["Barrage, Dark Barrage", "Duel", "Duel de 7 cartes gagné", "Lance l'Âme-nivore. Très gros dégâts.", "rt9"]
];
/* Cartes Malus de Riku : dans le jeu imposé de chaque monde, ou gagnées sur un boss */
const RMALUS = [
  ["rm-defenseur", "Défenseur", "fo", "Réduit les dégâts physiques reçus."], ["rm-bandit", "Gros Bandit", "ag", "Coups dans le dos plus forts."], ["rm-spectre", "Spectre Fureteur", "mo", "Tes attaques volent des HP."],
  ["rm-ombre", "Ombre", "vt", "Ajoute 1 à chaque carte."], ["rm-pirate", "Pirate", "pi", "Toutes tes cartes valent 0 : utile pour passer en mode Dark."], ["rm-rond", "Rondouillard", "me", "Bloque les coups de face."],
  ["rm-neon", "Néon Marin", "at", "Valeurs au hasard."], ["rm-boule", "Boule Noire", "at", "La carte suivante lance un Duel."], ["rm-primate", "Primate Costaud", "co", "Inverse les valeurs : 1 devient 9."], ["rm-momie", "Chevalier Momie", "ha", "Sauts plus hauts."],
  ["rb-dragon", "Maléfique", "", "Attaques plus fortes.", "rdragon"], ["rb-jafar", "Génie Jafar", "", "Tes attaques ne peuvent pas être brisées. Ta meilleure carte.", "rjafar"], ["rb-parasite", "Parasitocage", "", "Détruit la carte Malus de l'adversaire.", "rparasite"],
  ["rb-armure", "Armure Gardienne", "", "Un peu plus de portée.", "rarmure"], ["rb-crochet", "Capitaine Crochet", "", "Te laisse 1 HP après un coup mortel.", "rcrochet"], ["rb-ursula", "Ursula", "", "Dégâts de magie divisés par deux.", "rursula"],
  ["rb-hades", "Hadès", "", "Attaques plus fortes à faible vie.", "rhades"], ["rb-maitre", "Maître des Tours", "", "Affaiblit la carte qui a brisé la tienne.", "rmaitre"], ["rb-oogie", "Oogie Boogie", "", "Te soigne peu à peu.", "roogie"],
  ["rb-lexaeus", "Lexaeus", "", "Dernier coup de combo très fort.", "lexaeus"], ["rb-darkside", "Darkside", "", "Copie la carte Malus de l'adversaire.", "rdarkside"], ["rb-zexion", "Zexion", "", "Peut désorienter l'ennemi.", "zexion"]
];
/* Mini-jeux : score de l'histoire, score du trophée, méthode */
const GAMES = [
  ["g-legumes", "Panique potagère", "30", "150", "Trieur de légumes", ["Choux à gauche avec □, citrouilles à droite avec ○. Place Sora devant chaque légume.", "Appuie sur △ quand la vignette de Winnie apparaît, sinon le légume le renverse.", "Les carottes ne comptent pas comme des erreurs : esquive-les ou frappe-les des deux côtés.", "L'énorme citrouille se repousse en martelant △.", "Six erreurs et c'est fini. La vitesse augmente : ne regarde que le prochain légume."], ["legG", "legD"]],
  ["g-ballons", "Ballons flottants", "arriver en haut", "500", "Barreur", ["○ fait monter Sora. Monte par petits coups.", "500 est le score maximum utile : il faut ramasser toutes les pièces.", "Trois ballons au plus. Une abeille ou une branche en éclate un."], ["balG", "balD"]],
  ["g-tigrou", "Défi bondissant de Tigrou", "25", "120", "Sauteur", ["Chaque souche a sa touche. Tigrou ajoute des bonds à chaque tour.", "Il n'y a pas de chrono : mets le jeu en pause et note la suite sur papier.", "Prévois un moment calme : une erreur et tout est à refaire."], ["tigG", "tigD"]],
  ["g-ange", "Saut de l'ange", "arriver en bas", "2 000", "Voltigeur", ["Ramasse les pièces pendant la chute, avec Winnie accroché à toi. Sans lui, tu ne marques rien.", "□ avec une direction fait une vrille pour éviter les obstacles.", "Winnie t'a lâché ? Approche-toi et appuie vite sur △."], ["angeG", "angeD"]],
  ["g-abeilles", "Chasse aux abeilles", "50 essaims", "70 essaims en 1 min 40", "Chasseur d'abeilles", ["Le score de 70 demande une deuxième partie : la première ne compte que 50 essaims.", "La méthode : stocke Keyblade, Vent et Miel, dans cet ordre. Ce Tour élimine dix essaims.", "Recharge aussitôt et recommence jusqu'à la fin.", "Garde un œil sur la jauge de Winnie : une carte Miel la remplit."], ["abeG", "abeD"]]
];

/* ---------------------------------------------------------------------------
   7. TROPHÉES — [id, nom, condition, conseil, calcul automatique, à ne pas rater]
   ------------------------------------------------------------------------- */
const TROPHIES = [
  ["y01", "Pro du lancer", "Toucher un ennemi avec un objet lancé.", "Dès la première salle : lance une caisse.", "vt2"],
  ["y02", "Carte de souvenance", "Finir le palier 1.", "", "h1"], ["y03", "Souvenirs entremêlés", "Finir le palier 5.", "", "h5"], ["y04", "La vérité", "Finir le palier 13.", "", "ma5"], ["y05", "Dormir pour se souvenir", "Finir l'histoire de Sora.", "", "ma6"],
  ["y06", "Affronter les Ténèbres", "Finir le sous-sol 12.", "", "rh1"], ["y07", "Les Ténèbres en soi", "Finir le sous-sol 8.", "", "rh5"], ["y08", "Triompher des Ténèbres", "Finir le sous-sol 1.", "", "rma2"], ["y09", "La voie de l'aube", "Finir l'histoire de Riku.", "", "rma3"],
  ["y10", "Bravoure indéfectible", "Finir le jeu sans jamais fuir un combat.", "Ne sors d'aucun combat par le bord de l'arène, même facile.", "", 1],
  ["y11", "Invaincu", "Finir le jeu sans jamais utiliser Continuer.", "En cas de défaite, ne choisis pas Continuer : recharge ta sauvegarde. Sauvegarde donc avant chaque boss.", "", 1],
  ["y12", "Maître ès cartes, Sora", "Toutes les cartes du Carnet de Jiminy.", "Demande les scènes de 358/2 Days, l'histoire de Riku, et la carte Gadget de chaque boss qui en a une. Ces combats ne se refont pas.", "@carnet", 1],
  ["y13", "Joueur expert, Sora", "Finir avec Sora en Expert.", "Sur la compilation 1.5 + 2.5, Expert donne aussi Normal et Débutant. Sur PS3 (1.5 seul), il faut une partie par difficulté."],
  ["y14", "Joueur doué, Sora", "Finir avec Sora en Normal.", ""], ["y15", "Joueur novice, Sora", "Finir avec Sora en Débutant.", ""],
  ["y16", "Joueur expert, Riku", "Finir avec Riku en Expert.", "Même règle que pour Sora."], ["y17", "Joueur doué, Riku", "Finir avec Riku en Normal.", ""], ["y18", "Joueur novice, Riku", "Finir avec Riku en Débutant.", ""],
  ["y19", "Trieur de légumes", "150 à Panique potagère.", "", "g-legumes"], ["y20", "Barreur", "500 à Ballons flottants.", "", "g-ballons"], ["y21", "Sauteur", "120 au Défi bondissant de Tigrou.", "", "g-tigrou"], ["y22", "Voltigeur", "2 000 au Saut de l'ange.", "", "g-ange"], ["y23", "Chasseur d'abeilles", "70 essaims en 1 min 40.", "", "g-abeilles"],
  ["y24", "Maître ès tours", "Tous les Tours de Sora.", "Dernier Tour de niveau : 57.", "@tours"],
  ["y25", "Archiviste, Sora", "Tout le Carnet de Jiminy.", "Vient avec les quatre sections du Carnet."], ["y26", "Conteur, Sora", "La section Histoire du Carnet.", "Finis tous les mondes, Forêt des Rêves Bleus comprise."], ["y27", "Érudit, Sora", "La section Personnages du Carnet.", "Bats au moins une fois chaque Sans-cœur, Bolet Blanc et Fungus Noir compris."], ["y28", "Pro des mini-jeux, Sora", "La section Mini-jeux du Carnet.", "Joue aux cinq mini-jeux et vise les scores des trophées."],
  ["y29", "Archiviste, Riku", "Tout le Rapport D.", "Vient avec les trois sections du Rapport."], ["y30", "Conteur, Riku", "La section Histoire du Rapport D.", "Finis tous les mondes de Riku."], ["y31", "Érudit, Riku", "La section Personnages du Rapport D.", "Bats chaque type de Sans-cœur avant de finir. Fais au moins une Salle noire à la Forteresse Oubliée pour le Fungus Noir."], ["y32", "Maître ès cartes, Riku", "Toutes les cartes du Rapport D.", "Ses cartes Malus viennent avec les mondes et les boss : aucune n'est manquable. Complète avec les cartes Lieu.", "@rcartes"],
  ["y33", "Niveau max, Sora", "Niveau 99 avec Sora.", "Méga Atomnium (Mushu, Brasier, Brasier) dans des Lieux grouillants, à l'Île du Destin ou au palier 13."], ["y34", "Niveau max, Riku", "Niveau 99 avec Riku.", "Au sous-sol 1, en mode Dark, avec la carte Lexaeus."], ["y35", "Tête brûlée", "Tous les bonus d'attaque de Riku.", "Les AP ne sont proposés qu'une fois tous les cinq niveaux : prends-les à chaque fois."],
  ["y36", "Maître ès duels", "Gagner 100 Duels.", "Avec Riku. La carte Boule Noire en lance un à chaque carte."], ["y37", "Briseur de cartes", "Briser 1 500 cartes ennemies.", "Vient en jouant."], ["y38", "Agresseur", "Frapper 150 ennemis pour lancer le combat.", "Frappe toujours l'ennemi avant qu'il te touche."],
  ["y39", "Sur le fil du rasoir", "Remonter ta vie à fond alors qu'elle est sous 5 %.", "Au début du jeu, contre des Ombres, avec un Soin X."], ["y40", "Trieur de cartes novice", "Modifier un jeu de cartes.", ""], ["y41", "Trieur de cartes expert", "Modifier un jeu de cartes 500 fois.", "Chaque passage dans le menu compte : change une seule carte, sors, recommence."],
  ["y42", "Amateur de cartes Extra", "Changer 20 cartes en cartes Extra.", "Les Salles Extra sont fréquentes au Pays Imaginaire (16 %)."], ["y43", "Collectionneur de cartes", "Avoir plus de 300 cartes de combat.", "Achète des paquets et ne vends rien avant ce trophée."], ["y44", "Créateur de pièces", "Créer 300 salles.", "Vient presque tout seul en cherchant les cartes."],
  ["y45", "Chasseur de trésors", "Ouvrir 10 coffres dans les Pièces des récompenses.", "Il y en a 12 avec les premiers coffres seuls.", "@coffres"], ["y46", "Nabab", "Avoir plus de 10 000 points Mog en même temps.", "Avant de les dépenser. Agrabah, avec la carte Aladdin, est le meilleur endroit."], ["y47", "Carte fidélité", "Dépenser 20 000 points Mog chez les Mogs.", "Après le trophée Nabab. Les paquets les plus chers sont au palier 13."],
  ["y48", "As de Chain of Memories", "Tous les autres trophées.", "Platine."]
];

/* ---------------------------------------------------------------------------
   8. CONSEILS — [titre, texte, captures]
   ------------------------------------------------------------------------- */
const TIPS = {
  sora: [
    ["Trouver la bonne porte", ["Appuie sur Select : la carte du monde s'ouvre. La salle qui <b>scintille</b> est ta destination.", "Déplace le curseur dessus et appuie sur ✕ : le jeu affiche les cartes demandées. Le guide te les donne aussi, pour préparer ton stock à l'avance.", "Le plan des salles dépend du palier, jamais du monde. Il change d'un palier à l'autre."], ["carte", "porteCr"]],
    ["Bien dépenser ses cartes Lieu", ["Une carte Lieu s'use en ouvrant une porte. Tu peux en garder 99.", "Une porte qui demande « 5 ou plus » s'ouvre aussi avec un <b>0</b>.", "Une salle créée avec une petite carte demande de petites cartes pour en sortir. Commence bas : tes grosses cartes serviront aux portes à couronne.", "Quand tu quittes un palier, ses salles sont effacées. Si tu y retournes, il faut les recréer."], ["coffre"]],
    ["Gagner un combat de cartes", ["Une carte plus forte brise celle de l'autre. À valeur égale, les deux s'annulent.", "Un <b>0</b> brise tout, mais tout le brise. Garde-le pour les Tours des boss.", "Stocker trois cartes additionne leurs valeurs et lance un Tour. La première carte du Tour est perdue jusqu'à la fin du combat."], ["brise"]],
    ["Que choisir en montant de niveau ?", ["Prends toujours le <b>Tour</b> quand il est proposé : niveaux 2, 7, 12, 17, 22, 27, 32, 37, 42, 47, 52 et 57.", "Mon avis pour le reste : surtout des <b>PC</b>, pour porter plus de cartes fortes, et des HP une fois sur trois."], []],
    ["Un jeu simple qui marche partout", ["Dès le niveau 27, le Tour <b>Aquilon</b> porte presque tout le jeu. Il faut trois Keyblades différentes, pour un total de 20 à 23. Exemple : 8, 7 et 6.", "Range tes cartes par trois dans cet ordre, et tu lances Aquilon sans réfléchir.", "Ajoute à la fin des Soin par trois, une Potion, et deux ou trois 0 faciles à retrouver.", "Au niveau 32, <b>Instant fatal</b> (Stop, puis deux Keyblades) devient aussi bon. Il te faut la magie Stop."], []],
    ["Trouver un Local apaisant", ["Il en tombe à partir du palier 2 : Monstro (17 %), Agrabah (15 %), Ville d'Halloween (13 %).", "Garde-les : une carte trouvée dans un monde sert dans un autre.", "À partir du palier 7, Zone protégée et Local trompeur ouvrent le même coffre.", "Une Salle tirage aide à en trouver plusieurs d'un coup."], ["coffre", "garde"]],
    ["Trouver une Clé réconfort", ["Elle tombe à partir du palier 7, après un combat gagné. Le meilleur endroit est l'Île du Destin (18 %) ou le palier 13 (20 %).", "Combats dans la première salle du monde. Tu ne peux en porter <b>qu'une</b> à la fois : utilise-la avant d'en chercher une autre.", "Chaque Pièce des récompenses a un second coffre, lié à 358/2 Days : ses scènes, ses rapports et ses fiches de personnages doivent être ouverts. Le faire après n'est pas grave : il te faudra seulement une deuxième Clé réconfort par monde."], ["porteFo"]],
    ["Trouver les cartes Malus", ["Seul le <b>dernier</b> ennemi battu peut laisser sa carte. Garde donc celui que tu veux pour la fin.", "Cherche-les dans un " + BOOST + " : les chances y sont deux fois et demie plus grandes.", "Dans un Lieu assoupi, les ennemis dorment : tu choisis facilement lequel tu bats en dernier."], ["dort"]],
    ["Points Mog", ["Frappe tout le décor. À Agrabah, fige les ennemis avec Stop X, puis joue des cartes Aladdin : chaque coup fait tomber des points.", "Une Terre d'amitié fait apparaître une carte Allié dès le début du combat.", "Dans la Salle Mogs, achète des paquets et vends tes doubles faibles."], ["monPlaie"]],
    ["Cartes Extra", ["Une carte Extra coûte moins cher en PC, mais elle ne se recharge pas en combat avec une recharge normale.", "La Salle Extra en donne souvent.<ps> C'est la façon simple d'obtenir le trophée des 20 cartes Extra.</ps>"], ["extra"]]
  ],
  riku: [
    ["Un jeu imposé", ["Tu ne choisis pas tes cartes : chaque monde a les siennes. Seules les cartes Malus des boss restent avec toi.", "Regarde l'ordre des cartes au début d'un monde : tu sauras où sont tes 9 et tes 0."], ["rFoCbt"]],
    ["Le mode Dark", ["Brise des cartes : ta jauge DP monte. À 30, Riku passe en mode Dark et ses Tours deviennent disponibles.", "Se faire briser ou frapper fait redescendre la jauge. À 0, le mode s'arrête."], ["rVexD"]],
    ["Les Duels", ["Joue une carte de <b>même valeur</b> que l'ennemi, puis appuie sur △ quand le symbole apparaît.", "Bats ensuite toutes ses cartes dans le temps donné : 3, 5 ou 7. Plus il y en a, plus le Tour est fort."], ["rAnsD"]],
    ["Que choisir en montant de niveau ?", ["Les <b>AP</b> d'abord : ils ne sont proposés qu'une fois tous les cinq niveaux<ps>, et tous les prendre donne un trophée</ps>.", "Ensuite des HP, car les soins sont rares. Les DP prolongent le mode Dark."], []],
    ["Mickey", ["Sa carte traverse l'arène de temps en temps : ramasse-la toujours.", "Stocke-en deux ou trois pour te soigner. Avec deux cartes Attaque, elle balaie les groupes."], ["rAgD"]],
    ["Niveau 99", ["Le sous-sol 1 est de loin le meilleur endroit. Joue la carte Lexaeus, passe en mode Dark, et enchaîne dans des Lieux grouillants."], ["rManb"]]
  ]
};
/* Pourquoi un détour vaut le coup dès maintenant : [priorité, raison] */
const GAIN = {
  "m-gravite": [90, "Sept Tours en ont besoin, dont Synchro et Tornade."], "m-stop": [95, "Nécessaire pour Instant fatal, l'un des meilleurs Tours, au niveau 32."],
  "i-mushu": [98, "Permet Méga Atomnium au niveau 57 : la façon la plus rapide de gagner des niveaux."], "t-splash": [80, "Le meilleur Tour contre Axel, au palier 13."],
  "k-lion": [75, "Une des Keyblades les plus équilibrées, avec du feu contre Vexen."], "o-megalixir": [85, "Recharge tout, et permet le Tour Sidéral."], "b-roxas": [88, "Double tes dégâts pendant 20 coups : parfait contre Marluxia."],
  "k-choco": [50, "Très bonne en fin de combo."], "a-super": [45, "Rend tous les trajets plus rapides."]
};
