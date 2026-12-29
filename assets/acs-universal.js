/* ============================================================
   acs-universal.js v4.0 (29-Dec-2026, Founder 19:54): सब पन्नों पर ऊपर एक-सी पट्टी, नीचे सिर्फ़ दो लाइन (function acsPatti)।
   acs-universal.js v3.3 (28-Dec-2026, Founder: कम पढ़े लोगों को पीछे लिखा छाया-नाम समझ नहीं आता): 🌐 सूची के हर बटन पर तीन साफ़ नाम, ऊपर-नीचे: अपनी लिपि, हिंदी, English। छाया-नाम हटा।
   acs-universal.js v3.2 (16-Dec-2026, हिंदी से English राह: भाषा-पन्नों पर नीति-पन्नों की कड़ियाँ /en/…; 🌐 से चुनी भाषा "हाथ से चुनी" भी लिखी जाती है, acs_dash_lang_hand) · v3.1 (10-Dec-2026, पैनल-ऑडिट v1.2: English-पन्ना और ?…/#… साथ) · v3.0 (10-Dec-2026, पैनल-ऑडिट v1.1): अपने-आप भाषा (फ़ाइल के अंत में): यूजर की चुनी भाषा, फिर मोबाइल की भाषा,
       English मोबाइल वाले भारतीय से जगह पूछकर राज्य की भाषा, वरना English (Founder 10-Dec-2026)। 🌐 सूची से चुनी भाषा याद रहती है।
   acs-universal.js v2.11 (06-Dec-2026, Google Search Console की 06-Dec की सूचियाँ):
   (क) पता ".../index.html" पर खुले, तो वही पन्ना साफ़ पते ".../" पर चला जाता है ("?" और "#" के बाद का हिस्सा साथ जाता है)।
       कारण: Google 876 पन्नों को दो-दो पतों से जानता था (310 पर उसने index.html वाला पता चुन लिया था)। GitHub Pages पर
       server से redirect नहीं हो सकता, इसलिए यह काम यहाँ से। dashboard के पते इससे बाहर हैं।
   (ख) भाषा-सूची (🌐) पन्ना खुलते ही भर जाती है (पहले: बटन दबाने पर)। दिखने में कुछ नहीं बदलता (सूची बटन दबाने पर ही खुलती है);
       फ़ायदा: हर पन्ने से हर भाषा-घर की कड़ी Google को भी दिखती है।
   acs-universal.js v2.10 (26-Nov-2026, सेक्टर-नियम v1.2: कोर्स-घर पर «सेक्टर और उद्यम» की पट्टी; फ़ाइल के अंत का hook) · v2.9 (21-Nov-2026, खेप M-1, Founder: पैनल की चारों भाषाओं में मेन्यू का हर पन्ना उसी भाषा में):
   (क) पन्ने की भाषा पते से: पहला हिस्सा (/en/, /kn/ …) या, जहाँ हिंदी का पता /courses/hi/ जैसा है, दूसरा हिस्सा
       (/courses/en/, /contact/kn/): acsPathLang()। पहले /contact/en/ जैसे पन्ने पर यह हिंदी लिख देता।
   (ख) भाषा-घर के पन्नों पर मेन्यू का पता links.js के href_lang से (उस भाषा का अपना पन्ना हो तो वही; नहीं तो English)।
   (ग) भाषा-घर से "Login / Dashboard": जिस भाषा का पैनल है (links.js की labels पंक्ति), वहाँ ?lang=<कोड>; बाक़ी पर ?lang=en
       (पहले यहाँ से पैनल हिंदी में खुल सकता था)।
   v2.8 (17-Nov-2026: भाषा-घर के पन्नों पर मेन्यू के नाम उसी भाषा में, links.js के "labels" से; पहली भाषा कन्नड़) · v2.7 — header + menu + footer का एक दिमाग़ (09-Nov: mirror-mode + भाषा-होम isHome; 12-Nov: 🌐 भाषा-सूची + रोमन नाम + देवनागरी छाया-नाम)
   v2.7 (15-Nov, पैनल-1): 🌐 से चुनी भाषा "acs_dash_lang" में भी लिखी जाती है (लॉगिन/रजिस्ट्रेशन उसी भाषा में खुलें)।
   जिस पन्ने पर पैनल का भाषा-इंजन (ACS_PANEL_I18N) है और वह भाषा उसमें है, वहाँ पन्ना छोड़कर नहीं जाते: वहीं भाषा बदलती है।
   English पन्नों पर "Login / Dashboard" कड़ी /dashboard/?lang=en पर जाती है।
   जगह: /assets/acs-universal.js  (config+links के बाद load)
   • भाषा-सचेत: /en/ folder → English labels/strings; अन्यथा हिंदी।
   • acs- prefix — पुराने script.js/page-JS से कोई टकराव नहीं।
   ============================================================ */
