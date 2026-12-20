# Comprobar el portfolio
## Botones de la cabecera · 20/12/2026

Desde 761 px, idioma, tema y menú van más a la derecha (`components/header.css`). «EN» queda al menos a 8 px de la portada de la ficha de 1201 a 2560 px; antes la pisaba hasta 48 px. Hasta 760 px, la cabecera no cambia. Pasan lint, estructura, compilación, `portfolio-responsive` (115 estados) y `portfolio-idioma` (60). `portfolio-flow` no termina: busca `.project-total`, que ya no existe en `src/` desde antes de este cambio; pendiente de actualizar.

## Versión en inglés · 20/12/2026

`scripts/qa/portfolio-idioma.js` pasa 60 comprobaciones en Chromium sobre la web compilada: las siete direcciones (incluida una inexistente) en ambos idiomas, ida y vuelta con el botón, idioma y título del documento, ningún texto ni etiqueta en español en `/en`, navegación y transición de portada dentro de `/en`, «atrás», y cabecera sin solapes ni scroll horizontal a 320, 360, 390, 760, 820, 1024 y 1440 px. Sin errores en consola. Capturas revisadas en escritorio y móvil, claro y oscuro. No probado en un teléfono físico.

## Fondo y marco continuos en los banners · 10/12/2026

Se corrige el salto introducido por las nuevas portadas con `contain`: la imagen temporal ya conservaba sus proporciones, pero dejaba transparentes las bandas del marco y el fondo de la cabecera aparecía solo al terminar. La capa temporal utiliza ahora el mismo `--cover-field` que la portada. El recorte existente transporta juntos el fondo, la imagen y las esquinas, mientras el logo mantiene una escala uniforme. Se modifican `src/lib/projectTransition.js` y `src/styles/components/project-cover.css`; no cambian archivos de imagen, tamaños de cabecera ni tiempos de animación.

Pasan 203 comprobaciones en 16 transiciones: ambos proyectos y temas, anchos de 1440, 1024 y 390 px en DPR 1, más móvil táctil de 390 px en DPR 2. Se alternan título, texto e imagen como enlaces de entrada. Se miden el origen, el punto medio y el instante previo al final: mismo archivo, escala uniforme, color de fondo continuo y coincidencia del área pintada y del marco con el destino (tolerancia de 0,05 px). Se revisan visualmente escritorio y móvil. Escape, cambio de tamaño, rueda, Atrás y movimiento reducido eliminan las capas temporales y conservan el contenido visible. Sin errores JavaScript en el recorrido.

Lint, estructura y compilación correctos; detector sin incidencias. Se conservan 620 ms para el viaje, 280 ms para el texto y 40 ms de pausa, configurables en `src/styles/tokens.css`. Respaldo, fotogramas y resultados en `.local/banner-transition-fix/`. Sin commit ni push. La emulación de tamaño y densidad no mide el rendimiento de una GPU de teléfono físico.
## Vigía: nombre, banner y medios · 10/12/2026

Se rehacen las cuatro capturas de la aplicación Angular actual y el recorrido de vídeo: 1440 × 900 px, doce nodos simulados, dos grupos y diez relaciones; vídeo de 18,8 s sin audio. El escenario, los scripts de captura y los hashes se documentan en [medios de Vigía](../media/monitorizacion.md). No se consulta la base de datos real. El banner adapta la imagen de marca aportada por el propietario con un fondo gris claro, separado de las capturas auténticas.

Pasan 28 comprobaciones de navegador sobre el portfolio: ocho combinaciones de tamaño/tema (1440, 1024, 820 y 390 px), banner completo, ausencia de desbordamiento, contraste de cabecera sobre el fondo claro, nuevo nombre, carga de cuatro capturas, galería ampliable, reproducción del vídeo, enlace desde Sobre mí y transición de listado a ficha. No se registran errores JavaScript ni recursos fallidos en ese recorrido. Lint, estructura y compilación correctos; el detector de diseño no encuentra incidencias en los archivos revisados. Se retira un parámetro sin uso de la navegación para superar lint, sin cambiar su comportamiento. Capturas de revisión y copias anteriores en `.local/vigia-media/` y `.local/vigia-media-before/`. No se hace commit ni push.

## Imagen original nítida y encuadre exacto · 10/12/2026 · bloque anterior

