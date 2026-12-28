import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowRight,Bookmark,BookOpen,Copy,Search,Share2,Sparkles,Users} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {site} from '../data/content';
import {allRasikEntries,bhaktCharitra,rasikSaints} from '../data/rasik';

export function RasikCharitraPage(){
  const {t,tr}=useLang();
  const [tab,setTab]=useState<'all'|'rasik-sant'|'bhakt-charitra'>('all');
  const [q,setQ]=useState('');

  useEffect(()=>{
    document.title=`${tr('रसिक चरित्र','Rasik Charitra')} | ${t(site.name)}`;
  },[t,tr]);

  const query=q.trim().toLocaleLowerCase();
  const matches=(hi:string,en:string,num?:number)=>
    !query||`${hi} ${en} ${num??''}`.toLocaleLowerCase().includes(query);

  const filteredSaints=rasikSaints.filter(e=>matches(e.title.hi,e.title.en));
  const filteredBhakts=bhaktCharitra.filter(e=>matches(e.title.hi,e.title.en,e.number));

  const showSaints=(tab==='all'||tab==='rasik-sant')&&filteredSaints.length>0;
  const showBhakts=(tab==='all'||tab==='bhakt-charitra')&&filteredBhakts.length>0;

  return <main id="main" className="inner-page rasik-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('रसिक चरित्र','Rasik Charitra')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('रसिक चरित्र एवं भक्त चरित्र','Rasik Charitra & Bhakt Charitra')}</h1>
      <Divider/>
      <p>{tr('श्री राधावल्लभ संप्रदाय के रसिक संतों और अनन्य भक्तजनों के पावन जीवन परिचय।','Sacred biographies of the rasik saints and devoted followers of the Radhavallabh Sampradaya.')}</p>
    </header>

    <div className="container inner-content rasik-body">
      <div className="sahitya-tabs" role="tablist" aria-label={tr('रसिक चरित्र श्रेणियाँ','Rasik Charitra categories')}>
        <button type="button" role="tab" aria-selected={tab==='all'} className={`sahitya-tab ${tab==='all'?'selected':''}`} onClick={()=>setTab('all')}>
          {tr('सभी','All')} ({allRasikEntries.length})
        </button>
        <button type="button" role="tab" aria-selected={tab==='rasik-sant'} className={`sahitya-tab ${tab==='rasik-sant'?'selected':''}`} onClick={()=>setTab('rasik-sant')}>
          {tr('हमारे रसिक संत एवं भक्तजन','Our Rasik Saints')} ({rasikSaints.length})
        </button>
        <button type="button" role="tab" aria-selected={tab==='bhakt-charitra'} className={`sahitya-tab ${tab==='bhakt-charitra'?'selected':''}`} onClick={()=>setTab('bhakt-charitra')}>
          {tr('भक्त चरित्र','Bhakt Charitra')} ({bhaktCharitra.length})
        </button>
      </div>

      <div className="filter-row">
        <Search size={19}/>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder={tr('संत या भक्त का नाम खोजें…','Search saint or devotee name…')} aria-label={tr('नाम खोजें','Search name')}/>
      </div>

      {showSaints&&<section className="rasik-section" aria-labelledby="rasik-saints-heading">
        <div className="rasik-section-head">
          <Sparkles size={22}/>
          <h2 id="rasik-saints-heading">{tr('हमारे रसिक संत एवं भक्तजन','Our Rasik Saints & Devotees')}</h2>
        </div>
        <div className="rasik-saints-grid">
          {filteredSaints.map(entry=><article key={entry.slug} className={`sahitya-work-card rasik-saint-card ${entry.proposed?'proposed':''}`}>
            <div className="sahitya-work-top">
              <span className="sahitya-work-icon"><Users size={24} strokeWidth={1.6}/></span>
              <span className="sahitya-badge">{t(entry.badge)}</span>
            </div>
            <h3>{t(entry.title)}</h3>
            <p>{entry.proposed
              ?tr('संप्रदाय के अन्य रसिक संतों के जीवन परिचय शीघ्र संकलित कर प्रकाशित किए जाएँगे।','Biographies of additional rasik saints of the tradition are planned for publication.')
              :tr('जीवन परिचय, साधना और वाणी योगदान शीघ्र ही अपडेट किया जाएगा।','Biography, sadhana and vani contribution will be updated soon.')}</p>
            <Link to={`/rasik-charitra/${entry.slug}`} className="sahitya-card-cta">
              {tr('विवरण देखें','Read biography')} <ArrowRight size={15}/>
            </Link>
          </article>)}
        </div>
      </section>}

      {showBhakts&&<section className="rasik-section" aria-labelledby="bhakt-charitra-heading">
        <div className="rasik-section-head">
          <Users size={22}/>
          <h2 id="bhakt-charitra-heading">{tr('भक्त चरित्र','Bhakt Charitra')} <small>({filteredBhakts.length})</small></h2>
        </div>
        <div className="bhakt-grid">
          {filteredBhakts.map(entry=><Link key={entry.slug} to={`/rasik-charitra/${entry.slug}`} className="bhakt-card">
            <span className="bhakt-num">{entry.number}</span>
            <span className="bhakt-name">{t(entry.title)}</span>
            <ArrowRight size={15} className="bhakt-arrow"/>
          </Link>)}
        </div>
      </section>}

      {!showSaints&&!showBhakts&&<div className="empty-state">
        <Lotus/>
        <h3>{tr('कोई नाम नहीं मिला','No entries matched')}</h3>
        <p>{tr('कृपया अन्य शब्द से खोजें।','Please try another search term.')}</p>
      </div>}
    </div>
  </main>;
}

