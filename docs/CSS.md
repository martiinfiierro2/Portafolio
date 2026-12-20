# Guía para retocar los estilos

La entrada es [src/index.css](../src/index.css): importa las hojas en orden. No contiene reglas visuales. Los CSS tienen una declaración por línea y cada página/componente reúne sus reglas normales, estados, móvil y movimiento reducido.

## Qué archivo abrir

| Quiero retocar… | Archivo |
| --- | --- |
| Colores de texto, acento, superficies y modo oscuro | [tokens.css](../src/styles/tokens.css) |
| Fuentes, anchos y márgenes generales | [tokens.css](../src/styles/tokens.css) |
| Degradado visible, intensidad/tamaño del ruido y estela | [background.js](../src/data/background.js) |
| Posición de las capas del fondo | [background.css](../src/styles/background.css) |
| Distribución general y páginas sin espacio superior | [layout.css](../src/styles/layout.css) |
| MF, disponibilidad, botón de idioma (`--language-size`: 14px, `--language-weight`: 600), controles de tema y menú | [header.css](../src/styles/components/header.css) |
| Pie y su colocación en Inicio/Proyectos | [footer.css](../src/styles/components/footer.css) |
| Todo el hero: texto, escritorio y enlaces | [home.css](../src/styles/pages/home.css) |
| Listado por líneas y previsualizaciones de Proyectos | [projects.css](../src/styles/pages/projects.css) |
| Ficha de proyecto, pestañas, arquitectura y vídeo | [project.css](../src/styles/pages/project.css) |
| Aspecto compartido de las portadas | [project-cover.css](../src/styles/components/project-cover.css) |
| Capturas y diálogo de ampliación | [gallery.css](../src/styles/components/gallery.css) |
| Sobre mí: columnas, presentación y enlace al CV | [about.css](../src/styles/pages/about.css): `--about-columns` 1fr 1fr (texto y tarjeta) y `--about-gap` 7% (hueco entre ambos) |
| Tarjeta de Sobre mí: herramientas en píldoras con logo | [stack-card.css](../src/styles/components/stack-card.css): `--stack-card-max-width` 440px, `--stack-card-padding` 22px / `-mobile` 20px, `--stack-card-radius` 16px, `--stack-card-bg` y `--stack-card-border` (fondo y borde translúcidos), `--stack-card-group-gap` 20px (entre grupos), `--stack-card-label-size` 13px, `--stack-card-label-tracking` .05em y `--stack-card-label-gap` 10px (rótulos FRONTEND, BACKEND, IA), `--stack-chip-size` 13px / `-mobile` 14px, `--stack-chip-padding` 5px 10px 5px 8px, `--stack-chip-gap` 6px, `--stack-chip-bg`, `--stack-chip-border`, `--stack-chip-icon-size` 15px y `--stack-chip-icon-color` (logos sin color de marca). Con el párrafo actual, Frontend y Backend caben en dos filas y la tarjeta mide como la columna de texto; si el párrafo cambia, ajusta el relleno y los huecos |
| Contacto: título, párrafo y columnas de enlaces | [contact.css](../src/styles/pages/contact.css): `--contact-title-size` 48px / `-tablet` 40px / `-mobile` 32px (igual que Sobre mí), `--contact-intro-size` 20px / `-mobile` 18px y `--contact-intro-width` 44ch (párrafo), `--contact-rule` (línea sobre las columnas), `--contact-groups-top` 64px / `-mobile` 44px y `--contact-groups-padding` 28px (distancia del párrafo a la línea y de la línea a las columnas), `--contact-groups-gap` 96px / `-mobile` 28px (separación entre columnas), `--contact-label-size` 16px, `--contact-label-tracking` .06em y `--contact-label-gap` 6px (rótulos MAIL y REDES SOCIALES), `--contact-link-size` 22px / `-mobile` 19px, `--contact-link-weight` 500 y `--contact-link-icon-size` 20px (enlaces; su animación viene de `arrow-link.css`) |
| Enlaces con flecha del Hero, «ver currículum» y Contacto | [arrow-link.css](../src/styles/components/arrow-link.css): `--arrow-link-size` 18px, `--arrow-link-weight` 600, `--arrow-link-icon-size` 18px, `--arrow-link-underline-duration` 250ms. El Hero fija tamaño y grosor en `.hero-link` (`home.css`) y Contacto en `.contact-link` (`contact.css`) |
| Reset, títulos genéricos, enlaces y accesibilidad | [base.css](../src/styles/base.css) |
| Transición entre páginas y keyframes compartidos | [motion.css](../src/styles/motion.css) |
| Dibujo del inicio y revelado del texto | `--hero-draw-*`, `--hero-write-*` en [home.css](../src/styles/pages/home.css) |
| Pantalla de carga de la primera visita | `--hero-intro-*` en [home.css](../src/styles/pages/home.css) |
| Caída del listado y llegada del título | `--projects-drop-*`, `--projects-title-duration` en [projects.css](../src/styles/pages/projects.css) |
| Entradas de ficha, Sobre mí y Contacto | [tokens.css](../src/styles/tokens.css), con lógica en [usePageEntrance.js](../src/hooks/usePageEntrance.js) |

