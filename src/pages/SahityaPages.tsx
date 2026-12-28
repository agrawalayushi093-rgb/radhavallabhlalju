import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowRight,Bookmark,BookOpen,Copy,ScrollText,Search,Share2,Sparkles} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {PadBookReader} from '../components/PadBookReader';
import {sahityaSubcategories,sahityaWorks,site,type SahityaSubcategory} from '../data/content';
import {hitChaurasiPads} from '../data/hitChaurasi';

export function SahityaHubPage(){
  const {t,tr}=useLang();
  useEffect(()=>{
    document.title=`${tr('हित साहित्य','Hit Sahitya')} | ${t(site.name)}`;
  },[t,tr]);

  return <main id="main" className="inner-page sahitya-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('हित साहित्य','Hit Sahitya')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('हित साहित्य','Hit Sahitya')}</h1>
      <Divider/>
      <p>{tr('श्री हित हरिवंश महाप्रभु जी एवं रसिक जनों की पावन वाणी, स्तोत्र और लीला ग्रंथों का संग्रह।','Sacred collection of vanis, stotras and leela works of Shri Hit Harivansh Mahaprabhu Ji and rasik saints.')}</p>
    </header>

    <div className="container inner-content">
      <div className="sahitya-sub-grid">
        {sahityaSubcategories.map((cat,i)=>{
          const count=sahityaWorks.filter(w=>w.subcategory===cat.slug).length;
          const Icon=i===0?ScrollText:Sparkles;
          return <Link key={cat.slug} to={cat.path} className="sahitya-sub-card">
            <span className="sahitya-sub-icon"><Icon size={34} strokeWidth={1.6}/></span>
            <span className="sahitya-badge">{count} {tr('ग्रंथ','works')}</span>
            <h2>{t(cat.title)}</h2>
            <small className="sahitya-sub-label">{t(cat.subtitle)}</small>
            <p>{t(cat.description)}</p>
            <span className="sahitya-card-cta">{tr('ग्रंथ देखें','Explore works')} <ArrowRight size={16}/></span>
          </Link>;
        })}
      </div>
    </div>
  </main>;
}

export function SahityaCategoryPage({categorySlug}:{categorySlug:SahityaSubcategory['slug']}){
  const {t,tr}=useLang();
  const [q,setQ]=useState('');
  const category=sahityaSubcategories.find(c=>c.slug===categorySlug)??sahityaSubcategories[0];
  const works=sahityaWorks.filter(w=>w.subcategory===category.slug);
  const filtered=works.filter(w=>`${w.title.hi} ${w.title.en} ${w.badge.hi} ${w.badge.en} ${w.description.hi} ${w.description.en}`.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase()));

  useEffect(()=>{
    document.title=`${t(category.title)} | ${t(site.name)}`;
  },[category,t]);

  return <main id="main" className="inner-page sahitya-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/hit-sahitya">{tr('हित साहित्य','Hit Sahitya')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{t(category.title)}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{t(category.title)}</h1>
      <Divider/>
      <p>{t(category.description)}</p>
    </header>

    <div className="container inner-content">
      <div className="filter-row">
        <Search size={19}/>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder={tr('ग्रंथ खोजें…','Search works…')} aria-label={tr('ग्रंथ खोजें','Search works')}/>
      </div>

      {filtered.length?<div className="sahitya-works-grid">
        {filtered.map(work=><article key={work.slug} className="sahitya-work-card">
          <div className="sahitya-work-top">
            <span className="sahitya-work-icon"><BookOpen size={24} strokeWidth={1.6}/></span>
            <span className="sahitya-badge">{t(work.badge)}</span>
          </div>
          <h2>{t(work.title)}</h2>
          <p>{t(work.description)}</p>
          <Link to={`/${category.slug}/${work.slug}`} className="sahitya-card-cta">
            {tr('पाठ पढ़ें','Read content')} <ArrowRight size={16}/>
          </Link>
        </article>)}
      </div>:<div className="empty-state">
        <Lotus/>
        <h3>{tr('कोई ग्रंथ नहीं मिला','No works matched')}</h3>
        <p>{tr('कृपया अन्य शब्द से खोजें।','Please try another search term.')}</p>
      </div>}
    </div>
  </main>;
}

