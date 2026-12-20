# Martín Fierro · Portfolio

React y Vite. Proyectos: m4rket y Vigía (monitorización distribuida).

La transición de listado a ficha transporta juntos imagen, fondo y marco de los banners. `--cover-field`, en `src/styles/components/project-cover.css`, proporciona el mismo color a la portada y a la capa temporal; así el fondo no aparece de golpe al terminar una imagen ajustada con `contain`. Se mantienen la escala uniforme del logo y los tiempos de `src/styles/tokens.css`. El ajuste está en `src/lib/projectTransition.js`, sin dependencias nuevas.

m4rket utiliza el logo original del repositorio en blanco sobre el verde de referencia de su símbolo. El banner incluye su rotulación original; se retira el título superpuesto para no duplicar el nombre. [Procedencia y prompt del banner](./docs/media/m4rket-cover.provenance.json).

Vigía utiliza el banner aportado por el propietario sobre fondo gris claro, cuatro capturas nuevas de su interfaz y un vídeo actualizado. [Procedencia y reproducción de las capturas](./docs/media/monitorizacion.md). Se conserva la dirección `/proyectos/monitorizacion-sistemas-distribuidos` para mantener los enlaces existentes.

El banner se muestra completo en lista y ficha, también en móvil. Los controles de cabecera conservan contraste oscuro sobre su fondo claro en el tramo de tablet. El resto del diseño y las transiciones se mantienen.

## Arrancar

```sh
npm ci
npm run dev -- --port 5174 --strictPort
```

Abrir http://localhost:5174/. El portfolio utiliza archivos estáticos: no necesita arrancar las aplicaciones mostradas, sus API ni sus bases de datos. Se publica en Vercel: `vercel.json` lleva todas las rutas a `index.html`, añade las cabeceras de seguridad (CSP sin scripts ni estilos en línea ni de otros dominios) y solo compila la rama `main`. Dirección pública: https://martinfierrodepedro.vercel.app; cada versión nueva se publica con **Promote** en Vercel.

## Dónde retocar

Guía de estilos: **[docs/CSS.md](./docs/CSS.md)**. Incluye variables, ejemplos, diferencias entre móvil/escritorio y qué revisar cuando un cambio parece no aplicarse.

| Quiero cambiar… | Archivo |
| --- | --- |
| Textos de la interfaz en español e inglés: inicio, menú, títulos, botones y etiquetas de accesibilidad | `src/data/texts.js` |
| Nombre y estructura del inicio | `src/pages/Home.jsx` |
| Qué direcciones van en inglés (`/en`) y enlace al otro idioma | `src/lib/language.js` |
| Botón de idioma (EN / ES) | `switchCode` y `switchLabel` en `src/data/texts.js`; tamaño en `--language-*` de `src/styles/components/header.css` |
| Tamaño, disposición y hover del nombre | `src/styles/pages/home.css` |
| Posición, opacidad y encuadre del escritorio | `.hero-desk` en `src/styles/pages/home.css` |
| Contornos, acentos animados del escritorio y licencia | `src/assets/illustrations/` |
| Colores de la interfaz, fuentes y márgenes globales | `src/styles/tokens.css` |
| Colores del fondo, grano, luz y estela | `src/data/background.js` |
| Menú y botón de tema | `src/components/Header.jsx` |
| Posición de idioma, tema y menú en ordenador y tablet | `--header-actions-edge`, `--header-cover-gap` y `--header-actions-gap` en `src/styles/components/header.css` |
| Logo de la pestaña (favicon) | `public/favicon.svg`: colores en su bloque `<style>`; «MF» son trazos de Unbounded 700, no texto |
| Dibujado del escritorio y aparición del texto | `--hero-draw-*` y `--hero-write-*` en `src/styles/pages/home.css` |
| Pantalla de carga (escritorio que se monta, contador y duración) | `--hero-intro-*` en `src/styles/pages/home.css`; texto del contador en `home.intro` de `src/data/texts.js`; lógica en `buildDesk` de `src/hooks/usePageEntrance.js` |
| Caída de proyectos y llegada posterior del título | `--projects-drop-*` y `--projects-title-duration` en `src/styles/pages/projects.css` |
| Entradas comunes de ficha, Sobre mí y Contacto | `--duration-enter`, `--stagger-enter`, `--distance-enter` en `src/styles/tokens.css`; lógica en `src/hooks/usePageEntrance.js` |
| Portada detrás de la cabecera y variante compacta | Media queries de `src/styles/pages/project.css` y `src/styles/components/header.css` |
| Disponible para trabajar y luz verde | `header.available` en `src/data/texts.js`, `.availability` en `src/styles/components/header.css` |
| Filas desplegables, hover/toque y vista previa | `src/components/sections/ProjectsSection.jsx`, `src/components/ProjectCard.jsx`, `src/styles/pages/projects.css` |
| Velocidad de la imagen al entrar y del texto posterior | `--duration-route` y `--project-text-*` en `src/styles/tokens.css`; coordinación en `src/lib/projectTransition.js` |
| Textos de los proyectos (español e inglés), tecnologías, capturas y vídeos | `src/data/projects.js` |
| Logos y color de marca de las tecnologías (fichas y Sobre mí) | `src/data/technologies.js`; SVG y licencia en `src/assets/tech/`; tamaño y color de los logos sin marca en `--case-stack-*` de `src/styles/pages/project.css` y `--stack-chip-*` de `src/styles/components/stack-card.css` |
| Año, enlace al código y enlace «Probar la app» | `year`, `sourceHref` y `liveHref` en `src/data/projects.js` |
| Distribución de las fichas | `src/pages/ProjectDetail.jsx`, `src/styles/pages/project.css` |
| Galería y ampliación | `src/components/ProjectEvidence.jsx`; tamaños en `--gallery-*` de `src/styles/components/gallery.css` |
| Esquema de arquitectura | Datos en `caseStudy.system` de `src/data/projects.js`; dibujo en `src/components/ProjectSystem.jsx`; medidas en `--system-*` de `src/styles/pages/project.css` |
| Sobre mí: presentación y herramientas de la tarjeta (frontend, backend, IA) | `src/data/about.js` |
| Tarjeta de herramientas de Sobre mí (píldoras con logo a color) | `src/components/StackCard.jsx`; estilos en `src/styles/components/stack-card.css`; reparto de columnas en `--about-*` de `src/styles/pages/about.css` |
| Estilo de los enlaces con flecha (Hero, «ver currículum» y Contacto) | `src/styles/components/arrow-link.css` |
| Sobre mí y Contacto (estructura) | `src/components/sections/` |
| Correo, LinkedIn, GitHub y ruta del CV | `contact` en `src/data/contact.js` |
| Contacto: título, párrafo breve, columnas (Mail, Redes sociales) y sus enlaces | `contactPage` en `src/data/contact.js` |
| PDF del CV | `public/cv/CV-Martin-Fierro.pdf` (sustituir el archivo con el mismo nombre); texto del enlace en `about.cv` de `src/data/texts.js` |
| Tema guardado al cargar (evita el parpadeo) | `public/tema.js`; va fuera de `index.html` porque la CSP bloquea los scripts en línea |
| Publicación en Vercel: rutas, cabeceras de seguridad, caché y ramas que despliegan | `vercel.json` |

