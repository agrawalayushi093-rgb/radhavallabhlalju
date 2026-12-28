import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,ArrowRight,Bookmark,BookOpen,CalendarDays,Copy,Search,Share2} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {site} from '../data/content';
import {allUtsavPads,utsavCategories} from '../data/utsavPads';

const countPads=(groups:typeof utsavCategories[number]['groups'])=>
  groups.reduce((sum,g)=>sum+g.pads.length,0);

export function UtsavPadsPage(){
  const {t,tr,lang}=useLang();
  const [q,setQ]=useState('');

  useEffect(()=>{
    document.title=`${tr('उत्सव के पद','Festival Pads')} | ${t(site.name)}`;
  },[t,tr]);

  const query=q.trim().toLocaleLowerCase();
  const visible=utsavCategories.filter(cat=>{
    if(!query)return true;
    if(`${cat.title} ${cat.enTitle}`.toLocaleLowerCase().includes(query))return true;
    return cat.groups.some(g=>
      (g.title??'').toLocaleLowerCase().includes(query)||
      g.pads.some(p=>p.title.toLocaleLowerCase().includes(query))
    );
  });

  return <main id="main" className="inner-page utsav-pad-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/pad">{tr('पदावली','Padavali')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('उत्सव के पद','Festival Pads')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('उत्सव के पद','Festival Pads')}</h1>
      <Divider/>
      <p>{tr(`${utsavCategories.length} उत्सव श्रेणियाँ · किसी उत्सव पर क्लिक कर उसके पद देखें`,`${utsavCategories.length} festival categories · Select a festival to view its pads`)}</p>
    </header>

    <div className="container inner-content utsav-pad-body">
      <div className="filter-row">
        <Search size={19}/>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder={tr('उत्सव या पद खोजें…','Search festival or pad…')} aria-label={tr('उत्सव या पद खोजें','Search festival or pad')}/>
      </div>

      {visible.length?<div className="sahitya-works-grid">
        {visible.map(cat=>{
          const count=countPads(cat.groups);
          return <Link key={cat.id} to={`/pad/utsav-pad/festival/${cat.id}`} className="sahitya-work-card utsav-festival-card">
            <div className="sahitya-work-top">
              <span className="bhakt-num">{cat.number}</span>
              <span className="sahitya-badge">
                {count>0?`${count} ${tr('पद','pads')}`:tr('प्रतीक्षित','Pending')}
              </span>
            </div>
            <h2>{lang==='hi'?cat.title:cat.enTitle}</h2>
            {lang==='en'&&<p className="utsav-hi-sub">{cat.title}</p>}
            <span className="sahitya-card-cta">
              <CalendarDays size={15}/> {count>0?tr('पद देखें','View pads'):tr('विवरण देखें','View details')} <ArrowRight size={15}/>
            </span>
          </Link>;
        })}
      </div>:<div className="empty-state">
        <Lotus/>
        <h3>{tr('कोई उत्सव नहीं मिला','No festivals matched')}</h3>
        <p>{tr('कृपया अन्य शब्द से खोजें।','Please try another search term.')}</p>
      </div>}
    </div>
  </main>;
}

