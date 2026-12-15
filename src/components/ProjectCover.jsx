export default function ProjectCover({ project, shared = true }) {
  const market = project.slug === "m4rket";
  return <div className={`project-cover cover-${market ? "market" : "monitor"}`} data-project-cover={project.slug}
    role="img" aria-label={market ? "m4rket: supermercado 3D, aplicación y administración" : `${project.title}: monitorización de sistemas distribuidos`}>
    <img className="cover-art" src={`/projects/${project.slug}/cover.png`} width="1586" height="992" alt="" decoding="async" loading={shared ? "eager" : "lazy"}
      style={{ viewTransitionName: shared ? `project-${project.slug}` : "none" }} />
  </div>;
}
