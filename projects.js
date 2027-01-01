/* ==========================================================================
   TON CONTENU : c'est le fichier à modifier au quotidien.
   ========================================================================== */

/* --- Tes informations (utilisées partout sur le site) --- */
const PROFILE = {
  name: "Ilian Lucion",
  alias: "Lerat Pablo",
  email: "ilianlucion2003@gmail.com",
  cv: "assets/cv.pdf",                    // fichier proposé au téléchargement
  cvPages: ["assets/cv-page-1.webp"],     // image de chaque page, affichée dans la visionneuse :
                                          // à réexporter quand tu changes le PDF
  itch: "https://lerat-pablo.itch.io",
  github: "https://github.com/LeratPablo",
  linkedin: "https://www.linkedin.com/in/ilian-lucion",
};

/* --- Sections de projets, dans l'ordre d'affichage ---
   Une section sans projet ne s'affiche pas. */
const SECTIONS = [
  { type: "game", fr: "Jeux", en: "Games" },
  { type: "tool", fr: "Outils", en: "Tools" },
  { type: "system", fr: "Systèmes", en: "Systems" },
  { type: "app", fr: "Applications", en: "Applications" },
  { type: "software", fr: "Logiciels", en: "Software" },
];

/* --- Tes projets ---
   L'ordre du tableau est celui du tri « Ma sélection ».

   id          identifiant unique, sans espace
   accent      couleur de la carte, tirée de la cover : assez foncée pour un texte blanc
               (facultatif, vert du site par défaut)
   type        section : "game", "tool", "system", "app" ou "software"
   title       titre du projet
   recency     rang de publication pour le tri par date : plus grand = plus récent
   image       cover de la carte (315 × 250) : URL ou fichier ("assets/mon-jeu.gif")
   imageLarge  image de la fiche (facultatif, sinon `image`)
   focus       zone à garder visible au recadrage, ex. "50% 20%" (facultatif)
   setting     "team" et/ou "jam" (utilisés par le filtre)
   tags        technos et genres. Un tag porté par 2 projets ou plus devient un filtre.
   ai          liste vide [], ou une entrée par type d'IA utilisé :
               { type: "generative", note: { fr, en } }  code, texte ou images générés
               { type: "gameplay",   note: { fr, en } }  NavMesh, pathfinding, machines à états...
   noGenAI     true si la page Itch.io déclare « No generative AI was used »
   tagline, context, role   textes { fr, en }
   challenges  listes { fr: [], en: [] }, ou null pour masquer la rubrique
   itch        lien Itch.io, ou null
   github      lien du dépôt, ou null s'il n'est pas public
*/
const IMG = "https://img.itch.zone/";

