/* ============================================================================
   kh2/data.js — TOUT LE CONTENU du guide Kingdom Hearts II Final Mix (aucune logique ici)
   Pour corriger un texte ou une image, c'est le seul fichier à modifier.

   Sources recoupées en décembre 2026 (version Final Mix / HD 2.5 ReMIX) :
   - KHDestiny (FR)     : parcours, noms français, récompenses, fusions, synthèse, coupes
   - Gamer Guides (EN)  : captures, boss, silhouettes, entraînements
   - Guide de Thundaka (EN) : les 144 pièces de puzzle et la mobilité qu'elles demandent
   - KHGuides, StrategyWiki, Destiny Islands (EN) : petits boulots, compétences par niveau
   - KH Wiki, KH Database, Underbuffed (EN) : recoupement des pièces visite par visite, niveaux des compétences

   `st` = rang dans STAGES à partir duquel la chose est accessible.
   Mobilité : S Super saut, D Double saut, V Vol plané, P Sprint, suivi du niveau (S2 = Super saut niveau 2).
   ========================================================================== */
"use strict";
const KHD = "https://www.khdestiny.fr/kingdom-hearts-ii-final-mix-hd-2-5-remix-";

/* ---------- Mondes : nom, nom court, couleur, symbole (dessins originaux, grille de 24) ---------- */
const WORLDS = {
  cr: { n: "Cité du Crépuscule", s: "Crépuscule", c: "#f59a4a", p: "M9 21V8l3-5 3 5v13zM5 21h14M12 10v3l2 1M9 16h6" },
  fo: { n: "Forteresse Oubliée", s: "Forteresse", c: "#cf74dd", p: "M7 21V9l5-6 5 6v12zM4 21h16M10.5 21v-4a1.5 1.5 0 0 1 3 0v4M12 9v3" },
  dr: { n: "Terre des Dragons", s: "Dragons", c: "#e8584f", p: "M3 9c3 0 6-1 9-5 3 4 6 5 9 5M6 9v11M18 9v11M6 13h12M4 20h16M12 13v7" },
  be: { n: "Château de la Bête", s: "La Bête", c: "#ee6a92", p: "M12 21v-8M12 13c-4 0-6-3-5-7 2 0 3 1 5-2 2 3 3 2 5 2 1 4-1 7-5 7zM12 18c2 0 3-1 4-3" },
  re: { n: "Forêt des Rêves Bleus", s: "Rêves Bleus", c: "#b4d957", p: "M6 8h12M7 8c-3 4-2 12 2 12h6c4 0 5-8 2-12M8 5h8v3H8zM8 13c2 2 3-1 4 1s3 0 4-1" },
  co: { n: "Colisée de l'Olympe", s: "Colisée", c: "#f4d35e", p: "M4 4h16v3H4zM6 20h12M7 7v13M17 7v13M10.5 7v13M13.5 7v13" },
  di: { n: "Château Disney", s: "Disney", c: "#8fb4ff", p: "M4 21V11l3-4 3 4M14 11l3-4 3 4v10M10 21V8l2-4 2 4v13M3 21h18" },
  ri: { n: "Rivière intemporelle", s: "Rivière", c: "#d9dbe6", p: "M3 15h18l-3 5H6zM8 15V9h4v6M14 15V6h2v9M3 21c2-1 3 1 5 0s3 1 5 0 3 1 5 0" },
  po: { n: "Port Royal", s: "Port Royal", c: "#5fc6c0", p: "M11 3v13M11 4c5 2 7 6 7 10h-7M11 6c-3 2-5 5-5 8h5M3 17h18l-3 4H6z" },
  ag: { n: "Agrabah", s: "Agrabah", c: "#f58342", p: "M18 15.5A8 8 0 1 1 11 4a6.500 6.500 0 0 0 7 11.500zM17 4l.8 2.200L20 7l-2.200.8L17 10l-.8-2.200L14 7l2.200-.8z" },
  ha: { n: "Ville d'Halloween", s: "Halloween", c: "#a77df0", p: "M12 7c-9-3-11 12-4 13h8c7-1 5-16-4-13zM12 7c0-2 1-4 3-4M7.500 12l3 1.500-3 1zM16.500 12l-3 1.500 3 1zM8 17h8" },
  li: { n: "Terre des Lions", s: "Lions", c: "#e0b04a", p: "M3 20c3-1 4-5 5-9 3-1 7-3 13-7-1 3-3 5-5 6 1 4 2 7 5 10zM10 20c0-3 1-5 3-6" },
  at: { n: "Atlantica", s: "Atlantica", c: "#2fc4d2", p: "M12 21V4M12 4l-2 3M12 4l2 3M5 6v4a7 7 0 0 0 14 0V6M5 6 3.500 8.500M19 6l1.500 2.500" },
  sp: { n: "Space Paranoids", s: "Paranoids", c: "#58d3ff", p: "M4 4h16v16H4zM9 4v5H4M15 20v-5h5M12 9v6M9 12h6" },
  il: { n: "Illusiopolis", s: "Illusiopolis", c: "#b9c4e6", p: "M12 20C6 15 4 12 4 8.500A4 4 0 0 1 12 7a4 4 0 0 1 8 1.500C20 12 18 15 12 20zM12 7v13" },
  ca: { n: "Caverne du Souvenir", s: "Caverne", c: "#7fd8a4", p: "M3 20 8 9l3 4 3-9 7 16zM9 20c0-3 6-3 6 0" }
};

/* ---------- Étapes de l'histoire, dans l'ordre conseillé ---------- */
/* [monde, nom affiché, page de la soluce KHDestiny] */
const STAGES = [
  ["cr", "Prologue : les vacances de Roxas", "prologue"], ["cr", "Cité du Crépuscule, 1re visite", "cite-du-crepuscule"], ["fo", "Forteresse Oubliée, 1re visite", "forteresse-oubliee"],
  ["dr", "Terre des Dragons, 1re visite", "terre-des-dragons"], ["be", "Château de la Bête, 1re visite", "chateau-de-la-bete"], ["fo", "Forteresse Oubliée, 2e visite", "forteresse-oubliee-2"],
  ["co", "Colisée de l'Olympe, 1re visite", "colisee"], ["di", "Château Disney", "chateau-disney"], ["ri", "Rivière intemporelle", "riviere-intemporelle"], ["po", "Port Royal, 1re visite", "port-royal"],
  ["ag", "Agrabah, 1re visite", "agrabah"], ["ha", "Ville d'Halloween, 1re visite", "ville-halloween"], ["li", "Terre des Lions, 1re visite", "terre-des-lions"], ["cr", "Cité du Crépuscule, 2e visite", "cite-du-crepuscule-2"],
  ["fo", "Forteresse Oubliée, 3e visite", "forteresse-oubliee-3"], ["sp", "Space Paranoids, 1re visite", "space-paranoids"], ["fo", "Forteresse Oubliée, 4e visite", "forteresse-oubliee-4"],
  ["dr", "Terre des Dragons, 2e visite", "terre-des-dragons-2"], ["be", "Château de la Bête, 2e visite", "chateau-de-la-bete-2"], ["po", "Port Royal, 2e visite", "port-royal-2"], ["co", "Colisée de l'Olympe, 2e visite", "colisee-2"],
  ["ag", "Agrabah, 2e visite", "agrabah-2"], ["ha", "Ville d'Halloween, 2e visite", "ville-halloween-2"], ["li", "Terre des Lions, 2e visite", "terre-des-lions-2"], ["fo", "Forteresse Oubliée, 5e visite", "forteresse-oubliee-5"],
  ["sp", "Space Paranoids, 2e visite", "space-paranoids-2"], ["cr", "Cité du Crépuscule, 3e visite", "cite-du-crepuscule-3"], ["il", "Illusiopolis", "illusiopolis"], ["ca", "Après la fin du jeu", ""]
];
/* Niveau conseillé des ennemis à chaque étape (« niveau de combat » du jeu) */
const LEVELS = [0, 3, 8, 10, 13, 15, 16, 18, 19, 20, 22, 24, 26, 28, 28, 28, 30, 35, 36, 37, 39, 40, 41, 43, 45, 45, 47, 50, 0];

/* ---------- Captures : clé → [fichier, moitié (g, d ou rien), légende] ----------------------------- */
/* Affichées depuis Gamer Guides, jamais copiées ici. Les boutons y sont en anglais : la légende donne le nom français. */
const CAP = {
  choix: ["92521-1420761600", "g", "Le sceptre, l'une des trois armes de la Place des fêtes. Chacune augmente une statistique d'un point."],
  reflet: ["92521-1420761600", "d", "Le Simili blanc. Le bouton vert « Glissade » te fait passer dans son dos."],
  boulot: ["92757-1421798400", "g", "Le courrier, l'un des petits boulots des panneaux d'annonces : l'écran de départ rappelle les touches."],
  sabre: ["92758-1421798400", "d", "Le Palier de l'Éveil. Ici l'épée ; le bouclier et le sceptre attendent sur les autres socles."],
  armure1: ["92759-1421798400", "g", "Au début du combat, appuie sur △ dès que le bouton vert apparaît."],
  armure2: ["92759-1421798400", "d", "Quand l'Armure est à terre, frappe sa tête : c'est là que les dégâts comptent."],
  struggle: ["92760-1421798400", "g", "Le Struggle : chacun part avec 100 orbes, frapper l'adversaire lui prend les siennes."],
  axel1: ["92760-1421798400", "d", "Axel, le 4e jour. Frappe quand il fait tournoyer ses disques."],
  axel2: ["92761-1421798400", "g", "« Extincteur » éteint le sol en flammes et laisse Axel sans défense."],
  axel3: ["92761-1421798400", "d", "Axel est sonné : place un combo complet, au sol puis en l'air."],
  mystere1: ["92762-1421798400", "g", "Perce-muraille : des balles sortent du mur de briques. Avance en les évitant, puis appuie sur △."],
  mystere2: ["92762-1421798400", "d", "Le gémissement du tunnel : bats les petits Vivi avant la fin du temps."],
  equipe: ["92763-1421798400", "g", "Menu Compétences : choisis Donald, puis Dingo, et active ce que leurs PC permettent."],
  ombres: ["92764-1421798400", "d", "Les Ombres arrivent en groupe : elles sont faibles, mais nombreuses."],
  magie: ["92765-1421798400-left-56bfc2ac", "", "Tes premières magies. Range-les dans les raccourcis : maintiens L1."],
  samourai: ["92765-1421798400-right-756c16e5", "", "Le Samouraï : sa commande △ le bat d'un coup si tu choisis la bonne ligne du menu."],
  rodeur: ["92867-1421971200-left-873a63be", "", "Le Rôdeur nocturne attaque de loin, mais ses tirs s'évitent facilement."],
  moral: ["92867-1421971200-right-39ea3a99", "", "La jauge de moral (Morale) est en haut à gauche. Ramasse les orbes des ennemis pour la remonter."],
  vent: ["92869-1421971200-left-1711bf43", "", "Un bouton vert apparaît près des petits tourbillons : appuie sur △, le vent te porte jusqu'à la pièce de puzzle."],
  centaurus: ["92869-1421971200-right-b0eeddbb", "", "Le Centaurus : ne saute jamais devant lui, sa lance fait très mal."],
  portes: ["92868-1421971200-left-6707b3cc", "", "Protège les portes du palais : ces orbes remontent leur jauge."],
  shanyu: ["92868-1421971200-right-cce38f21", "", "Shan Yu : garde « Fusée rouge » pour les moments où ses Sans-cœur l'entourent."],
  chauve: ["92870-1421971200", "g", "Les Chauve-grappins volent en groupe, mais tombent en un combo."],
  rondouillard: ["92870-1421971200", "d", "Le Rondouillard : frappe dans son dos, et recule quand il s'énerve."],
  duetto: ["92871-1421971200", "g", "« Expulser » fait sortir le vrai Sans-cœur de la porte : c'est lui qu'il faut battre."],
  gargouille: ["92872-1421971200", "g", "Certaines statues s'animent d'un coup. Reste mobile dans les couloirs."],
  bete: ["92872-1421971200", "d", "La Bête : quand Big Ben est proche, « Réveille-toi » la paralyse."],
  maillon1: ["92873-1421971200", "g", "Caché dans les fenêtres, il tire des lasers droit devant lui."],
  maillon2: ["92873-1421971200", "d", "Une lueur sous tes pieds : saute, il va surgir du sol."],
  cerbere1: ["92874-1421971200-left-80a62213", "", "La coopération avec Auron balaie tout autour de vous. Garde-la pour Cerbère."],
  cerbere2: ["92874-1421971200-right-45f89abd", "", "Quand Cerbère bondit, éloigne-toi : sa chute envoie une onde de choc."],
  pots: ["92875-1421971200-left-56a14a15", "", "L'entraînement de Phil : le gros pot rapporte 30 orbes d'un coup."],
  demyx1: ["92875-1421971200-right-32157bb3", "", "« Contre-danse » transforme un clone d'eau en arme contre les autres."],
  pat1: ["92876-1421971200-left-8b4544f4", "", "Pat aux Enfers : la jauge de Mégara est en haut à gauche. Si elle se remplit, c'est perdu."],
  pat2: ["92876-1421971200-right-3f4e8045", "", "Pat est à terre : c'est le moment d'enchaîner les coups."],
  hydre1: ["92877-1421971200-left-e4eff459", "", "L'Hydre crache des boules d'énergie : cours sur le côté."],
  hydre2: ["92877-1421971200-right-dfdad06c", "", "« Vaincre » tranche une tête une fois qu'elle est à terre."],
  minnie: ["92878-1421971200", "g", "Appelle Minnie pour qu'elle reste près de toi."],
  sideral: ["92878-1421971200", "d", "« Sidéral » : la lumière de Minnie balaie tous les ennemis proches."],
  fenetre: ["92879-1421971200", "g", "Dans la maison de Mickey : bats les Sans-cœur avant que la jauge « Désastre », en haut à gauche, soit pleine."],
  patri1: ["92880-1421971200-left-a4af8c98", "", "Pat frappe le sol : saute pour éviter l'onde de choc."],
  patri2: ["92880-1421971200-right-0627fc42", "", "Quand Pat fait rouler une boule, renvoie-la-lui d'un coup de Keyblade."],
  pirates1: ["92906-1422057600", "g", "Dans les ruelles de la ville, les Sans-cœur arrivent par groupes."],
  pirates2: ["92906-1422057600", "d", "Les Pirates volants se mettent à plusieurs sur toi : garde le dos au mur."],
  iguane: ["92907-1422057600", "g", "Barbossa dans le noir : l'iguane d'ombre est le petit point entouré. Bats-le d'abord, il cache la lune."],
  barbossa: ["92907-1422057600", "d", "Barbossa gelé par Glacier : c'est le moment d'enchaîner."],
  coffresag: ["92921-1422057600", "g", "Plusieurs coffres d'Agrabah sont cachés dans les coins et sur les toits."],
  abu: ["92921-1422057600", "d", "Saute par-dessus l'eau au bon moment : Abu t'imite avec son cristal."],
  chute: ["92922-1422057600", "g", "Pendant l'épreuve, des pièces de puzzle flottent au passage : attrape-les en tombant."],
  billes: ["92922-1422057600", "d", "Les Billes réfrigérantes arrivent en nombre, mais meurent vite."],
  blizzaro: ["92920-1422057600", "g", "Blizzaro souffle le froid devant lui : contourne-le."],
  volcano: ["92920-1422057600", "d", "Les commandes de réaction envoient un Poussah sur l'autre."],
  halloween: ["92923-1422057600-left-e0a14c18", "", "Les Sans-cœur de la Ville d'Halloween."],
  manege: ["92923-1422057600-right-11066fd4", "", "À la Ville de Noël, △ fait tourner le manège, qui aspire et blesse les Sans-cœur proches."],
  cage1: ["92925-1422057600-left-eaec7930", "", "L'Automato-cage avale l'un des trois garnements avant d'attaquer."],
  cage2: ["92925-1422057600-right-30e7db59", "", "Ses attaques changent selon celui qu'elle a avalé."],
  oogie1: ["92924-1422057600-left-9faf8b8d", "", "« Catapulter » envoie les cadeaux sur la plate-forme d'Oogie."],
  oogie2: ["92924-1422057600-right-19105f4c", "", "Quand Oogie tombe à ta portée, enchaîne avec une coopération."],
  carcasse: ["93020-1422403200", "g", "La Carcasse : approche-toi pour lancer « Rodéo » et monter dessus."],
  poires: ["93020-1422403200", "d", "Ici, les coffres sont des calebasses en forme de poire. Elles passent facilement inaperçues."],
  sautlion: ["93021-1422403200", "g", "À l'Oasis, face à la cascade : saute du point le plus haut vers la pièce et frappe en l'air pour l'atteindre."],
  shaman: ["93021-1422403200", "d", "Le Shaman : bats-le en premier, il gêne tout le combat."],
  hyenes: ["93022-1422403200", "g", "La magie projette les hyènes en l'air et te laisse souffler."],
  pumbaa: ["93022-1422403200", "d", "« Héler » : Pumbaa vient à toi et bouscule les hyènes."],
  scar1: ["93019-1422403200", "g", "La coopération avec Simba est ta meilleure arme contre Scar."],
  scar2: ["93019-1422403200", "d", "Cours avec Aiguillon (▢) pour échapper au feu et à la foudre de Scar."],
  pieces: ["93024-1422403200-left-83f31203", "", "Une pièce de puzzle : une couronne dorée qui flotte. Cherche aussi en hauteur."],
  berserker: ["93024-1422403200-right-fac70380", "", "Le Berserker : fais-lui lâcher son arme, puis prends-la avec △."],
  attaque: ["93025-1422403200", "g", "Les Sans-cœur sont dans les rues de la Forteresse."],
  cube1: ["93028-1422403200-left-e995c758", "", "Un cube devient rouge : ne le quitte pas des yeux pendant que l'anneau tourne."],
  cube2: ["93028-1422403200-right-7a10e8fc", "", "Quand l'anneau s'arrête, cours frapper ce cube-là."],
  moto1: ["93027-1422403200-left-4c2365f9", "", "Le Light Cycle : ✕ pour frapper, ▢ pour briser la garde, ○ pour parer."],
  moto2: ["93027-1422403200-right-de86ec53", "", "Tourne avec L1 ou R1 avant le mur : un choc coûte cher."],
  hostile1: ["93026-1422403200-left-41d32207", "", "Chaque coup fait tomber des orbes noires : la coopération avec Tron en donne beaucoup."],
  hostile2: ["93026-1422403200-right-69a869d6", "", "Jauge pleine : « Geler » immobilise le Programme belliqueux."],
  demyx2: ["93046-1422403200-left-365bb2d9", "", "Les clones d'eau : tous doivent tomber avant la fin du temps."],
  demyx3: ["93046-1422403200-right-254bc115", "", "Surveille les colonnes d'eau et tes commandes de réaction."],
  mille1: ["93041-1422403200-left-8850a94d", "", "« Saisir » les Sans-cœur dorés : ils deviennent ton arme."],
  mille2: ["93041-1422403200-right-59e33fc4", "", "« Balayage laser » en élimine des dizaines à la suite."],
  piecedr1: ["93055-1422403200", "g", "Au Village, la pièce flotte près du clocher. Il faut Super saut niveau 2."],
  piecedr2: ["93055-1422403200", "d", "Sur le Sentier, la pièce flotte au-dessus du plus haut rocher."],
  memb1: ["93053-1422403200", "g", "Sur le dos du Membranator, frappe les cornes."],
  memb2: ["93053-1422403200", "d", "Ses éclairs : protège-toi avec Miroir ou Parade."],
  xaldin1: ["93083-1422489600", "g", "Un bouton vert apparaît au moment où il frappe : appuie sur △ pour stocker un saut."],
  xaldin2: ["93083-1422489600", "d", "« Sauter » remplace Attaquer : neuf sauts stockés font d'énormes dégâts."],
  foss1: ["93096-1422489600-left-88084cb0", "", "Le Fossoyeur revient voler les pièces du coffre."],
  foss2: ["93096-1422489600-right-86ad51d7", "", "« Antivol » le stoppe net et te rend des pièces."],
  hades1: ["93088-1422489600-left-500fa517", "", "Hadès rouge est invincible. Renvoie-lui les sphères d'Hercule."],
  hades2: ["93088-1422489600-right-a10c67a4", "", "Hadès bleu : frappe, il est enfin vulnérable."],
  jafar1: ["93101-1422489600", "g", "Vide d'abord la jauge du ventre, puis vise la tête : c'est elle qui fait baisser sa vie."],
  jafar2: ["93101-1422489600", "d", "« Toupie » le renverse et te laisse frapper librement."],
  exp1: ["93102-1422489600", "g", "L'Expérience : une coopération lui enlève beaucoup de vie."],
  exp2: ["93102-1422489600", "d", "« Projeter » lance le torse sur les autres morceaux."],
  duo1: ["93107-1422489600", "g", "Quand la décharge court au sol, un bouton vert apparaît : appuie sur △ pour bondir au-dessus."],
  duo2: ["93107-1422489600", "d", "Quand il est sonné, frappe le visage."],
  mcp1: ["93117-1422489600", "g", "Détruis l'anneau qui protège le MCP quand il s'arrête."],
  mcp2: ["93117-1422489600", "d", "« Effacer » avec Tron : le vrai moyen de blesser le MCP."],
  stitch: ["93139-1422489600", "g", "Stitch te soigne et recharge ta magie : précieux face aux hordes de Simili."],
  roxas1: ["93149-1422489600", "g", "Les piliers de lumière de Roxas se parent ou s'évitent."],
  roxas2: ["93149-1422489600", "d", "Quand les orbes tournent, reste au bord et roule sans arrêt."],
  xigbar1: ["93151-1422489600", "g", "Xigbar te vise dès le début : cours jusqu'à l'apparition de △."],
  xigbar2: ["93151-1422489600", "d", "Attends qu'il se pose pour recharger, puis frappe."],
  luxord1: ["93157-1422489600", "g", "Luxord se cache dans une carte : tourne la caméra et retourne-la avec △."],
  luxord2: ["93157-1422489600", "d", "Le jeu final : valide seulement les ◯."],
  saix1: ["93162-1422489600", "g", "Ramasse la claymore qu'il laisse tomber."],
  saix2: ["93162-1422489600", "d", "Avec elle, les commandes △ vident sa jauge de furie."],
  xemnas1: ["93164-1422489600", "g", "En haut de la tour, trois commandes s'enchaînent : réussis-les toutes."],
  xemnas2: ["93164-1422489600", "d", "Au sol, ses autres attaques s'évitent bien."],
  dragon1: ["93170-1422489600", "g", "Le dragon : attaque tôt, avant qu'il ne tire."],
  dragon2: ["93170-1422489600", "d", "Absorbe ses lasers pour remplir la jauge, puis lance le grand rayon."],
  fin1: ["93174-1422489600", "g", "Le dernier Xemnas : quand le bouton vert apparaît, △ te fait passer dans son dos."],
  fin2: ["93174-1422489600", "d", "Les derniers lasers : alterne ✕ et △ le plus vite possible."],
  zexion1: ["96104-1423699200-left-88a9cc1b", "", "Enfermé dans le livre : frappe celui à l'aura rouge, puis « Dissiper »."],
  zexion2: ["96104-1423699200-right-a755c10b", "", "De retour sur l'île, coince Zexion dans un angle et enchaîne Brasier."],
  larxene1: ["96112-1423699200-left-79d58acf", "", "La réaction △ ramène la copie dans Larxene."],
  larxene2: ["96112-1423699200-right-8d42866e", "", "En fin de combat, les copies attaquent sans arrêt : reste sous Miroir."],
  lexaeus1: ["96125-1423699200-left-3b0f3cbf", "", "Lexaeus disparaît puis fonce : prépare ta Parade."],
  lexaeus2: ["96125-1423699200-right-9220a04c", "", "Le séisme : double saute pour rester en l'air."],
  marluxia1: ["96136-1423699200-left-d24ba78d", "", "Après une parade réussie, △ ouvre sa garde."],
  marluxia2: ["96136-1423699200-right-0261fd00", "", "L'attaque ultime : plane loin des cercles, puis pare la faux."],
  vexen1: ["96137-1423699200-left-5e14c7e4", "", "Ne reste pas dans le cercle au sol : il y récolte tes données pour te cloner."],
  vexen2: ["96137-1423699200-right-937c7ad7", "", "Bouclier brisé : lance une fusion et frappe sans attendre."],
  seph1: ["96034-1423699200", "g", "Dès le début, appuie sur △ pour parer son coup d'épée."],
  seph2: ["96035-1423699200", "d", "Il s'élève en rouge : rejoins-le en l'air pour l'interrompre."],
  seph3: ["96036-1423699200", "g", "Les colonnes de feu : plane autour de lui."],
  seph4: ["96036-1423699200", "d", "Les météores : cours d'un côté à l'autre."],
  terra1: ["96090-1423699200-left-6d5c6491", "", "Il fonce sur sa machine : esquive au dernier moment."],
  terra2: ["96090-1423699200-right-873b3d0f", "", "Son bras se lève : pare tout de suite."],
  terra3: ["96094-1423699200-right-929a5110", "", "Le ciel s'assombrit : l'attaque ultime arrive, prépare Miroir."],
  terra4: ["96092-1423699200-left-0dbdd69d", "", "Toutes tes commandes sont bloquées : cherche dans le menu la ligne qui libère Sora, ici la troisième."],
  bolet2: ["96163-1423699200", "d", "Bolet 2 : renvoie ses sphères avec Miroir."],
  bolet3: ["96171-1423699200", "g", "Bolet 3 : cours et plane pour ramasser les orbes."],
  bolet6: ["96206-1423699200", "g", "Bolet 6 : Foudre X nettoie une vague entière."],
  chant1: ["95906-1423612800", "g", "Atlantica : appuie quand le cercle atteint la zone jaune."],
  chant3: ["95909-1423612800-left-b14ee95f", "", "« Sous l'océan » : appuie sur ▢ quand Ariel est affichée."],
  chant4: ["95909-1423612800-right-7eb61341", "", "Sébastien est affiché : ne touche à rien."]
};