Pasan 295 comprobaciones con 28 transiciones. Se combinan ambos proyectos y temas con 1440 × 900, 1024 × 768, 768 × 900, 390 × 844 y 320 × 568 en DPR 1; además, 390 × 844 y 1440 × 900 en DPR 2. Se alternan los tres enlaces de entrada (título, texto e imagen). Cada recorrido se detiene en el origen, al 50 % y justo antes de terminar para medir imagen, recorte, cabecera y esquinas.

La imagen temporal utiliza el archivo original de 1586 × 992 y su anchura completa como base, sin filtros ni capturas de la miniatura. En todos los fotogramas las escalas X/Y coinciden. El origen coincide con la imagen visible de la fila. El recorte final coincide con el marco de la cabecera con diferencia geométrica CSS inferior a 0,001 px; el área pintada coincide también con el `object-fit: cover` y la posición reales del destino. Las esquinas llegan a los mismos radios de la cabecera antes de entregar el resultado a la imagen definitiva. Se corrige una diferencia de 15 px detectada en las ventanas pequeñas midiendo de nuevo el ancho útil después de montar la ficha.

Se revisan fotogramas intermedios de escritorio y móvil en alta densidad frente a la captura ampliada de la versión anterior: la nueva capa conserva el detalle de la imagen original. Se revisan también el fotograma casi final y la imagen definitiva de Monitorización. No se altera el tamaño final de las portadas ni sus media queries. La imagen del destino permanece oculta mientras vuela la temporal; el contenido no empieza a animarse hasta que terminan imagen y recorte. Después se comprueban archivo de imagen, visibilidad, ausencia de capas y ausencia de desbordamiento horizontal.

Se comprueban Escape, Atrás, cambio de tamaño, rueda/desplazamiento y cambio de preferencia de movimiento: eliminan ambas capas temporales y conservan el contenido visible. El teclado y la ausencia de API mantienen la navegación directa, y «Siguiente proyecto» conserva su transición existente. Cambiar las variables en el navegador a 880 ms de imagen, 340 ms de texto y 70 ms de pausa modifica las fases correspondientes sin descoordinarlas. No hay errores JavaScript.

El cambio de aplicación se limita a `lib/projectTransition.js` y `styles/motion.css`. La imagen se mueve con `transform` uniforme y el marco con `clip-path`; no hay bucles de animación en React ni mediciones de layout por fotograma. La copia saliente es temporal, fija, `inert`, `aria-hidden` y sin IDs duplicados; se elimina tras el fundido o al cancelar. No se añaden dependencias ni se modifican imágenes, fuentes, paleta o variables de velocidad. Lint, estructura y compilación correctos; detector sin hallazgos en estos dos archivos. Respaldo, fotogramas y registros en `.local/project-flight/`; los ayudantes temporales se eliminan al terminar. Chromium con tamaños/DPR y tacto emulados; no sustituye una revisión de GPU en un teléfono físico. Sin commit ni push.

## Tres enlaces y transición de imagen seguida del texto · 10/12/2026 · bloque anterior

Pasan 180 comprobaciones del recorrido y 17 de interrupciones/adaptación: 197 en total. Los 24 recorridos combinan los tres enlaces (título, «Ver proyecto» e imagen), ambos proyectos, escritorio de 1440 × 900 y contexto móvil táctil de 390 × 844, en claro y oscuro. Se verifica que los tres controles son enlaces nativos a la misma ficha, que la imagen nombrada tiene una animación de grupo de 620 ms, que el cuerpo está oculto durante ese recorrido y que la animación del contenido solo se crea después de `finished`, con 280 ms de duración, 40 ms de pausa y 24 px de desplazamiento. La portada usa el mismo archivo que el listado. Al terminar no quedan marcas, contenido oculto ni transformaciones residuales; no hay desbordamiento horizontal.

Se pausa la transición a mitad y se revisa su captura: una única imagen ocupa una posición intermedia entre origen y destino, sin duplicado en la cabecera. La captura del destino espera al montaje real de BrowserRouter, fuentes y decodificación. La medición confirma el nombre compartido en el `<img>` real. Se capturan escritorio antes/durante/después, ficha móvil oscura y tablet. Las dimensiones finales y las media queries de las fichas permanecen como estaban.

Cambiar las variables CSS en navegador a 880 ms de imagen, 340 ms de texto, 70 ms de pausa y 32 px de distancia produce exactamente esos valores en las animaciones. Se verifican Escape durante la imagen y durante el texto, Atrás durante la transición, cancelación antes de la primera captura, cambio de preferencia de movimiento y movimiento reducido desde el inicio. La comprobación de preferencia espera la entrega asíncrona de `matchMedia.change`. Ninguna interrupción deja contenido oculto. Se comprueba navegación al siguiente proyecto y vuelta al listado cerrado.