Los CSS se importan únicamente desde `src/index.css`. `tokens.css` contiene los valores generales; `layout.css`, la estructura de pantalla; `components/`, los elementos compartidos; y `pages/`, una hoja por página con sus reglas de móvil. `background.css` solo dispone las capas decorativas; sus ajustes están en `src/data/background.js`. `motion.css` reúne la transición entre páginas y los keyframes compartidos.

## Organización

```text
src/
  pages/                 Inicio y ficha de proyecto
  components/            Navegación, galerías, vídeo, esquema y tarjeta de Sobre mí
    sections/            Proyectos, Sobre mí y Contacto
  data/                  Textos de la interfaz, proyectos, tecnologías, Sobre mí, contacto y configuración del fondo
  hooks/                 Entrada de página y control de su accesibilidad
  lib/                   Idioma según la dirección; transición compartida de imagen y entrada posterior del texto
  styles/                Tokens, base, estructura, fondo y movimiento compartido
    components/          Cabecera, pie, portadas, galería, enlaces con flecha y tarjeta de Sobre mí
    pages/               Inicio, Proyectos, ficha, Sobre mí y Contacto
  assets/fonts/          Dos fuentes locales y sus licencias
  assets/illustrations/  Contornos y acentos del escritorio, con licencia
  assets/tech/           Logos de las tecnologías de las fichas, con licencia
public/
  favicon.svg            «MF» en Unbounded convertido en trazos; cambia con el tema del navegador
  tema.js                Aplica el tema guardado antes de pintar la página
  projects/              Imágenes y vídeos utilizados
  cv/                    PDF del currículum
docs/
  PROJECTS.md            Cómo editar los datos y medios
  CSS.md                 Dónde retocar estilos y cómo funcionan sus variables
  media/                 Procedencia de capturas y portadas
  qa/README.md           Comprobaciones y resultados vigentes
scripts/
  audit-source.mjs       Imports, fuentes, recursos públicos y traducciones que faltan
  qa/                    Recorridos de navegador reutilizables
archive/desk/            Originales del escritorio y su generador
vercel.json              Publicación: rutas, seguridad, caché y ramas
```

`DESIGN.md` describe el aspecto vigente y `PRODUCT.md` el contenido y alcance. Las páginas mantienen rutas independientes: `/`, `/proyectos`, `/proyectos/:slug`, `/sobre-mi` y `/contacto`. Las mismas rutas con `/en` delante muestran la web en inglés.

## Estado actual