(function(){ try{ var l=location, p=l.pathname;   /* v2.11 (क) */
  if(/^https?:$/.test(l.protocol) && /\/index\.html$/.test(p) && p.indexOf("/dashboard/")!==0) l.replace(p.slice(0,-10)+l.search+l.hash);
}catch(e){} })();
var ACS_LANG_HOMES = {en:1,zh:1,es:1,ar:1,fr:1,bn:1,pt:1,ru:1,id:1,ur:1,de:1,ja:1,mr:1,te:1,ko:1,he:1,ta:1,kn:1,gu:1,ml:1,pa:1,or:1,as:1,ne:1,ms:1,tl:1,vi:1,th:1,sw:1,tr:1,fa:1,uz:1,kk:1,az:1,so:1,am:1,ha:1,yo:1,zu:1,si:1,my:1,km:1,ps:1,sd:1,mai:1,sa:1,gom:1,doi:1,ks:1,mni:1,brx:1,sat:1}; /* भाषा-रजिस्टर (hi=मूल root) — runtime भाषा-घर तालिका; एकमात्र स्रोत = generator/data/mirror_home_strings.js की कुंजियाँ; build_mirror_homes.js लिखता है — हाथ से न बदलें */
var ACS_LANG_NAMES = {"hi":"हिन्दी","en":"English","zh":"中文","es":"Español","ar":"العربية","fr":"Français","bn":"বাংলা","pt":"Português","ru":"Русский","id":"Bahasa Indonesia","ur":"اردو","de":"Deutsch","ja":"日本語","mr":"मराठी","te":"తెలుగు","ko":"한국어","he":"עברית","ta":"தமிழ்","kn":"ಕನ್ನಡ","gu":"ગુજરાતી","ml":"മലയാളം","pa":"ਪੰਜਾਬੀ","or":"ଓଡ଼ିଆ","as":"অসমীয়া","ne":"नेपाली","ms":"Bahasa Melayu","tl":"Filipino","vi":"Tiếng Việt","th":"ไทย","sw":"Kiswahili","tr":"Türkçe","fa":"فارسی","uz":"Oʻzbekcha","kk":"Қазақша","az":"Azərbaycanca","so":"Soomaali","am":"አማርኛ","ha":"Hausa","yo":"Yorùbá","zu":"isiZulu","si":"සිංහල","my":"မြန်မာ","km":"ខ្មែរ","ps":"پښتو","sd":"سنڌي","mai":"मैथिली","sa":"संस्कृतम्","gom":"कोंकणी","doi":"डोगरी","ks":"کٲشُر","mni":"মৈতৈলোন্","brx":"बर'","sat":"ᱥᱟᱱᱛᱟᱲᱤ"}; /* भाषा के अपने नाम (🌐 सूची); एकमात्र स्रोत = generator/data/lang_native_names.js; हाथ से न बदलें */
var ACS_LANG_ROMAN = {"hi":"Hindi","en":"English","zh":"Chinese","es":"Spanish","ar":"Arabic","fr":"French","bn":"Bengali","pt":"Portuguese","ru":"Russian","id":"Indonesian","ur":"Urdu","de":"German","ja":"Japanese","mr":"Marathi","te":"Telugu","ko":"Korean","he":"Hebrew","ta":"Tamil","kn":"Kannada","gu":"Gujarati","ml":"Malayalam","pa":"Punjabi","or":"Odia","as":"Assamese","ne":"Nepali","ms":"Malay","tl":"Filipino","vi":"Vietnamese","th":"Thai","sw":"Swahili","tr":"Turkish","fa":"Persian","uz":"Uzbek","kk":"Kazakh","az":"Azerbaijani","so":"Somali","am":"Amharic","ha":"Hausa","yo":"Yoruba","zu":"Zulu","si":"Sinhala","my":"Burmese","km":"Khmer","ps":"Pashto","sd":"Sindhi","mai":"Maithili","sa":"Sanskrit","gom":"Konkani","doi":"Dogri","ks":"Kashmiri","mni":"Manipuri","brx":"Bodo","sat":"Santali"}; /* भाषा के रोमन नाम (🌐 सूची में छोटे हरे अक्षर); एकमात्र स्रोत = generator/data/lang_native_names.js; हाथ से न बदलें */
var ACS_LANG_DEVA = {"hi":"हिन्दी","en":"अंग्रेज़ी","zh":"चीनी","es":"स्पेनिश","ar":"अरबी","fr":"फ़्रेंच","bn":"बांग्ला","pt":"पुर्तगाली","ru":"रूसी","id":"इंडोनेशियाई","ur":"उर्दू","de":"जर्मन","ja":"जापानी","mr":"मराठी","te":"तेलुगु","ko":"कोरियाई","he":"हिब्रू","ta":"तमिल","kn":"कन्नड","gu":"गुजराती","ml":"मलयालम","pa":"पंजाबी","or":"उड़िया","as":"असमिया","ne":"नेपाली","ms":"मलय","tl":"तागालोग","vi":"वियतनामी","th":"थाई","sw":"स्वाहिली","tr":"तुर्की","fa":"फ़ारसी","uz":"उज़्बेक","kk":"कज़ाख","az":"अज़रबैजानी","so":"सोमाली","am":"अम्हारिक","ha":"हाउसा","yo":"योरूबा","zu":"ज़ुलु","si":"सिंहली","my":"बर्मी","km":"खमेर","ps":"पश्तो","sd":"सिंधी","mai":"मैथिली","sa":"संस्कृत","gom":"कोंकणी","doi":"डोगरी","ks":"कश्मीरी","mni":"मणिपुरी","brx":"बोडो","sat":"संथाली"}; /* भाषा के देवनागरी नाम (🌐 सूची में बटन की छाया); एकमात्र स्रोत = generator/data/bhasha_register.json; हाथ से न बदलें */
function acsUniversalInit(){
  var C = window.ACS_CONFIG || {}, L = window.ACS_LINKS || {};
  var seg0 = acsPathLang();
  var lang = seg0==="en" ? "en" : (ACS_LANG_HOMES[seg0] ? "mirror" : "hi");
  /* mirror-mode: पेज का baked अनुवाद ही सच — यह script उस पाठ को कभी न लिखे */
  /* v2.8 (17-Nov-2026): जिस भाषा-घर की पंक्ति links.js के "labels" में है (अभी कन्नड़), वहाँ मेन्यू, नीचे का मेन्यू, नीति की
     कड़ियाँ और बटनों के नाम उसी भाषा में; बाक़ी भाषा-घरों पर पहले जैसा English। */
  var OWNL = (lang==="mirror" && L.labels && L.labels[seg0]) || null;

  var STR = {
    hi:{ btnLang:"भाषा", btnMenu:"मेन्यू", drawer:"मेन्यू", orig:"मूल भाषा: हिंदी",
         fbCert:"📜 प्रमाण पत्र देने वाली संस्था", fbContact:"📞 संपर्क",
         warn:"⚠️ भुगतान केवल आधिकारिक Razorpay लिंक से।",
         cert:"प्रमाणन: ", site:" · वेबसाइट: " },
    en:{ btnLang:"Language", btnMenu:"Menu", drawer:"Menu", orig:"Original language: Hindi",
         fbCert:"📜 Certificate-Issuing Body", fbContact:"📞 Contact",
         warn:"⚠️ Payment only via official Razorpay link.",
         cert:"Certification: ", site:" · Website: " }
  }[lang==="mirror" ? "en" : lang];

  /* 1) config → CSS variables */
  try{
    var r=document.documentElement.style, col=C.colors||{};
    ["navy","blue","gold","green","offwhite"].forEach(function(k){ if(col[k]) r.setProperty("--"+k, col[k]); });
  }catch(e){}

  function setTxt(id,val){ var el=document.getElementById(id); if(el&&val) el.textContent=val; }

  /* 2) org जानकारी + भाषा-strings भरो */
  try{
    var o=C.org||{};
    if(lang!=="mirror"){ /* mirror-पेजों पर baked अनुवाद अछूता */
    var name = (lang==="en" ? (o.name_en||o.name_hi) : o.name_hi);
    if(name){ setTxt("acsName",name+"®"); setTxt("acsFootName",name+"®"); setTxt("acsCopy",name+"®"); }
    var tag  = (lang==="en" ? (o.tagline_en||o.tagline_hi) : o.tagline_hi);
    var tagF = (lang==="en" ? (o.tagline_full_en||o.tagline_full_hi) : o.tagline_full_hi);
    setTxt("acsTagline", tag); setTxt("acsFootTag", tagF);
    var trust = (lang==="en" ? (o.trust_en||o.trust_hi) : o.trust_hi);
    if(trust) setTxt("acsTrust", trust+" ("+(o.trust_short||"")+")");
    if(o.iso) setTxt("acsCert", STR.cert+o.iso+STR.site+(o.trust_site||""));
    var ph=document.getElementById("acsPhone"); if(ph&&o.phone){ ph.textContent=o.phone; ph.href="tel:"+o.phone.replace(/[^0-9+]/g,""); }
    var em=document.getElementById("acsEmail"); if(em&&o.email){ em.textContent=o.email; em.href="mailto:"+o.email; }
    var addr = (lang==="en" ? (o.address_en||o.address_hi) : o.address_hi);
    if(addr) setTxt("acsAddr","📍 "+addr);
    var wa=document.getElementById("acsWa"); if(wa&&o.whatsapp) wa.href=o.whatsapp;
    var lg=document.getElementById("acsLogo"); if(lg&&o.logo) lg.src="/"+o.logo.replace(/^\//,"");
    /* भाषा-strings */
    setTxt("acsBtnLang",STR.btnLang); setTxt("acsBtnMenu",STR.btnMenu);
    setTxt("acsDrawerTitle",STR.drawer); setTxt("acsOrigLang",STR.orig);
    setTxt("acsFbCertTitle",STR.fbCert); setTxt("acsFbContactTitle",STR.fbContact);
    setTxt("acsWarn",STR.warn);
    } /* mirror-skip बंद */
  }catch(e){}

  /* 3) links.js → drawer + footer menu (भाषा अनुसार) */
  try{
    var mlang = (lang==="mirror") ? "en" : lang;
    var items = (L.build ? L.build(mlang) : (L.menu||[]));
    var login = L.login||{icon:"🔑",href:"/dashboard/",label:{hi:"लॉगिन",en:"Log in"}};
    var dl=document.getElementById("acsMenuList"), fm=document.getElementById("acsFooterMenu");
    /* साइट-व्यापी दोहरा-मेनू bug (31-Jul, Founder-टोका salah.html पर) — जड़: कई generator (udyam/lesson/
       special-पेज) #acsMenuList/#acsFooterMenu में मेनू पहले से बेक कर देते हैं, फिर यह runtime-कोड
       दोबारा जोड़ देता था (हर पेज पर 2× मेनू)। इलाज: पहले से भरा हो तो दोबारा न जोड़ें — यह एक साझा-फ़ाइल
       पैच पूरी साइट (हज़ारों पेज) पर एक साथ असर करता है। ध्यान: fm को null नहीं करते — नीचे legal-पंक्ति
       fm पर निर्भर है, पुराने बेक-किए footer वाले पेजों पर वह पंक्ति फिर भी जुड़नी चाहिए। */
    var dlEmpty = !dl || dl.children.length === 0;
    var fmEmpty = !fm || fm.children.length === 0;
    var MI = {}; (L.menu||[]).forEach(function(x){ if(x&&x.key) MI[x.key]=x; });
    items.forEach(function(m){
      var label = (OWNL && m.key && OWNL[m.key]) || m.text || m.label;
      var href = (OWNL && m.key==="home") ? "/"+seg0+"/" : m.href;
      var hl = (lang==="mirror" && MI[m.key] && MI[m.key].href_lang && MI[m.key].href_lang[seg0]) || ""; if(hl) href = hl;   /* v2.9 */
      if(dl && dlEmpty){ var a=document.createElement("a"); a.href=href;
        a.innerHTML='<span class="e">'+m.icon+'</span>'+label; a.onclick=window.acsCloseMenu; dl.appendChild(a); }
      if(fm && fmEmpty){ var b=document.createElement("a"); b.href=href;
        b.innerHTML="<span>"+m.icon+"</span>"+label; fm.appendChild(b); }
    });
    var lg2=document.getElementById("acsLogin");
    if(lg2){ lg2.href=(login.href||"/dashboard/")+(lang==="en"?"?lang=en":(lang==="mirror"?"?lang="+(OWNL?seg0:"en"):""));
      if(lang!=="mirror"){ lg2.innerHTML='<span class="e">'+(login.icon||"🔑")+'</span> '+((login.label&&(login.label[lang]||login.label.hi))||"Log in"); } }
    /* v2.8: पन्ने में पहले से लिखे English नाम (पढ़ने वाली मशीन के लिए) भी उसी भाषा में */
    if(OWNL){
      [["Menu","menu"],["Close","close"],["Footer menu","footer"],["Contact on WhatsApp","wa"]].forEach(function(p){
        if(!OWNL[p[1]]) return; var q=document.querySelectorAll('[aria-label="'+p[0]+'"]'), i;
        for(i=0;i<q.length;i++) q[i].setAttribute("aria-label", OWNL[p[1]]); });
      if(OWNL.logo){ var im=document.querySelectorAll('img[alt="ACS logo"]'), j; for(j=0;j<im.length;j++) im[j].setAttribute("alt", OWNL.logo); }
    }
  }catch(e){}
  try{ acsPatti(lang, seg0, OWNL, STR); }catch(e){ try{ console.log("acsPatti:", e); }catch(x){} }
}
/* ============================================================
   v4.0 (29-Dec-2026, Founder 19:30 और 19:54): ऊपर की एक-सी पट्टी और नीचे की दो लाइन, हर पन्ने पर।
   ऊपर: नाम · छह काम (links.js का patti_nav) · भाषा · लॉगिन · रजिस्ट्रेशन · ☰। नीचे: संपर्क, रिफंड, निजता, नियम; © और मूल भाषा।
   पन्ने में पहले से जो पुरानी पट्टी लिखी है, वही यहाँ नए रूप में बदलती है; इसलिए हज़ारों पन्ने छूने नहीं पड़ते।
   ============================================================ */
function acsPatti(lang, seg, OWNL, STR){
  var L=window.ACS_LINKS||{}, d=document, nav=d.querySelector("header.acs-nav"), W=(L.patti&&L.patti[seg])||null, en=(lang!=="hi");
  function el(t,c,x){ var e=d.createElement(t); if(c) e.className=c; if(x) e.textContent=x; return e; }
  function menu(k){ var m=(L.menu||[]).filter(function(x){ return x.key===k; })[0]||{}; return (lang==="mirror" && m.href_lang && m.href_lang[seg]) || (en ? (m.href_en||m.href) : m.href); }
  function word(k,hi,eng){ return (OWNL&&OWNL[k]) || (en?eng:hi); }
  /* पुराना रूप फ़ोन में सहेजा हो तो नया उसी समय मँगाओ */
  if(nav && window.getComputedStyle && getComputedStyle(d.documentElement).getPropertyValue("--acs-patti").trim()!=="2" && !window.ACS_SEG){ var cs=el("link"); cs.rel="stylesheet"; cs.href="/acs-universal.css?v=patti2"; d.head.appendChild(cs); }
  if(nav && !nav.getAttribute("data-p")){
    nav.setAttribute("data-p","1");
    var inn=nav.querySelector(".acs-nav-in"), brand=nav.querySelector(".acs-brand"), btns=nav.querySelector(".acs-navbtns"), nm=brand&&brand.querySelector(".name");
    if(brand) brand.setAttribute("href", lang==="hi" ? "/" : "/"+seg+"/");
    /* नाम के नीचे नारा: सिर्फ़ चौड़े परदे पर; हिंदी और English में */
    var tg=((window.ACS_CONFIG||{}).org||{})[lang==="en"?"tagline_en":"tagline_hi"];
    if(nm && tg && lang!=="mirror"){ var bx=el("span","acs-nt"); nm.parentNode.insertBefore(bx,nm); bx.appendChild(nm); bx.appendChild(el("span","acs-tag",tg)); }
    /* छह काम */
    var P=location.pathname, lk=el("nav","acs-lnk"); lk.setAttribute("aria-label", "ACS");
    (L.patti_nav||[]).forEach(function(m){
      var a=el("a","", W&&m.w!=null ? W[m.w] : (OWNL&&OWNL[m.key]) || (en?m.en:m.hi));
      a.href = m.key==="career" ? (menu("salah")||m.href) : m.key==="mission"||m.key==="contact" ? (menu(m.key)||m.href) : (en?m.href_en:m.href);
      if(acsPattiOn(m.key,P,location.hash)){ a.className="on"; a.setAttribute("aria-current","page"); }
      lk.appendChild(a); });
    inn.insertBefore(lk, btns);
    /* दाएँ के बटन */
    var out=d.getElementById("ekLog"), cur=(typeof ACS_LANG_NAMES!=="undefined"&&ACS_LANG_NAMES[acsLangCur()])||STR.btnLang;
    if(acsLangCur()==="hi") cur="हिंदी";
    while(btns.firstChild) btns.removeChild(btns.firstChild);
    var b=el("button","acs-navbtn lng"+(lang==="hi"?"":" gol")); b.type="button"; b.onclick=function(){ acsLangToggle(); }; b.setAttribute("aria-label", STR.btnLang+": "+cur);
    b.innerHTML='<span class="e globe" aria-hidden="true">🌐</span>'; b.appendChild(el("span","",cur+" ▾")); b.setAttribute("translate","no"); btns.appendChild(b);
    if(!out){ out=el("a","acs-navbtn p1", W?W[4]:(en?"Log in":"लॉगिन")); out.href="/dashboard/"+(lang==="en"?"?lang=en":lang==="mirror"?"?lang="+(OWNL?seg:"en"):""); }
    btns.appendChild(out);
    var r=el("a","acs-navbtn p2", word("register","रजिस्ट्रेशन","Register")); r.href=menu("register")||"/registration-guide.html"; btns.appendChild(r);
    var m=el("button","acs-navbtn mnu"); m.type="button"; m.onclick=function(){ acsOpenMenu(); }; m.setAttribute("aria-label", (OWNL&&OWNL.menu)||STR.btnMenu); m.innerHTML='<span class="e" aria-hidden="true">☰</span>'; btns.appendChild(m);
    if(brand && lang!=="hi"){ nav.classList.add("chhoti"); var nk=el("span","acs-nk","ACS®"); nk.setAttribute("translate","no"); nm.parentNode.insertBefore(nk,nm); }   /* फ़ोन पर लंबा रोमन नाम तीन लाइन में टूटता था; पूरा नाम लोगो में है */
    /* किसी भाषा के शब्द लंबे हों तो: पहले नारा हटे, फिर अक्षर थोड़े पास, फिर रजिस्ट्रेशन ☰ में, आख़िर में छह काम ☰ में */
    var fit=function(){ var c=["tang0","tang","tang2","tang3"], i; for(i=0;i<4;i++) nav.classList.remove(c[i]);
      for(i=0;i<4 && inn.scrollWidth>inn.clientWidth+1;i++) nav.classList.add(c[i]); };
    fit(); window.addEventListener("resize",fit); if(d.fonts&&d.fonts.ready) d.fonts.ready.then(fit);
    window.addEventListener("hashchange",function(){ var i,q=lk.children,K=L.patti_nav||[]; for(i=0;i<q.length;i++) q[i].className=acsPattiOn(K[i].key,location.pathname,location.hash)?"on":""; });
  }
  try{ acsJudo(lang, seg, W, OWNL); }catch(e){}
  /* ☰ मेन्यू (Founder 20:10): हर पन्ने पर एक ही सूची, एक ही रूप; पन्ने में पहले से लिखी पुरानी सूची हटाकर */
  var dl=d.getElementById("acsMenuList");
  if(dl && L.menu){
    while(dl.firstChild) dl.removeChild(dl.firstChild);
    L.menu.forEach(function(m){ var a=el("a",""), h=m.key==="home"?(lang==="hi"?"/":"/"+seg+"/"):menu(m.key), e=el("span","e",m.icon); e.setAttribute("aria-hidden","true");
      a.href=h; a.appendChild(e); a.appendChild(el("span","",word(m.key,m.label,m.label_en||m.label))); if(h===location.pathname) a.className="on";
      a.onclick=function(){ acsCloseMenu(); }; dl.appendChild(a); });
  }
  /* (Founder 20:19) "लॉगिन / डैशबोर्ड" नहीं, सिर्फ़ "लॉगिन" */
  var lgn=d.getElementById("acsLogin");
  if(lgn){ while(lgn.firstChild) lgn.removeChild(lgn.firstChild); lgn.appendChild(el("span","e","🔑")); lgn.appendChild(el("span","",W?W[4]:(en?"Log in":"लॉगिन"))); }
  /* नीचे की दो लाइन दिखें तो फ़ोन के तैरते बटन हटें */
  var ft=d.querySelector("footer.acs-footer");
  if(ft && window.IntersectionObserver && !ft._o){ ft._o=new IntersectionObserver(function(l){ d.body.classList.toggle("acs-neeche", l[l.length-1].isIntersecting); }); ft._o.observe(ft); }
  var w=d.querySelector("footer.acs-footer .wrap");
  if(w){
    var or=d.getElementById("acsOrigLang"), org=(W&&W[5])||(or&&or.textContent)||STR.orig, nmT=(d.getElementById("acsName")||{}).textContent||"Applied Computer School®";
    while(w.firstChild) w.removeChild(w.firstChild);
    var PM=L.patti_mool||{}, MH=PM.hi||{}, ME=PM.en||{}, p1=el("div","acs-do"), p2=el("div","acs-do"), nq=lang==="hi"?"":"/en";
    [[menu("contact"),word("contact","संपर्क","Contact")],[nq+"/refund.html",word("refund",MH.refund,ME.refund),"/en/refund.html"],[nq+"/privacy.html",word("privacy",MH.privacy,ME.privacy),"/en/privacy.html"],[nq+"/terms.html",word("terms",MH.terms,ME.terms),"/en/terms.html"]].forEach(function(x){
      var a=el("a","",x[1]); a.href=x[0]; if(lang==="hi"&&x[2]) a.setAttribute("data-href-en",x[2]); p1.appendChild(a); });
    var yr="© "+new Date().getFullYear()+" "; p2.appendChild(el("span",lang==="hi"?"":"lamba",yr+nmT.trim())); if(lang!=="hi") p2.appendChild(el("span","chhota",yr+"ACS®")); p2.appendChild(d.createTextNode(" · ")); p2.appendChild(el("span","",org.trim()));
    w.appendChild(p1); w.appendChild(p2);
  }
}
/* (29-Dec-2026, Founder 20:04) "आज ही ACS से जुड़िए": मेन्यू के दसों पन्नों के नीचे, हर भाषा में। चार बटन सीधे उसी भूमिका के फ़ॉर्म पर।
   चित्र ACS का अपना रेखा-चित्र है (गियर, रिंच, पौधा)। */
function acsJudo(lang, seg, W, OWNL){
  var P=location.pathname.replace(/index\.html$/,""), d=document, f=d.querySelector("footer.acs-footer");
  if(!f || d.querySelector(".acs-judo") || !/^\/([a-z]{2,3}\/)?$|\/(mission|career|network)\.html$|^\/registration-guide\.html$|^\/udyam\/$|^\/[a-z]{2,3}\/industries\/$|^\/courses\/[a-z]{2,3}\/$|^\/([a-z]{2,3}\/)?verify\/$|^\/vani\/([a-z]{2,3}\/)?$|^\/contact\/[a-z]{2,3}\/$/.test(P)) return;
  var T = (W&&W[6]) || ((window.ACS_LINKS||{}).patti_mool||{})[lang==="hi"?"hi":"en"].judo;
  var K=["student","teacher","ustad","workshop"], q=lang==="hi"?"":"&lang="+(lang==="en"?"en":seg), s=d.createElement("section"), h=d.createElement("h2"), b=d.createElement("div"), i, a;
  s.className="acs-judo"; h.textContent=T[0]; b.className="jb";
  s.innerHTML='<svg class="j1" viewBox="0 0 240 240" aria-hidden="true"><g fill="none" stroke="#F9A825" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="11" d="M104 18l31-3 6 27 22 9 24-16 21 23-14 24 9 21 28 6-1 32-28 6-9 21 16 25-23 21-24-15-21 9-6 28-32-1-6-27-21-10-25 15-21-23 15-24-9-21-28-7 1-31 28-6 9-22-15-24 22-22 24 15 22-9z"/><circle stroke-width="9" cx="119" cy="119" r="46"/><path stroke-width="6" d="M84 118c2-24 24-39 45-34M154 122c-3 21-22 35-42 32"/></g></svg>'
    +'<svg class="j2" viewBox="0 0 300 190" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#1565C0" stroke-width="8" d="M22 158l104-86c-7-24 9-48 36-47l-19 25 10 17 21 2 16-26c13 24-3 49-28 51l-104 88c-15 11-46-8-36-24z"/><path stroke="#2E7D32" stroke-width="7" d="M150 178c42 8 92 6 138-3M222 174c-2-30 1-52 6-74M226 128c-27 2-41-11-42-34 25-2 40 10 42 34zM228 104c1-26 16-41 42-41 1 27-15 42-42 41z"/></g></svg>';
  s.insertBefore(h,s.firstChild);
  for(i=0;i<4;i++){ a=d.createElement("a"); a.href="/join.html?role="+K[i]+q; a.textContent=T[i+1]; b.appendChild(a); }
  s.appendChild(b); f.parentNode.insertBefore(s,f);
}
/* पट्टी में कौन-सा काम चालू है */
function acsPattiOn(k,P,h){
  if(k==="career") return /\/career\.html$/.test(P);
  if(k==="mission") return /\/mission\.html$/.test(P);
  if(k==="contact") return P.indexOf("/contact/")===0;
  if(k==="school") return /^\/courses\/(hi|en)\/$/.test(P) && h==="#school";
  if(k==="hunar") return P==="/hunar.html" || (/^\/courses\/(hi|en)\/$/.test(P) && h==="#hunar") || (/^\/courses\/(hi|en|gu)\/./.test(P) && !/\/bhasha\//.test(P));
  if(k==="bhasha") return P==="/bhasha.html" || /^\/courses\/hi\/bhasha\//.test(P);
  return false;
}
/* नीचे-load होने वाली scripts (links/config) चलने के बाद ही init —
   script-क्रम से आज़ाद (चाहे universal ऊपर जुड़ा हो या नीचे) */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", acsUniversalInit);
} else {
  acsUniversalInit();
}
/* v2.11 (ख): भाषा-सूची पन्ना खुलते ही भर जाती है; सूची बंद ही रहती है (बटन दबाने पर खुलती है) */
(function(){
  function fill(){ try{ var p=document.getElementById("acsTranslatePanel"); if(p && !p.getAttribute("data-filled") && typeof ACS_LANG_NAMES!=="undefined") acsLangFill(p); }catch(e){} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
})();

/* v4.0: ☰ वही बटन खोलता और बंद करता है (खुला हो तो ✕) */
function acsMenuSet(on){ var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim"),b=document.querySelector("header.acs-nav .mnu"),p=document.getElementById("acsTranslatePanel");
  if(d) d.classList.toggle("open",on); if(s) s.classList.toggle("open",on);
  if(b){ b.firstChild.textContent = on?"✕":"☰"; b.setAttribute("aria-expanded", on?"true":"false"); }
  if(document.body) document.body.classList.toggle("acs-menu",on);
  if(on && p) p.classList.remove("open"); }
function acsOpenMenu(){ var d=document.getElementById("acsDrawer"); acsMenuSet(!(d&&d.classList.contains("open"))); }
function acsCloseMenu(){ acsMenuSet(false); }
/* ---------- 🌐 भाषा-सूची (v2.4, 12-Nov-2026) ----------
   बटन दबे → पट्टी खुले → उसमें हर live भाषा का नाम (उसकी अपनी लिपि में)।
   नाम दबे → वही पेज उस भाषा में खुले, अगर वह सचमुच बना है (पता-नियम: पते में सिर्फ़ भाषा-खंड बदलता है);
   न बना हो → उस भाषा का होम खुले। हर कड़ी का href उस भाषा का होम है, इसलिए script न चले तब भी कड़ी काम करती है।
   सूची के नाम ACS_LANG_NAMES से (घर: generator/data/lang_native_names.js), भाषाएँ ACS_LANG_HOMES से।
   v2.5 (Founder, 12-Nov): हर बटन में अपने नाम के नीचे छोटे हरे अक्षरों में रोमन नाम (ACS_LANG_ROMAN), ताकि जो वह लिपि न पढ़ सके वह भी भाषा पहचान ले।
   यह छोटा अक्षर (13px) Founder के कहने पर "16px से छोटा कुछ नहीं" नियम की दर्ज छूट है : सिर्फ़ इसी रोमन पंक्ति के लिए।
   v2.6 (Founder, 12-Nov): हर बटन की पूरी पृष्ठभूमि पर उसी भाषा का देवनागरी नाम (ACS_LANG_DEVA), हल्के गुलाबी भरे अक्षर में, पूरे बटन पर फैला हुआ।
   रंग Founder ने 8 नमूनों में से चुना (गुलाबी #D81B60, 16% गहरा; रेखा नहीं)। यह "अधिकतम 5 रंग" नियम की दर्ज छूट है : सिर्फ़ इसी छाया-नाम के लिए।
   यह सिर्फ़ सजावट है (aria-hidden), पढ़ने वाली मशीन इसे नहीं पढ़ती। देवनागरी नाम का घर = भाषा-रजिस्टर (bhasha_register.json का "hi" खाना)।
   जिस भाषा का अपना नाम ही वही देवनागरी शब्द है (हिन्दी, मराठी, नेपाली), वहाँ छाया-नाम दोबारा नहीं आता।
   यह Founder के कहने पर "दूसरी भाषा के पेज पर देवनागरी नहीं" नियम की दर्ज छूट है : सिर्फ़ इसी छाया-नाम के लिए। */
function acsLangCur(){ var s=acsPathLang(); return ACS_LANG_HOMES[s] ? s : "hi"; }   /* v2.9 */
/* v2.9 (function hoisting से acsUniversalInit भी इसे बुलाता है): पन्ने की भाषा पते से (पहला हिस्सा, या /courses/en/ जैसे पते में दूसरा) */
function acsPathLang(){
  if(typeof window!=="undefined" && window.ACS_SEG) return window.ACS_SEG;   /* v4.0: पैनल वाले पन्ने (रजिस्ट्रेशन), जहाँ भाषा पते में नहीं: acs-patti.js बताता है */
  var s=(location.pathname||"").split("/"), a=s[1]||"", b=s[2]||"";
  if(a==="en"||ACS_LANG_HOMES[a]) return a;
  if(a==="hi") return "hi";
  if(s.length>3 && (b==="en"||b==="hi"||ACS_LANG_HOMES[b])) return b;
  return "hi";
}
function acsLangHome(c){ return c==="hi" ? "/" : "/"+c+"/"; }
function acsLangTargets(c){
  var P=location.pathname||"/", seg=P.split("/"), i, at=-1, out=[];
  for(i=1;i<seg.length;i++){ if(seg[i]==="hi"||ACS_LANG_HOMES[seg[i]]){ at=i; break; } }
  if(/^\/en\/industries\/(index\.html)?$/.test(P) && c==="hi") return ["/udyam/"];
  if(at===1 && seg[1]!=="hi"){ var r=seg.slice(2).join("/"); out.push(c==="hi" ? "/"+r : "/"+c+"/"+r); }   /* /te/x → /x या /ko/x */
  else if(at>=1){ var s2=seg.slice(); s2[at]=c; out.push(s2.join("/")); }                                 /* /courses/hi/x → /courses/te/x */
  else if(c==="en" && /^\/udyam\/(index\.html)?$/.test(P)){ out.push("/en/industries/"); }   /* उद्यम का मुख्य पन्ना: English पता अलग */
  else if(c!=="hi"){ out.push("/"+c+P); }                                                                 /* /career.html → /te/career.html */
  return out;
}
function acsLangGo(c, ev){
  if(ev&&ev.preventDefault) ev.preventDefault();
  try{ localStorage.setItem("acs_lang", c); localStorage.setItem("acs_dash_lang", c); localStorage.setItem("acs_lang_pick", c); localStorage.setItem("acs_dash_lang_hand", c); }catch(e){}   /* v3.0: यूजर की चुनी भाषा (अपने-आप भाषा इसी को मानती है) */
  if(typeof ACS_PANEL_I18N!=="undefined" && ACS_PANEL_I18N && ACS_PANEL_I18N.has && ACS_PANEL_I18N.has(c)){
    ACS_PANEL_I18N.set(c);
    var pp=document.getElementById("acsTranslatePanel"); if(pp&&pp.classList) pp.classList.remove("open");
    return false;
  }
  var home=acsLangHome(c), list=acsLangTargets(c), i=0;
  if(c!=="hi" && c!=="en" && /\/(udyam|industries)(\/|-)/.test(location.pathname||"")) list=list.concat(/\/udyam\/$/.test(location.pathname) ? ["/en/industries/"] : acsLangTargets("en"));   /* 29-Dec-2026, Founder 21:45: उद्यम के पन्ने बाक़ी भाषाओं में न हों तो English में, होम पर नहीं */
  list=list.filter(function(u){ return u!==home; });
  function next(){
    if(i>=list.length || typeof fetch!=="function"){ location.href=home; return; }
    var u=list[i++];
    fetch(u,{method:"HEAD"}).then(function(r){ if(r&&r.ok) location.href=u; else next(); }).catch(next);
  }
  next(); return false;
}
function acsLangFill(p){
  var cur=acsLangCur(), codes=["hi"].concat(Object.keys(ACS_LANG_HOMES)), h="", i, c, n;
  for(i=0;i<codes.length;i++){ c=codes[i]; n=ACS_LANG_NAMES[c]; if(!n) continue;
    var rn=(typeof ACS_LANG_ROMAN!=="undefined" && ACS_LANG_ROMAN[c]) ? ACS_LANG_ROMAN[c] : "";
    var dv=(typeof ACS_LANG_DEVA!=="undefined" && ACS_LANG_DEVA[c] && ACS_LANG_DEVA[c]!==n) ? ACS_LANG_DEVA[c] : "";
    h+='<a href="'+acsLangHome(c)+'" data-lang="'+c+'"'+(c===cur?' class="on" aria-current="true"':'')+'>'
      +'<span lang="'+c+'" dir="auto"'+(/^\S{11,}$/.test(n)?' class="l"':'')+'>'+n+'</span>'
      +(dv?'<b lang="hi" dir="ltr">'+dv+'</b>':'')
      +((rn && rn.toLowerCase()!==n.toLowerCase())?'<small lang="en" dir="ltr">'+rn+'</small>':'')+'</a>'; }   /* नाम पहले से वही रोमन हो (English, Hausa, Filipino) तो दोबारा नहीं */
  var st=document.createElement("style");
  st.textContent=".acs-langs{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;max-width:1160px;margin:0 auto;padding:2px 0}"
    +".acs-langs a{box-sizing:border-box;width:calc((100% - 10px)/3);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2px;min-height:48px;border-radius:9px;border:1.5px solid #1565C0;background:#fff;color:#0B1F3A;text-decoration:none;letter-spacing:0;overflow-wrap:anywhere}"
    +"@media(min-width:600px){.acs-langs a{width:108px}}"
    +".acs-langs a span{font-size:16px;line-height:1.2;font-weight:800}.acs-langs a span.l{letter-spacing:-1px;font-weight:600}"
    +".acs-langs a b{font:700 16px/1.2 'Noto Sans Devanagari','Nirmala UI','Mangal','Kohinoor Devanagari',sans-serif;color:#1565C0}"
    +".acs-langs a small{font-size:16px;line-height:1.15;font-weight:500;color:#2E7D32;font-family:Inter,sans-serif}.acs-langs a.on b,.acs-langs a.on small{color:#0B1F3A}"
    +".acs-langs a.on{background:#F9A825;border-color:#0B1F3A}.acs-langs a:focus-visible{outline:3px solid #0B1F3A;outline-offset:1px}";
  document.head.appendChild(st);
  var d=document.createElement("div"); d.className="acs-langs"; d.setAttribute("role","navigation"); d.innerHTML=h;
  d.addEventListener("click",function(e){ var a=e.target&&e.target.closest?e.target.closest("a[data-lang]"):null; if(a) acsLangGo(a.getAttribute("data-lang"), e); });
  p.insertBefore(d, p.firstChild); p.setAttribute("data-filled","1");
}
function acsLangToggle(){ var p=document.getElementById("acsTranslatePanel"); if(!p) return;
  if(!p.getAttribute("data-filled") && typeof ACS_LANG_NAMES!=="undefined") acsLangFill(p);
  if(typeof acsCloseMenu==="function") acsCloseMenu();
  p.classList.toggle("open"); }
document.addEventListener("keydown",function(e){ if(e.key==="Escape") acsCloseMenu(); });

/* ============================================================
   udyam-intro enhancer v1.0 (v262) — सिर्फ़ /udyam/ परिचय-पेजों पर।
   950 पेजों को छुए बिना, एक जगह से तीन सुधार:
   (1) शीर्षक के नीचे विषय-चिह्न वाला बड़ा hero-चित्र (SVG — चित्र-सीढ़ी नियम)
   (2) हर अनुच्छेद पर 🔊 सुनो-बटन (browser की हिंदी आवाज़)
   (3) तैरते बटन: ⬆ ऊपर + ← वापस (लंबे पेज के बीच से भी लौट सकें)
   बटन-केंद्रण की css /acs-style.css में है।
   ============================================================ */
(function(){
  /* v267: तैरते ⬆/← बटन सब कोर्स-पेजों पर भी (Founder-नियम: "पीछे व ऊपर —
     दो बटन हमेशा"); hero व अनुच्छेद-सुनो पहले की तरह सिर्फ़ उद्यम-परिचय पर। */
  /* v268 (Founder-नियम): ⬆/← तैरते बटन साइट के हर पेज पर डिफ़ॉल्ट —
     जहाँ भी universal चलता है। hero+अनुच्छेद-सुनो सिर्फ़ उद्यम-परिचय पर।
     होम पर ← नहीं (पीछे कुछ नहीं)। */
  var P = location.pathname || "";
  var isUdyam = /^\/udyam\/.+\.html$/.test(P);
  var segH = (P.split("/")[1]||"");
  var isHome = (P === "/" || P === "/index.html" || (ACS_LANG_HOMES[segH] && (P === "/"+segH+"/" || P === "/"+segH+"/index.html")));
  function ready(fn){ if(document.readyState!=="loading") fn(); else document.addEventListener("DOMContentLoaded",fn); }
  ready(function(){
    var sec1 = document.querySelector(".udy-sec");
    var doUdyam = isUdyam && !!sec1; /* hero+सुनो सिर्फ़ उद्यम-परिचय पर */

    /* ---------- (1) hero v2 — हर उद्यम का अपना दृश्य ----------
       स्रोत: /assets/udyam_hero_data.js (generator-निर्मित: n → चिह्न+mg+img)।
       img भरा हो → असली फ़ोटो; ख़ाली → MG-रंग-थीम SVG-दृश्य (n से ढाँचा-बदलाव)। */
    if(doUdyam) try{
      var h1 = document.querySelector("h1");
      var mN = document.body.textContent.match(/उद्यम-सूची क्रमांक (\d+)/);
      var uN = mN ? parseInt(mN[1],10) : 0;
      /* 13-Sep (ऑडिट H2, CLS 0.136 → 0): hero-डिब्बा DOMContentLoaded पर ही h1 के नीचे बैठे (जगह आरक्षित, aspect-ratio CSS से);
         data-फ़ाइल आने पर सिर्फ़ भीतर भरे — पाठ नीचे नहीं खिसकता */
      var hero = document.createElement("div");
      hero.className = "udy-hero";
      hero.setAttribute("aria-hidden","true");
      var head = h1 ? (h1.closest ? h1.closest(".lsn-head") : h1.parentNode) : null;
      if(head){ head.appendChild(hero); head.classList.add("has-hero"); } /* ::after placeholder की जगह पर ही, अंत में */
      else if(h1 && h1.parentNode) h1.parentNode.insertBefore(hero, h1.nextSibling);
      var s = document.createElement("script");
      s.src = "/assets/udyam_hero_data.js";
      s.onerror = function(){ if(hero.parentNode) hero.parentNode.removeChild(hero); if(head) head.classList.remove("has-hero"); }; /* data न आए → डिब्बा हटे (गूँगा-ख़ाली नहीं) */
      s.onload = function(){
        try{
          var H = (window.ACS_UDYAM_HERO||{})[uN] || {e:"🏭", mg:0, img:""};
          var PAL = window.ACS_UDYAM_HERO_PAL || {};
          var pal = PAL[H.mg] || PAL[0] || ["#0B1F3A","#1565C0","#2E7D32"];
          if(H.img){
            var im = document.createElement("img");
            im.src = H.img; im.alt = (h1?h1.textContent:"उद्यम")+": चित्र";   /* 30-Nov-2026: लंबी रेखा नहीं (Founder-नियम) */
            im.loading = "lazy";
            im.onerror = function(){ hero.innerHTML = svgScene(); };
            hero.appendChild(im);
          } else {
            hero.setAttribute("aria-hidden","true");
            hero.innerHTML = svgScene();
          }
          function svgScene(){
            var v = uN % 3; /* ढाँचा-बदलाव */
            var sunX = v===0 ? 520 : (v===1 ? 110 : 320);
            var sunY = v===2 ? 52 : 70;
            var icoX = v===1 ? 470 : 160;
            var ground = v===0
              ? '<path d="M0,205 Q160,168 320,198 T640,192 L640,250 L0,250 Z" fill="'+pal[2]+'"/>'
              : v===1
              ? '<path d="M0,195 L120,220 L260,185 L400,225 L520,190 L640,215 L640,250 L0,250 Z" fill="'+pal[2]+'"/>'
              : '<rect y="200" width="640" height="50" fill="'+pal[2]+'"/><circle cx="90" cy="200" r="34" fill="'+pal[2]+'"/><circle cx="300" cy="200" r="46" fill="'+pal[2]+'"/><circle cx="540" cy="200" r="30" fill="'+pal[2]+'"/>';
            return '<svg viewBox="0 0 640 250" preserveAspectRatio="xMidYMid slice">'
              +'<defs><linearGradient id="uhSky'+uN+'" x1="0" y1="0" x2="0" y2="1">'
              +'<stop offset="0" stop-color="'+pal[0]+'"/><stop offset="1" stop-color="'+pal[1]+'"/></linearGradient></defs>'
              +'<rect width="640" height="250" fill="url(#uhSky'+uN+')"/>'
              +'<circle cx="'+sunX+'" cy="'+sunY+'" r="90" fill="#F9A825" opacity="0.18"/>'
              +'<circle cx="'+sunX+'" cy="'+sunY+'" r="32" fill="#F9A825"/>'
              + ground
              +'<circle cx="'+icoX+'" cy="118" r="76" fill="#F5F7FA" opacity="0.97"/>'
              +'<circle cx="'+icoX+'" cy="118" r="76" fill="none" stroke="#F9A825" stroke-width="6"/>'
              +'<text x="'+icoX+'" y="150" text-anchor="middle" font-size="88">'+(H.e||"🏭")+'</text>'
              +'<text x="'+(v===1?70:300)+'" y="103" font-size="25" font-weight="700" fill="#F5F7FA">गाँव से विश्व तक</text>'
              +'<text x="'+(v===1?70:300)+'" y="137" font-size="19" font-weight="600" fill="#F9A825">ACS उद्यम-परिचय</text>'
              +'</svg>';
          }
          if(H.img){ hero.removeAttribute("aria-hidden"); }
        }catch(e){}
      };
      document.head.appendChild(s);
    }catch(e){}

    /* ---------- (1b) 13-Sep SEO: उद्यम-परिचय पर Article + BreadcrumbList JSON-LD (runtime — 950 पेज बिना regen) ---------- */
    if(doUdyam) try{
      var h1s = document.querySelector("h1"); var dsc = document.querySelector('meta[name="description"]');
      var ld = document.createElement("script"); ld.type = "application/ld+json";
      ld.textContent = JSON.stringify([
        { "@context":"https://schema.org", "@type":"Article", "headline": h1s ? h1s.textContent.trim() : document.title, "description": dsc ? dsc.content : "", "inLanguage":"hi", "isAccessibleForFree": true, "mainEntityOfPage": location.origin + location.pathname,
          "author": { "@type":"Organization", "name":"Applied Computer School", "url":"https://acslearn.com/" }, "publisher": { "@type":"Organization", "name":"Applied Computer School", "logo": { "@type":"ImageObject", "url":"https://acslearn.com/logo.png" } } },
        { "@context":"https://schema.org", "@type":"BreadcrumbList", "itemListElement":[ { "@type":"ListItem","position":1,"name":"होम","item":"https://acslearn.com/" }, { "@type":"ListItem","position":2,"name":"उद्यम","item":"https://acslearn.com/udyam/" }, { "@type":"ListItem","position":3,"name": h1s ? h1s.textContent.trim() : "उद्यम-परिचय","item": location.origin + location.pathname } ] } ]);
      document.head.appendChild(ld);
    }catch(e){}

    /* ---------- (1c) 14-Sep ईमेल-सेतु (अस्थायी): Founder-आदेश — site का ईमेल info@ffgpmt.org। 5,100+ पुराने generated पेजों की पूरी regen git से चढ़ेगी;
       तब तक पुराने footer/पाठ में दिखा acs.chautham@gmail.com इसी सेतु से बदले (DOM में; source नहीं)। पूरा regen live होते ही यह block हटाया जाए। ---------- */
    try {
      var OLD_MAIL = "acs.chautham@gmail.com", NEW_MAIL = "info@ffgpmt.org";
      var links = document.querySelectorAll('a[href*="' + OLD_MAIL + '"]');
      for (var li = 0; li < links.length; li++) links[li].href = links[li].href.split(OLD_MAIL).join(NEW_MAIL);
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), tn;
      while ((tn = walker.nextNode())) { if (tn.nodeValue && tn.nodeValue.indexOf(OLD_MAIL) >= 0) tn.nodeValue = tn.nodeValue.split(OLD_MAIL).join(NEW_MAIL); }
    } catch (e) {}

    /* ---------- (2) 🔊 सुनो-बटन — हर अनुच्छेद पर ---------- */
    if(doUdyam) try{
      if("speechSynthesis" in window){
        var current = null; /* {btn, utt} */
        function stopAll(){
          try{ window.speechSynthesis.cancel(); }catch(e){}
          if(current){ current.btn.textContent="🔊 सुनें"; current.btn.classList.remove("on"); current=null; }
        }
        var paras = document.querySelectorAll(".udy-sec p");
        for(var p=0;p<paras.length;p++){
          (function(para){
            var txt = (para.textContent||"").replace(/🔊 सुनें|⏸ रोकें/g,"").trim();
            if(txt.length < 40) return; /* बहुत छोटे नोट छोड़ो */
            var b = document.createElement("button");
            b.type="button"; b.className="udy-listen"; b.textContent="🔊 सुनें";
            b.setAttribute("aria-label","यह अनुच्छेद सुनें");
            b.onclick = function(){
              if(current && current.btn===b){ stopAll(); return; }
              stopAll();
              var u = new SpeechSynthesisUtterance(txt);
              u.lang="hi-IN"; u.rate=0.95;
              u.onend=function(){ if(current&&current.btn===b){ b.textContent="🔊 सुनें"; b.classList.remove("on"); current=null; } };
              current={btn:b, utt:u};
              b.textContent="⏸ रोकें"; b.classList.add("on");
              try{ window.speechSynthesis.speak(u); }catch(e){ stopAll(); }
            };
            para.appendChild(b);
          })(paras[p]);
        }
        window.addEventListener("beforeunload", stopAll);
      }
    }catch(e){}

    /* ---------- (3) तैरते बटन: ⬆ ऊपर + ← वापस ---------- */
    try{
      var fw = document.createElement("div");
      fw.className = "udy-float";
      var bTop = document.createElement("button");
      bTop.type="button"; bTop.className="udy-fbtn"; bTop.textContent="⬆";
      var fbHi=((document.documentElement.getAttribute("lang")||"hi").indexOf("hi")===0);
      /* v2.8: भाषा-घर के पन्ने पर, जिसकी पंक्ति links.js के "labels" में है, दोनों बटनों के नाम उसी भाषा में */
      var fbSeg=acsPathLang(), fbOwn=null;   /* v2.9 */
      try{ fbOwn=(ACS_LANG_HOMES[fbSeg] && window.ACS_LINKS && window.ACS_LINKS.labels && window.ACS_LINKS.labels[fbSeg]) || null; }catch(e){ fbOwn=null; }
      var fbTop = fbHi?"पेज के ऊपर जाएँ":((fbOwn&&fbOwn.top)||"Back to top"), fbBack = fbHi?"पीछे जाएँ":((fbOwn&&fbOwn.back)||"Go back");
      bTop.setAttribute("aria-label", fbTop);
      bTop.title = fbTop;
      bTop.onclick=function(){ try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){window.scrollTo(0,0);} };
      var bBack = document.createElement("a");
      bBack.className="udy-fbtn"; bBack.textContent="←";
      bBack.href = /^\/en\/udyam\/.+/.test(P) ? "/en/industries/" : isUdyam ? "/udyam/" : (fbOwn ? "/"+fbSeg+"/" : "/"); bBack.setAttribute("aria-label", fbBack); bBack.title = fbBack;
      bBack.onclick=function(ev){ if(history.length>1){ ev.preventDefault(); history.back(); } };
      fw.appendChild(bTop); if(!isHome) fw.appendChild(bBack);
      document.body.appendChild(fw);
    }catch(e){}
  });
})();

