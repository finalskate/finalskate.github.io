/* ============================================================================
   films.js — les histoires des films, racontées pour qui ne veut pas les voir
   Affichées sur l'accueil, sous le nom du film. La clé est le `film` de jeux.js.

   quand : à lire à quel moment (évite de gâcher un jeu pas encore fini)
   duree : temps de lecture affiché
   texte : [titre, [paragraphes]]
   suite : ce qu'il faut garder en tête pour les jeux suivants
   ========================================================================== */
"use strict";
const FILMS = {
  days: {
    quand: "À lire après Kingdom Hearts II : ce résumé dévoile son début et sa grande révélation.",
    duree: "4 min",
    texte: [
      ["Qui est Roxas ?", [
        "À la fin du premier jeu, Sora se transforme quelques instants en Sans-cœur pour sauver Kairi. Ce jour-là naît son Simili : Roxas, un garçon sans aucun souvenir.",
        "Xemnas, le chef de l'Organisation XIII, le trouve à la Cité du Crépuscule et en fait son treizième membre. Roxas l'intéresse pour une raison précise : comme Sora, il manie la Keyblade. Elle seule libère les cœurs des Sans-cœur, et l'Organisation en a besoin pour bâtir son Kingdom Hearts.",
        "L'histoire couvre les 358 jours que Roxas passe parmi eux."]],
      ["Trois amis en haut de la tour", [
        "Axel est chargé de former Roxas. Après chaque mission, ils mangent une glace à l'eau de mer au sommet de la tour de l'horloge. C'est leur rituel, et le début d'une vraie amitié.",
        "Quelques jours plus tard arrive une quatorzième membre, Xion. Discrète, le visage caché, elle manie elle aussi la Keyblade. Elle finit par les rejoindre sur la tour. Roxas découvre qu'elle ressemble beaucoup à Kairi, que lui ne connaît pas."]],
      ["Pendant Chain of Memories", [
        "Une partie de l'Organisation part au Manoir Oblivion, où se trouve Sora. Axel est du voyage. Au même moment, Roxas tombe dans un sommeil de plusieurs semaines : Naminé est en train de toucher aux souvenirs de Sora, et il le ressent.",
        "À son réveil, il apprend que tous ceux du manoir ont disparu, sauf Axel. Le trio se retrouve, et vit ses meilleurs jours."]],
      ["Ce qu'est vraiment Xion", [
        "Xion perd peu à peu ses forces, puis affronte un garçon en manteau noir : Riku. Il voit en elle le visage de Kairi et comprend que quelque chose ne va pas.",
        "La vérité est cruelle. Xion est une réplique, une poupée créée par l'Organisation pour copier les pouvoirs de Sora, au cas où Roxas ne suffirait pas. Elle est faite de souvenirs de Sora qui ont fui par Roxas. C'est pour cela qu'elle ressemble à Kairi.",
        "Tant qu'elle existe, il manque ces souvenirs à Sora, et il ne peut pas se réveiller. Pire : plus elle devient forte, plus Roxas s'affaiblit."]],
      ["L'amitié se brise", [
        "Axel connaît le secret et le cache à Roxas pour préserver le trio. Xion, elle, s'enfuit pour comprendre qui elle est. Axel la ramène de force, sur ordre, et Roxas ne le lui pardonne pas.",
        "Roxas apprend aussi qu'il est lié à un certain Sora. Trahi par tout le monde, il quitte l'Organisation. Axel le laisse partir."]],
      ["Le dernier combat de Xion", [
        "Xion revient trouver Roxas au pied de la tour, avec le visage de Sora. Elle a fait son choix : elle doit retourner à Sora, mais refuse que Roxas disparaisse avec elle. Elle l'oblige donc à la combattre.",
        "Roxas gagne sans savoir qui il vient de battre. Elle s'éteint dans ses bras, en lui demandant de libérer les cœurs réunis par Xemnas. Au moment où elle disparaît, tout le monde oublie qu'elle a existé, Roxas compris. Il ne lui reste qu'un coquillage, et une tristesse qu'il ne s'explique pas."]],
      ["Comment on arrive à Kingdom Hearts II", [
        "Décidé à tenir sa promesse, Roxas marche seul vers le château de l'Organisation, une Keyblade dans chaque main. Riku lui barre la route : il a besoin de lui pour réveiller Sora. Il perd le premier combat, puis libère les ténèbres qu'il retenait. Il gagne, mais prend l'apparence d'Ansem.",
        "DiZ efface les souvenirs de Roxas et le place dans une Cité du Crépuscule virtuelle, avec de faux amis et de fausses vacances. C'est là que commence Kingdom Hearts II."]]
    ],
    suite: ["Axel aide Sora dans Kingdom Hearts II parce qu'il a perdu son meilleur ami.", "Roxas et Xion vivent toujours dans le cœur de Sora. Retiens leurs noms jusqu'à Kingdom Hearts III.", "Dans une scène, Xigbar voit en Xion le visage d'un autre garçon. C'est Ventus, un héros de Birth by Sleep."]
  },

  coded: {
    quand: "À lire après Birth by Sleep : la fin parle de ses héros.",
    duree: "2 min",
    texte: [
      ["Un message que personne n'a écrit", [
        "L'aventure de Kingdom Hearts II est finie. En rangeant ses carnets, Jiminy trouve une phrase qu'il n'a jamais écrite : quelqu'un souffre, et il faut revenir pour y mettre fin.",
        "Pour comprendre, le Roi Mickey transforme le carnet en données informatiques. Il y crée une copie numérique de Sora, telle qu'il était au tout début du premier jeu."]],
      ["Un monde rempli de bugs", [
        "Ce Sora de données traverse des copies des mondes que tu connais. Des blocs rouge et noir les abîment : ce sont les bugs, qu'il doit détruire.",
        "Il est guidé par le carnet lui-même, qui a pris l'apparence de Riku. Maléfique et Pat s'invitent dans ce monde virtuel pour s'en emparer. Ils brisent la Keyblade du Sora numérique, qui apprend alors que sa force lui vient de ses liens avec les autres.",
        "Le dernier ennemi est un Sans-cœur : la copie de celui de Sora. Une fois battu, les mondes sont réparés, mais le carnet doit redémarrer. Le Sora numérique va donc tout oublier."]],
      ["Le vrai message", [
        "Une porte cachée s'ouvre : une copie du Manoir Oblivion. Mickey y conduit le Sora numérique, qui affronte un Roxas de données, puis rencontre Naminé.",
        "C'est elle qui avait laissé ce message, en réparant la mémoire de Sora. Des personnes souffrent, et toutes sont liées à lui : Roxas, Axel, Xion et Naminé, mais aussi Terra, Ventus et Aqua, les héros de Birth by Sleep. Accepter leur peine sans l'oublier est la seule façon de les sauver un jour.",
        "Mickey promet de le dire au vrai Sora. C'est la lettre dans une bouteille que Sora lit à la fin de Kingdom Hearts II."]],
      ["La mauvaise nouvelle", [
        "Dans la dernière scène, Yensid explique un danger. Xehanort avait été coupé en deux : un Sans-cœur, Ansem, et un Simili, Xemnas. Les deux ont été détruits, et cela a un effet inattendu : le Xehanort d'origine va revenir.",
        "Pour s'y préparer, Sora et Riku doivent passer l'examen de maître de la Keyblade."]]
    ],
    suite: ["L'examen de Sora et Riku est toute l'histoire de Dream Drop Distance.", "Sauver Terra, Ventus, Aqua, Roxas, Axel, Xion et Naminé est le fil de Kingdom Hearts III."]
  },

  back: {
    quand: "À lire avant Kingdom Hearts III. Il se passe des siècles avant Sora : il ne dévoile rien des autres jeux.",
    duree: "3 min",
    texte: [
      ["Au temps des contes de fées", [
        "Bien avant Sora, un homme étrange et moqueur, le Maître des Maîtres, forme six apprentis à la Keyblade. Personne n'a jamais vu son visage.",
        "Il a écrit le Livre des Prophéties, qui raconte l'avenir. La dernière page annonce une grande guerre de la Keyblade, au bout de laquelle la lumière s'éteint."]],
      ["Un rôle pour chacun", [
        "Cinq apprentis, les Oracles, reçoivent une copie du livre et dirigent chacun une Union de porteurs de Keyblade. Ils cachent leur visage sous un masque d'animal.",
        "Ira doit commander. Aced doit le seconder. Invi observe les autres. Gula étudie le livre. Ava prépare en secret un groupe de jeunes, les Pissenlits, qui fuira la guerre pour reconstruire le monde ensuite.",
        "Le sixième, Luxu, ne reçoit pas de livre. Son Maître lui confie une Keyblade où est enchâssé un œil, et une grande boîte noire qu'il ne doit jamais ouvrir. Il doit partir, observer de loin, et transmettre cette Keyblade de maître en apprenti. C'est grâce à cet œil que le Maître a pu voir l'avenir et écrire son livre."]],
      ["Le soupçon", [
        "Un jour, le Maître disparaît sans prévenir. Peu après, Ira découvre une créature des ténèbres liée à un porteur de Keyblade. Il en conclut qu'il y a un traître parmi les Oracles.",
        "Tout le monde soupçonne tout le monde. Aced pense qu'Ira est trop faible pour diriger et cherche des alliés, ce que le Maître avait interdit. Invi le dénonce. Gula possède une page manquante du livre, qui parle bien d'un traître, mais sans donner son nom. Il ne fait plus confiance à personne, sauf à Ava.",
        "Ils finissent par se battre entre eux. Gula, désespéré, veut même faire apparaître Kingdom Hearts pour obliger le Maître à revenir."]],
      ["La fin", [
        "Ava confie ses Pissenlits à la génération suivante, puis retrouve Luxu. Leur affrontement marque le début de la guerre, que le film ne montre pas.",
        "Le nom du traître n'est jamais donné, et la boîte reste fermée."]]
    ],
    suite: ["Retiens trois choses : la boîte noire, la Keyblade à l'œil et le nom de Luxu. Elles comptent à la toute fin de Kingdom Hearts III.", "La Keyblade à l'œil, tu l'as déjà vue : c'est celle de Maître Xehanort dans Birth by Sleep."]
  }
};
