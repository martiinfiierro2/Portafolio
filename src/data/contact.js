// Canales de contacto: solo los que de verdad están disponibles. Se usan en Contacto, Sobre mí, el menú y el pie.
export const contact = {
  cv: "/cv/CV-Martin-Fierro.pdf", // PDF en public/cv/; «ver currículum» lo abre con el visor del navegador.
  email: "martinfierroachete@gmail.com",
  linkedin: "https://www.linkedin.com/in/martinfierrodepedro",
  github: "https://github.com/martiinfiierro2",
};

// Página Contacto: título, párrafo breve y columnas de enlaces (rótulo + enlaces).
// external: true abre en pestaña nueva. Cambia el orden de las columnas o de los enlaces aquí.
export const contactPage = {
  title: "Contacto",
  intro: "Si te ha gustado mi perfil, no dudes en escribirme. Estaré encantado de hablar contigo.",
  groups: [
    { label: "Mail", links: [
      { text: contact.email, href: `mailto:${contact.email}` },
    ] },
    { label: "Redes sociales", links: [
      { text: "LinkedIn", href: contact.linkedin, external: true },
    ] },
  ],
};
