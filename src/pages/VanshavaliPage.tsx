import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {useLang} from '../components/Language';
import {Divider,Lotus} from '../components/Ornaments';
import {site} from '../data/content';

type Member={id:string;name:string;primary?:boolean;badge?:string};
type RowDef={parentId:string;items:Member[];split?:{left:Member[];right:Member[]}};

const rootMember={
  id:'harivansh',
  epithet:'वंशी प्रेमावतार प्रेमरसवरूप रसिकाचार्य अनन्त श्री',
  name:'गोस्वामी श्रीहित हरिवंश महाप्रभु जी',
  badge:'संस्थापक आचार्य',
};

const primaryChain=[
  'harivansh','vanchand','sundarvar','damodar','rasdas','biharilal','brijlal',
  'sundarlal','lalitlal','jorilal','santoshlal','nityalal','valdevlal',
  'surajlal','madholal','shyamlal','pramodchandra','manmohanlal','nimish',
];
const primarySet=new Set(primaryChain);

const rows:RowDef[]=[
  {
    parentId:'harivansh',
    items:[
      {id:'vanchand',name:'गो० श्रीहित वनचंद जी',primary:true},
      {id:'krishnachandra-1',name:'गो० श्रीहित कृष्णचन्द्र जी'},
      {id:'gopinath',name:'गो० श्रीहित गोपीनाथ जी'},
      {id:'sahibadevi',name:'श्री साहिबा देवी जी'},
    ],
  },
  {
    parentId:'vanchand',
    items:[
      {id:'sundarvar',name:'गो० श्रीहित सुंदरवर जी',primary:true},
      {id:'radhavallabhdas',name:'गो० श्रीहित राधावल्लभ दास जी'},
      {id:'nagarvar',name:'गो० श्रीहित नगरवार जी'},
      {id:'brijbhushan',name:'गो० श्रीहित बृजभूषण जी'},
    ],
  },
  {
    parentId:'sundarvar',
    items:[{id:'damodar',name:'गो० श्रीहित दामोदर जी महाराज',primary:true}],
  },
  {
    parentId:'damodar',
    items:[
      {id:'rasdas',name:'गो० श्रीहित रासदास जी महाराज',primary:true},
      {id:'vilasdas',name:'गो० श्रीहित विलास दास जी महाराज'},
    ],
  },
  {
    parentId:'rasdas',
    items:[
      {id:'kamalnayan',name:'गो० श्रीहित कमलनयन जी महाराज'},
      {id:'biharilal',name:'गो० श्रीहित बिहारी लाल जी महाराज',primary:true},
      {id:'kunjlal',name:'गो० श्रीहित कुंज लाल जी महाराज'},
    ],
  },
  {
    parentId:'biharilal',
    items:[
      {id:'mohanlal',name:'गो० श्रीहित मोहनलाल जी महाराज'},
      {id:'brijlal',name:'गो० श्रीहित बृजलाल जी महाराज',primary:true},
      {id:'chaturlal',name:'गो० श्रीहित चतुरलाल जी महाराज'},
    ],
  },
  {
    parentId:'brijlal',
    items:[
      {id:'sundarlal',name:'गो० श्रीहित सुंदरलाल जी महाराज',primary:true},
      {id:'bhanoop',name:'गो० हित भनूप जी महाराज'},
    ],
  },
  {
    parentId:'sundarlal',
    items:[
      {id:'chandralal',name:'गो० श्रीहित चंद्रलाल जी'},
      {id:'dayalal',name:'गो० श्रीहित दयालाल जी'},
      {id:'premlal',name:'गो० श्रीहित प्रेमलाल जी'},
      {id:'lalitlal',name:'गो० श्रीहित ललितलाल जी',primary:true},
      {id:'kanlal',name:'गो० श्रीहित कानलाल जी'},
    ],
  },
  {
    parentId:'lalitlal',
    items:[
      {id:'jorilal',name:'गो० श्रीहित जोरीलाल जी महाराज',primary:true},
      {id:'chainlal',name:'गो० श्रीहित चैनलाल जी महाराज'},
      {id:'tilaklal',name:'गो० श्रीहित तिलकलाल जी महाराज'},
    ],
  },
  {
    parentId:'jorilal',
    items:[{id:'santoshlal',name:'गो० श्रीहित संतोष लाल जी महाराज',primary:true}],
  },
  {
    parentId:'santoshlal',
    items:[
      {id:'nityalal',name:'गो० श्रीहित नित्यलाल जी',primary:true},
      {id:'munnalal',name:'गो० श्रीहित मुन्नालाल जी'},
      {id:'krishnalal',name:'गो० श्रीहित कृष्णलाल जी'},
      {id:'chamanlal-1',name:'गो० श्रीहित चमनलाल जी'},
      {id:'chamanlal-2',name:'गो० श्रीहित चमनलाल जी'},
    ],
  },
  {
    parentId:'nityalal',
    items:[{id:'valdevlal',name:'गो० श्रीहित वल्देवलाल जी महाराज',primary:true}],
  },
  {
    parentId:'valdevlal',
    items:[],
    split:{
      left:[
        {id:'surajlal',name:'गो० श्रीहित सूरजलाल जी महाराज',primary:true},
        {id:'madholal',name:'गो० श्रीहित माधोलाल जी महाराज',primary:true},
        {id:'shyamlal',name:'गो० श्रीहित श्यामलाल जी महाराज',primary:true},
      ],
      right:[
        {id:'hitlal',name:'गो० श्री हितलाल जी महाराज'},
        {id:'prabhulal',name:'गो० श्रीहित प्रभुलाल जी महाराज'},
      ],
    },
  },
  {
    parentId:'shyamlal',
    items:[
      {id:'bhalvelilal',name:'गो० श्रीहित भलवेली लाल जी'},
      {id:'pramodchandra',name:'गो० श्रीहित प्रमोद चंद्र जी',primary:true},
      {id:'gopilal',name:'गो० श्रीहित गोपीलाल जी'},
      {id:'chandrama',name:'गो० श्री हित चंद्रमा जी'},
      {id:'chandrakant',name:'गो० श्रीहित चंद्र कांत जी'},
    ],
  },
  {
    parentId:'pramodchandra',
    items:[
      {id:'krishnachandra-2',name:'गो० श्रीहित कृष्णचंद्र जी'},
      {id:'prakashchandra',name:'गो० श्रीहित प्रकाशचंद्र जी'},
      {id:'pratapchandra',name:'गो० श्रीहित प्रतापचंद्र जी'},
      {id:'manmohanlal',name:'गो० श्रीहित मनमोहन लाल जी',primary:true},
    ],
  },
  {
    parentId:'manmohanlal',
    items:[
      {id:'nimish',name:'गो० श्रीहित निमिष जी महाराज',primary:true,badge:'वर्तमान आचार्य'},
      {id:'ritesh',name:'गो० श्रीहित रितेश जी महाराज'},
    ],
  },
];

