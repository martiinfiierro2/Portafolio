// Datos, textos y medios de los proyectos: los usan el listado y las fichas. Campos explicados en docs/PROJECTS.md.
// Cada texto visible lleva sus dos idiomas juntos: { es, en }. Lo que es igual en ambos (nombres, enlaces, tecnologías) va sin duplicar.
// views[].label no se ve en la web: es la clave que enlaza con surfaces[].viewLabels, y por eso va solo en español.
import { localize } from "../lib/language.js";

export const projects = localize([
  {
    "slug": "monitorizacion-sistemas-distribuidos",
    "title": "Vigía",
    "coverAlt": {
      "es": "Vigía: monitorización de sistemas distribuidos",
      "en": "Vigía: distributed systems monitoring"
    },
    "category": {
      "es": "Visualización de datos",
      "en": "Data visualisation"
    },
    "year": 2025,
    "type": {
      "es": "Trabajo de Fin de Grado",
      "en": "Bachelor's thesis project"
    },
    "lead": {
      "es": "Una interfaz para conocer el estado de los procesos y ver cómo se relacionan en un sistema distribuido.",
      "en": "An interface to check the status of processes and see how they relate to each other in a distributed system."
    },
    "role": {
      "es": "Desarrollo de la interfaz de monitorización e integración con los servicios y el catálogo de nodos.",
      "en": "Development of the monitoring interface and its integration with the services and the node catalogue."
    },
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
            "alt": {
              "es": "Vigía: grafo de coordinadores, balanceadores y procesadores con sus relaciones de asignación y supervisión",
              "en": "Vigía: graph of coordinators, balancers and processors with their assignment and supervision relationships"
            },
            "caption": {
              "es": "Topología y disponibilidad · Datos de demostración",
              "en": "Topology and availability · Demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Grafo",
              "en": "Graph"
            },
            "explanation": {
              "es": "El grafo muestra los procesos del sistema y sus relaciones de supervisión y asignación. Desde un nodo se puede consultar el estado que devuelve su servicio.",
              "en": "The graph shows the system's processes and their supervision and assignment relationships. From any node you can check the status returned by its service."
            }
          }
        ]
      },
      {
        "label": "Mapa",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/mapa.png",
            "alt": {
              "es": "Vigía: mapa mundial con marcadores de coordinadores, balanceadores y procesadores",
              "en": "Vigía: world map with markers for coordinators, balancers and processors"
            },
            "caption": {
              "es": "Vista geográfica con datos de demostración",
              "en": "Geographic view with demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Mapa",
              "en": "Map"
            },
            "explanation": {
              "es": "El mapa sitúa geográficamente los mismos nodos. Permite entender su distribución y acceder a su información sin perder la relación con el resto del sistema.",
              "en": "The map places the same nodes geographically. It helps with the understanding of how they are distributed and open their information without losing sight of the rest of the system."
            }
          }
        ]
      },
      {
        "label": "Catálogo",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/catalogo.png",
            "alt": {
              "es": "Vigía: catálogo de nodos con búsqueda, direcciones, puertos, coordenadas y acciones sobre las fichas",
              "en": "Vigía: node catalogue with search, addresses, ports, coordinates and actions on each entry"
            },
            "caption": {
              "es": "Catálogo de nodos · Datos de demostración",
              "en": "Node catalogue · Demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Catálogo",
              "en": "Catalogue"
            },
            "explanation": {
              "es": "El catálogo reúne las fichas de conexión: direcciones, puertos y coordenadas. Estos datos identifican los nodos que aparecen en las representaciones del sistema.",
              "en": "The catalogue gathers the connection details: addresses, ports and coordinates. This data identifies the nodes that appear in the system's views."
            }
          }
        ]
      },
      {
        "label": "Detalle",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/detalle.png",
            "alt": {
              "es": "Vigía: panel de detalle con información devuelta por un proceso monitorizado",
              "en": "Vigía: detail panel with information returned by a monitored process"
            },
            "caption": {
              "es": "Detalle de nodo · Datos de demostración",
              "en": "Node detail · Demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Detalle",
              "en": "Detail"
            },
            "explanation": {
              "es": "La consulta de un nodo reúne su estado, configuración y relaciones. Esta pantalla permite inspeccionar la respuesta del proceso seleccionado.",
              "en": "Querying a node brings together its status, configuration and relationships. This screen enables you inspect the response of the selected process."
            }
          }
        ]
      }
    ],
    "video": {
      "src": "/projects/monitorizacion-sistemas-distribuidos/demo.webm",
      "poster": "/projects/monitorizacion-sistemas-distribuidos/grafo.png",
      "caption": {
        "es": "Recorrido de Vigía · Datos de demostración",
        "en": "Vigía walkthrough · Demo data"
      }
    },
    "learnings": [
      [
        {
          "es": "Diseñar a partir de los fallos",
          "en": "Designing around failures"
        },
        {
          "es": "Aprendí a anticipar errores, tiempos de espera y respuestas tardías antes de decidir cómo actualizar la interfaz.",
          "en": "I learned to anticipate errors, timeouts and late responses before deciding how to update the interface."
        }
      ],
      [
        {
          "es": "Coherencia del estado visible",
          "en": "Consistency of the visible state"
        },
        {
          "es": "Entendí cómo una consulta mal coordinada puede mezclar estados y por qué conviene conservar información útil durante una actualización.",
          "en": "I understood how a poorly coordinated query can mix states, and why it is worth keeping useful information on screen during an update."
        }
      ]
    ],
    "caseStudy": {
      "context": {
        "es": "Trabajo de Fin de Grado. Entorno local con datos de demostración.",
        "en": "Bachelor's thesis project. Local environment with demo data."
      },
      "system": {
        "layers": [
          {
            "label": {
              "es": "Navegador",
              "en": "Browser"
            },
            "nodes": [
              {
                "icon": "browser",
                "name": {
                  "es": "Interfaz Angular",
                  "en": "Angular interface"
                },
                "detail": {
                  "es": "Grafo ECharts · mapa Leaflet",
                  "en": "ECharts graph · Leaflet map"
                }
              }
            ]
          },
          {
            "label": {
              "es": "Servidor",
              "en": "Server"
            },
            "nodes": [
              {
                "icon": "server",
                "name": {
                  "es": "Servicio de catálogo y consultas",
                  "en": "Catalogue and query service"
                },
                "detail": {
                  "es": "Node.js · API y proxy DEBUG",
                  "en": "Node.js · API and DEBUG proxy"
                }
              }
            ]
          },
          {
            "label": {
              "es": "Datos y procesos",
              "en": "Data and processes"
            },
            "nodes": [
              {
                "icon": "database",
                "name": {
                  "es": "Catálogo",
                  "en": "Catalogue"
                },
                "detail": {
                  "es": "MySQL · direcciones y coordenadas",
                  "en": "MySQL · addresses and coordinates"
                }
              },
              {
                "icon": "network",
                "name": {
                  "es": "Procesos distribuidos",
                  "en": "Distributed processes"
                },
                "detail": {
                  "es": "Estado y relaciones · HTTP/JSON",
                  "en": "Status and relationships · HTTP/JSON"
                }
              }
            ]
          }
        ],
        "links": [
          "HTTP · JSON",
          "SQL · HTTP"
        ],
        "caption": {
          "es": "El navegador consulta la API. El servidor accede al catálogo y a los procesos; la interfaz representa las respuestas.",
          "en": "The browser queries the API. The server accesses the catalogue and the processes; the interface displays the responses."
        }
      },
      "technologyGroups": [
        {
          "label": {
            "es": "Interfaz",
            "en": "Interface"
          },
          "items": [
            "Angular",
            "TypeScript",
            "RxJS"
          ]
        },
        {
          "label": {
            "es": "Representación",
            "en": "Visualisation"
          },
          "items": [
            "ECharts",
            "Leaflet"
          ]
        },
        {
          "label": {
            "es": "Catálogo y datos",
            "en": "Catalogue and data"
          },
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
    "coverAlt": {
      "es": "m4rket: supermercado 3D, aplicación y administración",
      "en": "m4rket: 3D supermarket, application and administration"
    },
    "category": {
      "es": "Desarrollo full-stack · 3D",
      "en": "Full-stack development · 3D"
    },
    "year": 2024,
    "type": {
      "es": "Proyecto académico en equipo · 4AM",
      "en": "Academic team project · 4AM"
    },
    "lead": {
      "es": "Una app para localizar productos en un supermercado 3D y preparar la compra, conectada a un panel de empresa.",
      "en": "An app to locate products in a 3D supermarket and plan your shopping, connected to a business dashboard."
    },
    "role": {
      "es": "Desarrollo full-stack en equipo: app, panel web, API, datos y motor gráfico. Después, recuperación y publicación del proyecto: migración a PostgreSQL en Neon, despliegue en Vercel con una cuenta demo por visita, revisión de seguridad e iconos nuevos para el catálogo.",
      "en": "Full-stack development as part of a team: app, web dashboard, API, data and graphics engine. Later, recovery and release of the project: migration to PostgreSQL on Neon, deployment on Vercel with one demo account per visit, a security review and new icons for the catalogue."
    },
    "cardStack": [
      "Angular",
      "Node.js",
      "SQL"
    ],
    "sourceHref": "https://github.com/martiinfiierro2/m4rket",
    "liveHref": "https://m4rket.vercel.app/demo",
    "video": {
      "title": {
        "es": "Panel de empresa",
        "en": "Business dashboard"
      },
      "intro": {
        "es": "El panel donde la empresa gestiona el catálogo, las promociones y las ubicaciones, y consulta la actividad de la app.",
        "en": "The dashboard where the business manages the catalogue, promotions and locations, and checks the app's activity."
      },
      "src": "/projects/m4rket/panel.webm",
      "poster": "/projects/m4rket/panel-portada.png",
      "caption": {
        "es": "Panel en local con la actividad de una visita demo · 38 segundos · Datos de demostración",
        "en": "Dashboard running locally with the activity of one demo visit · 38 seconds · Demo data"
      },
      "note": {
        "es": "El panel no está publicado porque da acceso al catálogo y a la actividad de los usuarios, así que aquí se enseña en vídeo. La app sí lo está y se puede probar sin registrarse:",
        "en": "The dashboard is not public because it gives access to the catalogue and to user activity, so it is shown here on video. The app is public, and you can try it without signing up:"
      },
      "liveLink": true
    },
    "views": [
      {
        "label": "Acceso",
        "images": [
          {
            "src": "/projects/m4rket/app-acceso.png",
            "alt": {
              "es": "Pantalla de inicio de sesión de m4rket con los botones Entrar y Probar sin registrarse",
              "en": "m4rket login screen with the buttons “Entrar” (log in) and “Probar sin registrarse” (try without signing up)"
            },
            "caption": {
              "es": "Entrada a la demo · Cuenta demo",
              "en": "Demo entry point · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Acceso",
              "en": "Login"
            },
            "explanation": {
              "es": "La demo publicada empieza aquí: «Probar sin registrarse» crea una cuenta temporal para esa visita, con una lista de compra ya preparada. La cuenta caduca a las 24 horas.",
              "en": "The public demo starts here: “Probar sin registrarse” (try without signing up) creates a temporary account for that visit, with a shopping list already prepared. The account expires after 24 hours."
            }
          }
        ]
      },
      {
        "label": "Mapa 3D",
        "images": [
          {
            "src": "/projects/m4rket/app-mapa.png",
            "alt": {
              "es": "Supermercado 3D con las fotos de la lista sobre sus huecos, dos productos comprados en verde y el contador 2 de 13",
              "en": "3D supermarket with the photos of the listed products over their shelf slots, two purchased products in green and the counter at 2 of 13"
            },
            "caption": {
              "es": "Lista localizada en el mapa · Cuenta demo",
              "en": "List located on the map · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Mapa 3D",
              "en": "3D map"
            },
            "explanation": {
              "es": "Al entrar, cada producto de la lista aparece sobre su lugar del supermercado. El contador indica cuántos productos están comprados y los comprados se marcan en verde.",
              "en": "When you log in, each product on the list appears over its slot in the supermarket. The counter shows how many products have been purchased, and those are marked in green."
            }
          },
          {
            "src": "/projects/m4rket/app-pila.png",
            "alt": {
              "es": "Pila desplegada con la manzana y el plátano, que comparten ubicación, y un botón para cerrarla",
              "en": "Expanded stack with the apple and the banana, which share a location, and a button to close it"
            },
            "caption": {
              "es": "Varios productos en el mismo hueco · Cuenta demo",
              "en": "Several products in the same slot · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Ubicación compartida",
              "en": "Shared location"
            },
            "explanation": {
              "es": "Varios productos pueden compartir hueco. Al tocar la pila se despliegan para elegir uno; mientras está abierta, el mapa permanece quieto.",
              "en": "Several products can share a slot. Tapping the stack spreads them out so you can pick one; while it is open, the map stays still."
            }
          },
          {
            "src": "/projects/m4rket/app-comprados.png",
            "alt": {
              "es": "Mapa con la manzana, el plátano y el pan marcados en verde y el contador 5 de 14",
              "en": "Map with the apple, the banana and the bread marked in green and the counter at 5 out of 14"
            },
            "caption": {
              "es": "Productos comprados en el mapa · Cuenta demo",
              "en": "Purchased products on the map · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Comprado",
              "en": "Purchased"
            },
            "explanation": {
              "es": "Tras marcar manzana, plátano y pan, el contador pasa a 5 de 14 y sus fotos se vuelven verdes en el mapa, también dentro de la pila.",
              "en": "After marking the apple, banana and bread, the counter changes to 5 out of 14 and their photos turn green on the map, including inside the stack."
            }
          }
        ]
      },
      {
        "label": "Lista",
        "images": [
          {
            "src": "/projects/m4rket/app-lista.png",
            "alt": {
              "es": "Lista de la compra desplegada con productos pendientes, cantidades y botones para quitar",
              "en": "Expanded shopping list with pending products, quantities and remove buttons"
            },
            "caption": {
              "es": "Lista y cantidades · Cuenta demo",
              "en": "List and quantities · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Lista de compra",
              "en": "Shopping list"
            },
            "explanation": {
              "es": "El panel inferior reúne los artículos, sus cantidades y su estado de compra. Se arrastra hacia arriba para ocupar la pantalla.",
              "en": "The bottom panel gathers the items, their quantities and whether they have been purchased. Drag it up to fill the screen."
            }
          }
        ]
      },
      {
        "label": "Búsqueda y ficha",
        "images": [
          {
            "src": "/projects/m4rket/app-busqueda.png",
            "alt": {
              "es": "Resultados de buscar leche: cinco productos, uno ya en la lista con cantidad 6 y el resto con botón Añadir",
              "en": "Search results for milk: five products, one already on the list with quantity 6 and the rest with an “Añadir” (add) button"
            },
            "caption": {
              "es": "Búsqueda persistente · Cuenta demo",
              "en": "Persistent search · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Búsqueda",
              "en": "Search"
            },
            "explanation": {
              "es": "Los resultados se añaden a la lista sin repetir la consulta; los que ya están en ella muestran su cantidad. La X cierra el buscador.",
              "en": "Results can be added to the list without repeating the search; those already on it show their quantity. The X closes the search."
            }
          },
          {
            "src": "/projects/m4rket/app-producto.png",
            "alt": {
              "es": "Ficha de leche entera con precio rebajado a 1,24 euros, precio original tachado e ingredientes",
              "en": "Whole milk product page with the price reduced to €1.24, the original price crossed out and the ingredients"
            },
            "caption": {
              "es": "Ficha con promoción · Cuenta demo",
              "en": "Product page with a promotion · Demo account"
            },
            "width": 390,
            "height": 844,
            "label": {
              "es": "Ficha de producto",
              "en": "Product page"
            },
            "explanation": {
              "es": "La ficha reúne precio, disponibilidad, ingredientes e información nutricional. Si el producto tiene una promoción activa, muestra el precio rebajado junto al original.",
              "en": "The product page gathers price, availability, ingredients and nutritional information. If the product has an active promotion, it shows the reduced price next to the original one."
            }
          }
        ]
      },
      {
        "label": "Estadísticas",
        "images": [
          {
            "src": "/projects/m4rket/admin-estadisticas.png",
            "alt": {
              "es": "Panel de estadísticas con la actividad de una visita: consultas, añadidos, marcas de compra y un usuario activo",
              "en": "Statistics dashboard with the activity of one visit: product views, additions, purchase marks and one active user"
            },
            "caption": {
              "es": "Estadísticas · Panel local con la actividad de una visita demo",
              "en": "Statistics · Local dashboard with the activity of one demo visit"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Estadísticas",
              "en": "Statistics"
            },
            "explanation": {
              "es": "La empresa ve aquí la actividad que registra la app. Esta captura recoge una sola visita con la cuenta demo: sus consultas, añadidos y marcas de compra. Son eventos de uso, no ventas.",
              "en": "This is where the business sees the activity recorded by the app. This screenshot covers a single visit with the demo account: its product views, additions and purchase marks. These are usage events, not sales."
            }
          }
        ]
      },
      {
        "label": "Catálogo",
        "images": [
          {
            "src": "/projects/m4rket/admin-productos.png",
            "alt": {
              "es": "Catálogo del panel con 164 productos, su stock, precio, ubicación y promoción",
              "en": "Dashboard catalogue with 164 products and their stock, price, location and promotion"
            },
            "caption": {
              "es": "Catálogo · Panel local con datos de demostración",
              "en": "Catalogue · Local dashboard with demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Catálogo",
              "en": "Catalogue"
            },
            "explanation": {
              "es": "Los productos que consulta la app se mantienen aquí: búsqueda, stock, precio, ubicación y promoción de cada artículo.",
              "en": "The products shown in the app are maintained here: search, stock, price, location and promotion of each item."
            }
          }
        ]
      },
      {
        "label": "Promociones",
        "images": [
          {
            "src": "/projects/m4rket/admin-promociones.png",
            "alt": {
              "es": "Lista de promociones con su tipo y fechas de inicio y fin",
              "en": "List of promotions with their type and start and end dates"
            },
            "caption": {
              "es": "Promociones · Panel local con datos de demostración",
              "en": "Promotions · Local dashboard with demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Promociones",
              "en": "Promotions"
            },
            "explanation": {
              "es": "Cada promoción tiene un tipo y un periodo de validez y se asigna a productos del catálogo. La rebaja de la leche entera que aparece en la app procede de aquí.",
              "en": "Each promotion has a type and a validity period, and is assigned to products in the catalogue. The whole milk discount shown in the app comes from here."
            }
          }
        ]
      },
      {
        "label": "Ubicaciones",
        "images": [
          {
            "src": "/projects/m4rket/admin-ubicaciones.png",
            "alt": {
              "es": "Lista de ubicaciones con su referencia, posición y número de productos asignados",
              "en": "List of locations with their reference, position and number of assigned products"
            },
            "caption": {
              "es": "Ubicaciones · Panel local con datos de demostración",
              "en": "Locations · Local dashboard with demo data"
            },
            "width": 1440,
            "height": 900,
            "label": {
              "es": "Ubicaciones",
              "en": "Locations"
            },
            "explanation": {
              "es": "Las ubicaciones identifican los huecos de la maqueta. Cada producto tiene como máximo una y varios pueden compartirla, como la manzana y el plátano.",
              "en": "Locations identify the slots in the 3D model. Each product has at most one, and several can share it, like the apple and the banana."
            }
          }
        ]
      }
    ],
    "surfaces": [
      {
        "id": "app",
        "label": {
          "es": "Aplicación",
          "en": "Application"
        },
        "viewLabels": [
          "Acceso",
          "Mapa 3D",
          "Lista",
          "Búsqueda y ficha"
        ]
      },
      {
        "id": "admin",
        "label": {
          "es": "Administración",
          "en": "Administration"
        },
        "viewLabels": [
          "Estadísticas",
          "Catálogo",
          "Promociones",
          "Ubicaciones"
        ]
      }
    ],
    "learnings": [
      [
        {
          "es": "Trabajo en equipo",
          "en": "Teamwork"
        },
        {
          "es": "Aprendí a repartir tareas, comunicar cambios y coordinar un desarrollo en el que participábamos conjuntamente en todas las áreas.",
          "en": "I learned to share out tasks, communicate changes and coordinate a project in which we all worked together across every area."
        }
      ],
      [
        {
          "es": "Coste de actualizar una escena",
          "en": "The cost of updating a scene"
        },
        {
          "es": "Aprendí a vigilar el trabajo de carga y renderizado, y a separar las actualizaciones de interfaz del dibujo continuo del motor.",
          "en": "I learned to keep an eye on loading and rendering work, and to separate interface updates from the engine's continuous drawing."
        }
      ]
    ],
    "caseStudy": {
      "context": {
        "es": "Proyecto académico del equipo 4AM (ABP 2023/24). Maqueta de supermercado y catálogo de demostración, sin marcas comerciales.",
        "en": "Academic project by team 4AM (project-based learning, 2023/24). Supermarket model and demo catalogue, with no commercial brands."
      },
      "system": {
        "layers": [
          {
            "label": {
              "es": "Clientes",
              "en": "Clients"
            },
            "nodes": [
              {
                "icon": "app",
                "name": {
                  "es": "App de compra",
                  "en": "Shopping app"
                },
                "detail": {
                  "es": "Ionic · Angular · motor WebGL2",
                  "en": "Ionic · Angular · WebGL2 engine"
                },
                "tag": {
                  "es": "Publicada en Vercel",
                  "en": "Live on Vercel"
                }
              },
              {
                "icon": "dashboard",
                "name": {
                  "es": "Panel de empresa",
                  "en": "Business dashboard"
                },
                "detail": "Angular · ECharts",
                "tag": {
                  "es": "Solo en local",
                  "en": "Local only"
                }
              }
            ]
          },
          {
            "label": {
              "es": "Servidor",
              "en": "Server"
            },
            "nodes": [
              {
                "icon": "server",
                "name": {
                  "es": "API REST",
                  "en": "REST API"
                },
                "detail": "Node.js · Express · Sequelize",
                "tag": {
                  "es": "Sesiones JWT y límites de uso",
                  "en": "JWT sessions and rate limits"
                }
              }
            ]
          },
          {
            "label": {
              "es": "Datos",
              "en": "Data"
            },
            "nodes": [
              {
                "icon": "database",
                "name": "PostgreSQL",
                "detail": {
                  "es": "Catálogo, ubicaciones, listas y eventos",
                  "en": "Catalogue, locations, lists and events"
                },
                "tag": "Neon"
              }
            ]
          }
        ],
        "links": [
          "HTTP · JSON",
          "SQL"
        ],
        "caption": {
          "es": "Los dos clientes comparten la misma API y el mismo catálogo. La versión publicada solo expone la parte de la app y se conecta con un rol de base de datos limitado; el panel se ejecuta en local. La ubicación de cada producto se convierte en una posición de la escena 3D y sus fotos se usan como texturas.",
          "en": "Both clients share the same API and the same catalogue. The public version only exposes the app's part and connects with a restricted database role; the dashboard runs locally. Each product's location becomes a position in the 3D scene, and its photos are used as textures."
        }
      },
      "technologyGroups": [
        {
          "label": {
            "es": "Interfaz",
            "en": "Interface"
          },
          "items": [
            "Angular",
            "Ionic",
            "TypeScript",
            "RxJS"
          ]
        },
        {
          "label": {
            "es": "Motor gráfico",
            "en": "Graphics engine"
          },
          "items": [
            "WebGL2",
            "GLSL"
          ]
        },
        {
          "label": {
            "es": "API y modelos",
            "en": "API and models"
          },
          "items": [
            "Node.js",
            "Express",
            "Sequelize"
          ]
        },
        {
          "label": {
            "es": "Persistencia",
            "en": "Persistence"
          },
          "items": [
            "PostgreSQL",
            "Neon"
          ]
        },
        {
          "label": {
            "es": "Visualización",
            "en": "Visualisation"
          },
          "items": [
            "ECharts"
          ]
        }
      ]
    }
  }
], "projects");
