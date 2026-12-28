import {L,type Localized} from './content';

export type RasikEntry={
  slug:string;
  group:'rasik-sant'|'bhakt-charitra';
  number?:number;
  title:Localized;
  badge:Localized;
  proposed?:boolean;
};

export const rasikSaints:RasikEntry[]=[
  {slug:'hit-sevak-ji',group:'rasik-sant',title:L('श्री हित सेवक जी का जीवन परिचय','Life of Shri Hit Sevak Ji'),badge:L('रसिक संत','Rasik Saint')},
  {slug:'hit-dhruvdas-ji',group:'rasik-sant',title:L('श्री हित ध्रुवदास जी का जीवन परिचय','Life of Shri Hit Dhruvdas Ji'),badge:L('रसिक संत','Rasik Saint')},
  {slug:'anya-rasik-sant',group:'rasik-sant',title:L('संप्रदाय के अन्य रसिक संतों का जीवन परिचय','Lives of Other Rasik Saints of the Tradition'),badge:L('प्रस्तावित','Proposed'),proposed:true},
];

export const bhaktCharitra:RasikEntry[]=[
  [1,'narvahan-ji','श्री नरवाहन जी','Shri Narvahan Ji'],
  [2,'hariram-vyas-ji','श्री हरिराम व्यास जी','Shri Hariram Vyas Ji'],
  [3,'chhabiledas-ji','श्री छबीलेदास जी','Shri Chhabiledas Ji'],
  [4,'naharmal-ji','श्री नाहरमल जी','Shri Naharmal Ji'],
  [5,'vitthaldas-ji','श्री विट्ठलदास जी','Shri Vitthaldas Ji'],
  [6,'mohandas-ji','श्री मोहनदास जी','Shri Mohandas Ji'],
  [7,'navaldas-ji','श्री नवलदास जी','Shri Navaldas Ji'],
  [8,'haridas-ji-tuladhar','श्री हरिदास जी तुलाधार','Shri Haridas Ji Tuladhar'],
  [9,'parmananddas-ji','श्री परमानन्ददास जी','Shri Parmananddas Ji'],
  [10,'prabodhanand-saraswati-ji','श्री प्रबोधानन्द सरस्वती जी','Shri Prabodhanand Saraswati Ji'],
  [11,'karmathibai-ji','श्री कर्मठीबाई जी','Shri Karmathibai Ji'],
  [12,'damodardas-ji-sevak-ji','श्री दामोदरदास जी ‘सेवक जी’','Shri Damodardas Ji “Sevak Ji”'],
  [13,'chaturbhujdas-ji','श्री चतुर्भुजदास जी','Shri Chaturbhujdas Ji'],
  [14,'sundardas-ji','श्री सुन्दरदास जी','Shri Sundardas Ji'],
  [15,'khargsen-ji','श्री खरगसेन जी','Shri Khargsen Ji'],
  [16,'ganga-yamuna-bai-ji','श्री गंगा-यमुना बाई जी','Shri Ganga-Yamuna Bai Ji'],
  [17,'harivanshdas-ji-kayastha','श्री हरिवंशदास जी कायस्थ','Shri Harivanshdas Ji Kayastha'],
  [18,'jaimal-ji','श्री जयमल जी','Shri Jaimal Ji'],
  [19,'bhuvan-ji','श्री भुवन जी','Shri Bhuvan Ji'],
  [20,'jaswant-ji-rathore','श्री जसवन्त जी राठौर','Shri Jaswant Ji Rathore'],
  [21,'lalswami-ji','श्री लालस्वामी जी','Shri Lalswami Ji'],
  [22,'damodarswami-ji','श्री दामोदरस्वामी जी','Shri Damodarswami Ji'],
  [23,'dhruvdas-ji','श्री ध्रुवदास जी','Shri Dhruvdas Ji'],
  [24,'nagri-das-ji','श्री नागरीदास जी','Shri Nagridas Ji'],
  [25,'bhagmati-ji','श्री भागमती जी','Shri Bhagmati Ji'],
  [26,'haridas-ji-tunwar','श्री हरिदास जी तूंवर','Shri Haridas Ji Tunwar'],
  [27,'govinddas-ji','श्री गोविन्ददास जी','Shri Govinddas Ji'],
  [28,'kalyan-pujari-ji','श्री कल्याणपुजारी जी','Shri Kalyanpujari Ji'],
  [29,'shyamshah-ji-tunwar','श्री श्यामशाह जी तूंवर','Shri Shyamshah Ji Tunwar'],
  [30,'kanharswami-harikrishna-pujari-ji','श्री कन्हरस्वामी जी एवं श्री हरिकृष्ण पुजारी जी','Shri Kanharswami Ji & Shri Harikrishna Pujari Ji'],
  [31,'rasikdas-ji','श्री रसिकदास जी','Shri Rasikdas Ji'],
  [32,'mohandas-madhuridas-ji','श्री मोहनदास जी एवं श्री माधुरीदास जी','Shri Mohandas Ji & Shri Madhuridas Ji'],
  [33,'dwarikadas-ji','श्री द्वारिकादास जी','Shri Dwarikadas Ji'],
  [34,'puhukardas-ji','श्री पुहुकरदास जी','Shri Puhukardas Ji'],
].map(([num,slug,hi,en])=>({
  slug:String(slug),
  group:'bhakt-charitra' as const,
  number:Number(num),
  title:L(String(hi),String(en)),
  badge:L(`भक्त चरित्र #${num}`,`Bhakt #${num}`),
}));

export const allRasikEntries:RasikEntry[]=[...rasikSaints,...bhaktCharitra];