const edges:Array<[string,string[]]>=[
  ['harivansh',['vanchand','krishnachandra-1','gopinath','sahibadevi']],
  ['vanchand',['sundarvar','radhavallabhdas','nagarvar','brijbhushan']],
  ['sundarvar',['damodar']],
  ['damodar',['rasdas','vilasdas']],
  ['rasdas',['kamalnayan','biharilal','kunjlal']],
  ['biharilal',['mohanlal','brijlal','chaturlal']],
  ['brijlal',['sundarlal','bhanoop']],
  ['sundarlal',['chandralal','dayalal','premlal','lalitlal','kanlal']],
  ['lalitlal',['jorilal','chainlal','tilaklal']],
  ['jorilal',['santoshlal']],
  ['santoshlal',['nityalal','munnalal','krishnalal','chamanlal-1','chamanlal-2']],
  ['nityalal',['valdevlal']],
  ['valdevlal',['surajlal','hitlal']],
  ['surajlal',['madholal']],
  ['madholal',['shyamlal']],
  ['hitlal',['prabhulal']],
  ['shyamlal',['bhalvelilal','pramodchandra','gopilal','chandrama','chandrakant']],
  ['pramodchandra',['krishnachandra-2','prakashchandra','pratapchandra','manmohanlal']],
  ['manmohanlal',['nimish','ritesh']],
];

type LineGeom={d:string;dots:Array<{x:number;y:number}>};
type NodeBox={id:string;cx:number;top:number;bottom:number};
type PathSample={len:number;x:number;y:number};