/* ---------- Résumé pour ceux qui n'ont pas fini Chain of Memories ---------- */
const RECAP = [
  "Après Kingdom Hearts, Sora, Donald et Dingo cherchent Riku et le Roi Mickey. Un inconnu les attire au Manoir Oblivion, où chaque étage leur fait perdre un peu de mémoire.",
  "Le manoir appartient à l'Organisation XIII : des hommes en manteau noir, appelés des Simili. Plusieurs y tombent. Axel, lui, joue double jeu et s'en sort.",
  "Naminé, une jeune fille retenue là-bas, a le pouvoir de toucher aux souvenirs de Sora. On l'a forcée à les remplacer. Elle finit par tout avouer et l'aide.",
  "Pour retrouver sa mémoire, Sora accepte de dormir dans une capsule, avec Donald et Dingo. Il oubliera tout ce qui s'est passé au manoir.",
  "Au sous-sol, Riku affronte les Ténèbres qu'il porte en lui, avec l'aide du Roi. Il choisit de vivre avec elles. Un homme masqué, DiZ, veille sur le sommeil de Sora.",
  "Kingdom Hearts II commence presque un an plus tard, avec Roxas, un garçon qui rêve des souvenirs de Sora."
];

/* ---------- Histoire : une liste d'étapes par rang de STAGES ----------------------------------------- */
/* [titre, texte, options]  options : id = sa coche, définitif (son numéro ne dit plus sa place : une nouvelle étape prend un id neuf), cap = captures, b = boss à battre, g = ce que l'étape donne, warn = à savoir AVANT de le faire */
const STORY = [
  { tip: "Six journées avec Roxas. Elles servent d'apprentissage : rien ne presse, sauvegarde souvent (le jeu ne le fait jamais seul).", l: [
    ["Jour 1 : parler aux commerçants", "En ville, entre à l'armurerie, puis parle à la joaillière et regarde le chat sur le toit : le jeu t'apprend à parler (△) et à verrouiller une cible (R1). Rejoins ensuite la Place des fêtes.", { id: "s0-0" }],
    ["Jour 1 : choisir une arme contre Seifer", "Le « struggle » donne attaque +1, le bâton à garde défense +1 et le bourdon magie +1, pour toute la partie. L'attaque est le choix le plus simple. Bats Seifer.", { id: "s0-1", cap: ["choix"] }],
    ["Jour 1 : le voleur d'appareil photo", "Suis la créature blanche dans les bois jusqu'au manoir. Tes coups ne lui font rien, jusqu'à l'arrivée de la Keyblade. Appuie alors sur △ (« Glissade ») pour passer dans son dos et frappe.", { id: "s0-2", cap: ["reflet"] }],
    ["Jour 2 : les petits boulots", "Deux panneaux d'annonces : Rue de la gare et Circuit du tram. La Tournée du facteur est la plus rentable (50 munnies en moins de 20 s), puis le Collage d'affiches (100 munnies en moins d'1 min 30). Parle ensuite à Hayner à la gare.", { id: "s0-3", warn: "Vise 1200 munnies au total dans ton menu, celles du départ comprises : tu gagnes 2 PC pour toujours. À 800, tu n'en gagnes qu'un. Inutile de dépasser 1200, l'argent disparaît après.", cap: ["boulot"] }],
    ["Jour 3 : le Palier de l'Éveil", "Après le combat de la Place des fêtes, tu arrives sur le Palier de l'Éveil et tu choisis une arme parmi trois. Bats ensuite les Reflets : tu apprends Pirouette, à activer dans le menu.", { id: "s0-4", warn: "Ce choix fixe l'ordre de tes compétences. Je conseille le bouclier : Dernière chance dès le niveau 25 et Dernières forces au niveau 49, qui te gardent en vie. L'épée ne les donne qu'aux niveaux 47 et 85.", cap: ["sabre"] }],
    ["Jour 3 : l'Armure astrale", "Ouvre le coffre, sauvegarde au point lumineux, puis monte jusqu'au boss. Il t'apprend Parade.", { id: "s0-5", b: "armure" }],
    ["Jour 4 : le tournoi de Struggle", "Parle à l'arbitre au centre pour lancer chaque match. Hayner est lent. Vivi est rapide : méfie-toi de sa tornade.", { id: "s0-6", warn: "Active d'abord Parade dans le menu, et mets une Potion en raccourci.", cap: ["struggle"] }],
    ["Jour 4 : Axel, puis Setzer", "Axel interrompt le tournoi. Le match contre Setzer vient ensuite.", { id: "s0-7", b: "axel1", warn: "Gagner contre Setzer donne la Ceinture de champion (feu, glace et foudre −20 %). Le perdre donne la Médaille à la place. La ceinture est bien plus utile." }],
    ["Jour 5 : les sept mystères", "Prends le train jusqu'à la Terrasse du Couchant. Résous quatre mystères dans l'ordre de ton choix : le mur de briques au nord-est, le tunnel au nord, la fontaine au sud-ouest, et le sac qui bouge en haut de la Colline du Couchant. Le train fantôme passe ensuite en haut de la colline, puis va au manoir.", { id: "s0-8", cap: ["mystere1", "mystere2"], warn: "Monte sur le tram qui passe pour atteindre le coffre en hauteur : il contient un Anneau de compétences." }],
    ["Jour 6 : le manoir", "Bats les Simili dans la ruelle, traverse les bois et entre au manoir. La salle blanche, à l'étage à gauche, donne la Carte. Complète le dessin sur la table de la bibliothèque, à droite : un escalier s'ouvre vers le sous-sol. Sauvegarde avant d'avancer.", { id: "s0-9" }],
    ["Jour 6 : Axel, deuxième combat", "Roxas manie enfin deux Keyblades. Après le combat, ouvre le coffre du couloir et passe la dernière porte.", { id: "s0-10", b: "axel2" }]] },
  { tip: "Sora se réveille. Une petite visite avant le grand départ.", l: [
    ["Sortir du manoir et retrouver Hayner", "Prends la Potion à gauche du portail et l'Éclat de mithril à droite de la porte. Traverse les bois jusqu'au repaire de Hayner : on t'y attend.", { id: "s1-0", cap: ["equipe"] }],
    ["Fouiller la ville, puis aller à la gare", "Le Circuit du tram cache un Bonus PC au bout des toits verts : monte par le passage de gauche. À la gare, tiens bon contre les Simili jusqu'à l'arrivée du Roi. Tu reçois une Bourse, une Boule de cristal et un rapport.", { id: "s1-1", g: ["rap2"], warn: "Ouvre les coffres de la ville et de la gare avant de monter dans le train : tu ne reviendras pas ici avant longtemps." }],
    ["La Tour mystérieuse", "Trois coffres entourent la tour. Bats les Sans-cœur que Pat t'envoie, puis monte étage par étage jusqu'au bureau de Yensid.", { id: "s1-2", cap: ["ombres"] }],
    ["Parler à Yensid, puis aux trois Bonnes Fées", "Ouvre le coffre de la Carte, lis le livre sur le bureau, puis passe dans la pièce voisine. Les fées te donnent ta nouvelle tenue, la fusion Vaillance et la Keyblade Stella.", { id: "s1-3", g: ["k-stella", "f-vai", "p-cr17"] }],
    ["Prendre le vaisseau gummi", "Ta première pièce de puzzle t'est donnée automatiquement, dans une scène, après avoir reçu ta nouvelle tenue. Ressors ensuite de la tour pour monter dans le vaisseau.", { id: "s1-4", warn: "Deux autres pièces ne peuvent pas être prises pendant cette première visite : celle du rebord de la fenêtre, chez les fées, et celle qui flotte dehors, devant l'entrée. Laisse-les, tu les prendras bien plus tard.", cap: ["pieces"] }]] },
  { tip: "Le monde de Léon et ses amis. Tu y reviendras cinq fois : c'est le cœur du jeu.", l: [
    ["Descendre en ville", "Prends la pièce de puzzle à gauche de l'arrivée, puis descends au Centre-ville. L'Atelier des Mogs y est déjà ouvert. Avance vers les Faubourgs : Youfie t'aide contre les Simili.", { id: "s2-0" }],
    ["La maison de Merlin", "C'est la porte à gauche dans les Faubourgs. Tu reçois une carte de membre et ta magie Glacier.", { id: "s2-1", g: ["m-gla1"], cap: ["magie"] }],
    ["Rejoindre les Fortifications", "En sortant, va à droite : Éclat noir, puis Bonus PC derrière la grue rouge. Longe le mur de pierre pour la pièce de puzzle, et monte les escaliers.", { id: "s2-2" }],
    ["Défendre la porte avec Léon", "La jauge verte est celle de la porte : elle doit survivre à plusieurs vagues. Contre les Samouraïs, appuie sur △ quand ils se mettent en garde. Tu gagnes la magie Brasier et un rapport.", { id: "s2-3", g: ["m-bra1", "rap7"], cap: ["samourai"] }]] },
  { tip: "Terre des Dragons ou Château de la Bête : les deux sont ouverts. Je conseille les Dragons d'abord, ses ennemis sont plus faibles.", l: [
    ["Rencontrer Ping", "Ouvre les trois coffres du bosquet, puis combats avec Ping. Il prend la place de Donald ou de Dingo : garde Donald pour les soins.", { id: "s3-0" }],
    ["Les missions du capitaine", "Parle au capitaine Li-Chang trois fois : attaque surprise, embuscade, puis recherche. Tu dois battre tous les Sans-cœur avant que la jauge de moral soit vide.", { id: "s3-1", cap: ["moral", "rodeur"], warn: "Dans l'embuscade, le moral baisse à chaque coup reçu. Laisse les Centaurus pour la fin, et attaque-les de loin avec Glacier." }],
    ["Traverser le Sentier", "Brise les rochers avec △ pour ouvrir la route. Le moral baisse avec le temps : ne t'arrête pas aux coffres, tu les prendras en revenant.", { id: "s3-2", cap: ["centaurus"] }],
    ["La grotte derrière le village", "Prends les deux pièces de puzzle du village et sauvegarde. Dans la grotte, tu combats seul avec Ping : tourne autour des Centaurus et n'attaque jamais en sautant.", { id: "s3-3", warn: "Prévois des Potions : Donald n'est pas là pour te soigner. Active Virevolte juste après, tu viens de l'apprendre." }],
    ["Monter au sommet", "Gravis la pente derrière le point de sauvegarde. Les petits tourbillons t'élèvent vers une pièce de puzzle. Au sommet, il suffit de tenir une minute contre les Hélicopiafs.", { id: "s3-4", cap: ["vent"] }],
    ["Reprendre les coffres du Sentier", "La Formule de récupération est au nord, sur la plate-forme surélevée. Prends ensuite la porte isolée à gauche du Poste de contrôle pour aller au palais.", { id: "s3-5", g: ["r-recup"] }],
    ["Affronter Shan Yu", "Devant les portes du palais. Tu reçois la Keyblade Dragon tapi, qui ouvre une nouvelle route.", { id: "s3-6", b: "shanyu", g: ["k-dragon"] }]] },
  { tip: "Un monde long, avec quatre combats de boss. Il se termine par la magie Soin.", l: [
    ["Trouver Belle", "Après les Ombres du salon, monte le grand escalier et prends l'aile Est. Belle demande de libérer les domestiques. Prends la Carte et la Formule de soin dans sa chambre.", { id: "s4-0", g: ["r-soin"], cap: ["chauve", "rondouillard"] }],
    ["Pousser la garde-robe", "Dans l'aile Ouest, elle bloque la porte du cachot. Pousse-la avec △, arrête-toi dès qu'elle se réveille, recommence quand elle se rendort.", { id: "s4-1" }],
    ["Le gardien du cachot", "Une porte possédée t'attaque dans les Souterrains.", { id: "s4-2", b: "duetto" }],
    ["Libérer les domestiques", "Examine la porte. Grimpe ensuite sur les meubles pour deux pièces de puzzle.", { id: "s4-3", cap: ["gargouille"] }],
    ["Allumer les lanternes", "Dans le Passage secret, trois lanternes à allumer. Attends que Lumière ou Miss Samovar soit à côté de toi pour voir apparaître △. Si la jauge de Big Ben est vide, reviens vite le ranimer à l'entrée.", { id: "s4-4" }],
    ["Ramener la Bête à la raison", "Le passage mène au Hall ouest, puis à la chambre de la Bête.", { id: "s4-5", b: "bete" }],
    ["La Salle de bal", "La porte est entre les deux escaliers du Grand hall. Sauvegarde : deux boss s'enchaînent.", { id: "s4-6", b: "maillon" }],
    ["Nervure", "Il surgit juste après. Tu gagnes la magie Soin.", { id: "s4-7", b: "nervure", g: ["m-soi1"] }]] },
  { tip: "Une courte étape, obligatoire si tu as terminé les Dragons et la Bête.", l: [
    ["Entrer dans le livre de Winnie", "Va chez Merlin et examine le livre. Dans la Forêt des Rêves Bleus, entre dans la maison à gauche : Carte, Pierre de mithril et Bonus PC. Parle à Winnie.", { id: "s5-0", warn: "Mets Soin en raccourci avant tout : tu en auras besoin jusqu'à la fin du jeu." }],
    ["Chasser les voleurs de pages", "Bats les Sans-cœur devant chez Merlin, retourne dans le livre, puis reparle à Merlin. Tu reçois le Pendentif batte, ta première invocation.", { id: "s5-1", g: ["i-chicken"] }]] },
  { tip: "Aux Enfers, les fusions et les invocations sont coupées jusqu'à la Pierre de l'Olympe. Quatre pièces de puzzle, et le défi du Bolet dans l'atrium, sont hors de portée pendant cette visite : laisse-les pour bien plus tard.", l: [
    ["Sauver Mégara et entrer aux Enfers", "Avance dans la Caverne du Trépas en longeant le mur de gauche : une pièce de puzzle flotte là.", { id: "s6-0" }],
    ["Trouver l'antre d'Hadès", "Au croisement, le second chemin donne un Bonus PC. Prends la Carte avant la Vallée des morts. Devant Hadès, ne combats pas : il est invincible.", { id: "s6-1", warn: "Une sphère noire marquée d'un livre apparaît sur ta route. C'est un boss secret très fort : passe à côté pour l'instant." }],
    ["Fuir avec Auron", "Mets Donald dans l'équipe. Trois barrières te bloquent : bats les Sans-cœur pour les briser, sans t'occuper d'Hadès. Sauvegarde avant la dernière salle.", { id: "s6-2" }],
    ["Cerbère", "Il garde la sortie. Auron se bat à tes côtés.", { id: "s6-3", b: "cerbere" }],
    ["S'entraîner avec Phil", "Au Colisée, Hercule est épuisé. Phil te propose deux exercices : 20 orbes en 90 s, puis 100. Pour le second, lance le gros pot sur les petits. Tu apprends Plongeon aérien.", { id: "s6-4", cap: ["pots"] }],
    ["Descendre dans les Abîmes infernaux", "Retourne aux Enfers. Le gros coffre de l'entrée contient un Bonus Attaque : prends-le. Traverse la zone brumeuse, puis le dédale en longeant le mur de gauche.", { id: "s6-5", g: ["t-att1"] }],
    ["Demyx et ses clones d'eau", "Dans l'atrium. Il laisse la Pierre de l'Olympe : tes fusions et invocations reviennent.", { id: "s6-6", b: "demyx1", g: ["rap5"] }],
    ["Pat, dans la Salle du sceau", "Prends la pièce de puzzle, la Carte et le Bonus PC. Sauvegarde, puis examine la pierre.", { id: "s6-7", b: "patenfers" }],
    ["L'Hydre", "Devant le Colisée en ruines. Tu gagnes la magie Foudre et la Keyblade Emblème de héros.", { id: "s6-8", b: "hydre", g: ["m-fou1", "k-heros"] }]] },
  { tip: "Une visite courte, sans boss, mais riche en trésors.", l: [
    ["Traverser le Jardin", "Du Hangar, monte au Jardin. La Formule d'élixir et une pièce de puzzle sont sur le château végétal, au centre. Fais le tour par les plates-formes : deux autres pièces, un Bonus PC et des matériaux.", { id: "s7-0", g: ["r-elixir"] }],
    ["Retrouver la reine Minnie", "Longe les Colonnades jusqu'à la bibliothèque, tout au fond. Ouvre le coffre : c'est la première Page déchirée.", { id: "s7-1", g: ["pg1"], cap: ["minnie"] }],
    ["Escorter Minnie", "Retourne vers la salle d'audience en gardant Minnie près de toi. Déclenche « Sidéral » dès qu'il apparaît : il nettoie la pièce et rapporte beaucoup d'expérience.", { id: "s7-2", cap: ["sideral"] }],
    ["La Pierre Angulaire", "Descends sous le trône, puis demande l'aide de Merlin par le point de sauvegarde, à la Forteresse. Il ouvre une porte vers le passé, dans cette même salle.", { id: "s7-3" }]] },
  { tip: "Le château avant sa construction, en noir et blanc.", l: [
    ["Rattraper Pat sur la colline", "Prends la Carte, puis poursuis Pat. Ce n'est pas le bon, mais il faut le battre quand même.", { id: "s8-0", b: "patcolline" }],
    ["Fouiller l'Embarcadère et la Rive", "Une pièce de puzzle est près du ponton. Une autre est au fond de la Rive, avec un Bonus PC.", { id: "s8-1" }],
    ["Les quatre fenêtres temporelles", "Choisis l'ordre. Bats tous les Sans-cœur avant que la jauge « Désastre » soit pleine. Au Chantier, « Vrille » te sauve quand tu es projeté. À Lilliput, approche la tour pour le mini-canon. Dans la maison de Mickey, frappe le tourbillon pour le calmer.", { id: "s8-2", cap: ["fenetre"], warn: "Dans l'immeuble en feu, bats d'abord les deux Chauffards : ce sont eux qui font monter la jauge." }],
    ["Pat et son bateau", "Va à la Rive. Renvoie avec △ les objets qu'il lance, puis accroche-toi à la grue avec « Attraper » et frappe la cage de la Pierre Angulaire.", { id: "s8-3", b: "patbateau" }],
    ["Les deux Pat", "Au quai, juste après. Tu gagnes la magie Miroir, la meilleure défense du jeu, la fusion Sagesse et la Keyblade Monochrome.", { id: "s8-4", b: "patquai", g: ["m-mir1", "k-mono", "f-sag"] }]] },
  { tip: "Les pirates sont des squelettes : tes coups ne portent que sous la lune, et la magie marche mieux.", l: [
    ["Des pirates sur les Remparts", "Prends la Carte maritime à l'arrivée et la pièce de puzzle de l'autre côté. Avec Pat et les pirates, sers-toi de Glacier ou de Foudre, puis frappe quand ils passent sous la lune.", { id: "s9-0" }],
    ["Traverser la ville", "Fais sauter les caisses d'explosifs : Gemme de mithril au nord, Bonus PC derrière les caisses d'en face. Au port, Jack rejoint l'équipe.", { id: "s9-1", cap: ["pirates1", "pirates2"] }],
    ["À bord de l'Intercepteur", "Parle à Will, puis à Jack dans la cale, pour rattraper le Black Pearl et l'Île de la Muerta. À l'entrée de la caverne, tiens une minute.", { id: "s9-2" }],
    ["Protéger la médaille", "Reste à la poupe, sous la lune. Une explosion te fait lâcher la pièce : évite les boulets. Si un pirate la prend, tu as 60 s pour la reprendre.", { id: "s9-3", warn: "Avant de repartir, coupe les coopérations automatiques de Donald et Dingo, et active les compétences de Jack." }],
    ["Jeter les barils à la mer", "Cinq barils de poudre à éjecter avec △. Commence par ceux que les Sans-cœur vont allumer.", { id: "s9-4" }],
    ["Traverser l'Île de la Muerta", "Dans la Poudrière, chaque baril cache quelque chose : deux pièces de puzzle et deux Bonus PC. Sauvegarde avant la salle du trésor.", { id: "s9-5", warn: "La sphère noire sur la falaise est Larxene, un boss secret. Évite-la pour l'instant." }],
    ["Barbossa", "Tu reçois la Keyblade Gouvernail, et une jauge de Flux de plus.", { id: "s9-6", b: "barbossa", g: ["k-gouv"] }],
    ["Avant de partir", "Reviens sur le Black Pearl : une pièce est sur la table de la cabine, une autre derrière le gouvernail.", { id: "s9-7" }]] },
  { tip: "Va à Agrabah avant la Ville d'Halloween : ses ennemis y sont un peu plus faibles.", l: [
    ["Retrouver Iago", "Bats les Sans-cœur et suis Iago jusqu'au palais. Les toits cachent un Bonus PC (coin ouest) et beaucoup de matériaux.", { id: "s10-0", cap: ["coffresag"] }],
    ["Aider Aladdin", "Le marchand réclame un trésor pour la lampe. Traverse le Marché et détruis tous les stands avec Brasier : un Bonus PC et une pièce de puzzle s'y cachent. L'Anneau strié est devant le Mur d'enceinte.", { id: "s10-1", g: ["t-strie"] }],
    ["La Caverne aux Merveilles", "Fais le tour de la Tête de Tigre avant d'entrer : une pièce de puzzle est derrière. Dans la Vallée des géants, bats tous les ennemis.", { id: "s10-2" }],
    ["Guider Abu", "Appuie sur △ pour l'appeler, et saute en même temps que lui par-dessus l'eau. Pose le cristal avec △.", { id: "s10-3", cap: ["abu"] }],
    ["La salle de l'épreuve", "Deux minutes pour battre tous les Sans-cœur sur des plates-formes qui disparaissent. Incline la caméra vers le bas : trois pièces de puzzle flottent pendant la chute.", { id: "s10-4", cap: ["chute"] }],
    ["La salle du trésor", "Sauvegarde, ouvre la porte, prends le trésor. Une cinquantaine de Sans-cœur arrivent : enchaîne les coopérations avec Aladdin.", { id: "s10-5", cap: ["billes"] }],
    ["Volcano et Blizzaro", "Devant le palais. Tu gagnes le Pendentif lampe, qui appelle le Génie.", { id: "s10-6", b: "poussah", g: ["i-genie"] }],
    ["Avant de partir", "Retourne dans la salle du trésor par le cercle lumineux : deux coffres et une pièce de puzzle sont maintenant accessibles.", { id: "s10-7" }]] },
  { tip: "Halloween d'un côté, Noël de l'autre.", l: [
    ["Suivre Jack", "Ouvre les deux coffres de l'arrivée et va au labo du Dr Finkelstein, où est la Carte. En ressortant, bats les Sans-cœur de la Place de la guillotine.", { id: "s11-0", cap: ["halloween"] }],
    ["Passer à la Ville de Noël", "Traverse le cimetière jusqu'à la Forêt : un Bonus PC et une pièce de puzzle derrière l'arbre au sapin. Examine ce sapin. De l'autre côté, descends la colline et bats les Sans-cœur de la rue : le manège du centre t'aide.", { id: "s11-1", cap: ["manege"] }],
    ["Chez le Père Noël", "Ouvre les quatre coffres dehors, puis entre. La maison cache deux pièces de puzzle, une Carte et un Bonus PC.", { id: "s11-2" }],
    ["L'Automato-cage", "Suis Am, Stram et Gram jusqu'au Mont Spirale.", { id: "s11-3", b: "cage" }],
    ["Oogie Boogie", "Il a enlevé le Père Noël dans son usine. Tu gagnes la magie Aimant.", { id: "s11-4", b: "oogie", g: ["m-aim1"] }]] },
  { tip: "Tout le monde devient un animal. Les fusions et les invocations sont coupées ici.", l: [
    ["Arriver dans la savane", "Lis tes nouvelles compétences dans le menu. Les coffres sont des calebasses : la première donne la Carte. Protège Nala des deux Carcasses.", { id: "s12-0", cap: ["poires", "carcasse"] }],
    ["Rencontrer Rafiki", "Passe par le Cimetière des éléphants (deux pièces de puzzle, un Bonus PC), puis monte au Rocher du Lion. Une pièce est au nord : saute de la falaise.", { id: "s12-1" }],
    ["Apprendre Aiguillon", "Fuis avec Nala vers la Vallée des gnous : maintiens ▢ pour courir. Deux pièces et un Bonus PC sont sur la route.", { id: "s12-2" }],
    ["Trouver Simba", "Traverse les Terres arides et la Jungle jusqu'à l'Oasis. Fouille-la : Carte, Bonus PC et une Page déchirée. Retourne vite aider Timon et Pumbaa dans la Jungle.", { id: "s12-3", g: ["pg2"], cap: ["shaman", "sautlion"] }],
    ["Réconforter Simba", "Le soir, à l'Oasis, parle-lui avec △. Tu reçois la Keyblade Cycle de la vie.", { id: "s12-4", g: ["k-vie"] }],
    ["Les hyènes", "Au Rocher du Lion, entre dans la tanière du roi : Timon et Pumbaa sont coincés.", { id: "s12-5", b: "hyenes1" }],
    ["Scar", "Au sommet, juste après la pièce de puzzle du passage. Tu gagnes Brasier +.", { id: "s12-6", b: "scar", g: ["m-bra2"] }]] },
  { tip: "Avant d'y aller, finis tous les mondes ouverts : la seconde moitié du jeu commence ici.", l: [
    ["Sauver Seifer", "Va à la Place des fêtes. Trois vagues de Simili arrivent, avec des Berserkers : fais-leur lâcher leur arme et prends-la avec △ (« Furie »).", { id: "s13-0", cap: ["berserker"], warn: "La sphère noire de la place est Lexaeus, un boss secret. Trop fort pour l'instant." }],
    ["La gare", "Tu reçois la fusion Souvenance et la Keyblade Tendre promesse.", { id: "s13-1", g: ["f-sou", "k-tendre"] }],
    ["Ramasser les pièces de la ville", "Trois sont faciles : une sur la Place de la gare, deux sur les toits du Circuit du tram, en montant sur le tram.", { id: "s13-2", cap: ["pieces"] }]] },
  { tip: "La Forteresse est attaquée : les vraies réponses commencent.", l: [
    ["Rejoindre la maison de Merlin", "Parle à Picsou au Centre-ville, puis à Cid. Il t'envoie au bureau d'Ansem.", { id: "s14-0", cap: ["attaque"] }],
    ["Atteindre la Poterne", "Passe les Fortifications (une pièce de puzzle dans les escaliers) et le Chantier. À la Poterne : la Carte, une pièce en bas de l'escalier et un Bonus PC.", { id: "s14-1" }],
    ["Traverser les Couloirs", "Au premier embranchement, à gauche : Cristal noir. Au bout du couloir : Cristal de mithril. Traverse la grande salle, et prends l'ouest pour un Bonus PC avant d'aller au sud.", { id: "s14-2" }],
    ["Le bureau d'Ansem", "Le coffre près de l'ordinateur contient la Formule de compétences. Examine l'ordinateur : tu es aspiré à l'intérieur.", { id: "s14-3", g: ["r-comp"] }]] },
  { tip: "Le monde numérique. Une jauge spéciale s'y remplit avec les orbes noires : pleine, elle donne « Geler ».", l: [
    ["Sortir de la cellule", "Frappe la porte pour remplir la jauge, puis choisis « Geler ». Tron rejoint l'équipe. Prends la Carte et le Cristal de mithril.", { id: "s15-0" }],
    ["Rallumer le cœur énergétique", "Monte par les marches extérieures du Canyon (Cristal noir, Gemme de mithril, une pièce de puzzle). Sur la console, suis des yeux le cube rouge, puis frappe-le quand l'anneau s'arrête.", { id: "s15-1", cap: ["cube1", "cube2"] }],
    ["Retour au laboratoire", "Examine le mur sous le tableau, puis parle au Roi : tu gagnes la fusion Maîtrise. Le coffre du couloir contient le Pendentif ukulélé, qui appelle Stitch.", { id: "s15-2", g: ["f-mai", "i-stitch"] }],
    ["La course de Light Cycle", "Tourne avec L1 et R1, brise la garde avec ▢, frappe avec ✕. Bats cinq motos, puis trouve la sortie. Plusieurs essais sont normaux.", { id: "s15-3", cap: ["moto1", "moto2"] }],
    ["L'espace de données", "Deux minutes pour geler trois moniteurs. Bats les Sans-cœur pour remplir la jauge entre chaque.", { id: "s15-4" }],
    ["Le Programme belliqueux", "Dans la Tour E/S, prends d'abord la Ceinture Gaia et la Carte, à la salle de transmission. Le boss t'attend en ressortant. Tu reçois une jauge de Flux et la Keyblade Debugger photon.", { id: "s15-5", b: "hostile", g: ["k-debug", "t-gaia"] }]] },
  { tip: "La grande bataille. Prépare des Potions et un bon stock de magie.", l: [
    ["Quitter le bureau d'Ansem", "Examine l'ordinateur, écoute le Roi, puis repars par la Poterne. Bats les Simili du Chantier et continue vers les Fortifications.", { id: "s16-0" }],
    ["Demyx, pour de bon", "Refuse d'écouter Mickey et continue tout droit jusqu'aux portes du château. Tu gagnes Glacier +.", { id: "s16-1", b: "demyx2", g: ["m-gla2"] }],
    ["Se battre avec les amis de Léon", "Quatre petits combats avec Youfie, Léon, Tifa et Cloud. Au Couloir de cristal, tu gagnes Soin +. Ouvre les quatre coffres : Carte, Pages déchirées, Bonus PC et Cristal de fougue.", { id: "s16-2", g: ["m-soi2", "pg3"], warn: "Garde ce Cristal de fougue : il divise par deux ce que demande une synthèse. Il servira pour Ultima." }],
    ["Mille Sans-cœur", "Seul au Grand vallon. Sauvegarde, puis enchaîne les commandes de réaction.", { id: "s16-3", b: "mille", g: ["rap1"] }],
    ["Ramasser les récompenses", "Retourne en ville. Le Chantier cache la Formule lunaire et un Bonus PC. À la Poterne, parle à Yuna, puis ouvre le coffre : Keyblade Albatros.", { id: "s16-4", g: ["r-lune", "k-alb"] }]] },
  { tip: "La seconde moitié : chaque monde se revisite. Repasse sur les points de sauvegarde pour les réactiver.", l: [
    ["Suivre l'homme en noir", "Mulan t'accompagne jusqu'au sommet.", { id: "s17-0", b: "inconnu" }],
    ["Entrer dans le palais", "Redescends : un énorme Sans-cœur file vers la capitale. Bats les Simili devant les portes, puis ceux de la cour.", { id: "s17-1", cap: ["centaurus"] }],
    ["La salle du trône", "Ouvre les huit coffres avant de continuer : Carte, Pages déchirées, Formule souveraine, Bouclier d'ogre, deux Bonus PC et un Orichalque.", { id: "s17-2", g: ["pg4", "r-queen", "a-ogre"] }],
    ["Le Membranator", "Il t'attend au-dessus de la ville. Tu gagnes Foudre +.", { id: "s17-3", b: "membranator", g: ["m-fou2"] }]] },
  { tip: "Une visite courte, avec un des boss les plus durs de l'histoire.", l: [
    ["Parler à la Bête", "Bats les Simili de la Salle de bal, monte à la chambre de la Bête et parle-lui deux fois. Tu reçois la Keyblade Rose de combat.", { id: "s18-0", g: ["k-rose"], warn: "La sphère noire de la chambre est Marluxia, un boss secret. Laisse-la pour plus tard." }],
    ["Xaldin", "Bats les Simili du Grand hall, traverse la cour jusqu'au pont. Tu gagnes Miroir + et un rapport.", { id: "s18-1", b: "xaldin", g: ["m-mir2", "rap4"], warn: "Évite les fusions : contre l'Organisation, tu risques plus souvent la Non-forme. Remplis tes objets de Potions + et d'Éthers." }]] },
  { tip: "Toujours sous la lune, avec un boss à battre deux fois.", l: [
    ["Sauver Jack au port", "Bats les pirates, puis embarque sur le Black Pearl jusqu'à l'Île de la Muerta. Will est inconscient.", { id: "s19-0" }],
    ["Le Fossoyeur, premier combat", "Sur l'Intercepteur. Il craint Glacier.", { id: "s19-1", b: "foss1" }],
    ["Le Cimetière d'épaves", "Prends le Pendentif plume dans la cale : c'est Peter Pan. L'Allée de débris cache la Formule royale. À la Forteresse de débris : l'Astéroïde (sceptre), un Orichalque et deux pièces, dont une sous la grosse ancre à frapper.", { id: "s19-2", g: ["i-peter", "r-king", "a-aste"] }],
    ["Retrouver les quatre médailles", "Chacune est gardée par un Joueur, un Simili aux dés. Bats-le avant la fin du temps : Allée de débris (2 min), Poudrière (2 min), Salle du clair de lune (3 min), salle du trésor (90 s).", { id: "s19-3", warn: "À la Forteresse de débris, battre le Joueur du bas en 30 s te donne une médaille d'avance." }],
    ["Le Fossoyeur, second combat", "Au port. Tu gagnes Aimant + et un rapport.", { id: "s19-4", b: "foss2", g: ["m-aim2", "rap6"] }]] },
  { tip: "Hercule est au bout de ses forces.", l: [
    ["Le tournoi d'Hadès", "Parle à Peine aux Enfers. Deux combats avec Hercule, puis suis Auron dans la caverne.", { id: "s20-0" }],
    ["La statuette d'Auron", "Elle est dans l'antre d'Hadès, gardée par des Simili. Reviens à la barque et parle à Peine pour rejoindre l'arène.", { id: "s20-1" }],
    ["Hadès", "Tu reçois la Keyblade Âme de gardien, et la Coupe Titan s'ouvre.", { id: "s20-2", b: "hades", g: ["k-ame"] }]] },
  { tip: "Beaucoup de tapis volant.", l: [
    ["La trahison du marchand", "Entre dans la boutique, puis sors de la ville : le Génie t'ouvre la route des Ruines ensevelies.", { id: "s21-0", warn: "La sphère noire de la boutique est Vexen, un boss secret." }],
    ["Suivre l'ombre de Jafar", "En tapis, colle à l'ombre et frappe-la dès qu'elle prépare une attaque. Trois pièces de puzzle sont en chemin : deux sous les arches, une dans le passage étroit devant la tour rouge.", { id: "s21-1" }],
    ["Les trois interrupteurs", "Brasier sous le pont, au milieu des orbes rouges. Glacier sous l'arche abîmée, quand les orbes s'alignent. Foudre en haut de la tour de gauche, quand elles forment une colonne. Tu as ensuite 30 s pour passer la porte.", { id: "s21-2", warn: "Active en dernier l'interrupteur le plus proche de la tour rouge." }],
    ["La tour et la fuite", "Prends les Pages déchirées et la Carte dans la Salle dévastée. Iago touche un levier : le tapis fonce, bats ce qui te barre la route.", { id: "s21-3", g: ["pg5"] }],
    ["Jafar", "Fais tes achats au marchand, puis avance dans la ruelle. Tu gagnes Brasier X et la Keyblade Lampe magique.", { id: "s21-4", b: "jafar", g: ["m-bra3", "k-lampe"] }]] },
  { tip: "Quelqu'un vole les cadeaux.", l: [
    ["Mener l'enquête", "Retrouve Jack dans la Forêt, passe chez le Père Noël, puis suis le bruit jusqu'à l'usine. Deux pièces de puzzle sont au Centre de tri ; l'une des deux demande un skateboard ou Super saut niveau 2.", { id: "s22-0" }],
    ["Attraper Am, Stram et Gram", "Vide leur vie, puis envoie une boîte sur chacun avec △. Prends-les à peu près en même temps : un garnement laissé seul s'échappe.", { id: "s22-1" }],
    ["Les cadeaux volés", "Place de la guillotine, bats les Sans-cœur qui portent un paquet (une bulle l'indique), et récupères-en quatre.", { id: "s22-2" }],
    ["Emballer des cadeaux", "Salle d'emballage : tire les jouets dans les boîtes, les grosses d'abord. △ recharge. Un tir étourdit Am, Stram et Gram.", { id: "s22-3" }],
    ["L'Expérience", "Le vrai voleur. Tu reçois la Keyblade Citrouille de Noël.", { id: "s22-4", b: "experience", g: ["k-citr"] }]] },
  { tip: "Accessible quand Agrabah et la Ville d'Halloween sont terminées.", l: [
    ["Le fantôme de Scar", "Parle à Simba dans sa tanière, puis à Rafiki, puis va au Cimetière des éléphants.", { id: "s23-0", b: "hyenes2" }],
    ["Redonner courage à Simba", "Retrouve-le à l'Oasis. De retour au Rocher du Lion, bats le géant avec lui, sauvegarde chez Rafiki et descends dans la savane.", { id: "s23-1" }],
    ["Le Duo sismique", "Tu gagnes Foudre X, la magie la plus utile de la fin du jeu.", { id: "s23-2", b: "duo", g: ["m-fou3"] }]] },
  { tip: "Un simple passage avant Space Paranoids.", l: [
    ["Défendre la ville", "Bats les Sans-cœur numériques devant chez Merlin et écoute Cid, Merlin et Youfie.", { id: "s24-0" }],
    ["Le bureau d'Ansem", "Tu reçois la Keyblade Lion assoupi. La porte du bureau s'ouvre : une pièce de puzzle derrière, une autre dans l'Usine de Sans-cœur, et la Chaîne cosmique dans le coffre.", { id: "s24-1", g: ["k-lion", "t-chaine"] }]] },
  { tip: "Le combat contre le maître du système.", l: [
    ["Retrouver Tron", "Choisis « Light Cycle » au terminal. Bats les ennemis, puis traverse le Canyon jusqu'à la salle de transmission.", { id: "s25-0" }],
    ["Le voilier solaire", "Il part de la salle rouge, à l'opposé. Prends la pièce sur la plate-forme jaune avant de le lancer. Bats vite les vagues d'ennemis : coopérations avec Donald et Tron.", { id: "s25-1" }],
    ["Avant le cœur de l'unité centrale", "Quatre coffres sur la passerelle : Amulette cosmique, Orichalque +, Bonus PC et Carte. Sauvegarde.", { id: "s25-2", g: ["t-amul", "o-sp"] }],
    ["Sark et le MCP", "Tu gagnes Miroir X. La Forteresse Oubliée retrouve son vrai nom : le Jardin Radieux.", { id: "s25-3", b: "mcp", g: ["m-mir3"] }]] },
  { tip: "Une route gummi difficile t'y mène : améliore ton vaisseau si tu bloques.", l: [
    ["Fouiller les souterrains", "Depuis la gare, descends au Passage souterrain (porte 5). Le quartier entier est rouvert : Terrasse du Couchant, colline, tunnel. Beaucoup de pièces et d'Orichalque. L'Orichalque + est sur les toits de la Terrasse, en montant sur le tram.", { id: "s26-0", g: ["o-cr"], cap: ["pieces"] }],
    ["La bataille du manoir", "Passage souterrain, sortie 4. Une horde de Simili, avec Mickey.", { id: "s26-1", cap: ["stitch"] }],
    ["Le mot de passe", "Fouille le hall, la salle à manger et la bibliothèque, puis descends au sous-sol. À l'ordinateur, Pence te donne la réponse : « glace à l'eau de mer ». La Formule ultime est dans le couloir suivant, une pièce devant la capsule.", { id: "s26-2", g: ["r-ulti"] }],
    ["L'autre Cité et l'Entremonde", "Reviens sauvegarder, touche le faisceau, puis descends dans le sous-sol de l'autre manoir. Tiens bon contre les Simili : Axel arrive. Tu reçois la Keyblade Ignescence et un rapport.", { id: "s26-3", g: ["k-ign", "rap10"], warn: "La sphère mène tout droit vers la fin du jeu. Tu peux toujours revenir en arrière par l'atlas, une fois à Illusiopolis." }]] },
  { tip: "Le dernier monde. Il contient les boss les plus durs : fais le plein d'Élixirs et de Potions +.", l: [
    ["Les rues sombres", "Avance dans les ruelles : Orichalque, Bonus PC, matériaux. Tu es seul pour le prochain combat.", { id: "s27-0" }],
    ["Roxas", "Au pied de la Tour du Souvenir. Tu reçois Deux pour un et la fusion Suprême devient possible.", { id: "s27-1", b: "roxas", g: ["k-deux", "rap8"] }],
    ["Monter dans la citadelle", "Prends l'Orichalque + et la Carte au Précipice du Désespoir. Les Simili d'ici sont parfaits pour monter la fusion Suprême. Dans le Hall des mélodies creuses, prends la Ceinture cosmique et sauvegarde.", { id: "s27-2", g: ["o-il", "t-ceint"] }],
    ["Xigbar", "En haut des escaliers. Tu reçois un rapport et la Keyblade Souvenir perdu, sur la Passerelle du Néant.", { id: "s27-3", b: "xigbar", g: ["rap3", "k-perdu"] }],
    ["Luxord", "Dans la Preuve d'existence, touche la stèle n° 10. Tu gagnes Aimant X.", { id: "s27-4", b: "luxord", g: ["m-aim3", "rap9"] }],
    ["Saïx", "La stèle n° 7. Riku rejoint l'équipe.", { id: "s27-5", b: "saix", g: ["rap11", "rap12"] }],
    ["Grimper au sommet", "Un coffre par plate-forme : Orichalque, Bonus PC, Cristal de mithril. Les chemins invisibles se voient sur la carte. Sauvegarde.", { id: "s27-6" }],
    ["Xemnas, au sommet de la citadelle", "Après lui, la sauvegarde permet de repartir finir les quêtes.", { id: "s27-7", b: "xemnas1", g: ["rap13"], warn: "Avant de passer la porte finale, c'est le bon moment pour les coupes, les fusions et les pièces de puzzle : la suite est un long enchaînement sans vraie pause." }],
    ["L'affrontement final", "Bâtiments, réacteurs, cœur énergétique, armure, dragon, puis le dernier duel avec Riku. Le jeu te laisse reprendre au dernier combat perdu.", { id: "s27-8", b: "xemnas2", g: ["x-fin"] }]] },
  { tip: "Recharge ta sauvegarde terminée : tu repars avant la fin, avec tout ton équipement.", l: [
    ["Monter les cinq fusions au niveau 7", "Elles donnent toute la mobilité de Sora. Sans elles, ni Caverne du Souvenir, ni la moitié des pièces du puzzle Crépuscule. L'onglet Équiper, partie Fusions, donne la méthode de chacune.", { id: "s28-0" }],
    ["Traverser la Caverne du Souvenir", "L'entrée est un trou dans le mur de la Poterne. Au bout, le Jardin de l'Assemblée ouvre les 13 Répliques.", { id: "s28-1" }],
    ["Obtenir les trois couronnes", "Bronze, argent puis or : la Volonté Persistante, les 13 Répliques et les 13 Bolets, dans l'ordre que tu veux.", { id: "s28-2" }],
    ["Voir le film secret", "Facile : impossible. Normal : Carnet de Jiminy complet et toutes les missions gummi. Expert : Carnet complet. Maître : la couronne d'or.", { id: "s28-3" }],
    ["Connaître l'histoire de Roxas", "Le film 358/2 Days raconte sa vie avant ce jeu. Pas envie de le regarder ? <a href=\"./?film=days\">Lis son résumé</a>, il est fait pour ce moment.", { id: "s28-4" }]] }
];

