import { Link, useNavigate } from "react-router-dom";
import { cancelProjectTransition, startProjectTransition } from "../lib/projectTransition";

export default function ProjectLink({ to, state, children, onClick, ...props }) {
  const navigate = useNavigate();
  function open(event) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.detail === 0 || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Al volver al listado tiene prioridad su llegada en pilas, sin otro fundido encima.
    if (to === "/proyectos") {
      cancelProjectTransition();
      return;
    }
    event.preventDefault();
    startProjectTransition({ to, state, navigate, source: event.currentTarget });
  }
  return <Link to={to} state={state} onClick={open} {...props}>{children}</Link>;
}
