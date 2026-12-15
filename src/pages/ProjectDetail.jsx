import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectLink from "../components/ProjectLink";
import ProjectCover from "../components/ProjectCover";
import ProjectEvidence from "../components/ProjectEvidence";
import ProjectSystem from "../components/ProjectSystem";
import ProjectVideo from "../components/ProjectVideo";
import { projects } from "../data/projects";

export default function ProjectDetail({ project }) {
  const [areaId, setAreaId] = useState(project.surfaces?.[0].id ?? null);
  const area = project.surfaces?.find(item => item.id === areaId);
  const views = area ? project.views.filter(view => area.viewLabels.includes(view.label)) : project.views;
  const study = project.caseStudy;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const technologies = study.technologyGroups.map(group => ({ ...group, items: group.items.filter(item => !area || area.stack.includes(item)) })).filter(group => group.items.length);
  function switchArea(event, index) {
    const count = project.surfaces.length;
    const nextIndex = event.key === "ArrowRight" ? (index + 1) % count : event.key === "ArrowLeft" ? (index + count - 1) % count : event.key === "Home" ? 0 : event.key === "End" ? count - 1 : null;
    if (nextIndex === null) return;
    event.preventDefault();
    setAreaId(project.surfaces[nextIndex].id);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[nextIndex].focus();
  }
  return <article className="case">
    <div className="case-cover">
      <ProjectCover project={project} />
    </div>
    <div className="case-heading">
        <h1 className="case-title" tabIndex={-1}>{project.title}</h1>
        <ProjectLink className="case-back text-link" to="/proyectos" state={{ previewSlug: project.slug }}><ArrowLeft aria-hidden="true" />Proyectos</ProjectLink>
    </div>
    <div className="case-intro">
        <dl className="case-metadata">
          <div><dt>Categoría</dt><dd>{project.category}</dd></div>
          <div><dt>Tecnologías</dt><dd>{project.cardStack.join(" · ")}</dd></div>
          <div><dt>Año</dt><dd>{project.year ?? <span aria-label="Año pendiente de confirmar">—</span>}</dd></div>
          <div><dt>Código</dt><dd><a className="text-link" href={project.sourceHref} target="_blank" rel="noopener noreferrer">Ver repositorio <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (nueva pestaña)</span></a></dd></div>
          {project.liveHref && <div><dt>Demo</dt><dd><a className="text-link" href={project.liveHref} target="_blank" rel="noopener noreferrer">Probar la app <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (nueva pestaña, sin registro)</span></a></dd></div>}
        </dl>
      <div className="case-description"><p>{project.lead}</p><p className="case-authorship">{project.type}</p></div>
    </div>
    <section className="case-screens" aria-label="Imágenes de la aplicación">
      {project.surfaces ? <div className="case-tabs" role="tablist" aria-label="Parte de m4rket">{project.surfaces.map((item, index) => <button key={item.id} id={`area-${item.id}`} type="button" role="tab" aria-selected={areaId === item.id} aria-controls={`panel-${item.id}`} tabIndex={areaId === item.id ? 0 : -1} onClick={() => setAreaId(item.id)} onKeyDown={event => switchArea(event, index)}>{item.label}</button>)}</div> : <h2 className="media-heading">La aplicación</h2>}
      <div role={area ? "tabpanel" : undefined} id={area ? `panel-${area.id}` : undefined} aria-labelledby={area ? `area-${area.id}` : undefined}>
        <ProjectEvidence key={areaId ?? project.slug} views={views} />
      </div>
      {project.surfaces?.filter(item => item.id !== areaId).map(item => <div key={item.id} hidden role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`area-${item.id}`} />)}
    </section>
    <section className="case-notes" id="tecnologias"><h2>Tecnologías</h2><dl className="case-technologies">{technologies.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.items.join(" · ")}</dd></div>)}</dl></section>
    <section className="case-architecture" id="sistema"><h2>Arquitectura</h2><ProjectSystem system={study.system} /></section>
    <section className="case-notes" id="desarrollo"><h2>Decisiones</h2><div className="case-prose"><p>{project.role}. {study.context}</p><ul>{study.decisions.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.implementation}</p></li>)}</ul></div></section>
    {project.video && <ProjectVideo video={project.video} title={project.title} />}
    <section className="case-notes" id="aprendizajes"><h2>Qué aprendí</h2><ul className="case-learning">{project.learnings.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul></section>
    <footer className="case-next"><span>Siguiente proyecto</span><ProjectLink className="text-link" to={`/proyectos/${next.slug}`}>{next.title} <ArrowRight aria-hidden="true" /></ProjectLink></footer>
  </article>;
}
