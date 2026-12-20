import { ArrowUpRight } from "lucide-react";
import { contactPage } from "../../data/contact";
import { texts } from "../../data/texts";

// Título, párrafo breve y columnas de enlaces con su rótulo. Los enlaces usan el mismo estilo con flecha
// que el Hero y «ver currículum» (components/arrow-link.css). Textos en src/data/contact.js.
export default function ContactSection() {
  return <section className="contact wide" id="contacto" aria-labelledby="contact-title">
    <h1 id="contact-title" tabIndex={-1}>{contactPage.title}</h1>
    <p className="contact-intro">{contactPage.intro}</p>
    <div className="contact-groups">
      {contactPage.groups.map(({ label, links }) => <div className="contact-group" key={label}>
        <h2>{label}</h2>
        <ul>
          {links.map(({ text, href, external }) => <li key={text}>
            <a className="arrow-link contact-link" href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
              <span className="arrow-link-label">{text}</span><ArrowUpRight aria-hidden="true" />
              {external && <span className="sr-only"> {texts.site.newTab}</span>}
            </a>
          </li>)}
        </ul>
      </div>)}
    </div>
  </section>;
}