Tipografía Unbounded y DM Sans, con los retoques del propietario conservados. Todas las páginas y el menú comparten el fondo degradado y granulado del HTML aportado, con luz y estela ámbar al mover el ratón. Inicio incorpora el escritorio isométrico centrado detrás del nombre: contornos del color de la tipografía y acentos animados naranjas. El resto de páginas mantiene el fondo despejado. El hero conserva el nombre con hover de letras, sin MF decorativas detrás. Proyectos utiliza filas a todo el ancho, separadas por líneas, sin numeración ni selección inicial. Hover con movimiento real del ratón despliega una fila; en móvil se abre al tocar. Se mantienen modo oscuro persistido, teclado, movimiento reducido, pestañas de m4rket, galería ampliable y vídeo bajo petición.

La cabecera móvil de las fichas también utiliza el mismo fondo granulado, en ambos temas. Reutiliza `GrainBackground` en modo estático y recorta su superficie a los primeros 88 px de pantalla: conserva la continuidad del degradado y protege los controles al desplazar imágenes, sin añadir otra animación ni nuevos listeners. Sus colores y ruido siguen dependiendo de `src/data/background.js`.

## Versión en inglés · 20/12/2026

Toda la web está en español y en inglés. El idioma lo decide la dirección: `/en`, `/en/proyectos`, `/en/sobre-mi`… van en inglés y el resto sigue igual, en español. El botón EN / ES de la cabecera lleva a la misma página en el otro idioma; es un enlace normal, así que la página se carga de nuevo. No hay redirecciones según el navegador ni dependencias nuevas.

Cada texto se escribe una vez con sus dos idiomas juntos, `{ es: "…", en: "…" }`, en `src/data/` (`texts.js`, `projects.js`, `about.js`, `contact.js`). `localize`, en `src/lib/language.js`, deja solo el del idioma actual. `npm run check:structure` falla si a un texto le falta un idioma.

Siguen en español las capturas y los vídeos, porque las aplicaciones están en español (la versión inglesa lo avisa bajo la galería), y el CV, enlazado como «view CV (in Spanish)». Para añadir el CV en inglés: PDF en `public/cv/`, ruta en `contact.cv` como `{ es, en }` y quitar el aviso en `about.cv` de `texts.js`. La vista previa al compartir un enlace `/en` sale en español: los servicios que la generan leen `index.html` sin ejecutar la web.

Verificación: lint, auditoría y build, y `scripts/qa/portfolio-idioma.js`; resultados en [docs/qa/README.md](./docs/qa/README.md).

## Escritorio sombreado en iPhone · 17/12/2026

Safari no admite `mask-mode: luminance` y pintaba el escritorio relleno, como una silueta. `hero-desk.svg` lleva ahora su máscara de luminancia dentro (`<mask id="desk-lineas">`) y entrega un alfa: líneas opacas, resto transparente. `home.css` usa `mask-mode: alpha`, que entienden todos los navegadores. Se deshace la recolocación del escritorio en móvil: vuelve detrás del texto, como antes. Archivos: `src/assets/illustrations/hero-desk.svg`, `src/styles/pages/home.css` y esta documentación. Verificado en Chromium (mismo aspecto que antes, escritorio y móvil, ambos temas), lint, compilación, auditoría y CSP estricta; falta confirmarlo en un iPhone real.

## Pantalla de carga y CV sin teléfono · 17/12/2026

En la primera visita de la sesión a Inicio, el escritorio se monta de abajo arriba con el contador «Montando el escritorio · %» (boceto C). Dura 2,6 s más una pausa de 0,45 s; después entran cabecera, pie y texto. Un clic o una tecla la saltan; con movimiento reducido no aparece. Las duraciones están en `--hero-intro-*` (`home.css`); `0ms` en el montaje la desactiva. `public/cv/CV-Martin-Fierro.pdf` pierde el teléfono; el resto del PDF y sus enlaces se conservan. Archivos: `home.css`, `Home.jsx`, `usePageEntrance.js`, el CV y esta documentación. Verificado con lint, compilación, auditoría, CSP estricta y capturas en escritorio y móvil, en ambos temas, además del salto y la recarga en la misma sesión.

## Publicación y seguridad reforzada · 17/12/2026

Publicado en https://martinfierrodepedro.vercel.app (proyecto `martinfierro` en Vercel), con las mismas condiciones que m4rket: solo compila `main`, cada versión espera a que se pulse **Promote**, las direcciones internas de cada versión piden sesión en Vercel y no hay variables de entorno. En GitHub, la regla «Proteger main» (copiada de m4rket) obliga a entrar en `main` por petición de cambios y no permite borrarla ni reescribirla. En `vercel.json`, la CSP deja de admitir estilos en línea (`style-src 'self'`) y se añaden `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy` y `Cross-Origin-Resource-Policy` (`same-origin`). `npm audit fix` deja 0 vulnerabilidades (solo cambia `package-lock.json`). Verificado: lint, auditoría y build; las seis páginas (Inicio, Proyectos, las dos fichas, Sobre mí, Contacto) servidas con las cabeceras nuevas en Edge, en escritorio y móvil, claro y oscuro, sin errores ni bloqueos de la CSP, y con los logos de la tarjeta pintados.

