import { about } from "../data/about";
import { technologies } from "../data/technologies";

// Tarjeta de Sobre mí con las herramientas siempre visibles: grupos de píldoras con logo y nombre.
// Grupos en data/about.js; logos y colores en data/technologies.js; estilos en components/stack-card.css.
export default function StackCard() {
  return <section className="stack-card" aria-label={about.stackLabel}>
    {about.stack.map(({ name, items }) => <div className="stack-card-group" key={name}>
      <h2>{name}</h2>
      <ul>
        {items.map(item => {
          const tech = technologies[item];
          const style = tech && { "--tech-icon": `url("${tech.icon}")`, ...(tech.color && { "--tech-color": tech.color }) };
          return <li key={item}>{tech && <span className="stack-card-icon" style={style} aria-hidden="true" />}{item}</li>;
        })}
      </ul>
    </div>)}
  </section>;
}
