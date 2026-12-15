import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

// Sección de vídeo al final de la ficha. Título, textos y enlace a la demo salen de project.video (data/projects.js).
export default function ProjectVideo({video,title,liveHref}) {
  const heading=video.title ?? "Demostración";
  const [requested,setRequested]=useState(false),[failed,setFailed]=useState(false);
  const player=useRef(null);
  useEffect(()=>{if(requested)player.current?.focus({preventScroll:true});},[requested]);
  return <section className="report-film" id="recorrido" aria-labelledby="film-title">
    <h2 id="film-title">{heading}</h2>{video.intro && <p className="report-film-intro">{video.intro}</p>}
    {/* La explicación y el enlace a la demo van antes del vídeo para que se vean sin bajar. */}
    {video.note && <p className="report-film-note">{video.note}{video.liveLink && liveHref && <> <a className="report-film-live text-link" href={liveHref} target="_blank" rel="noopener noreferrer">Probar la app <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (nueva pestaña, sin registro)</span></a></>}</p>}
    <p>{video.caption} · Sin audio</p>
    {!requested?<button type="button" className="report-play" onClick={()=>setRequested(true)} aria-label="Reproducir vídeo">
      <img src={video.poster} alt={`Vista previa de ${title}`} width="1440" height="900" loading="lazy" /><span><Play aria-hidden="true" />Reproducir vídeo</span>
    </button>:<video ref={player} src={video.src} poster={video.poster} controls autoPlay playsInline preload="none" aria-label={`${heading} · ${title}`} onError={()=>setFailed(true)}>Tu navegador no puede reproducir el vídeo. <a href={video.src}>Abrir archivo</a></video>}
    {failed && <div className="report-film-error"><p role="alert">No se ha podido reproducir el vídeo.</p><button className="text-link" type="button" onClick={()=>{setFailed(false);player.current.load();player.current.focus();player.current.play().catch(()=>{});}}>Reintentar vídeo</button><a href={video.src} className="text-link">Abrir archivo</a></div>}
  </section>;
}
