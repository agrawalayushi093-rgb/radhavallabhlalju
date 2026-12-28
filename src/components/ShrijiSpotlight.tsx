import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {AnimatePresence,motion} from 'framer-motion';
import {useLang} from './Language';
import {Placeholder} from './Ornaments';
import {intros,entryPath,type Localized} from '../data/content';

type MetaItem={label:Localized;value:Localized};
type TabMeta={tab:Localized;eyebrow:Localized;placeholderTitle:Localized;placeholderBody:Localized;facts:MetaItem[]};

const tabMeta:Record<string,TabMeta>={
  'temple':{
    tab:{hi:'श्री राधावल्लभ मंदिर',en:'Shri Radhavallabh Mandir'},
    eyebrow:{hi:'पावन धाम',en:'Sacred Dham'},
    placeholderTitle:{hi:'मंदिर परिचय — प्रामाणिक सामग्री प्रतीक्षित',en:'Temple Overview — Verified Content Pending'},
    placeholderBody:{hi:'श्रीधाम वृन्दावन स्थित श्री राधावल्लभ लाल जी मंदिर का इतिहास, स्थापत्य, परम्परा एवं प्राकट्य विवरण मंदिर की स्वीकृति के बाद यहाँ प्रकाशित होगा।',en:'History, architecture, traditions and heritage details of Shri Radhavallabh Lal Ji Mandir, Vrindavan will be published here once approved by the temple.'},
    facts:[
      {label:{hi:'स्थान',en:'LOCATION'},value:{hi:'श्रीधाम वृन्दावन',en:'Shridham Vrindavan'}},
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ',en:'Radhavallabh'}},
      {label:{hi:'आराध्य',en:'PRESIDING DEITY'},value:{hi:'श्री राधावल्लभ लाल जू',en:'Shri Radhavallabh Lal Ju'}},
      {label:{hi:'सेवा परम्परा',en:'SEVA TRADITION'},value:{hi:'अष्टयाम सेवा',en:'Ashtayam Seva'}},
    ],
  },
  'hit-harivansh':{
    tab:{hi:'श्री हित हरिवंश महाप्रभु',en:'Shri Hit Harivansh Mahaprabhu'},
    eyebrow:{hi:'संस्थापक आचार्य',en:'Founder Acharya'},
    placeholderTitle:{hi:'जीवनी — प्रामाणिक सामग्री प्रतीक्षित',en:'Biography — Verified Content Pending'},
    placeholderBody:{hi:'गोस्वामी श्री हित हरिवंश महाप्रभु जी का प्राकट्य चरित्र, श्री राधावल्लभ लाल जी की सेवा-स्थापना, श्री हित चौरासी एवं राधावल्लभ संप्रदाय का आधिकारिक परिचय यहाँ प्रकाशित होगा।',en:'Verified biography of Goswami Shri Hit Harivansh Mahaprabhu Ji, establishment of Shri Radhavallabh Lal Ji’s seva, Shri Hit Chaurasi and the Radhavallabh Sampradaya will appear here.'},
    facts:[
      {label:{hi:'भूमिका',en:'LINEAGE'},value:{hi:'संस्थापक आचार्य',en:'Founder Acharya'}},
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ',en:'Radhavallabh'}},
      {label:{hi:'मुख्य ग्रंथ',en:'PRINCIPAL GRANTH'},value:{hi:'श्री हित चौरासी',en:'Shri Hit Chaurasi'}},
      {label:{hi:'उत्सव',en:'UTSAV'},value:{hi:'हितोत्सव (तिथि सत्यापन प्रतीक्षित)',en:'Hitotsav (date pending)'}},
    ],
  },
  'radhavallabh-lal':{
    tab:{hi:'श्री राधावल्लभ लाल जी',en:'Shri Radhavallabh Lal Ji'},
    eyebrow:{hi:'आराध्य स्वरूप',en:'Presiding Deity'},
    placeholderTitle:{hi:'स्वरूप परिचय — प्रामाणिक सामग्री प्रतीक्षित',en:'Deity Introduction — Verified Content Pending'},
    placeholderBody:{hi:'ठाकुर श्री हित राधावल्लभ लाल जू के दिव्य स्वरूप, श्रृंगार, अष्टयाम सेवा और रसिक परम्परा की विस्तृत आधिकारिक जानकारी मंदिर द्वारा उपलब्ध कराए जाने पर यहाँ प्रस्तुत होगी।',en:'Verified details on Thakur Shri Hit Radhavallabh Lal Ju’s divine form, shringar, ashtayam seva and rasik tradition will be published once supplied by the temple.'},
    facts:[
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ',en:'Radhavallabh'}},
      {label:{hi:'धाम',en:'DHAM'},value:{hi:'श्रीधाम वृन्दावन',en:'Shridham Vrindavan'}},
      {label:{hi:'सेवा',en:'DAILY SEVA'},value:{hi:'अष्टयाम सेवा',en:'Ashtayam Seva'}},
      {label:{hi:'दर्शन',en:'DARSHAN'},value:{hi:'नित्य एवं उत्सव दर्शन',en:'Daily & festival darshan'}},
    ],
  },
  'acharya':{
    tab:{hi:'श्री आचार्य जी',en:'Shri Acharya Ji'},
    eyebrow:{hi:'वर्तमान आचार्य',en:'Present Acharya'},
    placeholderTitle:{hi:'आचार्य परिचय — प्रामाणिक सामग्री प्रतीक्षित',en:'Acharya Profile — Verified Content Pending'},
    placeholderBody:{hi:'आचार्य श्री हित निमिष गोस्वामी जी महाराज का आधिकारिक जीवन-परिचय, परम्परा मार्गदर्शन एवं सेवा प्रकल्पों का विवरण मंदिर स्वीकृति के बाद यहाँ प्रकाशित किया जाएगा।',en:'Official biography, spiritual guidance and seva leadership details of Acharya Shri Hit Nimish Goswami Ji Maharaj will be published after temple approval.'},
    facts:[
      {label:{hi:'पद',en:'TITLE'},value:{hi:'वर्तमान आचार्य',en:'Present Acharya'}},
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ',en:'Radhavallabh'}},
      {label:{hi:'धाम',en:'DHAM'},value:{hi:'श्रीधाम वृन्दावन',en:'Shridham Vrindavan'}},
      {label:{hi:'विवरण',en:'DETAILS'},value:{hi:'सत्यापन प्रतीक्षित',en:'Pending verification'}},
    ],
  },
};