/* ---------- Boss ------------------------------------------------------------------------------------- */
/* n nom, w monde, st étape, x groupe des combats facultatifs (sil, rep, sec), u comment le lancer, bon bonus de Sora, r récompense, cap captures, s tactique, mk : Mickey peut venir t'aider */
const BOSS = {
  armure: { n: "Armure astrale", w: "cr", st: 0, bon: "HP +5, Parade", cap: ["armure1", "armure2"], s: ["Au début, tu es immobilisé : appuie sur △ à chaque bouton vert.", "Quand elle tombe, frappe la tête. Saute pour éviter ses bras.", "Les lianes blanches se saisissent avec △ et t'amènent à la tête. Évite les noires.", "Bats les petites créatures quand il te manque de la vie : elles laissent des orbes vertes."] },
  axel1: { n: "Axel, 4e jour", w: "cr", st: 0, bon: "Scan", cap: ["axel1"], s: ["Il a très peu de vie : quelques combos suffisent.", "Frappe quand il fait tournoyer ses disques, puis recule.", "Quand ses disques s'enflamment, leur portée augmente. Parade ne l'arrête pas : esquive."] },
  axel2: { n: "Axel, 6e jour", w: "cr", st: 0, bon: "HP +5", cap: ["axel2", "axel3"], s: ["Un mur de flammes entoure la salle : reste au centre.", "Appuie sur △ (« Transcendance », puis « Extincteur ») pour éteindre le sol et le paralyser.", "Enchaîne alors un combo complet au sol, puis en l'air : tes deux Keyblades font fondre sa vie."] },
  shanyu: { n: "Shan Yu", w: "dr", st: 3, mk: 1, bon: "HP +5, Cyclone", r: "Keyblade Dragon tapi", cap: ["portes", "shanyu"], s: ["Une jauge « Portes » remplace le moral : si elle est vide, c'est perdu. Les orbes des ennemis la remontent.", "Lance « Fusée rouge » dès que ses Sans-cœur approchent, puis occupe-toi de lui. Ignore le faucon.", "Parer son épée peut lancer un duel : martèle △.", "Entouré d'une aura noire, il est invincible : fuis en cercle et attends la fin."] },
  duetto: { n: "Duetto et la Fleur de brume", w: "be", st: 4, mk: 1, bon: "Frappe ascendante", cap: ["duetto"], s: ["Attire les petits Sans-cœur loin de la porte et bats-les.", "Vide la vie de la porte, puis appuie sur △ (« Expulser »).", "Le vrai ennemi est dehors et très rapide : verrouille-le, passe en Vaillance et frappe sans arrêt.", "S'il retourne dans la porte, recommence."] },
  bete: { n: "La Bête", w: "be", st: 4, bon: "Un emplacement d'armure", cap: ["bete"], s: ["Reste près de Big Ben : « Réveille-toi » immobilise la Bête.", "Frappe pendant qu'elle est sonnée, recule dès qu'elle bouge.", "Quand « Charger » apparaît, martèle △ : c'est ce qui finit le combat."] },
  maillon: { n: "Maillon ténébreux", w: "be", st: 4, mk: 1, cap: ["maillon1", "maillon2"], s: ["Il se cache dans le décor. Repère l'endroit qui bouge et frappe-le.", "Fenêtres : lasers droit devant. Piliers : ils frappent le sol. Lustre : il tourne en tirant.", "Une lueur sous tes pieds annonce une attaque du sol : saute.", "Quand l'objet n'a plus de vie, « Expulser » le fait sortir. Répète."] },
  nervure: { n: "Nervure", w: "be", st: 4, mk: 1, bon: "HP +5, Riposte", r: "Magie Soin", cap: [], s: ["Verrouille-le (R1) tout de suite : il devient invisible.", "Quand il te saisit et tournoie, appuie sur △ (« Lance-pierre »).", "Après quelques coups, trois commandes s'enchaînent : « Bondir », « Saisir », « Centrifugeuse ».", "Lance la coopération avec la Bête dès que tes MP sont pleins.", "Ne reste pas sous lui quand il s'accroche au lustre."] },
  cerbere: { n: "Cerbère", w: "co", st: 6, mk: 1, bon: "Contre-garde", cap: ["cerbere1", "cerbere2"], s: ["Frappe les têtes à la Keyblade : la magie l'abîme peu.", "Quand il bondit, éloigne-toi loin : l'atterrissage envoie une onde de choc.", "S'il t'enserre avec deux têtes, « Esquiver », « Sauter » puis « À la niche » l'étourdissent. C'est ta plus grosse ouverture.", "La coopération avec Auron est très forte. Parade renvoie ses boules d'énergie."] },
  demyx1: { n: "Demyx aux Enfers", w: "co", st: 6, bon: "HP +5", r: "Pierre de l'Olympe", cap: ["demyx1"], s: ["Il ne se bat pas : il faut détruire 100 clones d'eau en 80 secondes.", "Appuie sur △ (« Contre-danse ») dès que possible : le clone tournoie et balaie les autres.", "Vise toujours le groupe le plus serré."] },
  patenfers: { n: "Pat aux Enfers", w: "co", st: 6, bon: "Trinité", cap: ["pat1", "pat2"], s: ["Première partie : éloigne les Sans-cœur de Mégara jusqu'à l'arrivée d'Hercule.", "Parade renvoie sa bombe roulante. Saute quand il frappe le sol.", "Ensuite, tu as deux minutes. « Flipper » brise son bouclier : enchaîne juste après.", "Reste près d'Hercule : « Écran » te protège."] },
  hydre: { n: "L'Hydre", w: "co", st: 6, mk: 1, bon: "HP +5", r: "Magie Foudre, Keyblade Emblème de héros", cap: ["hydre1", "hydre2"], s: ["Une tête : évite la queue en sautant, frappe la tête, puis « Vaincre ».", "Trois têtes : mets-en une à terre, monte sur son dos et appelle Phil (« Philaction »). Jette la jarre pour tout paralyser, puis « Vaincre ».", "Dernière partie : quand elle écrase ses têtes au sol, éloigne-toi. « Vol de Pégase » fait d'énormes dégâts.", "Mégara, à droite de l'arène, lance des orbes de vie et de magie."] },
  patcolline: { n: "Pat sur la colline", w: "ri", st: 8, cap: ["patri1"], s: ["Il est lent. Après un combo en l'air, saute : sa chute envoie une onde de choc.", "Quand il court vers toi, « Volte-face » te met dans son dos."] },
  patbateau: { n: "Pat sur le bateau", w: "ri", st: 8, bon: "Moulinets", cap: [], s: ["Renvoie les objets qu'il lance avec △.", "« Attraper » t'accroche à la grue : frappe la cage de la Pierre Angulaire.", "Quand la grue remue, « Cramponner ». Si tu tombes, bats les Sans-cœur, puis raccroche-toi."] },
  patquai: { n: "Les deux Pat", w: "ri", st: 8, bon: "HP +5", r: "Magie Miroir, Keyblade Monochrome, fusion Sagesse", cap: ["patri2"], s: ["Verrouille Pat du présent, celui qui attaque. L'autre est ton allié.", "« Volte-face » quand il charge. Renvoie sa boule d'un coup.", "Le décor change avec sa vie : flammes, tourbillon, canons, puis plates-formes. Au Chantier, « Vrille » te rattrape."] },
  barbossa: { n: "Barbossa", w: "po", st: 9, bon: "Jauge de Flux, Spirale ascensionnelle", r: "Keyblade Gouvernail", cap: ["iguane", "barbossa"], s: ["Si Jack tombe, c'est perdu : soigne-le.", "Un iguane noir cache la lumière. Cherche ses yeux jaunes et bats-le d'abord. Il revient régulièrement.", "Gèle Barbossa avec Glacier, de loin, puis enchaîne à la Keyblade.", "Plus de MP ? Passe en Sagesse : la fusion les remplit."] },
  poussah: { n: "Poussah Volcano et Poussah Blizzaro", w: "ag", st: 10, mk: 1, bon: "Frappe verticale", r: "Pendentif lampe (Génie)", cap: ["blizzaro", "volcano"], s: ["Volcano craint Glacier. Quand il bondit, « Pyro-tir ». Évite les flaques de feu.", "Blizzaro craint Brasier. Quand il inspire, « Givro-tir ».", "Un allié gelé se libère avec Brasier.", "Garde-les au même niveau de vie : les coups en l'un sur l'autre font très mal aux deux."] },
  cage: { n: "L'Automato-cage", w: "ha", st: 11, bon: "Assaut", cap: ["cage1", "cage2"], s: ["Elle avale un garnement avant chaque série d'attaques. Si tu es proche à ce moment, « Ingestion » l'en empêche.", "Am crache du feu : pare ou utilise Miroir.", "Stram vole et tire : place-toi juste dessous.", "Gram mord de près : Parade, puis contre-attaque.", "À la fin, elle avale les trois. La fusion Vaillance t'aide à la rejoindre en hauteur."] },
  oogie: { n: "Oogie Boogie", w: "ha", st: 11, bon: "Un emplacement d'objet", r: "Magie Aimant", cap: ["oogie1", "oogie2"], s: ["Cours sans arrêt : le tapis roulant mène à des pics.", "« Catapulter » envoie les cadeaux sur sa plate-forme. Après quelques paquets, elle s'écroule : frappe-le.", "Quand elle se reforme, le tapis accélère un instant : cours.", "Les sacs violets cachent des Sans-cœur : élimine-les vite."] },
  hyenes1: { n: "Shenzi, Banzaï et Ed", w: "li", st: 12, bon: "HP +5", cap: ["hyenes", "pumbaa"], s: ["C'est la jauge de Timon et Pumbaa qu'il faut surveiller, pas la tienne.", "« Héler » appelle Pumbaa quand tu es loin.", "Encerclé, lance Brasier pour les repousser. Répartis tes coups sur les trois."] },
  scar: { n: "Scar", w: "li", st: 12, bon: "MP +10", r: "Brasier +", cap: ["scar1", "scar2"], s: ["Il est très rapide. Cours avec Aiguillon (▢) dès qu'il charge, entouré de feu ou de foudre.", "Frappe quand il vise Simba, ou juste après une charge manquée.", "Glacier l'arrête. S'il te plaque au sol, appuie sur △.", "Les orbes noires annoncent sa grosse attaque : fuis loin.", "La coopération avec Simba est ta meilleure source de dégâts."] },
  hostile: { n: "Le Programme belliqueux", w: "sp", st: 15, bon: "Jauge de Flux, Onde circulaire", r: "Keyblade Debugger photon", cap: ["hostile1", "hostile2"], s: ["Chaque coup libère des orbes noires. Jauge pleine : « Geler », puis tes meilleures attaques.", "Garde une fusion ou la coopération avec Tron pour ce moment.", "Il se réveille en te repoussant : recule juste avant.", "En fin de combat, il tire en tournant. Glisse-toi sous lui, regagne des orbes et regèle-le."] },
  demyx2: { n: "Demyx", w: "fo", st: 16, bon: "Un emplacement d'armure", r: "Glacier +", cap: ["demyx2", "demyx3"], s: ["Clones d'eau : 50 à détruire en 40 secondes. « Contre-danse » d'abord, puis Brasier ou Foudre sur les restes.", "Juste après, il est sonné : c'est ta meilleure ouverture.", "Quand il avance en jouant, « Vedettournement » le contre. Manqué, tu es projeté.", "Boules d'eau : cours sur le côté. Colonnes d'eau : approche ou éloigne-toi, jamais entre les deux.", "Vers la fin, 10 clones en 10 secondes : garde tes MP pour eux."] },
  mille: { n: "Les mille Sans-cœur", w: "fo", st: 16, bon: "Estocade", cap: ["mille1", "mille2"], s: ["Pas de limite de temps : reste calme.", "Carapaçons : « Soleil levant », puis martèle △ pour balayer la foule.", "Androïdes dorés : « Saisir », puis « Balayage laser ».", "C'est rejouable, et parfait pour monter Vaillance et Souvenance."] },
  inconnu: { n: "Le mystérieux inconnu", w: "dr", st: 17, bon: "", cap: [], s: ["Tu es seul. Ignore les Hélicopiafs.", "Il attaque peu : laisse-le finir ses trois coups, puis frappe.", "Saute quand il retombe : son atterrissage envoie une onde."] },
  membranator: { n: "Le Membranator", w: "dr", st: 17, mk: 1, bon: "", r: "Foudre +", cap: ["memb1", "memb2"], s: ["Quand il plane bas, place-toi devant lui : « Glissade », puis « Projection » l'assomment ou te mettent sur son dos.", "Sur le dos, frappe les deux cornes. Les briser le fait s'écraser au sol.", "Si tu tombes, les tourbillons te remontent.", "Éclairs et rayons : Miroir. Deux murs électriques : reste au milieu et évite le rayon."] },
  xaldin: { n: "Xaldin", w: "be", st: 18, mk: 1, bon: "HP +5", r: "Miroir +", cap: ["xaldin1", "xaldin2"], s: ["Son vent te blesse au contact : n'attaque pas au hasard.", "Chaque fois qu'il frappe, un △ apparaît. Il stocke un « Sauter », neuf au maximum.", "Lance « Sauter » (à la place d'Attaquer) : gros dégâts, et tu es intouchable.", "Une fois son vent tombé, enchaîne à la Keyblade.", "Sous la moitié de sa vie, il monte sur un dragon et balaie le pont : Miroir, « Sauter » ou une coopération."] },
  foss1: { n: "Le Fossoyeur, 1er combat", w: "po", st: 19, mk: 1, bon: "Frappe horizontale", cap: [], s: ["Il craint beaucoup Glacier.", "Il tournoie avec sa faux : recule, puis reviens."] },
  foss2: { n: "Le Fossoyeur, 2nd combat", w: "po", st: 19, bon: "", r: "Aimant +", cap: ["foss1", "foss2"], s: ["Tant que les 882 pièces ne sont pas dans le coffre, il est intouchable.", "Glacier et Foudre lui font lâcher des pièces. Ramasse-les et passe près du coffre.", "Quand il vient aspirer le coffre, « Antivol ».", "Coffre plein : attaque à fond. Il s'enfuit et recommence, répète."] },
  hades: { n: "Hadès", w: "co", st: 20, bon: "HP +5, Magnétisme", r: "Keyblade Âme de gardien", cap: ["hades1", "hades2"], s: ["Rouge, il est invincible. Bleu, il est vulnérable.", "Hercule fait apparaître des sphères d'énergie : △ les envoie sur Hadès pour le faire passer au bleu.", "Quand il met le feu à toute l'arène, reste près d'Hercule : il peut te protéger.", "Miroir contre les grosses boules de feu."] },
  jafar: { n: "Jafar", w: "ag", st: 21, bon: "", r: "Brasier X, Keyblade Lampe magique", cap: ["jafar1", "jafar2"], s: ["Tu combats en tapis volant. Verrouille le ventre et vide sa jauge.", "« Ficeler », puis « Toupie » : il bascule. Frappe la tête.", "Recule dès qu'il se redresse.", "Miroir renvoie les morceaux de tour. Ne reste jamais immobile, ses boules de feu te suivent.", "Quand le ciel s'assombrit, évite les débris et reviens vers le palais."] },
  experience: { n: "L'Expérience", w: "ha", st: 22, bon: "HP +5", r: "Keyblade Citrouille de Noël", cap: ["exp1", "exp2"], s: ["Vise le torse. Après quelques coups, il se sépare en morceaux.", "Quand le torse tourne, « Projeter » le lance sur un bras ou la tête.", "Fusion Maîtrise et coopérations font le reste.", "Sa tornade t'attire avant trois lasers : Miroir."] },
  hyenes2: { n: "Les hyènes, 2nd combat", w: "li", st: 23, bon: "Un emplacement d'objet", cap: ["hyenes"], s: ["Elles fuient dans tout le cimetière. Coupe-leur la route dans les virages.", "Aimant + les regroupe : frappe les trois ensemble."] },
  duo: { n: "Le Duo sismique", w: "li", st: 23, bon: "HP +5", r: "Foudre X", cap: ["duo1", "duo2"], s: ["Au départ, martèle △ pour ne pas être piétiné.", "Sonné, il baisse la tête : frappe.", "Quand il charge, cours vers lui et appuie sur △ (« Bondir ») pour monter dessus.", "En haut, attaque verrouillé et lance la coopération avec Simba. Attention aux éclairs et aux poings."] },
  mcp: { n: "Sark et le MCP", w: "sp", st: 25, bon: "HP +5", r: "Miroir X", cap: ["mcp1", "mcp2"], s: ["Bats Sark d'abord : les jambes, puis la tête. Renvoie son disque avec △.", "Quand l'anneau autour du MCP s'arrête, détruis-le.", "Avec Tron à côté, « Effacer » et martèle △. Arrête quand l'anneau tremble : il va tirer.", "Trois ou quatre « Effacer » suffisent. À la fin, « Escalade », puis « Piqué » sur Sark."] },
  roxas: { n: "Roxas", w: "il", st: 27, bon: "HP +5, Maître des combos", r: "Keyblade Deux pour un", cap: ["roxas1", "roxas2"], s: ["Tu es seul, et il est rapide. Pare ou utilise Miroir, puis contre-attaque.", "Quand il fonce au ralenti, △ lui prend ses Keyblades : c'est le moment d'attaquer.", "Orbes de lumière : roule vers le bord et continue de bouger.", "Souvenance soigne tout et finit bien le combat."] },
  xigbar: { n: "Xigbar", w: "il", st: 27, bon: "MP +10", r: "Keyblade Souvenir perdu", cap: ["xigbar1", "xigbar2"], s: ["Il te vise au début : cours, puis △ quand le viseur jaunit.", "Parade ou Miroir renvoie ses tirs. Quatre tirs renvoyés l'étourdissent.", "Il recharge après trois séries : c'est l'ouverture.", "Le sol change de forme : un combo le remet normal.", "Attaque ultime : va dans un coin et fais le tour de l'arène en courant."] },
  luxord: { n: "Luxord", w: "il", st: 27, bon: "HP +5", r: "Aimant X", cap: ["luxord1", "luxord2"], s: ["Ce n'est pas la vie qui compte, c'est le temps : vide sa jauge avant la tienne.", "Quand le jeu te défie, appuie seulement sur les ◯. Un ✗ te change en dé ou en carte.", "Changé en dé, fuis jusqu'au retour à la normale.", "Il se cache dans une carte : « Retourner » le révèle."] },
  saix: { n: "Saïx", w: "il", st: 27, bon: "HP +5", cap: ["saix1", "saix2"], s: ["Sa jauge de furie le rend intouchable. Attends, ou calme-le.", "Il laisse tomber des claymores : ramasse-en une avec △, puis « Éclipse » et « Tempête Magna ».", "Pendant la furie, cours et plane. Saute les ondes de choc.", "Calmé, il laisse une longue ouverture : fusion et combo complet."] },
  xemnas1: { n: "Xemnas, au sommet", w: "il", st: 27, bon: "HP +5, MP +5", cap: ["xemnas1", "xemnas2"], s: ["Cours au pied de la tour et appuie sur △ (« Affronter »).", "Sur la façade, trois commandes : « Repousser », « Riposte », « Assommer ». La dernière est courte et fait le plus mal.", "Au sol, pare ses sabres et frappe dès que sa barrière tombe."] },
  xemnas2: { n: "Xemnas, derniers combats", w: "il", st: 27, mk: 1, bon: "", cap: ["dragon1", "dragon2", "fin1", "fin2"], s: ["Armure : saute quand il prépare sa lame, ne touche pas la barrière.", "Dragon : ▢ et ○ absorbent les lasers ; jauge pleine, △ tire le grand rayon. Aucun soin possible.", "Seconde armure : si tu es projeté hors de l'arène, reviens en planant.", "Dernier duel : Miroir et Parade d'abord, attaque ensuite. Quand Sora est pris, tu joues Riku : cours le délivrer avec △.", "Les lasers de la fin : alterne ✕ et △ aussi vite que possible."] },
  /* Silhouettes Spectrales */
  zexion: { n: "Zexion", w: "co", st: 6, x: "sil", u: "Sphère noire marquée d'un livre, à la Caverne du Trépas, tréfonds.", bon: "Un emplacement d'objet", r: "Formule sombre, Illusion perdue", cap: ["zexion1", "zexion2"], s: ["Il aspire Donald et Dingo dans des livres : frappe ces livres pour les libérer.", "Enfermé à ton tour, cherche le livre à l'aura rouge, frappe-le, puis « Dissiper ».", "Un mauvais livre dérègle ton menu : △ pour le remettre en ordre.", "Les cercles de feu : roule du bon côté quand le blanc rejoint le bleu."] },
  larxene: { n: "Larxene", w: "po", st: 9, x: "sil", u: "Sphère noire sur la falaise de l'Île de la Muerta, après l'épreuve des barils.", bon: "MP +10", r: "Formule isolante, Illusion perdue", cap: ["larxene1", "larxene2"], s: ["Équipe tout ce qui protège de la foudre.", "Elle se dédouble : pare la première charge, frappe une copie, et réunis-les avec △.", "Miroir arrête presque tout ce qu'elle lance.", "Vers la fin, reste en l'air ou enchaîne Miroir."] },
  lexaeus: { n: "Lexaeus", w: "cr", st: 13, x: "sil", u: "Sphère noire de la Place des fêtes, après les Simili de la 2e visite.", bon: "Un emplacement d'accessoire", r: "Formule de puissance, Illusion perdue", cap: ["lexaeus1", "lexaeus2"], s: ["Un chiffre en haut mesure sa puissance. Plus il monte, plus il frappe fort.", "Pare son coup simple de tomahawk : △ apparaît et coupe sa montée en puissance.", "Au-delà de 60 000, il disparaît puis déclenche un séisme : pare son arrivée, puis double saute."] },
  marluxia: { n: "Marluxia", w: "be", st: 18, x: "sil", u: "Sphère noire de la chambre de la Bête, à la 2e visite.", bon: "Une jauge de Flux", r: "Formule de pérennité, Illusion perdue", cap: ["marluxia1", "marluxia2"], s: ["Un compteur au-dessus de toi baisse à chaque coup reçu. À zéro, c'est perdu, même avec toute ta vie.", "Pare ses combos, puis △ : tu peux lui faire mal ou regagner des points.", "Il se téléporte : attends une seconde, puis Parade.", "Trous noirs et ronces : plane. Attaque ultime : Miroir en boucle."] },
  vexen: { n: "Vexen", w: "ag", st: 21, x: "sil", u: "Sphère noire dans la boutique du marchand, à la 2e visite.", bon: "Un emplacement d'armure", r: "Formule d'élucidation, Illusion perdue", cap: ["vexen1", "vexen2"], s: ["Un cercle te suit et récolte tes données. Plein, il crée un clone de toi : reste en mouvement.", "Brise son bouclier avec des fins de combo, puis frappe avant qu'il ne revienne.", "Pris dans la glace, martèle △.", "Brasier est ta meilleure magie ici."] },
  /* Boss secrets */
  sephiroth: { n: "Sephiroth", w: "fo", st: 25, x: "sec", u: "Au Précipice des Ténèbres, après le Grand vallon, une fois la Forteresse redevenue le Jardin Radieux. Niveau 70 conseillé.", bon: "Une jauge de Flux", r: "La rencontre avec Cloud, puis Fenrir", cap: ["seph1", "seph2", "seph3", "seph4"], s: ["Tu es seul, sans fusion. Active Dernière chance, Dernières forces, Pirouette, Parade et Riposte.", "Dès la première seconde, appuie sur △ pour parer son éclair.", "Ses sept coups se parent un par un. Sinon, double saute et plane.", "Quand il réapparaît derrière toi, laisse-toi projeter, puis ▢ (« Riposte »).", "Il s'élève au loin : rejoins-le vite, sinon ta vie et tes MP tombent à 1. Garde un Élixir.", "Vers la fin, colonnes de feu et météores : plane et cours. Seule une fin de combo peut l'achever."] },
  volonte: { n: "La Volonté Persistante", w: "di", st: 28, x: "sec", u: "Finis tous les mondes, Rêves Bleus et Atlantica compris, puis le jeu. Un portail s'ouvre dans le Hall de la Pierre Angulaire.", bon: "Une jauge de Flux", r: "Preuve de connexion (une couronne), Illusion manifeste", cap: ["terra1", "terra2", "terra3", "terra4"], s: ["Le combat le plus dur du jeu. Viens niveau 99, fusions au maximum. Raccourcis : Soin X, Miroir X, Foudre X, Éther.", "Attends la fin de ses enchaînements, place un combo de trois coups, puis reprends ta garde.", "Fouet : Miroir et reste près de lui. Canon : pare de près. Flèches : roule, puis attaque quand il range l'arc.", "Le sceau orange bloque la Keyblade : libère-toi avec Foudre. Le bleu bloque la magie : frappe.", "Ciel sombre et aura rouge : son attaque ultime. Plane loin, puis Miroir en boucle à la fin."] }
};
/* Les 13 Répliques, au Jardin de l'Assemblée. d = [nom, condition, récompense, conseil] */
const REPLIQUES = [
  ["xemnas", "Xemnas", "Finir le jeu.", "Bonus Attaque", "Mêmes combats qu'à la fin, en plus rapide. Miroir contre les sphères, puis Souvenance. Lasers finaux : alterne ✕ et △."],
  ["xigbar", "Xigbar", "Finir le jeu.", "Bonus Défense", "Renvoie ses tirs deux fois pour le sonner. Attaque ultime : tourne dans le sens des aiguilles d'une montre."],
  ["xaldin", "Xaldin", "Finir le jeu.", "Bonus Défense", "Stocke des « Sauter » comme au pont. Dragon : Miroir, ou le bord de l'arène."],
  ["vexen", "Vexen", "Battre sa silhouette.", "Illusion perdue", "Fusion Suprême et Brasier. Miroir contre ses clones et le givre."],
  ["lexaeus", "Lexaeus", "Battre sa silhouette.", "Illusion perdue", "Sa puissance démarre à 10 000. Reste collé à lui, pare son arrivée, puis double saute pendant le séisme."],
  ["zexion", "Zexion", "Battre sa silhouette.", "Illusion perdue", "Miroir contre les livres. Dans les cercles, reste au centre et roule au dernier moment."],
  ["saix", "Saïx", "Finir le jeu.", "Bonus Défense", "En furie, plane autour de l'arène. Glacier attire son attention, Miroir punit ses charges."],
  ["axel", "Axel", "Finir le jeu.", "Bonus Magie", "Le sol brûle sans arrêt : attaque en l'air et éteins-le avec △. Souvenance te soigne."],
  ["demyx", "Demyx", "Finir le jeu.", "Bonus PC", "Équipe Ignescence et des Éthers. Deux vagues de clones : Sagesse et Brasier en boucle."],
  ["luxord", "Luxord", "Finir le jeu.", "Bonus PC", "Miroir souvent, évite ses défis. À la fin, quatre ◯ à valider : le quatrième se presse quand le ✗ apparaît."],
  ["marluxia", "Marluxia", "Battre sa silhouette.", "Illusion perdue", "Pare la faux, puis △. Trous noirs et ronces : plane autour de lui."],
  ["larxene", "Larxene", "Battre sa silhouette.", "Illusion perdue", "Protections contre la foudre, Miroir, puis fusion Suprême. Frapper une copie la blesse aussi."],
  ["roxas", "Roxas", "Finir le jeu.", "Bonus Magie", "Miroir, un ou deux combos, Miroir. Plane pendant les boules de lumière."]
];