El título cerrado se abre por teclado y conserva el foco al convertirse en enlace; Escape vuelve al botón cerrado. Enter navega sin esta secuencia, Ctrl+clic mantiene la apertura nativa en pestaña nueva y la ausencia de View Transitions mantiene enlaces funcionales. Se revisan también controles y foco en 320 × 568, 768 × 600 y 844 × 390, ambos temas. Sin errores JavaScript.

Lint, estructura y compilación correctos: 41 módulos alcanzables, 18 recursos públicos y dos fuentes sin sobrantes. El detector no señala defectos nuevos en la transición; conserva el aviso previo sobre la curva elástica del hover de letras del hero (`--ease-letter`), ajena a este bloque y sin modificar. El nuevo recorrido utiliza las curvas existentes `--ease-in-out` y `--ease-out`. Sin dependencias ni tests permanentes nuevos. Respaldo, capturas y registros en `.local/project-transition/`; se eliminan los ayudantes temporales al terminar. Chromium con tamaños y tacto emulados. Sin commit ni push.

## Listado desplegable dentro de cada fila · 10/12/2026 · bloque anterior

Pasan 386 comprobaciones con 48 estados: ocho tamaños (1440 × 900, 1024 × 600, 768 × 600, 390 × 844, 375 × 667, 320 × 568, 844 × 390 y 360 × 320), ambos temas y tres estados (cerrado, m4rket abierto y Monitorización distribuida abierta). Las filas ocupan todo el ancho del listado, comparten origen horizontal, fondo transparente y separadores sin recuadros ni números. El título conserva su anclaje superior y la lista queda debajo. No hay desbordamiento horizontal.

Se verifica que solo se despliega una fila, que la altura abierta coincide con su contenido y que los paneles cerrados tienen altura cero, `inert` y `aria-hidden`. La lista cerrada cabe en una pantalla; en las ventanas normales, la fila abierta queda por encima del pie. En ventanas de hasta 600 px de alto se permite scroll al desplegar para no recortar el contenido. En 320 px se revisa visualmente que la categoría queda bajo el nombre y «Monitorización» ya no se parte a mitad de palabra.

Se conserva el cursor encima de la primera fila al recargar: permanece cerrada. El primer movimiento real la abre; salir del listado la cierra. El enlace real de Inicio tampoco provoca una selección inicial. Por teclado, Tab omite los enlaces de paneles cerrados, Enter/Espacio abre, Tab alcanza «Ver proyecto», Escape cierra devolviendo el foco y las flechas recorren encabezados. En contexto táctil, el primer toque abre sin navegar, el segundo cierra y el enlace explícito abre la ficha. Movimiento reducido cambia el estado sin transición. El panel abierto adapta su altura al cambiar de tamaño. Sin errores JavaScript.

Se revisan capturas de escritorio cerrado/abierto, modo oscuro y móvil. Lint, estructura y compilación correctos; detector sin hallazgos. El cambio de aplicación se limita a `ProjectCard.jsx`, `ProjectsSection.jsx` y `styles/pages/projects.css`; no se modifican cabeceras, Inicio, fichas, tipografías, paleta ni imágenes. Sin dependencias ni nuevos tests permanentes. Respaldo, registro y capturas en `.local/projects-expand/`; los ayudantes temporales se eliminan al terminar. Chromium con tamaños y tacto emulados. Sin commit ni push.

## Filas iguales, separadores y flecha de selección · 10/12/2026 · bloque anterior

Pasan 330 comprobaciones con 36 estados: seis tamaños (1440 × 900, 1024 × 600, 768 × 600, 390 × 844, 320 × 568 y 360 × 320), ambos temas y tres selecciones (ninguna, m4rket y Monitorización distribuida). Las filas tienen el mismo ancho y origen horizontal. Se comprueba una línea entre título y listado y un borde inferior por fila, sin bordes laterales, recuadros, números ni separación entre enlaces. El fondo permanece transparente y no hay scroll horizontal o vertical.

Hover/foco muestra únicamente la flecha del proyecto seleccionado y desplaza su texto 28 px, manteniendo el nombre dentro de la fila. La vista previa corresponde al enlace señalado. Se esperan tanto la transición de posición como la de opacidad antes de verificar sus estados finales. Teclado muestra la selección sin transición, las flechas recorren opciones y Enter entra a la ficha. Movimiento reducido cambia el estado inmediatamente; un toque móvil abre la ficha. Sin errores JavaScript.

