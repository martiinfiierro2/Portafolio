import { ArrowUpRight } from "lucide-react";
import StackCard from "../StackCard";
import { about } from "../../data/about";
import { contact } from "../../data/contact";

export default function AboutSection() {
  return <section className="about wide" id="sobre-mi" aria-labelledby="about-title">
    <div className="about-heading">
      <h1 id="about-title" tabIndex={-1}>Sobre mí</h1>
      {about.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <div className="about-actions">
        {/* Abre el PDF en la misma pestaña, con el visor del navegador: «atrás» vuelve aquí. */}
        <a className="arrow-link about-cv" href={contact.cv}>
          <span className="arrow-link-label">ver currículum</span><ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
    <StackCard />
  </section>;
}
