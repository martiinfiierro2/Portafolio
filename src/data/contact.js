// Canales de contacto: solo los que de verdad están disponibles. Se usan en Contacto, Sobre mí, el menú y el pie.
import { localize } from "../lib/language.js";

export const contact = localize({
  // Con un CV en inglés: cv: { es: "ruta del español", en: "ruta del inglés" }.
  cv: "/cv/CV-Martin-Fierro.pdf", // PDF en public/cv/; «ver currículum» lo abre con el visor del navegador.
  email: "martinfierroachete@gmail.com",
  linkedin: "https://www.linkedin.com/in/martinfierrodepedro",
  github: "https://github.com/martiinfiierro2",
}, "contact");

// Página Contacto: título, párrafo breve y columnas de enlaces (rótulo + enlaces).
// Cada texto lleva sus dos idiomas juntos: { es, en }. external: true abre en pestaña nueva. Cambia el orden de las columnas o de los enlaces aquí.
export const contactPage = localize({
  title: { es: "Contacto", en: "Contact" },
  intro: {
    es: "Si te ha gustado mi perfil, no dudes en escribirme. Estaré encantado de hablar contigo.",
    en: "If you like my profile, feel free to write to me. I'd be happy to talk with you.",
  },
  groups: [
    { label: { es: "Mail", en: "Email" }, links: [
      { text: contact.email, href: `mailto:${contact.email}` },
    ] },
    { label: { es: "Redes sociales", en: "Social media" }, links: [
      { text: "LinkedIn", href: contact.linkedin, external: true },
    ] },
  ],
}, "contactPage");
