/* ==========================================================================
   CURSEUR
   Un point suit la souris au pixel près, un rond élastique le suit et se transforme :
     - fond de page      rond, étiré par la vitesse
     - carte de projet   grand disque avec le mot « Voir »
     - page du CV        disque « + » ou « − »
     - bouton, lien      épouse la forme de l'élément
     - texte             barre fine, comme pour une sélection
     - titre             grand anneau
     - compétence        prend la couleur du logo
   Clic : écrasement et onde. Email copié : coche.
   Le curseur normal est conservé au tactile et si le visiteur réduit les animations.
   Pour retirer l'effet : supprime ce fichier et sa balise <script>.
   ========================================================================== */
"use strict";

(function initCursor() {
  const canHover = matchMedia("(hover: hover) and (pointer: fine)");
  if (!canHover.matches || !motionOK() || matchMedia("(forced-colors: active)").matches) return;

  const blob = $("#cursor"), dot = $("#cursor-dot"), label = $("#cursor-label");
  const SPRING = { stiffness: 520, damping: 32 };

  /** Couleur selon la zone survolée, du plus précis au plus général. */
  const ZONES = [
    [".service--studio, .contact", "#F6AE2D"],
    [".service--freelance, .ai__intro", "#1E2421"],
    [".badge-ai--gameplay", "#F6AE2D"],
    ["body", "#F26419"],
  ];

  /** Forme selon l'élément survolé : la première règle qui correspond gagne. */
  const SHAPES = [
    { on: ".btn, .chip, .lang button, .theme, .nav a, .brand, .quick-links a, .card__links a, .modal__close, .link-button", mode: "wrap" },
    { on: ".card", mode: "view", size: 78 },
    { on: ".cv__page", mode: "view", size: 52, label: () => (isCVZoomed() ? "−" : "+") },
    { on: ".skill", mode: "tint", size: 64 },
    { on: ".letter, h1", mode: "ring", size: 84 },
    { on: "p, li, dd, dt, h2, h3", mode: "text" },
  ];

  // Chaque propriété animée est un petit ressort : valeur, vitesse, cible
  const spring = (value) => ({ value, speed: 0, target: value });
  const body = { x: spring(0), y: spring(0), w: spring(24), h: spring(24), r: spring(12) };
  const mouse = { x: 0, y: 0, down: false, seen: false };
  let mode = "idle", element = null, frame = 0, last = 0, flashing = false;

  /** Choisit forme et couleur d'après l'élément sous la souris. */
  function inspect(target) {
    if (!target?.closest) return;
    const shape = SHAPES.find((s) => target.closest(s.on));
    mode = shape?.mode ?? "idle";
    element = shape ? target.closest(shape.on) : null;
    blob.dataset.mode = mode;

    const zone = ZONES.find(([selector]) => target.closest(selector));
    const color = (mode === "tint" && getComputedStyle(element).getPropertyValue("--c").trim()) || zone?.[1] || "#F26419";
    blob.style.setProperty("--cursor", color);
    if (!flashing) label.textContent = shape?.label?.() ?? (mode === "view" ? ui().view : "");
    if (mode !== "wrap") {
      const [w, h] = mode === "text" ? [3, 28] : [shape?.size ?? 24, shape?.size ?? 24];
      body.w.target = w;
      body.h.target = h;
      body.r.target = Math.min(w, h) / 2;
    }
  }

  function setTargets() {
    if (flashing) { // la coche se place au-dessus de la souris, sans cacher « Copié ! »
      body.x.target = mouse.x;
      body.y.target = mouse.y - 62;
      body.w.target = body.h.target = 46;
      body.r.target = 23;
      return;
    }
    if (mode === "wrap" && element?.isConnected) {
      // Se cale sur l'élément, avec une légère attirance vers la souris
      const box = element.getBoundingClientRect();
      const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
      body.x.target = cx + (mouse.x - cx) * 0.06;
      body.y.target = cy + (mouse.y - cy) * 0.06;
      body.w.target = box.width + 12;
      body.h.target = box.height + 12;
      body.r.target = Math.min((parseFloat(getComputedStyle(element).borderRadius) || 6) + 6, body.h.target / 2);
    } else {
      body.x.target = mouse.x;
      body.y.target = mouse.y;
    }
  }

  function step(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    setTargets();

    let moving = false;
    for (const s of Object.values(body)) {
      // Deux demi-pas : le ressort reste stable même à 30 images par seconde
      for (let i = 0; i < 2; i++) {
        s.speed += ((s.target - s.value) * SPRING.stiffness - s.speed * SPRING.damping) * (dt / 2);
        s.value += s.speed * (dt / 2);
      }
      if (Math.abs(s.speed) > 1 || Math.abs(s.target - s.value) > 0.1) moving = true;
    }

    // Au repos, le rond s'étire dans le sens du mouvement
    const speed = Math.hypot(body.x.speed, body.y.speed);
    const stretch = mode === "idle" ? Math.min(speed / 3500, 0.45) : 0;
    const angle = stretch > 0.02 ? Math.atan2(body.y.speed, body.x.speed) : 0;
    const press = mouse.down ? (mode === "wrap" ? 0.94 : 0.72) : 1;

    const w = Math.max(body.w.value, 2), h = Math.max(body.h.value, 2);
    blob.style.width = `${w}px`;
    blob.style.height = `${h}px`;
    blob.style.borderRadius = `${Math.max(body.r.value, 1)}px`;
    blob.style.transform = `translate(${body.x.value - w / 2}px,${body.y.value - h / 2}px) rotate(${angle}rad) scale(${(1 + stretch) * press},${(1 - stretch * 0.6) * press})`;
    dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;

    // La boucle s'arrête quand plus rien ne bouge
    frame = moving || mouse.down ? requestAnimationFrame(step) : 0;
  }
  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  /** Onde au clic. */
  function ripple(x, y) {
    const ring = document.createElement("i");
    ring.className = "cursor-ripple";
    ring.style.cssText = `left:${x}px;top:${y}px;border-color:${blob.style.getPropertyValue("--cursor")}`;
    $("#fx").append(ring);
    ring.animate([{ scale: 0.2, opacity: 1 }, { scale: 1, opacity: 0 }], { duration: 420, easing: "cubic-bezier(.1,.7,.3,1)" })
      .finished.finally(() => ring.remove());
  }

  function show(visible) {
    blob.hidden = dot.hidden = !visible;
    document.documentElement.classList.toggle("has-cursor", visible);
  }

  /** Cache le curseur animé et rend celui du système, jusqu'au prochain mouvement dans la page. */
  function release() {
    show(false);
    mouse.seen = mouse.down = false;
  }

  /** Vrai sur la barre de défilement de la page, d'une fiche ou du CV. */
  function onScrollbar(e) {
    const root = document.documentElement;
    if (e.clientX >= root.clientWidth) return true;
    return Boolean(e.target.matches?.(".modal, .cv__pages"))
      && e.clientX >= e.target.getBoundingClientRect().left + e.target.clientWidth
      && e.clientX < e.target.getBoundingClientRect().right;
  }

  document.addEventListener("pointermove", (e) => {
    // Pendant qu'on tire la barre, le navigateur n'envoie plus la position : le curseur resterait figé
    if (e.pointerType !== "mouse" || onScrollbar(e)) { release(); return; }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!mouse.seen) { // première apparition : pas de glissade depuis le coin de l'écran
      mouse.seen = true;
      body.x.value = mouse.x;
      body.y.value = mouse.y;
      show(true);
    }
    inspect(e.target);
    wake();
  }, { passive: true });

  // La page peut bouger ou changer sous une souris immobile
  const recheck = () => {
    if (!mouse.seen) return;
    inspect(document.elementFromPoint(mouse.x, mouse.y));
    wake();
  };
  document.addEventListener("scroll", recheck, { passive: true, capture: true });
  document.addEventListener("click", () => setTimeout(recheck, 60));
  $$(".modal").forEach((modal) => {
    modal.addEventListener("close", recheck);
    modal.addEventListener("animationend", recheck);
  });

  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    if (onScrollbar(e)) { release(); return; }
    mouse.down = true;
    ripple(e.clientX, e.clientY);
    wake();
  });
  const up = () => { mouse.down = false; wake(); };
  document.addEventListener("pointerup", up);
  document.addEventListener("pointercancel", up);
  document.addEventListener("dragend", up);

  document.documentElement.addEventListener("mouseleave", release);

  // Coche quand l'email est copié
  document.addEventListener("email-copied", () => {
    flashing = true;
    blob.classList.add("is-done");
    label.textContent = "✓";
    wake();
    setTimeout(() => { flashing = false; blob.classList.remove("is-done"); recheck(); }, 1100);
  });
})();
