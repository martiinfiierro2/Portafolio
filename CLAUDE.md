# Portafolio · CLAUDE.md

Portfolio personal de Martín Fierro (ingeniero multimedia, perfil full-stack). SPA en React 19 + Vite 8 + react-router-dom 7, sin backend. Presenta dos proyectos: **m4rket** y **Vigía** (repo `Monitorizacion-Sistemas-Distribuidos`), ambos en carpetas hermanas de `../`.

## Comandos

```sh
npm ci
npm run dev -- --port 5174 --strictPort   # http://localhost:5174/
npm run lint
npm run check:structure                   # scripts/audit-source.mjs: imports, fuentes y recursos públicos
npm run build
```

Antes de dar un cambio por terminado: lint, `check:structure` y build en verde. Las comprobaciones de navegador están en `scripts/qa/` (Playwright) y sus resultados se documentan en `docs/qa/README.md`.

## Dónde está cada cosa

- `src/data/texts.js`: textos de la interfaz. Todo texto visible va en `src/data/` con sus dos idiomas, `{ es, en }`; `/en` muestra el inglés (`src/lib/language.js`). `check:structure` falla si falta una traducción.
- `src/data/projects.js`: textos, tecnologías, capturas y vídeos de los proyectos. `src/data/contact.js`: GitHub y CV (`cv: null` oculta el CV). `src/data/background.js`: fondo granulado.
- `src/pages/` (Inicio, ficha), `src/components/sections/` (Proyectos, Sobre mí, Contacto).
- `src/lib/projectTransition.js`: transición compartida listado → ficha (View Transitions; sin API se navega directo).
- Estilos: entrada única `src/index.css`; valores en `src/styles/tokens.css`; una hoja por página en `src/styles/pages/` con su responsive. Guía: `docs/CSS.md`.
- Medios en `public/projects/<slug>/`; procedencia en `docs/media/`.
- Rutas: `/`, `/proyectos`, `/proyectos/:slug`, `/sobre-mi`, `/contacto`. Se mantiene el slug `monitorizacion-sistemas-distribuidos` por enlaces existentes.

`PRODUCT.md` (contenido y alcance) y `DESIGN.md` (aspecto y movimiento) describen el estado vigente: actualízalos si cambias contenido, composición o tiempos.

## Reglas

- No inventar métricas, premios, empleos, años, contactos ni aprendizajes. Lo no confirmado se muestra como «—».
- m4rket es de autoría conjunta (equipo 4AM, ABP 2023/24): no presentarlo como trabajo individual.
- Las capturas deben ser auténticas y con datos de demostración; los banners/logos no se hacen pasar por capturas.
- El portfolio no ejecuta las apps ni conecta con sus API o bases de datos. No modificar el código de los proyectos presentados desde aquí.
- Respetar movimiento reducido, teclado y táctil en cualquier animación nueva. No añadir dependencias sin pedirlo.
- Documentación y textos en español.
- No hacer commit ni push salvo que se pida.