export function VanshavaliPage(){
  const {t,tr}=useLang();
  const canvasRef=useRef<HTMLDivElement>(null);
  const glowPathRef=useRef<SVGPathElement>(null);
  const pointerGroupRef=useRef<SVGGElement>(null);
  const nodeBoxesRef=useRef<NodeBox[]>([]);
  const samplesRef=useRef<PathSample[]>([]);
  const totalLenRef=useRef(0);
  const targetLenRef=useRef(0);
  const currentLenRef=useRef(0);
  const rafRef=useRef<number>(0);
  const lastLitKeyRef=useRef('');
  const lastActiveRef=useRef('harivansh');
  const [svgSize,setSvgSize]=useState({w:0,h:0});
  const [paths,setPaths]=useState<LineGeom[]>([]);
  const [spineD,setSpineD]=useState('');
  const [litIds,setLitIds]=useState<Record<string,boolean>>({harivansh:true});
  const [activeId,setActiveId]=useState<string>('harivansh');

  useEffect(()=>{
    document.title=`${tr('वंशावली','Vanshavali')} | ${t(site.name)}`;
  },[t,tr]);

  // Apply SVG dash offset & pointer transform directly via DOM for 60fps silky-smooth scroll
  const renderFrame=useCallback((len:number)=>{
    const gPath=glowPathRef.current;
    const pGroup=pointerGroupRef.current;
    const total=totalLenRef.current;
    if(!gPath||total<=0)return;

    const clamped=Math.max(0,Math.min(total,len));
    gPath.setAttribute('stroke-dashoffset',String(Math.max(0,total-clamped)));

    let pt={x:0,y:0};
    try{
      pt=gPath.getPointAtLength(clamped);
    }catch{
      return;
    }

    const boxes=nodeBoxesRef.current;

    if(pGroup){
      let drawX=pt.x;
      let drawY=pt.y;
      // Rest pointer cleanly on the card's top connector dot while crossing a primary card
      // so the pointer never disappears behind cards or covers name text.
      for(const b of boxes){
        if(primarySet.has(b.id)&&b.id!=='harivansh'&&pt.y>b.top+1&&pt.y<b.bottom-1&&Math.abs(pt.x-b.cx)<12){
          drawX=b.cx;
          drawY=b.top;
          break;
        }
      }
      pGroup.setAttribute('transform',`translate(${drawX} ${drawY})`);
      pGroup.style.opacity=clamped>1?'1':'0';
    }

    // Highlight cards ONLY after the actual pointer Y reaches the top of each card
    const nextLit:Record<string,boolean>={harivansh:true};
    let latestPrimary='harivansh';
    const litList:string[]=['harivansh'];
    const atEnd=clamped>=total-2;

    if(clamped>1){
      for(const b of boxes){
        if(b.id==='harivansh')continue;
        if(pt.y>=b.top-2||atEnd){
          nextLit[b.id]=true;
          litList.push(b.id);
          if(primarySet.has(b.id))latestPrimary=b.id;
        }
      }
    }

    const litKey=litList.join(',');
    if(litKey!==lastLitKeyRef.current){
      lastLitKeyRef.current=litKey;
      setLitIds(nextLit);
    }
    if(latestPrimary!==lastActiveRef.current){
      lastActiveRef.current=latestPrimary;
      setActiveId(latestPrimary);
    }
  },[]);

  const computeTargetLen=useCallback(()=>{
    const wrap=canvasRef.current;
    const samples=samplesRef.current;
    const total=totalLenRef.current;
    if(!wrap||samples.length<2||total<=0)return 0;

    const rect=wrap.getBoundingClientRect();
    // Anchor pointer comfortably at ~52% viewport height
    const targetY=window.innerHeight*0.52-rect.top;
    if(targetY<=samples[0].y)return 0;
    if(targetY>=samples[samples.length-1].y)return total;

    // Exact interpolation along monotonic Y samples so pointer never lags or jumps horizontally
    for(let i=1;i<samples.length;i++){
      const prev=samples[i-1];
      const curr=samples[i];
      if(curr.y>=targetY){
        const dy=curr.y-prev.y;
        const frac=dy>0.01?(targetY-prev.y)/dy:0;
        return prev.len+frac*(curr.len-prev.len);
      }
    }
    return total;
  },[]);

  const kickLoop=useCallback(()=>{
    if(rafRef.current)return;
    const step=()=>{
      const diff=targetLenRef.current-currentLenRef.current;
      if(Math.abs(diff)<0.6){
        currentLenRef.current=targetLenRef.current;
        renderFrame(currentLenRef.current);
        rafRef.current=0;
        return;
      }
      currentLenRef.current+=diff*0.2;
      renderFrame(currentLenRef.current);
      rafRef.current=requestAnimationFrame(step);
    };
    rafRef.current=requestAnimationFrame(step);
  },[renderFrame]);

  const updateScrollTarget=useCallback(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){
      const total=totalLenRef.current;
      currentLenRef.current=total;
      targetLenRef.current=total;
      renderFrame(total);
      return;
    }
    targetLenRef.current=computeTargetLen();
    kickLoop();
  },[computeTargetLen,kickLoop,renderFrame]);

  const computeLines=useCallback(()=>{
    const wrap=canvasRef.current;
    if(!wrap)return;
    const base=wrap.getBoundingClientRect();
    const nextW=Math.ceil(wrap.scrollWidth);
    const nextH=Math.ceil(wrap.scrollHeight);
    const nextPaths:LineGeom[]=[];
    const boxMap=new Map<string,NodeBox>();
    const allBoxes:NodeBox[]=[];

    wrap.querySelectorAll<HTMLElement>('[data-node-id]').forEach(el=>{
      const id=el.dataset.nodeId;
      if(!id)return;
      const r=el.getBoundingClientRect();
      const b:NodeBox={
        id,
        cx:r.left-base.left+r.width/2,
        top:r.top-base.top,
        bottom:r.bottom-base.top,
      };
      boxMap.set(id,b);
      allBoxes.push(b);
    });
    nodeBoxesRef.current=allBoxes;

    for(const [pid,cids] of edges){
      const p=boxMap.get(pid);
      const kids=cids.map(c=>boxMap.get(c)).filter((x):x is NodeBox=>Boolean(x));
      if(!p||kids.length===0)continue;

      if(kids.length===1){
        const k=kids[0];
        if(Math.abs(p.cx-k.cx)<2){
          nextPaths.push({
            d:`M ${p.cx} ${p.bottom} L ${k.cx} ${k.top}`,
            dots:[{x:k.cx,y:k.top}],
          });
        }else{
          const midY=(p.bottom+k.top)/2;
          nextPaths.push({
            d:`M ${p.cx} ${p.bottom} L ${p.cx} ${midY} L ${k.cx} ${midY} L ${k.cx} ${k.top}`,
            dots:[{x:k.cx,y:k.top}],
          });
        }
      }else{
        const minTop=Math.min(...kids.map(k=>k.top));
        const busY=p.bottom+Math.min(18,Math.max(10,(minTop-p.bottom)/2));
        const firstRow=kids.filter(k=>Math.abs(k.top-minTop)<16);
        const fMinX=Math.min(...firstRow.map(k=>k.cx),p.cx);
        const fMaxX=Math.max(...firstRow.map(k=>k.cx),p.cx);
        const segs=[
          `M ${p.cx} ${p.bottom} L ${p.cx} ${busY}`,
          `M ${fMinX} ${busY} L ${fMaxX} ${busY}`,
          ...firstRow.map(k=>`M ${k.cx} ${busY} L ${k.cx} ${k.top}`),
        ];
        nextPaths.push({
          d:segs.join(' '),
          dots:firstRow.map(k=>({x:k.cx,y:k.top})),
        });
      }
    }

    // Build continuous glowing primary lineage spine path
    const spineSegs:string[]=[];
    for(let i=0;i<primaryChain.length-1;i++){
      const p=boxMap.get(primaryChain[i]);
      const k=boxMap.get(primaryChain[i+1]);
      if(!p||!k)continue;
      if(i===0)spineSegs.push(`M ${p.cx} ${p.bottom}`);
      else spineSegs.push(`L ${p.cx} ${p.bottom}`);
      if(Math.abs(p.cx-k.cx)<2){
        spineSegs.push(`L ${k.cx} ${k.top}`);
      }else{
        const busY=p.bottom+Math.min(18,Math.max(10,(k.top-p.bottom)/2));
        spineSegs.push(`L ${p.cx} ${busY} L ${k.cx} ${busY} L ${k.cx} ${k.top}`);
      }
    }

    setSvgSize({w:nextW,h:nextH});
    setPaths(nextPaths);
    setSpineD(spineSegs.join(' '));
  },[]);

  useLayoutEffect(()=>{
    computeLines();
    const wrap=canvasRef.current;
    if(!wrap)return;
    const ro=new ResizeObserver(()=>computeLines());
    ro.observe(wrap);
    window.addEventListener('resize',computeLines);
    const tId=setTimeout(computeLines,160);
    return()=>{
      ro.disconnect();
      window.removeEventListener('resize',computeLines);
      clearTimeout(tId);
    };
  },[computeLines]);

  useLayoutEffect(()=>{
    const gPath=glowPathRef.current;
    if(gPath&&spineD){
      try{
        const total=gPath.getTotalLength();
        totalLenRef.current=total;
        gPath.setAttribute('stroke-dasharray',String(total));
        // Pre-sample path arc lengths for exact Y-locked pointer tracking
        const steps=320;
        const pts:PathSample[]=[];
        for(let i=0;i<=steps;i++){
          const l=(total*i)/steps;
          const p=gPath.getPointAtLength(l);
          pts.push({len:l,x:p.x,y:p.y});
        }
        samplesRef.current=pts;
      }catch{
        totalLenRef.current=0;
        samplesRef.current=[];
      }
    }
    targetLenRef.current=computeTargetLen();
    currentLenRef.current=targetLenRef.current;
    renderFrame(currentLenRef.current);
  },[spineD,computeTargetLen,renderFrame]);

  useEffect(()=>{
    window.addEventListener('scroll',updateScrollTarget,{passive:true});
    window.addEventListener('resize',updateScrollTarget);
    return()=>{
      window.removeEventListener('scroll',updateScrollTarget);
      window.removeEventListener('resize',updateScrollTarget);
      if(rafRef.current){cancelAnimationFrame(rafRef.current);rafRef.current=0;}
    };
  },[updateScrollTarget]);

  const cardCls=(m:Member)=>[
    'v-node','vt-card',
    m.primary?'primary':'',
    m.badge?'current-acharya':'',
    litIds[m.id]?'is-lit':'',
    activeId===m.id?'is-active-node':'',
  ].filter(Boolean).join(' ');

  return <main id="main" className="inner-page vanshavali-page">
    <nav className="breadcrumb container" aria-label={tr('ब्रेडक्रम्ब','Breadcrumb')}>
      <Link to="/">{tr('मुखपृष्ठ','Home')}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{tr('वंशावली','Vanshavali')}</span>
    </nav>

    <header className="inner-banner">
      <Lotus/>
      <h1>{tr('वंशावली','Vanshavali')}</h1>
      <Divider/>
      <p>{tr('श्री हित हरिवंश महाप्रभु जी से वर्तमान आचार्य श्री तक गोस्वामी परम्परा का पावन वंश-वृक्ष।','Sacred lineage tree of the Goswami tradition from Shri Hit Harivansh Mahaprabhu Ji to the present Acharya Shri.')}</p>
    </header>

    <div className="container inner-content vanshavali-body">
      <div className="vt-frame">
        <div className="vt-canvas" ref={canvasRef}>
          <svg className="vt-lines" width={svgSize.w} height={svgSize.h} viewBox={`0 0 ${svgSize.w||1} ${svgSize.h||1}`} aria-hidden="true">
            <defs>
              <filter id="vt-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {paths.map((seg,i)=><g key={i}>
              <path d={seg.d} fill="none" stroke="var(--vt-line)" strokeOpacity="0.42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              {seg.dots.map((dot,di)=><circle key={di} cx={dot.x} cy={dot.y-2} r="2.6" fill="var(--vt-dot)" opacity="0.65"/>)}
            </g>)}

            {spineD&&<path
              ref={glowPathRef}
              d={spineD}
              fill="none"
              stroke="#F6B204"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#vt-glow)"
              strokeDasharray="1"
              strokeDashoffset="1"
            />}
          </svg>

          <div className="vt-root-row">
            <div data-node-id={rootMember.id} className={`v-root-card ${litIds[rootMember.id]?'is-lit':''} ${activeId===rootMember.id?'is-active-node':''}`}>
              <Lotus/>
              <span className="v-root-badge">{rootMember.badge}</span>
              <small>{rootMember.epithet}</small>
              <h2>{rootMember.name}</h2>
            </div>
          </div>

          {rows.map(row=>row.split?<div key={row.parentId} className="vt-split-row">
            <div className="vt-split-col">
              {row.split.left.map(m=><div key={m.id} data-node-id={m.id} className={cardCls(m)}>
                <strong>{m.name}</strong>
              </div>)}
            </div>
            <div className="vt-split-col">
              {row.split.right.map(m=><div key={m.id} data-node-id={m.id} className={cardCls(m)}>
                <strong>{m.name}</strong>
              </div>)}
            </div>
          </div>:<div key={row.parentId} className={`vt-row vt-count-${row.items.length}`}>
            {row.items.map(m=><div key={m.id} data-node-id={m.id} className={cardCls(m)}>
              {m.badge&&<span className="v-acharya-badge">{m.badge}</span>}
              <strong>{m.name}</strong>
            </div>)}
          </div>)}

          {spineD&&<svg className="vt-pointer-layer" width={svgSize.w} height={svgSize.h} viewBox={`0 0 ${svgSize.w||1} ${svgSize.h||1}`} aria-hidden="true">
            <defs>
              <filter id="vt-ptr-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.5" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <g ref={pointerGroupRef} className="vt-pointer-group" style={{opacity:0}}>
              <circle cx="0" cy="0" r="14" fill="#F6B204" opacity="0.32" className="vt-pointer-halo"/>
              <circle cx="0" cy="0" r="6.5" fill="#FFFFFF" stroke="#c88d00" strokeWidth="2.6" filter="url(#vt-ptr-glow)"/>
            </g>
          </svg>}
        </div>
      </div>
    </div>
  </main>;
}
