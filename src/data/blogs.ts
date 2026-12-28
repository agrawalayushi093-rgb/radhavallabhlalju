import {L,type Localized} from './content';

export type BlogPost={
  slug:string;
  category:Localized;
  image?:string;
  title:Localized;
  excerpt:Localized;
  readTime:Localized;
  body:{hi:string[];en:string[]};
  cta?:{label:Localized;to:string};
};

export const blogPosts:BlogPost[]=[
  {
    slug:'ashtayam-seva-parampara',
    category:L('सेवा एवं दर्शन','Seva & Darshan'),
    title:L('अष्टयाम सेवा का पावन क्रम — मंगला से शयन तक','The Sacred Rhythm of Ashtayam Seva — From Mangala to Shayan'),
    excerpt:L('श्री राधावल्लभ लाल जी मंदिर में दिन के आठों प्रहर की नित्य सेवा, भोग और आरती दर्शन की भावपूर्ण परम्परा का परिचय।','An introduction to the eight-period daily seva, bhog and aarti darshan tradition at Shri Radhavallabh Lal Ji Mandir.'),
    readTime:L('३ मिनट पाठ','3 min read'),
    body:{
      hi:[
        'श्रीधाम वृन्दावन स्थित श्री राधावल्लभ लाल जी मंदिर में सेवा केवल एक पूजा-पद्धति नहीं, अपितु प्रियतम-प्रिया के नित्य विहार में सहचरी भाव से समर्पित जीवन-धारा है। मंगला आरती से लेकर शयन आरती तक प्रत्येक प्रहर के दर्शन और श्रृंगार ऋतु एवं भाव के अनुरूप बदलते रहते हैं।',
        'शीत और ग्रीष्म ऋतु के अनुसार दर्शन और आरती समय में परंपरागत परिवर्तन किया जाता है, ताकि श्रीजी को सुखद और अनुकूल सेवा अर्पित की जा सके। धूप, श्रृंगार, राजभोग, उत्थापन और संध्या आरती में समाज गायन के पद वातावरण को अनन्य प्रेम-रस से भर देते हैं।',
        'जो श्रद्धालु वृन्दावन धाम की यात्रा की योजना बना रहे हों, वे समय सारणी देखकर अपने दर्शन का क्रम बना सकते हैं और यात्रा से पूर्व मंदिर कार्यालय से नवीनतम समय की पुष्टि कर सकते हैं।'
      ],
      en:[
        'At Shri Radhavallabh Lal Ji Mandir in Shridham Vrindavan, seva is not merely a ritual schedule — it is a living devotional rhythm offered with tender affection across the eight periods (ashtayam) of the day, from Mangala Aarti in the morning to Shayan Aarti at night.',
        'Following Braj tradition, darshan and aarti timings gently shift between winter and summer seasons so that Shriji’s daily comfort and shringar remain central. Throughout Dhoop, Shringar, Rajbhog, Utthapan, Sandhya and Shayan, samaj gayan hymns fill the courtyard with devotional serenity.',
        'Pilgrims planning a visit can check the reference Ashtayam timetable on the website and confirm current timings with the temple office before traveling.'
      ]
    },
    cta:{label:L('दर्शन एवं आरती समय देखें','View Darshan Timings'),to:'/darshan-timings'},
  },
  {
    slug:'shri-hit-harivansh-mahaprabhu-ji',
    category:L('परम्परा परिचय','Tradition'),
    title:L('श्री हित हरिवंश महाप्रभु जी एवं राधावल्लभ संप्रदाय','Shri Hit Harivansh Mahaprabhu Ji & the Radhavallabh Tradition'),
    excerpt:L('हित-उपासना, अनन्य प्रेम-भक्ति और श्री राधा रानी की सर्वोपरि कृपा के केंद्र राधावल्लभ संप्रदाय की संक्षिप्त झलक।','A concise introduction to Hit-Upasana, selfless prema-bhakti and the grace of Shri Radha Rani in the Radhavallabh tradition.'),
    readTime:L('४ मिनट पाठ','4 min read'),
    body:{
      hi:[
        'राधावल्लभ संप्रदाय की नींव रसिकाचार्य गोस्वामी श्री हित हरिवंश महाप्रभु जी द्वारा रखी गई। इस मार्ग की सबसे अनूठी विशेषता है — निस्वार्थ प्रेम (हित), रसिक भाव और श्री राधा रानी के चरणों में अनन्य शरणागति।',
        'महाप्रभु जी की वाणी — विशेष रूप से श्रीहित चौरासी जी, श्रीराधासुधानिधि स्तोत्रम् एवं श्रीहित स्फुट वाणी — भक्तों को श्री वृन्दावन के नित्य विहार और युगल सरकार के पावन स्वरूप से जोड़ती हैं।',
        'आज भी मंदिर के गोस्वामी आचार्य, रसिक संत और श्रद्धालु उसी पावन परंपरा को सेवा, समाज गायन, उत्सवों और वाणी-पाठ के माध्यम से जीवंत रखे हुए हैं।'
      ],
      en:[
        'Founded by Rasikacharya Goswami Shri Hit Harivansh Mahaprabhu Ji, the Radhavallabh Sampradaya celebrates selfless love (hit), rasik devotion and complete surrender to the grace of Shri Radha Rani.',
        'The revered compositions attributed to Mahaprabhu Ji — including Shri Hit Chaurasi Ji, Shri Radhasudhanidhi Stotram and Shri Hit Sphut Vani — guide devotees into the serene contemplation of Vrindavan’s eternal leela.',
        'This sacred heritage continues to flourish today through daily seva, samaj gayan, seasonal utsavs and the preservation of classic Brajbhasha literature.'
      ]
    },
    cta:{label:L('जय जय परिचय पढ़ें','Read About Jai Jai'),to:'/introduction'},
  },
  {
    slug:'shri-hit-chaurasi-ji-mahima',
    category:L('हित साहित्य','Hit Sahitya'),
    title:L('श्रीहित चौरासी जी — ८४ दिव्य पदों का पावन आधार ग्रंथ','Shri Hit Chaurasi Ji — The Foundational Text of 84 Sacred Pads'),
    excerpt:L('राधावल्लभ संप्रदाय में श्रीहित चौरासी जी के महत्व, पठन-परम्परा और ८४ पदों के आध्यात्मिक भाव का परिचय।','Explore the reverence, recitation tradition and devotional significance of the 84 sacred pads of Shri Hit Chaurasi Ji.'),
    readTime:L('३ मिनट पाठ','3 min read'),
    body:{
      hi:[
        'श्रीहित चौरासी जी राधावल्लभ संप्रदाय का मूल आधार ग्रंथ माना जाता है। इसके चौरासी पदों में श्री वृन्दावन के कुंज-निकुंज, शरद रास, झूलन, बसंत और युगल सरकार की अनन्य प्रीति का अत्यंत मधुर वर्णन मिलता है।',
        'संप्रदाय के भक्त और रसिक जन नित्य नियम एवं समाज गायन में इन पदों का श्रद्धापूर्वक पाठ करते हैं। पहले ही पद में "जोई-जोई प्यारौ करै सोई मोहि भावै" के माध्यम से अनन्य समर्पण और पारस्परिक प्रेम का सार प्रकट हो जाता है।',
        'अब आप इस वेबसाइट के पोथी reader में श्रीहित चौरासी जी के सभी ८४ पद एक-एक पृष्ठ के रूप में पढ़ सकते हैं और सूची से सीधे किसी भी पद पर जा सकते हैं।'
      ],
      en:[
        'Shri Hit Chaurasi Ji holds a central place in the Radhavallabh Sampradaya. Across eighty-four lyrical Brajbhasha pads, it depicts the kunjs of Vrindavan, Sharad raas, Jhulan, spring celebrations and the mutual devotion of Shri Radha and Shri Krishna.',
        'Devotees recite and sing these pads daily with deep reverence. Its very opening verse sets the tone of selfless love and harmony that runs throughout the entire tradition.',
        'You can now browse all 84 pads one page at a time in our interactive Pothi reader and jump straight to any pad number from the side index.'
      ]
    },
    cta:{label:L('श्रीहित चौरासी जी पढ़ें','Read Shri Hit Chaurasi Ji'),to:'/hit-harivansh-vani/hit-chaurasi'},
  },
  {
    slug:'radhashtami-mahotsav-vrindavan',
    category:L('उत्सव विशेष','Festivals'),
    title:L('श्री राधाष्टमी महोत्सव — ब्रज का पावन आनंद पर्व','Shri Radhashtami Mahotsav — Sacred Celebration of Joy in Braj'),
    excerpt:L('भाद्रपद शुक्ल अष्टमी को मनाए जाने वाले श्री राधा रानी के प्राकट्य उत्सव की सजावट, बधाई गायन और दर्शन भाव।','A look at the floral adornment, badhai singing and devotional joy marking Shri Radha Rani’s appearance festival.'),
    readTime:L('३ मिनट पाठ','3 min read'),
    body:{
      hi:[
        'राधावल्लभ संप्रदाय में श्री राधाष्टमी वर्ष के प्रमुख एवं सर्वाधिक आनंदमय उत्सवों में से एक है। इस दिन श्रीजी को विशिष्ट उत्सव श्रृंगार एवं नवीन पोशाक धारण कराई जाती है।',
        'मंदिर प्रांगण बधाई के पदों, मंगलाचरण और समाज गायन से गुंजायमान रहता है। उत्सव के पद (जन्म बधाई, पालना, छठी और दसूठन) इस पावन अवसर के भाव को और भी गहरा बना देते हैं।',
        'आप उत्सव पंचांग एवं उत्सव के पद अनुभाग में राधाष्टमी सहित वर्षभर के १२ मुख्य उत्सवों का विवरण देख सकते हैं।'
      ],
      en:[
        'In the Radhavallabh tradition, Shri Radhashtami stands among the most cherished celebrations of the year. The temple prepares special shringar, floral décor and ceremonial attire for the occasion.',
        'Joyous badhai hymns and samaj gayan echo through the courtyard, expressing gratitude and affection through traditional compositions celebrating Shri Priya Ju’s appearance.',
        'Browse our Major Festivals and Utsav Ke Pad sections to explore Radhashtami along with all twelve key festivals celebrated across the year.'
      ]
    },
    cta:{label:L('उत्सव के पद देखें','Explore Utsav Ke Pad'),to:'/pad/utsav-pad'},
  },
  {
    slug:'phool-bangla-aur-samaj-gayan',
    category:L('उत्सव एवं सेवा','Utsav & Seva'),
    title:L('फूल बंगला मनोरथ एवं ग्रीष्मकालीन पुष्प श्रृंगार','Phool Bangla Manorath & Summer Floral Adornment'),
    excerpt:L('ग्रीष्म ऋतु में सुगंधित पुष्पों से सजे दिव्य फूल बंगले की परम्परा और भक्तों की सेवा-भावना का परिचय।','Learn about the fragrant summer tradition of floral pavilions (Phool Bangla) dedicated to Shriji.'),
    readTime:L('२ मिनट पाठ','2 min read'),
    body:{
      hi:[
        'ग्रीष्म ऋतु की तपिश में श्रीजी को शीतलता और सुख प्रदान करने के भाव से फूल बंगला मनोरथ सजाया जाता है। बेला, गुलाब, चमेली और अन्य सुगंधित पुष्पों से मंदिर का स्वरूप मानो दिव्य निकुंज में परिवर्तित हो जाता है।',
        'फूल बंगला केवल दृश्य सौंदर्य नहीं, बल्कि भक्तों की निस्वार्थ सेवा-भावना और समर्पण का प्रतीक है। श्रद्धालु मंदिर की विभिन्न सेवा मनोरथों (फूल बंगला, प्रसादी वितरण, ५६ भोग, पोशाक, इत्र सेवा आदि) की जानकारी वेबसाइट पर देख सकते हैं।'
      ],
      en:[
        'During the warm summer months, Phool Bangla Manorath transforms the sanctuary into a cool, fragrant floral bower using blossoms such as jasmine and rose, symbolizing tender care for Shriji.',
        'Beyond visual beauty, every garland represents the devotion of pilgrims participating in temple seva. Visit the Seva Manorath section to explore floral, bhog, prasad, poshak and itra seva traditions.'
      ]
    },
    cta:{label:L('सेवा मनोरथ देखें','Explore Seva Manorath'),to:'/seva'},
  },
  {
    slug:'braj-rasik-bhakti-marg',
    category:L('आध्यात्मिक विचार','Spiritual Reflections'),
    title:L('रसिक एवं भक्त चरित्र — अनन्य भक्ति की जीवंत प्रेरणा','Rasik & Bhakt Charitra — Living Inspiration of Devotion'),
    excerpt:L('श्री हित सेवक जी, श्री ध्रुवदास जी और संप्रदाय के अन्य भक्तों के पावन जीवन से मिलने वाली साधना की प्रेरणा।','Discover devotional inspiration from the lives of Shri Hit Sevak Ji, Shri Dhruvdas Ji and revered rasik saints.'),
    readTime:L('३ मिनट पाठ','3 min read'),
    body:{
      hi:[
        'राधावल्लभ संप्रदाय का इतिहास अनेक रसिक संतों और अनन्य भक्तों के पावन जीवन से प्रकाशित रहा है। उनके चरित्र हमें विनम्रता, शरणागति, नाम-निष्ठा और निस्वार्थ सेवा का मार्ग सिखाते हैं।',
        'श्री हित सेवक जी, श्री ध्रुवदास जी तथा अन्य अनेक भक्तों के नाम और जीवन परिचय आने वाली पीढ़ियों के लिए प्रेरणा-स्रोत बने हुए हैं। वेबसाइट के "रसिक एवं भक्त चरित्र" अनुभाग में इन सभी पावन नामों की सूची संकलित है।'
      ],
      en:[
        'The history of the Radhavallabh Sampradaya shines with the lives of devoted rasik saints and bhaktas whose humility, steadiness and love remain timeless beacons for spiritual seekers.',
        'Explore the Rasik & Bhakt Charitra section on our website to browse the curated index of revered acharyas and devotees preserved in the tradition.'
      ]
    },
    cta:{label:L('रसिक एवं भक्त चरित्र पढ़ें','Explore Rasik & Bhakt Charitra'),to:'/rasik-charitra'},
  },
];