/* ---------- Les 144 pièces de puzzle ------------------------------------------------------------------ */
/* « id | zone | endroit | mobilité demandée | puzzle 1 à 6 | étape » ; l'astuce entre crochets s'affiche à part */
const PUZZLES = [["Éveil", 12, "Bonus PC"], ["Cœur", 12, "Cristal de sérénité"], ["Deux faces", 12, "Formule rare"], ["Bord", 12, "Illusion manifeste"], ["Aube", 48, "Anneau souverain (30 PC !)"], ["Crépuscule", 48, "Ruban jaune, la meilleure armure élémentaire"]];
const PIECES = `
cr1|Rue de la gare|Au-dessus de l'arche qui mène au Circuit du tram. Plane depuis le haut de la rue.|V3|5|13
cr2|Circuit du tram|Sur le rebord du bâtiment central, l'Atelier des Mogs. Monte sur le tram ou prends le skateboard.||5|13
cr3|Circuit du tram|Sur le toit après l'entrée des bois, en suivant les toits verts.||4|13
cr4|Place de la gare|Au coin nord-est, presque au sol.||4|13
cr5|Terrasse du Couchant|Au-dessus de la fontaine murale. Saute depuis le tram.|S2 D1|6|26
cr6|Terrasse du Couchant|Sur le toit d'un bâtiment. Monte sur le tram, puis saute.||6|26
cr7|Colline du Couchant|En l'air, au-dessus du banc du sommet.||6|26
cr8|Colline du Couchant|Près de la rambarde, au sommet.||6|26
cr9|Manoir abandonné, cour|Au-dessus d'un morceau de pilier, à gauche.|S2 D2 V2|6|26
cr10|Manoir, hall|Près du plafond, au-dessus de l'entrée. Plane depuis l'étage.|V3|5|26
cr11|Manoir, hall|Au rez-de-chaussée.||5|26
cr12|Manoir, salon blanc|Sur la grande table.||6|26
cr13|Manoir, salle de contrôle|Dans la Cité virtuelle seulement, une fois passé le faisceau.||5|26
cr14|Manoir, salle de la capsule|Devant la capsule centrale.||5|26
cr15|La Tour, dehors|En hauteur, devant l'entrée. Saute depuis les escaliers.|S2|6|13
cr16|La Tour, vestiaire|Sur le rebord de la fenêtre. Impossible à prendre pendant la première visite.||6|13
cr17|La Tour, vestiaire|Donnée automatiquement dans une scène, après la nouvelle tenue.||1|1
cr18|Tunnel|Au coin nord-ouest, devant la chute d'eau.||6|26
cr19|Passage souterrain|Sur le muret du sud-ouest. Prends de l'élan en skateboard, ou saute.|S1|6|26
cr20|Passage souterrain|Sur le rebord du nord-est.||6|26
fo1|Bureau d'Ansem|Derrière la porte qui mène à l'Usine de Sans-cœur.||6|24
fo2|Poterne|Tout en haut du passage qui tourne autour du pilier.||5|14
fo3|Poterne|Au-dessus de l'entrée des Couloirs.|S2 D1|4|14
fo4|Fortifications|Dans les escaliers.||3|14
fo5|Faubourgs|Sur le rebord au-dessus des escaliers, près des Fortifications.||1|2
fo6|Faubourgs|Au-dessus d'une cheminée, au centre. Grimpe sur le mur d'enceinte, suis-le, puis saute vers le toit.|S2|6|2
fo7|Centre-ville|Au-dessus de la boutique d'objets.|S2|2|2
fo8|Centre-ville|À gauche en arrivant, sur le toit de l'échoppe.||1|2
fo9|Couloirs|Dans le premier couloir à l'ouest, en hauteur. Saute depuis l'escalier.|S2|6|14
fo10|Usine de Sans-cœur|En entrant dans la salle.||5|24
fo11|Maison de Merlin|Au-dessus du lit.||1|2
fo12|Fortifications|Très haut, droit devant en venant des Faubourgs.|D1 V3|6|14
fo13|Caverne, profondeurs|Dans le recoin sous la porte du sud-ouest.|S1 D1|6|16
fo14|Caverne, profondeurs|Sur la deuxième plate-forme, au nord.|S1|6|16
fo15|Caverne, zone minière|Sous la plate-forme la plus haute, au nord-est. Laisse-toi tomber, puis plane.|S1 D1 V1 P2|6|16
fo16|Caverne, zone minière|Au sommet du piston qui monte et descend, au sud-ouest.|S1 D1 P2|6|16
fo17|Caverne, zone minière|Au centre, près de la deuxième soufflerie.|S1 D1 P2|6|16
fo18|Caverne, zone minière|Près de la sortie.|S1 D1 P2|6|16
fo19|Caverne, puits|Au début, derrière la barrière de Sprint.|S1 D1 P2|6|16
fo20|Caverne, puits|Derrière les tuyaux, à la barrière de Double saut.|S1 D1 V3|6|16
fo21|Caverne, puits|Première pièce du grand vol plané.|S1 D1 V3|6|16
fo22|Caverne, puits|Deuxième pièce du grand vol plané.|S1 D1 V3|6|16
fo23|Caverne, puits|Troisième pièce, à l'arrivée du vol.|S1 D1 V3|6|16
be1|Grand hall|Entre les deux piliers de l'entrée. Plane depuis le haut des escaliers.|V2|6|4
be2|Chambre de la Bête|Dans la pièce.||1|4
be3|Hall ouest|En l'air, à droite du grand escalier.|S1 D1|5|4
be4|Aile ouest|En hauteur : grimpe sur le décor.||2|4
be5|Souterrains|Sur le tas de meubles de l'est.||1|4
be6|Souterrains|Au nord-ouest de la salle.||1|4
be7|Passage secret|En haut des marches, près de la sortie.||1|4
be8|Passage secret|Au deuxième virage, dans le coin sud.||1|4
be9|Pont|Au sud du pont.||6|18
co1|Caverne du Trépas, entrée|Flotte près du mur de gauche.||2|6
co2|Abîmes infernaux, entrée|Dès que tu entres : saute dans le vide en frappant.||2|6
co3|Abîmes infernaux, entrée|Derrière le grand pilier du fond. L'escalier de gauche du dédale mène à la corniche d'où l'on saute. Selon d'autres guides, Double saut suffit aussi.|S2|5|6
co4|Salle du sceau|Au sol, dans la salle.||3|6
co5|Caverne du Trépas, galerie|En hauteur, à l'ouest après l'embranchement. Saute du point le plus haut et plane jusqu'à elle. [Les guides citent aussi le skateboard, mais aucun ne dit où en trouver un ici. Ne le cherche pas : attends Vol plané.]|V1|5|6
co6|Abîmes infernaux, dédale|Au-dessus du pilier rocheux du sud-ouest.|S2 D1|5|6
co7|Abîmes infernaux, dédale|Au-dessus du pilier rocheux du nord-est.|S2 D1|5|6
co8|Abîmes infernaux, dédale|Dans le passage du sud.||3|6
co9|Abîmes infernaux, atrium|Sous la pente qui monte.||2|6
ag1|Agrabah|Au-dessus d'un stand au nord, près du palais.||3|10
ag2|Agrabah|Dans un stand du sud-ouest, près du Marché. Détruis-le avec Brasier.||4|10
ag3|Marché|Dans un stand en haut des escaliers. Détruis-le avec Brasier.||4|10
ag4|Marché|Au-dessus de la porte du Mur d'enceinte.|S2|6|10
ag5|Caverne aux Merveilles, entrée|Derrière la Tête de Tigre.||5|10
ag6|Caverne, salle du trésor|Au coin sud-ouest.||5|10
ag7|Caverne, salle du trésor|Au-dessus du tas d'or, à droite de l'entrée.|S3|6|10
ag8|Caverne, Vallée des géants|En bas de la pente. Saute depuis la plate-forme violette.||4|10
ag9|Caverne, salle de l'épreuve|Au-dessus de la dernière plate-forme. [Reste au centre de la quatrième quand elle disparaît, et tombe dessus. Avec Vol plané niveau 3, on y va depuis le point de sauvegarde.]||5|10
ag10|Caverne, salle de l'épreuve|Au-dessus de la deuxième plate-forme, pendant la chute.||5|10
ag11|Caverne, salle de l'épreuve|Au-dessus de la quatrième plate-forme, pendant la chute.||5|10
ag12|Ruines ensevelies|En bas du passage étroit, face à la tour rouge.||5|21
ag13|Ruines ensevelies|Sous la deuxième arche, au centre.||5|21
ag14|Ruines ensevelies|Sous la première arche, près de l'entrée.||6|21
dr1|Campement|À côté du mirador du sud-est. Saute et frappe en l'air.||2|3
dr2|Campement|Très haut, au nord-ouest. Plane depuis la charpente près de la sortie.|D1 V2|6|3
dr3|Sentier|Au-dessus du plus haut rocher, au centre.|S2 D1|4|3
dr4|Village|Sur un toit : saute sur le chariot, à côté du tas de foin. [Prends-la avant d'entrer dans la grotte. Le village brûle juste après, et il faut alors Super saut ou la fusion Vaillance, jusqu'à la fin de la 2e visite.]||2|3
dr5|Village|Au-dessus du tas de foin, au coin sud-est.||1|3
dr6|Village|Au-dessus du clocher. [La fusion Vaillance y arrive dès la première visite.]|S2|5|3
dr7|Ligne de crête|Au nord-est, en hauteur : monte par le petit tourbillon.||1|3
dr8|Ligne de crête|Près de la sortie vers le village.||1|3
dr9|Salle du trône|En hauteur, derrière le pilier du nord-ouest.|S2 D1|5|17
dr10|Salle du trône|En hauteur, derrière le pilier du sud-est.|S3 D1 V3|5|17
re1|Butte aux étoiles|En hauteur, près des arbres du nord-ouest.|D1 V2|5|5|pg5
re2|Maison de Winnie, dehors|Au-dessus de la cheminée.|S2 D1|5|5
re3|Maison de Coco Lapin|Au milieu du champ de choux.||5|5|pg2
re4|Maison de Porcinet|Sur le tronc coupé, au nord.||5|5|pg1
re5|Maison de Maman Gourou|Sur les caisses, à l'est.||5|5|pg3
re6|Grotte hantée|Près de l'eau gelée, au début.||5|5|pg4
li1|Rocher du Lion|Au nord : saute de la falaise.||6|12
li2|Tanière du roi|À l'ouest : saute depuis le rocher en pente.||5|12
li3|Vallée des gnous|Au nord-est, autour d'un rocher avant le désert.||5|12
li4|Vallée des gnous|Sous l'arbre mort du désert.||5|12
li5|Cimetière des éléphants|Au sud-est : cours sur les vertèbres, saute et frappe en l'air.||5|12
li6|Cimetière des éléphants|Au sud du grand crâne.||5|12
li7|Terres arides|Au deuxième virage en venant de la Vallée des gnous.||5|12
li8|Terres arides|Au dernier virage avant la Jungle.||5|12
li9|Jungle|Près de la sortie vers l'Oasis : saute et frappe en l'air.||5|12
li10|Oasis|En hauteur, face à la cascade. [La plus difficile du jeu. Active Maître des combos, donné par Roxas à Illusiopolis, saute de la plate-forme la plus haute et enchaîne les coups pour rester en l'air.]||5|27
at1|Trône de Triton|Derrière le trône, au-dessus des bulles de l'ouest.||4|8|h6
at2|Trône de Triton|Derrière le trône, au-dessus des bulles de l'est.||4|8|h6
at3|Jardin sous-marin|Derrière la colonne rocheuse de l'est.||3|8
di1|Colonnades|Très haut, au-dessus de la porte du Jardin. [La fusion Vaillance y arrive dès la première visite.]|S2|5|7
di2|Jardin|Sur le château végétal, au-dessus de la porte du Hangar.||2|7
di3|Jardin|Au-dessus du trompettiste de l'est.||2|7
di4|Jardin|Au coin nord-ouest : saute depuis le trombone.||3|7
di5|Hangar|En haut d'une arche jaune, près de Tic et Tac. [La fusion Vaillance y arrive dès la première visite.]|S2|3|7
ri1|Embarcadère|Au-dessus de l'arbre, à l'arrivée. [La fusion Vaillance y arrive aussi, une fois les fusions rétablies.]|S2|3|8
ri2|Embarcadère|Entre le ponton et la sortie vers la Rive.||4|8
ri3|Rive|Tout au fond, près de l'écluse.||2|8
po1|Remparts|Près du canon du nord-est.||2|9
po2|Port|Très haut, dans le renfoncement de l'est. Grimpe d'abord sur les caisses.|S3 D1 V3|6|9
po3|Ville|À l'ouest, près des barils.||3|9
po4|Ville|En hauteur, au-dessus de la porte de l'est. [La fusion Vaillance y arrive dès la première visite.]|S2|4|9
po5|Black Pearl|À la poupe, derrière le gouvernail.||5|9
po6|Black Pearl|Très haut, derrière la grande voile. Saute depuis la rambarde de la poupe, vers le mât central.|D2|5|9
po7|Black Pearl, cabine|Sur la table.||5|9
po8|Épaves, cale de l'Intercepteur|Au sol.||6|19
po9|Île de la Muerta, Poudrière|Derrière un tas de barils : fais-les sauter.||2|9
po10|Île de la Muerta, Poudrière|Derrière l'autre tas de barils.||3|9
po11|Épaves, forteresse de débris|Derrière la grosse ancre : frappe l'ancre pour libérer la pièce.||6|19
po12|Épaves, forteresse de débris|À l'étage, dans un trou du mur.||5|19
po13|Épaves, allée de débris|Au centre, sur la plate-forme ronde.||6|19
ha1|Place de la guillotine|En hauteur, au nord. Une bouche d'égout te projette : frappe en l'air.||3|11
ha2|Mont Spirale|Au-dessus du vide. Plane depuis le sommet.|D1 V3|6|11
ha3|Forêt|Derrière l'arbre au sapin.||3|11
ha4|Colline de Noël|Derrière l'arbre à la citrouille.||5|11
ha5|Maison du Père Noël|Sur un meuble, au nord-est.||5|11
ha6|Maison du Père Noël|Sur un meuble, au sud-est.||4|11
ha7|Usine, centre de tri|Au-dessus de la sortie vers la maison.||5|22
ha8|Usine, centre de tri|Sur le mur de briques, près du tapis de l'est. Saute de table en table depuis le haut des escaliers. [Sans Super saut niveau 2, prends un skateboard et enchaîne les figures depuis le haut de la rampe.]|S2|6|22
sp1|Canyon|Au-dessus de l'entrée de la cellule. Plane depuis le haut.|V3|6|15
sp2|Canyon|Sur le rebord du nord, face au téléporteur de la Tour E/S.||5|15
sp3|Voilier solaire|Sur la plate-forme, devant le panneau.||6|25
sp4|Cœur de l'unité centrale|Au nord de la salle, après le boss.||6|25
il1|Tour du Souvenir|En haut des escaliers, au pied de la tour.||6|27
il2|Plate-forme distordue|Devant la sortie vers la Vue du crépuscule.||6|27
il3|Vue du crépuscule|Au-dessus de la porte du bas. Plane depuis le point le plus haut.|V3|6|27
il4|Passerelle du Néant|En hauteur, au-dessus de la porte du bas.|D1 V2|5|27
il5|Preuve d'existence|Devant la sortie vers la Rampe du Néant.||6|27
il6|Passage du Cercle de Vie|Au-dessus de la plate-forme la plus basse. Plane depuis le sommet.|S3 D1 V3|6|27
il7|Passage du Cercle de Vie|Au-dessus de l'avant-dernière plate-forme. Plane depuis le sommet.|S3 D1 V3|6|27`;