## Sobre mí, Contacto y CV · 17/12/2026

Sobre mí deja de mostrar proyectos, «Representación», «Ver proyectos», «GitHub», formación y experiencia (estas dos quedan solo en el CV). A la izquierda, un párrafo de presentación y «ver currículum», con el mismo enlace con flecha que el Hero (sus reglas pasan de `home.css` a `components/arrow-link.css`); abre el PDF de `public/cv/` en la misma pestaña con el visor del navegador, y «atrás» vuelve a Sobre mí. A la derecha, una tarjeta siempre visible (sin hover) con las herramientas en píldoras con su logo a color, en tres grupos: frontend, backend e IA (Codex y Claude). Su altura acompaña a la columna de texto; las columnas pasan a `1fr 1fr` (`--about-columns`, `--about-gap`). El catálogo `technologies.js` suma React, JavaScript, HTML, CSS, Java (logo de OpenJDK), PHP, MongoDB, SQL (pictograma «table-2» de Lucide), Codex (logo de OpenAI) y Claude, todos de Simple Icons 16.41.0. Se eliminan `AboutCard.jsx`, `about-card.css` y la foto, el aviso y el panel de código de `about.js`. Se eliminan el diálogo `CvPreview.jsx` y `cv.css`. Contacto pasa a ser minimalista y sin teléfono: «CONTACTO» al mismo tamaño que Sobre mí, un párrafo breve y, tras una línea fina, dos columnas con su rótulo (Mail; Redes sociales, con LinkedIn). Sus enlaces usan el mismo enlace con flecha que el Hero y «ver currículum» (subrayado que crece al pasar el ratón). Verificado: lint, auditoría y build; tarjeta y texto de altura pareja en escritorio (330 y 345 px); sin scroll horizontal en móvil; capturas en escritorio (1440) y móvil (390), claro y oscuro; enlace del CV con el PDF bajo las cabeceras de `vercel.json`, sin errores en consola.

## Preparado para Vercel · 17/12/2026

`vercel.json` nuevo: todas las rutas sirven `index.html`, cabeceras de seguridad (CSP sin scripts en línea ni externos, `nosniff`, solo la propia web puede incrustar sus páginas), caché larga en `/assets/` y solo `main` despliega. El script que aplica el tema antes de pintar pasa de `index.html` a `public/tema.js`, y `scripts/audit-source.mjs` cuenta también los `.js` enlazados desde `index.html`. Verificado: lint, auditoría y build en verde; la web compilada, servida con esas cabeceras en Edge, carga Inicio, ficha de m4rket (entrando directo por su dirección), Sobre mí y Contacto sin errores en consola, con tema claro y oscuro.

## Listado desplegable de proyectos · 10/12/2026

«Proyectos (2)» conserva su posición arriba a la izquierda en una composición de hasta 900 px. Debajo, las filas ocupan todo ese ancho: nombre a la izquierda y especialidad a la derecha, sin números, recuadros ni fondos añadidos. Al pasar el ratón se expande una fila: el nombre se desplaza 28 px con una pequeña flecha naranja y aparecen una descripción breve, las tecnologías y «Ver proyecto» a la izquierda, con la imagen a la derecha. La paleta gris azulada, el acento naranja y el fondo granulado son los existentes; las portadas tampoco cambian. Solo hay una fila abierta a la vez.

En móvil no hay miniaturas iniciales: tocar el título cerrado despliega la imagen dentro de la fila, con tecnologías y «Ver proyecto» debajo. Una vez abierta, el título, la imagen y «Ver proyecto» abren la ficha. La categoría y su pequeña X permiten volver a cerrar. Por debajo de 380 px la categoría pasa bajo el nombre para no partir palabras. La lista cerrada cabe en una pantalla; en ventanas de hasta 600 px de alto, una fila abierta puede necesitar scroll para mantener legibles los controles.

La apertura requiere movimiento real del ratón: un cursor inmóvil que queda sobre una fila al llegar desde Inicio no la abre. Salir del listado cierra la vista previa salvo que haya foco de teclado dentro. El título cerrado es un botón nativo; abierto pasa a ser un enlace conservando el foco. La categoría mantiene un botón de apertura/cierre con `aria-expanded` y `aria-controls`; los paneles cerrados son `inert`. Enter/Espacio abre el título cerrado, Enter sigue el título abierto, las flechas y Home/End recorren títulos y Escape cierra devolviendo el foco. La altura del panel se mide con `ResizeObserver` para adaptarse a cambios de tamaño y se anima durante 200 ms; el nombre y la opacidad usan 160 ms. Teclado y movimiento reducido omiten las transiciones.

