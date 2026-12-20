import { technologies } from "../data/technologies";
import { texts } from "../data/texts";

// Tecnologías de la cabecera de la ficha, por grupos. Logos y colores en data/technologies.js;
// estilos en .case-stack (pages/project.css).
export default function ProjectStack({ groups }) {
  return (
    <section className="case-technologies" aria-labelledby="tecnologias">
      <h2 id="tecnologias">{texts.project.technologies}</h2>
      <dl className="case-stack">
        {groups.map(group => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>
              <ul>
                {group.items.map(name => {
                  const tech = technologies[name];
                  // El logo es decorativo: el nombre ya lo dice. Sin logo, el hueco se mantiene vacío.
                  const style = tech && { "--tech-icon": `url("${tech.icon}")`, ...(tech.color && { "--tech-color": tech.color }) };
                  return <li key={name}><span className={tech ? "tech-icon" : "tech-icon is-empty"} style={style || undefined} aria-hidden="true" />{name}</li>;
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