/* ---------- Fusions ------------------------------------------------------------------------------------- */
/* [id, nom, étape, obtention, effet, compétence, lettre, comment gagner de l'expérience, XP par niveau 2 à 7, bonus de Sora aux niveaux 4 et 6, méthode rapide] */
const FORMES = [
  ["f-vai", "Vaillance", 1, "Donnée par les Bonnes Fées, à la Tour mystérieuse.", "3 jauges, avec Dingo. Deux Keyblades, très forte de près, sans magie.", "Super saut", "S", "1 point par coup qui touche.", [80, 240, 520, 968, 1528, 2200], "Combo +1", "Frappe des ennemis solides. Les mille Sans-cœur du Grand vallon, ou les Ombres d'Illusiopolis avec un long combo."],
  ["f-sag", "Sagesse", 8, "Rivière intemporelle, après les deux Pat.", "3 jauges, avec Donald. Tirs à distance et magie renforcée.", "Sprint", "P", "1 point par Sans-cœur battu.", [12, 36, 84, 160, 293, 450], "Recharge des MP", "Des Ombres ou des Hélicopiafs en nombre : le sommet de la Terre des Dragons, ou l'entrée d'Illusiopolis."],
  ["f-sou", "Souvenance", 13, "Cité du Crépuscule, 2e visite, avec Tendre promesse.", "4 jauges, seul. Remplit la vie et les MP. Quatre attaques du premier jeu avec L1.", "Roulade", "R", "1 point quand tu vas au bout d'une attaque spéciale (△ à la fin).", [3, 9, 21, 40, 63, 90], "Attraction, Chance", "La plus rapide. Lance une attaque, finis-la avec △, répète. Les mille Sans-cœur sont parfaits."],
  ["f-mai", "Maîtrise", 15, "Donnée par le Roi, au milieu de Space Paranoids.", "4 jauges, avec Donald et Dingo. Combos en l'air et magie puissante.", "Double saut", "D", "1 point par petite orbe de Flux ramassée, 3 par grosse.", [40, 120, 260, 484, 932, 1600], "Booster Combo aérien", "Équipe Lampe magique et Profusion. Détruis les chariots de la Terre des Dragons, bats les Centaurus, ou ramasse les orbes pendant la Coupe Cerbère."],
  ["f-sup", "Suprême", 27, "Au hasard, après Roxas à Illusiopolis.", "5 jauges, avec Donald et Dingo. Les Keyblades frappent toutes seules.", "Vol plané", "V", "1 point par Simili battu.", [12, 36, 84, 160, 293, 450], "Booster Fusion", "Illusiopolis : bats les Simili près d'un point de sauvegarde, touche-le pour recharger, ressors, recommence."]
];
const MOBI = { S: ["Super saut", "f-vai"], P: ["Sprint", "f-sag"], D: ["Double saut", "f-mai"], V: ["Vol plané", "f-sup"] };
const SUPREME = "Équipe Deux pour un, lance une coupe du Colisée et fusionne dès le premier match. Si la fusion Suprême ne sort pas, relance la coupe depuis le menu Pause.";