Se revisan las capturas de escritorio en ambos temas y móvil. Lint, estructura y compilación pasan; detector de diseño sin hallazgos. El cambio de aplicación se limita a `ProjectCard.jsx`, `ProjectsSection.jsx` y `styles/pages/projects.css`; se conservan el título, las entradas animadas, las imágenes y el resto de páginas. Sin dependencias ni tests permanentes nuevos. Respaldo, registro y capturas en `.local/projects-lines/`; los ayudantes temporales se eliminan al terminar. Chromium con tamaños/tacto emulados. Sin commit ni push.

## Título en su posición y fondo compartido · 10/12/2026 · bloque anterior

Pasan 451 comprobaciones con 66 estados de los once tamaños del bloque anterior, en ambos temas y sin selección/con cada proyecto seleccionado. Se verifica la anchura máxima original de 900 px, el título alineado con el borde izquierdo del contenido y su posición vertical igual al padding superior original. Las cajetillas quedan debajo del título y su texto permanece horizontal.

Se comprueba que todos los enlaces conservan `background-color: transparent` y ninguna imagen de fondo, tanto en reposo como en hover/foco. El granulado se mantiene continuo. La vista previa sigue al lado de las cajetillas, debajo del encabezado, con pie identificativo. No hay desbordamiento horizontal ni scroll vertical. Se verifica foco por teclado, navegación directa con Enter y un toque en contexto móvil. Sin errores JavaScript.

Se revisan capturas en ambos temas y móvil. Lint, estructura y compilación correctos; detector sin hallazgos. El cambio de aplicación se limita a `styles/pages/projects.css` y al pie de imagen en `ProjectsSection.jsx`. Se conservan las entradas animadas, los enlaces completos y los recursos existentes. Respaldo y registro en `.local/projects-refine/`; el ayudante temporal se elimina al terminar. Chromium con tamaños/tacto emulados. Sin commit ni push.

## Abanico horizontal, vista previa y enlaces completos · 10/12/2026 · bloque anterior

Pasan 326 comprobaciones con 66 estados de once tamaños, ambos temas y tres selecciones: ninguna, m4rket y Monitorización distribuida. Ventanas: 320 × 568, 390 × 844, 768 × 600, 960 × 720, 1024 × 600, 1366 × 640, 1440 × 900, 1920 × 1080, 844 × 390, 600 × 390 y 360 × 320. Se comprueban texto horizontal, abanico a la izquierda del título en escritorio, límites de cajetillas, cabecera despejada y ausencia de scroll horizontal o vertical.

Las vistas previas tienen dimensiones útiles e imágenes cargadas a la derecha, debajo del título. En pequeño se oculta esa zona y se utilizan miniaturas dentro de los enlaces. Las cajetillas conservan su tamaño al seleccionar; el foco y las flechas recorren opciones, Home vuelve a la primera y Enter abre la ficha. Las teclas modificadas mantienen su comportamiento nativo. Se verifica el acceso haciendo clic en una esquina de la cajetilla, sin apuntar al texto ni a un segundo control.

En contextos táctiles de 320 y 390 px, un toque abre la ficha y su encabezado queda visible; no se necesita desplegar antes el proyecto. Se comprueba la transición compartida de imagen en escritorio sin errores por nombres duplicados. Las miniaturas de móvil y la vista previa de escritorio comparten nombre, pero solo una está renderizada visualmente en cada tamaño. No hay errores JavaScript en el recorrido.

La caída utiliza ahora las cajetillas horizontales y mantiene el título posterior: 440 ms de espera y final a 720 ms con dos proyectos. Teclado y movimiento reducido siguen omitiendo las entradas. Se revisan visualmente escritorio en reposo/hover y móvil con las imágenes existentes. No se generan ni modifican recursos de cabecera.

SHA-256 confirma que los estilos de cabecera, ficha e Inicio, Home.jsx, la configuración del fondo y los datos de proyectos conservan sus bytes. Lint, compilación y estructura correctos: 40 módulos alcanzables, dos fuentes y 18 recursos públicos sin sobrantes; detector sin hallazgos. No se añaden dependencias ni nuevos tests permanentes. Respaldo, capturas y registro en `.local/projects-fan/`; los ayudantes se eliminan al terminar. Chromium con tamaños y tacto emulados; no acredita todos los dispositivos o motores. Sin commit ni push.

## Escritorio dibujado y caída de proyectos · 10/12/2026 · bloque anterior