export function RasikDetailPage(){
  const {slug}=useParams();
  const {t,tr}=useLang();
  const entry=allRasikEntries.find(e=>e.slug===slug);
  const [size,setSize]=useState(20);
  const [reading,setReading]=useState(false);
  const [status,setStatus]=useState('');
  const [saved,setSaved]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('rd-rasik-bookmarks')??'[]');}catch{return [];}});

  useEffect(()=>{
    document.title=entry?`${t(entry.title)} | ${t(site.name)}`:`${tr('पृष्ठ नहीं मिला','Page not found')} | ${t(site.name)}`;
  },[entry,t,tr]);

  if(!entry){
    return <main id="main" className="inner-page">
      <div className="container inner-content">
        <div className="empty-state">
          <Lotus/>
          <h2>404</h2>
          <p>{tr('यह जीवन परिचय उपलब्ध नहीं है।','This biography is unavailable.')}</p>
          <BtnLink to="/rasik-charitra">{tr('रसिक चरित्र पर लौटें','Back to Rasik Charitra')}</BtnLink>
        </div>
      </div>
    </main>;
  }

  const isSaved=saved.includes(entry.slug);
  function toggleBookmark(){
    const next=isSaved?saved.filter(x=>x!==entry!.slug):[...saved,entry!.slug];
    setSaved(next);
    try{localStorage.setItem('rd-rasik-bookmarks',JSON.stringify(next));}catch{/* ignore storage errors */}
    setStatus(isSaved?tr('बुकमार्क हटाया गया','Bookmark removed'):tr('बुकमार्क सहेजा गया','Bookmark saved'));
  }

  return <main id="main" className="inner-page rasik-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/rasik-charitra">{tr('रसिक चरित्र','Rasik Charitra')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{t(entry.title)}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <span className="sahitya-badge sahitya-badge-banner">{t(entry.badge)}</span>
      <h1>{t(entry.title)}</h1>
      <Divider/>
      <p>{entry.group==='rasik-sant'
        ?tr('हमारे रसिक संत एवं भक्तजन','Our Rasik Saints & Devotees')
        :tr('भक्त चरित्र संग्रह','Bhakt Charitra Collection')}</p>
    </header>

    <div className="container inner-content">
      <div className={`reader ${reading?'reading-mode':''}`}>
        <div className="reader-toolbar">
          <div>
            <button type="button" onClick={()=>setSize(s=>Math.max(16,s-2))} aria-label={tr('छोटा अक्षर','Smaller text')}>A−</button>
            <button type="button" onClick={()=>setSize(s=>Math.min(36,s+2))} aria-label={tr('बड़ा अक्षर','Larger text')}>A+</button>
            <button type="button" onClick={()=>setReading(!reading)} aria-pressed={reading}><BookOpen size={17}/>{tr('पठन मोड','Reading')}</button>
            <button type="button" onClick={toggleBookmark} aria-pressed={isSaved}><Bookmark size={17} fill={isSaved?'currentColor':'none'}/>{tr('बुकमार्क','Bookmark')}</button>
            <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setStatus(tr('लिंक कॉपी हुआ','Link copied'));}catch{setStatus(tr('कॉपी उपलब्ध नहीं','Copy unavailable'));}}}><Copy size={17}/>{tr('लिंक कॉपी','Copy link')}</button>
            <button type="button" onClick={async()=>{try{if(navigator.share)await navigator.share({title:t(entry.title),url:location.href});else await navigator.clipboard.writeText(location.href);setStatus(tr('साझा करने के लिए तैयार','Link ready to share'));}catch{setStatus(tr('साझा नहीं किया गया','Not shared'));}}}><Share2 size={17}/>{tr('साझा करें','Share')}</button>
          </div>
          <div aria-live="polite" className="reader-status">{status}</div>
        </div>

        <article className="book-page sahitya-book" style={{fontSize:size}}>
          <Lotus/>
          <h2>{t(entry.title)}</h2>
          <span className="sahitya-badge">{t(entry.badge)}</span>
          <Divider/>
          <p>{entry.proposed
            ?tr('संप्रदाय के अन्य रसिक संतों के प्रामाणिक जीवन परिचय प्रस्तावित हैं और मंदिर की स्वीकृति के बाद यहाँ प्रकाशित किए जाएँगे।','Verified biographies of additional rasik saints are planned and will be published here after temple approval.')
            :tr('इस पावन जीवन परिचय का प्रामाणिक विवरण मंदिर द्वारा उपलब्ध कराए जाने पर यथावत यहाँ प्रकाशित किया जाएगा।','The verified biography will be published here exactly as supplied by the temple.')}</p>
        </article>
      </div>
    </div>
  </main>;
}
