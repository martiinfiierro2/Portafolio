// Sobre mí: presentación y herramientas. Formación y experiencia están solo en el CV (public/cv/).
export const about = {
  // Presentación: un solo párrafo, solo sobre ti, sin experiencia ni proyectos.
  intro: [
    "Soy Martín, desarrollador full stack de Alicante. Cuando no estoy programando, me encontrarás haciendo deporte, viendo series de animación o leyendo cómics. Y siempre con ganas de aprender: cada tecnología nueva es una buena excusa para seguir probando cosas.",
  ],
  // Tarjeta de herramientas: nombre del bloque para lectores de pantalla y grupos con sus tecnologías.
  // Cada nombre tiene que existir en src/data/technologies.js para llevar su logo y su color.
  stackLabel: "Con qué trabajo",
  stack: [
    { name: "Frontend", items: ["React", "Angular", "Ionic", "JavaScript", "TypeScript", "HTML", "CSS"] },
    { name: "Backend", items: ["Java", "Node.js", "Express", "PHP", "SQL", "PostgreSQL", "MySQL", "MongoDB"] },
    { name: "IA", items: ["Codex", "Claude"] },
  ],
};
