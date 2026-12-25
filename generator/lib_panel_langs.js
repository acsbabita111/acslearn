/* ════════════════════════════════════════════════════════════
   lib_panel_langs.js v1.3 · 24-Dec-2026 · पैनल की भाषाओं का घर (मशीन की तरफ़) + मिलान के नियम
   Founder का क्रम (15-Nov-2026): हिंदी मूल, English पूरा; फिर
     1 कन्नड़ · 2 बांग्ला · 3 ओड़िया · 4 तमिल · 5 मलयालम · 6 तेलुगु · 7 असमिया · 8 मराठी · 9 गुजराती · 10 पंजाबी · 11 उर्दू;
   Founder का नया क्रम (08-Dec-2026, ओड़िया के बाद): 4 उर्दू · 5 गुजराती · 6 तमिल, फिर बाक़ी भाषाएँ पुराने क्रम में
     (मलयालम · तेलुगु · असमिया · मराठी · पंजाबी)। नीचे ORDER इसी क्रम में है।
   (v1.2) दाएँ से बाएँ लिखी जाने वाली लिपियाँ (अरबी लिपि, हिब्रू): parity() में विराम-चिह्न का जोड़ा
     ("?" = "؟", "," = "،", ";" = "؛", "।" = "۔") और दिशा वाले तीर उल्टे (→ ←, ↩ ↪, ↗ ↖) सही माने जाते हैं।
   उसके बाद लगभग 15 विदेशी भाषाएँ (नई भाषा = ORDER में एक कोड + generator/data/panel_i18n/<कोड>.json)।
   लिपि का घर यह फ़ाइल नहीं है: लिपि generator/lib_apt_langs.js (L) से पढ़ी जाती है, जो उसे भाषा-रजिस्टर से मिलाता है (एक चीज़ = एक जगह)।
   fail-closed: जो कोड ORDER में नहीं, या जिसकी लिपि lib_apt_langs.js में नहीं, उसका पैक बनता ही नहीं।
   parity(): हिंदी मूल और अनुवाद का मिलान। यह अर्थ नहीं जाँच सकता; यह वे भूलें पकड़ता है जो मशीन पकड़ सकती है:
     अंक, {0} {1}, चिह्न (₹ % → · ™ ©), emoji, रोमन में लिखे शब्द (login, OTP, ACS ...), अंत और शुरू का विराम,
     अपनी लिपि का अक्षर, पराई लिपि का अक्षर, लंबी रेखा, टूटा अक्षर।
   ═══════════════════════════════════════════════════════════ */
"use strict";
const APT=require("./lib_apt_langs.js");
const ORDER=["en","kn","bn","or","ur","gu","ta","ml","te","as","mr","pa","ne","zh","es","ar"];   /* (09-Dec-2026, नेपाली ने-0) ne जुड़ी: देवनागरी (मराठी जैसा dv-रास्ता); "।" नेपाली का अपना पूर्ण-विराम (hindiMark ने इसे छूट दी) */
function info(code){
  if(ORDER.indexOf(code)<0) return null;
  const L=APT.L[code]; if(!L||!L.script) return null;
  return { code:code, script:L.script, hi:L.hi };
}
/* (v1.1, बांग्ला ब-1) "।" (U+0964) और "॥" (U+0965) देवनागरी के खंड में हैं, पर बांग्ला, असमिया, ओड़िया और गुरमुखी का अपना
   पूर्ण-विराम भी यही है। इसलिए इन लिपियों के अनुवाद में ये दो चिह्न "देवनागरी बची" नहीं गिने जाते; देवनागरी का हर अक्षर, मात्रा
   और अंक पहले की तरह गिना जाता है। बाक़ी भाषाओं (English, कन्नड़ ...) में पुराना नियम: खंड का कोई भी चिह्न नहीं। */