Se conserva la llegada en pilas seguida del título, el escritorio, las fichas, las cabeceras y los recursos originales. Los ajustes de anchura, separación, apertura, espacio vertical, desplazamiento y encuadre están al principio de `styles/pages/projects.css`. No se añaden dependencias. Respaldo: `.local/projects-expand/before.zip`. Sin commit ni push.

La versión anterior del listado pasó 386 comprobaciones con 48 estados de ocho tamaños. La verificación de los nuevos enlaces y su transición se detalla a continuación y en [docs/qa/README.md](./docs/qa/README.md).

## De la imagen del listado a la ficha · 10/12/2026

Con la fila abierta se puede entrar desde tres enlaces nativos: título, «Ver proyecto» e imagen. El archivo original de imagen viaja hasta la portada durante 620 ms, con escala uniforme y un recorte progresivo que coincide con la cabecera. Cuando termina, el contenido de debajo espera 40 ms y sube 24 px durante 280 ms. Se esperan las animaciones reales de imagen y recorte, sin un temporizador con la duración copiada: cambiar la velocidad mantiene la secuencia coordinada.

Todos los ajustes están en [src/styles/tokens.css](./src/styles/tokens.css): `--duration-route` (imagen), `--project-text-duration` (texto), `--project-text-delay` (pausa posterior) y `--project-text-distance` (distancia del texto). Más milisegundos hacen más lenta cada fase; `0ms` en la pausa la elimina. La apertura de la fila sigue usando `--projects-expand-duration` en [src/styles/pages/projects.css](./src/styles/pages/projects.css). Guía completa en [docs/CSS.md](./docs/CSS.md).

`lib/projectTransition.js` espera el montaje real de la ruta, las fuentes y la decodificación antes de medir el destino. Un `MutationObserver` temporal detecta ese montaje y se desconecta al encontrarlo o cancelar. El recorrido del listado usa una capa temporal con el archivo original a su resolución completa: no amplía una captura de la miniatura. Mide el encuadre `object-fit` de la cabecera y anima una escala uniforme junto con un `clip-path` que interpola el recorte y las esquinas. Al terminar revela la imagen real de la ficha en la misma posición, sin cambio de tamaño. El listado saliente solo se conserva durante un fundido breve, fuera del flujo y del árbol accesible; todas las capas se eliminan al terminar o cancelar.

`motion.css` dispone las capas, oculta las imágenes duplicadas y mantiene el contenido de la ficha oculto hasta terminar el recorrido; después se revela con Web Animations API. `usePageEntrance.js` evita superponer otra llegada y cancela el movimiento al usar teclado o cambiar de ruta. Atrás, desplazamiento, cambio de tamaño y preferencia de movimiento no dejan capas ni contenido oculto. Teclado, movimiento reducido y navegadores sin la API conservan enlaces funcionales sin esta secuencia. Las demás transiciones entre fichas conservan View Transitions.

El pulido de nitidez y encuadre pasa 295 comprobaciones con 28 transiciones, ambos proyectos/temas, tamaños de escritorio, tablet y móvil y densidades DPR 1/2. Se revisan fotogramas intermedios, proporciones uniformes y entrega al marco exacto de la cabecera. La implementación previa había pasado 197 comprobaciones de enlaces y secuencia. Detalles y límites en [docs/qa/README.md](./docs/qa/README.md). No se añaden dependencias ni se sustituyen imágenes, fuentes, tamaños finales o variables de velocidad. Respaldo y capturas del pulido en `.local/project-flight/`; los ayudantes de pruebas se eliminan al terminar. Sin commit ni push.

## Escritorio dibujado y caída de proyectos · 10/12/2026 · bloque anterior

Inicio cambia su fundido de bloque por un trazado vectorial: 84 contornos extraídos del escritorio existente se dibujan en tres grupos, y después aparecen los detalles y acentos originales. La máscara del SVG original mantiene ocultas las aristas que quedan detrás de otros objetos. El texto se revela de izquierda a derecha por palabras y bloques, conservando las fuentes y el hover de las letras. Los enlaces mantienen su caja de interacción mientras aparecen sus etiquetas. La secuencia completa dura unos 720 ms.

En Proyectos, cada columna cae desde arriba durante 360 ms, con 80 ms entre columnas y un asentamiento final de 3 px. El título «Proyectos (2)» empieza a caer cuando ha terminado la última columna, durante 280 ms. Con los dos proyectos actuales, la llegada completa dura 720 ms. Se limita el escalonado total a 240 ms para que no crezca sin límite al añadir proyectos. Se mantienen el acordeón cerrado al entrar, la pantalla única y las posiciones finales. Al regresar desde una ficha tiene prioridad esta llegada; al abrir una ficha se mantiene la transición compartida de portada.

