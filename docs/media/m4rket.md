# m4rket en el portfolio

Ficha: `/proyectos/m4rket`, rama `portafolio` del portfolio de Martín Fierro.
Proyecto académico del equipo 4AM con participación conjunta en todas las áreas.

## Fuente y alcance

Primeras capturas tomadas el 08/12/2026 (sustituidas el 15/12/2026, ver al final) con Playwright CLI sobre la app y el panel reales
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


## Capturas de la demo publicada · 15/12/2026

Sustituyen a las capturas del 08/12/2026. Muestran lo que se encuentra quien pulsa
«Probar sin registrarse» en https://m4rket.vercel.app y, después, lo que esa misma
visita deja en el panel de administración, que solo se ejecuta en local.

**Entorno.** m4rket `main` tras la PR #5 (cuenta demo, iconos con volumen, ajustes
de acceso y pilas). Una base Postgres temporal en el servidor de desarrollo, creada
con las migraciones y `catalogo.sql` y borrada al terminar; no se escribe en las
ramas `dev` ni `main` de Neon. Una cuenta `admin` («Álex») con clave aleatoria solo
para la captura. API completa, app (4201) y panel (4200) en local.

**Recorrido.** Acceso → «Probar sin registrarse» (lista demo de 13 productos) →
pila de manzana y plátano → lista desplegada → búsqueda «leche» → ficha de leche
entera con promoción → se añade, se buscan otros productos y se marcan manzana,
plátano y pan como comprados → el panel muestra la actividad de esa única visita.
No hay escrituras simuladas: las cifras del panel son los eventos reales de la visita.

| Archivo | Pestaña · vista | Contenido |
| --- | --- | --- |
| `app-acceso.png` | Aplicación · Acceso | Inicio de sesión con «Probar sin registrarse» |
| `app-mapa.png` | Aplicación · Mapa 3D | Lista demo sobre el mapa, 2 de 13 comprados |
| `app-pila.png` | Aplicación · Mapa 3D | Pila de manzana y plátano desplegada |
| `app-comprados.png` | Aplicación · Mapa 3D | Tras comprar tres productos: 5 de 14 y pila en verde |
| `app-lista.png` | Aplicación · Lista | Lista desplegada con cantidades |
| `app-busqueda.png` | Aplicación · Búsqueda y ficha | Cinco leches; la semidesnatada ya en la lista (×6) |
| `app-producto.png` | Aplicación · Búsqueda y ficha | Leche entera a 1,24 € con 1,55 € tachado |
| `admin-estadisticas.png` | Administración · Estadísticas | Actividad de la visita: 2 consultas, 1 añadido, 3 compras, 1 usuario |
| `admin-productos.png` | Administración · Catálogo | 164 productos con los iconos nuevos |
| `admin-promociones.png` | Administración · Promociones | Tres promociones de demostración |
| `admin-ubicaciones.png` | Administración · Ubicaciones | Huecos con 4 productos cada uno |

Las capturas de la app se toman a 390 × 844 con densidad 2 (archivo de 780 × 1688);
las del panel, a 1440 × 900. El orden de las vistas se define en `surfaces[].viewLabels`
de `src/data/projects.js`.

**Vídeo retirado (15/12/2026).** `recorrido.webm` y `recorrido-portada.png` (del
08/12/2026, con iconos antiguos y 160 productos) se eliminan: la ficha enlaza a la demo
publicada con «Probar la app», que cumple esa función. En Promociones, el panel muestra las
fechas en formato ISO sin dar formato; es un fallo de m4rket, no de la captura.

**Verificación.** Lint, estructura (`check:structure`, sin recursos huérfanos) y
compilación correctos. Playwright: 16 de 16 comprobaciones en 1440 × 900 y 390 × 844,
temas claro y oscuro, ambas pestañas: 7 y 4 capturas cargadas, sin errores ni
scroll horizontal.

## Vídeo del panel de empresa · 15/12/2026

| Archivo | Contenido |
| --- | --- |
| `panel.webm` | 38 s, 1440 × 900, 25 fps, sin audio. Estadísticas (30 días, serie «Marcas de compra», productos con más actividad e interés por zonas), catálogo con la ventana de ubicación de un producto, promociones y sus tipos, y ubicaciones con un hueco desplegado |
| `panel-portada.png` | Estadísticas de la misma visita, 1440 × 900; portada del vídeo |

Grabado con Playwright sobre el panel en local, con una base temporal y la actividad de una visita a la demo. Los rótulos inferiores se añaden durante la grabación; no forman parte del panel. Solo se graba el panel porque la app se puede probar en la demo publicada. Las fechas de Promociones ya salen con formato (arreglo en la rama `feature/fechas-promociones` de m4rket, pendiente de fusionar).