const DANDA_SCRIPTS=["Beng","Orya","Guru"];
function dandaOwn(code){ const I=info(code); return !!I&&DANDA_SCRIPTS.indexOf(I.script)>-1; }
function devRe(code){ return dandaOwn(code)?/[\u0900-\u0963\u0966-\u097F]/:/[\u0900-\u097F]/; }
/* (v1.2) दाएँ से बाएँ (RTL) लिपियाँ */
const RTL_SCRIPTS=["Arab","Hebr"];
function isRtl(code){ const I=info(code); return !!I&&RTL_SCRIPTS.indexOf(I.script)>-1; }
const RTL_FLIP={"\u2192":"\u2190","\u2190":"\u2192","\u21A9":"\u21AA","\u21AA":"\u21A9","\u2197":"\u2196","\u2196":"\u2197"};
const flipArrows=s=>String(s).replace(/[\u2190\u2192\u21A9\u21AA\u2196\u2197]/g,c=>RTL_FLIP[c]);
/* (v1.3, चीनी च-1, 24-Dec-2026) चीनी लिपि (Hans): पूरी चौड़ाई के विराम (：？！，；（）) आधे वाले के बराबर; महीना अंक में ("1 月");
   lakh/crore की जगह 万/亿 (₹1 लाख = ₹10万, ₹1 करोड़ = ₹1000万): दोनों ओर पूरी रक़म निकालकर मिलाई जाती है */
const HANS_PUNCT={"\uFF1A":":","\uFF1F":"?","\uFF01":"!","\uFF0C":",","\uFF1B":";","\uFF08":"(","\uFF09":")","\u3002":"."};
const hansHalf=s=>String(s).replace(/[\uFF1A\uFF1F\uFF01\uFF0C\uFF1B\uFF08\uFF09]/g,c=>HANS_PUNCT[c]);
const HI_MONTH=/जनवरी|फ़?रवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|अक्टूबर|नवंबर|दिसंबर/;
/* चिह्न: हिंदी "90 प्रतिशत" = "90%"; "रुपये" हो तो ₹ की गिनती नहीं; विदेशी नाम के बीच की बिंदी (甘加达尔·普拉萨德) चिह्न नहीं */
function hansSym(h,t){
  const rs=/रुपय|रुपए|रुपये/.test(h), f=x=>rs?x.replace(/₹/g,""):x;
  const w=/百分比|比例|百分之一/.test(t)&&t.indexOf("%")<0;
  return [f(w?h:h.replace(/प्रतिशत|फ़ीसदी/g,"%")), f(t.replace(/([\u4E00-\u9FFF])·(?=[\u4E00-\u9FFF])/g,"$1"))];
}
function hansNum(h,t){
  const amt=(s,u)=>String(s).replace(u.re,(m,n,w)=>" "+Math.round(parseFloat(n)*u.x[w])+" ");
  let h2=h;
  if(/लाख|करोड़|[Ll]akh|[Cc]rore/.test(h)){
    h2=h2.replace(/(?<![\d,.])(\d+(?:\.\d+)?)\s*(से|to|–|-)\s*(₹?\s*)(\d+(?:\.\d+)?)\s*(लाख|करोड़|lakh|crore)/g,(m,a,j,r,b,w)=>a+" "+w+" "+j+" "+r+b+" "+w);
    h2=amt(h2,{re:/(\d+(?:\.\d+)?)\s*(लाख|करोड़|lakh|crore)/gi,x:{"लाख":1e5,"करोड़":1e7,lakh:1e5,crore:1e7}}); }
  let t2=amt(t,{re:/(\d+(?:\.\d+)?)\s*(万|亿)/g,x:{"万":1e4,"亿":1e8}});
  if(HI_MONTH.test(h)) t2=t2.replace(/\d{1,2}\s*月/g,"");
  return [h2,t2];
}
/* (24-Dec-2026, स्पेनिश) Latin लिपि की विदेशी भाषाएँ: रक़म पूरी लिखी जाती है (₹1 लाख = ₹100,000; ₹1 करोड़ = ₹10 millones)।
   दोनों ओर अंकों के बीच का comma हटाकर और लाख/करोड़/millones को पूरी रक़म बनाकर मिलान; "प्रतिशत" = "por ciento" = "%" */
