# Escritorio guardado

Estos SVG, su generador y su licencia se conservan por petición del propietario. No se importan en la aplicación ni se copian al compilar: `public/` contiene únicamente los recursos activos.

El hero reutiliza dos variantes de `personal-desk.svg` en `src/assets/illustrations/`: `hero-desk.svg` conserva los contornos sin animación y `hero-desk-accents.svg` conserva las animaciones originales de teclas, escritura y luces en naranja. Comparten el encuadre ajustado al dibujo real y la licencia contigua. Su centrado, color de contornos y opacidad se definen en `src/styles/hero.css`. Los archivos originales de esta carpeta permanecen intactos.

- `personal-desk.svg` y `personal-desk-dark.svg`: originales conservados.
- `build-personal-desk.mjs`: generador original, con salida en esta carpeta.
- `LICENSE-anatomy-asset.txt`: licencia del kit utilizado.

La regeneración requiere la skill anatomy-asset instalada y se ejecuta desde la raíz con `node archive/desk/build-personal-desk.mjs`. No es necesaria para arrancar ni compilar el portfolio.
