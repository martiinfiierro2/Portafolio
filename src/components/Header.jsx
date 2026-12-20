import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Moon, Sun, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import SectionLink from "./SectionLink";
import GrainBackground from "./GrainBackground";
import { contact } from "../data/contact";
import { texts } from "../data/texts";
import { language, otherLanguageHref } from "../lib/language";

const t = texts.header;
const otherLanguage = language === "es" ? "en" : "es";
const sections = [["inicio", t.home, "/"], ["proyectos", t.projects, "/proyectos"], ["sobre-mi", t.about, "/sobre-mi"], ["contacto", t.contact, "/contacto"]];

export default function Header({ dark, onToggleTheme }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const dialog = useRef(null), trigger = useRef(null), navigating = useRef(false);
  const exitAnimation = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    const cover = document.querySelector(".case-cover");
    if (!cover) return;
    let observer;
    const setOverCover = value => header.toggleAttribute("data-over-cover", value);
    function observeCover() {
      observer?.disconnect();
      // El tramo activo lo decide el CSS, sin duplicar sus media queries en JavaScript.
      if (getComputedStyle(header).getPropertyValue("--header-over-cover").trim() !== "1") {
        setOverCover(false);
        return;
      }
      const bounds = header.getBoundingClientRect();
      const coverBounds = cover.getBoundingClientRect();
      setOverCover(coverBounds.top <= bounds.top && coverBounds.bottom > bounds.bottom);
      observer = new IntersectionObserver(([entry]) => {
        setOverCover(entry.isIntersecting && entry.boundingClientRect.top <= bounds.top);
      }, { rootMargin: `-${Math.ceil(bounds.bottom)}px 0px 0px 0px` });
      observer.observe(cover);
    }
    observeCover();
    const resize = new ResizeObserver(observeCover);
    resize.observe(header);
    return () => {
      observer?.disconnect();
      resize.disconnect();
      setOverCover(false);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  function show(event) {
    exitAnimation.current?.cancel();
    exitAnimation.current = null;
    navigating.current = false;
    dialog.current.dataset.motion = event.detail > 0 ? "pointer" : "keyboard";
    dialog.current.showModal();
    setOpen(true);
  }
  function close(event) {
    navigating.current = event?.currentTarget?.tagName === "A";
    if (event?.detail > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      exitAnimation.current?.cancel();
      const animation = dialog.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "cubic-bezier(.23,1,.32,1)" });
      exitAnimation.current = animation;
      animation.finished.then(() => {
        if (exitAnimation.current === animation) { exitAnimation.current = null; dialog.current?.close(); }
      }).catch(() => {});
    } else dialog.current?.close();
  }
  function dismissed() {
    exitAnimation.current?.cancel();
    exitAnimation.current = null;
    setOpen(false);
    if (navigating.current) document.querySelector("main h1")?.focus({ preventScroll: true });
    else trigger.current?.focus({ preventScroll: true });
  }
  return <header ref={headerRef} className="header wide">
    {pathname.startsWith("/proyectos/") && <GrainBackground dark={dark} active={false} />}
    <SectionLink className="wordmark" section="inicio" aria-label={t.wordmark}>MF</SectionLink>
    <div className="header-actions">
      {pathname === "/" && <span className="availability"><span className="availability-dot" aria-hidden="true" /><span>{t.available}</span></span>}
      {/* Enlace normal, no del router: la página se carga de nuevo con todos los textos en el otro idioma. */}
      <a className="language" href={otherLanguageHref(pathname)} hrefLang={otherLanguage} lang={otherLanguage} aria-label={t.switchLabel}>{t.switchCode}</a>
      <button className="theme" type="button" role="switch" aria-checked={dark} aria-label={t.darkMode} onClick={onToggleTheme}>{dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}</button>
      <button ref={trigger} className="menu-toggle" type="button" aria-label={t.openMenu} aria-haspopup="dialog" aria-expanded={open} aria-controls="main-menu" onClick={show}><svg className="menu-bars" viewBox="0 0 36 36" aria-hidden="true">{[11, 18, 25].map(y => <line key={y} x1="8" x2="28" y1={y} y2={y} />)}</svg></button>
    </div>
    <dialog ref={dialog} id="main-menu" className="menu-dialog" aria-labelledby="menu-title" onClose={dismissed}>
      <GrainBackground dark={dark} active={open} />
      <div className="menu-heading">
        <div className="menu-identity"><SectionLink className="wordmark" section="inicio" onClick={close} aria-label={t.wordmark}>MF</SectionLink><span>{t.identity}</span></div>
        <h2 className="sr-only" id="menu-title">{t.menuTitle}</h2>
        <button className="menu-close" type="button" aria-label={t.closeMenu} autoFocus onClick={close}><X aria-hidden="true" /></button>
      </div>
      <nav aria-label={t.navigation}>
        {sections.map(([id, label, path]) =>
          <SectionLink
            key={id}
            section={id}
            onClick={close}
            aria-current={
              (path === "/" ? pathname === "/" : pathname.startsWith(path)) ? "page" : undefined}
            >
            <ArrowRight className="header-card-arrow" aria-hidden="true" />
            {label}
          </SectionLink>)
        }
      </nav>
      <a className="menu-github text-link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" /><span className="sr-only"> {texts.site.newTab}</span></a>
    </dialog>
  </header>;
}
