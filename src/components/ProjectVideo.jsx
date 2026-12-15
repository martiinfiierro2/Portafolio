import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

export default function ProjectVideo({video,title}) {
  const [requested,setRequested]=useState(false),[failed,setFailed]=useState(false);
  const player=useRef(null);
  useEffect(()=>{if(requested)player.current?.focus({preventScroll:true});},[requested]);
  return <section className="report-film" id="recorrido" aria-labelledby="film-title">
    <h2 id="film-title">Demostración</h2><p>{video.caption} · Sin audio</p>
    {!requested?<button type="button" className="report-play" onClick={()=>setRequested(true)} aria-label="Reproducir vídeo">
      <img src={video.poster} alt={`Vista previa de ${title}`} width="1440" height="900" loading="lazy" /><span><Play aria-hidden="true" />Reproducir vídeo</span>
    </button>:<video ref={player} src={video.src} poster={video.poster} controls autoPlay playsInline preload="none" aria-label={`Demostración de ${title}`} onError={()=>setFailed(true)}>Tu navegador no puede reproducir el vídeo. <a href={video.src}>Abrir archivo</a></video>}
    {failed && <div className="report-film-error"><p role="alert">No se ha podido reproducir el vídeo.</p><button className="text-link" type="button" onClick={()=>{setFailed(false);player.current.load();player.current.focus();player.current.play().catch(()=>{});}}>Reintentar vídeo</button><a href={video.src} className="text-link">Abrir archivo</a></div>}
  </section>;
}
