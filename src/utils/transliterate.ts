// Faithful, deterministic Devanagari → readable Roman transliteration
// Preserves every word, punctuation mark and line break verbatim without altering scripture.

const VOWELS:Record<string,string>={
  'अ':'a','आ':'a','इ':'i','ई':'i','उ':'u','ऊ':'u',
  'ऋ':'ri','ॠ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au',
  'ऑ':'o','ऍ':'e',
};

const MATRAS:Record<string,string>={
  'ा':'a','ि':'i','ी':'i','ु':'u','ू':'u',
  'ृ':'ri','ॄ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au',
  'ॉ':'o','ॅ':'e',
};

const CONSONANTS:Record<string,string>={
  'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ng',
  'च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'ny',
  'ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n',
  'त':'t','थ':'th','द':'d','ध':'dh','न':'n',
  'प':'p','फ':'ph','ब':'b','भ':'bh','म':'m',
  'य':'y','र':'r','ल':'l','व':'v','ळ':'l',
  'श':'sh','ष':'sh','स':'s','ह':'h',
  // Precomposed nukta forms (both NFC & U+0958..U+095F code points)
  'क़':'q','ख़':'kh','ग़':'gh','ज़':'z','ड़':'r','ढ़':'rh','फ़':'f',
  '\u0958':'q','\u0959':'kh','\u095A':'gh','\u095B':'z',
  '\u095C':'r','\u095D':'rh','\u095E':'f','\u095F':'y',
};

const DIGITS:Record<string,string>={
  '०':'0','१':'1','२':'2','३':'3','४':'4',
  '५':'5','६':'6','७':'7','८':'8','९':'9',
};

const VIRAMA='्';
const NUKTA='़';
const ANUSVARA='ं';
const CHANDRABINDU='ँ';
const VISARGA='ः';
const AVAGRAHA='ऽ';

const LABIALS=new Set(['प','फ','ब','भ','म']);

const isConsonant=(ch:string)=>ch in CONSONANTS;
const isMatra=(ch:string)=>ch in MATRAS;

function transliterateWord(word:string):string{
  const chars=Array.from(word);
  let out='';
  let i=0;

  while(i<chars.length){
    const ch=chars[i];
    const next=chars[i+1];

    if(ch in DIGITS){
      out+=DIGITS[ch];
      i++;
      continue;
    }
    if(ch==='।'){
      out+='|';
      i++;
      continue;
    }
    if(ch==='॥'){
      out+='||';
      i++;
      continue;
    }
    if(ch===AVAGRAHA){
      out+="'";
      i++;
      continue;
    }
    if(ch===VISARGA){
      out+='h';
      i++;
      continue;
    }
    if(ch===ANUSVARA||ch===CHANDRABINDU){
      if(next==='न'||next==='ण')out+='';
      else if(next&&LABIALS.has(next))out+='m';
      else if(next==='व'||next==='ह'||next==='स'||next==='श'||next==='ष')out+='n';
      else out+='n';
      i++;
      continue;
    }
    if(ch in VOWELS){
      out+=VOWELS[ch];
      i++;
      continue;
    }
    if(isConsonant(ch)){
      let base=CONSONANTS[ch];
      let j=i+1;

      // Handle combining nukta
      if(chars[j]===NUKTA){
        if(ch==='ड')base='r';
        else if(ch==='ढ')base='rh';
        else if(ch==='ज')base='z';
        else if(ch==='फ')base='f';
        else if(ch==='क')base='q';
        j++;
      }

      // Special conjuncts: क्ष (ksh), ज्ञ (gya)
      if(ch==='क'&&chars[j]===VIRAMA&&chars[j+1]==='ष'){
        base='ksh';
        j+=2;
      }else if(ch==='ज'&&chars[j]===VIRAMA&&chars[j+1]==='ञ'){
        base='gy';
        j+=2;
      }

      if(chars[j]===VIRAMA){
        out+=base;
        i=j+1;
        continue;
      }

      if(chars[j]&&isMatra(chars[j])){
        out+=base+MATRAS[chars[j]];
        i=j+1;
        continue;
      }

      // Decide inherent 'a'
      const prevWasVirama=i>=1&&chars[i-1]===VIRAMA;
      const isWordEnd=j>=chars.length||!(isConsonant(chars[j])||isMatra(chars[j])||chars[j]===ANUSVARA||chars[j]===CHANDRABINDU||chars[j]===VISARGA||chars[j]===VIRAMA);

      // Keep final 'a' after a conjunct (e.g. Chandra, Krishna) or in very short 1-consonant words (e.g. Na)
      if(isWordEnd&&!prevWasVirama&&out.length>0){
        out+=base;
      }else{
        out+=base+'a';
      }
      i=j;
      continue;
    }

    // Preserve everything else verbatim
    out+=ch;
    i++;
  }

  return out;
}

export function transliterateToEnglish(input:string):string{
  if(!input)return '';
  const raw=input
    .split(/([\s\-(),.!?—–।॥0-9०-९]+)/)
    .map(tok=>{
      if(!tok)return '';
      if(tok==='।')return '|';
      if(tok==='।।')return '||';
      if(/^[०-९]+$/.test(tok))return tok.replace(/[०-९]/g,d=>DIGITS[d]??d);
      if(/[\u0900-\u097F]/.test(tok))return transliterateWord(tok);
      return tok;
    })
    .join('')
    // Clean sacred & natural devotional terms
    .replace(/\bshri(?=[a-z])/gi,'Shri')
    .replace(/\bshri\b/gi,'Shri')
    .replace(/\bjai\b/gi,'Jai')
    .replace(/\bhit\b/gi,'Hit')
    .replace(/\bharivansh\b/gi,'Harivansh')
    .replace(/\bradha\b/gi,'Radha')
    .replace(/\bradhavallabh\b/gi,'Radhavallabh')
    .replace(/\bradhika\b/gi,'Radhika')
    .replace(/\bshyam\b/gi,'Shyam')
    .replace(/\bshyaama\b/gi,'Shyama')
    .replace(/\bshyama\b/gi,'Shyama')
    .replace(/\bmohan\b/gi,'Mohan')
    .replace(/\bvrindavan\b/gi,'Vrindavan')
    .replace(/\bgovind\b/gi,'Govind')
    .replace(/\bkrishna\b/gi,'Krishna')
    .replace(/\blalita\b/gi,'Lalita')
    .replace(/\byamuna\b/gi,'Yamuna')
    .replace(/\bbraj\b/gi,'Braj')
    .replace(/\bpriya\b/gi,'Priya')
    .replace(/\bpreetam\b/gi,'Pritam')
    .replace(/\bpritam\b/gi,'Pritam')
    .replace(/\bapane\b/gi,'apne');

  // Gently capitalize the first letter of each verse line
  return raw.split('\n').map(line=>line.replace(/^([(\s]*)([a-z])/,(_,pre,ch)=>pre+ch.toUpperCase())).join('\n');
}
