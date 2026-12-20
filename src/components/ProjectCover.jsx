export default function ProjectCover({ project, shared = true }) {
  const market = project.slug === "m4rket";
  return <div className={`project-cover cover-${market ? "market" : "monitor"}`} data-project-cover={project.slug}
    role="img" aria-label={project.coverAlt}>
    <img className="cover-art" src={`/projects/${project.slug}/cover.png`} width="1586" height="992" alt="" decoding="async" loading={shared ? "eager" : "lazy"}
      style={{ viewTransitionName: shared ? `project-${project.slug}` : "none" }} />
  </div>;
}