`portfolio.css` ya no existe: mezclaba cabecera, menú, pie, Sobre mí y Contacto. Sus reglas están en los archivos correspondientes. Los antiguos `hero.css`, `projects.css`, `project.css` y `cv.css` se han trasladado a `pages/` o `components/`.

## Cómo funcionan las variables

`--nombre` declara un valor; `var(--nombre)` lo utiliza. Se heredan hacia los elementos hijos. Las generales están en `:root`, dentro de `tokens.css`. Las específicas están en el bloque `AJUSTES` de su página: `.hero`, `.work` o `.case`.

Los valores con sufijo `-mobile` se usan hasta **760 px de ancho**, salvo la portada y cabecera de las fichas, cuyo tramo compacto llega hasta **820 px**. Si quieres modificar escritorio y móvil, cambia ambos. Los bloques `max-height` ajustan las ventanas bajas; no equivalen a móvil. Las reglas de movimiento reducido están al final de su archivo o en el hook de entrada de página.

El tema oscuro sustituye solo los colores que necesita. El naranja `--accent` se define una vez para ambos temas. Las fuentes se declaran con `@font-face` y se eligen con `--font-body` y `--font-heading`.

## Inicio: ajustes frecuentes

En el principio de `.hero`, en `pages/home.css`:

| Variable | Qué cambia |
| --- | --- |
| `--hero-content-width` | Ancho máximo del bloque central |
| `--hero-name-size` / `--hero-name-weight` | Tamaño y peso del nombre, también en móvil |
| `--hero-greeting-size`, `--hero-greeting-size-mobile` | Tamaño de «Hola, soy» |
| `--hero-greeting-weight` | Peso de «Hola, soy» |
| `--hero-role-size`, `--hero-role-size-mobile` | Tamaño de la profesión |
| `--hero-link-size`, `--hero-link-size-mobile` | Tamaño de los enlaces |
| `--hero-text-weight` | Peso de profesión y enlaces |
| `--hero-desk-width`, `--hero-desk-width-mobile` | Ancho deseado del escritorio (móvil: `min(440px, 100vw)`) |
| `--hero-desk-offset-y` | Desplazamiento vertical del escritorio; positivo lo baja |
| `--hero-desk-opacity`, `--hero-desk-opacity-mobile` | Intensidad de los contornos en claro (.3 / .25) |
| `--hero-desk-opacity-dark` | Intensidad de los contornos en oscuro, en todos los tamaños |
| `--hero-desk-accents-opacity` | Intensidad de los detalles naranjas |
| `--hero-intro-build-duration` / `--hero-intro-build-ease` | Pantalla de carga: lo que tarda el escritorio en montarse (2600ms; `0ms` la desactiva) y su curva |
| `--hero-intro-hold` / `--hero-intro-fade-duration` | Pausa con el 100 % (450ms) y fundido del contador, cabecera y pie (320ms) |
| `--hero-intro-label-size`, `--hero-intro-label-tracking`, `--hero-intro-label-gap` | Tamaño (12px), espaciado (.18em) y separación del contador respecto al escritorio (26px) |

El ancho del escritorio sigue limitado por `max-width` en `.hero-desk` para que quepa en la ventana. Si aumentar su ancho no lo agranda, revisa ese límite. `clamp(mínimo, preferido, máximo)` también limita los tamaños: subir solo su máximo no cambia las pantallas donde aún se aplica el mínimo o el valor intermedio.

Los espacios entre saludo, nombre, profesión y enlaces se cambian en `margin-bottom` de `.hero-greeting` y `margin-top` de `.hero-role` y `.hero-actions`. Están en este mismo archivo. Los textos y destinos se editan en `src/pages/Home.jsx`.

