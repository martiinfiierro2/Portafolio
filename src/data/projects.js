// Published projects: content and media have one source of truth.
export const projects = [
  {
    "slug": "calendar",
    "title": "Calendar",
    "layout": "mobile",
    "type": "Proyecto personal",
    "status": "En desarrollo",
    "summary": "Planificar las comidas, saber qué comprar y consultar lo que ya tienes.",
    "lead": "Comidas, compra y nevera, en una sola aplicación.",
    "context": [
      "Calendar conecta la planificación semanal y diaria con la lista de la compra y los ingredientes disponibles. Tres partes de una misma tarea, reunidas en una aplicación."
    ],
    "role": "Desarrollo full-stack",
    "stack": [
      "React",
      "Node.js",
      "PostgreSQL",
      "Express",
      "Sequelize"
    ],
    "cardStack": [
      "React",
      "Node.js",
      "PostgreSQL"
    ],
    "sourceHref": "https://github.com/martiinfiierro2/Calendar",
    "views": [
      {
        "label": "Planificación",
        "caption": "Vista semanal y detalle del día: las comidas organizadas en el calendario. Datos de demostración.",
        "images": [
          {
            "src": "/projects/calendar/semana.png",
            "alt": "Planificación semanal de comidas en Calendar",
            "caption": "Calendario semanal · Datos de demostración"
          },
          {
            "src": "/projects/calendar/dia.png",
            "alt": "Vista diaria con las comidas planificadas",
            "caption": "Vista diaria · Datos de demostración"
          }
        ]
      },
      {
        "label": "Compra",
        "caption": "Una lista para consultar los ingredientes pendientes de comprar. Datos de demostración.",
        "images": [
          {
            "src": "/projects/calendar/compra.png",
            "alt": "Lista de la compra con ingredientes pendientes",
            "caption": "Compra · Datos de demostración"
          }
        ]
      },
      {
        "label": "Nevera",
        "caption": "Los ingredientes disponibles, conectados con la planificación. Datos de demostración.",
        "images": [
          {
            "src": "/projects/calendar/nevera.png",
            "alt": "Ingredientes disponibles en la nevera de Calendar",
            "caption": "Nevera · Datos de demostración"
          }
        ]
      }
    ],
    "notes": [
      [
        "De la semana al día",
        "La vista semanal ayuda a organizar las comidas; la diaria permite consultar el detalle de cada jornada."
      ],
      [
        "Qué falta y qué hay",
        "Compra y nevera reúnen los ingredientes pendientes y los que ya hay disponibles."
      ]
    ]
  },
  {
    "slug": "monitorizacion-sistemas-distribuidos",
    "title": "Monitorización distribuida",
    "layout": "desktop",
    "type": "Trabajo de Fin de Grado",
    "status": "Disponible en local",
    "summary": "Consultar el estado de los procesos y entender cómo se conectan.",
    "lead": "Procesos, estados y conexiones a simple vista.",
    "context": [
      "Una interfaz para consultar si los procesos responden, cómo se relacionan y dónde se encuentran. Grafo, mapa y detalle representan los mismos datos desde perspectivas distintas."
    ],
    "role": "Desarrollo de la interfaz de monitorización e integración con los servicios y el catálogo de nodos",
    "stack": [
      "Angular",
      "TypeScript",
      "Node.js",
      "MySQL",
      "RxJS",
      "ECharts",
      "Leaflet"
    ],
    "cardStack": [
      "Angular",
      "Node.js",
      "MySQL"
    ],
    "sourceHref": "https://github.com/martiinfiierro2/Monitorizacion-Sistemas-Distribuidos",
    "views": [
      {
        "label": "Grafo",
        "caption": "Relaciones de supervisión y asignación entre los nodos del sistema. Datos de demostración.",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/grafo.png",
            "alt": "Grafo de coordinadores, balanceadores y procesadores con sus relaciones de asignación y supervisión",
            "caption": "Topología y disponibilidad · Datos de demostración"
          }
        ]
      },
      {
        "label": "Mapa",
        "caption": "La ubicación de los nodos y el acceso a la información de cada proceso. Datos de demostración.",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/mapa.png",
            "alt": "Mapa mundial con marcadores de coordinadores, balanceadores y procesadores",
            "caption": "Vista geográfica con datos de demostración"
          }
        ]
      },
      {
        "label": "Catálogo",
        "caption": "Las fichas utilizadas por la representación, organizadas en un catálogo. Datos de demostración.",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/catalogo.png",
            "alt": "Catálogo de nodos con búsqueda, direcciones, puertos, coordenadas y acciones sobre las fichas",
            "caption": "Catálogo de nodos · Datos de demostración"
          }
        ]
      },
      {
        "label": "Detalle",
        "caption": "Estado, configuración y relaciones devueltos por el nodo seleccionado. Datos de demostración.",
        "images": [
          {
            "src": "/projects/monitorizacion-sistemas-distribuidos/detalle.png",
            "alt": "Panel de detalle con información devuelta por un proceso monitorizado",
            "caption": "Detalle de nodo · Datos de demostración"
          }
        ]
      }
    ],
    "notes": [
      [
        "Refresco sin saltos",
        "Cada ronda se publica al completarse. Mientras llegan las respuestas, se conserva el último estado completo."
      ],
      [
        "Conexiones con significado",
        "El grafo distingue supervisión y asignación. Sus enlaces muestran relaciones del sistema, no tráfico de red."
      ],
      [
        "Catálogo y ejecución",
        "Cambiar la ficha de un nodo modifica su representación; no arranca, detiene ni reconfigura el ejecutable."
      ]
    ],
    "video": {
      "src": "/projects/monitorizacion-sistemas-distribuidos/demo.webm",
      "poster": "/projects/monitorizacion-sistemas-distribuidos/grafo.png",
      "caption": "Recorrido de la interfaz · 28 segundos · Datos de demostración"
    }
  },
  {
    slug: "m4rket",
    title: "m4rket",
    layout: "mobile",
    type: "Proyecto académico en equipo · 4AM",
    status: "Disponible en local",
    summary: "Encontrar los productos de tu lista dentro de un supermercado 3D.",
    lead: "De la lista de la compra a la ubicación del producto.",
    context: [
      "m4rket permite buscar productos, preparar una lista y ver dónde se encuentran dentro de una maqueta de supermercado. El mapa 3D sitúa las fotografías sobre sus muebles; al elegir una, se abre la ficha del producto.",
      "La empresa dispone de un panel para mantener el catálogo, sus ubicaciones y promociones, y consultar la actividad registrada en la app. Ambos clientes comparten una API y una base de datos.",
      "El proyecto original se desarrolló en equipo, con participación conjunta en todas las áreas. La recuperación posterior reúne de nuevo la app, el panel, la API y MariaDB en un entorno local. Las capturas y el vídeo muestran esa versión con datos de demostración."
    ],
    role: "Desarrollo full-stack en equipo: app, panel web, API, datos y motor gráfico. Recuperación posterior del entorno local y revisión de la interfaz, el renderizado y los flujos existentes.",
    stack: ["Angular", "Ionic", "TypeScript", "RxJS", "WebGL2", "GLSL", "Node.js", "Express", "Sequelize", "MariaDB", "ECharts"],
    cardStack: ["Angular", "Node.js", "SQL"],
    sourceHref: "https://github.com/martiinfiierro2/m4rket/tree/local",
    views: [
      {
        label: "Mapa 3D",
        caption: "Las fotos sitúan los artículos de la lista sobre el supermercado. Una pila reúne los que comparten ubicación. Maqueta y datos de demostración.",
        images: [
          { src: "/projects/m4rket/app-mapa.png", alt: "Supermercado 3D con fotografías de productos, contador de compra y una tarjeta verde de producto comprado", caption: "Localización visual · App real con datos de demostración" },
          { src: "/projects/m4rket/app-pila.png", alt: "Pila desplegada con las fotografías de tres tipos de leche que comparten ubicación", caption: "Varios productos en el mismo hueco · Datos de demostración" }
        ]
      },
      {
        label: "Lista",
        caption: "Cantidades y estado de compra en el panel inferior. Los artículos comprados pasan al final y se distinguen visualmente.",
        images: [
          { src: "/projects/m4rket/app-lista.png", alt: "Lista de la compra con controles de cantidad y un producto marcado como comprado al final", caption: "Lista y comprado · Datos de demostración" }
        ]
      },
      {
        label: "Búsqueda y ficha",
        caption: "Una búsqueda permite añadir varios productos sin repetir la consulta. La ficha reúne precio, disponibilidad y valores nutricionales.",
        images: [
          { src: "/projects/m4rket/app-busqueda.png", alt: "Resultados de buscar leche con varios productos añadidos y una X para cerrar el buscador", caption: "Búsqueda persistente · Datos de demostración" },
          { src: "/projects/m4rket/app-producto.png", alt: "Ficha de una leche seleccionada desde el supermercado con precio, cantidad e información nutricional", caption: "Ficha desde el mapa · Datos de demostración" }
        ]
      },
      {
        label: "Catálogo",
        layout: "desktop",
        caption: "El panel de empresa administra los productos que consulta la app. Catálogo genérico sin marcas comerciales y datos de demostración.",
        images: [
          { src: "/projects/m4rket/admin-productos.png", alt: "Panel web de m4rket con búsqueda, productos del catálogo y acciones de administración", caption: "Administración del catálogo · Captura real del panel local" }
        ]
      },
      {
        label: "Ubicaciones",
        layout: "desktop",
        caption: "Cada producto tiene como máximo una ubicación; varios productos pueden compartirla. La referencia del hueco conecta el catálogo con el mapa.",
        images: [
          { src: "/projects/m4rket/admin-ubicaciones.png", alt: "Panel de ubicaciones con referencias y posiciones de los huecos del supermercado", caption: "Catálogo de ubicaciones · Datos de demostración" }
        ]
      },
      {
        label: "Estadísticas",
        layout: "desktop",
        caption: "El panel agrega eventos guardados en MariaDB: consultas, añadidos, marcas de compra, actividad y uso. Las cifras son de demostración y cuentan acciones de la app.",
        images: [
          { src: "/projects/m4rket/admin-estadisticas.png", alt: "Panel estadístico con filtros por fecha, indicadores de actividad y gráfico diario", caption: "Analítica de interacciones · Datos de demostración" }
        ]
      }
    ],
    architecture: {
      title: "Una API para la app y el panel.",
      intro: "Los dos clientes consultan el mismo catálogo. El motor convierte la ubicación del producto en una posición dentro de la escena.",
      clients: [
        { title: "App de compra", stack: "Angular · Ionic · WebGL2" },
        { title: "Panel de empresa", stack: "Angular · ECharts" }
      ],
      api: { title: "API REST compartida", stack: "Node.js · Express · Sequelize" },
      database: { title: "MariaDB", stack: "Catálogo, ubicaciones, listas y eventos" },
      caption: "HTTP y JSON entre clientes y API. Los OBJ y shaders pertenecen a la app; las fotos del catálogo se sirven desde la API y se usan como texturas.",
      flow: [
        ["Buscar y preparar la lista", "La app consulta el catálogo y guarda los artículos elegidos, sus cantidades y su estado por usuario."],
        ["Resolver la ubicación", "La API devuelve la referencia del hueco. El motor la relaciona con un mueble de la maqueta y coloca allí la foto del producto."],
        ["Elegir y marcar comprado", "La selección abre la ficha existente. Marcar comprado actualiza la lista y la máscara verde de su tarjeta; el mapa mantiene el anclaje al girar."],
        ["Consultar la actividad", "Los eventos se guardan por separado. El panel los agrupa por fechas, productos y ubicaciones para explorar el interés y el uso de la app."]
      ],
      sourceTree: "m4rket/\n├── frontend/\n│   ├── user-view/VersionMovil/  App y motor WebGL2\n│   └── admin-view/frontEnd/    Web y panel de empresa\n├── backend/                   API, modelos y consultas\n├── database/                  Esquema y datos demo\n├── uploads/                   Fotografías del catálogo\n└── docs/                      Arquitectura y verificaciones"
    },
    notes: [
      ["Un hueco, varios productos", "Las tarjetas siguen ancladas al mueble. Cuando hay varios artículos en una ubicación, se apilan con un contador; al abrirlos, el mapa se bloquea para facilitar la selección."],
      ["El mapa acompaña a la lista", "Giro directo, zoom hacia el cursor y fotos orientadas a la cámara. El drawer se superpone al supermercado sin cambiar su escala al subir o bajar."],
      ["Renderizado e interfaz", "El motor usa WebGL2 directamente. Sus bucles de dibujo se inician fuera de Angular para evitar revisar toda la interfaz en cada frame; los eventos siguen actualizando la ficha y la lista."],
      ["Actividad que se puede explicar", "Las estadísticas se calculan a partir de eventos guardados. Las marcas de compra representan acciones del usuario; el interés de una zona se infiere a partir de sus productos."]
    ],
    video: {
      src: "/projects/m4rket/recorrido.webm",
      poster: "/projects/m4rket/app-mapa.png",
      layout: "mobile",
      caption: "Giro, búsqueda, lista y selección de productos · 19 segundos · Datos de demostración"
    }
  }
];
