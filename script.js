/* ==========================================================================
   Sommaire : 1. Traductions  2. Utilitaires  3. Langue  4. Projets
              5. Fiche projet  6. Email  7. Thème  8. Game feel  9. Démarrage
   ========================================================================== */
"use strict";

/* ==========================================================================
   1. Traductions
   EN : version anglaise des textes de index.html (même clé que data-i18n).
   UI : textes créés par ce script, dans les deux langues.
   ========================================================================== */
const EN = {
  "skip": "Skip to content",
  "nav.label": "Main navigation",
  "nav.projects": "Projects",
  "nav.skills": "Skills",
  "nav.ai": "AI",
  "nav.contact": "Contact",

  "hero.lead": "I'm Ilian Lucion, also known as Lerat Pablo. I program mechanics that feel good to play, in clean code that others can pick up. I prototype fast, test early and tune game feel with a controller in hand.",
  "hero.projects": "See my projects",
  "hero.cv": "View my resume",

  "theme.label": "Dark mode",

  "projects.title": "Projects",
  "projects.empty": "No project matches all of these filters.",
  "finder.open": "Filter and sort",
  "finder.reset": "Reset",

  "skills.title": "Skills and services",
  "skills.studio.title": "In a studio",
  "skills.studio.type": "Internship, fixed-term or permanent",
  "skills.studio.1": "Character controllers, cameras, combat, interactions",
  "skills.studio.2": "Modular systems designers can tune in the inspector",
  "skills.studio.3": "Integration, debugging and iteration with the team",
  "skills.studio.4": "Reviewed, versioned and documented code",
  "skills.free.title": "Freelance",
  "skills.free.type": "Contract work and prototyping",
  "skills.free.1": "A playable prototype to validate an idea",
  "skills.free.2": "A new mechanic added to an existing Unity project",
  "skills.free.3": "Small editor tools to speed up production",
  "skills.free.4": "Bug fixing and focused refactoring",
  "skills.tools": "Software and technologies",
  "skills.soft": "In a team",
  "skills.softText": "Communication, teamwork, autonomy. Native French, B2 English.",
  "skills.tech.other": "Versatility",
  "skills.tech.otherText": "I have also built projects with Godot, Unreal Engine and Python (Pygame).",
  "skills.tech.not": "Outside my scope",
  "skills.tech.notText": "Art and sound. I focus on programming and work with people who specialize in those crafts.",

  "ai.title": "How I see and use AI",
  "ai.lead": "I use AI as a production tool. Design and architecture decisions stay mine, and I only ship code I understand.",
  "ai.view.title": "My position",
  "ai.view.text": "AI saves time on repetitive tasks and first attempts. It can't tell whether a jump feels good: for that you have to play, tune and try again. I also care about the work of artists and sound designers, and I'd rather collaborate with them as soon as a project grows past the prototype.",
  "ai.use.title": "What I use generative AI for",
  "ai.use.1": "Code: review, refactoring, bug hunting",
  "ai.use.2": "Thinking: comparing several architectures before choosing",
  "ai.use.3": "Prototyping: finding out sooner whether an idea holds up",
  "ai.use.4": "Placeholders: temporary visuals, because I'm not an artist",
  "ai.use.5": "Documents: page layout",
  "ai.open.title": "Two kinds of AI, two badges",
  "ai.open.text": "For transparency, every project involved shows the kind of AI it uses, and its details explain what it was used for.",
  "ai.kind.gen": "It produces content: code, text or images. Stable Diffusion for the Blade and Blossom cover, for example.",
  "ai.kind.game": "It brings the game to life: NavMesh, pathfinding, state machines. This is programming, nothing is generated.",

  "contact.title": "About and contact",
  "contact.bio1": "I'm a developer based in Réunion Island. At Studio Pitaya I worked on a live service mobile game: Unity development, database and client-server communication. I studied computer science, then video games at ILOI.",
  "contact.bio2": "I'm looking for a gameplay programmer role in a studio, and I'm open to prototyping contracts. Got a project, a question or feedback on one of my games? Write to me.",
  "contact.copy": "Copy email",
  "footer.rights": "All rights reserved.",
  "modal.close": "Close",
  "cv.title": "My resume",
  "cv.zoom": "Zoom",
  "cv.download": "Download",
};

