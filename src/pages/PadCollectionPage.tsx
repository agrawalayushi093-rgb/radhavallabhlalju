import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,ArrowRight,Bookmark,BookOpen,CalendarDays,Clock,Copy,Flame,ScrollText,Search,Share2} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {site} from '../data/content';
import {padCollections,type PadCollectionKey} from '../data/padCollections';
import {utsavCategories} from '../data/utsavPads';

export function PadHubPage(){
  const {t,tr}=useLang();
  useEffect(()=>{
    document.title=`${tr('पदावली','Padavali')} | ${t(site.name)}`;
  },[t,tr]);

  const cards=[
    {to:'/pad/ashtayam-seva',Icon:Clock,badge:`${padCollections.ashtayam.groups.reduce((s,g)=>s+g.items.length,0)} ${tr('सेवा पद','seva pads')}`,title:tr('अष्टयाम सेवा पद्धति','Ashtayam Seva'),desc:tr('मंगल समय से शयन समय तक नित्य अष्टयाम सेवा, भोग एवं आरती पद।','Daily Ashtayam seva, bhog and aarti pads from Mangal Samay to Shayan Samay.')},
    {to:'/pad/mangalacharan',Icon:Flame,badge:`${padCollections.mangalacharan.groups.reduce((s,g)=>s+g.items.length,0)} ${tr('पाठ','sections')}`,title:tr('मंगलाचरण एवं वन्दना','Mangalacharan & Vandana'),desc:tr('श्रीहित मंगलगान, मंगलाचरण एवं आचार्य, इष्ट, गुरु तथा सेवक वन्दना।','Shri Hit Mangalgaan, Mangalacharan and devotional invocations.')},
    {to:'/pad/namavali',Icon:ScrollText,badge:`${padCollections.namavali.groups.reduce((s,g)=>s+g.items.length,0)} ${tr('पाठ','sections')}`,title:tr('नामावली','Namavali'),desc:tr('श्रीजी, श्रीवृन्दावनधाम, भक्त, रसिक एवं सखियों की नामावलियाँ।','Sacred Namavalis of Shriji, Vrindavan Dham, bhakts, rasiks and sakhis.')},
    {to:'/pad/stotravali',Icon:BookOpen,badge:`${padCollections.stotravali.groups.reduce((s,g)=>s+g.items.length,0)} ${tr('पाठ','works')}`,title:tr('स्तोत्रावली','Stotravali'),desc:tr('गोपाल सहस्रनाम, राधा कृपा कटाक्ष, अष्टक एवं गोपी गीत।','Gopal Sahasranam, Radha Kripa Kataksha, Ashtaks and Gopi Geet.')},
    {to:'/pad/utsav-pad',Icon:CalendarDays,badge:`${utsavCategories.length} ${tr('उत्सव','festivals')}`,title:tr('उत्सव के पद','Festival Pads'),desc:tr('श्रीहितोत्सव, राधाष्टमी, झूलन, खिचड़ी, रास एवं अन्य उत्सवों के पद।','Festival pads for Hitotsav, Radhashtami, Jhulan, Khichdi, Raas and more.')},
  ];

  return <main id="main" className="inner-page sahitya-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('पदावली','Padavali')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('पदावली','Padavali')}</h1>
      <Divider/>
      <p>{tr('अष्टयाम सेवा पद्धति, मंगलाचरण, नामावली, स्तोत्रावली एवं उत्सव के पदों का पावन संग्रह।','Sacred collection of Ashtayam Seva, Mangalacharan, Namavali, Stotravali and Festival Pads.')}</p>
    </header>

    <div className="container inner-content">
      <div className="sahitya-works-grid pad-hub-grid">
        {cards.map(({to,Icon,badge,title,desc})=><Link key={to} to={to} className="sahitya-work-card pad-hub-card">
          <div className="sahitya-work-top">
            <span className="sahitya-work-icon"><Icon size={26} strokeWidth={1.6}/></span>
            <span className="sahitya-badge">{badge}</span>
          </div>
          <h2>{title}</h2>
          <p>{desc}</p>
          <span className="sahitya-card-cta">{tr('खोलें','Explore')} <ArrowRight size={15}/></span>
        </Link>)}
      </div>
    </div>
  </main>;
}

