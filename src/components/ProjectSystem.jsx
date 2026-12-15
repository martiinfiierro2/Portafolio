import { ArrowRight } from "lucide-react";

export default function ProjectSystem({ system }) {
  const node = item => <div className="system-node" key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></div>;
  return <figure className="system-figure">
    <div className="system-map" aria-label="Relación entre las partes del sistema">
      <div className="system-column">{system.sources.map(node)}</div>
      <ArrowRight className="system-arrow" aria-hidden="true" />
      <div className="system-column">{node(system.core)}</div>
      <ArrowRight className="system-arrow" aria-hidden="true" />
      <div className="system-column">{system.destinations.map(node)}</div>
    </div>
    <figcaption>{system.caption}</figcaption>
  </figure>;
}
