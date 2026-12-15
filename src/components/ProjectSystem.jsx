import { Fragment } from "react";
import { ArrowRight, Database, LayoutDashboard, Monitor, Network, Server, Smartphone } from "lucide-react";

// Los datos nombran el icono con texto para que projects.js no dependa de componentes.
const icons = { app: Smartphone, dashboard: LayoutDashboard, browser: Monitor, server: Server, database: Database, network: Network };

function SystemNode({ node }) {
  const Icon = icons[node.icon] ?? Server;
  return <li className="system-node">
    <span className="system-icon"><Icon aria-hidden="true" /></span>
    <strong>{node.name}</strong>
    <span className="system-detail">{node.detail}</span>
    {node.tag && <span className="system-tag">{node.tag}</span>}
  </li>;
}

export default function ProjectSystem({ system }) {
  return <figure className="system-figure">
    <div className="system-map">
      {system.layers.map((layer, index) => <Fragment key={layer.label}>
        {index > 0 && <div className="system-link">
          <span className="system-link-label">{system.links[index - 1]}</span>
          <span className="system-line" aria-hidden="true" />
          <ArrowRight className="system-arrow" aria-hidden="true" />
        </div>}
        <section className="system-layer" aria-label={layer.label}>
          <h3>{layer.label}</h3>
          <ul>{layer.nodes.map(node => <SystemNode key={node.name} node={node} />)}</ul>
        </section>
      </Fragment>)}
    </div>
    <figcaption>{system.caption}</figcaption>
  </figure>;
}