/* ---------- Tout le reste à trouver ------------------------------------------------------------------------ */
/* [id, type, nom, monde, étape, texte, { by : donné par l'histoire, stat, need : éléments requis }] */
const THINGS = [
  /* Keyblades : stat = force, magie, effet */
  ["k-chaine", "key", "Chaîne royale", "cr", 0, "Ton arme de départ.", { base: 1, stat: "Force 3, magie 1. Dégâts réduits de moitié quand ta vie est basse" }],
  ["k-stella", "key", "Stella", "cr", 1, "", { stat: "Force 3, magie 1. Un coup de plus en l'air" }], ["k-dragon", "key", "Dragon tapi", "dr", 3, "", { stat: "Force 2, magie 2. Rend des MP quand tu es blessé" }],
  ["k-heros", "key", "Emblème de héros", "co", 6, "", { stat: "Force 4, magie 0. Fins de combo aérien plus fortes" }], ["k-mono", "key", "Monochrome", "ri", 8, "", { stat: "Force 3, magie 2. Objets de soin plus efficaces" }],
  ["k-gouv", "key", "Gouvernail", "po", 9, "", { stat: "Force 3, magie 1. Attire les orbes" }], ["k-vie", "key", "Cycle de la vie", "li", 12, "", { stat: "Force 4, magie 1. Les MP reviennent plus vite" }],
  ["k-tendre", "key", "Tendre promesse", "cr", 13, "", { stat: "Force 3, magie 3. Fusions plus longues" }], ["k-debug", "key", "Debugger photon", "sp", 15, "", { stat: "Force 3, magie 2. Foudre plus forte" }],
  ["k-alb", "key", "Albatros", "fo", 16, "", { stat: "Force 2, magie 3. Plus d'expérience quand ta vie est basse" }], ["k-rose", "key", "Rose de combat", "be", 18, "", { stat: "Force 5, magie 0. Un coup de grâce de plus" }],
  ["k-ame", "key", "Âme de gardien", "co", 20, "", { stat: "Force 5, magie 1. Commandes △ plus fortes" }], ["k-lampe", "key", "Lampe magique", "ag", 21, "", { stat: "Force 4, magie 3. Bien plus d'orbes et de munnies" }],
  ["k-citr", "key", "Citrouille de Noël", "ha", 22, "", { stat: "Force 6, magie 1. Fins de combo au sol plus fortes" }], ["k-lion", "key", "Lion assoupi", "fo", 24, "", { stat: "Force 5, magie 3. Un coup de plus au sol" }],
  ["k-ign", "key", "Ignescence", "cr", 26, "", { stat: "Force 4, magie 4. Brasier plus fort" }], ["k-deux", "key", "Deux pour un", "il", 27, "", { stat: "Force 5, magie 4. Aide à obtenir la fusion Suprême, ou la Non-forme" }],
  ["k-perdu", "key", "Souvenir perdu", "il", 27, "", { stat: "Force 6, magie 2. Le Flux se remplit plus vite" }],
  ["k-doux", "key", "Doux souvenir", "re", 5, "Au bout de la Grotte hantée, une fois Winnie retrouvé.", { by: "h4", stat: "Force 0, magie 4. Des orbes de Flux à la place des munnies" }],
  ["k-abime", "key", "Mystérieux abîme", "at", 19, "Donnée à la fin du 4e chant.", { by: "h9", stat: "Force 3, magie 3. Glacier plus fort" }],
  ["k-fatalis", "key", "Fatalis", "co", 27, "Récompense de la Coupe de la Destinée.", { by: "c4", stat: "Force 3, magie 5. Combos sans fin pendant la recharge des MP" }],
  ["k-fenrir", "key", "Fenrir", "fo", 25, "Bats Sephiroth, parle à Cloud sur la place du Jardin Radieux, puis retourne au Précipice des Ténèbres.", { need: ["b-sephiroth"], stat: "Force 7, magie 1. Un coup de moins par combo : les coups de grâce viennent plus vite" }],
  ["k-ultima", "key", "Ultima", "cr", 26, "À créer à l'atelier. Il faut la Formule ultime, 13 Orichalque + (7 avec un Cristal de fougue) et un Mog bien entraîné. Le détail est dans Équiper, Atelier.", { need: ["r-ulti", "o-sp", "o-cr", "o-il", "o-re", "o-at", "o-co", "o-mog"], stat: "Force 6, magie 4. Recharge des MP très rapide" }],
  ["k-fongus", "key", "Treize fongus", "fo", 28, "Récompense des 13 Bolets.", { by: "n13", stat: "Force 5, magie 7. Aucune expérience gagnée" }],
  /* Magies */
  ["m-bra1", "mag", "Brasier", "fo", 2], ["m-bra2", "mag", "Brasier +", "li", 12], ["m-bra3", "mag", "Brasier X", "ag", 21], ["m-gla1", "mag", "Glacier", "fo", 2], ["m-gla2", "mag", "Glacier +", "fo", 16],
  ["m-gla3", "mag", "Glacier X", "at", 23, "Termine les cinq chants d'Atlantica.", { by: "h10" }], ["m-fou1", "mag", "Foudre", "co", 6], ["m-fou2", "mag", "Foudre +", "dr", 17], ["m-fou3", "mag", "Foudre X", "li", 23],
  ["m-soi1", "mag", "Soin", "be", 4], ["m-soi2", "mag", "Soin +", "fo", 16], ["m-soi3", "mag", "Soin X", "re", 5, "Termine le livre de Winnie, sur la Butte aux étoiles.", { by: "h5" }],
  ["m-aim1", "mag", "Aimant", "ha", 11], ["m-aim2", "mag", "Aimant +", "po", 19], ["m-aim3", "mag", "Aimant X", "il", 27], ["m-mir1", "mag", "Miroir", "ri", 8], ["m-mir2", "mag", "Miroir +", "be", 18], ["m-mir3", "mag", "Miroir X", "sp", 25],
  /* Invocations */
  ["i-chicken", "inv", "Chicken Little", "fo", 5, "Tire sur les ennemis et les immobilise."], ["i-genie", "inv", "Le Génie", "ag", 10, "Prend la forme d'une de tes fusions et attaque avec elle."],
  ["i-stitch", "inv", "Stitch", "sp", 15, "Te soigne et remplit tes MP. Le plus utile en fin de jeu."], ["i-peter", "inv", "Peter Pan", "po", 19, "Clochette te soigne et peut te ranimer une fois."],
  /* Pages déchirées */
  ["pg1", "page", "Page 1", "di", 7], ["pg2", "page", "Page 2", "li", 12], ["pg3", "page", "Page 3", "fo", 16], ["pg4", "page", "Page 4", "dr", 17], ["pg5", "page", "Page 5", "ag", 21],
  /* Rapports */
  ["rap1", "rap", "Rapport 1", "fo", 16], ["rap2", "rap", "Rapport 2", "cr", 1], ["rap3", "rap", "Rapport 3", "il", 27], ["rap4", "rap", "Rapport 4", "be", 18], ["rap5", "rap", "Rapport 5", "co", 6], ["rap6", "rap", "Rapport 6", "po", 19],
  ["rap7", "rap", "Rapport 7", "fo", 2], ["rap8", "rap", "Rapport 8", "il", 27], ["rap9", "rap", "Rapport 9", "il", 27], ["rap10", "rap", "Rapport 10", "cr", 26], ["rap11", "rap", "Rapport 11", "il", 27], ["rap12", "rap", "Rapport 12", "il", 27], ["rap13", "rap", "Rapport 13", "il", 27],
  /* Trésors utiles : bonus durables et meilleurs équipements */
  ["t-anneau", "tres", "Anneau de compétences", "cr", 0, "Prologue, 5e jour, Terrasse du Couchant : coffre en hauteur, saute depuis le tram."],
  ["t-att1", "tres", "Bonus Attaque", "co", 6], ["t-strie", "tres", "Anneau strié (4 PC)", "ag", 10], ["t-gaia", "tres", "Ceinture Gaia", "sp", 15], ["t-chaine", "tres", "Chaîne cosmique", "fo", 24], ["t-amul", "tres", "Amulette cosmique (7 PC, force et magie +2)", "sp", 25], ["t-ceint", "tres", "Ceinture cosmique, la meilleure défense", "il", 27],
  ["t-def", "tres", "Bonus Défense", "re", 5, "Coffre devant la maison de Porcinet.", { need: ["pg1"] }], ["t-draw", "tres", "Anneau d'attraction", "re", 5, "Coffre devant la maison de Coco Lapin. Il attire les orbes de loin.", { need: ["#2"] }],
  ["t-mag1", "tres", "Bonus Magie", "re", 5, "Coffre devant la maison de Maman Gourou.", { need: ["#3"] }], ["t-cosm", "tres", "Anneau cosmique (8 PC)", "re", 5, "Coffre de la Butte aux étoiles.", { need: ["#5"] }],
  ["t-att2", "tres", "Bonus Attaque", "ca", 16, "Caverne du Souvenir, gros coffre du puits, après la barrière de Double saut.", { mob: "S3 P3 D3" }], ["t-mag2", "tres", "Bonus Magie", "ca", 16, "Caverne du Souvenir, gros coffre du puits, avant le grand vol plané.", { mob: "S3 P3 D3 V3" }],
  /* Les sept Orichalque +, pour Ultima */
  ["o-sp", "ori", "Orichalque + : Space Paranoids", "sp", 25], ["o-cr", "ori", "Orichalque + : Terrasse du Couchant", "cr", 26], ["o-il", "ori", "Orichalque + : Précipice du Désespoir", "il", 27],
  ["o-re", "ori", "Orichalque + : Butte aux étoiles", "re", 5, "Récompense du dernier jeu de la Forêt.", { by: "h5" }], ["o-at", "ori", "Orichalque + : Atlantica", "at", 23, "Récompense du 5e chant.", { by: "h10" }],
  ["o-co", "ori", "Orichalque + : Coupe de la Destinée", "co", 27, "Récompense de la coupe.", { by: "c4" }], ["o-mog", "ori", "Orichalque + : Atelier des Mogs", "fo", 2, "Donné quand tu as apporté les 60 sortes d'ingrédients, c'est-à-dire toutes celles du jeu. Dépense-les sans crainte : seule la découverte compte. Quitte l'atelier pour recevoir la récompense."],
  /* Formules */
  ["r-recup", "form", "Formule de récupération", "dr", 3], ["r-soin", "form", "Formule de soin", "be", 4], ["r-elixir", "form", "Formule d'élixir", "di", 7], ["r-comp", "form", "Formule de compétences (Bonus PC)", "fo", 14], ["r-lune", "form", "Formule lunaire", "fo", 16],
  ["r-queen", "form", "Formule souveraine (sceptre Save the Queen)", "dr", 17], ["r-king", "form", "Formule royale (bouclier Save the King)", "po", 19], ["r-ulti", "form", "Formule ultime", "cr", 26],
  ["r-def", "form", "Formule de défense", "re", 5, "Dans un coffre de la Grotte hantée.", { need: ["#4"] }], ["r-rub", "form", "Formule rouge (Ruban)", "re", 5, "Dans un coffre de la Butte aux étoiles.", { need: ["#5"] }],
  ["r-rare", "form", "Formule rare (Anneau de fortune)", "", 7, "Termine le puzzle Deux faces dans le Carnet de Jiminy.", { pz: 3 }],
  ["r-zex", "form", "Formule sombre", "co", 6, "", { by: "b-zexion" }], ["r-lar", "form", "Formule isolante", "po", 9, "", { by: "b-larxene" }], ["r-lex", "form", "Formule de puissance (Centurion, force 13)", "cr", 13, "", { by: "b-lexaeus" }], ["r-mar", "form", "Formule de pérennité", "be", 18, "", { by: "b-marluxia" }], ["r-vex", "form", "Formule d'élucidation", "ag", 21, "", { by: "b-vexen" }],
  /* Sceptres et boucliers spéciaux, ceux qui ne s'achètent pas */
  ["a-aste", "arme", "Astéroïde, sceptre", "po", 19], ["a-ogre", "arme", "Bouclier d'ogre", "dr", 17], ["a-dragon", "arme", "Dragon volant, sceptre", "co", 12, "Récompense de la Coupe Cerbère.", { by: "c2" }], ["a-genji", "arme", "Bouclier Genji", "co", 20, "Récompense de la Coupe Titan.", { by: "c3" }],
  ["a-shaman", "arme", "Bâton de Shaman, sceptre", "li", 12, "Laissé parfois par les Shamans."], ["a-shaman2", "arme", "Bâton de Shaman +, sceptre", "ca", 16, "Laissé parfois par les Nécromanciens de la Caverne du Souvenir.", { mob: "S1 D1" }],
  ["a-lance", "arme", "Lance de Simili, sceptre", "il", 27, "Laissée parfois par les Chimères."], ["a-simili", "arme", "Bouclier de Simili", "il", 27, "Laissé parfois par les Joueurs."], ["a-aka", "arme", "Recueil akashic, bouclier", "fo", 14, "Laissé parfois par les Bouquinistes. Une version + existe, plus rare."],
  ["a-cepe", "arme", "Cèpe luxueux, sceptre", "", 28, "Le meilleur score chez un Bolet impair. C'est le sceptre le plus fort en magie."], ["a-rare", "arme", "Bolet rare, bouclier", "", 28, "Le meilleur score chez un Bolet pair. Réduit les dégâts de 40 %."],
  /* Coupes du Colisée */
  ["c1", "cup", "Coupe Peine et Panique", "co", 8, "Niveau 25. Équipe complète, pas de jauge de Flux, coopérations moins chères. Dernier match : Léon et Youfie. Bats Léon d'abord, avec Glacier. Objectif du Carnet : 2 000 points. Récompense : Ceinturon.", { need: ["b-patquai"] }],
  ["c2", "cup", "Coupe Cerbère", "co", 12, "Niveau 30. Sora seul, avec fusions, contre la montre (3 minutes). Passe en Vaillance ou en Sagesse dès le début. Dernier match : Cerbère. Objectif du Carnet : 1 000 points. Récompense : Dragon volant pour Donald.", { need: ["b-poussah", "b-oogie", "b-scar"] }],
  ["c3", "cup", "Coupe Titan", "co", 20, "Niveau 40. Sora seul, invocations permises. Un compteur de 500 points baisse à chaque coup reçu. Stitch et le Génie aident beaucoup. Dernier match : Hercule. Objectif du Carnet : 5 000 points. Récompenses : Bouclier Genji et Anneau d'onyx.", { need: ["b-hades"] }],
  ["c4", "cup", "Coupe de la Destinée", "co", 27, "Niveau 53. Après les trois premières et le premier combat contre Xemnas. Les règles changent à chaque match : Aimant X et Foudre X pour ceux à temps limité. Dernier match : Hadès. Objectif du Carnet : 3 000 points.", { need: ["c1", "c2", "c3", "b-xemnas1"] }],
  ["c5", "cup", "Peine et Panique Paradoxe", "co", 27, "Niveau 60. Ennemis bien plus forts, mêmes règles que l'originale. Objectif du Carnet : 2 500 points.", { need: ["c4"] }], ["c6", "cup", "Cerbère Paradoxe", "co", 27, "Niveau 70. Demande tes fusions au niveau 5. Fusion Suprême et Foudre X. Objectif du Carnet : 1 300 points.", { need: ["f-vai5", "f-sag5", "f-sou5", "f-mai5"] }],
  ["c7", "cup", "Titan Paradoxe", "co", 27, "Niveau 80. Demande les invocations au niveau 5. Pare Hercule ou renvoie ses coups avec Miroir. Objectif du Carnet : 10 000 points.", { need: ["v5"] }], ["c8", "cup", "Hadès Paradoxe", "co", 27, "Niveau 99 conseillé. 50 matchs, fusions et invocations au niveau 7. Équipe Lampe magique et Profusion, garde Stitch pour les MP. Objectif du Carnet : 15 000 points.", { need: ["c5", "c6", "c7", "v7", "f-vai7", "f-sag7", "f-sou7", "f-mai7", "f-sup7"] }],
  /* Forêt des Rêves Bleus et Atlantica */
  ["h1", "jeu", "Sauvetage aérien : 18 000 points", "re", 5, "Maison de Porcinet. Frappe les obstacles et entre dans les tornades avec △ : les orbes viennent de là. Garde Winnie avec toi, sans lui rien n'est ramassé.", { need: ["#1"] }],
  ["h2", "jeu", "Chasse au miel : 8 000 points", "re", 5, "Maison de Coco Lapin. Évite les obstacles. La taupe au ballon rouge, attrapée avec △, absorbe un choc.", { need: ["#2"] }], ["h3", "jeu", "Saute-ballons : 2 000 points", "re", 5, "Maison de Maman Gourou. Enchaîne les rebonds. Les ballons verts envoient très haut, l'orange rapporte le plus.", { need: ["#3"] }],
  ["h4", "jeu", "Exploration de la Grotte hantée", "re", 5, "Le Carnet demande environ la moitié des 3 minutes. Aimant et Foudre contre les abeilles. Regroupe tes amis avec △ avant que le courage soit vide. Grande salle, passage face au coffre, puis chemin de glace.", { need: ["#4"] }],
  ["h5", "jeu", "Le lancer de pot : 8 000 points", "re", 5, "Butte aux étoiles. Appuie quand la jauge est presque pleine, puis vise le centre. Donne Soin X et un Orichalque +.", { need: ["#5"] }],
  ["h6", "jeu", "Atlantica, 1er chant", "at", 8, "S'ouvre en terminant la route gummi de l'Île aux éclaboussures. Appuie sur ✕ dans la zone jaune.", { cap: ["chant1"] }], ["h7", "jeu", "Atlantica, 2e chant", "at", 11, "Demande la magie Aimant. △ et ✕ en rythme : cinq « Excellent ».", { need: ["h6", "m-aim1"] }],
  ["h8", "jeu", "Atlantica, 3e chant", "at", 15, "Demande cinq jauges de Flux. Appuie sur ▢ quand Ariel est affichée, jamais quand c'est Sébastien.", { need: ["h7"], cap: ["chant3", "chant4"] }], ["h9", "jeu", "Atlantica, 4e chant", "at", 19, "Demande Aimant +. Martèle ✕ et ▢ pour vider la jauge d'Ursula. Donne la Keyblade Mystérieux abîme.", { need: ["h8", "m-aim2"] }],
  ["h10", "jeu", "Atlantica, 5e chant", "at", 23, "Demande Foudre X. Mélange tout ce qui précède. Donne Glacier X et un Orichalque +.", { need: ["h9", "m-fou3"] }],
  /* Mini-jeux du Carnet */
  ["j1", "jeu", "Tournée du facteur : moins de 14 s", "cr", 13, "Panneau de la Rue de la gare. En skateboard, appuie sur △ à chaque destinataire."], ["j2", "jeu", "Monte-charge : moins de 15 s", "cr", 13, "Panneau de la Rue de la gare. Projette le chariot avec des coups de grâce. Fenrir aide."],
  ["j3", "jeu", "Tour d'adresse : plus de 100 points", "cr", 13, "Panneau de la Rue de la gare. Vide tes MP avec Soin pour activer Charge Furie avant de jongler."], ["j4", "jeu", "Collage d'affiches : moins de 30 s", "cr", 13, "Panneau du Circuit du tram. Commence par la droite de la carte. Sprint et Vol plané changent tout."],
  ["j5", "jeu", "Extermination : moins de 10 s", "cr", 13, "Panneau du Circuit du tram. Aimant X, puis Foudre X."], ["j6", "jeu", "Déblayage : moins de 6 coups", "cr", 13, "Panneau du Circuit du tram. Seul le coup de grâce casse la ferraille : active Combo négatif."],
  ["j7", "jeu", "Skate, Rue de la gare : 1 000 points", "cr", 13, "Parle à la femme près de la boutique. Un 360 (✕) sur la rampe rapporte 200 points."], ["j8", "jeu", "Struggle : Hayner, 100 points d'écart", "cr", 13, "Panneau orange de la Place des fêtes. Virevolte suffit. Bats-le dix fois pour ouvrir Setzer."],
  ["j9", "jeu", "Struggle : Setzer, 150 points d'écart", "cr", 13, "Frappe quand il se recoiffe. Bats-le dix fois pour ouvrir Seifer.", { need: ["j8"] }], ["j10", "jeu", "Struggle : Seifer, 200 points d'écart", "cr", 13, "Il pare souvent : passe dans son dos.", { need: ["j9"] }],
  ["j11", "jeu", "Skate festival : 200 points", "fo", 16, "Parle à Picsou au Centre-ville. Enchaîne les rampes."], ["j12", "jeu", "Entraînement de Phil : 1 000 points", "co", 6, "Portes du Colisée, en mode maniaque : 90 secondes. Envoie chaque gros pot dans un groupe de petits. Équipe Lampe magique, Profusion et Attraction. Coupe tes compétences de combo et garde Combo négatif : seul le coup de grâce casse les pots. Le Carnet demande aussi d'essayer une fois chacun des deux modes."],
  ["j13", "jeu", "L'épreuve de la Caverne aux Merveilles", "ag", 10, "Refais l'épreuve : tous les ennemis en 2 minutes."], ["j14", "jeu", "Tapis volant : 65 ennemis", "ag", 21, "Interrupteur de la Salle dévastée. Coupe tes compétences de combo, garde Combo négatif et Finish Plus."],
  ["j15", "jeu", "Skate des sables : 10 cristaux", "ag", 10, "Boutique du marchand. Trente secondes : mémorise leur place."], ["j16", "jeu", "Confection de cadeaux : 150 points", "ha", 22, "Parle au lutin de la salle d'emballage. Vise les grosses boîtes, et étourdis Am, Stram et Gram."],
  ["j17", "jeu", "Skate à l'usine : 1 000 points", "ha", 11, "Parle à Am, sur la Colline de Noël. Glisse sur le bord des tapis.<ps> Aussi l'endroit le plus rapide pour les 5 000 points du trophée.</ps>"], ["j18", "jeu", "Skate contre la montre : 23 cristaux en 40 s", "po", 9, "Parle à Will Turner sur les Remparts. Mémorise le circuit."],
  ["j19", "jeu", "Light Cycle : 30 points", "sp", 15, "Terminal de l'ordinateur. Un point par ennemi : ne les laisse pas s'écraser seuls."],
  /* Invocations : niveaux utiles */
  ["v5", "jeu", "Invocations au niveau 5", "", 15, "89 points d'expérience, un par jauge utilisée. Invoque dès que tu peux, et n'arrête jamais une invocation avant la fin."], ["v7", "jeu", "Invocations au niveau 7", "", 19, "250 points. Stitch, près d'un point de sauvegarde, reste la méthode la plus simple.", { need: ["v5"] }],
  /* Bolets XIII */
  ["n1", "bolet", "Bolet 1 : 70 coups en 30 s", "il", 28, "Tour du Souvenir. Fusion Suprême, et △ pour passer dans son dos."], ["n2", "bolet", "Bolet 2 : 80 sphères renvoyées", "ha", 22, "Place du sapin. Miroir en boucle, avec Stitch pour les MP.", { cap: ["bolet2"] }],
  ["n3", "bolet", "Bolet 3 : 450 orbes", "be", 18, "Sur le pont. Attraction, Sprint et Vol plané.", { cap: ["bolet3"] }], ["n4", "bolet", "Bolet 4 : 85 touches sans être blessé", "dr", 3, "Portes du palais. Sagesse, en tournant autour d'eux."],
  ["n5", "bolet", "Bolet 5 : moins de 10 s", "ag", 21, "Salle du trésor. Foudre X en boucle, fusion Suprême."], ["n6", "bolet", "Bolet 6 : tous les Bolets en 45 s", "co", 6, "Atrium des Abîmes. Foudre X et des Éthers.", { cap: ["bolet6"] }], ["n7", "bolet", "Bolet 7 : moins de 10 s", "cr", 27, "Dans le tunnel, après le premier combat contre Xemnas. Sagesse et Glacier X.", { need: ["b-xemnas1"] }],
  ["n8", "bolet", "Bolet 8 : 85 coups sans qu'il touche le sol", "cr", 27, "Devant la Tour mystérieuse. Fatalis et Charge Furie, avec les MP vides.", { need: ["b-xemnas1"] }], ["n9", "bolet", "Bolet 9 : 75 tours", "fo", 16, "Porte du château. Rose de combat, Combo négatif et Charge Furie."], ["n10", "bolet", "Bolet 10 : le bon Bolet en 55 s", "po", 19, "Salle du clair de lune. Suis le vrai des yeux. Fenrir."],
  ["n11", "bolet", "Bolet 11 : 99 coups en 19 s", "ri", 8, "Sur la Rive. Sagesse et tirs rapides."], ["n12", "bolet", "Bolet 12 : 40 Bolets en 30 s", "cr", 13, "Devant le manoir. Sagesse et Foudre pour ceux que tu ne vois pas."],
  ["n13", "bolet", "Bolet 13 : la dernière rencontre", "fo", 28, "Au Grand vallon, une fois les douze autres réussis. Parle-leur avec △. Donne la Keyblade Treize fongus et la Preuve de tranquillité.", { need: ["n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9", "n10", "n11", "n12"] }]
];
const KINDS = { puz: ["Pièce de puzzle", "Pièces de puzzle"], key: ["Keyblade", "Keyblades"], tres: ["Trésor utile", "Trésors utiles"], ori: ["Orichalque +", "Orichalques +"], page: ["Page déchirée", "Pages déchirées"], cup: ["Coupe", "Coupes"], jeu: ["Mini-jeu", "Mini-jeux"], bolet: ["Bolet XIII", "Bolets XIII"], form: ["Formule", "Formules"], arme: ["Arme d'équipe", "Armes d'équipe"], mag: ["Magie", "Magies"], inv: ["Invocation", "Invocations"], fus: ["Niveau de fusion", "Niveaux de fusion"], rap: ["Rapport", "Rapports"] };

