import {useEffect,useMemo,useState} from 'react';
import {Sunrise,Flame,Flower2,UtensilsCrossed,Bell,Sunset,Moon,Clock} from 'lucide-react';
import {useLang} from './Language';
import {darshanConfig,type Localized} from '../data/content';
import {computeDarshan} from '../services/content';

type AartiMeta={key:string;short:Localized;full:Localized;icon:typeof Sunrise;pos:'top'|'bottom';pct:number};

const defaultAartis:AartiMeta[]=[
  {key:'mangala',short:{hi:'मंगला',en:'Mangala'},full:{hi:'मंगला आरती',en:'Mangala Aarti'},icon:Sunrise,pos:'top',pct:6},
  {key:'dhup',short:{hi:'धूप',en:'Dhup'},full:{hi:'धूप आरती',en:'Dhup Aarti'},icon:Flame,pos:'bottom',pct:24},
  {key:'shringar',short:{hi:'श्रृंगार',en:'Shringar'},full:{hi:'श्रृंगार आरती',en:'Shringar Aarti'},icon:Flower2,pos:'top',pct:36},
  {key:'rajbhog',short:{hi:'राजभोग',en:'Rajbhog'},full:{hi:'राजभोग आरती',en:'Rajbhog Aarti'},icon:UtensilsCrossed,pos:'bottom',pct:53},
  {key:'utthapan',short:{hi:'उत्थापन',en:'Utthapan'},full:{hi:'उत्थापन आरती',en:'Utthapan Aarti'},icon:Bell,pos:'top',pct:72},
  {key:'sandhya',short:{hi:'संध्या',en:'Sandhya'},full:{hi:'संध्या आरती',en:'Sandhya Aarti'},icon:Sunset,pos:'bottom',pct:82},
  {key:'shayan',short:{hi:'शयन',en:'Shayan'},full:{hi:'शयन आरती',en:'Shayan Aarti'},icon:Moon,pos:'top',pct:94},
];

function getISTParts(date:Date){
  const parts=new Intl.DateTimeFormat('en-GB',{
    timeZone:'Asia/Kolkata',
    hour:'2-digit',
    minute:'2-digit',
    second:'2-digit',
    hourCycle:'h23',
  }).formatToParts(date);
  const num=(k:string)=>Number(parts.find(p=>p.type===k)?.value??0);
  return {hour:num('hour'),minute:num('minute'),second:num('second')};
}

function format12(hhmm:string){
  const [hStr,mStr]=hhmm.split(':');
  const h=Number(hStr);
  const suffix=h>=12?'PM':'AM';
  const h12=h%12||12;
  return `${h12}:${mStr} ${suffix}`;
}

