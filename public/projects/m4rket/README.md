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
| `app-producto.png` | Ficha elegida desde la pila del mapa |
| `admin-productos.png` | Catálogo del panel de empresa |
| `admin-ubicaciones.png` | Referencias y posiciones de los huecos |
| `admin-estadisticas.png` | Filtros, indicadores y actividad diaria |
| `recorrido.webm` | Uso de giro, búsqueda, lista, pilas, ficha y zoom |

Las cinco capturas de la app tienen 390×844 px; las tres del panel, 1440×900 px.
El vídeo tiene 390×844 px, 25 fotogramas por segundo y 18,6 segundos, sin audio.
Ocupa aproximadamente 1,36 MiB. El portfolio lo solicita al pulsar «Ver recorrido».

## Método de captura

Se inició el entorno local habitual con MariaDB, API, app y panel. Se utilizaron
las cuentas demo y sus inicios de sesión normales. Los productos, relaciones,
fotos y estadísticas se consultaron mediante la API existente.

Para mostrar una lista legible sin tocar los datos guardados, Playwright interceptó
las peticiones de lista y sus escrituras, manteniendo el estado de la sesión en
memoria del navegador. La lista empieza con cinco productos y se añaden tres
leches; se marca una manzana como comprada, se despliega la pila y se abre una
ficha. Los eventos estadísticos de esa sesión también se interceptaron. No se
vaciaron ni rellenaron las listas de la base ni se añadieron eventos de captura.
El panel se capturó en modo de consulta, con su respuesta real del periodo.

La grabación utiliza `playwright-cli video-start --size=390x844 --fps=25` y
`video-stop`; las capturas proceden de `page.screenshot()`. No son bocetos ni
imágenes generadas. La documentación y las fotografías originales del proyecto
permanecen en su repositorio; aquí se conservan únicamente los medios usados
por la ficha.
