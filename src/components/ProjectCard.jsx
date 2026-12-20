import { useLayoutEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import ProjectCover from "./ProjectCover";
import ProjectLink from "./ProjectLink";
import { texts } from "../data/texts";

const t = texts.projects;

export default function ProjectCard({ project, active, onExpand, onToggle }) {
  const panel = useRef(null), body = useRef(null);
  const titleControl = useRef(null), restoreTitleFocus = useRef(false);
  const titleId = `project-title-${project.slug}`;
  const panelId = `project-panel-${project.slug}`;

  useLayoutEffect(() => {
    if (restoreTitleFocus.current) {
      titleControl.current?.focus({ preventScroll: true });
      restoreTitleFocus.current = false;
    }
    const element = panel.current;
    const resize = () => { element.style.height = active ? `${body.current.offsetHeight}px` : "0px"; };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(body.current);
    return () => observer.disconnect();
  }, [active]);

  function toggle(event) {
    restoreTitleFocus.current = event.currentTarget.matches(".project-card-trigger") && event.detail === 0;
    onToggle();
  }

  const title = <><ArrowRight className="project-card-arrow" aria-hidden="true" /><span className="project-card-title">{project.title}</span></>;

  return <article className={`project-item project-card${active ? " is-active" : ""}`} data-project={project.slug}
    onKeyDown={event => {
      if (event.key === "Escape" && active) {
        event.preventDefault();
        event.stopPropagation();
        restoreTitleFocus.current = true;
        onToggle();
      }
    }}
    onPointerMove={event => {
      // Solo un movimiento real abre la vista; llegar a la página bajo un cursor inmóvil no cuenta.
      if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches) onExpand();
    }}>
    <div className="project-card-heading">
      <h2 id={titleId} className="project-card-name">
        {active
          ? <ProjectLink ref={titleControl} className="project-card-trigger" to={`/proyectos/${project.slug}`}>{title}</ProjectLink>
          : <button ref={titleControl} className="project-card-trigger" type="button" aria-expanded="false" aria-controls={panelId} onClick={toggle}>{title}</button>}
      </h2>
      <button className="project-card-toggle" type="button" aria-expanded={active} aria-controls={panelId}
        aria-label={(active ? t.closePreview : t.openPreview)(project.title)} tabIndex={active ? 0 : -1} onClick={toggle}>
        <span className="project-card-category">{project.category}</span><X className="project-card-close" aria-hidden="true" />
      </button>
    </div>
    <div ref={panel} className="project-card-panel" id={panelId} role="region" aria-labelledby={titleId} aria-hidden={!active} inert={!active}>
      <div ref={body} className="project-card-body">
        <div className="project-card-copy">
          <p className="project-card-lead">{project.lead}</p>
          <p className="project-card-stack">{project.cardStack.join(" · ")}</p>
          <ProjectLink className="project-card-link text-link" to={`/proyectos/${project.slug}`} aria-label={`${t.view}: ${project.title}`}>
            {t.view} <ArrowRight aria-hidden="true" />
          </ProjectLink>
        </div>
        <figure className="project-preview-media">
          <ProjectLink className="project-card-image-link" to={`/proyectos/${project.slug}`} aria-label={t.open(project.title)}>
            <ProjectCover project={project} shared={active} />
          </ProjectLink>
        </figure>
      </div>
    </div>
  </article>;
}