export function PadCollectionPage({collectionKey}:{collectionKey:PadCollectionKey}){
  const {t,tr}=useLang();
  const [groupFilter,setGroupFilter]=useState('all');
  const [q,setQ]=useState('');
  const col=padCollections[collectionKey];

  useEffect(()=>{
    document.title=`${t(col.title)} | ${t(site.name)}`;
  },[col,t]);

  const query=q.trim().toLocaleLowerCase();
  const visibleGroups=col.groups
    .filter(g=>groupFilter==='all'||g.id===groupFilter)
    .map(g=>({
      ...g,
      items:query
        ?g.items.filter(item=>`${item.title.hi} ${item.title.en} ${item.badge?.hi??''} ${item.badge?.en??''} ${item.description.hi} ${item.description.en}`.toLocaleLowerCase().includes(query))
        :g.items,
    }))
    .filter(g=>g.items.length>0);

  return <main id="main" className="inner-page sahitya-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span>{tr('पदावली','Padavali')}</span>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{t(col.title)}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{t(col.title)}</h1>
      <Divider/>
      <p>{t(col.description)}</p>
    </header>

    <div className="container inner-content rasik-body">
      {col.groups.length>1&&<div className="sahitya-tabs" role="tablist" aria-label={t(col.title)}>
        <button type="button" role="tab" aria-selected={groupFilter==='all'} className={`sahitya-tab ${groupFilter==='all'?'selected':''}`} onClick={()=>setGroupFilter('all')}>
          {tr('सभी','All')}
        </button>
        {col.groups.map(g=><button key={g.id} type="button" role="tab" aria-selected={groupFilter===g.id} className={`sahitya-tab ${groupFilter===g.id?'selected':''}`} onClick={()=>setGroupFilter(g.id)}>
          {t(g.title)}
        </button>)}
      </div>}

      <div className="filter-row">
        <Search size={19}/>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder={tr('खोजें…','Search…')} aria-label={tr('खोजें','Search')}/>
      </div>

      {visibleGroups.length?visibleGroups.map(g=><section key={g.id} className="rasik-section" aria-label={t(g.title)}>
        {!g.hideHeading&&<div className="rasik-section-head">
          <BookOpen size={20}/>
          <h2>{t(g.title)}</h2>
        </div>}
        <div className="sahitya-works-grid">
          {g.items.map(item=><article key={item.slug} className="sahitya-work-card">
            <div className="sahitya-work-top">
              <span className="sahitya-work-icon"><BookOpen size={24} strokeWidth={1.6}/></span>
              {item.badge&&<span className="sahitya-badge">{t(item.badge)}</span>}
            </div>
            <h3>{t(item.title)}</h3>
            <p>{t(item.description)}</p>
            <Link to={`${col.path}/${item.slug}`} className="sahitya-card-cta">
              {tr('पाठ पढ़ें','Read content')} <ArrowRight size={15}/>
            </Link>
          </article>)}
        </div>
      </section>):<div className="empty-state">
        <Lotus/>
        <h3>{tr('कोई सामग्री नहीं मिली','No items matched')}</h3>
        <p>{tr('कृपया अन्य शब्द से खोजें।','Please try another search term.')}</p>
      </div>}
    </div>
  </main>;
}