const UI = {
  fr: {
    title: "Gameplay Programmer Unity / C#",
    details: "Voir la fiche", view: "Voir", itch: "Jouer sur Itch.io", github: "Voir le code sur GitHub",
    context: "Contexte", role: "Mon rôle technique", challenges: "Défis techniques et architecture",
    aiType: { generative: "IA générative", gameplay: "IA de jeu" }, noGenAI: "Sans IA générative",
    showAll: (n) => `Afficher les ${n} projets`, showLess: "Réduire la liste",
    results: (n) => `${n} projet${n > 1 ? "s" : ""}`, reset: "Réinitialiser",
    groups: { sort: "Trier par", ai: "Utilisation de l'IA", setting: "Cadre", tag: "Technos et genres" },
    sorts: { pick: "Ma sélection", recent: "Plus récents", old: "Plus anciens", az: "De A à Z" },
    settings: { team: "En équipe", jam: "Game jam" },
    cvAlt: (n) => `CV d'Ilian Lucion, page ${n}. Le PDF téléchargeable contient le texte.`,
    cvMissing: "L'aperçu ne charge pas. Télécharge le PDF pour lire le CV.",
    slots: { mascot: "Mascotte", cover: "Jaquette" },
    copied: "Copié !", copyFailed: "Copie bloquée : sélectionne l'adresse",
  },
  en: {
    title: "Gameplay Programmer Unity / C#",
    details: "View details", view: "View", itch: "Play on Itch.io", github: "View code on GitHub",
    context: "Context", role: "My technical role", challenges: "Technical challenges and architecture",
    aiType: { generative: "Generative AI", gameplay: "Game AI" }, noGenAI: "No generative AI",
    showAll: (n) => `Show all ${n} projects`, showLess: "Show fewer",
    results: (n) => `${n} project${n === 1 ? "" : "s"}`, reset: "Reset",
    groups: { sort: "Sort by", ai: "Use of AI", setting: "Setting", tag: "Tech and genres" },
    sorts: { pick: "My selection", recent: "Newest", old: "Oldest", az: "A to Z" },
    settings: { team: "Team projects", jam: "Game jam" },
    cvAlt: (n) => `Ilian Lucion's resume, page ${n}. The downloadable PDF contains the text.`,
    cvMissing: "The preview won't load. Download the PDF to read the resume.",
    slots: { mascot: "Mascot", cover: "Cover art" },
    copied: "Copied!", copyFailed: "Copy blocked: select the address",
  },
};

/* ==========================================================================
   2. Utilitaires
   ========================================================================== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/** Échappe le texte inséré en HTML (utile pour écrire List<T> dans une description). */
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** localStorage peut être bloqué (navigation privée) : on ne plante jamais. */
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* ignoré */ } },
};

const PREVIEW_COUNT = 6; // cartouches visibles par section avant « Afficher les N projets »
const state = {
  lang: "fr",
  sort: "pick",
  filters: new Set(),  // ex. "tag:Unity", "ai:generative", "setting:team"
  expanded: new Set(), // sections entièrement dépliées
};
const ui = () => UI[state.lang];

/* ==========================================================================
   3. Langue
   ========================================================================== */
