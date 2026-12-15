import { ArrowRight, ArrowUpRight } from "lucide-react";
import CvPreview from "../CvPreview";
import ProjectLink from "../ProjectLink";
import SectionLink from "../SectionLink";
import { contact } from "../../data/contact";

export default function AboutSection() {
  return <section className="about wide" id="sobre-mi" aria-labelledby="about-title">
    <div className="about-heading">
      <h1 id="about-title" tabIndex={-1}>Sobre mí</h1>
      <p>Soy Martín Fierro, ingeniero multimedia orientado al desarrollo full-stack.</p>
      <p>En m4rket participé en el desarrollo conjunto de la aplicación, la administración, la API y el motor gráfico. En mi Trabajo de Fin de Grado desarrollé Vigía, una interfaz de monitorización distribuida.</p>
      <div className="about-actions"><SectionLink className="text-link" section="proyectos">Ver proyectos <ArrowRight aria-hidden="true" /></SectionLink><a className="text-link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (nueva pestaña)</span></a></div>
      {contact.cv && <CvPreview label="Ver currículum" />}
    </div>
    <div className="about-copy"><dl className="resume-summary">
      <div><dt>Formación</dt><dd>Ingeniería Multimedia</dd></div>
      <div><dt>Proyectos</dt><dd><ProjectLink to="/proyectos/m4rket">m4rket</ProjectLink><ProjectLink to="/proyectos/monitorizacion-sistemas-distribuidos">Vigía</ProjectLink></dd></div>
      <div><dt>Frontend</dt><dd>React · Angular · TypeScript · JavaScript · HTML · CSS</dd></div>
      <div><dt>Backend y datos</dt><dd>Node.js · Express · MySQL · PostgreSQL · SQL</dd></div>
      <div><dt>Representación</dt><dd>WebGL2 · GLSL · ECharts · Leaflet</dd></div>
    </dl></div>
  </section>;
}