## Proyectos: encuadre independiente de la ficha

En `.work`, al principio de `pages/projects.css`:

| Variable | Qué cambia |
| --- | --- |
| `--projects-width` | Ancho máximo de la composición completa |
| `--projects-gap` | Separación entre nombre/categoría y entre texto/imagen en el desplegable |
| `--projects-row-padding` | Espacio vertical interior de las filas |
| `--projects-hover-shift` | Desplazamiento del texto al mostrar la flecha de selección |
| `--projects-expand-duration` | Duración de apertura/cierre del panel: 200 ms |
| `--projects-preview-height` | Altura del marco de imagen dentro del panel abierto |
| `--projects-preview-align` | Alineación de la imagen completa: `flex-end` a la derecha, `center` centrada |

`.work-layout` mantiene el título arriba en su anclaje original y el listado debajo a todo el ancho. `.projects-fan` dibuja la línea superior; cada `.project-card` ocupa el 100 % del ancho y solo tiene borde inferior. `.project-card-heading` alinea el título y el botón de categoría a izquierda/derecha. `.project-card-trigger` es un botón al estar cerrado y un enlace al abrir; la categoría y su X conservan el cierre. `.is-active` muestra la flecha naranja y desplaza `.project-card-title` 28 px. El panel abre bajo el encabezado: descripción/tecnologías/enlace a la izquierda e imagen a la derecha. El fondo sigue transparente, la composición alcanza `900px` y no se centra verticalmente.

`.project-card-panel` anima altura y opacidad. `ProjectCard.jsx` mide su contenido con `ResizeObserver` y actualiza la altura explícita al abrir o cambiar el tamaño; el observador se desconecta al cambiar de estado o desmontar. El contenido cerrado queda `inert` y `aria-hidden`. Movimiento reducido y foco de teclado omiten las transiciones. El hover utiliza `onPointerMove`, sin abrir por `pointerenter`, para evitar que un cursor inmóvil abra una fila al entrar en la página o por una recolocación del contenido.

Hasta 760 px el panel se convierte en una columna: imagen arriba y tecnologías/enlace debajo; la descripción se oculta para evitar exceso de texto. No hay imágenes visibles al entrar: se despliega al tocar el título cerrado; después se entra desde el título, la imagen o «Ver proyecto». La categoría y su X cierran sin navegar. Hasta 380 px, la categoría pasa bajo el nombre. La lista cerrada sigue en una pantalla; hasta 600 px de alto se permite scroll al desplegar si el contenido lo necesita. Se retiran la miniatura permanente y la vista previa lateral independiente de la versión anterior.

En `.case`, al principio de `pages/project.css`, `--case-cover-height` regula **solo** la altura de la portada dentro de la ficha; `--case-cover-radius` y `--case-cover-radius-mobile` regulan sus esquinas. `--case-cover-height-mobile` conserva los `40vh` del propietario, y `--case-header-space-mobile` controla el espacio superior de la portada compacta. Estas opciones no alteran las portadas del acordeón.

Las fichas cambian de composición en dos puntos: hasta 820 px muestran una portada independiente; entre 821 y 1200 px, la imagen ocupa todo el ancho detrás de la cabecera; por encima de 1200 px se mantiene la composición de escritorio. Las consultas están en `pages/project.css` y `components/header.css`: conserva los mismos límites en ambos archivos. `--header-over-cover` es un interruptor interno de CSS que lee el observador de `Header.jsx`; no se debe cambiar como color o medida.

Sobre la portada, `--header-on-cover` define el color de los controles y `--header-cover-shade` la veladura que asegura su lectura. Ambos están al principio de `components/header.css`. Al hacer scroll fuera de la portada vuelve el fondo granulado, sin un bucle de animación ni un listener de scroll.

