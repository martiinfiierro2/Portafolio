import { useEffect, useLayoutEffect, useRef } from "react";
import { cancelProjectTransition, reconcileProjectTransition } from "../lib/projectTransition";

const groups = [
  ".case-cover", ".case-heading", ".case-intro",
  ".about-heading", ".about-copy",
  ".contact", ".not-found",
].join(", ");

const milliseconds = value => Number.parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000);

function drawHero(hero, easing) {
  const styles = getComputedStyle(hero);
  const duration = milliseconds(styles.getPropertyValue("--hero-draw-duration"));
  const stagger = milliseconds(styles.getPropertyValue("--hero-draw-stagger"));
  const writeDuration = milliseconds(styles.getPropertyValue("--hero-write-duration"));
  const writeStagger = milliseconds(styles.getPropertyValue("--hero-write-stagger"));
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
    const key = () => {
      keyboard.current = true;
      active.current.forEach(animation => animation.cancel());
      cancelProjectTransition();
    };
    const pointer = () => { keyboard.current = false; };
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
    if (!main?.animate || keyboard.current || motion.matches || hash || document.documentElement.hasAttribute("data-project-transition")) return;

    const styles = getComputedStyle(document.documentElement);
    const duration = milliseconds(styles.getPropertyValue("--duration-enter"));
    const stagger = milliseconds(styles.getPropertyValue("--stagger-enter"));
    const distance = styles.getPropertyValue("--distance-enter").trim();
    const easing = styles.getPropertyValue("--ease-out").trim();
    if (!(duration > 0)) return;

    const hero = main.querySelector(".hero");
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
