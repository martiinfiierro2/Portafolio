import { flushSync } from "react-dom";
import { basename } from "./language";

let current;
const milliseconds = value => Number.parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000);

function waitForDestination(to, signal) {
  const slug = to.split("/").at(-1);
  const find = () => document.querySelector(`.case [data-project-cover="${slug}"] .cover-art`);
  const image = find();
  if (image || signal.aborted) return Promise.resolve(image);
  return new Promise(resolve => {
    const finish = image => {
      observer.disconnect();
      signal.removeEventListener("abort", abort);
      resolve(image);
    };
    const abort = () => finish(null);
    const observer = new MutationObserver(() => { const image = find(); if (image) finish(image); });
    observer.observe(document.querySelector("main"), { childList: true, subtree: true });
    signal.addEventListener("abort", abort, { once: true });
  });
}

function imagePlacement(image) {
  const frame = image.getBoundingClientRect();
  const styles = getComputedStyle(image);
  const scale = (styles.objectFit === "contain" ? Math.min : Math.max)(frame.width / image.naturalWidth, frame.height / image.naturalHeight);
  const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
  const [horizontal, vertical] = styles.objectPosition.split(" ");
  const offset = (space, position) => position.endsWith("%") ? space * Number.parseFloat(position) / 100 : Number.parseFloat(position);
  return { x: frame.left + offset(frame.width - width, horizontal), y: frame.top + offset(frame.height - height, vertical), width, height };
}

function corners(element) {
  const styles = getComputedStyle(element);
  return [styles.borderTopLeftRadius, styles.borderTopRightRadius, styles.borderBottomRightRadius, styles.borderBottomLeftRadius].join(" ");
}

function visibleSourceFrame(image) {
  const bounds = [image, image.closest(".project-preview-media"), image.closest(".project-card-panel")].filter(Boolean).map(element => element.getBoundingClientRect());
  const left = Math.max(...bounds.map(rect => rect.left)), top = Math.max(...bounds.map(rect => rect.top));
  return { left, top, right: Math.max(left, Math.min(...bounds.map(rect => rect.right))), bottom: Math.max(top, Math.min(...bounds.map(rect => rect.bottom))) };
}

async function moveOriginalImage(run, image, update) {
  const site = document.querySelector(".site"), work = image.closest(".work");
  const from = imagePlacement(image), sourceFrame = visibleSourceFrame(image), sourceCorners = corners(image);
  const sourceBounds = work.getBoundingClientRect(), sourceStyles = getComputedStyle(work);
  const styles = getComputedStyle(document.documentElement);
  const duration = milliseconds(styles.getPropertyValue("--duration-route"));
  const easing = styles.getPropertyValue("--ease-in-out").trim();

  // Conservamos solo el listado saliente durante su fundido, fuera del flujo y del árbol accesible.
  const outgoing = work.cloneNode(true);
  outgoing.classList.add("project-transition-outgoing");
  outgoing.inert = true;
  outgoing.setAttribute("aria-hidden", "true");
  [outgoing, ...outgoing.querySelectorAll("[id]")].forEach(element => element.removeAttribute("id"));
  Object.assign(outgoing.style, { left: `${sourceBounds.left}px`, top: `${sourceBounds.top}px`, width: `${sourceBounds.width}px`, height: `${sourceBounds.height}px`, margin: "0", paddingTop: sourceStyles.paddingTop, paddingBottom: sourceStyles.paddingBottom });

  // Esta capa usa el archivo original a su resolución completa, nunca una captura de la miniatura.
  const flight = document.createElement("div"), original = document.createElement("img");
  flight.className = "project-image-flight";
  flight.setAttribute("aria-hidden", "true");
  flight.inert = true;
  // El marco también viaja: con contain quedan bandas fuera de la imagen.
  // El color se conserva aunque la portada real esté oculta durante la transición.
  const coverStyles = getComputedStyle(image.closest(".project-cover"));
  flight.style.backgroundColor = coverStyles.getPropertyValue("--cover-field").trim() || coverStyles.backgroundColor;
  original.src = image.currentSrc || image.src;
  original.alt = "";
  original.width = image.naturalWidth;
  original.height = image.naturalHeight;
  Object.assign(original.style, { width: `${image.naturalWidth}px`, height: `${image.naturalHeight}px` });
  const transform = placement => `translate3d(${placement.x}px, ${placement.y}px, 0) scale(${placement.width / image.naturalWidth})`;
  original.style.transform = transform(from);
  flight.append(original);
  site.append(outgoing, flight);

  let removeViewportListeners = () => {};
  run.releaseImage = () => { removeViewportListeners(); outgoing.remove(); flight.remove(); };
  let viewport = flight.getBoundingClientRect();
  const clip = (frame, radius) => `inset(${frame.top - viewport.top}px ${viewport.right - frame.right}px ${viewport.bottom - frame.bottom}px ${frame.left - viewport.left}px round ${radius})`;
  flight.style.clipPath = clip(sourceFrame, sourceCorners);
  const exit = outgoing.animate([{ opacity: 1 }, { opacity: 0 }], { duration: Math.min(duration, milliseconds(styles.getPropertyValue("--t-hover"))), easing: "ease", fill: "forwards", id: "project-list-exit" });
  run.animations.push(exit);
  exit.finished.catch(() => {}).then(() => outgoing.remove());

  update();
  const destination = await waitForDestination(run.to, run.controller.signal);
  if (run.controller.signal.aborted) return false;
  await Promise.all([document.fonts.ready, original.decode().catch(() => {}), destination.decode().catch(() => {})]);
  if (run.controller.signal.aborted) return false;
  window.scrollTo({ top: 0, behavior: "instant" });
  // La ruta nueva puede cambiar el ancho útil al aparecer/desaparecer la barra de scroll.
  viewport = flight.getBoundingClientRect();
  flight.style.clipPath = clip(sourceFrame, sourceCorners);
  const to = imagePlacement(destination), destinationFrame = destination.getBoundingClientRect();
  const destinationCorners = corners(destination.closest(".project-cover"));
  const imageMotion = original.animate([{ transform: transform(from) }, { transform: transform(to) }], { duration, easing, fill: "both", id: "project-image-flight" });
  const frameMotion = flight.animate([{ clipPath: clip(sourceFrame, sourceCorners) }, { clipPath: clip(destinationFrame, destinationCorners) }], { duration, easing, fill: "both", id: "project-image-clip" });
  imageMotion.startTime = frameMotion.startTime = document.timeline.currentTime;
  run.animations.push(imageMotion, frameMotion);

  const startX = window.scrollX, startY = window.scrollY;
  const stop = () => { if (current === run) cancelProjectTransition(); };
  const scroll = () => { if (window.scrollX !== startX || window.scrollY !== startY) stop(); };
  window.addEventListener("resize", stop);
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });
  window.addEventListener("scroll", scroll, { passive: true });
  removeViewportListeners = () => {
    window.removeEventListener("resize", stop);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
    window.removeEventListener("scroll", scroll);
  };
  await Promise.allSettled([imageMotion.finished, frameMotion.finished]);
  return current === run && !run.controller.signal.aborted;
}

