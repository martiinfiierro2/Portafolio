import { useEffect, useLayoutEffect, useRef } from "react";
import { cancelProjectTransition, reconcileProjectTransition } from "../lib/projectTransition";

const groups = [
  ".case-cover", ".case-heading", ".case-intro",
  ".about-heading", ".about-copy",
  ".contact", ".not-found",
].join(", ");

const milliseconds = value => Number.parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000);

// Se decide una vez por carga: la intro solo se ve en la primera página de la sesión.
const introKey = "mf-intro";
let introPending = (() => {
  try {
    const seen = sessionStorage.getItem(introKey);
    sessionStorage.setItem(introKey, "1");
    return !seen;
  } catch {
    return false;
  }
})();

// El escritorio se monta de abajo arriba con su contador; el texto entra cuando termina.
function buildDesk(hero, easing) {
  const styles = getComputedStyle(hero);
  const build = milliseconds(styles.getPropertyValue("--hero-intro-build-duration"));
  const hold = milliseconds(styles.getPropertyValue("--hero-intro-hold"));
  const fade = milliseconds(styles.getPropertyValue("--hero-intro-fade-duration"));
  if (!(build > 0)) return null;

  const label = hero.querySelector(".hero-intro-label");
  const count = label.querySelector("b");
  const reveal = hero.querySelector(".hero-desk-art").animate([
    { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" },
  ], { duration: build, easing: styles.getPropertyValue("--hero-intro-build-ease").trim() || easing, fill: "backwards", id: "hero-intro-build" });
  const animations = [reveal, label.animate([
    { opacity: 0 }, { opacity: 1, offset: fade / (build + hold + fade) }, { opacity: 1, offset: (build + hold) / (build + hold + fade) }, { opacity: 0 },
  ], { duration: build + hold + fade, id: "hero-intro-label" })];

  // La cabecera y el pie esperan a que el escritorio esté montado.
  document.querySelectorAll(".header, .footer").forEach(element => animations.push(element.animate([
    { opacity: 0 }, { opacity: 1 },
  ], { duration: fade, delay: build + hold, easing, fill: "backwards", id: "hero-intro-frame" })));

  let frame;
  const tick = () => {
    const progress = reveal.effect.getComputedTiming().progress ?? 1;
    count.textContent = `${Math.round(progress * 100)}%`;
    if (reveal.playState === "running") frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  reveal.finished.then(() => { introPending = false; count.textContent = "100%"; }, () => cancelAnimationFrame(frame));
  return { animations, delay: build + hold };
}

function drawHero(hero, easing) {
  const styles = getComputedStyle(hero);
  const duration = milliseconds(styles.getPropertyValue("--hero-draw-duration"));
  const stagger = milliseconds(styles.getPropertyValue("--hero-draw-stagger"));
  const writeDuration = milliseconds(styles.getPropertyValue("--hero-write-duration"));
  const writeStagger = milliseconds(styles.getPropertyValue("--hero-write-stagger"));
  const intro = introPending ? buildDesk(hero, easing) : null;
  if (intro) {
    // Con el escritorio ya montado, solo se escribe el texto.
    const text = hero.querySelectorAll(".hero-greeting, .hero-name-word, .hero-role, .hero-link-label, .hero-link svg");
    text.forEach((element, index) => intro.animations.push(element.animate(element.matches("svg")
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
    { duration: writeDuration, delay: intro.delay + index * writeStagger, easing, fill: "backwards", id: "hero-write" })));
    return intro.animations;
  }
  if (!(duration > 0)) return [];

  const strokes = Array.from(hero.querySelectorAll("[data-desk-trace-group]"));
  const total = duration + Math.max(0, strokes.length - 1) * stagger;
  const animations = strokes.map((element, index) => element.animate([
    { strokeDashoffset: "1" }, { strokeDashoffset: "0" },
  ], { duration, delay: index * stagger, easing, fill: "backwards", id: "hero-draw" }));

  // Solo se trazan 84 contornos existentes; el SVG completo sigue siendo una imagen cacheada.
  animations.push(hero.querySelector(".hero-desk-trace").animate([
    { opacity: 1 }, { opacity: 1, offset: .78 }, { opacity: 0 },
  ], { duration: total, fill: "backwards", id: "hero-trace-finish" }));
  animations.push(hero.querySelector(".hero-desk-art").animate([
    { opacity: 0 }, { opacity: 1 },
  ], { duration: duration * .55, delay: duration * .45, easing, fill: "backwards", id: "hero-details" }));

  const text = hero.querySelectorAll(".hero-greeting, .hero-name-word, .hero-role, .hero-link-label");
  text.forEach((element, index) => animations.push(element.animate([
    { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" },
  ], { duration: writeDuration, delay: stagger * 2 + index * writeStagger, easing, fill: "backwards", id: "hero-write" })));
  // Los enlaces conservan su caja de interacción mientras se dibujan sus etiquetas.
  hero.querySelectorAll(".hero-link svg").forEach((element, index) => animations.push(element.animate([
    { opacity: 0 }, { opacity: 1 },
  ], { duration: writeDuration, delay: stagger * 2 + (4 + index) * writeStagger, easing, fill: "backwards", id: "hero-link-arrow" })));
  return animations;
}

function dropProjects(work, easing) {
  const styles = getComputedStyle(work);
  const duration = milliseconds(styles.getPropertyValue("--projects-drop-duration"));
  const stagger = milliseconds(styles.getPropertyValue("--projects-drop-stagger"));
  const titleDuration = milliseconds(styles.getPropertyValue("--projects-title-duration"));
  if (!(duration > 0)) return [];
  const cards = Array.from(work.querySelectorAll(".project-item"));
  const fanTop = work.querySelector(".projects-fan").getBoundingClientRect().top;
  const gap = Math.min(stagger, 240 / Math.max(1, cards.length - 1));
  const animations = cards.map((element, index) => element.animate([
    { transform: `translateY(-${element.getBoundingClientRect().bottom - fanTop + 16}px)`, easing },
    { transform: "translateY(3px)", offset: .88, easing },
    { transform: "none" },
  ], { duration, delay: index * gap, fill: "backwards", id: "project-drop" }));
  animations.push(work.querySelector(".section-heading h1").animate([
    { transform: "translateY(-110%)" }, { transform: "none" },
  ], { duration: titleDuration, delay: duration + Math.max(0, cards.length - 1) * gap, easing, fill: "backwards", id: "projects-title-drop" }));
  return animations;
}

export default function usePageEntrance(mainRef, pathname, hash) {
  const keyboard = useRef(false);
  const active = useRef([]);

  useEffect(() => {
    // Un clic o una tecla saltan la intro y dejan la portada completa.
    const skipIntro = () => {
      if (!active.current.some(animation => animation.id === "hero-intro-build")) return;
      introPending = false;
      active.current.forEach(animation => animation.cancel());
    };
    const key = () => {
      keyboard.current = true;
      skipIntro();
      active.current.forEach(animation => animation.cancel());
      cancelProjectTransition();
    };
    const pointer = () => {
      keyboard.current = false;
      skipIntro();
    };
    const click = event => { keyboard.current = event.detail === 0; };
    document.addEventListener("keydown", key, true);
    document.addEventListener("pointerdown", pointer, true);
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("keydown", key, true);
      document.removeEventListener("pointerdown", pointer, true);
      document.removeEventListener("click", click, true);
      cancelProjectTransition();
    };
  }, []);

  useLayoutEffect(() => {
    reconcileProjectTransition(pathname);
    const main = mainRef.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    // La portada compartida ya tiene su propia transición. Los enlaces a secciones son inmediatos.
    if (!main?.animate || keyboard.current || motion.matches || hash || document.documentElement.hasAttribute("data-project-transition")) {
      introPending = false;
      return;
    }

    const styles = getComputedStyle(document.documentElement);
    const duration = milliseconds(styles.getPropertyValue("--duration-enter"));
    const stagger = milliseconds(styles.getPropertyValue("--stagger-enter"));
    const distance = styles.getPropertyValue("--distance-enter").trim();
    const easing = styles.getPropertyValue("--ease-out").trim();
    if (!(duration > 0)) return;

    const hero = main.querySelector(".hero");
    // Si la sesión empieza en otra página, la intro ya no se muestra.
    if (!hero) introPending = false;
    const work = main.querySelector(".work");
    const visible = Array.from(main.querySelectorAll(groups)).filter(element => {
      const bounds = element.getBoundingClientRect();
      return bounds.height > 0 && bounds.top < innerHeight && bounds.bottom > 0;
    });
    const animations = hero ? drawHero(hero, easing) : work ? dropProjects(work, easing) : visible.map((element, index) => {
      // La imagen conserva su encuadre y no cambia la geometría de la cabecera.
      const frames = element.matches(".case-cover")
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ opacity: 0, transform: `translateY(${distance})` }, { opacity: 1, transform: "none" }];
      return element.animate(frames, { duration, delay: index * stagger, easing, fill: "backwards", id: "page-entrance" });
    });
    active.current = animations;
    const cancel = () => {
      animations.forEach(animation => animation.cancel());
      if (active.current === animations) active.current = [];
    };
    motion.addEventListener("change", cancel);
    return () => {
      cancel();
      motion.removeEventListener("change", cancel);
    };
  }, [mainRef, pathname, hash]);
}