/** Mémorise les textes français présents dans le HTML. */
const FR = {};
function captureFrench() {
  $$("[data-i18n]").forEach((el) => { FR[el.dataset.i18n] = el.textContent; });
  $$("[data-i18n-aria]").forEach((el) => { FR[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
}

function setLanguage(lang) {
  state.lang = lang;
  storage.set("lang", lang);

  const t = (key) => (lang === "en" && EN[key]) || FR[key];
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.lang === lang));
  $$("[data-ai-badge]").forEach((el) => { el.innerHTML = badgeHTML(el.dataset.aiBadge); });

  document.documentElement.lang = lang;
  document.title = `${PROFILE.name}, alias ${PROFILE.alias} | ${ui().title}`;
  renderVisuals();
  renderFinder();
  renderProjects();
}

/** Choix enregistré, sinon langue du navigateur. */
function initialLanguage() {
  const saved = storage.get("lang");
  if (saved === "fr" || saved === "en") return saved;
  return (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
}

/** Remplit nom, email et liens depuis PROFILE. */
function applyProfile() {
  $$("[data-profile]").forEach((el) => {
    const key = el.dataset.profile;
    if (["name", "alias", "email"].includes(key)) { el.textContent = PROFILE[key]; return; }
    el.href = PROFILE[key];
    if (key !== "cv") { el.target = "_blank"; el.rel = "noopener"; }
  });
}

/* ==========================================================================
   4. Projets
   ========================================================================== */
const badgeHTML = (type) => `<span class="badge-ai badge-ai--${type}">${ui().aiType[type]}</span>`;

/** Logo et mascotte : le fichier indiqué dans visuals.js, sinon un emplacement provisoire. */
function renderVisuals() {
  $("#logo").innerHTML = VISUALS.logo
    ? `<img src="${esc(VISUALS.logo)}" alt="">`
    : `<span class="slot slot--logo">${esc(PROFILE.alias)}</span>`;
  $("#mascot").innerHTML = VISUALS.mascot
    ? `<img src="${esc(VISUALS.mascot)}" alt="" draggable="false">`
    : `<span class="slot slot--mascot" aria-hidden="true"><b>${ui().slots.mascot}</b>700 × 1100</span>`;
  if (VISUALS.cartridge) {
    // URL absolue : une variable CSS serait sinon résolue depuis style.css
    document.documentElement.style.setProperty("--cartridge", `url("${new URL(VISUALS.cartridge, document.baseURI)}")`);
    document.documentElement.classList.add("has-cartridge");
  }
}

/** Jaquette du projet, posée sur un emplacement provisoire visible si elle manque ou ne charge pas. */
function coverHTML(project, { large = false, lazy = true } = {}) {
  const src = VISUALS.covers && ((large && project.imageLarge) || project.image);
  const focus = project.focus ? ` style="object-position:${esc(project.focus)}"` : "";
  return `<div class="cover" style="${shellStyle(project)}"><span class="slot" aria-hidden="true"><b>${ui().slots.cover}</b>1920 × 1080</span>${src ? `<img src="${esc(src)}" alt=""${focus}${lazy ? ' loading="lazy"' : ""}>` : ""}</div>`;
}
// L'événement "error" ne remonte pas : on l'écoute en phase de capture
document.addEventListener("error", (e) => { if (e.target.matches?.(".cover img")) e.target.remove(); }, true);

const tagsHTML = (project) => `<ul class="tags">${project.tags.map((tag) => `<li class="tag">${esc(tag)}</li>`).join("")}</ul>`;

/* --- Filtre et tri --- */
const SORTS = {
  pick: () => 0,
  recent: (a, b) => b.recency - a.recency,
  old: (a, b) => a.recency - b.recency,
  az: (a, b) => a.title.localeCompare(b.title),
};

/** Un choix suffit au sein d'un même groupe, et chaque groupe utilisé doit être satisfait. */
function matches(project) {
  const values = { ai: project.ai.map((use) => use.type), setting: project.setting, tag: project.tags };
  return Object.entries(values).every(([group, owned]) => {
    const wanted = [...state.filters].filter((f) => f.startsWith(`${group}:`)).map((f) => f.slice(group.length + 1));
    return !wanted.length || wanted.some((value) => owned.includes(value));
  });
}

/** Options du panneau, déduites des projets : rien n'est proposé s'il n'y a rien à trouver. */
function filterGroups() {
  const count = (test) => PROJECTS.filter(test).length;
  const tags = [...new Set(PROJECTS.flatMap((p) => p.tags))]
    .map((tag) => [tag, count((p) => p.tags.includes(tag))])
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1]);
  return {
    ai: Object.entries(ui().aiType).filter(([type]) => count((p) => p.ai.some((use) => use.type === type))),
    setting: Object.entries(ui().settings).filter(([key]) => count((p) => p.setting.includes(key))),
    tag: tags.map(([tag]) => [tag, tag]),
  };
}

