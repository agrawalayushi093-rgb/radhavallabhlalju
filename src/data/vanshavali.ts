export type LineageNode={
  id:string;
  name:string;
  primary?:boolean;
  epithet?:string;
  badge?:string;
  children?:LineageNode[];
};

export const vanshavaliTree:LineageNode={
  id:'harivansh',
  epithet:'वंशी प्रेमावतार प्रेमरसवरूप रसिकाचार्य अनन्त श्री',
  name:'गोस्वामी श्रीहित हरिवंश महाप्रभु जी',
  primary:true,
  badge:'संस्थापक आचार्य',
  children:[
    {
      id:'vanchand',
      name:'गो० श्रीहित वनचंद जी',
      primary:true,
      children:[
        {
          id:'sundarvar',
          name:'गो० श्रीहित सुंदरवर जी',
          primary:true,
          children:[
            {
              id:'damodar',
              name:'गो० श्रीहित दामोदर जी महाराज',
              primary:true,
              children:[
                {
                  id:'rasdas',
                  name:'गो० श्रीहित रासदास जी महाराज',
                  primary:true,
                  children:[
                    {id:'kamalnayan',name:'गो० श्रीहित कमलनयन जी महाराज'},
                    {
                      id:'biharilal',
                      name:'गो० श्रीहित बिहारी लाल जी महाराज',
                      primary:true,
                      children:[
                        {id:'mohanlal',name:'गो० श्रीहित मोहनलाल जी महाराज'},
                        {
                          id:'brijlal',
                          name:'गो० श्रीहित बृजलाल जी महाराज',
                          primary:true,
                          children:[
                            {
                              id:'sundarlal',
                              name:'गो० श्रीहित सुंदरलाल जी महाराज',
                              primary:true,
                              children:[
                                {id:'chandralal',name:'गो० श्रीहित चंद्रलाल जी'},
                                {id:'dayalal',name:'गो० श्रीहित दयालाल जी'},
                                {id:'premlal',name:'गो० श्रीहित प्रेमलाल जी'},
                                {
                                  id:'lalitlal',
                                  name:'गो० श्रीहित ललितलाल जी',
                                  primary:true,
                                  children:[
                                    {
                                      id:'jorilal',
                                      name:'गो० श्रीहित जोरीलाल जी महाराज',
                                      primary:true,
                                      children:[
                                        {
                                          id:'santoshlal',
                                          name:'गो० श्रीहित संतोष लाल जी महाराज',
                                          primary:true,
                                          children:[
                                            {
                                              id:'nityalal',
                                              name:'गो० श्रीहित नित्यलाल जी',
                                              primary:true,
                                              children:[
                                                {
                                                  id:'valdevlal',
                                                  name:'गो० श्रीहित वल्देवलाल जी महाराज',
                                                  primary:true,
                                                  children:[
                                                    {
                                                      id:'surajlal',
                                                      name:'गो० श्रीहित सूरजलाल जी महाराज',
                                                      primary:true,
                                                      children:[
                                                        {
                                                          id:'madholal',
                                                          name:'गो० श्रीहित माधोलाल जी महाराज',
                                                          primary:true,
                                                          children:[
                                                            {
                                                              id:'shyamlal',
                                                              name:'गो० श्रीहित श्यामलाल जी महाराज',
                                                              primary:true,
                                                              children:[
                                                                {id:'bhalvelilal',name:'गो० श्रीहित भलवेली लाल जी'},
                                                                {
                                                                  id:'pramodchandra',
                                                                  name:'गो० श्रीहित प्रमोद चंद्र जी',
                                                                  primary:true,
                                                                  children:[
                                                                    {id:'krishnachandra-2',name:'गो० श्रीहित कृष्णचंद्र जी'},
                                                                    {id:'prakashchandra',name:'गो० श्रीहित प्रकाशचंद्र जी'},
                                                                    {id:'pratapchandra',name:'गो० श्रीहित प्रतापचंद्र जी'},
                                                                    {
                                                                      id:'manmohanlal',
                                                                      name:'गो० श्रीहित मनमोहन लाल जी',
                                                                      primary:true,
                                                                      children:[
                                                                        {id:'nimish',name:'गो० श्रीहित निमिष जी महाराज',primary:true,badge:'वर्तमान आचार्य'},
                                                                        {id:'ritesh',name:'गो० श्रीहित रितेश जी महाराज'},
                                                                      ],
                                                                    },
                                                                  ],
                                                                },
                                                                {id:'gopilal',name:'गो० श्रीहित गोपीलाल जी'},
                                                                {id:'chandrama',name:'गो० श्री हित चंद्रमा जी'},
                                                                {id:'chandrakant',name:'गो० श्रीहित चंद्र कांत जी'},
                                                              ],
                                                            },
                                                          ],
                                                        },
                                                      ],
                                                    },
                                                    {
                                                      id:'hitlal',
                                                      name:'गो० श्री हितलाल जी महाराज',
                                                      children:[
                                                        {id:'prabhulal',name:'गो० श्रीहित प्रभुलाल जी महाराज'},
                                                      ],
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                            {id:'munnalal',name:'गो० श्रीहित मुन्नालाल जी'},
                                            {id:'krishnalal',name:'गो० श्रीहित कृष्णलाल जी'},
                                            {id:'chamanlal-1',name:'गो० श्रीहित चमनलाल जी'},
                                            {id:'chamanlal-2',name:'गो० श्रीहित चमनलाल जी'},
                                          ],
                                        },
                                      ],
                                    },
                                    {id:'chainlal',name:'गो० श्रीहित चैनलाल जी महाराज'},
                                    {id:'tilaklal',name:'गो० श्रीहित तिलकलाल जी महाराज'},
                                  ],
                                },
                                {id:'kanlal',name:'गो० श्रीहित कानलाल जी'},
                              ],
                            },
                            {id:'bhanoop',name:'गो० हित भनूप जी महाराज'},
                          ],
                        },
                        {id:'chaturlal',name:'गो० श्रीहित चतुरलाल जी महाराज'},
                      ],
                    },
                    {id:'kunjlal',name:'गो० श्रीहित कुंज लाल जी महाराज'},
                  ],
                },
                {id:'vilasdas',name:'गो० श्रीहित विलास दास जी महाराज'},
              ],
            },
          ],
        },
        {id:'radhavallabhdas',name:'गो० श्रीहित राधावल्लभ दास जी'},
        {id:'nagarvar',name:'गो० श्रीहित नगरवार जी'},
        {id:'brijbhushan',name:'गो० श्रीहित बृजभूषण जी'},
      ],
    },
    {id:'krishnachandra-1',name:'गो० श्रीहित कृष्णचन्द्र जी'},
    {id:'gopinath',name:'गो० श्रीहित गोपीनाथ जी'},
    {id:'sahibadevi',name:'श्री साहिबा देवी जी'},
  ],
};

export function countMatches(node:LineageNode,q:string):number{
  const hit=node.name.toLocaleLowerCase().includes(q)?1:0;
  return hit+(node.children??[]).reduce((s,c)=>s+countMatches(c,q),0);
}
