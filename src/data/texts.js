// Textos de la interfaz en español (es) e inglés (en): títulos, botones, menú y etiquetas para lectores de pantalla.
// Los textos de los proyectos están en projects.js; los de Sobre mí, en about.js; los de Contacto, en contact.js.
// Los que son una función reciben un dato (un nombre, un número) y lo colocan dentro de la frase.
import { localize } from "../lib/language.js";

export const texts = localize({
  // Pestaña del navegador y descripción para buscadores.
  site: {
    description: {
      es: "Martín Fierro, ingeniero multimedia orientado al desarrollo full-stack. Proyectos, aplicaciones y currículum.",
      en: "Martín Fierro, multimedia engineer focused on full-stack development. Projects, applications and CV.",
    },
    titles: {
      home: { es: "Martín Fierro — Ingeniero multimedia", en: "Martín Fierro — Multimedia Engineer" },
      projects: { es: "Proyectos — Martín Fierro", en: "Projects — Martín Fierro" },
      about: { es: "Sobre mí — Martín Fierro", en: "About me — Martín Fierro" },
      contact: { es: "Contacto — Martín Fierro", en: "Contact — Martín Fierro" },
      notFound: { es: "Página no encontrada — Martín Fierro", en: "Page not found — Martín Fierro" },
    },
    skip: { es: "Saltar al contenido", en: "Skip to content" },
    newTab: { es: "(nueva pestaña)", en: "(new tab)" },
    newTabNoSignup: { es: "(nueva pestaña, sin registro)", en: "(new tab, no sign-up)" },
  },

  // Cabecera y menú.
  header: {
    wordmark: { es: "Martín Fierro, inicio", en: "Martín Fierro, home" },
    available: { es: "Disponible para trabajar", en: "Available for work" },
    darkMode: { es: "Modo oscuro", en: "Dark mode" },
    // Botón de idioma: lleva al otro idioma, así que cada texto va escrito en el idioma de destino.
    switchCode: { es: "EN", en: "ES" },
    switchLabel: { es: "EN, view in English", en: "ES, ver en español" },
    openMenu: { es: "Abrir menú", en: "Open menu" },
    closeMenu: { es: "Cerrar menú", en: "Close menu" },
    menuTitle: { es: "Menú principal", en: "Main menu" },
    navigation: { es: "Navegación principal", en: "Main navigation" },
    identity: { es: "Martín Fierro / Ingeniero multimedia", en: "Martín Fierro / Multimedia Engineer" },
    home: { es: "Inicio", en: "Home" },
    projects: { es: "Proyectos", en: "Projects" },
    about: { es: "Sobre mí", en: "About me" },
    contact: { es: "Contacto", en: "Contact" },
  },

  // Inicio.
  home: {
    intro: { es: "Montando el escritorio", en: "Setting up the desk" },
    greeting: { es: "Hola, soy", en: "Hi, I'm" },
    role: { es: "Ingeniero multimedia & Desarrollador full-stack", en: "Multimedia Engineer & Full-Stack Developer" },
    projects: { es: "mis proyectos", en: "my projects" },
    projectsLabel: { es: "Ver mis proyectos", en: "View my projects" },
    about: { es: "sobre mí", en: "about me" },
  },

  // Listado de proyectos.
  projects: {
    title: { es: "Proyectos", en: "Projects" },
    view: { es: "Ver proyecto", en: "View project" },
    open: { es: name => `Abrir proyecto: ${name}`, en: name => `Open project: ${name}` },
    openPreview: { es: name => `Abrir vista previa de ${name}`, en: name => `Open preview of ${name}` },
    closePreview: { es: name => `Cerrar vista previa de ${name}`, en: name => `Close preview of ${name}` },
  },

  // Ficha de proyecto.
  project: {
    back: { es: "Proyectos", en: "Projects" },
    category: { es: "Categoría", en: "Category" },
    year: { es: "Año", en: "Year" },
    yearPending: { es: "Año pendiente de confirmar", en: "Year to be confirmed" },
    code: { es: "Código", en: "Code" },
    repository: { es: "Ver repositorio", en: "View repository" },
    demo: { es: "Demo", en: "Demo" },
    tryApp: { es: "Probar la app", en: "Try the app" },
    technologies: { es: "Tecnologías", en: "Technologies" },
    screens: { es: "Imágenes de la aplicación", en: "Application screenshots" },
    parts: { es: name => `Parte de ${name}`, en: name => `Part of ${name}` },
    application: { es: "La aplicación", en: "The application" },
    role: { es: "Qué hice", en: "What I did" },
    learnings: { es: "Qué aprendí", en: "What I learned" },
    architecture: { es: "Arquitectura", en: "Architecture" },
    next: { es: "Siguiente proyecto", en: "Next project" },
  },

  // Galería de capturas.
  gallery: {
    label: { es: "Capturas del proyecto", en: "Project screenshots" },
    carousel: { es: "carrusel", en: "carousel" },
    // Las aplicaciones están en español: en inglés se avisa para que no parezca un descuido.
    note: {
      es: "Capturas del entorno local con datos de demostración.",
      en: "Screenshots from the local environment with demo data. The app interface is in Spanish.",
    },
    enlarge: { es: "Ampliar", en: "Enlarge" },
    enlargeLabel: { es: name => `Ampliar captura: ${name}`, en: name => `Enlarge screenshot: ${name}` },
    enlarged: { es: "Captura ampliada", en: "Enlarged screenshot" },
    close: { es: "Cerrar captura", en: "Close screenshot" },
    previous: { es: "Captura anterior", en: "Previous screenshot" },
    next: { es: "Siguiente captura", en: "Next screenshot" },
    position: {
      es: (current, total, name) => `Captura ${current} de ${total}: ${name}`,
      en: (current, total, name) => `Screenshot ${current} of ${total}: ${name}`,
    },
    error: { es: "No se ha podido cargar esta captura.", en: "This screenshot could not be loaded." },
    retry: { es: "Reintentar", en: "Retry" },
    retryLabel: { es: name => `Reintentar captura: ${name}`, en: name => `Retry screenshot: ${name}` },
  },

  // Vídeo de la ficha.
  video: {
    title: { es: "Demostración", en: "Demo" }, // Si el proyecto no pone su propio video.title.
    play: { es: "Reproducir vídeo", en: "Play video" },
    preview: { es: name => `Vista previa de ${name}`, en: name => `Preview of ${name}` },
    noAudio: { es: "Sin audio", en: "No audio" },
    unsupported: { es: "Tu navegador no puede reproducir el vídeo.", en: "Your browser cannot play this video." },
    openFile: { es: "Abrir archivo", en: "Open file" },
    error: { es: "No se ha podido reproducir el vídeo.", en: "The video could not be played." },
    retry: { es: "Reintentar vídeo", en: "Retry video" },
  },

  // Sobre mí (la presentación y las herramientas están en about.js).
  about: {
    title: { es: "Sobre mí", en: "About me" },
    // El PDF está solo en español. Con un CV en inglés: quitar el aviso y poner su ruta en contact.cv (contact.js).
    cv: { es: "ver currículum", en: "view CV (in Spanish)" },
  },

  // Dirección que no existe.
  notFound: {
    title: { es: "Esta ruta no existe.", en: "This page does not exist." },
    text: { es: "Vuelve a los proyectos para seguir explorando.", en: "Go back to the projects to keep exploring." },
    back: { es: "Volver a proyectos", en: "Back to projects" },
  },
}, "texts");
