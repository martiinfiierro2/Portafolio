import { ArrowRight } from "lucide-react";
import SectionLink from "../components/SectionLink";
import DeskTrace from "../components/DeskTrace";
import heroDesk from "../assets/illustrations/hero-desk.svg";
import heroDeskAccents from "../assets/illustrations/hero-desk-accents.svg";

export default function Home() {
  return <section className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="hero-introduction">
      <p className="hero-greeting">Hola, soy</p>
      <h1 className="hero-name" id="hero-title" tabIndex={-1} aria-label="Martín Fierro">
        <span className="hero-desk" aria-hidden="true" style={{ "--desk-outline": `url("${heroDesk}")` }}>
          <DeskTrace />
          <span className="hero-desk-art">
            <img className="hero-desk-accents" src={heroDeskAccents} width="828" height="692" alt="" decoding="async" />
          </span>
          <span className="hero-intro-label">Montando el escritorio · <b>0%</b></span>
        </span>
        {
          ["Martín", "Fierro"].map(word =>
            <span className="hero-name-word" key={word} aria-hidden="true">
              {Array.from(word, (letter, index) =>
                <span className="hero-letter" key={index}>{letter}</span>)
              }
            </span>)
        }
      </h1>
      <p className="hero-role"><span>Ingeniero multimedia & Desarrollador full-stack</span></p>
      <div className="hero-actions">
        <SectionLink className="arrow-link hero-link" section="proyectos" aria-label="Ver mis proyectos">
          <span className="arrow-link-label hero-link-label">mis proyectos</span><ArrowRight aria-hidden="true" />
        </SectionLink>
        <SectionLink className="arrow-link hero-link" section="sobre-mi">
          <span className="arrow-link-label hero-link-label">sobre mí</span><ArrowRight aria-hidden="true" />
        </SectionLink>
      </div>
    </div>
  </section>;
}