Pasan 69 comprobaciones de las nuevas entradas a 1440 × 900 y 390 × 844, en claro y oscuro. Se verifica el trazado real de tres grupos SVG con 84 contornos normalizados, el revelado horizontal del texto y el estado final original: capa completa visible, trazado auxiliar oculto y palabras sin recorte. Se revisan fotogramas pausados a 120, 380 y 900 ms. El nombre conserva su hover, y cambiar de tema no reinicia la entrada.

En Proyectos se comprueban dos caídas de columna y una caída posterior del título: el título empieza a 440 ms, después del final de ambas columnas, y termina a 720 ms. Se revisan los fotogramas de 180, 500 y 900 ms. No cambia la altura de página ni se añade scroll; ninguna columna queda seleccionada al entrar y las posiciones finales se restablecen sin transformaciones. Se verifica que volver por clic desde la ficha utiliza la caída, sin un fundido compartido superpuesto.

Teclado y movimiento reducido muestran el resultado completo de inmediato. Pulsar Tab durante el trazado cancela todos los efectos y conserva el arte visible. El menú y la navegación a la ficha siguen funcionando. Sin errores JavaScript en este recorrido.

Una muestra de 850 ms por página y tamaño registra intervalos medianos y percentil 95 de unos 17 ms entre fotogramas, con máximo 33 ms en Inicio y 17 ms en Proyectos. Es una medición local de Chromium con tamaños emulados, no una garantía de rendimiento en dispositivos físicos. El trazado no incorpora el SVG completo al DOM ni introduce un bucle de React.

SHA-256 confirma que se conservan exactamente los estilos de cabecera y ficha, la configuración del fondo, los datos de proyectos y los dos SVG originales. Se respeta la eliminación manual del sombreado. No se generan ni sustituyen imágenes de cabecera. Lint, compilación y estructura correctos: 40 módulos alcanzables, dos fuentes y 18 recursos públicos sin sobrantes; detector de diseño sin hallazgos. Sin dependencias ni nuevos tests permanentes. Respaldo, fotogramas y registros en `.local/draw-drop/`; los ayudantes temporales se eliminan al terminar. Sin commit ni push.

## Entradas de página y portada responsive · 10/12/2026 · bloque anterior

Pasan 177 comprobaciones con 32 estados de las dos fichas, ambos temas y ocho ventanas: 390 × 844, 768 × 900, 820 × 900, 821 × 720, 960 × 720, 1200 × 800, 1201 × 800 y 1440 × 900. Se comprueban los límites exactos de los tres tramos, imagen a todo el ancho en el intermedio, cabecera blanca sobre la portada, esquinas completas y altura de 40vh en compacto, composición amplia conservada, ausencia de desbordamiento horizontal y movimiento reducido. Se revisan visualmente escritorio, tamaño intermedio y tablet/móvil en claro y oscuro.

Las seis páginas registran entradas de uno a tres grupos visibles: 280 ms por grupo, separación de 50 ms como máximo hasta 100 ms y solo opacidad/transform. Inicio utiliza un único grupo. Cambiar de tema no las repite; el teclado no las inicia. La transición compartida de portada sigue funcionando sin otra entrada superpuesta y su marcador se limpia al terminar. Las dos ejecuciones iniciales de StrictMode en desarrollo se distinguen de las animaciones efectivas: las primeras se cancelan.

Pasan otras 12 comprobaciones centradas en interrupción y adaptación: redimensionar sin recargar entre los tres tramos, foco visible sobre la portada, cancelar entradas pausadas al activar movimiento reducido o cambiar de página, restaurar la visibilidad del contenido y navegar sin View Transitions. Se verifica la galería después de esas cancelaciones. Los conteos describen recorridos complementarios y no acreditan todos los dispositivos o motores.

Lint, compilación y estructura correctos: 38 módulos alcanzables, dos fuentes y 18 recursos públicos, sin archivos sin uso ni imports rotos. El detector de diseño de los archivos modificados no devuelve hallazgos. Sin errores JavaScript en el recorrido principal. Los ayudantes temporales se eliminan al terminar; no se incorporan nuevos tests permanentes ni dependencias. Respaldo y capturas en `.local/motion-header/`. Chromium y ventanas emuladas. Sin commit ni push.

## Organización de CSS · 09/12/2026 · bloque anterior

Se comparan antes/después 46 estados de las seis rutas principales: escritorio 1440 × 900, móvil 390 × 844 y Proyectos en ventana baja 844 × 390, ambos temas, acordeón cerrado/abierto, menú y galería ampliada. Las 4558 cajas de elementos comparadas conservan su posición y dimensiones. Se revisan visualmente capturas de Inicio y m4rket. La comparación de propiedades no es una igualdad de píxeles: separa los estados transitorios de hover/cambio de tema y la retirada del `object-fit` sin efecto en un contenedor.