const LATN_MILLION=/(\d+(?:\.\d+)?)\s*(millones|millón|milhões|milhão|millions?|Millionen|Million|juta)(?![A-Za-zÀ-ɏ])/g;
function latnNum(h,t){
  const nc=s=>String(s).replace(/(\d),(?=\d{2,3}(?!\d))/g,"$1");
  let a=nc(h), b=nc(t);
  if(/लाख|करोड़|[Ll]akh|[Cc]rore/.test(a)){
    a=a.replace(/(?<![\d,.])(\d{1,3}(?:\.\d+)?)\s*(से|to|–|-)\s*(₹?\s*)(\d+(?:\.\d+)?)\s*(लाख|करोड़|lakh|crore)/g,(m,x,j,r,y,w)=>x+" "+w+" "+j+" "+r+y+" "+w);
    a=a.replace(/(\d+(?:\.\d+)?)\s*(लाख|करोड़|lakh|crore)/gi,(m,n,w)=>" "+Math.round(parseFloat(n)*(/लाख|lakh/i.test(w)?1e5:1e7))+" "); }
  b=b.replace(/(?<![\d.])(\d+(?:\.\d+)?)(\s*(?:a|y|e|à|et|und|bis|dan|sampai|hingga|-)\s*₹?\s*)(\d+(?:\.\d+)?\s*)(millones|milhões|millions|Millionen|juta)/g,"$1 $4$2$3$4");
  b=b.replace(LATN_MILLION,(m,n)=>" "+Math.round(parseFloat(n)*1e6)+" ");
  return [a,b];
}
function latnSym(h,t){ const pc=/porcentajes?|por ciento|por cento|pour cent|Prozent|persen/; const rs=/रुपय|रुपए/.test(h), f=x=>rs?x.replace(/₹/g,""):x;
  return [f(h.replace(/प्रतिशत|फ़ीसदी/g,"%")), f(t.replace(new RegExp(pc.source,"g"),"%"))]; }
const RTL_PUNCT={"?":"\u061F",",":"\u060C",";":"\u061B","\u0964":"\u06D4"};
const emo=s=>(s.match(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2190-\u21FF\u2B00-\u2BFF]/gu)||[]).sort().join("");
const dig=s=>(s.replace(/\{\d+\}/g,"").match(/\d+/g)||[]).sort().join(",");
const ph=s=>(s.match(/\{\d+\}/g)||[]).sort().join(",");
const lat=s=>(s.match(/[A-Za-z][A-Za-z0-9.+@\/_-]*[A-Za-z0-9]|[A-Za-z]{2,}/g)||[]);
const sym=s=>(s.match(/[₹%→·™©®]/g)||[]).sort().join("");
/* brand का नाम हर भाषा में रोमन में ही (Founder का स्थायी नियम, 09-Nov-2026): अपनी लिपि में लिखा या अनूदित brand-नाम नहीं */
const BRAND=[["अप्लाइड कंप्यूटर स्कूल","Applied Computer School"],["एसीएस","ACS"]];
const noBrand=s=>BRAND.reduce((x,b)=>x.split(b[1]).join(" "),String(s));
/* अनुवाद में दोष हों तो उनकी सूची (ख़ाली सूची = ठीक)। latinOk = वे रोमन शब्द जो अनुवाद में हो सकते हैं, भले हिंदी मूल में न हों */
/* (क-3) T = उस भाषा का शब्द-नियम (lib_lang_terms.js; हो तो): हिंदी मूल का रोमन शब्द तालिका में हो, तो अनुवाद में वह अपनी लिपि में
   जा सकता है; और अनुवाद में छूट-सूची के बाहर कोई English शब्द नहीं रह सकता। */
