import {useEffect,useState,type ReactNode} from 'react';
import {X,ZoomIn,ImageIcon,Video} from 'lucide-react';
import {useLang} from './Language';
import {media} from '../data/content';
import {indiaDate} from '../services/content';

export function PhotoSlot({label,className=''}:{label?:string;className?:string}){
  const {tr}=useLang();
  return <div className={`photo-slot ${className}`} role="img" aria-label={label??tr('फ़ोटो स्थान','Photo space')}>
    <ImageIcon size={30} strokeWidth={1.35} aria-hidden="true"/>
    <span>{label??tr('फ़ोटो शीघ्र ही','Photo coming soon')}</span>
  </div>;
}

export function Photo({src,alt,className='',zoomable=true}:{src?:string;alt:string;className?:string;caption?:boolean;zoomable?:boolean}){
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    if(!open)return;
    const h=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};
    document.addEventListener('keydown',h);
    return()=>document.removeEventListener('keydown',h);
  },[open]);

  if(!src){
    return <div className={`photo photo-empty ${className}`}>
      <PhotoSlot label={alt}/>
    </div>;
  }

  const img=<img src={src} alt={alt} width="1100" height="850" loading="lazy"/>;
  return <>
    <figure className={`photo ${className}`}>
      {zoomable?<button type="button" onClick={()=>setOpen(true)} aria-label={`${alt} — enlarge`}>{img}<span className="zoom"><ZoomIn size={17}/></span></button>:img}
    </figure>
    {zoomable&&open&&<div className="modal-backdrop lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={()=>setOpen(false)}>
      <button type="button" className="lightbox-close" onClick={()=>setOpen(false)} aria-label="Close"><X/></button>
      <img src={src} alt={alt} onClick={e=>e.stopPropagation()}/>
      <span>{alt}</span>
    </div>}
  </>;
}

export function DarshanMedia({compact=false,split=false,action}:{compact?:boolean;split?:boolean;action?:ReactNode}){
  const {t,tr}=useLang();
  const [date,setDate]=useState(indiaDate());
  const [kind,setKind]=useState<'photo'|'video'>('photo');
  const list=media.filter(m=>m.verified&&m.date===date&&m.kind===kind);
  const viewer=list.length
    ?list.map(m=>m.kind==='photo'?<Photo key={m.id} src={m.src} alt={t(m.title)}/>:<video key={m.id} controls src={m.src}/>)
    :<div className={`darshan-slot-box ${compact?'darshan-small':'darshan-large'}`}>
      <PhotoSlot label={tr('नित्य दर्शन फ़ोटो स्थान','Daily darshan photo')}/>
    </div>;

  if(split){
    return <div className="darshan-split">
      <div className="darshan-split-media">{viewer}</div>
      <div className="darshan-split-content">
        <span className="eyebrow">{tr('श्रीजी के प्रतिदिन के पावन दर्शन','Sacred daily darshan of Shriji')}</span>
        <h3>{tr('नित्य दर्शन','Daily Darshan')}</h3>
        <p>{tr('चयनित तिथि के दर्शन फ़ोटो और वीडियो यहाँ प्रकाशित किए जाते हैं।','Daily darshan photos and videos for the selected date appear here.')}</p>
        <div className="darshan-date-row">
          <label htmlFor="daily-darshan-date">{tr('दिनांक चुनें','Select date')}</label>
          <input id="daily-darshan-date" type="date" aria-label="Darshan date" value={date} max={indiaDate()} onChange={e=>setDate(e.target.value)}/>
        </div>
        <div className="tabs">
          <button type="button" className={kind==='photo'?'selected':''} onClick={()=>setKind('photo')}><ImageIcon size={17}/>{tr('फोटो','Photos')}</button>
          <button type="button" className={kind==='video'?'selected':''} onClick={()=>setKind('video')}><Video size={17}/>{tr('वीडियो','Videos')}</button>
        </div>
        <p className="muted">{tr('चयनित तिथि के दर्शन फ़ोटो शीघ्र ही उपलब्ध होंगे।','Darshan photos for the selected date will be uploaded soon.')}</p>
        {action&&<div className="button-row">{action}</div>}
      </div>
    </div>;
  }

  return <div className="darshan-media">
    <div className="media-head">
      <div>
        <h3>{tr('नित्य दर्शन','Daily Darshan')}</h3>
        <p>{tr('दिनांक चुनें','Select date')}</p>
      </div>
      <input type="date" aria-label="Darshan date" value={date} max={indiaDate()} onChange={e=>setDate(e.target.value)}/>
    </div>
    <div className="tabs">
      <button type="button" className={kind==='photo'?'selected':''} onClick={()=>setKind('photo')}><ImageIcon size={17}/>{tr('फोटो','Photos')}</button>
      <button type="button" className={kind==='video'?'selected':''} onClick={()=>setKind('video')}><Video size={17}/>{tr('वीडियो','Videos')}</button>
    </div>
    {viewer}
    <p className="muted">{tr('चयनित तिथि के दर्शन फ़ोटो शीघ्र ही उपलब्ध होंगे।','Darshan photos for the selected date will be uploaded soon.')}</p>
  </div>;
}

export function Gallery({kind}:{kind:'photo'|'video'}){
  const {tr,t}=useLang();
  const [q,setQ]=useState('');
  const records=media.filter(m=>m.verified&&m.kind===kind).filter(m=>(m.title.hi+' '+m.title.en).toLowerCase().includes(q.toLowerCase()));
  return <>
    <div className="filter-row">
      <input placeholder={tr('मीडिया खोजें','Search media')} value={q} onChange={e=>setQ(e.target.value)}/>
    </div>
    {records.length?<div className="gallery-grid">
      {records.map(m=><article key={m.id}>
        {kind==='photo'?<Photo src={m.src} alt={t(m.title)}/>:<video controls src={m.src}/>}
        <h3>{t(m.title)}</h3>
      </article>)}
    </div>:<div className="empty-state">
      <ImageIcon size={40} strokeWidth={1.4}/>
      <h3>{kind==='photo'?tr('फ़ोटो गैलरी शीघ्र ही','Photo gallery coming soon'):tr('वीडियो गैलरी शीघ्र ही','Video gallery coming soon')}</h3>
      <p>{tr('मंदिर के आधिकारिक फ़ोटो एवं वीडियो शीघ्र ही यहाँ जोड़े जाएँगे।','Temple photos and videos will be added here soon.')}</p>
    </div>}
  </>;
}
