# Datos y medios de los proyectos

Los contenidos se editan en `src/data/projects.js`. Cada texto visible lleva sus dos idiomas, `{ "es": "…", "en": "…" }`; lo que es igual en ambos (nombres, rutas, tecnologías) va como texto simple. El índice invierte el orden del array para empezar por m4rket.

## Campos utilizados

| Campo | Función |
| --- | --- |
| `slug`, `title`, `category` | Ruta, nombre y especialidad |
| `year` | Año confirmado; `null` muestra «—» |
| `type`, `lead`, `role` | Contexto académico, propósito y participación (`role` abre la sección «Qué hice») |
| `cardStack` | Tecnologías resumidas de la fila del listado de proyectos (la ficha las muestra completas en su sección Tecnologías) |
| `sourceHref` | Enlace «Ver repositorio» |
| `liveHref` | Opcional: enlace «Probar la app» de la fila Demo (m4rket abre su cuenta demo) |
| `coverAlt` | Descripción de la portada para lectores de pantalla |
| `views` | Grupos con `label` e `images`. Su `label` no se ve: es la clave que usa `viewLabels`, y va solo en español |
| `surfaces` | Partes opcionales: `id`, `label`, `viewLabels` |
| `caseStudy.context` | Segundo párrafo de «Qué hice»: contexto del trabajo |
| `caseStudy.technologyGroups` | Grupos con `label` e `items`; se muestran todos en la cabecera de la ficha, bajo la descripción. El logo de cada nombre sale de `src/data/technologies.js` (misma escritura exacta); sin entrada allí, va sin logo |
| `caseStudy.system` | Arquitectura: `layers` (capas con `label` y `nodes`), `links` (etiqueta de cada conector entre capas) y `caption`. Cada nodo: `icon` (`app`, `dashboard`, `browser`, `server`, `database`, `network`), `name`, `detail` y `tag` opcional |
| `learnings` | Pares de título y experiencia confirmada |
| `video` | Opcional: `src`, `poster`, `caption`; y además `title` (título de la sección, por defecto «Demostración»), `intro` (frase bajo el título), `note` (segunda frase, también antes del vídeo) y `liveLink` (`true` añade al final de `note` el enlace «Probar la app» de `liveHref`). m4rket lo usa para el panel de empresa, que no se publica |

No quedan campos de presentaciones anteriores que ninguna pantalla lea.

Orden de la ficha (`ProjectDetail.jsx`, 15/12/2026): portada → cabecera con categoría, año, código, demo, descripción y **tecnologías** → capturas (pestañas) → Qué hice → Qué aprendí → Arquitectura → vídeo (si hay `video`; en m4rket, «Panel de empresa»). Las tecnologías van en la cabecera y no tienen sección propia; la arquitectura queda aparte porque explica cómo se conectan las piezas. Se retira Decisiones por repetir lo que ya cuentan Qué hice y Arquitectura.

Cada captura declara `label`, `src`, `alt`, `width`, `height`, `explanation` y `caption`. La explicación acompaña la captura; el caption aparece al ampliarla. Las dimensiones determinan su disposición vertical u horizontal.

## Recursos

Las imágenes y vídeos utilizados viven en `public/projects/<slug>/`. `ProjectCover` toma `cover.png` de esa carpeta. El nombre de m4rket se añade mediante HTML; el marco puede recortar la ilustración.

La procedencia permanece fuera de la web compilada:

- [Capturas de m4rket](./media/m4rket.md).
- [Capturas de Monitorización](./media/monitorizacion.md).
- [Portada de m4rket](./media/m4rket-cover.provenance.json).
- [Portada de Monitorización](./media/monitorizacion-cover.provenance.json).

Las portadas generadas conservan el prompt incrustado. No deben presentarse como capturas auténticas ni los datos de demostración como ventas reales.

## Comportamiento

En m4rket, `surfaces[].viewLabels` selecciona las vistas de Aplicación o Administración. Tecnologías, arquitectura y vídeo describen el proyecto completo y no cambian con la pestaña.

`ProjectEvidence` muestra las capturas de la parte elegida, con ampliación, teclado, foco y reintento independiente. `ProjectVideo` solicita el archivo al pulsar reproducir y ofrece reintento. El portfolio no ejecuta las aplicaciones ni consulta sus API.

Al añadir un recurso, referenciarlo desde los datos o el código: `npm run check:structure` detecta archivos ausentes y recursos públicos sin uso. Los años pendientes siguen como `null`; no añadir resultados, contacto o experiencias sin confirmarlos.