Pasan 42 comprobaciones adicionales de ajustes e interacción: tamaño/peso del nombre, profesión móvil, opacidad del escritorio oscuro, ajuste/encuadre de portadas del acordeón, altura independiente de la portada de ficha, margen móvil de contenido, grano de cabecera, menú, pestañas, galería y movimiento reducido. Las inyecciones de estilos de prueba solo se realizan en el navegador; los valores del propietario se conservan en los archivos.

Lint, compilación y estructura correctos: 37 módulos alcanzables, dos fuentes y 18 recursos públicos, sin archivos sin uso ni imports rotos. El detector mantiene un aviso orientativo sobre la curva elástica preexistente del nombre; se conserva el efecto solicitado, sin añadir otra curva. No se incorporan dependencias ni nuevos tests permanentes. Respaldo y capturas locales en `.local/css-structure/`. Chromium y ventanas emuladas; no acredita todos los dispositivos físicos o motores. Sin commit ni push.

## Lectura del hero, escritorio reparado y disponibilidad · 09/12/2026 · bloque anterior

En el ajuste posterior, «Disponible para trabajar» se limita a Inicio y «Hola, soy» pasa a negrita 700. Se verifica la presencia del indicador en `/`, su ausencia en las otras cinco rutas principales y el peso computado del saludo. Lint y compilación correctos.

Pasan 16 estados de ocho tamaños y ambos temas: 1440 × 900, 1366 × 640, 1024 × 600, 768 × 600, 390 × 844, 320 × 568, 844 × 390 y 600 × 390. Se verifican el desplazamiento del escritorio de 28–44 px, su centrado horizontal, peso 600 del saludo/profesión/enlaces, ausencia de solapamiento con el pie y adaptación del indicador de disponibilidad entre MF y el botón de tema. El hero cabe también en horizontal móvil. Proyectos conserva su ausencia de scroll.

Se revisan visualmente escritorio y móvil. El segundo monitor recupera su interfaz: los bordes declarados sin relleno mantienen `fill:none`, evitando que una superficie opaca tape el contenido. Se recuperan cinco grupos de acentos de la silla mediante una máscara de ocultación con piezas del SVG original. Se comprueba que escritura y silla conservan el naranja, las animaciones avanzan y movimiento reducido las detiene.

También pasan las 36 comprobaciones del recorrido general: navegación, menú, tema, galerías, vídeo y toque, sin errores JavaScript ni recursos fallidos. Lint, compilación y auditoría de estructura correctos; el detector de diseño no devuelve hallazgos. Los conteos de recorridos se solapan y no se suman como cobertura independiente.

Los hashes de los componentes y estilos de Proyectos, los tokens, el grano y los datos permanecen iguales. Los ayudantes temporales se eliminan al terminar. Respaldo: `.local/before-hero-detail-availability-*.zip`. Sin commit ni push. Chromium y emulación de ventanas; no acredita todos los dispositivos físicos o navegadores.

## Proyectos en una pantalla y contador junto al título · 09/12/2026 · bloque anterior

Pasan 66 estados de tamaño y tema: once ventanas, ambos temas y tres estados del acordeón (cerrado y cada proyecto abierto). Se incluyen 1920 × 1080, 1440 × 900, 1366 × 768, 1366 × 640, 1198 × 590, 1024 × 600, 390 × 844, 320 × 568, 844 × 390, 600 × 390 y 1920 × 480. Se comprueba que no hay desplazamiento horizontal ni vertical, que el pie queda visible y que título, columnas y contenido abierto no quedan recortados ni se solapan con MF. La rueda deja `scrollY` en cero.

«Proyectos (2)» es un único encabezado y el contador se calcula desde el catálogo. Las portadas cargadas se revisan en 1366 × 640 y 844 × 390, conservando su proporción. El cambio no bloquea el scroll del documento: adapta las alturas y los márgenes de esta ruta. En pantallas muy bajas, el título vertical largo puede ocupar más de una columna de texto para mantenerse visible.

También pasan las 36 comprobaciones del recorrido general actualizado, incluida la navegación táctil, sin errores JavaScript ni recursos fallidos. Lint y compilación correctos. Los conteos de recorridos se solapan y no se suman como cobertura independiente.

