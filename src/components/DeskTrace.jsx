import { deskTrace } from "../data/deskTrace";

export default function DeskTrace() {
  return <svg className="hero-desk-trace" viewBox="430 155 828 692" width="828" height="692" aria-hidden="true" focusable="false">
    {deskTrace.map(group => <g key={group.name} data-desk-trace-group={group.name}>
      {group.paths.map((path, index) => <path key={index} d={path} pathLength="1" />)}
    </g>)}
  </svg>;
}
