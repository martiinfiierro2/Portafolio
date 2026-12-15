# Vigía · Material del proyecto

Vigía es el nombre elegido por el propietario para el proyecto de monitorización de sistemas distribuidos. Se conserva la ruta del portfolio `/proyectos/monitorizacion-sistemas-distribuidos` y el enlace al repositorio de origen.

## Capturas reales y vídeo · 10/12/2026

Los cuatro PNG se han rehecho con Playwright CLI y Edge sobre la compilación actual de la aplicación Angular, incluida su marca Vigía. Son capturas reales de la interfaz a **1440 × 900 px**.

- `grafo.png`: doce nodos en dos grupos y diez relaciones de supervisión y asignación.
- `mapa.png`: los mismos nodos con posiciones de demostración separadas para hacer legibles las conexiones. Se mantiene la cartografía y atribución de OpenStreetMap.
- `catalogo.png`: catálogo con búsqueda, fichas, acciones y paginación.
- `detalle.png`: consulta del coordinador CM1, sus procesadores registrados y los destinos seleccionados.
- `demo.webm`: grabación renovada de **18,8 segundos**, 1440 × 900, 30 fps y sin audio. Muestra filtros y zoom del grafo, mapa, búsqueda del catálogo y detalle. El póster utiliza el nuevo grafo. El vídeo se carga al pulsar Reproducir.

El catálogo, las respuestas, las coordenadas y los contadores son **datos de demostración**, no una medición ni un despliegue geográfico real. Se identifican en las imágenes, el vídeo y los pies de la ficha. La anotación visible se añade únicamente en el navegador de captura. No se accede a XAMPP, a la base real ni a procesos SFMP reales; todos los endpoints de API se interceptan en el navegador.

Los medios están en `public/projects/monitorizacion-sistemas-distribuidos/`. Los hashes, resolución, duración y escenario están en [vigia-captures.provenance.json](./vigia-captures.provenance.json).

## Banner

El propietario aporta el símbolo de cinco nodos y la palabra Vigía. Se añade un fondo gris claro a través de la herramienta integrada `image_gen.imagegen`, sin CLI. Se guarda como `cover.png`, **1586 × 992 px**. No representa una captura de la aplicación. El prompt y la procedencia están en [vigia-cover.provenance.json](./vigia-cover.provenance.json).

La misma imagen aparece en listado y ficha y conserva la transición existente. `.cover-monitor` usa `contain` para mostrar el logo completo; `--monitor-field` proporciona el fondo gris claro. En el tramo de 821 a 1200 px, la cabecera usa tinta oscura sobre este banner para conservar el contraste, en ambos temas.

## Repetir la captura

Compilar el repositorio de Vigía y servir `frontend/starter/dist/fuse` en `http://127.0.0.1:24512` con redirección de rutas a index.html. La captura usa fixtures del navegador, por lo que no necesita API ni base de datos. Crear antes `.local/vigia-media/`.

```powershell
playwright-cli -s=vigia-captures open about:blank --browser=msedge
playwright-cli -s=vigia-captures run-code --filename=scripts/media/capture-vigia.js
playwright-cli -s=vigia-captures run-code --filename=scripts/media/record-vigia.js
playwright-cli -s=vigia-captures close
```

Revisar los cuatro PNG y la grabación generados en `.local/vigia-media/` antes de copiar a public. Las posiciones de demostración se definen en capture-vigia.js. El mapa necesita acceso a las teselas de OpenStreetMap.

## Verificación

Pasan 28 comprobaciones de navegador del portfolio: nombre, cuatro capturas, galería ampliable, reproducción de vídeo, banner completo y sin desbordamiento en 1440, 1024, 820 y 390 px en ambos temas, contraste de cabecera, enlace desde Sobre mí y transición de listado a ficha. No hay errores JavaScript ni recursos fallidos en ese recorrido. Capturas y copias previas en `.local/vigia-media/` y `.local/vigia-media-before/`. Sin commit ni push.
