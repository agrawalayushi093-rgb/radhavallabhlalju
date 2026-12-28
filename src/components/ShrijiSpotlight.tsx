import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {AnimatePresence,motion} from 'framer-motion';
import {useLang} from './Language';
import {PhotoSlot} from './Media';
import {intros,entryPath,type Localized} from '../data/content';

type MetaItem={label:Localized;value:Localized};
type TabMeta={tab:Localized;eyebrow:Localized;imgAlt:Localized;body:Localized;subNote:Localized;facts:MetaItem[]};

const tabMeta:Record<string,TabMeta>={
  'temple':{
    tab:{hi:'श्री राधावल्लभ मंदिर',en:'Shri Radhavallabh Mandir'},
    eyebrow:{hi:'पावन धाम',en:'Sacred Dham'},
    imgAlt:{hi:'श्री राधावल्लभ लाल जी मंदिर फ़ोटो स्थान',en:'Shri Radhavallabh Lal Ji Mandir photo'},
    body:{hi:'श्रीधाम वृन्दावन में स्थित श्री राधावल्लभ लाल जी मंदिर प्रेम-भक्ति और रस-उपासना का अत्यंत पावन केंद्र है। सोलहवीं शताब्दी से इस धाम में अनन्य भाव से नित्य अष्टयाम सेवा, श्रृंगार, समाज गायन एवं उत्सव परम्परा का निर्वाह होता आ रहा है।',en:'Situated in Shridham Vrindavan, Shri Radhavallabh Lal Ji Mandir is a revered seat of love-centered devotion and rasa-upasana, where daily Ashtayam seva, shringar, samaj gayan and seasonal festivals have flourished for centuries.'},
    subNote:{hi:'गर्भगृह में श्री लाल जू के वाम पार्श्व में श्री राधारानी की प्रतीकात्मक गद्दी एवं स्वर्ण मुकुट विराजमान रहते हैं।',en:'Beside Shri Lal Ju rests the symbolic golden throne and crown honoring the supreme grace of Shri Radha Rani.'},
    facts:[
      {label:{hi:'स्थान',en:'LOCATION'},value:{hi:'श्रीधाम वृन्दावन, मथुरा',en:'Vrindavan, Mathura'}},
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ संप्रदाय',en:'Radhavallabh Sampradaya'}},
      {label:{hi:'आराध्य',en:'PRESIDING DEITY'},value:{hi:'श्री राधावल्लभ लाल जू',en:'Shri Radhavallabh Lal Ju'}},
      {label:{hi:'सेवा परम्परा',en:'SEVA TRADITION'},value:{hi:'अष्टयाम सेवा पद्धति',en:'Ashtayam Seva'}},
    ],
  },
  'hit-harivansh':{
    tab:{hi:'श्री हित हरिवंश महाप्रभु',en:'Shri Hit Harivansh Mahaprabhu'},
    eyebrow:{hi:'संस्थापक आचार्य',en:'Founder Acharya'},
    imgAlt:{hi:'श्री हित हरिवंश महाप्रभु जी चित्र स्थान',en:'Shri Hit Harivansh Mahaprabhu Ji photo'},
    body:{hi:'वंशी प्रेमावतार गोस्वामी श्री हित हरिवंश महाप्रभु जी राधावल्लभ संप्रदाय के संस्थापक आचार्य हैं। आपने अनन्य प्रेम, समर्पण और श्री राधारानी की कृपा को सर्वोपरि रखते हुए “श्री हित चौरासी” एवं “श्री राधासुधानिधि” जैसे दिव्य ग्रंथों की धरोहर प्रदान की।',en:'Goswami Shri Hit Harivansh Mahaprabhu Ji founded the Radhavallabh Sampradaya, centering devotion on selfless prema-bhakti and the grace of Shri Radha Rani. His revered compositions include “Shri Hit Chaurasi” and “Shri Radhasudhanidhi.”'},
    subNote:{hi:'महाप्रभु जी के प्राकट्य उत्सव को संप्रदाय में प्रतिवर्ष अत्यंत उल्लास के साथ “हितोत्सव” के रूप में मनाया जाता है।',en:'His sacred appearance is celebrated each year across the tradition as “Hitotsav.”'},
    facts:[
      {label:{hi:'भूमिका',en:'LINEAGE'},value:{hi:'संस्थापक आचार्य',en:'Founder Acharya'}},
      {label:{hi:'प्राकट्य स्थल',en:'BIRTHPLACE'},value:{hi:'श्री बाद ग्राम, मथुरा',en:'Shri Baad Gram, Mathura'}},
      {label:{hi:'मुख्य ग्रंथ',en:'PRINCIPAL GRANTH'},value:{hi:'श्री हित चौरासी',en:'Shri Hit Chaurasi'}},
      {label:{hi:'मुख्य उत्सव',en:'UTSAV'},value:{hi:'हितोत्सव',en:'Hitotsav'}},
    ],
  },
  'radhavallabh-lal':{
    tab:{hi:'श्री राधावल्लभ लाल जी',en:'Shri Radhavallabh Lal Ji'},
    eyebrow:{hi:'आराध्य स्वरूप',en:'Presiding Deity'},
    imgAlt:{hi:'श्री राधावल्लभ लाल जी चित्र स्थान',en:'Shri Radhavallabh Lal Ji photo'},
    body:{hi:'ठाकुर श्री हित राधावल्लभ लाल जू इस संप्रदाय के परम आराध्य हैं। प्रातः मंगल समय से रात्रि शयन समय तक ऋतु एवं उत्सव के अनुरूप दिव्य पोशाक, पुष्प श्रृंगार, इत्र, भोग और समाज गायन के माध्यम से लाल जू की लाड़-चाव सहित सेवा की जाती है।',en:'Thakur Shri Hit Radhavallabh Lal Ju is the beloved presiding deity of the tradition. From dawn Mangala to night Shayan, daily worship unfolds with seasonal poshak, flowers, natural itra, bhog offerings and devotional samaj gayan.'},
    subNote:{hi:'पाटोत्सव (कार्तिक सुदी तेरस), राधाष्टमी, झूलन एवं खिचड़ी उत्सव में विशेष दर्शन होते हैं।',en:'Special darshan adorns Patotsav (Kartik Sudi Teras), Radhashtami, Jhulan and Khichdi Utsav.'},
    facts:[
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ',en:'Radhavallabh'}},
      {label:{hi:'धाम',en:'DHAM'},value:{hi:'श्रीधाम वृन्दावन',en:'Shridham Vrindavan'}},
      {label:{hi:'सेवा क्रम',en:'DAILY SEVA'},value:{hi:'मंगला से शयन',en:'Mangala to Shayan'}},
      {label:{hi:'पाटोत्सव',en:'PATOTSAV'},value:{hi:'कार्तिक सुदी तेरस',en:'Kartik Sudi Teras'}},
    ],
  },
  'acharya':{
    tab:{hi:'श्री आचार्य जी',en:'Shri Acharya Ji'},
    eyebrow:{hi:'वर्तमान आचार्य',en:'Present Acharya'},
    imgAlt:{hi:'आचार्य श्री चित्र स्थान',en:'Acharya Shri photo'},
    body:{hi:'श्री हित हरिवंश महाप्रभु जी की पावन गोस्वामी वंशावली में वर्तमान आचार्य श्री हित निमिष गोस्वामी जी महाराज मंदिर की सनातन सेवा परम्परा, उत्सव आयोजन एवं श्री ब्रज हित शरणम् ट्रस्ट के लोककल्याणकारी प्रकल्पों का मार्गदर्शन कर रहे हैं।',en:'Continuing the unbroken Goswami lineage of Shri Hit Harivansh Mahaprabhu Ji, present Acharya Shri Hit Nimish Goswami Ji Maharaj guides the temple’s traditional seva, festivals and the charitable initiatives of Shri Brij Hit Sharanam Trust.'},
    subNote:{hi:'दीक्षा एवं सेवा मार्गदर्शन हेतु श्रद्धालु मंदिर कार्यालय (+91 81681 00515) से संपर्क कर सकते हैं।',en:'Devotees seeking Guru Diksha or seva guidance may contact the temple office (+91 81681 00515).'},
    facts:[
      {label:{hi:'पद',en:'TITLE'},value:{hi:'वर्तमान आचार्य',en:'Present Acharya'}},
      {label:{hi:'संप्रदाय',en:'SAMPRADAYA'},value:{hi:'राधावल्लभ',en:'Radhavallabh'}},
      {label:{hi:'धाम',en:'DHAM'},value:{hi:'श्रीधाम वृन्दावन',en:'Shridham Vrindavan'}},
      {label:{hi:'सेवा प्रकल्प',en:'INITIATIVES'},value:{hi:'श्री ब्रज हित शरणम् ट्रस्ट',en:'Shri Brij Hit Sharanam Trust'}},
    ],
  },
};

export function ShrijiSpotlight(){
  const {t,tr}=useLang();
  const [activeSlug,setActiveSlug]=useState(intros[0].slug);
  const entry=intros.find(e=>e.slug===activeSlug)??intros[0];
  const meta=tabMeta[entry.slug]??tabMeta[intros[0].slug];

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
          <div className="shriji-clean-photo">
            {entry.image?<img src={entry.image} alt={t(meta.imgAlt)}/>:<PhotoSlot label={t(meta.imgAlt)}/>}
          </div>
        </div>

        <div className="shriji-content">
          <div className="shriji-eyebrow"><span/>{t(meta.eyebrow)}<span/></div>
          <h3>{t(entry.title)}</h3>

          <div className="shriji-prose-card">
            <p>{t(meta.body)}</p>
            <small>{t(meta.subNote)}</small>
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
