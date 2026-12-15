# Datos y medios de los proyectos

Los contenidos se editan en `src/data/projects.js`. El índice invierte el orden del array para empezar por m4rket.

## Campos utilizados

| Campo | Función |
| --- | --- |
| `slug`, `title`, `category` | Ruta, nombre y especialidad |
| `year` | Año confirmado; `null` muestra «—» |
| `type`, `lead`, `role` | Contexto académico, propósito y participación |
| `cardStack` | Tecnologías resumidas de la fila del listado de proyectos (la ficha las muestra completas en su sección Tecnologías) |
| `sourceHref` | Enlace «Ver repositorio» |
| `liveHref` | Opcional: enlace «Probar la app» de la fila Demo (m4rket abre su cuenta demo) |
| `views` | Grupos con `label` e `images` |
| `surfaces` | Partes opcionales: `id`, `label`, `viewLabels`, `stack` |
| `caseStudy.context` | Contexto técnico |
| `caseStudy.technologyGroups` | Grupos con `label` e `items` |
| `caseStudy.decisions` | Decisiones con `title` e `implementation` |
| `caseStudy.system` | Arquitectura: `layers` (capas con `label` y `nodes`), `links` (etiqueta de cada conector entre capas) y `caption`. Cada nodo: `icon` (`app`, `dashboard`, `browser`, `server`, `database`, `network`), `name`, `detail` y `tag` opcional |
| `learnings` | Pares de título y experiencia confirmada |
| `video` | `src`, `poster`, `caption` |

No quedan campos de presentaciones anteriores que ninguna pantalla lea.

Orden de la ficha (`ProjectDetail.jsx`): cabecera con categoría, año, código y demo → capturas → Qué aprendí → Tecnologías → Arquitectura → vídeo → Decisiones. Para cambiarlo basta con mover las secciones en ese archivo: cada una es una línea.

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

En m4rket, `surfaces[].viewLabels` selecciona las vistas de Aplicación o Administración y `surfaces[].stack` filtra sus grupos tecnológicos. Arquitectura, decisiones y vídeo describen el sistema compartido.

`ProjectEvidence` muestra las capturas de la parte elegida, con ampliación, teclado, foco y reintento independiente. `ProjectVideo` solicita el archivo al pulsar reproducir y ofrece reintento. El portfolio no ejecuta las aplicaciones ni consulta sus API.

Al añadir un recurso, referenciarlo desde los datos o el código: `npm run check:structure` detecta archivos ausentes y recursos públicos sin uso. Los años pendientes siguen como `null`; no añadir resultados, contacto o experiencias sin confirmarlos.
