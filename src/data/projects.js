// Project facts and media used by the index and case studies.
export const projects = [
  {
    "slug": "monitorizacion-sistemas-distribuidos",
    "title": "Vigía",
    "category": "Visualización de datos",
    "year": null,
    "type": "Trabajo de Fin de Grado",
    "lead": "Una interfaz para conocer el estado de los procesos y ver cómo se relacionan en un sistema distribuido.",
    "role": "Desarrollo de la interfaz de monitorización e integración con los servicios y el catálogo de nodos",
    "cardStack": [
      "Angular",
      "Node.js",
      "MySQL"
    ],
    "sourceHref": "https://github.com/martiinfiierro2/Monitorizacion-Sistemas-Distribuidos",
    "views": [
      {
        "label": "Grafo",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/grafo.png",
            "alt": "Vigía: grafo de coordinadores, balanceadores y procesadores con sus relaciones de asignación y supervisión",
            "caption": "Topología y disponibilidad · Datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Grafo",
            "explanation": "El grafo muestra los procesos del sistema y sus relaciones de supervisión y asignación. Desde un nodo se puede consultar el estado que devuelve su servicio."
          }
        ]
      },
      {
        "label": "Mapa",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/mapa.png",
            "alt": "Vigía: mapa mundial con marcadores de coordinadores, balanceadores y procesadores",
            "caption": "Vista geográfica con datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Mapa",
            "explanation": "El mapa sitúa geográficamente los mismos nodos. Permite entender su distribución y acceder a su información sin perder la relación con el resto del sistema."
          }
        ]
      },
      {
        "label": "Catálogo",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/catalogo.png",
            "alt": "Vigía: catálogo de nodos con búsqueda, direcciones, puertos, coordenadas y acciones sobre las fichas",
            "caption": "Catálogo de nodos · Datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Catálogo",
            "explanation": "El catálogo reúne las fichas de conexión: direcciones, puertos y coordenadas. Estos datos identifican los nodos que aparecen en las representaciones del sistema."
          }
        ]
      },
      {
        "label": "Detalle",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/detalle.png",
            "alt": "Vigía: panel de detalle con información devuelta por un proceso monitorizado",
            "caption": "Detalle de nodo · Datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Detalle",
            "explanation": "La consulta de un nodo reúne su estado, configuración y relaciones. Esta pantalla permite inspeccionar la respuesta del proceso seleccionado."
          }
        ]
      }
    ],
    "video": {
      "src": "/projects/monitorizacion-sistemas-distribuidos/demo.webm",
      "poster": "/projects/monitorizacion-sistemas-distribuidos/grafo.png",
      "caption": "Recorrido de Vigía · Datos de demostración"
    },
    "learnings": [
      [
        "Diseñar a partir de los fallos",
        "Aprendí a anticipar errores, tiempos de espera y respuestas tardías antes de decidir cómo actualizar la interfaz."
      ],
      [
        "Coherencia del estado visible",
        "Entendí cómo una consulta mal coordinada puede mezclar estados y por qué conviene conservar información útil durante una actualización."
      ]
    ],
    "caseStudy": {
      "context": "Trabajo de Fin de Grado. Entorno local con datos de demostración.",
      "system": {
        "sources": [
          {
            "name": "Interfaz Angular",
            "detail": "Grafo ECharts · mapa Leaflet"
          }
        ],
        "core": {
          "name": "Servicio de catálogo y consultas",
          "detail": "Node.js · API y proxy DEBUG"
        },
        "destinations": [
          {
            "name": "Catálogo",
            "detail": "MySQL · direcciones y coordenadas"
          },
          {
            "name": "Procesos distribuidos",
            "detail": "Estado y relaciones · HTTP/JSON"
          }
        ],
        "caption": "El navegador consulta la API. El servidor accede al catálogo y a los procesos; la interfaz representa las respuestas."
      },
      "decisions": [
        {
          "title": "Actualizar con un estado completo",
          "implementation": "Se conserva la última ronda completa mientras termina la siguiente, evitando mezclar datos o borrar información útil."
        },
        {
          "title": "Separar ficha y respuesta",
          "implementation": "El catálogo mantiene los datos de conexión; el detalle muestra la información devuelta por el servicio."
        },
        {
          "title": "Dos lecturas de los mismos procesos",
          "implementation": "Grafo y mapa utilizan los nodos del sistema y permiten acceder a su detalle."
        }
      ],
      "technologyGroups": [
        {
          "label": "Interfaz",
          "items": [
            "Angular",
            "TypeScript",
            "RxJS"
          ]
        },
        {
          "label": "Representación",
          "items": [
            "ECharts",
            "Leaflet"
          ]
        },
        {
          "label": "Catálogo y datos",
          "items": [
            "Node.js",
            "MySQL"
          ]
        }
      ]
    }
  },
  {
    "slug": "m4rket",
    "title": "m4rket",
    "category": "Desarrollo full-stack · 3D",
    "year": null,
    "type": "Proyecto académico en equipo · 4AM",
    "lead": "Una app para localizar productos en un supermercado 3D y preparar la compra, conectada a un panel de empresa.",
    "role": "Desarrollo full-stack en equipo: app, panel web, API, datos y motor gráfico. Recuperación posterior del entorno local y revisión de la interfaz, el renderizado y los flujos existentes.",
    "cardStack": [
      "Angular",
      "Node.js",
      "SQL"
    ],
    "sourceHref": "https://github.com/martiinfiierro2/m4rket/tree/local",
    "views": [
      {
        "label": "Mapa 3D",
        "images": [
          {
            "src": "/projects/m4rket/app-mapa.png",
            "alt": "Supermercado 3D con fotografías de productos, contador de compra y una tarjeta verde de producto comprado",
            "caption": "Localización visual · App real con datos de demostración",
            "width": 390,
            "height": 844,
            "label": "Mapa 3D",
            "explanation": "La lista se sitúa sobre el supermercado: cada foto señala dónde encontrar un artículo. Los productos que comparten ubicación aparecen agrupados y los comprados se distinguen en verde."
          },
          {
            "src": "/projects/m4rket/app-pila.png",
            "alt": "Pila desplegada con las fotografías de tres tipos de leche que comparten ubicación",
            "caption": "Varios productos en el mismo hueco · Datos de demostración",
            "width": 390,
            "height": 844,
            "label": "Ubicación compartida",
            "explanation": "Una ubicación puede contener varios productos. Esta vista muestra la pila abierta para elegir uno de ellos; mientras está desplegada, el mapa permanece quieto para facilitar la selección."
          }
        ]
      },
      {
        "label": "Lista",
        "images": [
          {
            "src": "/projects/m4rket/app-lista.png",
            "alt": "Lista de la compra con controles de cantidad y un producto marcado como comprado al final",
            "caption": "Lista y comprado · Datos de demostración",
            "width": 390,
            "height": 844,
            "label": "Lista de compra",
            "explanation": "El panel inferior reúne los artículos elegidos, sus cantidades y el estado de compra. Los productos pendientes aparecen primero y los comprados pasan al final."
          }
        ]
      },
      {
        "label": "Búsqueda y ficha",
        "images": [
          {
            "src": "/projects/m4rket/app-busqueda.png",
            "alt": "Resultados de buscar leche con varios productos añadidos y una X para cerrar el buscador",
            "caption": "Búsqueda persistente · Datos de demostración",
            "width": 390,
            "height": 844,
            "label": "Búsqueda",
            "explanation": "Una búsqueda permite localizar y añadir varios artículos sin repetir la consulta. Desde un resultado también se puede abrir su ficha; la X permite volver a la lista."
          },
          {
            "src": "/projects/m4rket/app-producto.png",
            "alt": "Ficha de leche entera con precio, disponibilidad, ingredientes e información nutricional",
            "caption": "Ficha de producto · Datos de demostración",
            "width": 390,
            "height": 844,
            "label": "Ficha de producto",
            "explanation": "La ficha reúne la fotografía, el precio, la disponibilidad y la información del producto. Se puede consultar desde la búsqueda o desde su posición en el supermercado."
          }
        ]
      },
      {
        "label": "Catálogo",
        "images": [
          {
            "src": "/projects/m4rket/admin-productos.png",
            "alt": "Panel web de m4rket con búsqueda, productos del catálogo y acciones de administración",
            "caption": "Administración del catálogo · Captura real del panel local",
            "width": 1440,
            "height": 900,
            "label": "Catálogo",
            "explanation": "La empresa mantiene aquí los productos que consulta la aplicación: busca en el catálogo, edita sus datos y gestiona la ubicación y las promociones de cada artículo."
          }
        ]
      },
      {
        "label": "Ubicaciones",
        "images": [
          {
            "src": "/projects/m4rket/admin-ubicaciones.png",
            "alt": "Panel de ubicaciones con referencias y posiciones de los huecos del supermercado",
            "caption": "Catálogo de ubicaciones · Datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Ubicaciones",
            "explanation": "Las ubicaciones identifican los huecos de la maqueta. Cada producto tiene una ubicación como máximo, mientras que varios productos pueden compartir el mismo hueco."
          }
        ]
      },
      {
        "label": "Estadísticas",
        "images": [
          {
            "src": "/projects/m4rket/admin-estadisticas.png",
            "alt": "Panel estadístico con filtros por fecha, indicadores de actividad y gráfico diario",
            "caption": "Analítica de interacciones · Datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Estadísticas",
            "explanation": "El panel permite consultar la actividad por fechas y comparar series y productos. Las cifras proceden de eventos de la aplicación, como consultas y marcas de compra; no representan ventas reales."
          }
        ]
      }
    ],
    "video": {
      "src": "/projects/m4rket/recorrido.webm",
      "poster": "/projects/m4rket/recorrido-portada.png",
      "caption": "Aplicación y administración · 22 segundos · Datos de demostración"
    },
    "surfaces": [
      {
        "id": "app",
        "label": "Aplicación",
        "viewLabels": [
          "Mapa 3D",
          "Lista",
          "Búsqueda y ficha"
        ],
        "stack": [
          "Angular",
          "Ionic",
          "TypeScript",
          "RxJS",
          "WebGL2",
          "GLSL",
          "Node.js",
          "Express",
          "Sequelize",
          "MariaDB"
        ]
      },
      {
        "id": "admin",
        "label": "Administración",
        "viewLabels": [
          "Catálogo",
          "Ubicaciones",
          "Estadísticas"
        ],
        "stack": [
          "Angular",
          "TypeScript",
          "RxJS",
          "ECharts",
          "Node.js",
          "Express",
          "Sequelize",
          "MariaDB"
        ]
      }
    ],
    "learnings": [
      [
        "Trabajo en equipo",
        "Aprendí a repartir tareas, comunicar cambios y coordinar un desarrollo en el que participábamos conjuntamente en todas las áreas."
      ],
      [
        "Coste de actualizar una escena",
        "Aprendí a vigilar el trabajo de carga y renderizado, y a separar las actualizaciones de interfaz del dibujo continuo del motor."
      ]
    ],
    "caseStudy": {
      "context": "Trabajo académico en equipo, recuperado para ejecución local. Maqueta y datos de demostración.",
      "system": {
        "sources": [
          {
            "name": "Aplicación de compra",
            "detail": "Angular · Ionic · WebGL2"
          },
          {
            "name": "Administración",
            "detail": "Angular · ECharts"
          }
        ],
        "core": {
          "name": "API compartida",
          "detail": "Node.js · Express · Sequelize"
        },
        "destinations": [
          {
            "name": "MariaDB",
            "detail": "Catálogo, ubicaciones, listas y eventos"
          }
        ],
        "caption": "Clientes y API intercambian JSON por HTTP. La ubicación del catálogo se convierte en una posición de la escena; las fotos se usan como texturas."
      },
      "decisions": [
        {
          "title": "Un catálogo para los dos clientes",
          "implementation": "Comparten API y modelos. Cada producto tiene una ubicación como máximo; varios productos pueden compartirla."
        },
        {
          "title": "Separar el renderizado de la interfaz",
          "implementation": "Los bucles WebGL se iniciaron fuera de Angular durante la recuperación, separando renderizado y actualización de estado."
        },
        {
          "title": "Agrupar sin perder la ubicación",
          "implementation": "Se representan como una pila anclada al mueble. Al abrirla se bloquea el mapa para facilitar la selección."
        }
      ],
      "technologyGroups": [
        {
          "label": "Interfaz",
          "items": [
            "Angular",
            "Ionic",
            "TypeScript",
            "RxJS"
          ]
        },
        {
          "label": "Motor gráfico",
          "items": [
            "WebGL2",
            "GLSL"
          ]
        },
        {
          "label": "API y modelos",
          "items": [
            "Node.js",
            "Express",
            "Sequelize"
          ]
        },
        {
          "label": "Persistencia",
          "items": [
            "MariaDB"
          ]
        },
        {
          "label": "Visualización de actividad",
          "items": [
            "ECharts"
          ]
        }
      ]
    }
  }
];