function renderFinder() {
  const t = ui();
  const group = (name, content) => `<div role="group" aria-label="${esc(t.groups[name])}"><p class="finder__title">${t.groups[name]}</p><div class="chips">${content}</div></div>`;
  const chip = (attr, value, label) => `<button class="chip" type="button" ${attr}="${esc(value)}">${esc(label)}</button>`;

  $("#finder-panel").innerHTML =
    group("sort", Object.entries(t.sorts).map(([key, label]) => chip("data-sort", key, label)).join("")) +
    Object.entries(filterGroups())
      .filter(([, options]) => options.length)
      .map(([name, options]) => group(name, options.map(([value, label]) => chip("data-filter", `${name}:${value}`, label)).join("")))
      .join("") +
    `<div class="finder__foot"><strong id="finder-results"></strong><button class="link-button" type="button" data-reset>${t.reset}</button></div>`;
}

/** Met à jour l'état des boutons sans les recréer, pour garder le focus clavier. */
function syncFinder(total) {
  $$("[data-sort]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sort === state.sort));
  $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", state.filters.has(b.dataset.filter)));
  $("#finder-count").textContent = state.filters.size;
  $("#finder-count").hidden = state.filters.size === 0;
  $("#finder-results").textContent = ui().results(total);
  $("#result-status").textContent = state.filters.size ? ui().results(total) : "";
}

function toggleFinder(open) {
  $("#finder-panel").hidden = !open;
  $("#finder-toggle").setAttribute("aria-expanded", open);
}

/* --- Cartouches --- */
/** Couleurs [fond, bordure, texte], attribuées à tour de rôle. */
const SHELLS = [
  ["#1B7F5C", "#115540", "#FFFFFF"],
  ["#F26419", "#A93F08", "#1E2421"],
  ["#F6AE2D", "#B0740C", "#1E2421"],
  ["#4A5852", "#2C3632", "#FFFFFF"],
];

function shellStyle(project) {
  const [face, edge, text] = project.color
    ? [project.color, `color-mix(in srgb, ${project.color}, #000 35%)`, "#FFFFFF"]
    : SHELLS[PROJECTS.indexOf(project) % SHELLS.length];
  return `--shell:${esc(face)};--edge:${esc(edge)};--on-shell:${text}`;
}

const cartridgeHTML = (project, i) => `
  <article class="cart" style="${shellStyle(project)};--i:${i}">
    <div class="cart__shell">
      <div class="cart__label">
        ${coverHTML(project)}
        ${project.ai.length ? `<div class="cart__badges">${project.ai.map((use) => badgeHTML(use.type)).join("")}</div>` : ""}
        <div class="cart__body">
          <h4><button class="cart__open" type="button" aria-haspopup="dialog" data-project="${esc(project.id)}">${esc(project.title)}</button></h4>
          <p>${esc(project.tagline[state.lang])}</p>
          ${tagsHTML(project)}
          <div class="cart__links">
            <span aria-hidden="true">${ui().details}</span>
            ${project.itch ? `<a href="${esc(project.itch)}" target="_blank" rel="noopener" aria-label="${ui().itch} : ${esc(project.title)}">${ui().itch}</a>` : ""}
          </div>
        </div>
      </div>
    </div>
  </article>`;

function renderProjects() {
  const found = PROJECTS.filter(matches).sort(SORTS[state.sort]);

  $("#projects").innerHTML = SECTIONS.map((section) => {
    const list = found.filter((project) => project.type === section.type);
    if (!list.length) return ""; // section vide : rien à afficher
    const long = !state.filters.size && list.length > PREVIEW_COUNT;
    const open = state.expanded.has(section.type);
    return `
      <section class="shelf" id="shelf-${section.type}">
        <h3 class="shelf__title">${esc(section[state.lang])} <span>${list.length}</span></h3>
        <div class="projects">${(long && !open ? list.slice(0, PREVIEW_COUNT) : list).map(cartridgeHTML).join("")}</div>
        ${long ? `<button class="btn btn--outline show-all" type="button" data-expand="${section.type}">${open ? ui().showLess : ui().showAll(list.length)}</button>` : ""}
      </section>`;
  }).join("");

  $("#empty").hidden = found.length > 0;
  syncFinder(found.length);
}

function renderSkills() {
  $("#skills").innerHTML = SKILLS.map((skill) => `
    <li class="skill"${skill.color ? ` style="--c:${skill.color}"` : ""}>
      ${VISUALS.skillIcons ? `<svg class="skill__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${skill.path}"/></svg>` : `<span class="skill__icon slot" aria-hidden="true"></span>`}${esc(skill.name)}
    </li>`).join("");
}

/* ==========================================================================
   5. Fiche projet (<dialog> gère Échap et le focus clavier)
   ========================================================================== */
function openProject(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;
  const t = ui();
  const lang = state.lang;

  $("#modal-content").innerHTML = `
    ${coverHTML(project, { large: true, lazy: false })}
    <div class="modal__body">
      <div><h2 id="modal-title">${esc(project.title)}</h2>${tagsHTML(project)}${project.noGenAI ? `<p class="no-gen">${t.noGenAI}</p>` : ""}</div>
      ${project.ai.map((use) => `<div class="ai-note ai-note--${use.type}">${badgeHTML(use.type)}<p>${esc(use.note[lang])}</p></div>`).join("")}
      <section><h3>${t.context}</h3><p>${esc(project.context[lang])}</p></section>
      <section><h3>${t.role}</h3><p>${esc(project.role[lang])}</p></section>
      ${project.challenges ? `<section><h3>${t.challenges}</h3><ul>${project.challenges[lang].map((c) => `<li>${esc(c)}</li>`).join("")}</ul></section>` : ""}
      <div class="actions">
        ${project.itch ? `<a class="btn btn--primary" href="${esc(project.itch)}" target="_blank" rel="noopener">${t.itch}</a>` : ""}
        ${project.github ? `<a class="btn btn--outline" href="${esc(project.github)}" target="_blank" rel="noopener">${t.github}</a>` : ""}
      </div>
    </div>`;
  $("#modal").showModal();
  raiseFx();
  $("#modal").scrollTop = 0;
}

/* --- Visionneuse du CV --- */
function openCV() {
  $("#cv-pages").innerHTML = PROFILE.cvPages
    .map((src, i) => `<img class="cv__page" src="${esc(src)}" alt="${esc(ui().cvAlt(i + 1))}">`).join("");
  $$(".cv__page").forEach((img) => img.addEventListener("error", () => {
    const message = document.createElement("p");
    message.textContent = ui().cvMissing;
    img.replaceWith(message);
  }));
  zoomCV(false);
  $("#cv").showModal();
  raiseFx();
  $("#cv-pages").scrollTo(0, 0);
}

/** Zoome en gardant sous la souris (ou au centre) le point visé. */
function zoomCV(zoomed, clientX, clientY) {
  const pages = $("#cv-pages");
  const box = pages.getBoundingClientRect();
  const x = clientX === undefined ? box.width / 2 : clientX - box.left;
  const y = clientY === undefined ? box.height / 2 : clientY - box.top;
  const relX = (pages.scrollLeft + x) / pages.scrollWidth, relY = (pages.scrollTop + y) / pages.scrollHeight;
  pages.classList.toggle("is-zoomed", zoomed);
  $("#cv-zoom").setAttribute("aria-pressed", zoomed);
  pages.scrollTo(relX * pages.scrollWidth - x, relY * pages.scrollHeight - y);
}
const isCVZoomed = () => $("#cv-pages").classList.contains("is-zoomed");

/* ==========================================================================
   6. Copie de l'email
   ========================================================================== */
let copyTimer;
async function copyEmail() {
  const button = $("#copy-email");
  let message = ui().copied;
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    document.dispatchEvent(new Event("email-copied")); // écouté par cursor.js
  }
  catch { message = ui().copyFailed; }

  button.textContent = message;
  $("#copy-status").textContent = message; // annoncé aux lecteurs d'écran
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    button.textContent = state.lang === "en" ? EN["contact.copy"] : FR["contact.copy"];
    $("#copy-status").textContent = "";
  }, 2000);
}