/* ── kkb-embassy hook (Addendum v6.1-घ, 30-Aug-2026): भाषा-कोर्स पेज (#kkb-app) पर
   govt_jobs_embassy.js आलसी-load — 119 HTML व kkb.js अछूते (साझा-असेट-लाभ नियम) ── */
(function(){
  function go(){
    try{
      if(!document.getElementById('kkb-app')) return;
      var s = document.createElement('script');
      s.src = '/assets/govt_jobs_embassy.js';
      document.body.appendChild(s);
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
  else go();
})();

/* ── सेक्टर-पट्टी hook (26-Nov-2026, सेक्टर-नियम v1.2, Founder: "पूरा पोर्टल एक ही भाषा बोले"):
   कोर्स-घर (/courses/<भाषा>/…/ का मुख्य पन्ना) पर निकली सूची /assets/suchi_index.js आलसी-load होती है;
   वही पन्ने के ऊपर लिखती है कि यह कोर्स किस सेक्टर और किस उद्यम का है। कोई कोर्स-पन्ना नहीं बदला
   (साझा-असेट-लाभ नियम)। नया कोर्स आए: node generator/portal_sync.js के बाद पट्टी अपने-आप। ── */
(function(){
  function go(){
    try{
      var p = location.pathname;
      if(!/^\/courses\/[a-z]{2,3}\/.+/.test(p) || !/\/(index\.html)?$/.test(p)) return;
      if(!document.querySelector('main')) return;
      var s = document.createElement('script');
      s.src = '/assets/suchi_index.js';
      s.onload = function(){ try{ if(window.ACS_SUCHI && window.ACS_SUCHI.patti) window.ACS_SUCHI.patti(); }catch(e){} };
      document.body.appendChild(s);
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
  else go();
})();

/* ── v3.0 (10-Dec-2026, पैनल-ऑडिट v1.1): अपने-आप भाषा ──
   Founder का आदेश (10-Dec-2026): "जिस भाषा बोलने वाले का भौगोलिक क्षेत्र / राज्य हो, वहाँ का भाषा या इंग्लिश, उपभोक्ता के
   मोबाईल में जो डिफ़ॉल्ट भाषा हो, अगर अपने साइट में वो भाषा है तो उसी भाषा में खुले या फिर इंग्लिश में खुले।"
   फ़ैसले (10-Dec): English मोबाइल वाले भारतीय से जगह पूछकर राज्य की भाषा; यूजर जो भाषा चुने वही रहे।
   क्रम (साइट पर बाहर से आते ही, एक सत्र में एक बार; साइट के भीतर की कड़ी से आए, तो कुछ नहीं बदलता):
     1. यूजर की चुनी भाषा (🌐 सूची या जगह-सवाल का जवाब; localStorage "acs_lang_pick") : वही।
     2. मोबाइल की भाषा (navigator.languages में पहली जो साइट पर है), English न हो : वही।
     3. मोबाइल English (या साइट पर न हो) और फ़ोन भारत के समय-क्षेत्र में : नीचे छोटा सवाल "📍 अपने राज्य की भाषा में खोलें?"।
        "हाँ" = जगह की अनुमति; राज्य की भाषा साइट पर हो तो वही, वरना English। मना/English = English। ✕ = इस बार कुछ नहीं।
        जगह फ़ोन में ही राज्य से मिलती है (assets/geo/in_state_lang.js, generator/build_jagah_bhasha.js); कहीं भेजी नहीं जाती।
     4. भारत के बाहर, मोबाइल की भाषा साइट पर नहीं : English।
   जाना: उसी पन्ने का उस भाषा वाला रूप (links.js के पते, फिर पता-नियम); वह न हो, तो उसी पन्ने का English रूप (v3.1);
   वह भी न हो, तो होम-पन्ने से उस भाषा का होम, भीतरी पन्ना वहीं रहे। यूजर की चुनी भाषा (acs_lang_pick) कभी नहीं बदलती।
   v3.1 (10-Dec-2026, ChatGPT-ऑडिट HOLD के दो सुधार): (1) ऊपर वाला English-पन्ना; (2) पते के ?… (जैसे utm_source, ref) और #…
   नए पते पर वैसे ही साथ जाते हैं।
   नहीं चलता: खोज-इंजन/जाँच-यंत्र (bot), पैनल (dashboard, join, ?lang=), 404। */
(function(){
  var KEY = "acs_lang_pick", ONCE = "acs_lang_auto_once";
  var ALIAS = { iw: "he", "in": "id", fil: "tl", ji: "yi" };
  function ls(k, v){ try{ if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(e){} return null; }
  function have(c){ return c === "hi" || c === "en" || !!ACS_LANG_HOMES[c]; }
  function isBot(){ var ua = navigator.userAgent || ""; return !!navigator.webdriver || /bot|crawl|spider|slurp|bingpreview|lighthouse|pagespeed|headless|inspectiontool|facebookexternalhit|whatsapp|telegram|preview/i.test(ua); }
  function skipPage(){ var p = location.pathname || "/";
    return /^\/(dashboard|admin|exam)\//.test(p) || /^\/(join|login|404)\.html$/.test(p) || /[?&]lang=/.test(location.search || "") ||
      typeof ACS_PANEL_I18N !== "undefined" || !!document.querySelector('meta[name="robots"][content*="noindex"]'); }
  function fromOutside(){ var r = document.referrer || ""; if(!r) return true; try{ return new URL(r).origin !== location.origin; }catch(e){ return true; } }
  function deviceLang(){
    var L = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || navigator.userLanguage || ""];
    for(var i = 0; i < L.length; i++){ var c = String(L[i] || "").toLowerCase().split(/[-_]/)[0]; c = ALIAS[c] || c; if(c && have(c)) return c; }
    return "";
  }
  function inIndia(){ try{ var z = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; return z === "Asia/Kolkata" || z === "Asia/Calcutta"; }catch(e){ return false; } }
  function isHomePage(){ var s = (location.pathname || "/").split("/").filter(Boolean); return s.length === 0 || (s.length === 1 && (s[0] === "index.html" || s[0] === "en" || !!ACS_LANG_HOMES[s[0]])); }
  /* उसी पन्ने का उस भाषा वाला पता: links.js का मेन्यू पहले (उद्यम, सलाह जैसे पन्नों के पते भाषा में अलग हैं), फिर पता-नियम */
  function targets(c){
    var p = location.pathname || "/", out = [], L = window.ACS_LINKS;
    if(L && L.menu) L.menu.forEach(function(m){
      var all = [m.href, m.href_en].concat(m.href_lang ? Object.keys(m.href_lang).map(function(k){ return m.href_lang[k]; }) : []);
      if(all.indexOf(p) < 0) return;
      var t = c === "hi" ? m.href : (c === "en" ? m.href_en : ((m.href_lang && m.href_lang[c]) || ""));
      if(t) out.push(t);
    });
    return out.concat(acsLangTargets(c));
  }
  /* v3.1: पते के ?… और #… साथ ले जाओ (नए पते में पहले से ? हो तो & से जोड़ो; उसमें अपना # हो तो वही रहे) */
  function keep(u){
    var s = location.search || "", h = location.hash || "";
    if(u.indexOf("#") > -1) h = "";
    if(s && u.indexOf("?") > -1) s = "&" + s.slice(1);
    return u + s + h;
  }
  function go(c){
    var cur = acsPathLang(); if(cur === c) return;
    /* v3.1: चुनी भाषा का पन्ना न हो, तो उसी पन्ने का English रूप (हिंदी चुनी हो या पन्ना पहले से English हो, तो नहीं) */
    var list = targets(c).concat((c !== "en" && c !== "hi" && cur !== "en") ? targets("en") : []), i = 0, here = location.pathname, home = isHomePage();
    function next(){
      if(i >= list.length || typeof fetch !== "function"){ if(home) location.replace(keep(acsLangHome(c))); return; }
      var u = list[i++]; if(u === here) return next();
      fetch(u, { method: "HEAD" }).then(function(r){ if(r && r.ok) location.replace(keep(u)); else next(); }).catch(next);
    }
    next();
  }
  /* जगह → राज्य (फ़ोन में ही) */
  function pip(x, y, R){ var c = false; for(var i = 0, j = R.length - 1; i < R.length; j = i++){ var xi = R[i][0], yi = R[i][1], xj = R[j][0], yj = R[j][1];
    if(((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
  function stateOf(lat, lon){
    var D = window.ACS_STATE_LANG, best = null, bd = 1e9; if(!D || !D.s) return null;
    for(var i = 0; i < D.s.length; i++){ var s = D.s[i];
      for(var j = 0; j < s.p.length; j++){ var R = s.p[j]; if(pip(lon, lat, R)) return s;
        for(var k = 0; k < R.length; k++){ var dx = R[k][0] - lon, dy = R[k][1] - lat, d = dx * dx + dy * dy; if(d < bd){ bd = d; best = s; } } } }
    return bd < 0.09 ? best : null;   /* सीमा/समुद्र-तट की छोटी चूक: लगभग 30 km तक सबसे पास का राज्य */
  }
  window.acsStateOf = stateOf;   /* जाँच-यंत्र (generator/dev_auto_lang_check.js) के लिए */
  function ask(cur){
    if(!navigator.geolocation){ ls(KEY, "en"); go("en"); return; }
    var hiP = cur === "hi", b = document.createElement("div");
    b.id = "acsJagah"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", hiP ? "भाषा चुनें" : "Choose language");
    b.innerHTML = '<div class="acs-jg-t">' + (hiP ? '📍 अपने राज्य की भाषा में खोलें?<br><span lang="en">Open in your state’s language?</span>' : '📍 Open in your state’s language?') + '</div>' +
      '<div class="acs-jg-b"><button type="button" class="acs-jg-yes">' + (hiP ? '📍 हाँ · Yes' : '📍 Yes') + '</button><button type="button" class="acs-jg-en">English</button>' +
      '<button type="button" class="acs-jg-x" aria-label="' + (hiP ? 'बंद करें' : 'Close') + '">✕</button></div>' +
      '<div class="acs-jg-n">' + (hiP ? 'जगह सिर्फ़ आपके फ़ोन में रहती है।' : 'Your location stays on your phone.') + '</div>';
    var st = document.createElement("style");
    st.textContent = "#acsJagah{position:fixed;left:10px;right:10px;bottom:12px;z-index:99999;max-width:520px;margin:0 auto;background:#0B1F3A;color:#F5F7FA;border:3px solid #F9A825;border-radius:16px;padding:14px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.35);font-size:18px;line-height:1.5}" +
      "#acsJagah .acs-jg-t{font-weight:800}#acsJagah .acs-jg-b{display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap}" +
      "#acsJagah button{font:inherit;font-weight:800;border-radius:12px;min-height:48px;padding:8px 18px;cursor:pointer;border:2px solid #F9A825}" +
      "#acsJagah .acs-jg-yes{background:#F9A825;color:#0B1F3A}#acsJagah .acs-jg-en{background:#F5F7FA;color:#0B1F3A}#acsJagah .acs-jg-x{background:transparent;color:#F5F7FA;min-width:48px}" +
      "#acsJagah .acs-jg-n{font-size:16px;opacity:.85;margin-top:8px}#acsJagah button:focus-visible{outline:3px solid #fff;outline-offset:2px}";
    document.head.appendChild(st); document.body.appendChild(b);
    function close(){ if(b.parentNode) b.parentNode.removeChild(b); }
    function pick(c){ c = have(c) ? c : "en"; ls(KEY, c); close(); go(c); }
    b.querySelector(".acs-jg-en").onclick = function(){ pick("en"); };
    b.querySelector(".acs-jg-x").onclick = close;
    b.querySelector(".acs-jg-yes").onclick = function(){
      b.querySelector(".acs-jg-t").textContent = "📍 …";
      navigator.geolocation.getCurrentPosition(function(pos){
        function done(){ var s = stateOf(pos.coords.latitude, pos.coords.longitude); pick(s ? s.l : "en"); }
        if(window.ACS_STATE_LANG) return done();
        var sc = document.createElement("script"); sc.src = "/assets/geo/in_state_lang.js"; sc.onload = done; sc.onerror = function(){ pick("en"); };
        document.head.appendChild(sc);
      }, function(){ pick("en"); }, { timeout: 15000, maximumAge: 600000, enableHighAccuracy: false });
    };
  }
  function decide(){
    try{
      if(isBot() || skipPage()) return;
      try{ if(sessionStorage.getItem(ONCE)) return; sessionStorage.setItem(ONCE, "1"); }catch(e){}
      if(!fromOutside()) return;
      var cur = acsPathLang(), p = ls(KEY);
      if(p && have(p)){ if(p !== cur) go(p); return; }          /* यूजर जो भाषा चुने वही रहे */
      var d = deviceLang();
      if(d && d !== "en"){ if(d !== cur) go(d); return; }        /* मोबाइल की भाषा साइट पर है */
      if(inIndia()){ ask(cur); return; }                          /* English मोबाइल, भारत: जगह पूछकर राज्य की भाषा */
      if(cur !== "en") go("en");                                  /* बाक़ी: English */
    }catch(e){}
  }
  window.acsAutoLang = { decide: decide, deviceLang: deviceLang, targets: targets, KEY: KEY };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", decide); else decide();
})();
/* acs-auto-lang: अंत (पैनल-भाषा-पैक का पहुँच-जाँच यह खंड नहीं पढ़ता: skipPage से पैनल पर यह चलता ही नहीं) */