Los parámetros del inicio están en `styles/pages/home.css`; los del listado, en `styles/pages/projects.css`; la secuenciación y cancelación, en `hooks/usePageEntrance.js`. `DeskTrace.jsx` y `data/deskTrace.js` reutilizan contornos del SVG existente sin montar todo su contenido en el DOM. El teclado cancela una llegada en curso y omite la siguiente; movimiento reducido muestra directamente el resultado final. Las otras páginas conservan sus entradas anteriores. No se modifican cabeceras, portadas ni archivos SVG originales, ni se añaden dependencias. Respaldo: `.local/draw-drop/before.zip`. Sin commit ni push.

Pasan 69 comprobaciones, la revisión por fotogramas y la comprobación local de fluidez. Lint, estructura y compilación correctos. Se comprueba por hash que se conservan las cabeceras y los SVG del propietario. Detalle en [docs/qa/README.md](./docs/qa/README.md).

## Entradas sutiles y portada bajo la cabecera · 10/12/2026 · bloque anterior

Las páginas entran con un fundido de 280 ms y un desplazamiento de 8 px, agrupando los elementos de la primera pantalla con 50 ms de separación. Inicio utiliza un único grupo en lugar de animar cada texto por separado. La portada solo se desvanece para conservar su encuadre. No se animan las secciones al hacer scroll ni se repite la entrada al cambiar de tema. Teclado, enlaces a secciones y movimiento reducido mantienen la llegada inmediata. La transición compartida de portada existente tiene prioridad: no se superpone otra entrada encima. Se utiliza Web Animations API para cancelar la entrada al salir, sin nuevas dependencias y con contenido visible por defecto.

Las fichas tienen tres tramos: por encima de 1200 px conservan la portada y los márgenes de escritorio; entre 821 y 1200 px la portada ocupa todo el ancho y queda detrás de la cabecera, mientras el texto conserva sus márgenes. En este tramo, los controles se muestran blancos sobre una veladura oscura localizada. Un observador recupera el color habitual y el fondo granulado al quedar la portada por encima de la cabecera. Hasta 820 px la portada está centrada bajo la cabecera, con cuatro esquinas redondeadas, conservando el alto de 40vh elegido por el propietario para móvil.

Los tiempos están en `tokens.css`, los parámetros compactos en `.case` de `pages/project.css` y el contraste de la cabecera en `components/header.css`. Sus media queries comparten los límites 820/1200 px. La lógica de cabecera lee del CSS qué tramo está activo; no duplica esos umbrales en JavaScript. Respaldo: `.local/motion-header/before.zip`. Sin commit ni push.

Se validan 32 estados responsive, las entradas de las seis páginas y la cancelación al navegar o activar movimiento reducido. Lint, estructura y compilación correctos. Detalle en [docs/qa/README.md](./docs/qa/README.md).

## Organización de CSS · 09/12/2026

Se separan los estilos por página y componente, con declaraciones legibles, ajustes habituales al principio de Inicio/Proyectos/ficha y reglas responsive junto a su propietario. Se retira `portfolio.css`, que mezclaba varias páginas. Las animaciones del hero y menú se reúnen con sus componentes, manteniendo movimiento reducido al final.

Las portadas reciben altura, ajuste y encuadre desde su contexto: cambiar el acordeón ya no exige tocar el CSS de la ficha. Se eliminan reglas sin efecto —`object-fit` sobre un contenedor, otro `object-fit` anulado por especificidad y proporciones que competían con altura/ancho fijos— conservando el aspecto efectivo actual. El ancho móvil de las páginas de contenido utiliza `--case-gutter`, y el acento oscuro hereda el valor común en lugar de duplicarlo.

Se conservan los retoques del propietario, textos, fuentes, paletas, ilustraciones y configuración del ruido. No se añaden dependencias. Los archivos antiguos trasladados se retiran y los imports/documentación apuntan a su nueva ubicación. Respaldo previo en `.local/css-structure/before-sources.zip`. Sin commit ni push.

Verificados 46 estados antes/después sin cambios de posición o dimensiones en las cajas comparadas, y 42 comprobaciones de ajustes e interacción. Lint, estructura y compilación correctos. Detalle en [docs/qa/README.md](./docs/qa/README.md).

## Lectura del hero, detalles del escritorio y disponibilidad · 09/12/2026

El escritorio conserva el centrado horizontal y baja entre 28 y 44 px respecto al nombre, según la altura de la ventana. Se recupera el contenido de la segunda pantalla desde el SVG original. La conversión a contornos respeta los trazos con `fill="none"`: antes se rellenaban y tapaban la interfaz del monitor y algunos bordes. También se refuerzan las siluetas que antes dependían del sombreado.

Los cinco grupos de detalles de color de la silla —laterales del respaldo, laterales del asiento y costura del reposacabezas— vuelven en naranja tenue. Se utiliza una máscara con las piezas originales de la silla para respetar su ocultación, manteniendo las animaciones de escritura, teclas y luces existentes.

