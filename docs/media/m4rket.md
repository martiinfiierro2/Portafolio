# m4rket en el portfolio

Ficha: `/proyectos/m4rket`, rama `portafolio` del portfolio de Martín Fierro.
Proyecto académico del equipo 4AM con participación conjunta en todas las áreas.

## Fuente y alcance

Capturas tomadas el 08/12/2026 con Playwright CLI sobre la app y el panel reales
de la [rama local de m4rket](https://github.com/martiinfiierro2/m4rket/tree/local),
commit de referencia `3a9eda5851ded29579c9c07992a04599a2d449cf`.
No se ha cambiado el código de m4rket para esta presentación.

El mapa es una maqueta de supermercado. Las ilustraciones y el catálogo son
genéricos, sin marcas comerciales. Los indicadores del panel son eventos del
entorno de demostración; no son ventas reales ni seguimiento físico de personas.
No se presenta un servicio público desplegado ni una nueva compilación nativa.

## Recursos

| Archivo | Contenido |
| --- | --- |
| `app-mapa.png` | Lista localizada en el mapa y máscara verde de comprado |
| `app-pila.png` | Tres leches en una ubicación, pila abierta y control de cierre |
| `app-lista.png` | Cantidades, pendientes y un comprado al final |
| `app-busqueda.png` | Varios artículos añadidos desde la misma consulta |
| `app-producto.png` | Ficha de leche entera desde su encabezado |
| `admin-productos.png` | Catálogo del panel de empresa |
| `admin-ubicaciones.png` | Referencias y posiciones de los huecos |
| `admin-estadisticas.png` | Filtros, indicadores y actividad diaria |
| `recorrido-portada.png` | Portada del recorrido, con el marco de la app en escritorio |
| `recorrido.webm` | App de compra, catálogo, ubicaciones y estadísticas |

Las cinco capturas de la app tienen 390×844 px; las tres del panel, 1440×900 px.
El vídeo general tiene 1440×900 px, 25 fotogramas por segundo y 21,8 segundos,
sin audio; su portada tiene la misma resolución. Ocupa aproximadamente 1,95 MiB.
El portfolio lo solicita al pulsar «Reproducir vídeo» al final de la ficha.

## Método de captura

Se inició el entorno local habitual con MariaDB, API, app y panel. Se utilizaron
las cuentas demo y sus inicios de sesión normales. Los productos, relaciones,
fotos y estadísticas se consultaron mediante la API existente.

Para mostrar una lista legible sin tocar los datos guardados, Playwright interceptó
las peticiones de lista y sus escrituras, manteniendo el estado de la sesión en
memoria del navegador. Para las capturas, la lista empieza con cinco productos y se añaden tres
leches; se marca una manzana como comprada, se despliega la pila y se abre una
ficha. Los eventos estadísticos de esa sesión también se interceptaron. No se
vaciaron ni rellenaron las listas de la base ni se añadieron eventos de captura.
El panel se capturó en modo de consulta, con su respuesta real del periodo.

El recorrido general posterior comienza con tres artículos y añade dos leches.
Enseña giro, búsqueda persistente, comprado, pila y ficha; después cambia al panel
para mostrar catálogo, ubicaciones y estadísticas, con selección de periodo y
serie. Las dos sesiones demo se autentican antes de grabar. Las escrituras de
lista y estadísticas siguen simuladas únicamente en el navegador.

La grabación general utiliza `playwright-cli video-start --size=1440x900 --fps=25` y
`video-stop`; las capturas proceden de `page.screenshot()`. No son bocetos ni
imágenes generadas. La documentación y las fotografías originales del proyecto
permanecen en su repositorio; aquí se conservan únicamente los medios usados
por la ficha.


La ficha actual presenta estas capturas por parte, con ampliación independiente. No mantiene una sesión de compra dentro del portfolio. La portada cover.png se actualiza el 10/12/2026 con una composición horizontal basada en el logo original del repositorio (assets/motor/texturas/logo.png): símbolo y rotulación M4RKET en blanco sobre el verde de referencia de su símbolo. La adaptación se realiza con image_gen integrado, sin CLI, y tiene 1586 × 992 px. Su procedencia y prompt se documentan en m4rket-cover.provenance.json. Las galerías conservan sus capturas auténticas.


## Banner de marca m4rket · 10/12/2026

Se utiliza el PNG original de 1080 × 1080 del repositorio de m4rket para componer el símbolo a la izquierda y su rotulación a la derecha, en blanco sobre verde. El color de referencia del símbolo es #1f887a; el fondo de apoyo CSS se ajusta al borde de la imagen generada (#188577) para que no se perciban franjas al mostrarla completa. El fondo se configura en --market-field, en src/styles/tokens.css. Se retiran el título HTML superpuesto y sus estilos ya sin uso; la tipografía del resto del portfolio no cambia.

Pasan 23 comprobaciones de navegador: tres anchos (1440, 1024 y 390 px), ambos temas, imagen completa, ausencia de desbordamiento y títulos duplicados, apertura desde el listado, final de la transición y conservación de Vigía. Lint, estructura y compilación correctos; detector sin incidencias. Copia anterior y capturas de revisión en .local/m4rket-brand-banner/. No se modifica la aplicación m4rket ni se hace commit/push.
