import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';

type Theme='light'|'dark';
const Context=createContext<{theme:Theme;setTheme:(v:Theme)=>void}>({theme:'light',setTheme:()=>{}});

function readInitialTheme():Theme{
  try{return localStorage.getItem('rd-theme')==='dark'?'dark':'light';}catch{return 'light';}
}

export function ThemeProvider({children}:{children:ReactNode}){
  const [theme,setThemeState]=useState<Theme>(readInitialTheme);
  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute('content',theme==='dark'?'#0c142a':'#FFF8E6');
  },[theme]);
  const setTheme=(v:Theme)=>{
    setThemeState(v);
    try{localStorage.setItem('rd-theme',v);}catch{/* ignore storage errors */}
  };
  return <Context.Provider value={{theme,setTheme}}>{children}</Context.Provider>;
}

export const useTheme=()=>useContext(Context);