Los ayudantes temporales se eliminan al terminar. Respaldo: `.local/before-projects-one-screen-*.zip`. Sin commit ni push. Chromium y emulación de ventanas; no acredita todos los dispositivos físicos o navegadores.

## Escritorio centrado, acentos animados y acordeón cerrado · 09/12/2026 · bloque anterior

Pasan 71 comprobaciones específicas de este ajuste, con anchos de 320, 390, 1024 y 1440 px, ambos temas, teclado y emulación táctil. El centro del escritorio coincide con el del nombre dentro de 1 px, también con el título a dos líneas. Los contornos toman exactamente `var(--ink)`. Se comprueban ausencia de desbordamiento, bloque de proyectos limitado a 900 px, columnas cerradas centradas y separación respecto a MF.

El índice empieza cerrado y vuelve cerrado desde una ficha. Hover abre y salir cierra; el foco de teclado permite recorrer título y enlace sin perder la vista. En táctil se comprueban apertura, cierre y cambio entre ambas columnas, también tras usar el teclado. Se corrige un desplazamiento durante el cambio de foco que podía hacer perder el toque al cerrar la columna anterior antes del clic. Los paneles cerrados permanecen inertes.

La variante de acentos conserva animaciones CSS del SVG original. Se verifica que sus relojes avanzan, que escritura y luces son `rgb(249, 101, 38)` y que movimiento reducido detiene todas las animaciones. Los contornos se renderizan mediante una máscara de luminancia y comparten el encuadre del dibujo real con los acentos. Se revisan visualmente escritorio y móvil en ambos temas. No se incorpora un motor 3D ni un bucle de React.

También pasan las 36 comprobaciones del recorrido general actualizado: fichas, galerías, vídeo, menú, tema, teclado, toque y direcciones antiguas, sin errores JavaScript ni recursos fallidos. Los conteos se solapan y no se suman como cobertura independiente. La revisión de 115 estados del bloque anterior permanece como registro histórico; este ajuste verifica específicamente los cuatro anchos indicados arriba.

Lint, compilación y estructura correctos; 31 módulos alcanzables, dos fuentes y 18 recursos públicos sin sobrantes. Header, App, fondo, configuración, tokens y datos de proyectos conservan sus hashes anteriores. Los ayudantes temporales de generación y comprobación se eliminan al terminar. Respaldo: `.local/before-centered-desk-*.zip`. Sin commit ni push. Validación con Chromium y emulación táctil; no acredita todos los navegadores ni dispositivos físicos.

## Escritorio del hero y acordeón de proyectos · 09/12/2026 · bloque anterior

Se revisan visualmente Inicio y Proyectos a 1440 × 900 y 390 × 844, en claro y oscuro. El escritorio utiliza el SVG original en una copia estática; solo aparece en Inicio, no intercepta el puntero y conserva los enlaces y la composición central. En móvil se ajusta su escala y su posición. Las portadas del acordeón se recortan verticalmente para aprovechar el espacio disponible.

Pasan 38 comprobaciones específicas: decoración y enlaces del hero, ausencia del escritorio en el resto de rutas, una columna abierta, contenido cerrado inerte, hover, persistencia al salir, foco, flechas, Home/End, Tab hacia la ficha, retorno a la columna consultada, movimiento reducido y navegación táctil a 320, 390 y 844 px. El ayudante temporal se elimina al terminar; no se incorporan archivos de prueba nuevos al repositorio.

El recorrido general actualizado pasa 36 comprobaciones, incluidas fichas, pestañas, galerías, vídeo, menú, tema y direcciones antiguas. La adaptación pasa 115 estados y cuatro contextos táctiles de 320 a 1920 px, ambos temas y ventanas bajas, sin desbordamientos ni títulos recortados. Los conteos se solapan y no se suman como cobertura independiente. Validación con Chromium y emulación táctil; no acredita todos los motores ni dispositivos físicos.

Lint, compilación y auditoría de estructura pasan: 31 módulos alcanzables, dos fuentes y 18 recursos públicos, sin sobrantes. El SVG y su licencia viven en `src/assets/illustrations/`; Vite incluye la imagen entre los recursos de compilación. El detector de diseño no devuelve hallazgos.

SHA-256 confirma que Header, App, componentes/configuración/estilos del fondo, tokens y datos de proyectos conservan los cambios del propietario. El respaldo previo es `.local/before-hero-accordion-*.zip`. No se hace commit ni push.

## Composición central del hero · 09/12/2026 · bloque anterior

