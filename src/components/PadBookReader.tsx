import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {BookOpen,ChevronLeft,ChevronRight,List,X} from 'lucide-react';
import {useLang} from './Language';
import {Divider,Lotus} from './Ornaments';
import type {SahityaWork} from '../data/content';
import type {PadVerse} from '../data/hitChaurasi';
import {transliterateToEnglish} from '../utils/transliterate';

const HI_DIGITS=['०','१','२','३','४','५','६','७','८','९'];
const toDevanagari=(n:number)=>String(n).replace(/\d/g,d=>HI_DIGITS[Number(d)]);

type Props={
  work:SahityaWork;
  totalPads:number;
  pads?:PadVerse[];
  fontSize:number;
  reading:boolean;
};

export function PadBookReader({work,totalPads,pads,fontSize,reading}:Props){
  const {t,tr,lang}=useLang();
  const reduceMotion=useReducedMotion();
  const [searchParams,setSearchParams]=useSearchParams();
  const listRef=useRef<HTMLDivElement>(null);

  const [page,setPage]=useState(()=>{
    const raw=Number(searchParams.get('pad'));
    return Number.isInteger(raw)&&raw>=1&&raw<=totalPads?raw:1;
  });
  const [direction,setDirection]=useState<1|-1>(1);
  const [drawerOpen,setDrawerOpen]=useState(false);
  const [showOriginalInEn,setShowOriginalInEn]=useState(false);

  const padNumbers=useMemo(()=>Array.from({length:totalPads},(_,i)=>i+1),[totalPads]);

  const goToPad=useCallback((next:number)=>{
    const clamped=Math.max(1,Math.min(totalPads,next));
    if(clamped===page)return;
    setDirection(clamped>page?1:-1);
    setPage(clamped);
    setDrawerOpen(false);
    setSearchParams(prev=>{
      const copy=new URLSearchParams(prev);
      copy.set('pad',String(clamped));
      return copy;
    },{replace:true});
  },[page,totalPads,setSearchParams]);

  // Keep active pad visible in the sidebar index
  useEffect(()=>{
    const el=listRef.current?.querySelector<HTMLButtonElement>(`[data-pad-btn="${page}"]`);
    el?.scrollIntoView({block:'nearest',behavior:reduceMotion?'auto':'smooth'});
  },[page,reduceMotion]);

  // Keyboard arrow navigation
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      const tag=(e.target as HTMLElement|null)?.tagName;
      if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
      if(e.key==='ArrowRight'&&page<totalPads){e.preventDefault();goToPad(page+1);}
      if(e.key==='ArrowLeft'&&page>1){e.preventDefault();goToPad(page-1);}
    };
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[page,totalPads,goToPad]);

  const fmtNum=(n:number)=>lang==='hi'?toDevanagari(n):String(n);
  const progressPct=Math.round((page/totalPads)*100);
  const padMap=useMemo(()=>new Map((pads??[]).map(p=>[p.number,p])),[pads]);
  const currentPad=padMap.get(page);

  const pageVariants={
    enter:(dir:1|-1)=>reduceMotion
      ?{opacity:0}
      :{
        opacity:0.25,
        rotateY:dir===1?52:-52,
        scale:0.97,
        transformOrigin:dir===1?'left center':'right center',
        boxShadow:dir===1?'-24px 0 38px rgba(21,35,80,0.22)':'24px 0 38px rgba(21,35,80,0.22)',
      },
    center:{
      opacity:1,
      rotateY:0,
      scale:1,
      boxShadow:'0 16px 38px rgba(94,65,21,0.16)',
      transition:{duration:reduceMotion?0.18:0.62,ease:[0.22,0.82,0.32,1] as [number,number,number,number]},
    },
    exit:(dir:1|-1)=>reduceMotion
      ?{opacity:0,transition:{duration:0.14}}
      :{
        opacity:0,
        rotateY:dir===1?-88:88,
        scale:0.96,
        transformOrigin:dir===1?'left center':'right center',
        boxShadow:dir===1?'24px 0 44px rgba(21,35,80,0.28)':'-24px 0 44px rgba(21,35,80,0.28)',
        transition:{duration:0.52,ease:[0.42,0,0.68,0.9] as [number,number,number,number]},
      },
  };

  return <div className={`pothi-layout ${reading?'is-reading':''}`}>
    {/* Mobile index toggle */}
    <div className="pothi-mobile-bar">
      <button type="button" className="pothi-toggle-btn" onClick={()=>setDrawerOpen(v=>!v)} aria-expanded={drawerOpen}>
        {drawerOpen?<X size={18}/>:<List size={18}/>}
        <span>{tr(`पद सूची (${fmtNum(1)}–${fmtNum(totalPads)})`,`Pad Index (1–${totalPads})`)}</span>
      </button>
      <span className="pothi-mobile-indicator">{tr(`पद ${fmtNum(page)} / ${fmtNum(totalPads)}`,`Pad ${page} / ${totalPads}`)}</span>
    </div>

    {/* Side index panel */}
    <aside className={`pothi-sidebar ${drawerOpen?'open':''}`} aria-label={tr('पद सूची','Pad index')}>
      <div className="pothi-sidebar-head">
        <span className="pothi-sidebar-title"><BookOpen size={17}/>{tr('पद सूची','Pad Index')}</span>
        <span className="pothi-sidebar-count">{fmtNum(totalPads)} {tr('पद','Pads')}</span>
      </div>
      <div className="pothi-progress-track" aria-hidden="true">
        <div className="pothi-progress-fill" style={{width:`${progressPct}%`}}/>
      </div>
      <div className="pothi-pad-list" ref={listRef}>
        {padNumbers.map(num=>{
          const rawFirst=padMap.get(num)?.text.split('\n')[0]?.trim();
          const firstLine=rawFirst?(lang==='en'?transliterateToEnglish(rawFirst):rawFirst):undefined;
          return <button
            key={num}
            type="button"
            data-pad-btn={num}
            onClick={()=>goToPad(num)}
            className={`pothi-pad-btn ${page===num?'active':''}`}
            aria-current={page===num?'page':undefined}
            title={firstLine}
          >
            <span className="pothi-pad-num">{fmtNum(num)}</span>
            <span className="pothi-pad-label">{tr(`पद ${fmtNum(num)}`,`Pad ${num}`)}</span>
          </button>;
        })}
      </div>
    </aside>

    {/* 3D Pothi book stage */}
    <div className="pothi-stage-wrap">
      <div className="pothi-book-deck">
        <div className="pothi-page-stack" aria-hidden="true"/>
        <div className="pothi-perspective">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.article
              key={page}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="pothi-sheet"
              style={{fontSize}}
            >
              <div className="pothi-sheet-fold" aria-hidden="true"/>
              <div className="pothi-sheet-inner">
                <header className="pothi-sheet-header">
                  <span className="pothi-granth-name">{t(work.title)}</span>
                  <span className="pothi-page-chip">
                    {tr(`पद ${fmtNum(page)} / ${fmtNum(totalPads)}`,`Pad ${page} / ${totalPads}`)}
                  </span>
                </header>

                <div className="pothi-sheet-body">
                  <Lotus/>
                  <h2 className="pothi-pad-heading">{tr(`पद ${fmtNum(page)}`,`Pad ${page}`)}</h2>
                  <Divider/>
                  {currentPad?<>
                    {lang==='en'&&<button type="button" className="pothi-script-toggle" onClick={()=>setShowOriginalInEn(v=>!v)}>
                      {showOriginalInEn?'Show in English Script':'View Original (Devanagari)'}
                    </button>}
                    <div className="pothi-verse-text" lang={lang==='en'&&!showOriginalInEn?'en':'hi'}>
                      {lang==='en'&&!showOriginalInEn?transliterateToEnglish(currentPad.text):currentPad.text}
                    </div>
                  </>:<p className="pothi-placeholder-copy">
                    {tr(
                      `${t(work.title)} के पद ${fmtNum(page)} का प्रामाणिक मूल ब्रजभाषा पाठ (एवं सरल भावार्थ) मंदिर द्वारा उपलब्ध कराए जाने पर यथावत इस पृष्ठ पर प्रकाशित किया जाएगा।`,
                      `The verified original Brajbhasha verse (and meaning) for Pad ${page} of ${t(work.title)} will be published on this page once supplied by the temple.`
                    )}
                  </p>}
                </div>

                <footer className="pothi-sheet-footer">
                  <span className="pothi-mantra">{tr('श्री राधावल्लभ श्री हरिवंश','Shri Radhavallabh Shri Harivansh')}</span>
                  <span className="pothi-folio">{fmtNum(page)}</span>
                </footer>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom flip controls */}
      <nav className="pothi-nav" aria-label={tr('पृष्ठ परिवर्तन','Page navigation')}>
        <button
          type="button"
          className="pothi-nav-btn"
          onClick={()=>goToPad(page-1)}
          disabled={page<=1}
        >
          <ChevronLeft size={19}/>
          <span>{tr('पिछला पद','Previous')}</span>
        </button>

        <div className="pothi-nav-center">
          <strong>{tr(`पद ${fmtNum(page)} / ${fmtNum(totalPads)}`,`Pad ${page} / ${totalPads}`)}</strong>
          <small>{tr('← → कुंजी से भी पृष्ठ पलटें','Tip: Use ← → keys to flip pages')}</small>
        </div>

        <button
          type="button"
          className="pothi-nav-btn primary"
          onClick={()=>goToPad(page+1)}
          disabled={page>=totalPads}
        >
          <span>{tr('अगला पद','Next')}</span>
          <ChevronRight size={19}/>
        </button>
      </nav>
    </div>
  </div>;
}