async function revealProjectText(run) {
  const root = document.documentElement, styles = getComputedStyle(root);
  const duration = milliseconds(styles.getPropertyValue("--project-text-duration"));
  const delay = milliseconds(styles.getPropertyValue("--project-text-delay"));
  const distance = styles.getPropertyValue("--project-text-distance").trim();
  const easing = styles.getPropertyValue("--ease-out").trim();
  run.animations = duration > 0 ? [...document.querySelectorAll(".case > :not(.case-cover)")].map(element => element.animate([
    { opacity: 0, transform: `translateY(${distance})` }, { opacity: 1, transform: "none" },
  ], { duration, delay, easing, fill: "backwards", id: "project-text-reveal" })) : [];
  root.removeAttribute("data-project-transition");
  run.releaseImage?.();
  await Promise.allSettled(run.animations.map(animation => animation.finished));
}

export function cancelProjectTransition() {
  if (!current) return;
  const run = current;
  current = null;
  run.controller.abort();
  run.transition?.skipTransition();
  run.animations.forEach(animation => animation.cancel());
  run.cleanup?.();
  document.documentElement.removeAttribute("data-project-transition");
}

export function reconcileProjectTransition(pathname) {
  if (current && current.to !== pathname) cancelProjectTransition();
}

export function startProjectTransition({ to, state, navigate, source }) {
  cancelProjectTransition();
  const root = document.documentElement;
  const sourceImage = source.closest(".project-card.is-active")?.querySelector(".cover-art");
  const shared = Boolean(sourceImage?.naturalWidth && sourceImage.getBoundingClientRect().width);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const run = { to, from: location.pathname, animations: [], transition: null, controller: new AbortController() };
  current = run;
  root.setAttribute("data-project-transition", shared ? "shared" : "");
  const stop = () => { if (motion.matches && current === run) cancelProjectTransition(); };
  motion.addEventListener("change", stop);
  run.cleanup = () => { motion.removeEventListener("change", stop); run.releaseImage?.(); };

  const update = () => {
    flushSync(() => navigate(to, { state }));
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const finish = () => {
    if (current !== run) return;
    current = null;
    run.cleanup();
    root.removeAttribute("data-project-transition");
  };
  if (shared) {
    moveOriginalImage(run, sourceImage, update).then(completed => {
      if (completed) return revealProjectText(run);
    }).catch(() => {
      if (current === run && location.pathname !== basename + to) update();
    }).finally(finish);
    return;
  }
  try {
    run.transition = document.startViewTransition(async () => {
      if (run.controller.signal.aborted && (current || location.pathname !== run.from || !document.querySelector("main"))) return;
      update();
      // BrowserRouter puede programar el montaje después de navigate, incluso dentro de flushSync.
      const image = await waitForDestination(to, run.controller.signal);
      if (run.controller.signal.aborted) return;
      // La imagen ya está en caché; esperamos su decodificación antes de capturar el destino.
      await Promise.all([
        document.fonts.ready,
        image?.decode().catch(() => {}),
      ]);
    });
  } catch {
    cancelProjectTransition();
    update();
    return;
  }
  // skipTransition rechaza ready, pero la navegación debe continuar normalmente.
  run.transition.ready.catch(() => {});
  run.transition.finished.catch(() => {}).finally(finish);
}