Desde 761 px, los botones de idioma, tema y menú se colocan más a la derecha que el margen de página, para no pisar la portada de la ficha. La X del menú se mueve igual. Se ajusta al principio de `components/header.css`; en móvil solo cambia `--header-actions-gap` (`4px`):

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--header-actions-edge` | `24px` | Distancia mínima de los botones al borde de la ventana |
| `--header-cover-gap` | `8px` | Hueco mínimo entre «EN» y la portada de la ficha |
| `--header-actions-gap` | `12px` (`8px` de 761 a 1100 px) | Separación entre los botones |

`components/project-cover.css` dibuja la portada usando las variables de cada contexto. No añadas allí una segunda regla específica de acordeón o ficha: elige el valor desde su página.

## Fondo y modo oscuro

El granulado se configura en `src/data/background.js`, no en `tokens.css`:

- `themes.light.surface` y `themes.dark.surface`: degradados de cada tema.
- `grainOpacity`: intensidad del ruido de ese tema.
- `grain.scale`: tamaño del grano.
- `glowColor`, `glowRadius` y `trail`: luz y estela del ratón.

`--bg`, en `tokens.css`, es el color de respaldo y el de otras superficies. Cambiarlo no sustituye el degradado visible. La cabecera compacta de las fichas reutiliza este fondo en modo estático; su altura de recorte se ajusta con `--header-mobile-background-height` en `components/header.css`.

## Entrada de las páginas

Inicio y Proyectos tienen sus propias secuencias. Sus ajustes están al principio de cada hoja:

| Página | Variable | Efecto |
| --- | --- | --- |
| Inicio | `--hero-draw-duration: 650ms` | Duración del trazado de cada grupo del escritorio |
| Inicio | `--hero-draw-stagger: 35ms` | Separación entre mesa, equipo y silla |
| Inicio | `--hero-write-duration: 420ms` | Duración del revelado horizontal de cada bloque de texto |
| Inicio | `--hero-write-stagger: 40ms` | Separación entre palabras y bloques |
| Proyectos | `--projects-drop-duration: 360ms` | Duración de la caída de cada columna |
| Proyectos | `--projects-drop-stagger: 80ms` | Separación entre columnas, con un máximo total de 240 ms |
| Proyectos | `--projects-title-duration: 280ms` | Caída del título, después de la última columna |

Con los valores actuales, ambas secuencias terminan en unos 720 ms. Subir las duraciones hace más lento el movimiento; subir el escalonado separa las llegadas. Poner `--hero-draw-duration` o `--projects-drop-duration` a `0ms` desactiva la secuencia de esa página.

El escritorio utiliza un trazado ligero de contornos existentes, seguido del arte completo original. La máscara se comparte entre `.hero-desk-art::before` y `.hero-desk-trace` para respetar las partes ocultas. La opacidad final sigue controlada por `--hero-desk-opacity`, sus variantes y `--hero-desk-accents-opacity`. No es necesario editar los SVG para ajustar los tiempos.

En el listado, `clip-path: inset(0)` en `.projects-fan` y `.section-heading` mantiene las caídas dentro de su zona. La secuencia no cambia sus alturas ni añade scroll. La distancia inicial se calcula para cada cajetilla desde su posición hasta fuera del abanico; todas se asientan con 3 px antes de quedar en su posición original. El título espera a que terminen.

Los siguientes valores de `tokens.css` conservan las entradas comunes de las demás páginas:

```css
--duration-enter: 280ms; /* Duración común. 0ms omite todas las entradas, incluidas Inicio y Proyectos. */
--stagger-enter: 50ms;  /* Separación entre grupos de una misma pantalla. */
--distance-enter: 8px;  /* Desplazamiento vertical del texto y los grupos. */
```

`--ease-out` conserva la curva de llegada existente. En una entrada directa a la ficha, la portada utiliza solo opacidad. `usePageEntrance.js` reúne las secuencias comunes y las cancela al salir o activar movimiento reducido. Pulsar una tecla cancela una llegada en curso y deja visible el contenido completo. Las navegaciones por teclado y los enlaces profundos son inmediatos. La entrada desde una fila utiliza la secuencia compartida descrita debajo; volver al listado permite su caída de filas, sin otro fundido encima. No hay animaciones de entrada al hacer scroll.

## Velocidad al entrar desde un proyecto

Los cuatro parámetros están juntos en `src/styles/tokens.css`, dentro de `:root`:

| Variable | Valor inicial | Efecto |
| --- | --- | --- |
| `--duration-route` | `620ms` | Tiempo del recorrido de la imagen desde el listado hasta la portada |
| `--project-text-duration` | `280ms` | Tiempo que tarda en subir y aparecer el contenido de la ficha |
| `--project-text-delay` | `40ms` | Pausa después de colocar la imagen y antes de subir el texto; `0ms` la elimina |
| `--project-text-distance` | `24px` | Distancia vertical del texto; no modifica su duración |

Aumentar los milisegundos ralentiza la fase; reducirlos la acelera. No hace falta ajustar la pausa al cambiar el recorrido: `lib/projectTransition.js` espera a que terminen las animaciones reales de imagen y recorte antes de iniciar el texto. Las curvas existentes `--ease-in-out` y `--ease-out` controlan respectivamente el recorrido y la llegada del contenido.

El recorrido desde el listado utiliza `.project-image-flight` en `motion.css`: una capa fija, temporal y sin interacción, con la imagen original. Se anima `transform` con escala uniforme y un `clip-path` que pasa del rectángulo visible de la miniatura al marco exacto de la cabecera, incluidas sus esquinas. `lib/projectTransition.js` calcula el área pintada según `object-fit`/`object-position`, manteniendo el encuadre existente. El movimiento no cambia el ancho/alto del contenido de la página ni utiliza una captura pequeña que se vuelva borrosa al ampliar. Una copia temporal e inaccesible del listado saliente se desvanece y se elimina; las capas se limpian también al cancelar.

El título del proyecto, «Ver proyecto» y la imagen utilizan `ProjectLink.jsx` y comparten la misma secuencia. Los nombres compartidos de `ProjectCover.jsx` se conservan para las otras navegaciones con View Transitions; el viaje desde el listado ya no depende de esas capturas. `motion.css` oculta la imagen real del origen y del destino mientras se mueve la capa temporal, y revela la de la ficha cuando ambas geometrías coinciden.

`usePageEntrance.js` coordina las interrupciones con el resto de entradas. Teclado, movimiento reducido o ausencia de la API mantienen la navegación sin esta secuencia. Un cambio de tamaño o desplazamiento durante el viaje lo cancela y muestra la ficha en su geometría actual. Los valores del desplegable (`--projects-expand-duration`, `200ms`) son independientes y siguen en `pages/projects.css`.


## Icono del menú

En el bloque `AJUSTES` de `.header` (`components/header.css`). Tres barras dibujadas en `Header.jsx`; con puntero fino, la central se acorta al pasar el ratón. Con movimiento reducido el cambio es instantáneo.

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--menu-bar-width` | `1.5px` | Grosor de las barras |
| `--menu-bar-hover-scale` | `.6` | Longitud de la barra central al pasar el ratón (1 = sin cambio) |
| `--menu-bar-duration` | `200ms` | Duración de ese cambio; `0ms` lo desactiva |