/* ==========================================================================
   7. Thème clair / sombre (le choix initial est fait dans le <head>)
   ========================================================================== */
const isDark = () => document.documentElement.dataset.theme === "dark";

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#theme").setAttribute("aria-checked", dark);
  $('meta[name="theme-color"]').content = dark ? "#171C1A" : "#FAF9F5";
}

/** Le nouveau thème s'ouvre en cercle depuis l'interrupteur, si le navigateur le permet. */
function toggleTheme() {
  const dark = !isDark();
  storage.set("theme", dark ? "dark" : "light");
  if (!document.startViewTransition || !motionOK()) { applyTheme(dark); return; }

  const box = $("#theme").getBoundingClientRect();
  const x = box.left + box.width / 2, y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => applyTheme(dark)).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 480, easing: "cubic-bezier(.3,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => { /* transition interrompue : le thème est déjà appliqué */ });
}

/* ==========================================================================
   8. Game feel
   Les rebonds simples (boutons, cartes) sont en CSS avec --spring.
   Tout est désactivé si le visiteur a demandé moins d'animations.
   ========================================================================== */
const motionOK = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
const PARTICLE_COLORS = ["#1B7F5C", "#F26419", "#F6AE2D"];

/** Remet curseur et particules au-dessus de la fiche projet qui vient de s'ouvrir. */
function raiseFx() {
  const fx = $("#fx");
  if (!fx.showPopover) return; // navigateur ancien : les effets restent sous la fiche
  if (fx.matches(":popover-open")) fx.hidePopover();
  fx.showPopover();
}

