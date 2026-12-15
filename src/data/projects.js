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
        "layers": [
          {
            "label": "Navegador",
            "nodes": [
              {
                "icon": "browser",
                "name": "Interfaz Angular",
                "detail": "Grafo ECharts · mapa Leaflet"
              }
            ]
          },
          {
            "label": "Servidor",
            "nodes": [
              {
                "icon": "server",
                "name": "Servicio de catálogo y consultas",
                "detail": "Node.js · API y proxy DEBUG"
              }
            ]
          },
          {
            "label": "Datos y procesos",
            "nodes": [
              {
                "icon": "database",
                "name": "Catálogo",
                "detail": "MySQL · direcciones y coordenadas"
              },
              {
                "icon": "network",
                "name": "Procesos distribuidos",
                "detail": "Estado y relaciones · HTTP/JSON"
              }
            ]
          }
        ],
        "links": [
          "HTTP · JSON",
          "SQL · HTTP"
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
    "year": 2024,
    "type": "Proyecto académico en equipo · 4AM",
    "lead": "Una app para localizar productos en un supermercado 3D y preparar la compra, conectada a un panel de empresa.",
    "role": "Desarrollo full-stack en equipo: app, panel web, API, datos y motor gráfico. Recuperación posterior del entorno local y revisión de la interfaz, el renderizado y los flujos existentes.",
    "cardStack": [
      "Angular",
      "Node.js",
      "SQL"
    ],
    "sourceHref": "https://github.com/martiinfiierro2/m4rket",
    "liveHref": "https://m4rket.vercel.app/demo",
    "views": [
      {
        "label": "Acceso",
        "images": [
          {
            "src": "/projects/m4rket/app-acceso.png",
            "alt": "Pantalla de inicio de sesión de m4rket con los botones Entrar y Probar sin registrarse",
            "caption": "Entrada a la demo · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Acceso",
            "explanation": "La demo publicada empieza aquí: «Probar sin registrarse» crea una cuenta temporal para esa visita, con una lista de compra ya preparada. La cuenta caduca a las 24 horas."
          }
        ]
      },
      {
        "label": "Mapa 3D",
        "images": [
          {
            "src": "/projects/m4rket/app-mapa.png",
            "alt": "Supermercado 3D con las fotos de la lista sobre sus huecos, dos productos comprados en verde y el contador 2 de 13",
            "caption": "Lista localizada en el mapa · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Mapa 3D",
            "explanation": "Al entrar, cada producto de la lista aparece sobre su hueco del supermercado. El contador indica cuántos están comprados y los comprados se marcan en verde."
          },
          {
            "src": "/projects/m4rket/app-pila.png",
            "alt": "Pila desplegada con la manzana y el plátano, que comparten ubicación, y un botón para cerrarla",
            "caption": "Varios productos en el mismo hueco · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Ubicación compartida",
            "explanation": "Varios productos pueden compartir hueco. Al tocar la pila se despliegan para elegir uno; mientras está abierta, el mapa permanece quieto."
          },
          {
            "src": "/projects/m4rket/app-comprados.png",
            "alt": "Mapa con la manzana, el plátano y el pan marcados en verde y el contador 5 de 14",
            "caption": "Productos comprados en el mapa · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Comprado",
            "explanation": "Tras marcar manzana, plátano y pan, el contador pasa a 5 de 14 y sus fotos se vuelven verdes en el mapa, también dentro de la pila."
          }
        ]
      },
      {
        "label": "Lista",
        "images": [
          {
            "src": "/projects/m4rket/app-lista.png",
            "alt": "Lista de la compra desplegada con productos pendientes, cantidades y botones para quitar",
            "caption": "Lista y cantidades · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Lista de compra",
            "explanation": "El panel inferior reúne los artículos, sus cantidades y su estado de compra. Se arrastra hacia arriba para ocupar la pantalla."
          }
        ]
      },
      {
        "label": "Búsqueda y ficha",
        "images": [
          {
            "src": "/projects/m4rket/app-busqueda.png",
            "alt": "Resultados de buscar leche: cinco productos, uno ya en la lista con cantidad 6 y el resto con botón Añadir",
            "caption": "Búsqueda persistente · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Búsqueda",
            "explanation": "Los resultados se añaden a la lista sin repetir la consulta; los que ya están en ella muestran su cantidad. La X cierra el buscador."
          },
          {
            "src": "/projects/m4rket/app-producto.png",
            "alt": "Ficha de leche entera con precio rebajado a 1,24 euros, precio original tachado e ingredientes",
            "caption": "Ficha con promoción · Cuenta demo",
            "width": 390,
            "height": 844,
            "label": "Ficha de producto",
            "explanation": "La ficha reúne precio, disponibilidad, ingredientes e información nutricional. Si el producto tiene una promoción activa, muestra el precio rebajado junto al original."
          }
        ]
      },
      {
        "label": "Estadísticas",
        "images": [
          {
            "src": "/projects/m4rket/admin-estadisticas.png",
            "alt": "Panel de estadísticas con la actividad de una visita: consultas, añadidos, marcas de compra y un usuario activo",
            "caption": "Estadísticas · Panel local con la actividad de una visita demo",
            "width": 1440,
            "height": 900,
            "label": "Estadísticas",
            "explanation": "La empresa ve aquí la actividad que registra la app. Esta captura recoge una sola visita con la cuenta demo: sus consultas, añadidos y marcas de compra. Son eventos de uso, no ventas."
          }
        ]
      },
      {
        "label": "Catálogo",
        "images": [
          {
            "src": "/projects/m4rket/admin-productos.png",
            "alt": "Catálogo del panel con 164 productos, su stock, precio, ubicación y promoción",
            "caption": "Catálogo · Panel local con datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Catálogo",
            "explanation": "Los productos que consulta la app se mantienen aquí: búsqueda, stock, precio, ubicación y promoción de cada artículo."
          }
        ]
      },
      {
        "label": "Promociones",
        "images": [
          {
            "src": "/projects/m4rket/admin-promociones.png",
            "alt": "Lista de promociones con su tipo y fechas de inicio y fin",
            "caption": "Promociones · Panel local con datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Promociones",
            "explanation": "Cada promoción tiene un tipo y un periodo de validez y se asigna a productos del catálogo. La rebaja de la leche entera que aparece en la app procede de aquí."
          }
        ]
      },
      {
        "label": "Ubicaciones",
        "images": [
          {
            "src": "/projects/m4rket/admin-ubicaciones.png",
            "alt": "Lista de ubicaciones con su referencia, posición y número de productos asignados",
            "caption": "Ubicaciones · Panel local con datos de demostración",
            "width": 1440,
            "height": 900,
            "label": "Ubicaciones",
            "explanation": "Las ubicaciones identifican los huecos de la maqueta. Cada producto tiene como máximo una y varios pueden compartirla, como la manzana y el plátano."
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
          "Acceso",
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
          "PostgreSQL",
          "Neon"
        ]
      },
      {
        "id": "admin",
        "label": "Administración",
        "viewLabels": [
          "Estadísticas",
          "Catálogo",
          "Promociones",
          "Ubicaciones"
        ],
        "stack": [
          "Angular",
          "TypeScript",
          "RxJS",
          "ECharts",
          "Node.js",
          "Express",
          "Sequelize",
          "PostgreSQL",
          "Neon"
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
      "context": "Trabajo académico en equipo, recuperado y publicado con una cuenta demo por visita. Maqueta y datos de demostración.",
      "system": {
        "layers": [
          {
            "label": "Clientes",
            "nodes": [
              {
                "icon": "app",
                "name": "App de compra",
                "detail": "Ionic · Angular · motor WebGL2",
                "tag": "Publicada en Vercel"
              },
              {
                "icon": "dashboard",
                "name": "Panel de empresa",
                "detail": "Angular · ECharts",
                "tag": "Solo en local"
              }
            ]
          },
          {
            "label": "Servidor",
            "nodes": [
              {
                "icon": "server",
                "name": "API REST",
                "detail": "Node.js · Express · Sequelize",
                "tag": "Sesiones JWT y límites de uso"
              }
            ]
          },
          {
            "label": "Datos",
            "nodes": [
              {
                "icon": "database",
                "name": "PostgreSQL",
                "detail": "Catálogo, ubicaciones, listas y eventos",
                "tag": "Neon"
              }
            ]
          }
        ],
        "links": [
          "HTTP · JSON",
          "SQL"
        ],
        "caption": "Los dos clientes comparten la misma API y el mismo catálogo. La versión publicada solo expone la parte de la app y se conecta con un rol de base de datos limitado; el panel se ejecuta en local. La ubicación de cada producto se convierte en una posición de la escena 3D y sus fotos se usan como texturas."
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
            "PostgreSQL",
            "Neon"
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