## Tecnologías en la cabecera de la ficha

En el bloque `AJUSTES` de `.case` (`pages/project.css`). Los grupos de `caseStudy.technologyGroups` forman una fila a todo el ancho bajo los datos y la descripción.

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--case-stack-min` | `160px` | Ancho mínimo de cada grupo; con menos sitio, pasan a la fila siguiente |
| `--case-stack-columns-mobile` | `2` | Grupos por fila hasta 760 px |
| `--case-stack-gap` | `20px 28px` | Separación vertical y horizontal entre grupos |
| `--case-stack-space` | `20px` | Espacio entre el título «Tecnologías» y los grupos |
| `--case-stack-label-size` | `14px` | Tamaño del nombre de cada grupo |
| `--case-stack-item-gap` | `6px` | Separación entre tecnologías del mismo grupo (una por línea) |
| `--case-stack-icon-size` | `16px` | Lado del logo |
| `--case-stack-icon-space` | `10px` | Espacio entre el logo y el nombre |
| `--case-stack-icon-color` | `var(--muted)` | Color de los logos sin color de marca (`color: null`); cambia con el tema |

Los logos y su color de marca están en `src/data/technologies.js` (SVG y licencia en `src/assets/tech/`). Se pintan como máscara (`.tech-icon`) con su color de marca fijo; con `color: null` toman `--case-stack-icon-color` (en la tarjeta de Sobre mí, `--stack-chip-icon-color`). WebGL2, GLSL y MySQL usan pictogramas de Lucide porque sus logos oficiales son letras ilegibles a 16 px, y SQL, que no tiene logo, el de una tabla. Una tecnología sin entrada en ese archivo se muestra sin logo, con el hueco reservado.

## Sección de vídeo de las fichas

En el bloque `AJUSTES` de `.case` (`pages/project.css`). Textos y enlace en `project.video` (`src/data/projects.js`); el componente es `ProjectVideo.jsx`.

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--film-text-size` | `16px` | Tamaño de las dos frases bajo el título (`intro` y `note`, con el enlace a la demo al final); van justificadas como el resto de párrafos |

## Arquitectura de las fichas

