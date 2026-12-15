import { ArrowUpRight } from "lucide-react";
import { contact } from "../../data/contact";
export default function ContactSection() {
  return <section className="contact wide" id="contacto" aria-labelledby="contact-title">
    <h1 id="contact-title" tabIndex={-1}>Contacto</h1>
    <p>Puedes encontrar mi código y mis proyectos en GitHub.</p>
    <a className="contact-link text-link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (nueva pestaña)</span></a>
    <span className="contact-address">github.com/martiinfiierro2</span>
  </section>;
}
