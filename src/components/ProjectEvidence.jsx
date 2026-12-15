import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

function Capture({ image,onOpen }) {
  const [failed,setFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  return <figure className={`media-tile ${image.height>image.width?"is-portrait":"is-landscape"}`} data-capture={image.label}>
    <figcaption className="media-caption"><h3>{image.label}</h3>{image.explanation && <p>{image.explanation}</p>}</figcaption>
    {failed?<div className="media-error" role="alert"><p>No se ha podido cargar esta captura.</p><button className="text-link" type="button" aria-label={`Reintentar captura: ${image.label}`} onClick={()=>{setFailed(false);setAttempt(value=>value+1);}}>Reintentar</button></div>:<button className="media-open" type="button" aria-haspopup="dialog" aria-label={`Ampliar captura: ${image.label}`} onClick={onOpen}>
      <img key={attempt} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" onError={()=>setFailed(true)} />
      <span className="media-enlarge"><Maximize2 aria-hidden="true" /><span className="sr-only">Ampliar</span></span>
    </button>}
  </figure>;
}

export default function ProjectEvidence({ views }) {
  const images=views.flatMap(view=>view.images);
  const [selected,setSelected]=useState(null);
  const dialog=useRef(null), launcher=useRef(null);
  const open=selected!==null;
  useEffect(()=>{
    if(!open)return;
    const element=dialog.current,previous=document.body.style.overflow;
    element.showModal();document.body.style.overflow="hidden";
    return ()=>{document.body.style.overflow=previous;if(element.open)element.close();};
  },[open]);
  function close(){setSelected(null);launcher.current?.focus({preventScroll:true});}
  function move(event){
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    const delta=event.key==="ArrowRight"?1:event.key==="ArrowLeft"?-1:0;
    if(delta){event.preventDefault();setSelected(index=>Math.max(0,Math.min(images.length-1,index+delta)));}
  }
  return <div className="project-evidence">
    <div className="media-gallery">{images.map((image,index)=><Capture key={image.src} image={image} onOpen={event=>{launcher.current=event.currentTarget;setSelected(index);}} />)}</div>
    <p className="media-note">Capturas del entorno local con datos de demostración.</p>
    <dialog ref={dialog} className="evidence-dialog" aria-label="Captura ampliada" onClose={close} onKeyDown={move}>
      <button className="evidence-close" type="button" aria-label="Cerrar captura" autoFocus onClick={()=>dialog.current.close()}><X aria-hidden="true" /></button>
      {selected!==null&&<figure><img src={images[selected].src} alt={images[selected].alt} /><figcaption>{images[selected].caption}</figcaption></figure>}
      <div className="evidence-pagination"><button type="button" aria-label="Captura anterior" disabled={selected===0} onClick={()=>setSelected(index=>index-1)}><ArrowLeft aria-hidden="true" /></button><span aria-live="polite">{selected===null?0:selected+1} / {images.length}</span><button type="button" aria-label="Siguiente captura" disabled={selected===images.length-1} onClick={()=>setSelected(index=>index+1)}><ArrowRight aria-hidden="true" /></button></div>
    </dialog>
  </div>; 
}
