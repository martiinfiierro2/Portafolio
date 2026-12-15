import { useEffect, useId, useRef } from "react";
import { background } from "../data/background";

function makePattern(context, theme) {
  const { tileSize, scale } = background.grain;
  const tile = document.createElement("canvas");
  tile.width = tile.height = tileSize;
  const tileContext = tile.getContext("2d");
  if (!tileContext) return null;
  const pixels = tileContext.createImageData(tileSize, tileSize);
  const color = theme.trailColor;
  for (let i = 0; i < pixels.data.length; i += 4) {
    const noise = (Math.random() + Math.random()) * 0.5;
    const intensity = Math.max(0, (noise - 0.36) / 0.64);
    pixels.data[i] = color[0];
    pixels.data[i + 1] = color[1];
    pixels.data[i + 2] = color[2];
    pixels.data[i + 3] = Math.round(intensity * theme.trailAlpha);
  }
  tileContext.putImageData(pixels, 0, 0);
  const scaled = document.createElement("canvas");
  scaled.width = scaled.height = Math.round(tileSize * scale);
  const scaledContext = scaled.getContext("2d");
  if (!scaledContext) return null;
  scaledContext.imageSmoothingEnabled = false;
  scaledContext.drawImage(tile, 0, 0, scaled.width, scaled.height);
  return context.createPattern(scaled, "repeat");
}

export default function GrainBackground({ dark, active = true }) {
  const filterId = `grain-${useId().replaceAll(":", "")}`;
  const surfaceRef = useRef(null), canvasRef = useRef(null), glowRef = useRef(null);
  const theme = background.themes[dark ? "dark" : "light"];

  useEffect(() => {
    if (!active) return;
    const surface = surfaceRef.current, canvas = canvasRef.current, glow = glowRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    const dialog = surface.closest("dialog");
    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const pattern = makePattern(context, theme);
    const trail = background.trail;
    const spotRadius = trail.diameter / 2;
    const chain = Array.from({ length: trail.nodes }, () => ({ x: 0, y: 0 }));
    let width = 0, height = 0, frame = 0;
    let mouseX = 0, mouseY = 0, headX = 0, headY = 0, tracking = false;

    function stop() {
      if (!tracking && !frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
      tracking = false;
      context.clearRect(0, 0, width, height);
      glow.style.opacity = "0";
    }
    function canDraw() {
      return motion.matches && !document.hidden && (dialog ? dialog.open : !document.querySelector("dialog[open]"));
    }
    function resize() {
      const bounds = surface.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      const ratio = Math.min(window.devicePixelRatio || 1, background.maxPixelRatio);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (tracking && canDraw() && !frame) frame = requestAnimationFrame(draw);
    }
    function spot(x, y, radius, alpha) {
      if (radius <= 0.5 || alpha <= 0.01) return;
      const gradient = context.createRadialGradient(x, y, radius * (1 - trail.softness) * 0.65, x, y, radius);
      gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
    function draw() {
      frame = 0;
      if (!tracking || !canDraw()) { stop(); return; }
      headX += (mouseX - headX) * trail.headFollow;
      headY += (mouseY - headY) * trail.headFollow;
      chain[0].x += (headX - chain[0].x) * trail.firstNodeFollow;
      chain[0].y += (headY - chain[0].y) * trail.firstNodeFollow;
      for (let i = 1; i < chain.length; i++) {
        chain[i].x += (chain[i - 1].x - chain[i].x) * trail.nodeFollow;
        chain[i].y += (chain[i - 1].y - chain[i].y) * trail.nodeFollow;
      }
      glow.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%)`;
      glow.style.opacity = "1";
      context.clearRect(0, 0, width, height);
      if (pattern) {
        for (let i = chain.length - 1; i >= 1; i--) {
          const current = chain[i], previous = chain[i - 1];
          const progress = 1 - i / chain.length;
          const distance = Math.hypot(previous.x - current.x, previous.y - current.y);
          const steps = Math.min(8, Math.max(1, Math.ceil(distance / 6)));
          for (let step = 0; step < steps; step++) {
            const t = step / steps;
            const p = progress + t / chain.length;
            spot(current.x + (previous.x - current.x) * t, current.y + (previous.y - current.y) * t,
              spotRadius * (0.16 + 0.84 * Math.pow(p, 0.85)), Math.pow(p, 1.35) * 0.72);
          }
        }
        spot(chain[0].x, chain[0].y, spotRadius, 1);
        context.globalCompositeOperation = "source-in";
        context.fillStyle = pattern;
        context.fillRect(0, 0, width, height);
        context.globalCompositeOperation = "source-over";
      }
      // Keep the final spot, but stop repainting when the elastic trail has settled.
      if (chain.some(point => Math.abs(point.x - mouseX) + Math.abs(point.y - mouseY) > 0.1)) frame = requestAnimationFrame(draw);
    }
    function move(event) {
      if (event.pointerType !== "mouse" || !canDraw()) { stop(); return; }
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!tracking) {
        headX = mouseX; headY = mouseY;
        chain.forEach(point => { point.x = mouseX; point.y = mouseY; });
      }
      tracking = true;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function leave(event) { if (!event.relatedTarget) stop(); }
    function visibility() { if (document.hidden) stop(); }

    resize();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", stop);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", stop);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", stop);
    };
  }, [theme, active]);

  return <div ref={surfaceRef} className="grain-background" aria-hidden="true" style={{
    "--grain-surface": theme.surface,
    "--grain-opacity": theme.grainOpacity,
    "--grain-blend": theme.grainBlend,
    "--grain-glow-color": theme.glowColor,
    "--grain-glow-radius": `${background.glowRadius}px`,
  }}>
    <svg className="grain-filter" width="0" height="0"><defs><filter id={filterId} x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency={(0.85 / background.grain.scale).toFixed(3)} numOctaves={background.grain.octaves} seed={background.grain.seed} stitchTiles="stitch" />
      <feColorMatrix type="matrix" values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${background.grain.alphaContrast} ${background.grain.alphaOffset}`} />
    </filter></defs></svg>
    <div ref={glowRef} className="grain-glow" />
    <div className="grain-static" style={{ filter: `url("#${filterId}")` }} />
    <canvas ref={canvasRef} className="grain-highlight" />
  </div>;
}