const archPath='M50 3C54 11 61 15 70 15C73 24 80 30 89 32C91 41 95 49 100 54V128H0V54C5 49 9 41 11 32C20 30 27 24 30 15C39 15 46 11 50 3Z';
const archClipPath='M0.50 0.023C0.54 0.086 0.61 0.117 0.70 0.117C0.73 0.188 0.80 0.234 0.89 0.250C0.91 0.320 0.95 0.383 1 0.422V1H0V0.422C0.05 0.383 0.09 0.320 0.11 0.250C0.20 0.234 0.27 0.188 0.30 0.117C0.39 0.117 0.46 0.086 0.50 0.023Z';

export function ShrijiSpotlight(){
  const {t,tr}=useLang();
  const [activeSlug,setActiveSlug]=useState(intros[0].slug);
  const entry=intros.find(e=>e.slug===activeSlug)??intros[0];
  const meta=tabMeta[entry.slug]??tabMeta[intros[0].slug];
  const clipId=`shriji-arch-${entry.slug}`;

  return <div className="shriji-spotlight">
    <div className="shriji-tabs" role="tablist" aria-label={tr('श्रीजी परिचय श्रेणियाँ','Discover Shriji tabs')}>
      {intros.map(item=>{
        const m=tabMeta[item.slug];
        const selected=item.slug===entry.slug;
        return <button
          key={item.slug}
          type="button"
          role="tab"
          aria-selected={selected}
          className={`shriji-tab ${selected?'active':''}`}
          onClick={()=>setActiveSlug(item.slug)}
        >
          {t(m?.tab??item.title)}
        </button>;
      })}
    </div>

    <AnimatePresence mode="wait">
      <motion.div
        key={entry.slug}
        role="tabpanel"
        className="shriji-panel"
        initial={{opacity:0,y:10}}
        animate={{opacity:1,y:0}}
        exit={{opacity:0,y:-8}}
        transition={{duration:0.25}}
      >
        <div className="shriji-portrait">
          <div className="scallop-arch">
            <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
              <defs>
                <clipPath id={clipId} clipPathUnits="objectBoundingBox"><path d={archClipPath}/></clipPath>
              </defs>
            </svg>
            <div className="scallop-arch-inner" style={{clipPath:`url(#${clipId})`}}>
              {entry.image
                ?<img src={entry.image} alt={t(entry.title)}/>
                :<Placeholder label={tr('प्रामाणिक चित्र प्रतीक्षित','Verified portrait pending')} kind={entry.slug==='temple'?'temple':'portrait'}/>
              }
            </div>
            <svg viewBox="0 0 100 128" preserveAspectRatio="none" className="scallop-arch-border" aria-hidden="true">
              <path d={archPath} fill="none" stroke="var(--gold)" strokeWidth="1.6"/>
            </svg>
          </div>
        </div>

        <div className="shriji-content">
          <div className="shriji-eyebrow"><span/>{t(meta.eyebrow)}<span/></div>
          <h3>{t(entry.title)}</h3>

          <div className="shriji-bio-box">
            <small>{t(meta.placeholderTitle)}</small>
            <p>{t(meta.placeholderBody)}</p>
            <div className="shriji-bio-lines" aria-hidden="true">
              <span style={{width:'92%'}}/>
              <span style={{width:'78%'}}/>
              <span style={{width:'85%'}}/>
              <span style={{width:'54%'}}/>
            </div>
          </div>

          <div className="shriji-facts">
            {meta.facts.map((f,i)=><div key={i} className="shriji-fact-card">
              <small>{t(f.label)}</small>
              <strong>{t(f.value)}</strong>
            </div>)}
          </div>

          <Link className="shriji-cta" to={entryPath(entry)}>
            {tr('विस्तार से जानें','Learn more')} <ArrowRight size={17}/>
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  </div>;
}
