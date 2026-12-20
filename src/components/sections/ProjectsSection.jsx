import { useState } from "react";
import ProjectCard from "../ProjectCard";
import { projects } from "../../data/projects";
import { texts } from "../../data/texts";

const selected = [...projects].reverse();

export default function ProjectsSection() {
  const [active, setActive] = useState(null);

  function navigateProjects(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const buttons = [...event.currentTarget.querySelectorAll(".project-card-trigger")];
    if (!event.target.matches(".project-card-trigger")) return;
    const index = buttons.indexOf(event.target);
    const next = { ArrowDown:(index + 1) % buttons.length, ArrowUp:(index - 1 + buttons.length) % buttons.length, ArrowRight:(index + 1) % buttons.length, ArrowLeft:(index - 1 + buttons.length) % buttons.length, Home:0, End:buttons.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    buttons[next].focus();
  }

  return <section className={`work${active ? " is-expanded" : ""}`} id="proyectos" aria-labelledby="work-title">
    <div className="work-layout">
      <div className="section-heading">
        <h1 id="work-title" tabIndex={-1}>{texts.projects.title} ({selected.length})</h1>
      </div>
      <div className="projects-fan" onKeyDown={navigateProjects} onPointerLeave={event => {
        if (event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) setActive(null);
      }}>
        {selected.map(project => <ProjectCard key={project.slug} project={project}
          active={active === project.slug} onExpand={() => setActive(project.slug)}
          onToggle={() => setActive(value => value === project.slug ? null : project.slug)} />)}
      </div>
    </div>
  </section>;
}