/** La cartouche s'enfonce comme dans une console, puis la fiche s'ouvre. */
async function insertCartridge(button) {
  const cart = button.closest(".cart");
  if (motionOK()) {
    await cart.animate(
      [{ translate: "0 0" }, { translate: "0 -10px", offset: 0.35, easing: "cubic-bezier(.6,0,.9,.4)" }, { translate: "0 20px" }],
      { duration: 210 },
    ).finished.catch(() => {});
    cart.animate([{ translate: "0 20px" }, { translate: "0 0" }], { duration: 500, easing: "cubic-bezier(.2,1.6,.4,1)" });
  }
  openProject(button.dataset.project);
}

/** Saut avec anticipation, étirement et écrasement à l'atterrissage. */
function hop(el, { height = 16, delay = 0 } = {}) {
  if (!motionOK() || el.dataset.hopping) return;
  el.dataset.hopping = "1";
  el.animate([
    { transform: "none", easing: "ease-out" },
    { transform: "scale(1.15,.8)", offset: 0.15, easing: "cubic-bezier(.2,.7,.4,1)" },
    { transform: `translateY(-${height}px) scale(.92,1.12)`, offset: 0.45, easing: "cubic-bezier(.6,0,.9,.5)" },
    { transform: "scale(1.18,.78)", offset: 0.7, easing: "ease-out" },
    { transform: "scale(.96,1.05)", offset: 0.85 },
    { transform: "none" },
  ], { duration: 520, delay }).finished.finally(() => { delete el.dataset.hopping; });
}

/** Gerbe de petits carrés aux couleurs du site. */
function burst(x, y, count = 8, power = 60) {
  if (!motionOK()) return;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("i");
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
    const distance = power * (0.6 + Math.random() * 0.7);
    const dx = Math.cos(angle) * distance, dy = Math.sin(angle) * distance;
    bit.className = "particle";
    bit.style.cssText = `left:${x}px;top:${y}px;background:${PARTICLE_COLORS[i % 3]}`;
    $("#fx").append(bit);
    bit.animate([
      { transform: "translate(-50%,-50%) scale(1.2)" },
      { transform: `translate(${dx}px,${dy}px) rotate(${dx * 3}deg) scale(1)`, offset: 0.55, easing: "ease-in" },
      { transform: `translate(${dx * 1.15}px,${dy + 45}px) rotate(${dx * 5}deg) scale(0)` },
    ], { duration: 560 + Math.random() * 220, easing: "cubic-bezier(.1,.8,.3,1)" }).finished.finally(() => bit.remove());
  }
}