/* ---------- Déjà ouvert, mais trop tôt : id → [étape conseillée, raison] ------------------------------------
   `st` dit quand on peut Y ALLER ; ceci dit quand on peut RÉUSSIR. Avant cette étape, l'élément n'est ni dans
   les tournées, ni dans « Faisable maintenant » : il est rangé à part, avec sa raison. */
const TROP_TOT = {
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => ["n" + n, [28, "Tu peux tenter le défi dès que tu croises ce Bolet, mais sa limite demande des magies X et des fusions bien montées. Un échec ne coûte rien."]])),
  ...Object.fromEntries(["p-fo13", "p-fo14", "p-fo15", "p-fo16", "p-fo17", "p-fo18", "p-fo19", "p-fo20", "p-fo21", "p-fo22", "p-fo23", "t-att2", "t-mag2", "a-shaman2"].map(i => [i, [28, "Les ennemis de la Caverne du Souvenir sont bien plus forts que les autres : KHDestiny conseille le niveau 65."]])),
  j12: [22, "Les guides ne sont pas d'accord : un joueur dit y arriver dès la première visite, un autre qu'il faut attendre très longtemps. Lampe magique s'obtient à la fin d'Agrabah, 2e visite. Profusion arrive au niveau 36 avec le bouclier, 44 avec le sceptre, 73 avec l'épée. Combo négatif arrive au niveau 36 avec le sceptre, 44 avec l'épée, 73 avec le bouclier."],
  j2: [28, "Combo négatif ou la Keyblade Fenrir aident beaucoup : tu les auras surtout en fin de partie."],
  j3: [28, "Charge Furie arrive au niveau 49 avec le sceptre, 65 avec l'épée, 85 avec le bouclier. La Keyblade Fatalis la donne aussi."],
  j4: [28, "Il faut à la fois Sprint, Double saut et Vol plané pour voler de mur en mur."],
  j5: [28, "La méthode conseillée demande Aimant X et Foudre X, deux magies de fin de partie."],
  j6: [28, "Combo négatif ou la Keyblade Fenrir aident beaucoup : tu les auras surtout en fin de partie."],
  j14: [28, "L'un des mini-jeux les plus durs : il y a à peine plus de 65 ennemis sur le parcours. La Keyblade Fenrir est conseillée."],
  "o-mog": [28, "Quatre sortes ne viennent que des Bolets XIII, et quatre autres que de la Caverne du Souvenir."],
  c1: [12, "Elle s'ouvre après la Rivière intemporelle, mais le niveau 25 est conseillé."], c2: [16, "Elle s'ouvre après la Terre des Lions, mais le niveau 30 est conseillé."], c3: [21, "Le niveau 40 est conseillé."],
  c5: [28, "Le niveau 60 est conseillé."], c6: [28, "Le niveau 70 est conseillé."], c7: [28, "Le niveau 80 est conseillé."], c8: [28, "Le niveau 99 est conseillé."]
};