Saludo, profesión y enlaces conservan DM Sans. El saludo usa negrita (700), y profesión y enlaces mantienen peso 600. En escritorio usan 16, 20 y 18 px; en móvil, 14, 17 y 16 px. El nombre mantiene su estilo y su hover. Los márgenes se compactan en ventanas bajas para conservar la lectura y el pie visibles.

Solo en la página inicial, la cabecera añade «Disponible para trabajar» con una luz verde antes del botón de tema. Es un indicador textual, sin acción ni animación. En móvil admite dos líneas para no invadir MF ni los controles. No se modifican las fuentes, los tokens, el granulado ni el acordeón de Proyectos.

Se revisan 16 estados de ocho tamaños en ambos temas, el color y avance de las animaciones, el contenido de los dos monitores y la recuperación de los acentos de la silla. Respaldo: `.local/before-hero-detail-availability-*.zip`. Sin commit ni push.

## Proyectos en una pantalla · 09/12/2026

La página de Proyectos utiliza la altura disponible de la ventana: título, acordeón y pie caben sin desplazamiento vertical. Se sustituye la altura mínima del acordeón por un reparto flexible del espacio. En ventanas bajas se compactan márgenes, títulos y metadatos; las portadas se reducen conservando su proporción. Solo en Proyectos se acerca la cabecera al borde superior cuando la ventana tiene menos de 600 px de alto. El resto de páginas y la ilustración del hero no cambian.

El contador se integra en el encabezado como «Proyectos (2)», junto al título. La cifra se calcula desde los proyectos actuales. Los ajustes están en `src/styles/pages/projects.css` y el marcado del título en `src/components/sections/ProjectsSection.jsx`.

Se comprueban 66 estados: once tamaños, ambos temas, columnas cerradas y cada proyecto abierto, sin scroll, títulos recortados ni solapamiento con MF. También se revisan las portadas ya cargadas en ventanas bajas. Respaldo previo: `.local/before-projects-one-screen-*.zip`. Sin commit ni push.

## Escritorio centrado y acordeón en reposo · 09/12/2026

El escritorio queda anclado al centro del nombre, también cuando este ocupa dos líneas. Se corrige el margen vacío de la ilustración con un encuadre común en ambas capas. `hero-desk.svg` conserva los contornos y la ocultación de las caras del original; una máscara (alfa desde 17/12/2026) los tiñe con `var(--ink)`, azul gris en claro y blanco suave en oscuro. `hero-desk-accents.svg` conserva las animaciones originales de escritura, pulsación de teclas, ventiladores y luces de la torre, recoloreadas con el naranja `#f96526`. Ambas capas tienen poca intensidad. No hay un motor 3D nuevo ni actualizaciones de React por frame. Movimiento reducido detiene las animaciones y deja visibles los detalles estáticos.

La posición, tamaño y opacidad de las capas se ajustan en `.hero-desk`, `.hero-desk-art::before` y `.hero-desk-accents`, dentro de `src/styles/pages/home.css`. Los originales de `archive/desk/`, las fuentes, los tokens, la configuración del grano y la cabecera permanecen intactos.

Proyectos no selecciona ninguna columna al entrar ni al volver de una ficha. El bloque ocupa como máximo 900 px; las columnas cerradas se agrupan en el centro y se expanden dentro de ese límite. El hover abre una columna y salir de ella la cierra. El teclado mantiene la vista mientras el foco está en la columna y su enlace. En táctil se toca el título para abrir o cerrar y la portada para visitar la ficha. Los paneles cerrados permanecen inertes. Se conserva el acceso con flechas y movimiento reducido, sin dependencias nuevas. Respaldo previo en `.local/before-centered-desk-*.zip`. Sin commit ni push.

Pasan 71 comprobaciones específicas en cuatro anchos, ambos temas, teclado y toque. Incluyen el cambio entre columnas después de usar el teclado, para evitar que el foco desplace el botón antes de completar el toque. Lint, estructura y compilación correctos. Detalles en [docs/qa/README.md](./docs/qa/README.md).

## Escritorio del hero y acordeón de proyectos · 09/12/2026 · bloque anterior

Se implementa la segunda opción del boceto: escritorio a la derecha, monocromo, de poco contraste y con un desvanecido hacia el texto. Se reutiliza el SVG original en una copia estática en `src/assets/illustrations/hero-desk.svg`, con sus animaciones internas desactivadas y su licencia contigua. No se añade otro motor 3D ni dependencias. La decoración no intercepta el puntero, no se anuncia a lectores de pantalla y solo se monta en Inicio. Su opacidad, tamaño, posición, máscara y tratamiento claro/oscuro se retocan en `.hero-desk`, dentro de `src/styles/pages/home.css`. Los originales de `archive/desk/` permanecen intactos.

