// Sobre mí: presentación y herramientas. Formación y experiencia están solo en el CV (public/cv/).
// Cada texto lleva sus dos idiomas juntos: { es, en }.
import { localize } from "../lib/language.js";

export const about = localize({
  // Presentación: un solo párrafo, solo sobre ti, sin experiencia ni proyectos.
  intro: [
    {
      es: "Soy Martín, desarrollador full stack de Alicante. Cuando no estoy programando, me encontrarás haciendo deporte, viendo series de animación o leyendo cómics. Y siempre con ganas de aprender: cada tecnología nueva es una buena excusa para seguir probando cosas.",
      en: "I'm Martín, a full-stack developer located in Alicante, Spain. When I'm not coding, you'll find me playing sports, watching animated series or reading comics. And I'm always keen to learn: every new technology is a good excuse to keep trying things out.",
    },
  ],
  // Tarjeta de herramientas: nombre del bloque para lectores de pantalla y grupos con sus tecnologías.
  // Cada nombre tiene que existir en src/data/technologies.js para llevar su logo y su color.
  stackLabel: { es: "Con qué trabajo", en: "What I work with" },
  stack: [
    { name: "Frontend", items: ["React", "Angular", "Ionic", "JavaScript", "TypeScript", "HTML", "CSS"] },
    { name: "Backend", items: ["Java", "Node.js", "Express", "PHP", "SQL", "PostgreSQL", "MySQL", "MongoDB"] },
    { name: { es: "IA", en: "AI" }, items: ["Codex", "Claude"] },
  ],
}, "about");
