import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,BookOpen,CalendarDays,Clock,Eye,Flame,Heart,MapPin,Sparkles} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Jharokha,Lotus,Placeholder} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {Photo} from '../components/Media';
import {entryPath,imgs,intros,pending,site} from '../data/content';

function setMeta(name:string,content:string,attr:'name'|'property'='name'){
  let el=document.querySelector(`meta[${attr}="${name}"]`);
  if(!el){
    el=document.createElement('meta');
    el.setAttribute(attr,name);
    document.head.appendChild(el);
  }
  el.setAttribute('content',content);
}

export function IntroductionPage(){
  const {lang,t,tr}=useLang();

  const seoTitle=lang==='hi'
    ?'जय जय परिचय — श्री राधावल्लभ लाल जी मंदिर, वृन्दावन | श्री हित हरिवंश महाप्रभु एवं संप्रदाय'
    :'About Jai Jai — Shri Radhavallabh Lal Ji Mandir, Vrindavan | Hit Harivansh & Sampradaya';
  const seoDesc=lang==='hi'
    ?'श्री राधावल्लभ लाल जी मंदिर, वृन्दावन का संपूर्ण परिचय — गोस्वामी श्री हित हरिवंश महाप्रभु जी, ठाकुर श्री राधावल्लभ लाल जू, अष्टयाम सेवा पद्धति, हित साहित्य, उत्सव एवं संप्रदाय परम्परा।'
    :'Complete introduction to Shri Radhavallabh Lal Ji Mandir, Vrindavan — Goswami Shri Hit Harivansh Mahaprabhu Ji, Thakur Shri Hit Radhavallabh Lal Ju, Ashtayam Seva tradition, Hit Sahitya and festivals.';
  const seoKeywords=lang==='hi'
    ?'श्री राधावल्लभ लाल जी मंदिर, वृन्दावन, जय जय परिचय, श्री हित हरिवंश महाप्रभु, राधावल्लभ संप्रदाय, अष्टयाम सेवा, हित साहित्य, राधावल्लभ दर्शन'
    :'Shri Radhavallabh Lal Ji Mandir, Vrindavan, About Jai Jai, Hit Harivansh Mahaprabhu, Radhavallabh Sampradaya, Ashtayam Seva, Hit Sahitya, Vrindavan temple';

  const faqs=[
    {
      q:tr('श्री राधावल्लभ लाल जी मंदिर कहाँ स्थित है?','Where is Shri Radhavallabh Lal Ji Mandir located?'),
      a:tr('यह पावन मंदिर श्रीधाम वृन्दावन (मथुरा, उत्तर प्रदेश) में स्थित है और राधावल्लभ संप्रदाय का प्रमुख आध्यात्मिक केंद्र है। सटीक मार्ग एवं आधिकारिक संपर्क विवरण मंदिर की पुष्टि के बाद प्रकाशित किए जाएँगे।','This sacred temple is located in Shridham Vrindavan (Mathura, Uttar Pradesh) and serves as the central spiritual seat of the Radhavallabh Sampradaya. Exact directions and official contact details will be published once confirmed by the temple.'),
    },
    {
      q:tr('राधावल्लभ संप्रदाय के संस्थापक आचार्य कौन हैं?','Who is the founder acharya of the Radhavallabh Sampradaya?'),
      a:tr('गोस्वामी श्री हित हरिवंश महाप्रभु जी राधावल्लभ संप्रदाय (हित संप्रदाय) के संस्थापक आचार्य हैं। उनकी प्रमुख वाणी “श्री हित चौरासी” इस परम्परा का आधार ग्रंथ मानी जाती है।','Goswami Shri Hit Harivansh Mahaprabhu Ji is the founder acharya of the Radhavallabh (Hit) Sampradaya. His principal work, “Shri Hit Chaurasi,” is revered as a foundational text of the tradition.'),
    },
    {
      q:tr('मंदिर में कौन-सी दैनिक सेवा पद्धति प्रचलित है?','Which daily seva tradition is followed at the temple?'),
      a:tr('मंदिर में नित्य अष्टयाम सेवा पद्धति प्रचलित है, जिसके अंतर्गत मंगला से शयन तक विविध आरतियाँ, भोग और श्रृंगार सेवा समर्पित की जाती है।','The temple follows the traditional Ashtayam Seva system, offering daily aartis, bhog and shringar from Mangala to Shayan.'),
    },
    {
      q:tr('क्या नित्य दर्शन और उत्सवों की समय सारणी यहाँ उपलब्ध होगी?','Will daily darshan and festival schedules be available on this website?'),
      a:tr('हाँ, मंदिर द्वारा सत्यापित शीतकालीन एवं ग्रीष्मकालीन दर्शन समय, आगामी उत्सव तिथियाँ और आधिकारिक नित्य दर्शन मीडिया पुष्टि होते ही संबंधित पृष्ठों पर प्रकाशित किए जाएँगे।','Yes. Verified winter and summer darshan timings, upcoming festival dates and official daily darshan media will be published on their respective pages once confirmed by the temple.'),
    },
  ];

  useEffect(()=>{
    document.title=seoTitle;
    setMeta('description',seoDesc);
    setMeta('keywords',seoKeywords);
    setMeta('og:title',seoTitle,'property');
    setMeta('og:description',seoDesc,'property');
    setMeta('og:type','article','property');

    const jsonLd={
      '@context':'https://schema.org',
      '@graph':[
        {
          '@type':'HinduTemple',
          name:t(site.name),
          description:seoDesc,
          address:{
            '@type':'PostalAddress',
            addressLocality:'Vrindavan',
            addressRegion:'Uttar Pradesh',
            addressCountry:'IN',
          },
          inLanguage:['hi','en'],
        },
        {
          '@type':'BreadcrumbList',
          itemListElement:[
            {'@type':'ListItem',position:1,name:tr('मुखपृष्ठ','Home'),item:'/'},
            {'@type':'ListItem',position:2,name:tr('जय जय परिचय','About Jai Jai'),item:'/introduction'},
          ],
        },
        {
          '@type':'FAQPage',
          mainEntity:faqs.map(f=>({
            '@type':'Question',
            name:f.q,
            acceptedAnswer:{'@type':'Answer',text:f.a},
          })),
        },
      ],
    };

    const script=document.createElement('script');
    script.type='application/ld+json';
    script.id='intro-jsonld';
    script.text=JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return()=>{script.remove();};
  },[lang,seoTitle,seoDesc,seoKeywords]);

  const pillars=[
    {Icon:Heart,title:tr('श्री हित उपासना','Hit Upasana'),desc:tr('अनन्य प्रेम, समर्पण और श्री राधारानी की कृपा को सर्वोपरि मानने वाली रसिक भक्ति परम्परा।','A rasik devotional path centered on selfless love, surrender and the grace of Shri Radha Rani.')},
    {Icon:Clock,title:tr('अष्टयाम सेवा पद्धति','Ashtayam Seva'),desc:tr('मंगला से शयन तक दिन के आठों प्रहर की नित्य सेवा, श्रृंगार, भोग एवं सात आरतियों की परंपरा।','Round-the-clock eight-period daily worship spanning shringar, bhog and aartis from Mangala to Shayan.')},
    {Icon:BookOpen,title:tr('हित साहित्य एवं वाणी','Hit Sahitya & Vani'),desc:tr('श्री हित हरिवंश महाप्रभु जी एवं रसिक जनों की वाणी, पदावली तथा उत्सव समाज गायन की धरोहर।','Sacred heritage of Shri Hit Harivansh Mahaprabhu Ji’s vani, rasik padavali and samaj gayan.')},
    {Icon:Sparkles,title:tr('उत्सव एवं समाज गायन','Utsav & Samaj Gayan'),desc:tr('श्री राधाष्टमी, हितोत्सव, होली, झूलन, शरद पूर्णिमा एवं खिचड़ी उत्सव सहित वर्षभर की पावन लीलाएँ।','Year-round festivals including Radhashtami, Hitotsav, Holi, Jhulan, Sharad Purnima and Khichdi Utsav.')},
  ];

  return <main id="main" className="inner-page intro-seo-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('जय जय परिचय','About Jai Jai')}</span>
    </nav>

    <header className="inner-banner intro-seo-hero">
      <Lotus/>
      <p className="intro-mantra">श्री राधावल्लभ श्री हरिवंश</p>
      <h1>{tr('जय जय परिचय — श्री राधावल्लभ लाल जी मंदिर, वृन्दावन','About Jai Jai — Shri Radhavallabh Lal Ji Mandir, Vrindavan')}</h1>
      <Divider/>
      <p>{tr('श्री हित हरिवंश महाप्रभु जी द्वारा प्रवर्तित राधावल्लभ संप्रदाय, नित्य अष्टयाम सेवा, हित साहित्य और पावन श्रीधाम वृन्दावन की भक्ति परम्परा का संक्षिप्त एवं प्रामाणिक परिचय।','A clear introduction to the Radhavallabh Sampradaya initiated by Shri Hit Harivansh Mahaprabhu Ji, daily Ashtayam Seva, Hit Sahitya and the sacred devotional heritage of Vrindavan.')}</p>
    </header>

    <div className="container inner-content intro-seo-body">
      <nav className="intro-toc" aria-label={tr('इस पृष्ठ पर','On this page')}>
        <a href="#temple-overview">{tr('मंदिर परिचय','Temple Overview')}</a>
        <a href="#core-pillars">{tr('प्रमुख परिचय','Core Profiles')}</a>
        <a href="#tradition-highlights">{tr('संप्रदाय विशेषताएँ','Tradition Highlights')}</a>
        <a href="#faq">{tr('सामान्य प्रश्न','FAQ')}</a>
      </nav>

      <article id="temple-overview" className="intro-overview-card">
        <div className="intro-overview-media">
          <Photo src={imgs.haveli} alt={tr('श्री राधावल्लभ लाल जी मंदिर वृन्दावन स्थापत्य से प्रेरित चित्रण','Illustrative Braj architecture inspired by Shri Radhavallabh Lal Ji Mandir, Vrindavan')} zoomable={false}/>
        </div>
        <div className="intro-overview-copy">
          <span className="eyebrow">{tr('श्रीधाम वृन्दावन · राधावल्लभ संप्रदाय','Shridham Vrindavan · Radhavallabh Sampradaya')}</span>
          <h2>{tr('श्री राधावल्लभ लाल जी मंदिर का आध्यात्मिक महत्व','Spiritual Significance of Shri Radhavallabh Lal Ji Mandir')}</h2>
          <p>{tr('श्रीधाम वृन्दावन में स्थित श्री राधावल्लभ लाल जी मंदिर प्रेम-भक्ति, रस-उपासना और अनन्य समर्पण का अत्यंत पावन केंद्र है। यहाँ श्री हित हरिवंश महाप्रभु जी की प्रेरणा से श्री राधा-तत्व एवं श्री लाल जू की नित्य अष्टयाम सेवा सम्पन्न की जाती है।','Located in Shridham Vrindavan, Shri Radhavallabh Lal Ji Mandir is a revered center of love-centered devotion (prema-bhakti) and rasa-upasana, inspired by Goswami Shri Hit Harivansh Mahaprabhu Ji.')}</p>
          <p>{tr('इस वेबसाइट का यह परिचय पृष्ठ भक्तों एवं श्रद्धालुओं को मंदिर, आचार्य परम्परा, सेवा पद्धति, हित साहित्य और उत्सवों की सुव्यवस्थित जानकारी प्रदान करने हेतु तैयार किया गया है।','This introduction page offers devotees and visitors a clear overview of the temple, acharya lineage, daily seva tradition, Hit Sahitya and major festivals.')}</p>
          <div className="info-notice">
            <MapPin size={18}/>
            <p>{t(pending)}</p>
          </div>
          <div className="button-row">
            <BtnLink to="/darshan"><Eye size={17}/>{tr('नित्य दर्शन','Daily Darshan')}</BtnLink>
            <BtnLink to="/darshan-timings" secondary><Clock size={17}/>{tr('दर्शन एवं आरती समय','Darshan & Aarti Time')}</BtnLink>
          </div>
        </div>
      </article>

      <section id="core-pillars" className="intro-seo-section" aria-labelledby="core-pillars-heading">
        <div className="section-heading">
          <h2 id="core-pillars-heading">{tr('मंदिर एवं परम्परा के चार प्रमुख परिचय','Four Core Profiles of the Tradition')}</h2>
          <Divider/>
          <p>{tr('प्रत्येक विषय का विस्तृत परिचय पढ़ने के लिए नीचे दिए गए कार्ड पर जाएँ।','Select any profile below to explore detailed information.')}</p>
        </div>
        <div className="intro-pillars-grid">
          {intros.map((item,idx)=><article key={item.slug} className="intro-pillar-card">
            <Jharokha className="intro-pillar-frame">
              <Placeholder label={tr('प्रामाणिक चित्र प्रतीक्षित','Verified portrait pending')} kind={idx===0?'temple':'portrait'}/>
            </Jharokha>
            <div className="intro-pillar-body">
              <h3>{t(item.title)}</h3>
              <p>{t(item.description)}</p>
              <Link className="text-link intro-pillar-link" to={entryPath(item)}>
                {tr('विस्तार से पढ़ें','Read full profile')} <ArrowRight size={15}/>
              </Link>
            </div>
          </article>)}
        </div>
      </section>

      <section id="tradition-highlights" className="intro-seo-section" aria-labelledby="tradition-heading">
        <div className="section-heading">
          <h2 id="tradition-heading">{tr('राधावल्लभ संप्रदाय की मुख्य विशेषताएँ','Key Features of the Radhavallabh Sampradaya')}</h2>
          <Divider/>
        </div>
        <div className="intro-features-grid">
          {pillars.map(({Icon,title,desc},i)=><article key={i} className="intro-feature-card">
            <span className="intro-feature-icon"><Icon size={26} strokeWidth={1.6}/></span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>)}
        </div>
      </section>

      <section id="faq" className="intro-seo-section" aria-labelledby="faq-heading">
        <div className="section-heading">
          <h2 id="faq-heading">{tr('अक्सर पूछे जाने वाले प्रश्न','Frequently Asked Questions')}</h2>
          <Divider/>
        </div>
        <div className="intro-faq-list">
          {faqs.map((f,i)=><details key={i} className="intro-faq-item" open={i===0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>)}
        </div>
      </section>

      <section className="intro-seo-section intro-explore-box" aria-labelledby="explore-heading">
        <h2 id="explore-heading">{tr('आगे और जानें','Explore More')}</h2>
        <div className="intro-explore-links">
          <Link to="/hit-harivansh-vani"><BookOpen size={17}/>{tr('श्री हित हरिवंश महाप्रभु जी की वाणी','Hit Harivansh Ji Ki Vani')}</Link>
          <Link to="/pad"><Flame size={17}/>{tr('पदावली','Padavali')}</Link>
          <Link to="/festivals"><CalendarDays size={17}/>{tr('मुख्य उत्सव','Major Festivals')}</Link>
          <Link to="/seva"><Heart size={17}/>{tr('सेवा मनोरथ','Seva Manorath')}</Link>
          <Link to="/vanshavali"><Sparkles size={17}/>{tr('वंशावली','Vanshavali')}</Link>
          <Link to="/temples"><MapPin size={17}/>{tr('अन्य मुख्य मंदिर','Other Temples')}</Link>
        </div>
      </section>
    </div>
  </main>;
}