export function SahityaWorkPage({categorySlug}:{categorySlug:SahityaSubcategory['slug']}){
  const {slug}=useParams();
  const {t,tr}=useLang();
  const category=sahityaSubcategories.find(c=>c.slug===categorySlug)??sahityaSubcategories[0];
  const work=sahityaWorks.find(w=>w.subcategory===categorySlug&&w.slug===slug);
  const [size,setSize]=useState(20);
  const [reading,setReading]=useState(false);
  const [status,setStatus]=useState('');
  const key=`${categorySlug}/${slug??''}`;
  const [saved,setSaved]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('rd-sahitya-bookmarks')??'[]');}catch{return [];}});

  useEffect(()=>{
    document.title=work?`${t(work.title)} | ${t(site.name)}`:`${tr('पृष्ठ नहीं मिला','Page not found')} | ${t(site.name)}`;
  },[work,t,tr]);

  if(!work){
    return <main id="main" className="inner-page">
      <div className="container inner-content">
        <div className="empty-state">
          <Lotus/>
          <h2>404</h2>
          <p>{tr('यह ग्रंथ उपलब्ध नहीं है।','This work is unavailable.')}</p>
          <BtnLink to={category.path}>{tr('वापस जाएँ','Go back')}</BtnLink>
        </div>
      </div>
    </main>;
  }

  const isSaved=saved.includes(key);
  function toggleBookmark(){
    const next=isSaved?saved.filter(x=>x!==key):[...saved,key];
    setSaved(next);
    try{localStorage.setItem('rd-sahitya-bookmarks',JSON.stringify(next));}catch{/* ignore storage errors */}
    setStatus(isSaved?tr('बुकमार्क हटाया गया','Bookmark removed'):tr('बुकमार्क सहेजा गया','Bookmark saved'));
  }

  return <main id="main" className="inner-page sahitya-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/hit-sahitya">{tr('हित साहित्य','Hit Sahitya')}</Link>
      <span aria-hidden="true">/</span>
      <Link to={category.path}>{t(category.title)}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{t(work.title)}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <span className="sahitya-badge sahitya-badge-banner">{t(work.badge)}</span>
      <h1>{t(work.title)}</h1>
      <Divider/>
      <p>{t(work.description)}</p>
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
            <button type="button" onClick={async()=>{try{if(navigator.share)await navigator.share({title:t(work.title),url:location.href});else await navigator.clipboard.writeText(location.href);setStatus(tr('साझा करने के लिए तैयार','Link ready to share'));}catch{setStatus(tr('साझा नहीं किया गया','Not shared'));}}}><Share2 size={17}/>{tr('साझा करें','Share')}</button>
          </div>
          <div aria-live="polite" className="reader-status">{status}</div>
        </div>

        {work.padCount?<PadBookReader work={work} totalPads={work.padCount} pads={work.slug==='hit-chaurasi'?hitChaurasiPads:undefined} fontSize={size} reading={reading}/>:<article className="book-page sahitya-book" style={{fontSize:size}}>
          <Lotus/>
          <h2>{t(work.title)}</h2>
          <span className="sahitya-badge">{t(work.badge)}</span>
          <Divider/>
          <p>{tr('इस ग्रंथ का मूल पाठ (एवं जहाँ लागू हो, सरल अर्थ सहित) मंदिर द्वारा प्रामाणिक रूप से उपलब्ध कराए जाने पर यथावत यहाँ प्रकाशित किया जाएगा।','The verified original text (and commentary where applicable) will be published here exactly as supplied by the temple.')}</p>
        </article>}
      </div>
    </div>
  </main>;
}
