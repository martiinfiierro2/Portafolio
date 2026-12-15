# Nodograma · Propuesta de identidad

**Nombre recomendado: Nodograma.** Une «nodo» con la idea de una representación gráfica del sistema. El descriptor será **Monitorización distribuida**, para que el nombre no sustituya la explicación del proyecto.

## Fundamento en el repositorio

Se revisaron el README, la ficha del portfolio, los servicios de consultas y topología de Angular y el coordinador SFMP de `../Monitorizacion-Sistemas-Distribuidos`.

El proyecto combina grafo, mapa y catálogo de nodos con procesos de coordinación, balanceo y procesamiento. Hay roles principales y suplentes, comprobaciones AYA de disponibilidad, supervisión y reparto de carga. El logo se centra en relaciones y estado; no representa seguridad informática ni acredita tráfico o garantías de entrega.

## Decisión de diseño

La **N** nace de las rutas que conectan procesos. Las uniones circulares remiten a nodos y el único punto naranja destaca el estado observado. No existe una equivalencia literal entre los cuatro extremos del símbolo y el número o tipo de procesos del sistema.

Se mantiene el gris azulado con un acento naranja del portfolio. Colores objetivo: `#5b6481` y `#f96526`. El isotipo funciona separado del nombre para usos pequeños; la versión horizontal permite presentar el proyecto.

| Recurso | Formato | Tamaño |
| --- | --- | --- |
| [Logo con nombre](./nodograma-logo.png) | PNG transparente | 2172 × 724 px |
| [Símbolo](./nodograma-simbolo.png) | PNG transparente | 1254 × 1254 px |

Son propuestas raster generadas, no archivos SVG ni una tipografía editable. Se revisaron la lectura del nombre y la coherencia de las formas; se verificaron dimensiones, transparencia y hashes. No se afirma una prueba de legibilidad en producción a tamaños pequeños.

## Nombre y alternativas consideradas

- **Nodograma:** recomendado; relaciona directamente los nodos con su representación.
- **Nodovista:** alternativa más descriptiva, centrada en la consulta visual.
- **Tramapulso:** alternativa más expresiva, que combina conexiones y disponibilidad.

Se hizo una búsqueda preliminar de los nombres. Se descartaron Nodara y Nodario por coincidencias con [una plataforma de nodos](https://nodara.cloud/) y [un producto de sincronización de calendarios](https://www.nodario.com/). La revisión no acredita exclusividad de marca ni disponibilidad de dominios.

## Entrega

Se usaron las skills `brandkit` e `imagegen`, con la herramienta integrada `image_gen.imagegen` (sin CLI). La versión horizontal toma el símbolo generado como referencia. Los prompts exactos y los datos de procedencia están en [provenance.json](./provenance.json).

La propuesta está guardada en el repositorio del portfolio. No se han cambiado el título público «Monitorización distribuida», las rutas, el repositorio de origen ni las portadas activas. No se ha hecho commit ni push.

