import { Link } from "react-router-dom";

const paths = { inicio:"/", proyectos:"/proyectos", "sobre-mi":"/sobre-mi", contacto:"/contacto" };

export default function SectionLink({ section, children, ...props }) {
  return <Link {...props} to={paths[section]}>{children}</Link>;
}
