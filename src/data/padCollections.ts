import {L,type Localized} from './content';

export type PadCollectionKey='ashtayam'|'mangalacharan'|'namavali'|'stotravali';
export type PadCollectionItem={slug:string;title:Localized;badge?:Localized;description:Localized};
export type PadCollectionGroup={id:string;title:Localized;hideHeading?:boolean;items:PadCollectionItem[]};
export type PadCollection={
  key:PadCollectionKey;
  path:string;
  title:Localized;
  description:Localized;
  groups:PadCollectionGroup[];
};

export const padCollections:Record<PadCollectionKey,PadCollection>={
  ashtayam:{
    key:'ashtayam',
    path:'/pad/ashtayam-seva',
    title:L('अष्टयाम सेवा पद्धति के पद','Ashtayam Seva Pads'),
    description:L('मंगल समय से शयन समय तक श्रीजी की नित्य अष्टयाम सेवा, भोग एवं आरती से संबंधित 15 पावन पद श्रेणियाँ।','15 sacred pad sections for Shriji’s daily Ashtayam seva, bhog and aarti from Mangal Samay to Shayan Samay.'),
    groups:[
      {
        id:'ashtayam-aarti-pads',
        title:L('अष्टयाम आरती एवं सेवा पद','Ashtayam Aarti & Seva Pads'),
        items:[
          {slug:'mangal-samay',title:L('मंगल समय','Mangal Samay'),badge:L('क्रम 1','Step 1'),description:L('प्रातःकालीन मंगल समय एवं जागरण सेवा के पावन पद।','Sacred pads for early morning Mangal Samay and awakening seva.')},
          {slug:'mangal-bhog',title:L('मंगल भोग','Mangal Bhog'),badge:L('क्रम 2','Step 2'),description:L('मंगल भोग समर्पण से संबंधित पावन पद।','Sacred pads for Mangal Bhog offering.')},
          {slug:'mangal-aarti',title:L('मंगल आरती','Mangal Aarti'),badge:L('क्रम 3','Step 3'),description:L('मंगल आरती सेवा में गाए जाने वाले पावन पद।','Sacred pads sung during Mangal Aarti seva.')},
          {slug:'shringar-dhup-aarti',title:L('श्रृंगार धूप आरती','Shringar Dhup Aarti'),badge:L('क्रम 4','Step 4'),description:L('श्रृंगार धूप आरती सेवा के पावन पद।','Sacred pads for Shringar Dhup Aarti seva.')},
          {slug:'shringar-bhog',title:L('श्रृंगार भोग','Shringar Bhog'),badge:L('क्रम 5','Step 5'),description:L('श्रृंगार भोग समर्पण से संबंधित पावन पद।','Sacred pads for Shringar Bhog offering.')},
          {slug:'shringar-aarti',title:L('श्रृंगार आरती','Shringar Aarti'),badge:L('क्रम 6','Step 6'),description:L('श्रीजी की श्रृंगार आरती सेवा के पावन पद।','Sacred pads for Shriji’s Shringar Aarti seva.')},
          {slug:'rajbhog-seva',title:L('राजभोग सेवा','Rajbhog Seva'),badge:L('क्रम 7','Step 7'),description:L('मध्याह्न राजभोग सेवा एवं समर्पण के पावन पद।','Sacred pads for midday Rajbhog seva and offering.')},
          {slug:'rajbhog-aarti',title:L('राजभोग आरती','Rajbhog Aarti'),badge:L('क्रम 8','Step 8'),description:L('राजभोग आरती सेवा में गाए जाने वाले पावन पद।','Sacred pads sung during Rajbhog Aarti seva.')},
          {slug:'achaman',title:L('आचमन','Achaman'),badge:L('क्रम 9','Step 9'),description:L('राजभोग उपरांत आचमन सेवा से संबंधित पावन पद।','Sacred pads for Achaman seva following Rajbhog.')},
          {slug:'utthapan',title:L('उत्थापन','Utthapan'),badge:L('क्रम 10','Step 10'),description:L('उत्थापन दर्शन एवं अपराह्न सेवा के पावन पद।','Sacred pads for Utthapan darshan and afternoon seva.')},
          {slug:'sandhya-bhog',title:L('संध्या भोग','Sandhya Bhog'),badge:L('क्रम 11','Step 11'),description:L('संध्या भोग समर्पण से संबंधित पावन पद।','Sacred pads for evening Sandhya Bhog offering.')},
          {slug:'sandhya-aarti',title:L('संध्या आरती','Sandhya Aarti'),badge:L('क्रम 12','Step 12'),description:L('संध्या आरती सेवा में गाए जाने वाले पावन पद।','Sacred pads sung during Sandhya Aarti seva.')},
          {slug:'shayan-bhog',title:L('शयन भोग','Shayan Bhog'),badge:L('क्रम 13','Step 13'),description:L('शयन भोग समर्पण से संबंधित पावन पद।','Sacred pads for nightly Shayan Bhog offering.')},
          {slug:'shayan-aarti',title:L('शयन आरती','Shayan Aarti'),badge:L('क्रम 14','Step 14'),description:L('शयन आरती सेवा में गाए जाने वाले पावन पद।','Sacred pads sung during Shayan Aarti seva.')},
          {slug:'shayan-samay',title:L('शयन समय','Shayan Samay'),badge:L('क्रम 15','Step 15'),description:L('रात्रिकालीन शयन समय एवं विश्राम सेवा के पावन पद।','Sacred pads for nightly Shayan Samay and rest seva.')},
        ],
      },
    ],
  },
  mangalacharan:{
    key:'mangalacharan',
    path:'/pad/mangalacharan',
    title:L('मंगलाचरण एवं वन्दना','Mangalacharan & Vandana'),
    description:L('मंगलाचरण, श्रीहित मंगलगान एवं आचार्य, इष्ट, गुरु तथा सेवक वन्दना का पावन संग्रह।','Sacred collection of Mangalacharan, Shri Hit Mangalgaan and Acharya, Ishta, Guru and Sevak Vandana.'),
    groups:[
      {
        id:'mangalacharan-all',
        title:L('मंगलाचरण एवं वन्दना','Mangalacharan & Vandana'),
        hideHeading:true,
        items:[
          {slug:'hit-mangalgaan',title:L('श्रीहित मंगलगान','Shri Hit Mangalgaan'),badge:L('5 पद','5 Pads'),description:L('श्रीहित मंगलगान के 5 पावन पद।','Five sacred pads of Shri Hit Mangalgaan.')},
          {slug:'mangalacharan-vandana',title:L('मंगलाचरण एवं वन्दना','Mangalacharan & Vandana'),badge:L('8 पद','8 Pads'),description:L('मंगलाचरण एवं वन्दना के 8 पावन पद।','Eight sacred pads of Mangalacharan & Vandana.')},
          {slug:'acharya-vandana',title:L('आचार्य वन्दना','Acharya Vandana'),description:L('श्री राधावल्लभ परम्परा के आचार्यों की पावन वन्दना।','Reverent invocation to the acharyas of the Radhavallabh tradition.')},
          {slug:'ishta-vandana',title:L('इष्ट वन्दना','Ishta Vandana'),description:L('इष्ट देव श्री राधावल्लभ लाल जू की पावन वन्दना।','Devotional invocation to the presiding deity Shri Radhavallabh Lal Ju.')},
          {slug:'guru-vandana',title:L('गुरु वन्दना','Guru Vandana'),description:L('श्री गुरु चरणों में समर्पित पावन वन्दना।','Sacred invocation offered at the lotus feet of the Guru.')},
          {slug:'sevak-vandana',title:L('श्री सेवक वन्दना','Shri Sevak Vandana'),description:L('श्री हित सेवक जी महाराज की पावन वन्दना।','Reverent invocation to Shri Hit Sevak Ji Maharaj.')},
        ],
      },
    ],
  },
  namavali:{
    key:'namavali',
    path:'/pad/namavali',
    title:L('नामावली','Namavali'),
    description:L('श्रीजी, श्रीवृन्दावनधाम, भक्त, रसिक एवं सखियों की पावन नामावलियों का संग्रह।','Sacred collection of Namavalis of Shriji, Shridham Vrindavan, devotees, rasik saints and sakhis.'),
    groups:[
      {
        id:'all-namavali',
        title:L('संपूर्ण नामावली संग्रह','Complete Namavali Collection'),
        items:[
          {slug:'lalju-namavali',title:L('श्रीलालजू की नामावली','Shri Lalju Ki Namavali'),badge:L('1 पद','1 Pad'),description:L('श्री राधावल्लभ लाल जू की पावन नामावली।','Sacred Namavali of Shri Radhavallabh Lal Ju.')},
          {slug:'priyaju-namavali',title:L('श्रीप्रियाजू की नामावली','Shri Priyaju Ki Namavali'),badge:L('3 पद','3 Pads'),description:L('श्री प्रिया जू की पावन नामावली के 3 पद।','Three sacred pads of Shri Priyaju Ki Namavali.')},
          {slug:'vrindavan-dham-namavali',title:L('श्रीवृन्दावनधाम नामावली','Shri Vrindavandham Namavali'),badge:L('2 पद','2 Pads'),description:L('पावन श्रीधाम वृन्दावन की नामावली के 2 पद।','Two sacred pads honoring Shridham Vrindavan.')},
          {slug:'radha-28-naam',title:L('श्रीराधा के 28 नाम','28 Sacred Names of Shri Radha'),badge:L('28 नाम','28 Names'),description:L('श्री राधारानी के पावन 28 नामों की नामावली।','Sacred recitation of the 28 holy names of Shri Radha Rani.')},
          {slug:'bhakt-namavali-22',title:L('भक्त नामावली / श्रीभक्त नामावली','Bhakt Namavali / Shri Bhakt Namavali'),badge:L('22 पद','22 Pads'),description:L('श्रीभक्त नामावली के 22 पावन पद।','Twenty-two sacred pads of Shri Bhakt Namavali.')},
          {slug:'bhakt-namavali-bayalis',title:L('भक्त नामावली (बयालीस लीला)','Bhakt Namavali (Bayalis Leela)'),badge:L('115 पद','115 Pads'),description:L('बयालीस लीला अंतर्गत भक्त नामावली के 115 पद।','115 pads of Bhakt Namavali from Bayalis Leela.')},
          {slug:'rasik-namavali',title:L('रसिक नामावली','Rasik Namavali'),badge:L('1 पद','1 Pad'),description:L('रसिक जनों के स्मरण हेतु पावन नामावली।','Sacred Namavali honoring the rasik saints.')},
          {slug:'sakhi-namavali',title:L('सखियों की नामावली','Sakhis Ki Namavali'),badge:L('39 पद','39 Pads'),description:L('श्रीजी की अंतरंग सखियों की नामावली के 39 पद।','Thirty-nine sacred pads honoring the sakhis.')},
        ],
      },
    ],
  },
  stotravali:{
    key:'stotravali',
    path:'/pad/stotravali',
    title:L('स्तोत्रावली','Stotravali'),
    description:L('प्रमुख स्तोत्र, अष्टक एवं गोपी गीत का पावन संग्रह।','Sacred collection of major stotras, ashtaks and Gopi Geet.'),
    groups:[
      {
        id:'stotra-ashtak-geet',
        title:L('स्तोत्र, अष्टक एवं गीत','Stotras, Ashtaks & Geet'),
        items:[
          {slug:'gopal-sahasranam',title:L('गोपाल सहस्रनाम स्तोत्रम्','Gopal Sahasranam Stotram'),badge:L('स्तोत्र','Stotra'),description:L('श्री गोपाल सहस्रनाम स्तोत्र का पावन पाठ।','Sacred recitation of the Gopal Sahasranam Stotram.')},
          {slug:'radha-kripa-kataksha',title:L('राधा कृपा कटाक्ष स्तोत्रम्','Radha Kripa Kataksha Stotram'),badge:L('अर्थ सहित','With meaning'),description:L('श्री राधा कृपा कटाक्ष स्तोत्रम् अर्थ सहित।','Shri Radha Kripa Kataksha Stotram with commentary.')},
          {slug:'krishnashtakam',title:L('कृष्णाष्टकम्','Krishnashtakam'),badge:L('अर्थ सहित','With meaning'),description:L('श्री कृष्णाष्टकम् पाठ अर्थ सहित।','Shri Krishnashtakam with meaning.')},
          {slug:'madhurashtakam',title:L('मधुराष्टकम्','Madhurashtakam'),badge:L('अर्थ सहित','With meaning'),description:L('श्री मधुराष्टकम् पाठ अर्थ सहित।','Shri Madhurashtakam with meaning.')},
          {slug:'bhaj-govindam',title:L('भज गोविन्दं (चर्पट पञ्जरिका स्तोत्र)','Bhaj Govindam (Charpat Panjarika Stotra)'),badge:L('स्तोत्र','Stotra'),description:L('प्रसिद्ध भज गोविन्दं (चर्पट पञ्जरिका) स्तोत्र का पाठ।','Sacred recitation of Bhaj Govindam (Charpat Panjarika Stotra).')},
          {slug:'gopi-geet',title:L('गोपी गीत','Gopi Geet'),badge:L('गीत','Geet'),description:L('श्रीमद्भागवत का पावन गोपी गीत।','The revered Gopi Geet from Shrimad Bhagavatam.')},
        ],
      },
    ],
  },
};

export const allPadCollectionItems=Object.values(padCollections).flatMap(col=>
  col.groups.flatMap(g=>
    g.items.map(item=>({
      ...item,
      collectionKey:col.key,
      collectionPath:col.path,
      collectionTitle:col.title,
      groupTitle:g.title,
    }))
  )
);
