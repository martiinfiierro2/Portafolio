import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectLink from "../components/ProjectLink";
import ProjectCover from "../components/ProjectCover";
import ProjectEvidence from "../components/ProjectEvidence";
import ProjectStack from "../components/ProjectStack";
import ProjectSystem from "../components/ProjectSystem";
import ProjectVideo from "../components/ProjectVideo";
import { projects } from "../data/projects";
import { texts } from "../data/texts";

const t = texts.project;

export default function ProjectDetail({ project }) {
  const [areaId, setAreaId] = useState(project.surfaces?.[0].id ?? null);
  const area = project.surfaces?.find(item => item.id === areaId);
  const views = area ? project.views.filter(view => area.viewLabels.includes(view.label)) : project.views;
  const study = project.caseStudy;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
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
        <ProjectLink className="case-back text-link" to="/proyectos" state={{ previewSlug: project.slug }}><ArrowLeft aria-hidden="true" />{t.back}</ProjectLink>
    </div>
    <div className="case-intro">
        <dl className="case-metadata">
          <div><dt>{t.category}</dt><dd>{project.category}</dd></div>
          <div><dt>{t.year}</dt><dd>{project.year ?? <span aria-label={t.yearPending}>—</span>}</dd></div>
          <div><dt>{t.code}</dt><dd><a className="text-link" href={project.sourceHref} target="_blank" rel="noopener noreferrer">{t.repository} <ArrowUpRight aria-hidden="true" /><span className="sr-only"> {texts.site.newTab}</span></a></dd></div>
          {project.liveHref && <div><dt>{t.demo}</dt><dd><a className="text-link" href={project.liveHref} target="_blank" rel="noopener noreferrer">{t.tryApp} <ArrowUpRight aria-hidden="true" /><span className="sr-only"> {texts.site.newTabNoSignup}</span></a></dd></div>}
        </dl>
      <div className="case-description"><p>{project.lead}</p><p className="case-authorship">{project.type}</p></div>
      <ProjectStack groups={study.technologyGroups} />
    </div>
    <section className="case-screens" aria-label={t.screens}>
      {project.surfaces ? <div className="case-tabs" role="tablist" aria-label={t.parts(project.title)}>{project.surfaces.map((item, index) => <button key={item.id} id={`area-${item.id}`} type="button" role="tab" aria-selected={areaId === item.id} aria-controls={`panel-${item.id}`} tabIndex={areaId === item.id ? 0 : -1} onClick={() => setAreaId(item.id)} onKeyDown={event => switchArea(event, index)}>{item.label}</button>)}</div> : <h2 className="media-heading">{t.application}</h2>}
      <div role={area ? "tabpanel" : undefined} id={area ? `panel-${area.id}` : undefined} aria-labelledby={area ? `area-${area.id}` : undefined}>
        <ProjectEvidence key={areaId ?? project.slug} views={views} />
      </div>
      {project.surfaces?.filter(item => item.id !== areaId).map(item => <div key={item.id} hidden role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`area-${item.id}`} />)}
    </section>
    <section className="case-notes" id="mi-papel"><h2>{t.role}</h2><div className="case-prose"><p>{project.role}</p><p>{study.context}</p></div></section>
    <section className="case-notes" id="aprendizajes"><h2>{t.learnings}</h2><ul className="case-learning">{project.learnings.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul></section>
    <section className="case-architecture" id="sistema"><h2>{t.architecture}</h2><ProjectSystem system={study.system} /></section>
    {project.video && <ProjectVideo video={project.video} title={project.title} liveHref={project.liveHref} />}
    <footer className="case-next"><span>{t.next}</span><ProjectLink className="text-link" to={`/proyectos/${next.slug}`}>{next.title} <ArrowRight aria-hidden="true" /></ProjectLink></footer>
  </article>;
}