function AnalogISTClock({now}:{now:Date}){
  const {lang,tr}=useLang();
  const {hour,minute,second}=getISTParts(now);
  const secDeg=second*6;
  const minDeg=minute*6+second*0.1;
  const hrDeg=(hour%12)*30+minute*0.5;
  const digital=now.toLocaleTimeString('en-US',{
    timeZone:'Asia/Kolkata',
    hour:'numeric',
    minute:'2-digit',
    second:'2-digit',
    hour12:true,
  });
  const dateLabel=now.toLocaleDateString(lang==='hi'?'hi-IN':'en-IN',{
    timeZone:'Asia/Kolkata',
    weekday:'short',
    day:'numeric',
    month:'short',
  });

  const ticks=useMemo(()=>Array.from({length:60},(_,i)=>i),[]);
  const numerals=useMemo(()=>Array.from({length:12},(_,i)=>i+1),[]);

  return <div className="ashtayam-clock-col">
    <div className="analog-clock" role="img" aria-label={tr(`भारतीय मानक समय ${digital}`,`Indian Standard Time ${digital}`)}>
      <svg viewBox="0 0 240 240">
        <defs>
          <linearGradient id="bezel-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e5c879"/>
            <stop offset="50%" stopColor="#b88d35"/>
            <stop offset="100%" stopColor="#e1c16b"/>
          </linearGradient>
          <radialGradient id="dial-cream" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="var(--clock-face-hi)"/>
            <stop offset="100%" stopColor="var(--clock-face-lo)"/>
          </radialGradient>
        </defs>
        <circle cx="120" cy="120" r="115" fill="url(#bezel-gold)"/>
        <circle cx="120" cy="120" r="106" fill="var(--clock-rim)"/>
        <circle cx="120" cy="120" r="102" fill="url(#dial-cream)"/>

        {ticks.map(i=>{
          const angle=i*6*Math.PI/180;
          const isHr=i%5===0;
          const r1=isHr?92:96;
          const r2=100;
          return <line
            key={i}
            x1={120+r1*Math.sin(angle)}
            y1={120-r1*Math.cos(angle)}
            x2={120+r2*Math.sin(angle)}
            y2={120-r2*Math.cos(angle)}
            stroke="var(--clock-tick)"
            strokeWidth={isHr?2:0.9}
            opacity={isHr?0.85:0.45}
          />;
        })}

        {numerals.map(n=>{
          const angle=n*30*Math.PI/180;
          const x=120+79*Math.sin(angle);
          const y=120-79*Math.cos(angle);
          return <text
            key={n}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--clock-num)"
            fontSize="13.5"
            fontFamily="var(--heading)"
            fontWeight="600"
          >{n}</text>;
        })}

        <text x="120" y="76" textAnchor="middle" fill="var(--clock-label)" fontSize="9.5" fontFamily="var(--heading)" fontWeight="600">श्री राधावल्लभ</text>
        <text x="120" y="90" textAnchor="middle" fill="var(--clock-sub)" fontSize="6.8" letterSpacing="1.6">VRINDAVAN · IST</text>

        <line x1="120" y1="120" x2="120" y2="68" stroke="var(--clock-hand)" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${hrDeg} 120 120)`}/>
        <line x1="120" y1="120" x2="120" y2="46" stroke="var(--clock-hand)" strokeWidth="2.8" strokeLinecap="round" transform={`rotate(${minDeg} 120 120)`}/>
        <line x1="120" y1="136" x2="120" y2="34" stroke="#b5333d" strokeWidth="1.4" strokeLinecap="round" transform={`rotate(${secDeg} 120 120)`}/>
        <circle cx="120" cy="120" r="5" fill="#b5333d"/>
        <circle cx="120" cy="120" r="2" fill="#e5c879"/>
      </svg>
    </div>
    <div className="analog-digital">{digital}</div>
    <small className="analog-caption">{tr('भारतीय समय · वृन्दावन','IST · Vrindavan')} · {dateLabel}</small>
  </div>;
}

export function AshtayamClock(){
  const {t,tr}=useLang();
  const [now,setNow]=useState(()=>new Date());
  const [season,setSeason]=useState<'winter'|'summer'>(darshanConfig.season);

  useEffect(()=>{
    const id=setInterval(()=>setNow(new Date()),1000);
    return()=>clearInterval(id);
  },[]);

  const slots=darshanConfig[season];
  const hasVerified=darshanConfig.verified&&slots.length>0;
  const result=hasVerified?computeDarshan(now,slots):null;
  const rem=result?.remaining??0;
  const hrs=Math.floor(rem/3600);
  const mins=Math.floor((rem%3600)/60);

  const nowParts=getISTParts(now);
  const nowSec=nowParts.hour*3600+nowParts.minute*60+nowParts.second;
  const toSec=(hhmm:string)=>{const [h,m]=hhmm.split(':').map(Number);return h*3600+m*60;};

  const cards=defaultAartis.map((meta,idx)=>{
    const slot=hasVerified?slots[idx]:undefined;
    let status:'pending'|'done'|'active'|'next'|'upcoming'='pending';
    if(hasVerified&&slot){
      if(result?.active===slot)status='active';
      else if(result?.next===slot)status='next';
      else if(toSec(slot.end)<=nowSec)status='done';
      else status='upcoming';
    }
    return {meta,slot,status};
  });

  const statusText=(s:typeof cards[number]['status'])=>{
    if(s==='active')return tr('अभी','Now');
    if(s==='next')return tr('अगली','Next');
    if(s==='done')return tr('सम्पन्न','Done');
    if(s==='upcoming')return tr('आगामी','Upcoming');
    return tr('प्रतीक्षित','Pending');
  };

  return <div className="ashtayam-board">
    <AnalogISTClock now={now}/>

    <div className="ashtayam-right">
      <div className="ashtayam-status-card">
        <div className="ashtayam-status-icon"><Clock size={22}/></div>
        <div className="ashtayam-status-copy">
          <small>
            {hasVerified
              ?(result?.active?tr('दर्शन खुले · सेवा काल','Darshan open · Seva in progress'):tr('पट बंद · दर्शन विराम','Curtains closed · Between darshans'))
              :tr('आधिकारिक समय सारणी प्रतीक्षित','Official timetable pending confirmation')}
          </small>
          <h3>
            {hasVerified
              ?(result?.active?`${tr('अभी','Now')}: ${t(result.active.label)}`:result?.next?`${tr('अगली','Next')}: ${t(result.next.label)}`:tr('दर्शन स्थिति','Darshan status'))
              :tr('मंगला से शयन — अष्टयाम सेवा','Mangala to Shayan — Ashtayam Seva')}
          </h3>
          <p>
            {hasVerified&&result
              ?(result.active
                ?`${tr('समापन','Closes')} ${format12(result.active.end)} · ${hrs} ${tr('घं','h')} ${mins} ${tr('मि में','m left')}`
                :result.next
                  ?`${tr('खुलेंगे','Opens')} ${format12(result.next.start)} · ${hrs} ${tr('घं','h')} ${mins} ${tr('मि में','m')}`
                  :'')
              :tr('मंदिर द्वारा शीत एवं ग्रीष्मकालीन समय उपलब्ध कराए जाने पर लाइव स्थिति एवं उलटी गिनती सक्रिय होगी।','Live status and countdown will activate once verified winter and summer timings are provided by the temple.')}
          </p>
        </div>
      </div>

      <div className="ashtayam-schedule-card">
        <div className="ashtayam-schedule-head">
          <h3>{tr('श्रीजी का दिन — मंगला से शयन','Shriji’s Day — Mangala to Shayan')}</h3>
          <div className="ashtayam-season-wrap">
            <div className="season-toggle" role="group" aria-label={tr('ऋतु समय','Season timings')}>
              <button type="button" className={season==='winter'?'active':''} aria-pressed={season==='winter'} onClick={()=>setSeason('winter')}>{tr('शीत','Winter')}</button>
              <button type="button" className={season==='summer'?'active':''} aria-pressed={season==='summer'} onClick={()=>setSeason('summer')}>{tr('ग्रीष्म','Summer')}</button>
            </div>
            <small>{hasVerified?tr('सत्यापित समय सारणी','Verified schedule'):tr('समय: मंदिर पुष्टि प्रतीक्षित','Timings pending confirmation')}</small>
          </div>
        </div>

        <div className="ashtayam-timeline" aria-hidden="true">
          <div className="timeline-track"/>
          {cards.map(({meta,slot,status})=>{
            const Icon=meta.icon;
            return <div
              key={meta.key}
              className={`timeline-node ${meta.pos} ${status}`}
              style={{left:`${meta.pct}%`}}
            >
              <div className="timeline-label">
                <span><Icon size={13}/>{t(meta.short)}</span>
                <small>{slot?format12(slot.start):tr('प्रतीक्षित','Pending')}</small>
              </div>
              <span className="timeline-dot"/>
            </div>;
          })}
        </div>

        <div className="ashtayam-legend">
          <span><i className="leg open"/>{tr('दर्शन खुले (सेवा काल)','Darshan open')}</span>
          <span><i className="leg active"/>{tr('अभी चल रही','In progress')}</span>
          <span><i className="leg done"/>{tr('आज सम्पन्न','Completed')}</span>
          <span><i className="leg closed"/>{tr('पट बंद','Closed')}</span>
          <span><i className="leg now"/>{tr('अभी (IST)','Now (IST)')}</span>
        </div>

        <div className="aarti-cards">
          {cards.map(({meta,slot,status})=>{
            const Icon=meta.icon;
            return <div key={meta.key} className={`aarti-card ${status}`}>
              <Icon size={19} strokeWidth={1.6} className="aarti-card-icon"/>
              <h4>{t(meta.full)}</h4>
              <p>{slot?`${format12(slot.start)} – ${format12(slot.end)}`:tr('समय प्रतीक्षित','Time pending')}</p>
              <span className={`aarti-pill ${status}`}>{statusText(status)}</span>
            </div>;
          })}
        </div>
      </div>
    </div>
  </div>;
}
