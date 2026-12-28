import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,ArrowRight,Clock,Copy,Share2} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {Photo} from '../components/Media';
import {blogPosts} from '../data/blogs';
import {site} from '../data/content';

export function BlogListPage(){
  const {t,tr}=useLang();

  useEffect(()=>{
    document.title=`${tr('ब्लॉग एवं लेख','Blog & Articles')} | ${t(site.name)}`;
  },[t,tr]);

  return <main id="main" className="inner-page blog-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('ब्लॉग','Blog')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('ब्लॉग एवं लेख','Blog & Articles')}</h1>
      <Divider/>
      <p>{tr('श्री राधावल्लभ परम्परा, सेवा, उत्सव, साहित्य और आध्यात्मिक विचारों पर आधारित पठनीय लेख।','Insightful articles exploring Shri Radhavallabh tradition, seva, festivals, literature and spiritual reflections.')}</p>
    </header>

    <div className="container inner-content">
      <div className="blog-grid">
        {blogPosts.map(post=><Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
          <div className="blog-card-media">
            <Photo src={post.image} alt={t(post.title)} zoomable={false}/>
            <span className="blog-cat-pill">{t(post.category)}</span>
          </div>
          <div className="blog-card-body">
            <span className="blog-meta"><Clock size={14}/>{t(post.readTime)}</span>
            <h2>{t(post.title)}</h2>
            <p>{t(post.excerpt)}</p>
            <span className="blog-card-cta">
              {tr('पूरा लेख पढ़ें','Read Article')} <ArrowRight size={16}/>
            </span>
          </div>
        </Link>)}
      </div>
    </div>
  </main>;
}

export function BlogDetailPage(){
  const {slug}=useParams();
  const {t,tr,lang}=useLang();
  const [status,setStatus]=useState('');
  const post=blogPosts.find(p=>p.slug===slug);

  useEffect(()=>{
    document.title=post?`${t(post.title)} | ${t(site.name)}`:`${tr('लेख नहीं मिला','Article not found')} | ${t(site.name)}`;
  },[post,t,tr]);

  if(!post){
    return <main id="main" className="inner-page">
      <div className="container inner-content">
        <div className="empty-state">
          <Lotus/>
          <h2>404</h2>
          <p>{tr('यह लेख उपलब्ध नहीं है।','This article could not be found.')}</p>
          <BtnLink to="/blog">{tr('सभी लेख देखें','All Articles')}</BtnLink>
        </div>
      </div>
    </main>;
  }

  const others=blogPosts.filter(p=>p.slug!==post.slug).slice(0,3);

  return <main id="main" className="inner-page blog-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <Link to="/blog">{tr('ब्लॉग','Blog')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{t(post.title)}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <span className="sahitya-badge sahitya-badge-banner">{t(post.category)}</span>
      <h1>{t(post.title)}</h1>
      <Divider/>
      <p className="blog-banner-meta"><Clock size={15}/>{t(post.readTime)}</p>
    </header>

    <div className="container inner-content">
      <article className="blog-article">
        <div className="blog-article-hero">
          <Photo src={post.image} alt={t(post.title)} zoomable={false}/>
        </div>

        <div className="blog-article-toolbar">
          <Link to="/blog" className="blog-back-link"><ArrowLeft size={16}/>{tr('सभी लेख','All Articles')}</Link>
          <div className="blog-share-actions">
            <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setStatus(tr('लिंक कॉपी हुआ','Link copied'));}catch{setStatus(tr('कॉपी उपलब्ध नहीं','Copy unavailable'));}}}><Copy size={15}/>{tr('लिंक कॉपी','Copy link')}</button>
            <button type="button" onClick={async()=>{try{if(navigator.share)await navigator.share({title:t(post.title),url:location.href});else await navigator.clipboard.writeText(location.href);setStatus(tr('साझा करने के लिए तैयार','Ready to share'));}catch{setStatus(tr('साझा नहीं किया गया','Not shared'));}}}><Share2 size={15}/>{tr('साझा करें','Share')}</button>
          </div>
        </div>
        {status&&<p className="blog-status" aria-live="polite">{status}</p>}

        <div className="blog-article-content">
          {post.body[lang].map((para,i)=><p key={i}>{para}</p>)}
        </div>

        {post.cta&&<div className="blog-article-cta">
          <BtnLink to={post.cta.to}>{t(post.cta.label)}<ArrowRight size={17}/></BtnLink>
        </div>}
      </article>

      <section className="blog-more-section">
        <h2 className="blog-more-title">{tr('अन्य लेख','More Articles')}</h2>
        <div className="blog-grid">
          {others.map(item=><Link key={item.slug} to={`/blog/${item.slug}`} className="blog-card">
            <div className="blog-card-media">
              <Photo src={item.image} alt={t(item.title)} zoomable={false}/>
              <span className="blog-cat-pill">{t(item.category)}</span>
            </div>
            <div className="blog-card-body">
              <span className="blog-meta"><Clock size={14}/>{t(item.readTime)}</span>
              <h3>{t(item.title)}</h3>
              <p>{t(item.excerpt)}</p>
              <span className="blog-card-cta">
                {tr('पूरा लेख पढ़ें','Read Article')} <ArrowRight size={16}/>
              </span>
            </div>
          </Link>)}
        </div>
      </section>
    </div>
  </main>;
}
