import {useEffect,useState,type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {BookOpen,CheckCircle2,Flame,HeartHandshake,Leaf,Mail,MessageCircle,Phone,Send,ShieldCheck,Sparkles} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {PhotoSlot} from '../components/Media';
import {site} from '../data/content';

export function GuruDikshaPage(){
  const {t,tr}=useLang();
  const [name,setName]=useState('');
  const [age,setAge]=useState('');
  const [phone,setPhone]=useState('');
  const [city,setCity]=useState('');
  const [email,setEmail]=useState('');
  const [mode,setMode]=useState('vrindavan');
  const [message,setMessage]=useState('');
  const [submitted,setSubmitted]=useState(false);

  useEffect(()=>{
    document.title=`${tr('गुरु दीक्षा','Guru Diksha')} | ${t(site.name)}`;
  },[t,tr]);

  const rules=[
    {Icon:Leaf,title:tr('सात्त्विक आहार','Pure Vegetarian Diet'),desc:tr('माँस, मदिरा एवं नशीले पदार्थों का त्याग तथा शुद्ध सात्त्विक भोजन अपनाना।','Abstaining from meat, alcohol and intoxicants, and following a pure sattvic vegetarian lifestyle.')},
    {Icon:Flame,title:tr('श्री नाम निष्ठा','Steadfast Naam-Smaran'),desc:tr('नित्य श्रद्धा एवं नियमपूर्वक श्री राधा नाम एवं गुरु-प्रदत्त मंत्र का स्मरण और जप।','Daily, sincere remembrance and chanting of Shri Radha Naam and the mantra bestowed by the Guru.')},
    {Icon:Sparkles,title:tr('तुलसी कंठी धारण','Wearing Tulsi Kanthi'),desc:tr('दीक्षा के उपरांत पावन तुलसी कंठी को आदर, पवित्रता और निष्ठा के साथ धारण करना।','Wearing the sacred Tulsi Kanthi with reverence, purity and devotion after initiation.')},
    {Icon:HeartHandshake,title:tr('सदाचार एवं विनम्रता','Humility & Good Conduct'),desc:tr('सभी जीवों, बड़ों एवं साधु-संतों के प्रति करुणा, सत्य, अहिंसा और विनम्र व्यवहार।','Practicing truthfulness, kindness, humility and respect toward elders, saints and all beings.')},
    {Icon:BookOpen,title:tr('सत्संग एवं वाणी पाठ','Satsang & Vani Study'),desc:tr('यथाशक्ति सत्संग, सेवा और श्रीहित चौरासी जी जैसे पावन ग्रंथों का स्वाध्याय करना।','Engaging in satsang, seva and regular reading of sacred texts such as Shri Hit Chaurasi Ji.')},
    {Icon:ShieldCheck,title:tr('परम्परा के प्रति समर्पण','Reverence for Tradition'),desc:tr('श्रीधाम वृन्दावन, श्रीजी की अष्टयाम सेवा और आचार्य परम्परा में अनन्य श्रद्धा रखना।','Maintaining heartfelt faith in Shridham Vrindavan, Ashtayam Seva and the Acharya lineage.')},
  ];

  const steps=[
    {n:'1',title:tr('आवेदन / संपर्क फॉर्म भरें','Submit Inquiry Form'),desc:tr('नीचे दिया गया फॉर्म भरकर व्हाट्सऐप या ईमेल द्वारा मंदिर कार्यालय को अपनी जिज्ञासा भेजें।','Fill out the form below and send your request directly to the temple office via WhatsApp or Email.')},
    {n:'2',title:tr('तिथि एवं मार्गदर्शन की पुष्टि','Confirm Date & Guidance'),desc:tr('मंदिर कार्यालय से उपयुक्त तिथि, समय, आवश्यक सामग्री एवं प्रक्रिया की जानकारी प्राप्त करें।','Receive confirmation on suitable dates, timings and preparation details from the temple office.')},
    {n:'3',title:tr('पावन दीक्षा संस्कार','Sacred Diksha Ceremony'),desc:tr('निर्धारित तिथि पर श्रीधाम वृन्दावन में आचार्य श्री के सान्निध्य में दीक्षा ग्रहण करें।','Visit Shridham Vrindavan on the confirmed date to receive diksha under Acharya Shri’s guidance.')},
  ];

  const modeLabels:Record<string,string>={
    vrindavan:tr('श्रीधाम वृन्दावन में व्यक्तिगत दीक्षा हेतु','In-person Diksha in Shridham Vrindavan'),
    guidance:tr('केवल प्रारंभिक मार्गदर्शन / जानकारी हेतु','Preliminary guidance / information only'),
  };

  function handleSubmit(e:FormEvent){
    e.preventDefault();
    if(!name.trim()||!phone.trim())return;
    setSubmitted(true);
  }

  const formattedMessage=[
    'जय श्री हरिवंश — गुरु दीक्षा जिज्ञासा',
    `नाम: ${name||'-'}`,
    age?`आयु: ${age}`:'',
    `फ़ोन / व्हाट्सऐप: ${phone||'-'}`,
    city?`शहर / राज्य: ${city}`:'',
    email?`ईमेल: ${email}`:'',
    `माध्यम: ${modeLabels[mode]}`,
    message?`संदेश / जिज्ञासा: ${message}`:'',
  ].filter(Boolean).join('\n');

  function openWhatsApp(){
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(formattedMessage)}`,'_blank','noopener,noreferrer');
  }

  return <main id="main" className="inner-page diksha-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('गुरु दीक्षा','Guru Diksha')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('गुरु दीक्षा','Guru Diksha')}</h1>
      <Divider/>
      <p>{tr('श्री राधावल्लभ परम्परा में गुरु शरणागति, सामान्य नियम एवं संपर्क प्रक्रिया की जानकारी।','Guidance on Guru Diksha, general devotional vows and how to connect with the temple office.')}</p>
    </header>

    <div className="container inner-content diksha-body">
      {/* Intro card */}
      <section className="diksha-intro-card">
        <div className="diksha-intro-media">
          <PhotoSlot label={tr('गुरु दीक्षा फ़ोटो स्थान','Guru Diksha photo')}/>
        </div>
        <div className="diksha-intro-copy">
          <span className="sahitya-badge">{tr('शरणागति एवं नाम दीक्षा','Initiation & Guidance')}</span>
          <h2>{tr('श्री राधावल्लभ परम्परा में गुरु दीक्षा का महत्व','Significance of Guru Diksha')}</h2>
          <p>{tr('राधावल्लभ संप्रदाय में गुरु दीक्षा केवल एक औपचारिक संस्कार नहीं, बल्कि श्री राधावल्लभ लाल जी एवं श्री हित हरिवंश महाप्रभु जी के पावन चरणों में आत्मीय शरणागति का आरंभ है। सद्गुरु के मार्गदर्शन में साधक नाम-निष्ठा, सेवा भाव और अनन्य प्रेम-भक्ति के मार्ग पर अग्रसर होता है।','In the Radhavallabh Sampradaya, Guru Diksha marks a heartfelt beginning of surrender at the lotus feet of Shri Radhavallabh Lal Ji and Shri Hit Harivansh Mahaprabhu Ji. Under the Guru’s guidance, a seeker walks steadily in naam-smaran, seva and selfless devotion.')}</p>
          <p className="diksha-note-line">{tr('नोट: विशिष्ट दीक्षा नियम, तिथि एवं समय आचार्य श्री / मंदिर कार्यालय से संवाद के पश्चात निश्चित किए जाते हैं।','Note: Specific vows, dates and timings are confirmed directly by Acharya Shri / the temple office.')}</p>
        </div>
      </section>

      {/* Rules */}
      <section className="diksha-section" aria-labelledby="diksha-rules-heading">
        <div className="diksha-sec-head">
          <h2 id="diksha-rules-heading">{tr('गुरु दीक्षा के सामान्य नियम','General Guidelines for Guru Diksha')}</h2>
          <Divider/>
          <p>{tr('दीक्षा के इच्छुक श्रद्धालुओं के लिए सामान्य आचार एवं साधना मार्गदर्शन','Core devotional practices commonly observed by seekers preparing for diksha')}</p>
        </div>
        <div className="diksha-rules-grid">
          {rules.map(({Icon,title,desc})=><article key={title} className="diksha-rule-card">
            <span className="diksha-rule-icon"><Icon size={26} strokeWidth={1.6}/></span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>)}
        </div>
      </section>

      {/* Process */}
      <section className="diksha-section" aria-labelledby="diksha-steps-heading">
        <div className="diksha-sec-head">
          <h2 id="diksha-steps-heading">{tr('गुरु दीक्षा हेतु संपर्क कैसे करें?','How to Apply / Connect')}</h2>
          <Divider/>
        </div>
        <div className="diksha-steps-grid">
          {steps.map(s=><div key={s.n} className="diksha-step-card">
            <span className="diksha-step-num">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>)}
        </div>
      </section>

      {/* Contact & Form */}
      <section className="diksha-contact-grid" id="diksha-form">
        <div className="contact-box">
          <h2>{tr('सीधे संपर्क करें','Direct Contact')}</h2>
          <Divider/>
          <p className="diksha-side-lead">{tr('गुरु दीक्षा से संबंधित किसी भी प्रश्न, तिथि पुष्टि या व्यक्तिगत मार्गदर्शन हेतु मंदिर कार्यालय से सीधे संपर्क करें।','For questions, available dates or personal guidance regarding Guru Diksha, reach the temple office directly.')}</p>
          <div className="diksha-direct-list">
            <a href={`tel:${site.contact.phone.replace(/\s+/g,'')}`} className="diksha-direct-item">
              <Phone size={20}/>
              <div><small>{tr('फ़ोन / कॉल करें','Call Temple Office')}</small><strong>{site.contact.phone}</strong></div>
            </a>
            <a href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent('जय श्री हरिवंश! मुझे गुरु दीक्षा के विषय में जानकारी चाहिए।')}`} target="_blank" rel="noopener noreferrer" className="diksha-direct-item whatsapp">
              <MessageCircle size={20}/>
              <div><small>{tr('व्हाट्सऐप पर संवाद','Chat on WhatsApp')}</small><strong>{site.contact.phone}</strong></div>
            </a>
            <a href={`mailto:${site.contact.email}?subject=${encodeURIComponent('Guru Diksha Inquiry')}`} className="diksha-direct-item">
              <Mail size={20}/>
              <div><small>{tr('ईमेल भेजें','Send Email')}</small><strong>{site.contact.email}</strong></div>
            </a>
          </div>
          <p className="diksha-addr-note">{site.contact.address}</p>
        </div>

        <div className="contact-box">
          <h2>{tr('गुरु दीक्षा जिज्ञासा फॉर्म','Guru Diksha Inquiry Form')}</h2>
          <Divider/>
          {submitted?<div className="contact-success">
            <CheckCircle2 size={42}/>
            <h3>{tr('आपका आवेदन विवरण तैयार है','Your inquiry is ready')}</h3>
            <p>{tr('कृपया नीचे दिए बटन से यह विवरण सीधे व्हाट्सऐप या ईमेल द्वारा मंदिर कार्यालय को भेजें।','Use the buttons below to send these details directly to the temple office via WhatsApp or Email.')}</p>
            <div className="button-row" style={{justifyContent:'center'}}>
              <button type="button" className="button" onClick={openWhatsApp}><MessageCircle size={17}/>{tr('व्हाट्सऐप पर भेजें','Send on WhatsApp')}</button>
              <a className="button secondary" href={`mailto:${site.contact.email}?subject=${encodeURIComponent('Guru Diksha Inquiry — '+name)}&body=${encodeURIComponent(formattedMessage)}`}><Mail size={17}/>{tr('ईमेल से भेजें','Send via Email')}</a>
            </div>
            <button type="button" className="text-link" onClick={()=>{setSubmitted(false);setName('');setAge('');setPhone('');setCity('');setEmail('');setMessage('');}}>{tr('नया फॉर्म भरें','Submit another inquiry')}</button>
          </div>:<form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>
                <span>{tr('पूरा नाम *','Full Name *')}</span>
                <input required value={name} onChange={e=>setName(e.target.value)} placeholder={tr('अपना पूरा नाम लिखें','Your full name')}/>
              </label>
              <label>
                <span>{tr('आयु','Age')}</span>
                <input type="number" min="1" max="120" value={age} onChange={e=>setAge(e.target.value)} placeholder={tr('जैसे: 28','e.g. 28')}/>
              </label>
            </div>
            <div className="contact-form-row">
              <label>
                <span>{tr('फ़ोन / व्हाट्सऐप *','Phone / WhatsApp *')}</span>
                <input required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98XXXXXX00"/>
              </label>
              <label>
                <span>{tr('शहर / राज्य','City / State')}</span>
                <input value={city} onChange={e=>setCity(e.target.value)} placeholder={tr('जैसे: मथुरा, उ.प्र.','e.g. Vrindavan, UP')}/>
              </label>
            </div>
            <div className="contact-form-row">
              <label>
                <span>{tr('ईमेल (वैकल्पिक)','Email (optional)')}</span>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/>
              </label>
              <label>
                <span>{tr('उद्देश्य','Purpose')}</span>
                <select value={mode} onChange={e=>setMode(e.target.value)}>
                  <option value="vrindavan">{tr('वृन्दावन में दीक्षा हेतु','In-person Diksha in Vrindavan')}</option>
                  <option value="guidance">{tr('प्रारंभिक जानकारी / मार्गदर्शन','Preliminary Guidance')}</option>
                </select>
              </label>
            </div>
            <label>
              <span>{tr('आपकी जिज्ञासा या संदेश','Questions or Message')}</span>
              <textarea rows={3} value={message} onChange={e=>setMessage(e.target.value)} placeholder={tr('संभावित यात्रा तिथि या कोई प्रश्न लिखें…','Share preferred visit dates or questions…')}/>
            </label>
            <div className="contact-submit-row">
              <button type="submit" className="button" style={{width:'100%'}}><Send size={17}/>{tr('विवरण तैयार करें (WhatsApp / Email)','Prepare Inquiry (WhatsApp / Email)')}</button>
            </div>
          </form>}
        </div>
      </section>
    </div>
  </main>;
}