export function UtsavFestivalPage(){
  const {festivalId}=useParams();
  const {t,tr,lang}=useLang();
  const [q,setQ]=useState('');
  const cat=utsavCategories.find(c=>c.id===festivalId);

  useEffect(()=>{
    document.title=cat?`${lang==='hi'?cat.title:cat.enTitle} | ${t(site.name)}`:`${tr('पृष्ठ नहीं मिला','Page not found')} | ${t(site.name)}`;
  },[cat,lang,t,tr]);

  if(!cat){
    return <main id="main" className="inner-page">
      <div className="container inner-content">
        <div className="empty-state">
          <Lotus/>
          <h2>404</h2>
          <p>{tr('यह उत्सव श्रेणी उपलब्ध नहीं है।','This festival category is unavailable.')}</p>
          <BtnLink to="/pad/utsav-pad">{tr('उत्सव के पद पर लौटें','Back to Festival Pads')}</BtnLink>
        </div>
      </div>
    </main>;
  }

  const query=q.trim().toLocaleLowerCase();
  const filteredGroups=cat.groups
    .map(g=>{
      if(!query)return g;
      if((g.title??'').toLocaleLowerCase().includes(query))return g;
      return {...g,pads:g.pads.filter(p=>p.title.toLocaleLowerCase().includes(query))};
    })
    .filter(g=>g.pads.length>0);

  const count=countPads(cat.groups);

  return <main id="main" className="inner-page utsav-pad-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/pad">{tr('पदावली','Padavali')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/pad/utsav-pad">{tr('उत्सव के पद','Festival Pads')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{lang==='hi'?cat.title:cat.enTitle}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <span className="sahitya-badge sahitya-badge-banner">
        {count>0?`${count} ${tr('पद','pads')}`:tr('प्रतीक्षित','Pending')}
      </span>
      <h1>{cat.title}</h1>
      <Divider/>
      {lang==='en'&&<p>{cat.enTitle}</p>}
    </header>

    <div className="container inner-content utsav-pad-body">
      <div className="utsav-top-actions">
        <Link to="/pad/utsav-pad" className="reader-back-btn"><ArrowLeft size={16}/>{tr('सभी उत्सव','All Festivals')}</Link>
        {count>0&&<div className="filter-row utsav-inline-search">
          <Search size={18}/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder={tr('पद खोजें…','Search pads…')} aria-label={tr('पद खोजें','Search pads')}/>
        </div>}
      </div>

      {cat.groups.length===0?<div className="empty-state">
        <Lotus/>
        <h3>{tr('प्रामाणिक पद प्रतीक्षित','Verified pads pending')}</h3>
        <p>{tr('इस उत्सव के पद मंदिर द्वारा सत्यापित विवरण प्राप्त होने पर यहाँ जोड़े जाएँगे।','Pads for this festival will be added here once verified content is provided by the temple.')}</p>
      </div>:filteredGroups.length>0?<div className="utsav-cat-card utsav-detail-card">
        <div className="utsav-cat-content">
          {filteredGroups.map((g,gi)=><div key={gi} className="utsav-subgroup">
            {g.title&&<h2 className="utsav-subgroup-title">{g.title}</h2>}
            <div className="utsav-pads-grid">
              {g.pads.map(p=><Link key={p.slug} to={`/pad/utsav-pad/${p.slug}`} className="utsav-pad-row">
                {p.number!==undefined?<span className="utsav-pad-num">{p.number}</span>:<span className="utsav-pad-dot" aria-hidden="true"/>}
                <span className="utsav-pad-title">{p.title}</span>
                <ArrowRight size={15} className="bhakt-arrow"/>
              </Link>)}
            </div>
          </div>)}
        </div>
      </div>:<div className="empty-state">
        <Lotus/>
        <h3>{tr('कोई पद नहीं मिला','No pads matched')}</h3>
        <p>{tr('कृपया अन्य शब्द से खोजें।','Please try another search term.')}</p>
      </div>}
    </div>
  </main>;
}

export function UtsavPadReaderPage(){
  const {padSlug}=useParams();
  const {t,tr,lang}=useLang();
  const pad=allUtsavPads.find(p=>p.slug===padSlug);
  const [size,setSize]=useState(20);
  const [reading,setReading]=useState(false);
  const [status,setStatus]=useState('');
  const [saved,setSaved]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('rd-utsav-pad-bookmarks')??'[]');}catch{return [];}});

  useEffect(()=>{
    document.title=pad?`${pad.title} | ${t(site.name)}`:`${tr('पृष्ठ नहीं मिला','Page not found')} | ${t(site.name)}`;
  },[pad,t,tr]);

  if(!pad){
    return <main id="main" className="inner-page">
      <div className="container inner-content">
        <div className="empty-state">
          <Lotus/>
          <h2>404</h2>
          <p>{tr('यह पद उपलब्ध नहीं है।','This pad is unavailable.')}</p>
          <BtnLink to="/pad/utsav-pad">{tr('उत्सव के पद पर लौटें','Back to Festival Pads')}</BtnLink>
        </div>
      </div>
    </main>;
  }

  const backPath=`/pad/utsav-pad/festival/${pad.categoryId}`;
  const isSaved=saved.includes(pad.slug);
  function toggleBookmark(){
    const next=isSaved?saved.filter(x=>x!==pad!.slug):[...saved,pad!.slug];
    setSaved(next);
    try{localStorage.setItem('rd-utsav-pad-bookmarks',JSON.stringify(next));}catch{/* ignore storage errors */}
    setStatus(isSaved?tr('बुकमार्क हटाया गया','Bookmark removed'):tr('बुकमार्क सहेजा गया','Bookmark saved'));
  }

  return <main id="main" className="inner-page utsav-pad-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/pad/utsav-pad">{tr('उत्सव के पद','Festival Pads')}</Link>
      <span aria-hidden="true">/</span>
      <Link to={backPath}>{lang==='hi'?pad.categoryTitle:pad.categoryEnTitle}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{pad.title}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <span className="sahitya-badge sahitya-badge-banner">
        {lang==='hi'?pad.categoryTitle:pad.categoryEnTitle}{pad.subgroupTitle?` · ${pad.subgroupTitle}`:''}
      </span>
      <h1>{pad.title}</h1>
      <Divider/>
    </header>

    <div className="container inner-content">
      <div className={`reader ${reading?'reading-mode':''}`}>
        <div className="reader-toolbar">
          <div>
            <Link to={backPath} className="reader-back-btn"><ArrowLeft size={16}/>{lang==='hi'?pad.categoryTitle:pad.categoryEnTitle}</Link>
            <button type="button" onClick={()=>setSize(s=>Math.max(16,s-2))} aria-label={tr('छोटा अक्षर','Smaller text')}>A−</button>
            <button type="button" onClick={()=>setSize(s=>Math.min(36,s+2))} aria-label={tr('बड़ा अक्षर','Larger text')}>A+</button>
            <button type="button" onClick={()=>setReading(!reading)} aria-pressed={reading}><BookOpen size={17}/>{tr('पठन मोड','Reading')}</button>
            <button type="button" onClick={toggleBookmark} aria-pressed={isSaved}><Bookmark size={17} fill={isSaved?'currentColor':'none'}/>{tr('बुकमार्क','Bookmark')}</button>
            <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setStatus(tr('लिंक कॉपी हुआ','Link copied'));}catch{setStatus(tr('कॉपी उपलब्ध नहीं','Copy unavailable'));}}}><Copy size={17}/>{tr('लिंक कॉपी','Copy link')}</button>
            <button type="button" onClick={async()=>{try{if(navigator.share)await navigator.share({title:pad.title,url:location.href});else await navigator.clipboard.writeText(location.href);setStatus(tr('साझा करने के लिए तैयार','Link ready to share'));}catch{setStatus(tr('साझा नहीं किया गया','Not shared'));}}}><Share2 size={17}/>{tr('साझा करें','Share')}</button>
          </div>
          <div aria-live="polite" className="reader-status">{status}</div>
        </div>

        <article className="book-page sahitya-book" style={{fontSize:size}}>
          <Lotus/>
          <h2>{pad.title}</h2>
          <Divider/>
          <p>{tr('इस पद का मूल पाठ मंदिर द्वारा प्रामाणिक रूप से उपलब्ध कराए जाने पर यथावत यहाँ प्रकाशित किया जाएगा।','The verified original text of this pad will be published here exactly as supplied by the temple.')}</p>
        </article>
      </div>
    </div>
  </main>;
}
