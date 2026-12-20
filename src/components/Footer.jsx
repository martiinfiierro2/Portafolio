import { ArrowUpRight } from "lucide-react";
import { contact } from "../data/contact";
import { texts } from "../data/texts";

export default function Footer() {
  return <footer className="footer wide"><p>© {new Date().getFullYear()} Martín Fierro</p><a className="text-link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" /><span className="sr-only"> {texts.site.newTab}</span></a></footer>;
}
