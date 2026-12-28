import {useEffect,useState,type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {CheckCircle2,Mail,MapPin,MessageCircle,Phone,Send} from 'lucide-react';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {site} from '../data/content';

export function ContactPage(){
  const {t,tr}=useLang();
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [email,setEmail]=useState('');
  const [subject,setSubject]=useState('seva');
  const [message,setMessage]=useState('');
  const [submitted,setSubmitted]=useState(false);

  useEffect(()=>{
    document.title=`${tr('संपर्क','Contact')} | ${t(site.name)}`;
  },[t,tr]);

  const subjectLabels:Record<string,string>={
    general:tr('सामान्य जानकारी','General Inquiry'),
    seva:tr('सेवा मनोरथ','Seva Manorath'),
    diksha:tr('गुरु दीक्षा','Guru Diksha'),
    darshan:tr('दर्शन एवं उत्सव','Darshan & Festivals'),
    trust:tr('ट्रस्ट सेवा','Trust Seva'),
  };

  function handleSubmit(e:FormEvent){
    e.preventDefault();
    if(!name.trim()||!message.trim())return;
    setSubmitted(true);
  }

  function openWhatsApp(){
    const text=[
      `जय श्री हरिवंश`,
      `नाम: ${name||'-'}`,
      phone?`फ़ोन: ${phone}`:'',
      email?`ईमेल: ${email}`:'',
      `विषय: ${subjectLabels[subject]}`,
      `संदेश: ${message||'-'}`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer');
  }

  const mapsQuery=encodeURIComponent('Shri Radhavallabh Lal Ji Mandir, Vrindavan, Mathura, Uttar Pradesh 281121');

  return <main id="main" className="inner-page contact-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('संपर्क','Contact')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('संपर्क करें','Contact Us')}</h1>
      <Divider/>
      <p>{tr('श्री राधावल्लभ लाल जी मंदिर कार्यालय, सेवा मनोरथ, गुरु दीक्षा एवं अन्य जानकारी के लिए हमसे संपर्क करें।','Reach out to Shri Radhavallabh Lal Ji Mandir for seva manorath, guru diksha and general inquiries.')}</p>
    </header>

    <div className="container inner-content contact-body">
      <div className="contact-cards-grid">
        <a href={`tel:${site.contact.phone.replace(/\s+/g,'')}`} className="contact-info-card">
          <span className="contact-card-icon"><Phone size={24} strokeWidth={1.6}/></span>
          <small>{tr('फ़ोन / कॉल करें','Call Us')}</small>
          <strong>{site.contact.phone}</strong>
        </a>
        <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="contact-info-card whatsapp">
          <span className="contact-card-icon"><MessageCircle size={24} strokeWidth={1.6}/></span>
          <small>{tr('व्हाट्सऐप चैट','WhatsApp Chat')}</small>
          <strong>{site.contact.phone}</strong>
        </a>
        <a href={`mailto:${site.contact.email}`} className="contact-info-card">
          <span className="contact-card-icon"><Mail size={24} strokeWidth={1.6}/></span>
          <small>{tr('ईमेल पता','Email Address')}</small>
          <strong className="contact-email">{site.contact.email}</strong>
        </a>
        <a href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener noreferrer" className="contact-info-card">
          <span className="contact-card-icon"><MapPin size={24} strokeWidth={1.6}/></span>
          <small>{tr('मंदिर पता','Temple Address')}</small>
          <strong>{tr('श्रीधाम वृन्दावन, मथुरा (उ.प्र.) - 281121','Vrindavan, Mathura, UP - 281121')}</strong>
        </a>
      </div>

      <div className="contact-main-grid">
        <section className="contact-box" aria-labelledby="contact-details-heading">
          <h2 id="contact-details-heading">{tr('मंदिर संपर्क विवरण','Temple Information')}</h2>
          <Divider/>
          <div className="contact-detail-list">
            <p><MapPin size={18}/><span><strong>{t(site.name)}</strong><br/>{site.contact.address}</span></p>
            <p><Phone size={18}/><span><strong>{tr('फ़ोन / व्हाट्सऐप','Phone / WhatsApp')}:</strong> <a href={`tel:${site.contact.phone.replace(/\s+/g,'')}`}>{site.contact.phone}</a></span></p>
            <p><Mail size={18}/><span><strong>{tr('ईमेल','Email')}:</strong> <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></span></p>
          </div>
          <div className="contact-map-wrap">
            <iframe
              title={tr('श्री राधावल्लभ लाल जी मंदिर वृन्दावन मानचित्र','Shri Radhavallabh Lal Ji Mandir Vrindavan Map')}
              src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="contact-box" aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading">{tr('संदेश भेजें','Send a Message')}</h2>
          <Divider/>

          {submitted?<div className="contact-success">
            <CheckCircle2 size={42}/>
            <h3>{tr('आपका संदेश तैयार है','Your message is ready')}</h3>
            <p>{tr('कृपया नीचे दिए बटन से अपना संदेश सीधे व्हाट्सऐप या ईमेल द्वारा मंदिर कार्यालय को भेजें।','Please use the buttons below to send your message directly to the temple via WhatsApp or Email.')}</p>
            <div className="button-row" style={{justifyContent:'center'}}>
              <button type="button" className="button" onClick={openWhatsApp}><MessageCircle size={17}/>{tr('व्हाट्सऐप पर भेजें','Send on WhatsApp')}</button>
              <a className="button secondary" href={`mailto:${site.contact.email}?subject=${encodeURIComponent(subjectLabels[subject])}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`)}`}><Mail size={17}/>{tr('ईमेल से भेजें','Send via Email')}</a>
            </div>
            <button type="button" className="text-link" onClick={()=>{setSubmitted(false);setName('');setPhone('');setEmail('');setMessage('');}}>{tr('नया संदेश लिखें','Send another message')}</button>
          </div>:<form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>{tr('आपका नाम *','Your Name *')}</span>
              <input required value={name} onChange={e=>setName(e.target.value)} placeholder={tr('पूरा नाम लिखें','Enter your full name')}/>
            </label>
            <div className="contact-form-row">
              <label>
                <span>{tr('फ़ोन / व्हाट्सऐप','Phone / WhatsApp')}</span>
                <input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91"/>
              </label>
              <label>
                <span>{tr('ईमेल पता','Email Address')}</span>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
              </label>
            </div>
            <label>
              <span>{tr('विषय','Subject')}</span>
              <select value={subject} onChange={e=>setSubject(e.target.value)}>
                {Object.entries(subjectLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label>
              <span>{tr('संदेश *','Message *')}</span>
              <textarea required rows={4} value={message} onChange={e=>setMessage(e.target.value)} placeholder={tr('अपना प्रश्न या सेवा मनोरथ विवरण लिखें…','Write your question or seva inquiry…')}/>
            </label>
            <div className="button-row contact-submit-row">
              <button type="submit" className="button"><Send size={17}/>{tr('संदेश भेजें','Submit Message')}</button>
              <button type="button" className="button secondary" onClick={openWhatsApp}><MessageCircle size={17}/>{tr('व्हाट्सऐप पर भेजें','WhatsApp Directly')}</button>
            </div>
          </form>}
        </section>
      </div>
    </div>
  </main>;
}