const PROJECTS = [
  {
    id: "dokimes",
    accent: "#0B5D47",
    type: "game",
    title: "DOKIMES",
    recency: 14,
    image: IMG + "aW1nLzI3ODIxMzY0LnBuZw==/315x250%23c/hve3Jz.png",
    imageLarge: IMG + "aW1nLzI3ODIxMzY0LnBuZw==/original/9S58Q0.png",
    focus: "88% 30%",
    setting: ["team"],
    tags: ["Unity", "2.5D", "Platformer", "FSM", "Boss"],
    ai: [{
      type: "gameplay",
      note: {
        fr: "Comportement du boss et des petits ennemis, piloté par des machines à états.",
        en: "Boss and small enemy behaviour, driven by state machines.",
      },
    }],
    noGenAI: true,
    tagline: {
      fr: "Un platformer 2.5D où Athéna te guide à travers la Grèce antique.",
      en: "A 2.5D platformer where Athena guides you through Ancient Greece.",
    },
    context: {
      fr: "Projet de fin de deuxième année à l'ILOI, réalisé en 3 semaines par une équipe de 6. Se joue à la manette.",
      en: "End-of-second-year project at ILOI, made in 3 weeks by a team of 6. Played with a gamepad.",
    },
    role: {
      fr: "Développement, en binôme avec Nicolas Sautron.",
      en: "Development, paired with Nicolas Sautron.",
    },
    challenges: {
      fr: ["Machines à états pour le boss et les petits ennemis", "UI manager pour centraliser les interfaces"],
      en: ["State machines for the boss and the small enemies", "UI manager to centralize the interfaces"],
    },
    itch: "https://lerat-pablo.itch.io/dokimes",
    github: null,
  },
  {
    id: "onepout",
    accent: "#7A4416",
    type: "game",
    title: "Onepout",
    recency: 15,
    image: IMG + "aW1nLzMwOTQzNTkxLnBuZw==/315x250%23c/ztDeQc.png",
    imageLarge: IMG + "aW1nLzMwOTQzNTkxLnBuZw==/original/EO4Azh.png",
    setting: ["team"],
    tags: ["Unity", "C#", "Prototype", "Arcade"],
    ai: [],
    noGenAI: true,
    tagline: {
      fr: "Un jeu d'action arcade qui se joue avec un seul joystick.",
      en: "An arcade action game played with a single joystick.",
    },
    context: {
      fr: "Exercice de prototypage rapide réalisé avec Raphael (joe_game). La contrainte : un gameplay principal qui n'utilise qu'un seul input.",
      en: "A rapid prototyping exercise made with Raphael (joe_game). The constraint: a core gameplay that uses only one input.",
    },
    role: { fr: "Développement, à deux.", en: "Development, as a duo." },
    challenges: {
      fr: ["Déplacement, saut et attaque réunis sur le joystick gauche : gauche et droite pour courir, haut pour sauter, bas pour frapper"],
      en: ["Movement, jump and attack all on the left stick: left and right to run, up to jump, down to strike"],
    },
    itch: "https://lerat-pablo.itch.io/onepout",
    github: null,
  },
  {
    id: "zacouiks7",
    accent: "#6A4374",
    type: "game",
    title: "Zacouiks7",
    recency: 13,
    image: IMG + "aW1nLzI3Mzg1ODEyLnBuZw==/315x250%23c/LPt82J.png",
    imageLarge: IMG + "aW1nLzI3Mzg1ODEyLnBuZw==/original/V4jNfT.png",
    setting: ["team"],
    tags: ["Unity", "3D", "FSM", "Procedural"],
    ai: [{
      type: "gameplay",
      note: {
        fr: "IA des ennemis construite avec une machine à états.",
        en: "Enemy AI built with a state machine.",
      },
    }],
    noGenAI: true,
    tagline: {
      fr: "Au fusil et au volant contre des robots, dans une ville procédurale.",
      en: "Fight robots by shotgun and by car in a procedural city.",
    },
    context: {
      fr: "Zabul affronte des groupes de robots dans une ville générée procéduralement, jusqu'à provoquer le boss géant Tadrouye. Projet réalisé avec Yutana.",
      en: "Zabul takes on groups of robots in a procedurally generated city until he provokes the giant boss Tadrouye. Made with Yutana.",
    },
    role: { fr: "Programmation gameplay et IA des ennemis.", en: "Gameplay programming and enemy AI." },
    challenges: {
      fr: ["Déplacement et combat du joueur", "Conduite du véhicule", "Ennemis pilotés par une machine à états"],
      en: ["Player movement and combat", "Vehicle driving", "Enemies driven by a state machine"],
    },
    itch: "https://yutana.itch.io/zacouiks7",
    github: null,
  },
  {
    id: "tower-defense",
    accent: "#46611F",
    type: "game",
    title: "Tower Defense",
    recency: 12,
    image: IMG + "aW1nLzI3MzY5NTAyLnBuZw==/315x250%23c/iJAMlL.png",
    imageLarge: IMG + "aW1nLzI3MzY5NTAyLnBuZw==/original/37kfV4.png",
    setting: [],
    tags: ["Unity", "3D", "Prototype", "Strategy"],
    ai: [],
    tagline: {
      fr: "Place tes tours et tiens face à plusieurs types d'ennemis.",
      en: "Place your towers and hold out against several enemy types.",
    },
    context: {
      fr: "Prototype de tower defense centré sur le placement et la variété des ennemis.",
      en: "A tower defense prototype focused on placement and enemy variety.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: {
      fr: ["Placement des tours", "Comportements des ennemis", "Mécanique de bouclier"],
      en: ["Tower placement", "Enemy behaviours", "Shield mechanic"],
    },
    itch: "https://lerat-pablo.itch.io/tower-defense",
    github: null,
  },
  {
    id: "noknauk",
    accent: "#B4232F",
    type: "game",
    title: "NokNauk",
    recency: 11,
    image: IMG + "aW1nLzI3MzY3ODc2LnBuZw==/315x250%23c/Y%2FJjkF.png",
    imageLarge: IMG + "aW1nLzI3MzY3ODc2LnBuZw==/original/N0cXA1.png",
    setting: ["team"],
    tags: ["Unity", "Party game", "Prototype"],
    ai: [{
      type: "generative",
      note: {
        fr: "Projet d'un cours sur l'IA : elle a servi au développement et à la mise en page des documents, uniquement.",
        en: "Made for a course on AI: it was used for development and document layout only.",
      },
    }],
    tagline: {
      fr: "Deux canards sumos s'affrontent dans des mini-jeux.",
      en: "Two sumo ducks face off in mini-games.",
    },
    context: {
      fr: "Party game local pour deux joueurs, réalisé avec Yutana et joe_game.",
      en: "A two-player local party game, made with Yutana and joe_game.",
    },
    role: { fr: "Contrôles des joueurs et logique des mini-jeux.", en: "Player controls and mini-game logic." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/noknauk",
    github: null,
  },
  {
    id: "citadel-of-light",
    accent: "#2F3455",
    type: "game",
    title: "Citadel of Light",
    recency: 8,
    image: IMG + "aW1nLzIwOTAwNzQ0LnBuZw==/315x250%23c/FlemKS.png",
    imageLarge: IMG + "aW1nLzIwOTAwNzQ0LnBuZw==/original/PidZ2W.png",
    setting: ["team"],
    tags: ["Unity", "Visual Scripting", "2D", "Platformer"],
    ai: [],
    noGenAI: true,
    tagline: {
      fr: "Un platformer 2D où il faut réunir toutes les bougies avant la sortie.",
      en: "A 2D platformer where you gather every candle before the exit.",
    },
    context: {
      fr: "Projet d'initiation à Unity à l'ILOI, première rencontre entre mon gameplay et une direction artistique.",
      en: "An introduction to Unity at ILOI, and the first time my gameplay met real art direction.",
    },
    role: {
      fr: "Développement. Deux artistes ont signé les décors, les animations et le personnage.",
      en: "Development. Two artists made the sets, animations and character design.",
    },
    challenges: {
      fr: ["Premier projet réalisé en visual scripting dans Unity"],
      en: ["First project built with Unity visual scripting"],
    },
    itch: "https://lerat-pablo.itch.io/citadel-of-light",
    github: null,
  },
  {
    id: "blade-and-blossom",
    accent: "#2F4FA0",
    type: "game",
    title: "Blade and Blossom",
    recency: 7,
    image: IMG + "aW1nLzE1OTU2ODIwLnBuZw==/315x250%23c/ZPIpJ8.png",
    imageLarge: IMG + "aW1nLzE1OTU2ODIwLnBuZw==/original/ryBvkH.png",
    focus: "50% 30%",
    setting: ["team"],
    tags: ["Unity", "C#", "Top-down", "Boss"],
    ai: [{
      type: "generative",
      note: {
        fr: "La jaquette a été générée avec Stable Diffusion, en local.",
        en: "The cover art was generated with Stable Diffusion, running locally.",
      },
    }],
    tagline: {
      fr: "Un jeu d'action en vue de dessus autour d'un combat de boss.",
      en: "A top-down action game built around a boss fight.",
    },
    context: {
      fr: "Mon premier « gros » jeu en équipe. Projet 2D en pixel art, jouable au clavier ou à la manette. Le personnage et la boule de feu viennent d'assets crédités sur la page du jeu.",
      en: "My first “big” team game. A 2D pixel art project, playable on keyboard or gamepad. The character and fireball come from assets credited on the game page.",
    },
    role: { fr: "Développement sur Unity et création du GDD, en équipe.", en: "Unity development and game design document, as part of a team." },
    challenges: {
      fr: ["Passer du prototype à un projet d'équipe plus ambitieux", "Poser le jeu dans un GDD avant de le développer"],
      en: ["Moving from prototypes to a more ambitious team project", "Laying the game out in a GDD before building it"],
    },
    itch: "https://lerat-pablo.itch.io/blade-and-blossom",
    github: null,
  },
  {
    id: "christmas-baubles-beat",
    accent: "#8A2D1C",
    type: "game",
    title: "Christmas Baubles Beat",
    recency: 6,
    image: IMG + "aW1nLzE0NDM5MTEwLnBuZw==/315x250%23c/6mdHZD.png",
    imageLarge: IMG + "aW1nLzE0NDM5MTEwLnBuZw==/original/NQY2x%2B.png",
    setting: ["jam"],
    tags: ["Unity", "C#", "Rhythm", "Web"],
    ai: [],
    tagline: {
      fr: "Forge des boules de Noël en rythme dans l'atelier du père Noël.",
      en: "Forge Christmas baubles to the beat in Santa's workshop.",
    },
    context: {
      fr: "Jeu de rythme créé pour la Jame Gam, édition Noël. Quatre touches, une étoile à attraper au bon moment, une vie perdue toutes les deux erreurs. Jouable dans le navigateur.",
      en: "A rhythm game made for the Jame Gam Christmas Edition. Four keys, stars to catch on time, one life lost every two misses. Playable in the browser.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/christmas-baubles-beat",
    github: null,
  },
  {
    id: "glof",
    accent: "#1C5AA6",
    type: "game",
    title: "GLOF",
    recency: 3,
    image: IMG + "aW1nLzEzMjAxMDM5LnBuZw==/315x250%23c/aTN0T7.png",
    imageLarge: IMG + "aW1nLzEzMjAxMDM5LnBuZw==/original/nJhps2.png",
    setting: [],
    tags: ["Unity", "C#", "Aseprite", "Web"],
    ai: [],
    tagline: {
      fr: "Un golf minimaliste au nombre de coups limité.",
      en: "Minimalist golf with a limited number of shots.",
    },
    context: {
      fr: "On tire la balle à la souris et on la relâche. Trop de coups, et la partie est perdue. Jouable dans le navigateur.",
      en: "Drag the ball with the mouse and let go. Take too many shots and you lose. Playable in the browser.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/glof",
    github: null,
  },
  {
    id: "zoizo",
    accent: "#0E6E78",
    type: "game",
    title: "ZOIZO",
    recency: 10,
    image: IMG + "aW1nLzI3MzY2OTgxLnBuZw==/315x250%23c/bjqDWx.png",
    imageLarge: IMG + "aW1nLzI3MzY2OTgxLnBuZw==/original/Grpcgp.png",
    setting: [],
    tags: ["Unity", "C#", "Prototype", "2D"],
    ai: [],
    noGenAI: true,
    tagline: {
      fr: "Garde un petit oiseau en vol le plus longtemps possible.",
      en: "Keep a small bird in the air for as long as you can.",
    },
    context: {
      fr: "Exercice inspiré de Flappy Bird, réalisé à l'ILOI pour travailler la réactivité des contrôles et le timing.",
      en: "A Flappy Bird-inspired exercise made at ILOI to practise responsive controls and timing.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/zoizo",
    github: null,
  },
  {
    id: "trap-trucs",
    accent: "#2A4D73",
    type: "game",
    title: "Trap Trucs",
    recency: 9,
    image: IMG + "aW1nLzI3Mjc1NzI4LnBuZw==/315x250%23c/5QY%2B9y.png",
    imageLarge: IMG + "aW1nLzI3Mjc1NzI4LnBuZw==/original/0d6CBk.png",
    setting: [],
    tags: ["Unity", "C#", "3D", "Arcade"],
    ai: [],
    noGenAI: true,
    tagline: {
      fr: "Attrape les fruits qui tombent, évite les lingots.",
      en: "Catch the falling fruit, dodge the ingots.",
    },
    context: {
      fr: "Petit jeu réalisé pendant un cours à l'ILOI pour prendre en main Unity.",
      en: "A small game made during a course at ILOI to get started with Unity.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/trap-trucs",
    github: null,
  },
  {
    id: "proleg",
    accent: "#00709A",
    type: "game",
    title: "PROLEG",
    recency: 5,
    image: IMG + "aW1nLzEzODg5Mzc1LnBuZw==/315x250%23c/6Tr3yZ.png",
    setting: [],
    tags: ["Godot", "Prototype", "Pixel art"],
    ai: [],
    tagline: {
      fr: "Un petit canard bleu, un niveau, beaucoup de dinosaures.",
      en: "One small blue duck, one level, plenty of dinosaurs.",
    },
    context: {
      fr: "Prototype de platformer réalisé avec Godot.",
      en: "A platformer prototype made with Godot.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/proleg",
    github: null,
  },
  {
    id: "bell-of-the-hess",
    accent: "#7A4A5E",
    type: "game",
    title: "Bell of the Hess",
    recency: 2,
    image: IMG + "aW1nLzExODc1NTAxLnBuZw==/315x250%23c/wKlHs%2B.png",
    imageLarge: IMG + "aW1nLzExODc1NTAxLnBuZw==/original/BigILW.png",
    setting: ["team", "jam"],
    tags: ["Python", "Pygame", "Pixel art"],
    ai: [],
    tagline: {
      fr: "Une cloche de Pâques sans chocolat, coincée dans une école.",
      en: "An Easter bell with no chocolate left, stuck in a school.",
    },
    context: {
      fr: "Notre première game jam, la Pygame Community Easter Jam 2023, bouclée en une semaine environ. Il faut consoler les enfants tristes et mener les plus agités à la maîtresse.",
      en: "Our first game jam, the Pygame Community Easter Jam 2023, finished in about a week. Cheer up the sad children and lead the rowdy ones to the teacher.",
    },
    role: { fr: "Développement, en équipe.", en: "Development, as part of a team." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/bell-of-the-hess",
    github: null,
  },
  {
    id: "fighting-game",
    accent: "#8A5410",
    type: "game",
    title: "Fighting Game",
    recency: 4,
    image: IMG + "aW1nLzEzODg5MTQwLnBuZw==/315x250%23c/2wQspH.png",
    imageLarge: IMG + "aW1nLzEzODg5MTQwLnBuZw==/original/bVRzoZ.png",
    setting: ["team"],
    tags: ["Python", "Pygame", "Turn-based"],
    ai: [],
    tagline: {
      fr: "Un jeu de combat au tour par tour, mon premier gros projet.",
      en: "A turn-based fighting game, my first big project.",
    },
    context: {
      fr: "Projet de fin de première année de licence informatique, réalisé à quatre.",
      en: "End-of-year project for the first year of my computer science degree, made by a team of four.",
    },
    role: { fr: "Développement, en équipe.", en: "Development, as part of a team." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/figthing-game",
    github: null,
  },
  {
    id: "othello",
    accent: "#175048",
    type: "game",
    title: "Othello",
    recency: 1,
    image: IMG + "aW1nLzEzODg4NDU3LnBuZw==/315x250%23c/%2FV5fhW.png",
    imageLarge: IMG + "aW1nLzEzODg4NDU3LnBuZw==/original/vbzOa4.png",
    setting: [],
    tags: ["Python", "Pygame", "Board game"],
    ai: [],
    tagline: {
      fr: "Le jeu de plateau Othello, recodé en Python.",
      en: "The board game Othello, rebuilt in Python.",
    },
    context: {
      fr: "Projet de fin d'études de ma spécialité informatique au lycée, publié en 2021.",
      en: "Final project for my high school computer science course, published in 2021.",
    },
    role: { fr: "Développement.", en: "Development." },
    challenges: null,
    itch: "https://lerat-pablo.itch.io/othello",
    github: null,
  },
];