function parity(code, hi, tr, latinOk, T){
  const I=info(code), out=[]; if(!I) return ["अनजान भाषा-कोड "+code];
  const h=String(hi), rtl=RTL_SCRIPTS.indexOf(I.script)>-1, t0=String(tr), hans=I.script==="Hans", ltn=I.script==="Latn"&&code!=="en", t=rtl?flipArrows(t0).replace(/\u2B05/g,"\u27A1"):hans?hansHalf(t0):t0, th=h.trim(), tt=t.trim();
  if(!tt) return ["ख़ाली अनुवाद"];
  if(/[\u2014\u2013]/.test(t)) out.push("लंबी रेखा (em dash या en dash)");
  if(t.indexOf("\uFFFD")>-1) out.push("टूटा अक्षर (U+FFFD)");
  const hn=hans?hansNum(h,t):ltn?latnNum(h,t):code==="ar"?[h,t.replace(/\s*\([\d.,]+\s*(?:ألف|آلاف|مليون|ملايين|مليار|مليارات)[^()]*\)/g,"")]:[h,t];   /* (24-Dec-2026, अरबी) लाख/करोड़ के बाद समझाने वाली रक़म "(10 ملايين)" नहीं गिनी जाती */
  if(dig(hn[0])!==dig(hn[1])) out.push("अंक अलग ("+dig(hn[0])+" ≠ "+dig(hn[1])+")");
  if(ph(h)!==ph(t)) out.push("{n} अलग");
  if(emo(h)!==emo(t)) out.push("emoji या तीर अलग");
  const hs=hans?hansSym(h,t):ltn?latnSym(h,t):[h,t];
  if(sym(hs[0])!==sym(hs[1])) out.push("चिह्न ₹ % → · ™ © ® अलग");
  const tl=t.toLowerCase(), hl=new Set(lat(h).map(w=>w.toLowerCase())), ok=new Set((latinOk||[]).map(w=>w.toLowerCase()));
  for(const b of BRAND) if(h.indexOf(b[0])>-1){ if(t.indexOf(b[1])<0) out.push("brand का नाम रोमन में नहीं (\""+b[1]+"\" चाहिए)"); else lat(b[1]).forEach(w=>ok.add(w.toLowerCase())); }
  for(const w of lat(h)) if(tl.indexOf(w.toLowerCase())<0){
    if(T && w.split(/[^A-Za-z]+/).every(function(x){ return !x || x.length<2 || tl.indexOf(x.toLowerCase())>-1 || T.termWords.has(x.toLowerCase()); })) continue;
    out.push("रोमन शब्द \""+w+"\" अनुवाद में नहीं"); }
  if(T){ const left=require("./lib_lang_terms.js").scan(t, T, h); if(left.length) out.push("English शब्द अपनी लिपि में नहीं: "+left.join(", ")); }
  if(I.script!=="Latn") for(const w of lat(t)){ const k=w.toLowerCase(); if(!hl.has(k)&&!ok.has(k)&&h.toLowerCase().indexOf(k)<0) out.push("रोमन शब्द \""+w+"\" हिंदी मूल में नहीं (अनुवाद छूटा?)"); }
  const e1=th.slice(-1), e2=tt.slice(-1);
  if(/[:?!,;(\[]/.test(e1)&&e1!==e2&&!(rtl&&RTL_PUNCT[e1]===e2)) out.push("अंत का चिह्न \""+e1+"\" नहीं");
  if(/^[,;:)\]\u0964.]/.test(th)&&th[0]!==tt[0]&&!(th[0]==="\u0964"&&tt[0]===".")&&!(rtl&&RTL_PUNCT[th[0]]===tt[0])&&!(hans&&th[0]==="\u0964"&&tt[0]==="\u3002")) out.push("शुरू का चिह्न \""+th[0]+"\" नहीं");
  let own=false, i, cp, sc;
  for(i=0;i<t.length;i++){ cp=t.codePointAt(i); if(cp>0xFFFF) i++;
    sc=APT.scriptOf(cp); if(!sc) continue;
    if(sc===I.script){ own=true; continue; }
    if(sc!=="Latn"){ out.push("पराई लिपि ("+sc+"): "+String.fromCodePoint(cp)); break; } }
  if(I.script!=="Latn"&&!own&&/\p{L}/u.test(noBrand(t))) out.push("अपनी लिपि ("+I.script+") का एक भी अक्षर नहीं");
  if(I.script==="Deva"){ const m=APT.hindiMark(code,t); if(m) out.push(m); }
  return out;
}
module.exports={ ORDER:ORDER, info:info, parity:parity, noBrand:noBrand, BRAND:BRAND, dandaOwn:dandaOwn, devRe:devRe, isRtl:isRtl, flipArrows:flipArrows, RTL_PUNCT:RTL_PUNCT, hansHalf:hansHalf, hansNum:hansNum, latnNum:latnNum };
