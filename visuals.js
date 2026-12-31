/* ==========================================================================
   VISUELS : le fichier de l'artiste.
   Tant qu'un visuel vaut null (ou false), un emplacement provisoire s'affiche.
   Pour en installer un : dépose le fichier dans assets/ et écris son chemin ici.

   Couleurs du site : vert #1B7F5C, orange #F26419, jaune #F6AE2D,
   fond clair #FAF9F5, fond sombre #171C1A (vérifier les visuels sur les deux).

   Formats conseillés
     logo         PNG transparent ou SVG, 1300 × 570 (affiché à 56 px de haut)
     mascot       PNG transparent ou SVG, 700 × 1100, pieds en bas de l'image
     cartridge    PNG transparent ou SVG, 720 × 1080, étirée derrière l'étiquette du projet
     jaquettes    1920 × 1080, sujet au centre (champs image / imageLarge de projects.js)
     compétences  SVG monochrome, 24 × 24 (champ path de skills.js)
   ========================================================================== */
const VISUALS = {
  logo: null,        // ton logo actuel : "assets/logo.png"
  mascot: null,      // ta mascotte actuelle : "assets/mascotte.png"
  cartridge: null,   // ex. "assets/cartouche.svg"
  covers: false,     // true : affiche les jaquettes Itch.io déjà renseignées dans projects.js
  skillIcons: false, // true : affiche les icônes déjà renseignées dans skills.js
};