El HTML del acordeón se adapta a React y a los dos proyectos reales, conservando las fuentes y los colores existentes. m4rket aparece abierto al entrar; al volver de una ficha se restaura su columna. Ratón, foco de teclado y toque seleccionan la vista previa; la portada y «Ver proyecto» enlazan a la ficha. Las flechas izquierda/derecha y Home/End recorren los títulos. Se mantiene una columna abierta al salir del componente. Los paneles cerrados no reciben foco ni se anuncian como contenido disponible. La expansión dura 280 ms; teclado y movimiento reducido cambian de estado sin animación.

Se utilizan `title`, `category` y `cardStack` del catálogo actual, sin incorporar los proyectos ni las tecnologías ficticias del HTML de ejemplo. En móvil se conservan las columnas y los controles de toque, con un encuadre vertical de las portadas. Se retiran los estilos del antiguo índice con imagen lateral. Cabecera, datos de proyectos, configuración del granulado y tokens globales no cambian. Hay un respaldo previo en `.local/before-hero-accordion-*.zip`; no se hace commit ni push.

Validación: 38 comprobaciones específicas, 36 del recorrido general y 115 estados de adaptación, más cuatro contextos táctiles. Lint, compilación y auditoría de estructura correctos. Los conteos se solapan; el alcance y las limitaciones se detallan en [docs/qa/README.md](./docs/qa/README.md).

## Composición central del hero · 09/12/2026 · bloque anterior

El segundo HTML aportado se utiliza únicamente para la disposición central: saludo, nombre, profesión y dos enlaces agrupados debajo. Se mantienen Unbounded y DM Sans, el color habitual del nombre y su hover por letras. Mis proyectos y Sobre mí conservan su color al hacer hover y no muestran línea en reposo. El subrayado se dibuja de izquierda a derecha durante 250 ms al pasar el ratón; el foco de teclado y movimiento reducido lo muestran sin animación.

El código de aplicación cambia solo en `src/pages/Home.jsx` y `src/styles/pages/home.css`. La cabecera, el fondo granulado, su configuración, los tokens y los estilos compartidos permanecen idénticos, comprobados por SHA-256. Se corrige el destino del enlace Sobre mí a `/sobre-mi` y se retiran los imports que habían quedado sin uso en Home.

Pasan 65 comprobaciones específicas (diez tamaños, ambos temas, subrayado, tipografía, hover del nombre, destinos, teclado y toque) y las 35 del recorrido general. Lint y compilación correctos. La copia previa está en `.local/before-hero-layout-20261209-150626.zip`.

En el ajuste posterior se suaviza únicamente el degradado oscuro a `#30323a` / `#22242a`, se retira la línea inicial de los enlaces y se elimina su cambio a naranja. Se conservan los ajustes de grano, luz y estela editados por el propietario. Pasan 19 comprobaciones específicas, lint y compilación; la copia previa está en `.local/before-soft-dark-20261209-152559.zip`.

## Fondo granulado · 09/12/2026

Configuración: [src/data/background.js](./src/data/background.js). Los comentarios indican qué modifica cada valor:

- `themes.light` / `themes.dark`: degradado, opacidad del grano, luz y color de la estela.
- `grain.scale`: tamaño del grano; `octaves`, `seed` y los valores alpha ajustan su textura.
- `glowRadius`: radio de la luz ambiental.
- `trail`: diámetro, suavidad, longitud y respuesta de la estela.
- `maxPixelRatio`: límite de resolución del canvas.

Solo se incorpora el fondo del HTML: no se añaden sus cursores, controles, fuentes ni servicios. Las capas son decorativas y no bloquean enlaces, scroll o diálogos. En táctil y con movimiento reducido permanece el grano estático; el dibujo deja de repintarse cuando el ratón queda quieto y se limpia al desmontar.

Antes de aquel bloque se guardó una copia en `.local/before-grain-20261209-144935.zip`. En esa entrega se verificó que `Home.jsx`, `hero.css` y `tokens.css` coincidían con el respaldo; la disposición central se actualiza después, en el bloque documentado arriba.

## Limpieza · 09/12/2026

Se retiran estilos y tokens sin uso, 45 campos de presentaciones anteriores, arte ambiental descartado, licencia de iconos ya retirados, informes de diseños sustituidos y capturas/registros temporales. Los hechos y medios que muestran las pantallas permanecen iguales.

El escritorio solicitado se conserva en `archive/desk/` con sus SVG, generador y licencia. El bloque posterior del hero reutiliza una copia estática; los originales archivados no se publican al compilar. La documentación y procedencia de medios salen de `public/` y quedan en `docs/media/`.

La limpieza es reversible mediante el respaldo local `.local/cleanup-backup-20261209.zip` y su manifiesto. Esa carpeta está ignorada por Git y no interviene en la ejecución.

## Comprobar

```sh
npm run lint
npm run check:structure
npm run build
```

La auditoría verifica 31 módulos alcanzables, dos fuentes y 18 recursos públicos, sin imports rotos ni archivos públicos sobrantes. Lint y compilación pasan. Los recorridos y sus límites se documentan en [docs/qa/README.md](./docs/qa/README.md). No se ha hecho commit ni push.