/** Découpe le titre en lettres ; les lecteurs d'écran lisent toujours la phrase entière. */
function splitTitle() {
  const title = $("#hero-title");
  title.setAttribute("aria-label", title.innerText.replace(/\s+/g, " "));
  title.innerHTML = title.innerHTML.split(/<br\s*\/?>/).map((line) =>
    line.split(" ").map((word) =>
      `<span class="word" aria-hidden="true">${[...word].map((c) => `<span class="letter">${esc(c)}</span>`).join("")}</span>`,
    ).join(" "),
  ).join("<br>");

  $$(".letter").forEach((letter, i) => {
    letter.addEventListener("pointerenter", () => hop(letter));
    hop(letter, { height: 22, delay: 150 + i * 28 }); // une seule fois, à l'arrivée
  });
}

/** Les cartes s'inclinent vers le curseur, puis reviennent avec un rebond. */
function initTilt() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const selector = ".cart";
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(selector);
    if (!card || !motionOK()) return;
    const box = card.getBoundingClientRect();
    card.classList.add("is-tilting");
    card.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 9}deg`);
    card.style.setProperty("--rx", `${(0.5 - (e.clientY - box.top) / box.height) * 9}deg`);
  }, { passive: true });
  document.addEventListener("pointerout", (e) => {
    const card = e.target.closest?.(selector);
    if (!card || card.contains(e.relatedTarget)) return;
    card.classList.remove("is-tilting");
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
  });
}

function initJuice() {
  raiseFx();
  splitTitle();
  initTilt();
  $$(".skill").forEach((skill) => skill.addEventListener("pointerenter", () => hop(skill.querySelector(".skill__icon"), { height: 12 })));

  // La mascotte (ou son emplacement) saute au survol, plus haut au clic
  const mascot = $("#mascot");
  mascot.addEventListener("pointerenter", () => hop(mascot, { height: 26 }));
  mascot.addEventListener("click", (e) => { hop(mascot, { height: 50 }); burst(e.clientX, e.clientY, 16, 120); });

  // Particules au clic. Au clavier (detail = 0), elles partent du centre du bouton.
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".btn, .chip, .lang button, .theme");
    if (!target) return;
    const box = target.getBoundingClientRect();
    const x = e.detail ? e.clientX : box.left + box.width / 2;
    const y = e.detail ? e.clientY : box.top + box.height / 2;
    if (target.id === "copy-email") burst(x, y, 22, 110); else burst(x, y);
  }, true); // capture : avant qu'un nouveau rendu ne retire le bouton
}

/* ==========================================================================
   9. Démarrage
   ========================================================================== */
captureFrench();
applyProfile();
applyTheme(isDark());
renderSkills();
setLanguage(initialLanguage());
$("#year").textContent = new Date().getFullYear();

$("#theme").addEventListener("click", toggleTheme);
$$("[data-lang]").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

$("#finder-toggle").addEventListener("click", () => toggleFinder($("#finder-panel").hidden));
document.addEventListener("click", (e) => { if (!e.target.closest("#finder")) toggleFinder(false); });
$("#finder").addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || $("#finder-panel").hidden) return;
  toggleFinder(false);
  $("#finder-toggle").focus();
});

$("#projets").addEventListener("click", (e) => {
  const { sort, filter, reset, expand, project } = e.target.closest("button")?.dataset ?? {};
  if (project) { insertCartridge(e.target.closest("button")); return; }
  if (sort) state.sort = sort;
  else if (filter) { if (!state.filters.delete(filter)) state.filters.add(filter); }
  else if (reset !== undefined) { state.filters.clear(); state.sort = "pick"; }
  else if (expand) { if (!state.expanded.delete(expand)) state.expanded.add(expand); }
  else return;
  renderProjects();
  if (expand && !state.expanded.has(expand)) $(`#shelf-${expand}`).scrollIntoView();
});

$$(".modal").forEach((modal) => {
  modal.querySelector(".modal__close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); // clic hors de la fenêtre
});

$("#cv-open").addEventListener("click", (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return; // nouvel onglet : on laisse faire le navigateur
  e.preventDefault();
  openCV();
});
$("#cv-zoom").addEventListener("click", () => zoomCV(!isCVZoomed()));
$("#cv-pages").addEventListener("click", (e) => {
  if (e.target.matches(".cv__page")) zoomCV(!isCVZoomed(), e.clientX, e.clientY);
});

$("#copy-email").addEventListener("click", copyEmail);

initJuice();
