import {createContext,useContext,useState,type ReactNode} from 'react';
import type {Localized} from '../data/content';

const Context=createContext<{lang:'hi'|'en';setLang:(v:'hi'|'en')=>void;t:(value:Localized)=>string;tr:(hi:string,en:string)=>string}>({lang:'hi',setLang:()=>{},t:v=>v.hi,tr:hi=>hi});

export function LanguageProvider({children}:{children:ReactNode}){
  // Always open in Hindi by default; user toggles to English via the header button.
  const [lang,setLangState]=useState<'hi'|'en'>('hi');
  const setLang=(v:'hi'|'en')=>{
    setLangState(v);
    document.documentElement.lang=v;
  };
  return <Context.Provider value={{lang,setLang,t:v=>v[lang],tr:(hi,en)=>lang==='hi'?hi:en}}>{children}</Context.Provider>;
}

export const useLang=()=>useContext(Context);