El ajuste posterior del oscuro y de los enlaces pasa 19 comprobaciones: ambos enlaces en claro/oscuro sin línea inicial, color estable durante hover, subrayado que aparece y desaparece, degradado carbón más suave, semilla de ruido conservada y encuadre móvil. Lint y compilación pasan. La comparación de configuración verifica que solo cambia el degradado oscuro; los demás ajustes de ruido/luz/estela y los archivos protegidos permanecen idénticos.

Pasan 65 comprobaciones específicas: textos y fuentes conservados, nombre con su color habitual y hover existente, enlaces agrupados y destinos correctos, subrayado progresivo de 250 ms desde la izquierda, foco instantáneo con teclado y movimiento reducido, y navegación táctil. Se revisan diez tamaños (320–1920 px, incluidas ventanas bajas y horizontal móvil) y ambos temas, sin desbordamientos, recortes ni solapamientos con cabecera o pie. La posición del bloque central queda verificada dentro de un margen de 3 px.

También pasan las 35 comprobaciones del recorrido general; se adapta su selector de enlaces y la comprobación de profesión al marcado actual. Lint, compilación y auditoría de estructura correctos: 31 módulos alcanzables, dos fuentes y 18 recursos públicos, sin sobrantes. Se retiran dos imports sin uso al editar Home. Sin errores JavaScript ni recursos fallidos en el recorrido general.

Los hashes de Header, App, componentes/configuración del fondo, tokens, estilos compartidos e índice CSS coinciden con el respaldo previo: el cambio de aplicación se limita a Home y hero.css. El ayudante específico se elimina después de usarlo. La validación no suma como independientes los conteos de recorridos solapados. Chromium y emulación táctil; no acredita todos los motores ni dispositivos físicos.

El fondo conserva su validación anterior de 49 comprobaciones y no se modifica en este bloque. La copia previa está en `.local/before-hero-layout-20261209-150626.zip`.

## Código y recursos

```sh
npm run lint
npm run check:structure
npm run build
npm run dev -- --port 5174 --strictPort
```

La auditoría de estructura comprueba imports, fuentes y archivos de public. Las portadas se resuelven desde los slugs de proyectos. Al añadir un recurso público, debe quedar referenciado desde el código o los datos.

## Navegador

Con el servidor en marcha, abrir otra terminal desde la raíz:

```powershell
playwright-cli -s=portfolio-qa open http://127.0.0.1:5174/ --browser=msedge
playwright-cli -s=portfolio-qa run-code --filename=scripts/qa/portfolio-flow.js
playwright-cli -s=portfolio-qa run-code --filename=scripts/qa/portfolio-responsive.js
playwright-cli -s=portfolio-qa run-code --filename=scripts/qa/portfolio-interactions.js
playwright-cli -s=portfolio-qa close
```

Los archivos son funciones para Playwright CLI, no scripts para ejecutar directamente con Node. Elegir otro navegador disponible si Edge no está instalado. Las capturas y registros generados son locales y están ignorados por Git.

`portfolio-cv.js` permite comprobar el visor con un PDF aislado sin publicar un documento ficticio. No es necesario para la ejecución normal; el acceso al CV permanece oculto mientras no se configure su URL real.

## Resultado de la limpieza del 09/12/2026 · registro anterior

- Lint y compilación correctos.
- Estructura: 28 módulos alcanzables, dos fuentes y 18 recursos públicos; sin imports ausentes, módulos huérfanos ni archivos públicos sobrantes.
- Recorrido funcional: 35 comprobaciones correctas, incluidas rutas, redirecciones, proyectos, pestañas, galerías, vídeo, menú, teclado y persistencia de tema.
- Adaptación: 115 estados y cuatro contextos táctiles correctos, con ambos temas, anchos de 320 a 1920 px y ventanas bajas.
- Interacciones: ocho aserciones y sus recorridos correctos de ampliación, foco, toque, carga lenta y reintento de capturas/vídeo.
- Sin errores JavaScript en esos recorridos. Los fallos de recursos provocados por la prueba de reintento se recuperan como corresponde.

Los conteos se solapan y no se suman como cobertura independiente. Validación con Chromium y emulación táctil; no sustituye dispositivos físicos ni todos los motores. El CV no cambia ni se vuelve a atribuir su validación anterior a esta limpieza.

Las capturas de Inicio y ficha móvil se revisaron sin cambios de aspecto. Los informes de diseños sustituidos se consolidan en esta guía; su respaldo local y el de los archivos retirados está en `.local/cleanup-backup-20261209.zip`, con selección y hashes en el manifiesto contiguo.

No se ha hecho commit ni push.
