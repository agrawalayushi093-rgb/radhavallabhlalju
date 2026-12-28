export type UtsavPadItem={slug:string;title:string;number?:number};
export type UtsavSubgroup={title?:string;pads:UtsavPadItem[]};
export type UtsavCategory={
  id:string;
  number:number;
  title:string;
  enTitle:string;
  groups:UtsavSubgroup[];
};

const mk=(prefix:string,list:string[],numbered=true):UtsavPadItem[]=>
  list.map((title,i)=>({
    slug:`${prefix}-${i+1}`,
    title,
    ...(numbered?{number:i+1}:{}),
  }));

export const utsavCategories:UtsavCategory[]=[
  {
    id:'hitotsav',
    number:1,
    title:'श्रीहितोत्सव',
    enTitle:'Shri Hitotsav',
    groups:[{
      pads:mk('hitotsav',[
        'श्रीहित मंगल गान',
        'मधुरीतु माधव मास सुहाई',
        'जै जै श्री हरिवंश गिरा रस गाइये',
        'जै जै श्री हरिवंश सुयश नित गाइये',
        'व्यास सुधा रस सागर तैं प्रगटे',
        'आज ब्रज आनन्द मोद भयो',
        'श्री द्विज राज भवन में रँगीली',
        'भैया हो अद्भुत मंगल आज',
        'अनूठा आज मंगल है',
        'फूली-फूली राधा आज मंगल गावै',
        'असीस',
        'श्री गुरुचरण वंदना',
        'गुरु वंदना ना दोहा',
        'श्री सेवकजीनी वंदना',
        'श्री हित हरिवंश महाप्रभुजी चरण वंदना',
        'हितोत्सव नी बधाई',
      ]),
    }],
  },
  {
    id:'radhashtami',
    number:2,
    title:'श्रीराधाष्टमी',
    enTitle:'Shri Radhashtami',
    groups:[{
      pads:mk('radhashtami',[
        'जै-जै श्रीवृषभानु कुंवरि गुन आगरी (श्रीप्रिया जू को मंगल)',
        'चलौ वृषभानु गोप के द्वार',
        'नमो-नमो पावन करन हित अनन्य हरिवंश',
        'प्रथम मास जब लाग्यो। हियौ अनुराग्यो',
        'प्रगटी श्रीवृषभान गोप कैं सोभा की निधि आई री',
        'भादौं सुदी आठैं उजियारी',
        'बरसाने वृषभान गोप घर सोभा की निधि आई री',
        'आजु बधाई है बरसाने',
        'बाजैं बधाईयाँ वो सैंयौ भानु दें दरबार',
        'हमारे माई नित ही मंगल चार',
        'असीस का पद',
        'श्रीप्रिया जू की जन्म बधाई',
        'श्रीलाड़िली जू के पालने के पद',
        'श्रीलाड़िली जू की छठी कौ मंगल',
        'श्रीलाड़िली जू के दसूठन कौ मंगल',
      ]),
    }],
  },
  {
    id:'hitsevak-janmotsav',
    number:3,
    title:'श्रीहितसेवक जन्मोत्सव',
    enTitle:'Shri Hitsevak Janmotsav',
    groups:[
      {
        title:'मंगल के पद',
        pads:mk('sevak-mangal',[
          'जै जै श्रीहरिवंश व्यास कुल मण्डना',
          'जै-जै श्रीहरिवंश हृदौ सेवक उदै',
          'वंदौं सेवक सुमति सार श्रुति उद्धर्यौं',
          'जै जै श्री सेवक निज हरिवंश के',
          'जै जै श्रीसेवक सुनाद कुल मंडना',
        ]),
      },
      {
        title:'बधाई के पद',
        pads:mk('sevak-badhai',[
          'प्रथम श्रीसेवक पद सिर नाऊँ',
          'देखौ माई! अद्भुत वरषा आई',
          'सेवक-मत परमान हमारेँ',
          'आयौ हित सुरस पिवावन हे',
          'प्रगट्यौ रे प्रगट्यौ आज हित प्यारे कौ प्यारौ',
          'पुनि-पुनि सेवक पद सिर नैहौं',
          'सावन तीज सुहाई आई',
          'भैया आजु अद्भुत मंगल छायो',
          'रसिक मिलि गावत आजु बधाई',
        ]),
      },
      {
        title:'असीस के पद',
        pads:mk('sevak-asees',[
          'वधू सब मूद भर देत असीस',
        ],false),
      },
    ],
  },
  {
    id:'jhulan-utsav',
    number:4,
    title:'झूलन उत्सव',
    enTitle:'Jhulan Utsav',
    groups:[
      {
        title:'झूलन के पद',
        pads:mk('jhulan-pad',[
          'झूलत दोऊ नवल किशोर',
          'हिंडोरे दोऊ झूलत री सुरंग चूनरी पहिरें',
          'प्यारी झूलन पधारौ झुकि आये बदरा',
          'रँगीले हिंडोरे रँगीले बिहारी',
          'सावन तीज सुहाई माई दोऊ मिलि झूलहीं हो',
          'रसिया पिय झुलावे हैं हो, प्यारी जू नै',
          'झूलत लाड़िली लाल हिंडोरें',
          'झूलत दोऊ सुन्दर रंग हिंडोरें',
          'झूलत कमल नैन सुकुमार',
          'झूलत नवल प्रिया संग प्रीतम झोटा झकोरत हा-हा खाई',
          'चित्र विचित्र बनायौ, सुभग हिंडोरना',
          'झूलत दंपति अति रंग भीने',
        ]),
      },
      {
        title:'झूलन भोग के पद',
        pads:mk('jhulan-bhog',[
          'झूलत भोग लगावें श्रीराधावल्लभ',
          'अधिक हेत सौं ल्याई',
        ],false),
      },
    ],
  },
  {
    id:'khichdi-utsav',
    number:5,
    title:'खिचड़ी उत्सव',
    enTitle:'Khichdi Utsav',
    groups:[{
      pads:mk('khichdi',[
        'वंदना के पद',
        'सुरतान्त के पद',
        'भोग के पद',
        'मंगला आरती',
        'खिचड़ी उत्सव की संपूर्ण पद शृंखला',
        'खिचड़ी उत्सव के पद (35 पद)',
      ]),
    }],
  },
  {
    id:'raas-sharad',
    number:6,
    title:'रास – शरद उत्सव के पद',
    enTitle:'Raas – Sharad Utsav Pads',
    groups:[{
      pads:mk('raas-sharad',[
        'मोहन मदन त्रिभंगी मोहन मुनि मन रंगी',
        'लाल की रूप माधुरी नैनन निरख नैक सखी',
        'चलहि राधिके सुजान तेरे हित सुख निधान',
        'खेलत रास रसिक ब्रज-मंडन',
        'आजु गोपाल रास रस खेलत',
        'आजु वन नीकौ रास बनायौ',
        'खेलत रास दुलहिनी-दूलहु',
        'मदन मथन घन निकुंज खेलत हरि',
        'रास में रसिक मोहन बने भामिनी',
        'मोहनी-मोहन रंगे, प्रेम सुरंगे',
        'श्याम सँग राधिका रासमंडल बनी',
        'सुधंग नाँचत नवल किशोरी',
        'वृषभानुनंदिनी मधुर कल गावै',
        'वैणु माई बाजे वंशीवट',
      ]),
    }],
  },
  {
    id:'vyahula-vivah',
    number:7,
    title:'ब्याहुला (विवाहोत्सव)',
    enTitle:'Vyahula (Vivahotsav)',
    groups:[{
      pads:mk('vivah',[
        'ब्याहुला',
        'विवाह उत्सव के पद (35 पद)',
      ],false),
    }],
  },
  {
    id:'ras-jyaunar-annakoot',
    number:8,
    title:'रस ज्यौनार – अन्नकूट महोत्सव',
    enTitle:'Ras Jyaunar – Annakoot Mahotsav',
    groups:[],
  },
  {
    id:'van-vihar',
    number:9,
    title:'वन विहार उत्सव',
    enTitle:'Van Vihar Utsav',
    groups:[],
  },
  {
    id:'gulab-dol',
    number:10,
    title:'गुलाब डोल उत्सव',
    enTitle:'Gulab Dol Utsav',
    groups:[{
      pads:mk('gulab-dol',[
        'झूलत फूल भइ अति अति भारी',
        'झुलत रंगीले दोऊ फूलत छबीली',
        'बन्यो फुलन डोल सुहावनौं',
        'फूलो में सज रहे है',
      ]),
    }],
  },
  {
    id:'patotsav',
    number:11,
    title:'श्रीराधावल्लभलाल पाटोत्सव',
    enTitle:'Shri Radhavallabhlal Patotsav',
    groups:[{
      pads:mk('patotsav',[
        'जै जै श्रीवृंदावन',
        'श्री वृंदावन तोही करूं प्रणाम',
        'वृंदावन की शोभा देखे मेरे नैन सिरात',
        'आजु बधाई सबन सुहाई श्रीहरिवंश सुधाम',
      ]),
    }],
  },
  {
    id:'krishna-janmashtami',
    number:12,
    title:'श्री कृष्ण जन्माष्टमी',
    enTitle:'Shri Krishna Janmashtami',
    groups:[{
      pads:mk('janmashtami',[
        'श्रीलाल जू की जन्म-बधाई',
        'श्रीलाल जू के पलना के पद',
        'श्रीलाल जू की छठी के पद',
        'श्रीलाल जू के दसूठन कौ मंगल-छन्द',
      ],false),
    }],
  },
  {
    id:'bhaktarchan',
    number:13,
    title:'भक्तार्चन',
    enTitle:'Bhaktarchan',
    groups:[{
      pads:mk('bhaktarchan',[
        'भक्तार्चन',
        'रसिक भक्तार्चन',
      ],false),
    }],
  },
];

export type FlatUtsavPad={
  slug:string;
  title:string;
  categoryTitle:string;
  categoryEnTitle:string;
  categoryId:string;
  subgroupTitle?:string;
};

export const allUtsavPads:FlatUtsavPad[]=utsavCategories.flatMap(cat=>
  cat.groups.flatMap(g=>
    g.pads.map(p=>({
      slug:p.slug,
      title:p.title,
      categoryTitle:cat.title,
      categoryEnTitle:cat.enTitle,
      categoryId:cat.id,
      subgroupTitle:g.title,
    }))
  )
);
