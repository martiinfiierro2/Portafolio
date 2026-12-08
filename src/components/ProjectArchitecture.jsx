import { ArrowDown } from "lucide-react";

export default function ProjectArchitecture({ architecture }) {
  return (
    <section className="case-system wide" aria-labelledby="architecture-title">
      <div className="system-heading">
        <h2 id="architecture-title">{architecture.title}</h2>
        <p>{architecture.intro}</p>
      </div>
      <div className="system-grid">
        <figure className="system-map" aria-label="Arquitectura de la aplicación">
          <div className="system-clients">
            {architecture.clients.map(client => <div className="system-node" key={client.title}>
              <h3>{client.title}</h3><p>{client.stack}</p>
            </div>)}
          </div>
          <ArrowDown className="system-arrow" aria-hidden="true" />
          <div className="system-node"><h3>{architecture.api.title}</h3><p>{architecture.api.stack}</p></div>
          <ArrowDown className="system-arrow" aria-hidden="true" />
          <div className="system-node"><h3>{architecture.database.title}</h3><p>{architecture.database.stack}</p></div>
          <figcaption>{architecture.caption}</figcaption>
        </figure>
        <ol className="system-flow" aria-label="Flujo de uso y datos">
          {architecture.flow.map(([heading, text]) => <li key={heading}><h3>{heading}</h3><p>{text}</p></li>)}
        </ol>
      </div>
      <details className="source-structure">
        <summary>Ver estructura del repositorio</summary>
        <pre aria-label="Carpetas principales de m4rket">{architecture.sourceTree}</pre>
      </details>
    </section>
  );
}