/* ---------- Pourquoi un détour vaut le coup : id → [poids, raison] ----------------------------------------- */
const GAIN = {
  "f-vai3": [90, "Super saut sans fusion : des pièces et des coffres deviennent accessibles."], "f-sag3": [80, "Sprint sans fusion : tu esquives et tu voyages plus vite."], "f-sou3": [95, "Roulade sans fusion : la meilleure esquive du jeu, et neuf points suffisent."], "f-mai3": [85, "Double saut sans fusion : esquive en l'air et ouvre la Caverne du Souvenir."], "f-sup3": [80, "Vol plané sans fusion."],
  "f-vai5": [50, "Super saut niveau 2 : {S} pièces demandent ce niveau."], c1: [70, "Le Ceinturon (défense +3) très tôt dans le jeu."], c2: [55, "Dragon volant, un bon sceptre pour Donald, et beaucoup d'orbes pour la fusion Maîtrise."], c3: [60, "Bouclier Genji et Anneau d'onyx (5 PC)."],
  h5: [95, "Soin X : tes soins passent au maximum, bien avant la fin du jeu."], h4: [40, "Doux souvenir, et la suite du livre de Winnie."], h1: [35, "Ouvre la suite de la Forêt."], "t-def": [75, "Défense en plus, pour toujours. Le coffre est à deux pas de l'entrée."], "t-mag1": [75, "Magie en plus, pour toujours."], "t-cosm": [78, "8 PC d'un coup : trois ou quatre compétences de plus."], "t-draw": [60, "Attire toutes les orbes : indispensable pour monter la fusion Maîtrise."],
  h6: [30, "Le premier pas vers Glacier X."], h7: [30, "La suite vers Glacier X."], h8: [30, "La suite vers Glacier X."], h9: [45, "Keyblade Mystérieux abîme."], h10: [70, "Glacier X et un Orichalque +."], "a-shaman": [0, ""]
};

/* ---------- Trophées : auto = calculé tout seul -------------------------------------------------------------- */
const TROPHIES = [
  ["z1", "As de KINGDOM HEARTS II", "Obtenir tous les autres trophées."], ["z2", "Réussite critique", "Finir le jeu en mode Maître.", "Une partie à part : garde-la pour un second tour."], ["z3", "Expertise", "Finir le jeu en mode Expert.", "Choisis Expert dès la première partie si tu joues bien : tu gagnes un tour."],
  ["z4", "Réussite admirable", "Finir le jeu et voir la dernière scène.", "", "x-fin"], ["z5", "Atteindre les cimes", "Sora au niveau 99.", "Illusiopolis, Vue du crépuscule : Albatros et Booster XP, la vie sous la moitié."], ["z6", "Vive le Roi", "Se faire secourir par le Roi.", "Perds contre un boss qui l'autorise (indiqué sur sa fiche), puis choisis « Je dois persévérer ! »."],
  ["z7", "Volonté Persistante", "Vaincre la Volonté Persistante.", "", "b-volonte"], ["z8", "One-Winged Angel", "Vaincre Sephiroth.", "", "b-sephiroth"], ["z9", "Organisation sous domination", "Vaincre les 13 Répliques.", "", "@rep"], ["z10", "Aller aux champignons", "Satisfaire les Bolets XIII.", "", "n13"],
  ["z11", "Graine de héros", "Gagner la Coupe Peine et Panique.", "", "c1"], ["z12", "Héros en devenir", "Gagner la Coupe Cerbère.", "", "c2"], ["z13", "Demi-héros", "Gagner la Coupe Titan.", "", "c3"], ["z14", "Véritable héros", "Gagner la Coupe de la Destinée.", "", "c4"], ["z15", "Concurrent du Colisée", "Gagner Peine et Panique Paradoxe.", "", "c5"], ["z16", "Grand favori du Colisée", "Gagner Cerbère Paradoxe.", "", "c6"], ["z17", "Héros du Colisée", "Gagner Titan Paradoxe.", "", "c7"], ["z18", "Dieu du Colisée", "Gagner Hadès Paradoxe.", "", "c8"],
  ["z19", "La fin des vacances", "Terminer le prologue.", "", "#0"], ["z20", "Un monde intemporel", "Terminer la Rivière intemporelle.", "", "#8"], ["z21", "Mieux que les honneurs", "Terminer la Terre des Dragons.", "", "#17"], ["z22", "Y'a quelque chose...", "Terminer le Château de la Bête.", "", "#18"], ["z23", "Gloire au héros", "Terminer le Colisée de l'Olympe.", "", "#20"], ["z24", "Malédiction levée", "Terminer Port Royal.", "", "#19"], ["z25", "Amitié véritable", "Terminer Agrabah.", "", "#21"], ["z26", "Plaisir d'offrir", "Terminer la Ville d'Halloween.", "", "#22"], ["z27", "Retour royal", "Terminer la Terre des Lions.", "", "#23"], ["z28", "Atomes crochus", "Terminer Space Paranoids.", "", "#25"],
  ["z29", "Ensemble pour toujours", "Terminer la Forêt des Rêves Bleus.", "", "h5"], ["z30", "Confluences", "Terminer Atlantica.", "", "h10"], ["z31", "Déjà-vu", "Terminer la Cité du Crépuscule.", "", "#26"], ["z32", "Retrouvailles", "Retrouver Riku et Kairi à Illusiopolis.", "", "b-saix"],
  ["z33", "Chercheur", "Tous les rapports.", "", "@rap"], ["z34", "Professeur", "Toutes les fiches de personnages.", "Vient avec l'histoire et les boss facultatifs."], ["z35", "Docteur ès Sans-cœur", "Toutes les fiches de Sans-cœur.", "Les Bolets en font partie, et ceux de la Caverne du Souvenir aussi."], ["z36", "Docteur ès Simili", "Toutes les fiches de Simili.", "Certains n'apparaissent qu'au Colisée."],
  ["z37", "Chasseur de trésors", "Ouvrir tous les coffres.", "Le dernier est au Jardin de l'Assemblée, après les 13 Répliques. Dans le Carnet, chaque monde affiche son compte."], ["z38", "Collectionneur", "Terminer tous les puzzles.", "Pose les pièces dans le Carnet de Jiminy : les ramasser ne suffit pas.", "@puz"], ["z39", "Explorateur", "Toutes les cartes.", "Elles sont dans les gros coffres. Trois sont dans la Caverne du Souvenir."], ["z40", "Conquérant", "Toutes les missions du Carnet."], ["z41", "Petit joueur", "Tous les mini-jeux du Carnet."],
  ["z42", "Combattant coopératif", "Utiliser toutes les coopérations.", "Trinité en fait partie, et celles des invocations. Pense à celle de chaque compagnon : Auron, Mulan, la Bête, Jack, Aladdin, Simba, Tron, Riku."], ["z43", "Maître-artisan", "Tous les rapports de synthèse.", "", "@syn"], ["z44", "Album de famille", "Compléter l'organigramme.", "Demande l'Organisation, les Bolets et la Volonté Persistante."],
  ["z45", "Pro-skateur", "5 000 points en skateboard.", "Colline de Noël, en parlant à Am."], ["z46", "Champion de Struggle", "Gagner en prenant toutes les orbes.", "Contre Hayner, à la Place des fêtes."], ["z47", "Rongé par les Ténèbres", "Se transformer 13 fois en Non-forme.", "Équipe Deux pour un, une fois la fusion Suprême obtenue, et fusionne en boucle pendant la Coupe Cerbère."],
  ["z48", "Pilote de chasse", "Un rang S sur une mission gummi."], ["z49", "Roi du ciel", "Un rang S sur chaque route."], ["z50", "Dieu du ciel", "Un rang S sur une mission EX de chaque route."], ["z51", "Ingénieur aéronautique", "Tous les plans de vaisseaux.", "Rang S à la mission 2 de chaque route, et aux trois missions de l'Assaut du Dreadnought."]
];

/* ---------- Atelier des Mogs ----------------------------------------------------------------------------------- */
/* [nom, ingrédients, rang, version supérieure et ce qu'elle demande en plus (vides s'il n'y en a pas), id définitif]
   La coche de la version supérieure est le même id suivi de « s ». */
const SYNTH = [
  ["Soins et bonus", [["Mégapotion", "Éclat de mithril 3, Éclat de force 1, Éclat ardent 1, Éclat hyalin 1", "B", "Mégaéther", "Pierre de sérénité", "y0-0"], ["Élixir", "Pierre de mithril 3, Pierre de force 1, Pierre noire 1", "A", "Mégalixir", "Gemme de sérénité", "y0-1"], ["Reflux", "Éclat de mithril 3, Éclat noir 3, Éclat glacial 1, Éclat grondant 1", "C", "Mégareflux", "Éclat de sérénité", "y0-2"], ["Bonus PC", "Gemme de mithril 1, Cristal de force 3, Cristal noir 3, Cristal glacial 3", "S", "Bonus Magie", "Cristal de sérénité", "y0-3"], ["Bonus Défense", "Cristal de mithril 1, Cristal ardent 3, Cristal grondant 3, Cristal hyalin 3", "S", "Bonus Attaque", "Cristal de sérénité", "y0-4"]]],
  ["Armures", [["Bracelet Brasier X", "Éclat de mithril 5, Pierre ardente 1, Éclat ardent 1", "C", "Bracelet Brasier XX", "Éclat de sérénité", "y1-0"], ["Gourmette Glacier X", "Éclat de mithril 5, Pierre glaciale 1, Éclat glacial 1", "C", "Gourmette Glacier XX", "Éclat de sérénité", "y1-1"], ["Jonc Foudre X", "Éclat de mithril 5, Pierre grondante 1, Éclat grondant 1", "C", "Jonc Foudre XX", "Éclat de sérénité", "y1-2"], ["Chevillère sinistre", "Éclat de mithril 5, Pierre hyaline 1, Éclat hyalin 1", "C", "Chevillère du chaos", "Éclat de sérénité", "y1-3"], ["Acrisius", "Pierre de mithril 5, Pierre ardente 1, Pierre glaciale 1, Pierre grondante 1", "B", "Acrisius +", "Pierre de sérénité", "y1-4"], ["Poignet de force", "Pierre de mithril 5, Pierre de force 1, Pierre noire 1, Pierre hyaline 1", "B", "Poignet", "Pierre de sérénité", "y1-5"], ["Ruban rouge", "Cristal de mithril 3, Orichalque 1, Pierre mate 1, Éclat mat 1", "A", "Ruban bleu", "Gemme de sérénité", "y1-6"], ["Talisman isolant", "Illusion perdue 1, Pierre de souvenir 1, Gemme de souvenir 3, Pierre de tranquillité 1, Gemme de tranquillité 3", "S", "Talisman isolant +", "Cristal de sérénité", "y1-7"]]],
  ["Accessoires", [["Escarboucle", "Pierre de mithril 3, Pierre de force 1, Éclat de force 1, Éclat noir 1", "C", "Diamant", "Éclat de sérénité", "y2-0"], ["Chevalière mithril", "Pierre de mithril 3, Pierre de force 1, Pierre noire 1, Éclat noir 1", "C", "Chevalière orichalque", "Éclat de sérénité", "y2-1"], ["Boucle de soldat", "Gemme de mithril 3, Gemme noire 1, Gemme glaciale 1, Gemme hyaline 1", "B", "Boucle fine lame", "Pierre de sérénité", "y2-2"], ["Boucle de mage", "Gemme de mithril 3, Gemme de force 1, Gemme ardente 1, Gemme grondante 1", "B", "Boucle de pourfendeur", "Pierre de sérénité", "y2-3"], ["Anneau étoilé", "Cristal de mithril 3, Cristal noir 1, Gemme noire 1, Pierre noire 1, Éclat noir 1", "A", "Anneau royal", "Gemme de sérénité", "y2-4"], ["Amulette lunaire", "Orichalque 3, Cristal de mithril 1, Pierre nébuleuse 1, Éclat nébuleux 1", "A", "Amulette stellaire", "Gemme de sérénité", "y2-5"], ["Anneau d'attraction", "Illusion manifeste 1, Éclat de souvenir 3, Gemme de vitalité 3, Pierre de vitalité 5, Éclat de vitalité 9", "S", "Anneau de fortune", "Cristal de sérénité", "y2-6"], ["Grimoire sombre", "Illusion perdue 1, Illusion manifeste 1, Cristal de souvenir 1, Gemme de sérénité 3", "S", "Grimoire sombre +", "Cristal de sérénité, Éclat de souvenir 7", "y2-7"], ["Épanouissement", "Illusion perdue 1, Illusion manifeste 1, Cristal de tranquillité 1, Gemme de sérénité 3", "S", "Épanouissement +", "Cristal de sérénité", "y2-8"]]],
  ["Armes", [["Save the Queen", "Orichalque 1, Cristal mat 3, Gemme mate 5, Pierre mate 7, Éclat mat 9", "S", "Save the Queen +", "Cristal de sérénité", "y3-0"], ["Save the King", "Orichalque 1, Cristal nébuleux 3, Gemme nébuleuse 5, Pierre nébuleuse 7, Éclat nébuleux 9", "S", "Save the King +", "Cristal de sérénité", "y3-1"], ["Centurion", "Illusion perdue 1, Cristal de souvenir 1, Gemme de souvenir 3, Pierre de souvenir 5, Éclat de souvenir 7", "S", "Centurion +", "Cristal de sérénité", "y3-2"], ["Fierté gelée", "Illusion perdue 1, Cristal de tranquillité 1, Gemme de tranquillité 3, Pierre de tranquillité 5, Éclat de tranquillité 7", "S", "Fierté gelée +", "Cristal de sérénité", "y3-3"], ["Ultima", "Orichalque + 13, Orichalque 1, Cristal de mithril 1, Cristal mat 1, Cristal nébuleux 1, Cristal de sérénité 3", "S", "", "", "y3-4"]]],
  ["Matériaux (conception libre)", [["Éclat de mithril", "Pierre mate 1, Éclat mat 3, Pierre nébuleuse 1, Éclat nébuleux 3", "C", "Pierre de mithril", "Éclat de sérénité", "y4-0"], ["Gemme de mithril", "Cristal mat 1, Gemme mate 3, Cristal nébuleux 1, Gemme nébuleuse 3", "B", "Cristal de mithril", "Pierre de sérénité", "y4-1"], ["Cristal de sérénité", "Cristal de tranquillité 1, Cristal de souvenir 1, Cristal de vitalité 9", "A", "Illusion manifeste", "Gemme de sérénité", "y4-2"]]]
];
/* [famille, éclat, pierre, gemme, cristal] : qui laisse quoi */
const FARM = [
  ["Ardent (feu)", "Marteau-pilon, Minute bombe", "Rotor mou, Bombarde", "Gros bandit, Globe caniculaire", "Jazz pourpre, Crescendo"], ["Glacial (glace)", "Lancier, Chauve-grappin", "Chauffard, Baron bleu", "Cartomancien, Bille réfrigérante", "Carcasse"], ["Grondant (foudre)", "Électro-tour, Hélicopiaf", "Blues émeraude, Terrassier", "Androïde, Carapaçon", "Dévastator, Patrouilleur"],
  ["Hyalin", "Spectre réversible, Cabot indigo", "Grenadier, Chicotin diabolique, Chevalier momie", "Bouquiniste, Mono-Magnum", "Crypto Ombre"], ["Force", "Rondouillard, Fleur bloquante", "Cimeterriste, Bonbonnier", "Shaman, Pugiliste", "Roto-tank"], ["Noir", "Soldat, Ombre", "Centaurus, Rôdeur nocturne", "Chevalier et Guerrier gargouille", "Pirate volant"],
  ["Mat", "Chimère, Sombreur", "Sniper", "Samouraï", "Berserker"], ["Nébuleux", "Joueur, Reflet", "Funambule", "Assassin", "Incantateur"], ["Vitalité", "Fleur bloquante, Soldat, Minute bombe", "Baron bleu, Rotor mou, Bombarde, Terrassier", "Pugiliste, Mono-Magnum, Androïde", "Pirate volant, Patrouilleur, Crypto Ombre, Crescendo"], ["Fougue (divise les quantités par deux)", "Électro-tour, Rôdeur nocturne, gargouilles", "Marteau-pilon, Lancier, Spectre réversible", "Blues émeraude, Cartomancien", "Bouquiniste, Shaman"],
  ["Sérénité (améliore l'objet)", "Centaurus, Chauffard, Gros bandit, Rondouillard", "Jazz pourpre, Dévastator, Carcasse, Roto-tank, Reflet", "Ennemis de la Caverne du Souvenir, Tirette", "Tirette, puzzle Cœur, synthèse"], ["Souvenir", "Crochiroptère, Marteau-piqueur, Mortier (Caverne)", "Viking volant, Piquier, Nécromancien (Caverne)", "Métal turquoise, Archimage, Bolide fou (Caverne)", "Survolté (Caverne)"], ["Tranquillité", "Bolets XIII", "Bolets XIII", "Bolets XIII", "Bolets XIII"]
];
const ATELIER = [["Ultima, pas à pas", ["Prends la Formule ultime au sous-sol du manoir (Cité du Crépuscule, 3e visite).", "Réunis les sept Orichalque + du jeu : ils sont listés dans Trouver, type Orichalque +.", "Ajoute un Cristal de fougue pendant la création : il en faut 7 au lieu de 13. Une partie n'en contient que 7, ce cristal est donc obligatoire.", "Monte le Mog en créant de tout : une fois chaque recette suffit à l'amener au niveau maximal."]],
  ["Ce qui rapporte vraiment", ["Apporte une nouvelle sorte d'ingrédient dès que possible. À 10, 25, 35 et 45 sortes : Bonus PC. À 30 : Bonus Défense. À 40 : Bonus Attaque. À 50 : Bonus Magie. À 55 : Orichalque. À 60, donc avec toutes les sortes du jeu : Orichalque +. Ce dernier palier attend la toute fin de la partie.", "À 5 sortes, la conception libre s'ouvre : tu fabriques des bagues et des armures sans formule."]],
  ["Tirette, l'ami des Orichalques", ["Un message annonce « un drôle de Sans-cœur » : détruis un chariot (Poste de contrôle), une armure (Hall ouest du Château de la Bête), une torche (Caverne du Trépas), un stand (Marché d'Agrabah), ou tourne le manège (Halloween).", "Il reste 40 secondes. Plus tu attends avant d'appuyer sur △, meilleur est l'objet : jusqu'à un Cristal de sérénité, et parfois un Orichalque."]]];

/* ---------- Conseils --------------------------------------------------------------------------------------------- */
const TIPS = [
  ["Avant de commencer", ["Difficulté : Normal si tu découvres, Expert si le premier jeu t'a paru facile : tu y reçois deux fois plus de dégâts. Le film secret est plus simple à obtenir en Expert qu'en Normal, car les missions gummi n'y sont pas demandées.", "Le jeu ne sauvegarde jamais seul. Utilise plusieurs emplacements, surtout avant une route gummi.", "Presque rien ne se rate : les pièces, les coffres et les quêtes restent accessibles jusqu'au bout. Seules la Ceinture de champion et les PC des petits boulots du prologue sont perdus ensuite."]],
  ["Les bases d'un combat", ["△ change tout : dès qu'un bouton vert apparaît, appuie. C'est souvent la clé des boss.", "Parade (▢) d'abord, attaque ensuite. Beaucoup d'ennemis s'étourdissent en frappant ta garde.", "Miroir est la meilleure défense : il protège de tous les côtés et renvoie les dégâts.", "Range Soin, Miroir et Foudre dans les raccourcis : L1, puis un bouton."]],
  ["Compétences à activer en premier", ["Parade, Pirouette, Riposte, puis Virevolte et Cyclone.", "Dernière chance et Dernières forces, dès que tu les as : elles te laissent à 1 HP au lieu de mourir.", "Pétale garde (niveau 20) : ton soin ne peut plus être interrompu.", "Combo négatif et Finish Plus en fin de partie : des combos courts et des coups de grâce doublés."]],
  ["Fusions : les règles", ["Une fusion rend toute ta vie et tes MP : c'est aussi un soin de secours.", "Le niveau maximum dépend du nombre de fusions obtenues : 3 avec une, puis un de plus à chaque nouvelle.", "Aux niveaux 3, 5 et 7, Sora garde la mobilité de la fusion sans se transformer.", "Trop fusionner dans des combats importants fait apparaître la Non-forme : rapide, mais elle encaisse mal les coups et ne peut pas se soigner."]],
  ["Le Roi vient parfois", ["Après une défaite contre certains boss, choisis « Je dois persévérer ! » : tu joues Mickey, et il ranime Sora.", "Il vient toujours la première fois, puis de moins en moins souvent. Les boss concernés sont signalés sur leur fiche."]],
  ["Vaisseau gummi", ["Un tir qui touche plusieurs cibles rapporte plus. Le rang S s'obtient surtout en revenant avec un meilleur vaisseau.", "Refais les premières routes après Port Royal : elles donnent des plans bien plus puissants."]],
  ["Gagner des niveaux", ["Avant Illusiopolis, vise le niveau 45 à 50. Les mille Sans-cœur se rejouent à volonté.", "En fin de jeu, la Vue du crépuscule d'Illusiopolis : Simili nombreux, sauvegarde à côté. Ils montent aussi la fusion Suprême."]]
];
