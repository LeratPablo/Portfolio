# Portfolio - Développeur de Jeux Vidéo (Gameplay Programmer)

Site statique hébergé sur GitHub Pages. HTML, CSS et JavaScript vanilla, bilingue FR / EN, thèmes clair et sombre.

## Lancer et tester
- Aucune compilation, aucune installation.
- Lancer : `python -m http.server 8000`, puis http://localhost:8000
- Pas de tests automatisés. Vérifier à la main, console ouverte : FR et EN, clair et sombre, mobile, filtres, fiche projet, visionneuse du CV, copie de l'email.

## Structure
- `index.html` : structure et textes français.
- `projects.js` : profil, sections et projets. Champs documentés en tête de fichier.
- `skills.js` : compétences et icônes.
- `visuals.js` : logo, mascotte, cartouche. `null` ou `false` = emplacement provisoire.
- `script.js` : traductions, rendu, filtres, fiche projet, CV, thème, animations.
- `cursor.js` : curseur animé, facultatif. Utilise `$` et `motionOK` de `script.js`.
- `style.css` : variables de couleur en tête, puis sections numérotées.
- `assets/` : images et CV.

Scripts classiques à portée globale, sans modules : garder l'ordre des balises `<script>` dans `index.html`.

## Règles
- Tout texte visible existe en FR et en EN :
  - texte fixe : FR dans `index.html` avec `data-i18n` (ou `data-i18n-aria`), EN dans l'objet `EN` de `script.js`, même clé ;
  - texte généré par JS : objet `UI` de `script.js` ;
  - projets : champs `{ fr, en }`.
- IA d'un projet : `ai: []`, ou une entrée `{ type, note: { fr, en } }` par usage. `generative` = badge jaune, `gameplay` (NavMesh, machines à états...) = badge vert.
- Couleurs : utiliser les variables CSS et vérifier les deux thèmes.
- Passer par `esc()` pour insérer du texte en HTML, et par `storage` pour `localStorage`.
- Respecter `prefers-reduced-motion` (`motionOK()` en JS).
- Si `assets/cv.pdf` change, réexporter les images listées dans `PROFILE.cvPages`.
- Code simple et commenté en français, modifiable à la main.
- Aucune dépendance externe sans accord explicite.
