import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,Flame,GitBranch,HeartHandshake} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {BtnLink} from '../components/Navigation';
import {Photo} from '../components/Media';
import {site} from '../data/content';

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
    ?'जय जय श्री — आचार्य श्री हित निमिष गोस्वामी जी महाराज | श्री राधावल्लभ लाल जी मंदिर'
    :'About Jai Jai Shri — Acharya Shri Hit Nimish Goswami Ji Maharaj | Vrindavan';
  const seoDesc=lang==='hi'
    ?'आचार्य श्री हित निमिष गोस्वामी जी महाराज (जय जय श्री) का पावन परिचय — श्री हित हरिवंश महाप्रभु जी की वंशावली में वर्तमान आचार्य, नित्य अष्टयाम सेवा एवं निष्काम भक्ति मार्गदर्शन।'
    :'About Jai Jai Shri — Acharya Shri Hit Nimish Goswami Ji Maharaj, 19th-generation descendant in the lineage of Shri Hit Harivansh Mahaprabhu Ji, guiding Ashtayam Seva and selfless devotion in Vrindavan.';

  useEffect(()=>{
    document.title=seoTitle;
    setMeta('description',seoDesc);
    setMeta('og:title',seoTitle,'property');
    setMeta('og:description',seoDesc,'property');
    setMeta('og:type','profile','property');

    const jsonLd={
      '@context':'https://schema.org',
      '@type':'Person',
      name:'Acharya Shri Hit Nimish Goswami Ji Maharaj',
      alternateName:'Jai Jai Shri',
      description:seoDesc,
      affiliation:{
        '@type':'Organization',
        name:t(site.name),
      },
      homeLocation:{
        '@type':'Place',
        name:'Vrindavan, Mathura, Uttar Pradesh, India',
      },
    };

    const script=document.createElement('script');
    script.type='application/ld+json';
    script.id='intro-jsonld';
    script.text=JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return()=>{script.remove();};
  },[lang,seoTitle,seoDesc,t]);

  const facts=[
    {label:tr('सम्बोधन','REVERED AS'),value:tr('जय जय श्री','Jai Jai Shri')},
    {label:tr('वंश परम्परा','LINEAGE'),value:tr('श्री हित हरिवंश महाप्रभु जी (19वीं पीढ़ी)','Shri Hit Harivansh Mahaprabhu Ji (19th Gen)')},
    {label:tr('पितामह','GRANDFATHER'),value:tr('आचार्य श्री हित प्रमोद चंद्र गोस्वामी जी महाराज','Acharya Shri Hit Pramod Chandra Goswami Ji')},
    {label:tr('पिता श्री','FATHER'),value:tr('आचार्य श्री हित मनमोहन लाल गोस्वामी जी महाराज','Acharya Shri Hit Manmohan Lal Goswami Ji')},
  ];

  const focusCards=[
    {
      Icon:GitBranch,
      title:tr('पावन वंशावली एवं विरासत','Sacred Lineage & Heritage'),
      desc:tr('श्री हित हरिवंश महाप्रभु जी की गोस्वामी परम्परा के उत्तराधिकारी के रूप में आप श्रीधाम वृन्दावन की सनातन हित उपासना और मंदिर मर्यादाओं का निर्वाह कर रहे हैं।','As a descendant in the Goswami lineage of Shri Hit Harivansh Mahaprabhu Ji, Acharya Shri upholds the living devotional traditions and discipline of Shridham Vrindavan.'),
      cta:tr('वंशावली देखें','View Vanshavali'),
      to:'/vanshavali',
    },
    {
      Icon:Flame,
      title:tr('नित्य अष्टयाम सेवा एवं प्रवचन','Ashtayam Seva & Teachings'),
      desc:tr('आपके मार्गदर्शन में श्री राधावल्लभ लाल जी की नित्य अष्टयाम सेवा सम्पन्न होती है। आपके सत्संग निष्काम सेवा, प्रिया-प्रीतम की दिव्य लीलाओं और श्री वृन्दावन महिमा पर केंद्रित रहते हैं।','Under his guidance, traditional Ashtayam Seva is offered daily to Shri Radhavallabh Lal Ji. His teachings focus on selfless devotion (nishkam seva), Priya-Pritam leelas and Vrindavan mahima.'),
      cta:tr('गुरु दीक्षा मार्गदर्शन','Guru Diksha Guidance'),
      to:'/guru-diksha',
    },
    {
      Icon:HeartHandshake,
      title:tr('लोककल्याण एवं ट्रस्ट सेवा','Charitable Seva Leadership'),
      desc:tr('श्री ब्रज हित शरणम् ट्रस्ट के माध्यम से साधु सेवा, गौ माता सेवा, यमुना मार्जन सेवा, चिकित्सा शिविर और वस्त्र वितरण जैसे सेवा प्रकल्पों का मार्गदर्शन भी किया जाता है।','Through Shri Brij Hit Sharanam Trust, Acharya Shri guides community initiatives including sadhu seva, gau mata seva, Yamuna marjan seva, medical camps and clothing drives.'),
      cta:tr('ट्रस्ट सेवा देखें','Explore Trust Seva'),
      to:'/trust',
    },
  ];

  return <main id="main" className="inner-page intro-seo-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('जय जय श्री परिचय','About Jai Jai Shri')}</span>
    </nav>

    <header className="inner-banner intro-seo-hero">
      <Lotus/>
      <p className="intro-mantra">{tr('जय जय श्री','Jai Jai Shri')}</p>
      <h1>{tr('आचार्य श्री हित निमिष गोस्वामी जी महाराज','Acharya Shri Hit Nimish Goswami Ji Maharaj')}</h1>
      <Divider/>
      <p>{tr('श्री हित हरिवंश महाप्रभु जी की पावन वंशावली में वर्तमान आचार्य · श्रीधाम वृन्दावन','Present Acharya in the sacred lineage of Shri Hit Harivansh Mahaprabhu Ji · Shridham Vrindavan')}</p>
    </header>

    <div className="container inner-content intro-seo-body">
      <article className="intro-overview-card">
        <div className="intro-overview-media">
          <Photo alt={tr('आचार्य श्री हित निमिष गोस्वामी जी महाराज छायाचित्र','Acharya Shri Hit Nimish Goswami Ji Maharaj portrait')} zoomable={false}/>
        </div>
        <div className="intro-overview-copy">
          <span className="eyebrow">{tr('जय जय श्री · पावन परिचय','Jai Jai Shri · Profile')}</span>
          <h2>{tr('श्री राधावल्लभ परम्परा के वर्तमान आचार्य','Present Acharya of the Shri Radhavallabh Tradition')}</h2>
          <p>{tr('भक्तों द्वारा स्नेह एवं श्रद्धा से “जय जय श्री” कहकर सम्बोधित किए जाने वाले आचार्य श्री हित निमिष गोस्वामी जी महाराज, वंशी प्रेमावतार गोस्वामी श्री हित हरिवंश महाप्रभु जी की पावन वंशावली में 19वीं पीढ़ी के वंशज हैं।','Reverently addressed by devotees as “Jai Jai Shri,” Acharya Shri Hit Nimish Goswami Ji Maharaj is a 19th-generation descendant in the sacred lineage of Goswami Shri Hit Harivansh Mahaprabhu Ji.')}</p>
          <p>{tr('आप सुप्रसिद्ध आचार्य श्री हित प्रमोद चंद्र गोस्वामी जी महाराज के पौत्र तथा आचार्य श्री हित मनमोहन लाल गोस्वामी जी महाराज के सुपुत्र हैं। श्रीधाम वृन्दावन में आपका संपूर्ण जीवन श्री राधावल्लभ लाल जी की अष्टयाम सेवा, रसिक साहित्य संरक्षण एवं भक्तों के आध्यात्मिक मार्गदर्शन के लिए समर्पित है।','He is the grandson of the renowned Acharya Shri Hit Pramod Chandra Goswami Ji Maharaj and the son of Acharya Shri Hit Manmohan Lal Goswami Ji Maharaj. His life in Shridham Vrindavan is dedicated to daily Ashtayam Seva, preserving rasik traditions and guiding seekers on the path of selfless devotion.')}</p>

          <div className="shriji-facts">
            {facts.map((f,i)=><div key={i} className="shriji-fact-card">
              <small>{f.label}</small>
              <strong>{f.value}</strong>
            </div>)}
          </div>

          <div className="button-row">
            <BtnLink to="/guru-diksha">{tr('गुरु दीक्षा एवं मार्गदर्शन','Guru Diksha & Guidance')}</BtnLink>
            <BtnLink to="/contact" secondary>{tr('संपर्क करें','Contact Office')}</BtnLink>
          </div>
        </div>
      </article>

      <section className="intro-seo-section" aria-label={tr('प्रमुख दायित्व एवं सेवा','Lineage, Teachings & Seva')}>
        <div className="intro-features-grid intro-focus-3">
          {focusCards.map(({Icon,title,desc,cta,to})=><article key={to} className="intro-feature-card">
            <span className="intro-feature-icon"><Icon size={26} strokeWidth={1.6}/></span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <Link className="text-link intro-pillar-link" to={to} style={{marginTop:'10px'}}>
              {cta} <ArrowRight size={15}/>
            </Link>
          </article>)}
        </div>
      </section>
    </div>
  </main>;
}
