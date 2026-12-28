import {Link} from 'react-router-dom';
import {Stethoscope,Shirt,Waves,HandHeart,HeartHandshake,Trees,MapPinned} from 'lucide-react';
import {useLang} from './Language';
import {Reveal} from './Ornaments';
import {trustActivities,type TrustActivity} from '../data/content';

const iconMap:Record<TrustActivity['icon'],typeof Stethoscope>={
  medical:Stethoscope,
  clothes:Shirt,
  yamuna:Waves,
  sadhu:HandHeart,
  gau:HeartHandshake,
  trees:Trees,
  yatra:MapPinned,
};

export function TrustCardItem({item}:{item:TrustActivity}){
  const {t,tr}=useLang();
  const Icon=iconMap[item.icon];
  return <article className="trust-card">
    <div className="medallion trust-card-icon"><Icon strokeWidth={1.5} size={27}/></div>
    <h3>{t(item.title)}</h3>
    <p>{t(item.description)}</p>
    <Link className="text-link trust-card-link" to={`/trust/${item.slug}`}>{tr('विस्तार से जानें','View More')}</Link>
  </article>;
}

export function TrustSevaCards(){
  return <div className="trust-cards">
    {trustActivities.map(item=><Reveal key={item.slug} className="trust-card-reveal"><TrustCardItem item={item}/></Reveal>)}
  </div>;
}