export function PadCollectionReaderPage({collectionKey}:{collectionKey:PadCollectionKey}){
  const {itemSlug}=useParams();
  const {t,tr}=useLang();
  const col=padCollections[collectionKey];
  const group=col.groups.find(g=>g.items.some(i=>i.slug===itemSlug));
  const item=group?.items.find(i=>i.slug===itemSlug);
  const [size,setSize]=useState(20);
  const [reading,setReading]=useState(false);
  const [status,setStatus]=useState('');
  const key=`${collectionKey}/${itemSlug??''}`;
  const [saved,setSaved]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('rd-pad-col-bookmarks')??'[]');}catch{return [];}});

  useEffect(()=>{
    document.title=item?`${t(item.title)} | ${t(site.name)}`:`${tr('पृष्ठ नहीं मिला','Page not found')} | ${t(site.name)}`;
  },[item,t,tr]);

  if(!item||!group){
    return <main id="main" className="inner-page">
      <div className="container inner-content">
        <div className="empty-state">
          <Lotus/>
          <h2>404</h2>
          <p>{tr('यह पाठ उपलब्ध नहीं है।','This content is unavailable.')}</p>
          <BtnLink to={col.path}>{tr('वापस जाएँ','Go back')}</BtnLink>
        </div>
      </div>
    </main>;
  }

  const isSaved=saved.includes(key);
  function toggleBookmark(){
    const next=isSaved?saved.filter(x=>x!==key):[...saved,key];
    setSaved(next);
    try{localStorage.setItem('rd-pad-col-bookmarks',JSON.stringify(next));}catch{/* ignore storage errors */}
    setStatus(isSaved?tr('बुकमार्क हटाया गया','Bookmark removed'):tr('बुकमार्क सहेजा गया','Bookmark saved'));
  }

  return <main id="main" className="inner-page sahitya-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to={col.path}>{t(col.title)}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{t(item.title)}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      {item.badge&&<span className="sahitya-badge sahitya-badge-banner">{t(item.badge)}</span>}
      <h1>{t(item.title)}</h1>
      <Divider/>
      <p>{t(group.title)}</p>
    </header>

    <div className="container inner-content">
      <div className={`reader ${reading?'reading-mode':''}`}>
        <div className="reader-toolbar">
          <div>
            <Link to={col.path} className="reader-back-btn"><ArrowLeft size={16}/>{t(col.title)}</Link>
            <button type="button" onClick={()=>setSize(s=>Math.max(16,s-2))} aria-label={tr('छोटा अक्षर','Smaller text')}>A−</button>
            <button type="button" onClick={()=>setSize(s=>Math.min(36,s+2))} aria-label={tr('बड़ा अक्षर','Larger text')}>A+</button>
            <button type="button" onClick={()=>setReading(!reading)} aria-pressed={reading}><BookOpen size={17}/>{tr('पठन मोड','Reading')}</button>
            <button type="button" onClick={toggleBookmark} aria-pressed={isSaved}><Bookmark size={17} fill={isSaved?'currentColor':'none'}/>{tr('बुकमार्क','Bookmark')}</button>
            <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setStatus(tr('लिंक कॉपी हुआ','Link copied'));}catch{setStatus(tr('कॉपी उपलब्ध नहीं','Copy unavailable'));}}}><Copy size={17}/>{tr('लिंक कॉपी','Copy link')}</button>
            <button type="button" onClick={async()=>{try{if(navigator.share)await navigator.share({title:t(item.title),url:location.href});else await navigator.clipboard.writeText(location.href);setStatus(tr('साझा करने के लिए तैयार','Link ready to share'));}catch{setStatus(tr('साझा नहीं किया गया','Not shared'));}}}><Share2 size={17}/>{tr('साझा करें','Share')}</button>
          </div>
          <div aria-live="polite" className="reader-status">{status}</div>
        </div>

        <article className="book-page sahitya-book" style={{fontSize:size}}>
          <Lotus/>
          <h2>{t(item.title)}</h2>
          {item.badge&&<span className="sahitya-badge">{t(item.badge)}</span>}
          <Divider/>
          <p>{tr('इस पाठ की प्रामाणिक मूल सामग्री (एवं जहाँ लागू हो, सरल अर्थ सहित) मंदिर द्वारा उपलब्ध कराए जाने पर यथावत यहाँ प्रकाशित की जाएगी।','The verified original text (and meaning where applicable) will be published here exactly as supplied by the temple.')}</p>
        </article>
      </div>
    </div>
  </main>;
}