Al principio de `pages/project.css`, en el bloque `AJUSTES` de `.case`. El esquema (`ProjectSystem.jsx`) muestra tres capas en fila unidas por líneas discontinuas que avanzan; por debajo de **1050 px** se apila en vertical. Con movimiento reducido las líneas quedan quietas.

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--system-link-width` | `112px` | Ancho del conector entre capas, con su etiqueta (HTTP · JSON…) |
| `--system-label-space` | `33px` | Desplaza el conector para centrarlo con las cajas y no con el título de la capa |
| `--system-node-radius` / `--system-node-padding` | `16px` / `20px` | Esquinas y relleno de cada caja |
| `--system-icon-size` | `44px` | Cuadro del icono |
| `--system-icon-tint` | `--accent` al 14 % | Fondo del icono |
| `--system-outline` / `--system-shadow` | `--line` al 35 % / `0 10px 28px` | Borde y sombra de las cajas y etiquetas |
| `--system-dash` | `8px` | Largo de cada trazo de la línea |
| `--system-flow-duration` | `1200ms` | Velocidad del avance de la línea; `0ms` la deja quieta |
| `--system-link-height-stacked` | `44px` | Alto del conector cuando el esquema está apilado |

## Párrafos justificados

En `tokens.css`, `--prose-align` (`justify`) y `--prose-hyphens` (`auto`) controlan los párrafos de las fichas: entradilla, Qué hice, Qué aprendí, textos de las capturas y pie de la arquitectura. Los guiones automáticos usan el idioma de `<html lang="es">` para que el justificado no deje huecos. Para volver al texto en bandera, `left` y `manual`.

## Galería de capturas

Al principio de `components/gallery.css`, en `.project-evidence`. Las capturas van sin recuadro de fondo: solo un borde suave y una sombra. Las verticales se reparten en columnas, centradas bajo su texto, y, gracias a `subgrid`, las imágenes de una misma fila empiezan a la misma altura aunque sus textos midan distinto. Las horizontales ocupan su propia fila y se centran.

| Variable | Valor | Efecto |
| --- | --- | --- |
| `--gallery-columns` | `3` | Columnas de capturas verticales en escritorio (en móvil, una) |
| `--gallery-gap-row` | `56px` | Separación vertical entre capturas |
| `--gallery-gap-column` | `32px` | Separación entre columnas |
| `--gallery-portrait-height` / `-mobile` | `500px` / `520px` | Alto máximo de una captura vertical (móvil de la app) |
| `--gallery-landscape-width` | `860px` | Ancho máximo de una captura horizontal (panel, Vigía) |
| `--gallery-radius` | `14px` | Esquinas de cada captura |
| `--gallery-outline` | `--line` al 35 % | Borde fino que separa la captura del fondo, en ambos temas |
| `--gallery-shadow` | `0 12px 32px` | Sombra bajo la captura |
| `--gallery-slide-width-mobile` | `84%` | Ancho de cada captura del carrusel; lo que falta hasta el 100 % es lo que asoma de la siguiente |
| `--gallery-slide-gap-mobile` | `16px` | Separación entre capturas del carrusel |
| `--gallery-bleed-mobile` | `var(--case-gutter)` | Cuánto se extiende el carrusel hacia los bordes de la pantalla |
| `--gallery-control-size` | `44px` | Botones anterior/siguiente (área táctil mínima) |
| `--gallery-dot-size` / `--gallery-dot-current-scale` | `7px` / `1.4` | Puntos de progreso y aumento del punto actual |
| `--gallery-press-scale` / `--gallery-press-duration` | `.96` / `160ms` | Respuesta de los botones al pulsar |
| `--gallery-dot-duration` | `200ms` | Cambio del punto actual; `0ms` lo hace instantáneo |

Hasta **760 px** la galería se convierte en un carrusel horizontal con desplazamiento nativo e imán (`scroll-snap`): una captura por vista, flechas, puntos y un aviso para lectores de pantalla con «Captura n de N». `ProjectEvidence.jsx` solo sigue qué captura está a la vista y mueve el carrusel con las flechas; la suavidad la pone `scroll-behavior` en CSS y desaparece con movimiento reducido.

## Antes de añadir otra regla

Busca primero la clase en su archivo. Edita el bloque `AJUSTES` si tiene la opción que necesitas. Después revisa móvil, tema oscuro y posibles límites de ancho/alto. Evita añadir al final del CSS otra copia del selector o un `!important`: vuelve a separar el valor de su lugar de configuración.

No se han añadido dependencias, cambiado textos ni sustituido las fuentes. La reorganización conserva los valores visuales del propietario.
