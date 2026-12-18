/* ============================================================
   build_aidm_pages.js v1.2 · 02-Dec-2026 (v1.1 02-Dec सुबह · v1.0 01-Dec-2026) · "एआई डिजिटल मास्टर" (PJ017) पेज-generator (परत-4)
   v1.2 (ChatGPT ऑडिट के सुधार): शीर्षक बीच में (सिलाई जैसा) · फ़ोटो का लेखक दर्ज न हो तो "लेखक: अज्ञात" · कोर्स-घर का hero बीच में।
   Founder (01-Dec): "प्रिंटर मरम्मत और AI डिजिटल मास्टर, इस दोनों कोर्स के सम्पूर्ण डिजाइन को बदलकर
   डिजिटल मित्र के जैसा करना होगा। आमूल-चूल बदलाव। उसके सभी लेसन के नाम को भी गूगल SEO से अलाईं।"
   + लेख नया, सरल हिंदी में (Founder-चुनाव)।
   आधार: build_dmt_pages.js v2.4.2-dmt (वही पाठ-ढाँचा, वही robot dev_dmt_check.js)।
   बदलाव:
   - स्रोत: generator/data/aidm_lessons_md/aidm-NNN.md (150) + नाम/पता/खोज-शब्द का एकमात्र घर
     generator/data/aidm_path_suchi.js (Founder-मंज़ूर 01-Dec 22:05)। MD का h1/slug/खोज सूची से हूबहू, वरना build रुके।
   - पाठ-फ़ोटो: img/aidm-NNN.webp हो तभी (डिजिटल मित्र की तरह हर पाठ पर फ़ोटो की जगह; फ़ोटो न हो तो पन्ना पूरा)।
   - वीडियो-खोज: पाठ का अपना Google-खोज शब्द।
   - पुराने पते: L001-L150 और 14-Sep वाले aidm-NNN-... = redirect-पर्ची नए पते पर। v1.1: पर्चियों का एकमात्र घर
     generator/data/moved_pages.js + build_moved_stubs.js (पर्ची v2, noindex नहीं)। यह script ख़ुद पर्ची नहीं लिखता;
     release में moved_pages.js से हर पुराना पता मिलाता है, और promote में img/ के साथ पर्ची v2 वाली फ़ाइलें बचाता है।
   - कोर्स-घर: बैनर (img/aidm-hero.webp हो तो वही, वरना बना हुआ चित्र), फ़ीस चार्ट, प्रमाणपत्र-नमूना।
   - मोड: --mode=preview (noindex, default; v1.1 से सिर्फ़ AIDM_OUT_DIR में, repo में कभी नहीं) · --mode=release (index; पूरे 150 अनिवार्य) ·
     --partial (सिर्फ़ preview; जितने MD बने उतने पाठ; AIDM_OUT_DIR अनिवार्य, repo कभी नहीं)।
   robot-gate: dev_dmt_check.js --bank (हर पाठ) + dev_aidm_check.js (सूची-मिलान, बढ़ा-चढ़ाकर शब्द, लंबी रेखा, रंग)।
   लोहे का नियम: कोई पाठ-पेज हाथ से न बने, सिर्फ़ यह script।
   ============================================================ */

"use strict";
const fs = require("fs");
const path = require("path");

/* ============ DMT data-loader (परत-3 MD → lesson-objects) ============ */
function escHtml(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function inlineMd(t){
  return t.replace(/`([^`\n]+)`/g,"<code>$1</code>")
          .replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>")
          .replace(/(^|[\s(।—])\*([^*\n]+)\*(?=[\s).,।—]|$)/g,"$1<em>$2</em>");
}
function mdToSections(body){
  const svgs=[]; body=body.replace(/<svg[\s\S]*?<\/svg>/g,function(m){svgs.push(m);return "\u27E6SVG"+(svgs.length-1)+"\u27E7";});
  const lines=body.split("\n");
  const secs=[]; let cur=null; const lead=[]; let para=[], listBuf=null, tableBuf=null;
  function target(){return cur?cur.parts:lead;}
  function flushPara(){ if(para.length){ target().push("<p>"+inlineMd(escHtml(para.join(" ")))+"</p>"); para=[]; } }
  function flushList(){ if(listBuf){ target().push("<"+listBuf.tag+">"+listBuf.items.map(function(i){return "<li>"+inlineMd(escHtml(i))+"</li>";}).join("")+"</"+listBuf.tag+">"); listBuf=null; } }
  function flushTable(){ if(tableBuf){
      const rows=tableBuf.filter(function(r){return !/^\s*\|[\s\-|:]+\|\s*$/.test(r);});
      const html=rows.map(function(r,i){ const cells=r.replace(/^\s*\|/,"").replace(/\|\s*$/,"").split("|").map(function(c){return inlineMd(escHtml(c.trim()));});
        const tag=(i===0)?"th":"td"; return "<tr>"+cells.map(function(c){return "<"+tag+">"+c+"</"+tag+">";}).join("")+"</tr>"; }).join("");
      target().push('<div class="lsn-tblwrap" style="overflow-x:auto"><table class="lsn-tbl">'+html+"</table></div>"); tableBuf=null; } }
  function flushAll(){ flushPara(); flushList(); flushTable(); }
  for(const raw of lines){
    const t=raw.replace(/\s+$/,"");
    if(/^\u27E6SVG\d+\u27E7$/.test(t.trim())){ flushAll(); target().push(t.trim()); continue; }
    if(t.indexOf("# ")===0){ flushAll(); continue; }
    if(t.indexOf("## ")===0){ flushAll(); cur={t:inlineMd(escHtml(t.slice(3).trim())),parts:[]}; secs.push(cur); continue; }
    if(/^\s*\|/.test(t)){ flushPara(); flushList(); (tableBuf=tableBuf||[]).push(t); continue; }
    const lm=t.match(/^\s*([-*]|\d+[.)])\s+(.*)$/);
    if(lm){ flushPara(); flushTable(); const tag=/^[-*]$/.test(lm[1])?"ul":"ol";
      if(!listBuf||listBuf.tag!==tag){ flushList(); listBuf={tag:tag,items:[]}; }
      listBuf.items.push(lm[2]); continue; }
    if(!t.trim()){ flushAll(); continue; }
    flushTable(); flushList(); para.push(t.trim());
  }
  flushAll();
  function put(h){return h.replace(/\u27E6SVG(\d+)\u27E7/g,function(m,i){return svgs[+i];});}
  return { lead: put(lead.join("\n")),
           sections: secs.map(function(s){return {t:s.t,h:put(s.parts.join("\n"))};}) };
}
function loadAIDM(){
  const LIST=require("./data/aidm_path_suchi.js");
  const dir=path.join(__dirname,"data","aidm_lessons_md");
  const files=fs.existsSync(dir)?fs.readdirSync(dir).filter(function(f){return /^aidm-\d{3}\.md$/.test(f);}).sort():[];
  if(!files.length) throw new Error("एक भी पाठ-MD नहीं (generator/data/aidm_lessons_md/)");
  if(!PARTIAL && files.length!==150) throw new Error("MD-गिनती "+files.length+" (150 चाहिए; अधूरा देखना हो तो --partial)");
  const lessons=[];
  for(const f of files){
    const raw=fs.readFileSync(path.join(dir,f),"utf8");
    const fmm=raw.match(/^---([\s\S]*?)---/); if(!fmm) throw new Error("front-matter नहीं: "+f);
    const fm=fmm[1];
    function g(k){const m=fm.match(new RegExp('^'+k+':\\s*"?(.*?)"?\\s*$','m'));return m?m[1]:null;}
    const num=parseInt(f.slice(5,8),10); const E=LIST.LESSONS[num-1];
    if(!E||E.n!==num) throw new Error("सूची में यह पाठ नहीं: "+f);
    const id="aidm-"+pad3(num);
    /* सूची = एकमात्र घर: MD के नाम/पता/खोज-शब्द सूची से हूबहू, वरना build रुके */
    if(g("lesson_id")!==id) throw new Error("lesson_id बेमेल ("+f+"): "+g("lesson_id"));
    if(g("h1_hi")!==E.t) throw new Error("h1_hi सूची से बेमेल ("+f+")");
    if(g("slug")!==E.file.replace(/\.html$/,"")) throw new Error("slug सूची से बेमेल ("+f+")");
    if(g("primary_search_intent_hi")!==E.q) throw new Error("खोज-शब्द सूची से बेमेल ("+f+")");
    if (g("publish") !== "false" || g("seo_publish_ready") !== "false")
      throw new Error("publish-रोक टूटी (" + f + "): publish व seo_publish_ready दोनों false चाहिए");
    /* v2.2: quiz-block निकासी — '**प्र-1.' से अगले ## तक; 5 प्रश्न सख़्त, parse-fail = build रुके */
    let body = raw.slice(fmm[0].length);
    const qi = body.indexOf("**प्र-1.");
    if (qi < 0) throw new Error("quiz नहीं मिला: " + f);
    let qseg = body.slice(qi);
    const qnx = qseg.search(/^## /m);
    if (qnx > -1) qseg = qseg.slice(0, qnx);
    body = body.slice(0, qi).replace(/^## .*5 प्रश्न.*$/m, "") + body.slice(qi + qseg.length);
    const qparts = qseg.split(/\*\*(?=प्र-\d+\.)/).filter(function(s){return /^प्र-\d+\./.test(s);});
    if (qparts.length !== 5) throw new Error("quiz में " + qparts.length + " प्रश्न (5 चाहिए): " + f);
    const LETTERS = ["क","ख","ग","घ"];
    const quiz = qparts.map(function(s){
      const m = s.match(/^प्र-(\d+)\.\*?\*?\s*([\s\S]*?)\s*\(क\)\s*([\s\S]*?)\s*\(ख\)\s*([\s\S]*?)\s*\(ग\)\s*([\s\S]*?)\s*\(घ\)\s*([\s\S]*?)\s*\*?\*?उत्तर:\s*\(([कखगघ])\)।?\*?\*?\s*(?:कारण:)?\s*([\s\S]*)$/);
      if (!m) throw new Error("quiz-साँचा टूटा (" + f + "): " + s.slice(0,40));
      return { n:+m[1], q:m[2].trim(), o:[m[3],m[4],m[5],m[6]].map(function(x){return x.trim().replace(/[\s*]+$/,"");}),
               ans:LETTERS.indexOf(m[7]), why:m[8].trim().replace(/[\s*]+$/,"") };
    });
    /* v2.2b: प्र-5 के कारण की पूँछ (ख़ाली-पंक्ति के बाद "अगला पाठ/खंड…" पंक्ति) quiz से बाहर */
    let quizTail = "";
    const w5 = quiz[4].why;
    const bl = w5.indexOf("\n\n");
    if (bl > -1){ quizTail = w5.slice(bl).trim(); quiz[4].why = w5.slice(0, bl).trim().replace(/[\s*]+$/,""); }
    const md=mdToSections(body);
    lessons.push({ num:num, id:id, disp:String(num),
      title:escAttr(E.t), slug:E.file.replace(/\.html$/,""), q:E.q,
      metaTitle:escAttr(g("seo_title_hi")), metaDesc:escAttr(g("seo_description_hi")),
      minutes:"11-13", lead:md.lead, sections:md.sections, quiz:quiz, quizTail:quizTail, videoUrl:null });
  }
  const parts=LIST.KHAND.map(function(k){ const ls=LIST.LESSONS.filter(function(x){return x.k===k.k;});
    return {no:k.k, name:"खंड-"+k.k+": "+k.t, from:ls[0].n, to:ls[ls.length-1].n}; });
  const course={ code:"aidm", lang:"hi", slug:"digital/ai-digital-master",
    title:"एआई डिजिटल मास्टर का प्रमाणपत्र कोर्स",
    titleEn:"Certificate in AI Digital Master",
    certHi:"एआई डिजिटल मास्टर में प्रमाणपत्र",
    tagline:"एआई डिजिटल मास्टर: AI से वीडियो बनाना, YouTube चैनल चलाना और वीडियो से कमाई के रास्ते, 150 पाठों में, सरल हिंदी में, पूरी तरह मुफ़्त",
    totalLessons:150, parts:parts, videoQuery:"", govVideoHtml:"",
    introHtml:'<p>यह कोर्स उनके लिए है जो मोबाइल से वीडियो बनाना, YouTube चैनल चलाना और वीडियो के काम से कमाई के सच्चे रास्ते सीखना चाहते हैं। AI (एआई) के औज़ार, जैसे ChatGPT और आवाज़ या चित्र बनाने वाले औज़ार, काम आसान करते हैं। यह कोर्स उन्हें सही और सुरक्षित ढंग से बरतना सिखाता है। पढ़ने के लिए कक्षा-6 तक की हिंदी काफ़ी है। कोई भी पाठ खोलिए, पढ़िए, और हर पाठ के अंत के 5 सवालों से ख़ुद को जाँचते चलिए।</p>\n<p><b>साफ़ बात:</b> वीडियो से कमाई धीरे-धीरे बनती है। यह कोर्स किसी तय कमाई या "वायरल" होने का वादा नहीं करता। YouTube और दूसरे मंचों के नियम बदलते रहते हैं। पाठ दिसंबर 2026 की जानकारी पर बने हैं; ज़रूरी नियम उस मंच के आधिकारिक सहायता-पन्ने पर ख़ुद भी देखें। यह ACS का अपना कोर्स है। इससे कोई सरकारी प्रमाणपत्र नहीं मिलता।</p>\n<h2 style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">📜 प्रमाणपत्र का नमूना</span></h2>\n<p>पूरा कोर्स पढ़कर ऑनलाइन परीक्षा पास करने पर ऐसा डिजिटल प्रमाणपत्र मिलेगा। इस पर आपका नाम, अंक, तारीख़ और जाँच (verify) के लिए अपना अलग नंबर व QR होगा। दुनिया में कहीं से भी असली-नक़ली जाँचा जा सकेगा। नीचे सिर्फ़ नमूना है।</p>\n<div style="max-width:760px;margin:14px auto;border:1px solid #c9d4e4;border-radius:10px;overflow:hidden;background:#fff">\n<svg viewBox="0 0 800 566" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="प्रमाणपत्र का नमूना (SAMPLE)" style="display:block;width:100%;height:auto">\n<rect x="0" y="0" width="800" height="566" fill="#F5F7FA"/>\n<rect x="14" y="14" width="772" height="538" fill="#ffffff" stroke="#0B1F3A" stroke-width="3"/>\n<rect x="24" y="24" width="752" height="518" fill="none" stroke="#F9A825" stroke-width="2"/>\n<text x="400" y="66" text-anchor="middle" font-size="22" font-weight="bold" fill="#0B1F3A">FFGPMTrust · Applied Computer School (ACS)</text>\n<text x="400" y="92" text-anchor="middle" font-size="16" fill="#1565C0">जारीकर्ता: FFGPMTrust · प्रशिक्षण-साझेदार: ACS (acslearn.com)</text>\n<text x="400" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="#0B1F3A">एआई डिजिटल मास्टर में प्रमाणपत्र</text>\n<text x="400" y="168" text-anchor="middle" font-size="17" fill="#0B1F3A">Certificate in AI Digital Master</text>\n<text x="400" y="212" text-anchor="middle" font-size="18" fill="#0B1F3A">प्रमाणित किया जाता है कि</text>\n<text x="400" y="248" text-anchor="middle" font-size="22" font-weight="bold" fill="#1565C0">__________ (विद्यार्थी का नाम) __________</text>\n<text x="400" y="286" text-anchor="middle" font-size="17" fill="#0B1F3A">ने 150 पाठों का यह कोर्स पूरा कर ऑनलाइन परीक्षा में ____ / 120 अंक (____%) पाए।</text>\n<text x="400" y="318" text-anchor="middle" font-size="16" fill="#2E7D32">परीक्षा-तारीख़: __-__-____ · प्रमाणपत्र-संख्या: ACS-CC-____-______</text>\n<text x="400" y="356" text-anchor="middle" font-size="16" fill="#0B1F3A">नोट: यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।</text>\n<text x="400" y="390" text-anchor="middle" font-size="16" fill="#0B1F3A">यह ACS का अपना कोर्स है। यह सरकारी प्रमाणपत्र नहीं है।</text>\n<rect x="640" y="420" width="96" height="96" fill="none" stroke="#0B1F3A" stroke-width="2"/>\n<text x="688" y="474" text-anchor="middle" font-size="18" fill="#0B1F3A">QR</text>\n<text x="688" y="532" text-anchor="middle" font-size="16" fill="#0B1F3A">जाँच-QR (यहाँ)</text>\n<line x1="70" y1="492" x2="300" y2="492" stroke="#0B1F3A" stroke-width="2"/>\n<text x="185" y="516" text-anchor="middle" font-size="16" fill="#0B1F3A">अधिकृत हस्ताक्षर (FFGPMTrust)</text>\n<text x="400" y="330" text-anchor="middle" font-size="110" font-weight="bold" fill="#1565C0" opacity="0.14" transform="rotate(-24 400 300)">नमूना SAMPLE</text>\n</svg>\n</div>\n<p style="font-size:16px"><b>ध्यान:</b> ऊपर वाला चित्र सिर्फ़ नमूना (sample) है। यह किसी का असली प्रमाणपत्र नहीं है। असली प्रमाणपत्र परीक्षा पास करने पर ही बनता है।</p>\n<h2 id="aidm-fees" style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">💰 फीस चार्ट</span></h2>\n<table style="width:100%;border-collapse:collapse;font-size:17px">\n<tr style="background:#0B1F3A;color:#fff"><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">क्या</th><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">फीस</th></tr>\n<tr><td style="padding:10px;border:1px solid #c9d4e4">सभी 150 पाठ online पढ़ना + हर पाठ के 5 अभ्यास-सवाल</td><td style="padding:10px;border:1px solid #c9d4e4"><b>₹0: पूरी तरह मुफ़्त</b>, बिना login भी</td></tr>\n<tr><td style="padding:10px;border:1px solid #c9d4e4">ऑनलाइन परीक्षा (120 प्रश्न, 3 खंडों में; एक दिन में 2 परीक्षाएँ तक)</td><td style="padding:10px;border:1px solid #c9d4e4"><b>₹0: सबके लिए मुफ़्त</b>। बस ईमेल से रजिस्ट्रेशन चाहिए। (<a href="/dashboard/" style="color:#1565C0;font-weight:700;text-decoration:underline">ACS-ID से login</a> करके)</td></tr>\n<tr><td style="padding:10px;border:1px solid #c9d4e4">डिजिटल प्रमाणपत्र-PDF (ऊपर जैसा, QR-जाँच सहित), परीक्षा पास करने के बाद</td><td style="padding:10px;border:1px solid #c9d4e4"><b>₹125</b>: मर्ज़ी हो तो लें। इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है। न लें, तो भी पढ़ाई मुफ़्त रहती है।<br><b>रजिस्ट्रेशन ज़रूरी है।</b> रजिस्ट्रेशन के लिए <a href="/join.html" style="display:inline-block;margin-top:6px;background:#2E7D32;color:#fff;font-weight:700;border-radius:8px;padding:7px 14px;text-decoration:none">📝 यहाँ क्लिक / टच करें</a></td></tr>\n<tr><td style="padding:10px;border:1px solid #c9d4e4">केंद्र पर offline प्रशिक्षण (practical)</td><td style="padding:10px;border:1px solid #c9d4e4">Paid: राशि केंद्र की सूचना से (ACS-न्यूनतम नियम लागू)</td></tr>\n</table>\n<p style="font-size:16px">नियम सीधा है: <b>पढ़ना सबके लिए मुफ़्त</b>। पैसा दो जगह लगता है: प्रमाणपत्र-PDF लेने पर (₹125; इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है), और केंद्र की सेवा लेने पर। परीक्षा मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए।</p>' };
  return { AIDM_COURSE:course, AIDM_LESSONS:lessons, LIST:LIST };
}


const ROOT = path.join(__dirname, "..");
/* ---- mode (P0.1): default = preview (noindex) ---- */
const ARGS = process.argv.slice(2);
let MODE = "preview", PARTIAL = false;
for (const a of ARGS){
  if (a === "--mode=preview") MODE = "preview";
  else if (a === "--mode=release") MODE = "release";
  else if (a === "--partial") PARTIAL = true;
  else { console.error("❌ अनजान argument: " + a + " (मान्य: --mode=preview | --mode=release | --partial)"); process.exit(1); }
}
if (PARTIAL && MODE === "release") { console.error("❌ --partial सिर्फ़ preview में"); process.exit(1); }
if (PARTIAL && !process.env.AIDM_OUT_DIR) { console.error("❌ --partial के साथ AIDM_OUT_DIR अनिवार्य (repo में अधूरा कोर्स कभी नहीं)"); process.exit(1); }
/* v1.1 (02-Dec): कोर्स live है; preview (noindex) repo में कभी नहीं, वरना 150 पन्ने चुपचाप noindex हो जाते। */
if (MODE === "preview" && !process.env.AIDM_OUT_DIR) { console.error("❌ preview सिर्फ़ AIDM_OUT_DIR में (repo में noindex कभी नहीं). repo के लिए: --mode=release"); process.exit(1); }
function escAttr(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}

const { AIDM_COURSE, AIDM_LESSONS, LIST } = loadAIDM();

/* ---- robot-gate: dev_dmt_check.js --bank (हर पाठ) + dev_aidm_check.js; nonzero = कुछ नहीं लिखा ---- */
(function robotGate(){
  const cp = require("child_process");
  const dir = path.join(__dirname, "data", "aidm_lessons_md");
  const mds = fs.readdirSync(dir).filter(f=>/^aidm-\d{3}\.md$/.test(f)).sort().map(f=>path.join(dir,f));
  const N = mds.length;
  const robots = [
    [path.join(__dirname, "dev_dmt_check.js"), ["--bank", "--expected-lessons=" + N, "--expected-mcq=" + (5*N)].concat(mds)],
    [path.join(__dirname, "dev_aidm_check.js"), (PARTIAL ? ["--partial"] : []).concat(mds)]
  ];
  for (const rb of robots){
    if (!fs.existsSync(rb[0])){ console.error("❌ robot-gate: " + path.basename(rb[0]) + " नहीं मिला: बिना robot कोई build नहीं (fail-closed)"); process.exit(1); }
    const r = cp.spawnSync(process.execPath, [rb[0]].concat(rb[1]), {cwd: __dirname, encoding: "utf8", maxBuffer: 64*1024*1024});
    if (r.error || r.status !== 0){
      console.error("❌ robot-gate FAIL (" + path.basename(rb[0]) + ", exit " + (r.status===null?"spawn-error":r.status) + "): कोई पेज नहीं बनेगा, पुराना output अछूता।");
      if (r.stdout) console.error(String(r.stdout).split("\n").slice(-14).join("\n"));
      if (r.error) console.error(String(r.error));
      process.exit(1);
    }
  }
  console.log("🛡️ robot-gate PASS (" + N + " पाठ / " + (5*N) + " प्रश्न · dev_dmt_check + dev_aidm_check) · mode=" + MODE + (PARTIAL?" · partial":"") + (MODE==="preview"?" (noindex)":""));
})();

const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");

const STAMP = "01-Dec-2026";
const GEN_NOTE =
  "<!-- ⚙️ यह पेज generator से बना है (generator/build_aidm_pages.js v1.0 · " + STAMP + ") —\n" +
  "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

/* ---------- सहायक ---------- */
function pad3(n){ return String(n).padStart(3, "0"); }

function fileName(course, l){
  /* SEO नियम: [code]-[num]-[slug].html · lowercase · hyphen · max 60 */
  const name = String(l.slug).toLowerCase(); /* v1.0-dmt: fm-slug = पूर्ण फ़ाइल-नाम (dmt-K-NN-...) — एकमात्र-घर */
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error("slug-नियम टूटा: " + name);
  if (name.length > 60) throw new Error("slug 60 से लंबा: " + name);
  return name + ".html";
}

function visibleText(html){
  /* svg + tags हटाकर सिर्फ़ पढ़ा जाने वाला text */
  return html
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
function wordCount(html){
  const t = visibleText(html);
  return t ? t.split(" ").length : 0;
}

/* ---------- check-robot ---------- */
function checkRobot(course, l, contentHtml){
  const holes = [];
  /* v3.1 नियम-11: हर पाठ पर हुनर-टैग; (R)-पाठ में disclaimer-पंक्ति अनिवार्य */
  if (course.requireTag && (!l.tag || !/^[KDPAR+]+$/.test(l.tag))) holes.push("हुनर-टैग नहीं/ग़लत: " + l.tag);
  if (l.tag && l.tag.split("+").indexOf("R") !== -1 && visibleText(contentHtml).indexOf("यह परिचय है") === -1)
    holes.push("(R)-पाठ में परिचय-disclaimer पंक्ति नहीं");
  const words = wordCount(contentHtml);
  /* शब्द-जाँच अब buildPage में coreHtml पर (24-Aug फ़िक्स) */
  if (!/<svg[\s>]/.test(contentHtml)) holes.push("रेखा-चित्र (svg) नहीं मिला");
  const vis = visibleText(contentHtml);
  if (/[\[\]]/.test(vis)) holes.push("दिखने वाले text में square bracket");
  const small = contentHtml.match(/font(?:-size)?\s*:\s*0*([0-9]{1,2})(?:\.[0-9]+)?px/gi) || [];
  for (const m of small){
    const n = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?px/i)[1], 10);
    if (n < 16) holes.push("font-size " + n + "px (< 16px): " + m.trim());
  }
  /* svg के font: shorthand भी जाँचो */
  const svgFonts = contentHtml.match(/font\s*:\s*[0-9]{3}\s+0*([0-9]{1,2})px/gi) || [];
  for (const m of svgFonts){
    const n = parseInt(m.match(/([0-9]{1,2})px/i)[1], 10);
    if (n < 16) holes.push("svg font " + n + "px (< 16px)");
  }
  /* svg font-size="NNpx" attribute-रूप भी जाँचो (20-Aug होल-फ़िक्स: पहले सिर्फ़ CSS-रूप देखता था) */
  const svgFontAttrs = contentHtml.match(/font-size\s*=\s*"0*([0-9]{1,2})px"/gi) || [];
  for (const m of svgFontAttrs){
    const n = parseInt(m.match(/([0-9]{1,2})px/i)[1], 10);
    if (n < 16) holes.push("svg font-size attribute " + n + "px (< 16px): " + m.trim());
  }
  const codeRe = new RegExp("\\b" + course.code + "\\b", "i");
  if (codeRe.test(vis)) holes.push("कूट-नाम (" + course.code + ") दिखने वाले text में");
  return { words, holes };
}

/* ---------- पाठ का content-HTML ---------- */
function loadMenu(){
  const src = fs.readFileSync(path.join(ROOT, "assets", "links.js"), "utf8");
  const box = {};
  new Function("window", src + "; window.__L = (typeof ACS_LINKS !== \'undefined\') ? ACS_LINKS : null;")(box);
  if (!box.__L || !Array.isArray(box.__L.menu)) throw new Error("links.js से menu नहीं पढ़ा गया");
  return box.__L.menu;
}
const MENU = loadMenu();
const MENU_HTML = MENU.map(m =>
  '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>"
).join("\n");
const MENU_FALLBACK_JS =
  '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + 'ipt>';

function PART(num){ return AIDM_COURSE.parts.find(p => num >= p.from && num <= p.to) || AIDM_COURSE.parts[AIDM_COURSE.parts.length-1]; }

function ALL_LESSON_LINKS(course, curNum){
  return AIDM_LESSONS.map(x =>
    x.num === curNum
      ? '<span class="lsn-jumpcur">पाठ ' + (x.disp||x.num) + " (यही)</span>"
      : '<a href="' + fileName(course, x) + '">पाठ ' + (x.disp||x.num) + "</a>"
  ).join(" ");
}

/* v1.2 (02-Dec ऑडिट M02, Founder का शीर्षक-केंद्र नियम 01-Dec): शीर्षक बीच में; सिलाई कोर्स के पन्नों जैसा ही नियम */
const HEAD_CENTER_CSS = '<style>.lsn-head h1{text-align:center}.lsn-sec h2{text-align:center;border-left:0;padding-left:0}' +
  '.lsn-sec h2::after{content:"";display:block;width:84px;height:4px;background:#F9A825;border-radius:2px;margin:10px auto 0}</style>\n';
const IMG_DIR = path.join(ROOT, "courses", "hi", "digital", "ai-digital-master", "img");
/* पाठ-फ़ोटो (v1.1, 02-Dec-2026): सिर्फ़ खुले लाइसेंस (CC0 · PDM · CC BY · CC BY-SA), हर फ़ोटो के नीचे श्रेय-पंक्ति.
   data = generator/data/aidm_chitra.json. fail-closed: webp बिना श्रेय या श्रेय बिना webp = build रुके. */
const CHITRA = (function(){
  const f = path.join(ROOT, "generator", "data", "aidm_chitra.json");
  const m = {};
  if (!fs.existsSync(f)) return m;
  JSON.parse(fs.readFileSync(f, "utf8")).forEach(function(r){ m[r.id] = r; });
  return m;
})();
const LIC_OK = { "by":"CC BY", "by-sa":"CC BY-SA", "cc0":"CC0", "pdm":"Public Domain Mark" };
const SRC_NAME = { "flickr":"Flickr", "rawpixel":"rawpixel", "wikimedia":"Wikimedia Commons" };
(function assertChitra(){
  const bad = [];
  const webps = fs.existsSync(IMG_DIR) ? fs.readdirSync(IMG_DIR).filter(function(n){ return /^aidm-\d{3}\.webp$/.test(n); }) : [];
  webps.forEach(function(n){ if (!CHITRA[n.replace(".webp","")]) bad.push(n + ": श्रेय-record नहीं"); });
  Object.keys(CHITRA).forEach(function(id){
    const r = CHITRA[id];
    if (!fs.existsSync(path.join(IMG_DIR, id + ".webp"))) bad.push(id + ": webp नहीं");
    if (!LIC_OK[r.license]) bad.push(id + ": लाइसेंस मना (" + r.license + ")");
    if (!/^https:\/\//.test(r.landing || "") || !/^https:\/\//.test(r.license_url || "")) bad.push(id + ": कड़ी https नहीं");
    if (!(r.w > 0 && r.h > 0) || !r.alt) bad.push(id + ": नाप/alt नहीं");
    if (/[—–\[\]]/.test([r.alt, r.title, r.creator].join(" "))) bad.push(id + ": डैश या चौकोर कोष्ठक");
  });
  if (bad.length){ console.error("❌ फ़ोटो-श्रेय जाँच फ़ेल:\n  " + bad.join("\n  ")); process.exit(1); }
  console.log("🖼️  फ़ोटो-श्रेय: " + Object.keys(CHITRA).length + " फ़ोटो, सब के श्रेय ठीक");
})();
function aExt(href, text){
  return '<a href="' + escAttr(href) + '" target="_blank" rel="noopener nofollow">' + text + '</a>';
}
function photoTag(l){
  const r = CHITRA[l.id];
  if (!r) return "";
  const lic = LIC_OK[r.license] + " " + r.license_version;
  const parts = [];
  parts.push("फ़ोटो: " + aExt(r.landing, r.title ? "(" + escAttr(r.title) + ")" : "मूल फ़ोटो"));
  if (r.creator) parts.push("लेखक: " + (r.creator_url ? aExt(r.creator_url, "(" + escAttr(r.creator) + ")") : "(" + escAttr(r.creator) + ")"));
  else parts.push("लेखक: अज्ञात");   /* v1.2 (02-Dec ऑडिट M01): नाम दर्ज नहीं, तो अनुमान नहीं; ईमानदार "अज्ञात" */
  parts.push("लाइसेंस: " + aExt(r.license_url, "(" + escAttr(lic) + ")"));
  parts.push("स्रोत: (" + escAttr(SRC_NAME[r.source] || r.source) + ")");
  parts.push(r.resized ? "बदलाव: आकार छोटा किया गया" : "बदलाव: फ़ाइल-रूप (webp)");
  return '<figure class="lsn-photo-fig" style="margin:0 0 18px">\n' +
    '<img class="lsn-photo" src="img/' + l.id + '.webp" width="' + r.w + '" height="' + r.h + '" alt="' + escAttr(r.alt) + '" loading="lazy" decoding="async" style="display:block;width:100%;max-width:' + r.w + 'px;height:auto;margin:0 auto;border-radius:12px">\n' +
    '<figcaption style="font-size:16px;line-height:1.6;margin:8px 0 0;text-align:center;color:#1565C0;word-break:break-word">' + parts.join(" · ") + '</figcaption>\n' +
    '</figure>\n';
}
function qtxt(t){ return escAttr(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
function quizHTML(l){
  const L = ["(क)","(ख)","(ग)","(घ)"];
  let h = '<section class="lsn-sec lsn-quiz" data-quiz>\n<h2>छोटा टेस्ट: 5 प्रश्न</h2>\n' +
    '<p style="font-size:16px;color:#444">हर प्रश्न में सही विकल्प छूकर जवाब दो। सही होने पर हरा, ग़लत पर लाल दिखेगा। बिना छुए जाँचना हो तो "उत्तर देखो" खोलो।</p>\n';
  l.quiz.forEach(function(q){
    h += '<div class="qz" data-ans="' + q.ans + '">\n<p class="qz-q"><strong>प्र-' + q.n + '.</strong> ' + qtxt(q.q) + '</p>\n';
    q.o.forEach(function(o,i){ h += '<div class="qz-opt">' + L[i] + ' ' + qtxt(o) + '</div>\n'; });
    h += '<details class="qz-ans"><summary>उत्तर देखो</summary><p><strong>उत्तर: ' + L[q.ans] + '।</strong> ' + qtxt(q.why) + '</p></details>\n</div>\n';
  });
  if (l.quizTail) h += '<p class="qz-next"><strong>' + qtxt(l.quizTail.replace(/\*\*/g,"")) + '</strong></p>\n';
  return h + '</section>\n\n';
}
/* v2.4.1-dmt: वीडियो-खंड के वाक्य बटनों की असली गिनती से (दिखे बटन = लिखी गिनती; मेल न हो तो build रुके) */
const VID_RASTA = {1: "एक जीवित रास्ता", 2: "दो जीवित रास्ते", 3: "तीन जीवित रास्ते"};
const VID_KHIDKI = {1: "नई खिड़की में", 2: "दोनों नई खिड़की में", 3: "सब नई खिड़की में"};
function videoRow(course, l){
  const yt = '<a class="lsn-vidbtn" href="https://www.youtube.com/results?search_query=' +
    encodeURIComponent(l.q + " हिंदी") +
    '" target="_blank" rel="noopener">🎬 YouTube पर इस पाठ के वीडियो खोजें</a>';
  const gov = course.govVideoHtml || "";
  const html = yt + " " + gov;   /* बाइट वही जो पहले था (ख़ाली gov पर भी एक space) */
  const n = (html.match(/class="lsn-vidbtn/g) || []).length;
  if (!VID_RASTA[n]) { console.error("❌ वीडियो-खंड: पंक्ति में " + n + " बटन; 1 से 3 होने चाहिए (पाठ " + l.num + ")"); process.exit(1); }
  return { html: html, n: n };
}
function lessonBody(course, l, prevFile, nextFile){
  const vidRow = videoRow(course, l);
  const vidN = vidRow.n + (l.videoUrl ? 1 : 0);
  if (!VID_KHIDKI[vidN]) { console.error("❌ वीडियो-खंड: कुल " + vidN + " कड़ियाँ; 1 से 3 होनी चाहिए (पाठ " + l.num + ")"); process.exit(1); }
  const secs = l.sections.map(s =>
    '<section class="lsn-sec">\n<h2>' + s.t + "</h2>\n" + s.h.trim() + "\n</section>"
  ).join("\n\n");

  const prev = prevFile
    ? '<a class="lsn-navbtn" href="' + prevFile + '">← पिछला पाठ</a>'
    : '<a class="lsn-navbtn" href="/courses/' + course.lang + '/' + course.slug + '/">← कोर्स-परिचय</a>';
  const next = nextFile
    ? '<a class="lsn-navbtn lsn-next" href="' + nextFile + '">अगला पाठ →</a>'
    : (+l.num === 150 ? '<a class="lsn-navbtn lsn-next" href="./">🎉 कोर्स पूरा: कोर्स-घर पर लौटें</a>'   /* v1.1: आख़िरी पाठ, "जल्द" नहीं */
                      : '<span class="lsn-navbtn lsn-soon">अगला पाठ: जल्द</span>');

  return '\n<article class="lsn-wrap" data-lsn-num="' + l.num + '" data-course="' + course.slug + '">\n' +
    '<header class="lsn-head">\n' +
    '<p class="lsn-crumb"><a href="/courses/hi/">कोर्स</a> › ' + course.title + " › " +
      PART(l.num).name + "</p>\n" +
    "<h1>पाठ " + (l.disp||l.num) + ": " + l.title + "</h1>\n" +
    '<p class="lsn-meta">पढ़ाई का समय: ' + l.minutes + " मिनट · पाठ " + l.num + " / " +
      course.totalLessons + " · पढ़ाई पूरी तरह मुफ़्त</p>\n" +
    '<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button>' +
      '<a class="lsn-toolbtn" href="/courses/' + course.lang + "/" + course.slug + '/">📖 कोर्स-परिचय</a>' +
      '<details class="lsn-jump"><summary>📚 सभी पाठ</summary>\n<div class="lsn-jumplist">\n' +
      ALL_LESSON_LINKS(course, l.num) + "\n</div>\n</details></div>\n" +
    "</header>\n\n" +
    photoTag(l) +
    (l.lead ? '<section class="lsn-sec lsn-lead">\n' + l.lead + "\n</section>\n\n" : "") + secs + "\n\n" + quizHTML(l) +
    '<section class="lsn-sec lsn-video">\n<h2>वीडियो (Video)</h2>\n' +
    (l.videoUrl
      ? '<p><a class="lsn-vidbtn" href="' + l.videoUrl + '" target="_blank" rel="noopener">▶ इस पाठ का जाँचा हुआ वीडियो देखें</a>' +
        (l.videoNote ? ": " + l.videoNote : "") + "</p>\n"
      : "<p>इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक " + VID_RASTA[vidRow.n] + ":</p>\n") +
    '<p class="lsn-vidrow">' + vidRow.html + '</p>\n' +
    '<p class="lsn-vidnote">(' + VID_KHIDKI[vidN] + '; वीडियो बिना भी पाठ पूरा। पढ़ाई कहीं नहीं रुकती।)</p>\n' +
    "</section>\n\n" +
    '<nav class="lsn-nav">' + prev + next + "</nav>\n" +
    "</article>\n";
}

/* ---------- टेम्पलेट में जड़ना ---------- */
function buildPage(course, l, prevFile, nextFile){
  const body = lessonBody(course, l, prevFile, nextFile);
  /* 24-Aug robot-फ़िक्स: शब्द-गिनती सिर्फ़ पाठ-सामग्री (sections) पर — jumplist/ढाँचा-पाठ गिनती से बाहर */
  const coreHtml = l.title + " " + (l.lead ? l.lead + " " : "") + l.sections.map(s => s.t + " " + s.h).join(" ") + " " + l.quiz.map(function(q){return "प्र-"+q.n+". "+q.q+" (क) "+q.o[0]+" (ख) "+q.o[1]+" (ग) "+q.o[2]+" (घ) "+q.o[3]+" उत्तर: । कारण: "+q.why;}).join(" ") + " " + (l.quizTail||"").replace(/\*/g,""); /* v2.2: quiz-पाठ भी सामग्री है */ /* v1.0-dmt: MD-h1 शीर्षक core-गिनती में (MD-robot से बराबरी) */
  const { holes } = checkRobot(course, l, body);
  const coreWords = wordCount(coreHtml);
  if (coreWords < 1200) holes.push("शब्द-गिनती (सिर्फ़ सामग्री) " + coreWords + " (< 1200)");
  if (holes.length){
    console.error("❌ पाठ-" + l.num + " check-robot fail:");
    holes.forEach(h => console.error("   • " + h));
    return null;
  }

  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  if (a < 0 || b < 0) throw new Error("_TEMPLATE.html में PAGE-CONTENT निशान नहीं मिले");

  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);

  /* head: title/meta/canonical (SEO) + पाठ-CSS */
  const canonical = "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/" +
                    fileName(course, l);
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>" + l.metaTitle + "</title>\n" +
    '<meta name="description" content="' + l.metaDesc + '">\n' +
    '<meta name="robots" content="' + (MODE==="release" ? "index, follow, max-image-preview:large" : "noindex, nofollow") + '">\n' +
    '<link rel="canonical" href="' + canonical + '">');
  const ld = { "@context": "https://schema.org", "@type": "LearningResource",
    "name": "पाठ-" + l.num + ": " + l.title, "description": l.metaDesc,
    "inLanguage": "hi", "isAccessibleForFree": true, "learningResourceType": "Lesson",
    "url": canonical,
    "isPartOf": { "@type": "Course", "name": course.title, "description": course.tagline,
      "provider": { "@type": "Organization", "name": "Applied Computer School (ACS)", "url": "https://acslearn.com" } } };
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "होम", "item": "https://acslearn.com/" },
    { "@type": "ListItem", "position": 2, "name": "कोर्स", "item": "https://acslearn.com/courses/hi/" },
    { "@type": "ListItem", "position": 3, "name": course.title, "item": "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/" },
    { "@type": "ListItem", "position": 4, "name": "पाठ-" + l.num + ": " + l.title, "item": canonical } ] };
  page = page.replace("</head>",
    '<meta property="og:title" content="' + l.metaTitle + '">\n' +
    '<meta property="og:description" content="' + l.metaDesc + '">\n' +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:site_name" content="Applied Computer School (ACS)">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ld) + "</scr" + "ipt>\n" +
    '<script type="application/ld+json">' + JSON.stringify(bc) + "</scr" + "ipt>\n" +
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n' + HEAD_CENTER_CSS + '</head>');
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + '\n<script src="/assets/course-lesson.js" defer></scr' + 'ipt>' + (course.progressJs ? '\n<script src="' + course.progressJs + '" defer></scr' + 'ipt>' : '') + '\n</body>');
  /* ── (30-Jul स्थायी-नियम, Founder) घड़ी+प्रगति-इंजन का लोहे का पहरा ──
     भविष्य का हर कोर्स-पाठ इसी नियम पर: course-lesson.css+js अनिवार्य।
     टेम्पलेट-बदलाव से कड़ी छूटे = build यहीं fail (पेज बनेगा ही नहीं)।
     दायरा: सिर्फ़ पाठ-पन्ने — course-details/index जैसे मेटा-पन्ने बाहर
     (उन पर "पढ़ा"-दर्ज = पाठ-गिनती का झूठा फुलाव)। */
  if (page.indexOf('/assets/course-lesson.js') < 0 || page.indexOf('/assets/course-lesson.css') < 0)
    throw new Error("स्थायी-नियम भंग: course-lesson इंजन-कड़ी पाठ-पेज में नहीं — " + (l && l.id));

  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE);
  return { page, words: coreWords };
}

/* ---------- मुख्य ---------- */
const finalDir = process.env.AIDM_OUT_DIR ? path.resolve(process.env.AIDM_OUT_DIR) : path.join(ROOT, "courses", AIDM_COURSE.lang, AIDM_COURSE.slug);
const outDir = finalDir + ".tmp-build";
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

let ok = 0, fail = 0;
AIDM_LESSONS.forEach((l, i) => {
  const prev = i > 0 ? fileName(AIDM_COURSE, AIDM_LESSONS[i-1]) : null;
  const next = i < AIDM_LESSONS.length - 1 ? fileName(AIDM_COURSE, AIDM_LESSONS[i+1]) : null;
  const built = buildPage(AIDM_COURSE, l, prev, next);
  if (!built){ fail++; return; }
  const f = fileName(AIDM_COURSE, l);
  fs.writeFileSync(path.join(outDir, f), built.page, "utf8");
  console.log("✅ पाठ-" + l.num + " → courses/" + AIDM_COURSE.lang + "/" +
    AIDM_COURSE.slug + "/" + f + " (" + built.words + " शब्द)");
  ok++;
});

/* ---------- कोर्स-परिचय पेज (index.html) — SEO-नियम: /courses/[lang]/[slug]/index.html ---------- */
function buildCourseIndex(course, lessons){
  const GEN_NOTE_IDX =
    "<!-- ⚙️ यह पेज generator से बना है (generator/build_aidm_pages.js v1.0 · 01-Dec-2026) —\n" +
    "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

  function partBlock(pt){
    const inPart = lessons.filter(l => l.num >= pt.from && l.num <= pt.to);
    if (!inPart.length) return "";
    const items = inPart.map(l =>
      '<li class="ci-item"><a class="crs-lsn" data-num="' + l.num + '" href="' + fileName(course, l) + '">पाठ ' + (l.disp||l.num) + ": " + l.title +
      '</a><span class="ci-min">' + l.minutes + " मिनट</span></li>"
    ).join("\n");
    const last = inPart[inPart.length - 1].num;
    const soon = (last < pt.to)
      ? '<p class="ci-soon">बाक़ी पाठ जल्द जुड़ेंगे।</p>'
      : '<p class="ci-soon">यह खंड पूरा ✅</p>';
    return '<details class="ci-part">\n<summary><span>' + pt.name +
      '</span><span class="ci-cnt">' + inPart.length + ' पाठ</span></summary>\n' +
      '<ul class="ci-list">\n' + items + "\n</ul>\n" + soon + "\n</details>\n\n";
  }
  const partSections = course.parts.map(partBlock).join("");

  /* ---------- hero: Founder-फ़ोटो img/aidm-hero.webp हो तो वही, वरना बना हुआ चित्र (सिर्फ़ ACS 5-रंग) ----------
     v1.1: नाप लिखा (1200×675, पन्ना न खिसके) और alt में चित्र का वर्णन, दूसरे हुनर-कोर्सों जैसा। */
  const heroImg = fs.existsSync(path.join(IMG_DIR, "aidm-hero.webp"))
    ? '<img src="img/aidm-hero.webp" width="1200" height="675" alt="लैपटॉप पर AI और हाथ में मोबाइल लिए ख़ुश युवती, पीछे साथ सीखते दो युवा, चारों ओर वीडियो, कोड और डेटा के चमकते चिह्न: ' + course.title + '" style="display:block;width:100%;height:auto;border-radius:14px;margin:0 0 18px;box-shadow:0 6px 24px rgba(0,0,0,.35)">\n'
    : '<div style="margin:0 0 18px;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(0,0,0,.35)"><svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="बैनर-चित्र: गाँव के घर से निकली राह, हाथ में मोबाइल पर वीडियो बनाता युवा, ऊपर AI की चमक, बगल में बढ़ती कमाई की सीढ़ी" style="display:block;width:100%;height:auto"><defs><linearGradient id="adSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1F3A"/><stop offset="1" stop-color="#1565C0"/></linearGradient><radialGradient id="adGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#F9A825" stop-opacity="0.8"/><stop offset="1" stop-color="#F9A825" stop-opacity="0"/></radialGradient></defs><rect x="0" y="0" width="800" height="400" fill="url(#adSky)"/><g fill="#F5F7FA"><circle cx="70" cy="50" r="3"/><circle cx="150" cy="30" r="2.5"/><circle cx="640" cy="40" r="2.5"/><circle cx="730" cy="70" r="3"/></g><path d="M0 330 q200 -40 400 -10 t400 -6 v86 h-800 z" fill="#2E7D32"/><g><path d="M46 300 h88 v50 h-88 z" fill="#F5F7FA" stroke="#0B1F3A" stroke-width="3"/><path d="M36 300 l54 -38 54 38 z" fill="#F9A825" stroke="#0B1F3A" stroke-width="3"/><rect x="78" y="318" width="24" height="32" fill="#0B1F3A"/><rect x="152" y="296" width="9" height="54" fill="#0B1F3A"/><circle cx="156" cy="276" r="24" fill="#2E7D32" stroke="#0B1F3A" stroke-width="3"/></g><path d="M120 360 Q 250 380 330 338" fill="none" stroke="#F5F7FA" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15"/><circle cx="400" cy="190" r="150" fill="url(#adGlow)"/><g><rect x="330" y="70" width="140" height="250" rx="22" fill="#0B1F3A" stroke="#F5F7FA" stroke-width="5"/><rect x="344" y="94" width="112" height="200" rx="8" fill="#F5F7FA"/><circle cx="400" cy="182" r="40" fill="#1565C0"/><path d="M388 160 l34 22 -34 22 z" fill="#F5F7FA"/><circle cx="364" cy="112" r="8" fill="#F9A825"/><rect x="356" y="244" width="88" height="10" rx="5" fill="#1565C0" opacity="0.5"/><rect x="356" y="244" width="52" height="10" rx="5" fill="#2E7D32"/><rect x="356" y="264" width="70" height="9" rx="4.5" fill="#0B1F3A" opacity="0.35"/></g><g><circle cx="290" cy="96" r="30" fill="#0B1F3A" stroke="#F9A825" stroke-width="4"/><path d="M290 74 l7 15 15 7 -15 7 -7 15 -7 -15 -15 -7 15 -7 z" fill="#F9A825"/></g><g><rect x="560" y="270" width="36" height="50" rx="4" fill="#F5F7FA" stroke="#0B1F3A" stroke-width="3"/><rect x="606" y="234" width="36" height="86" rx="4" fill="#F5F7FA" stroke="#0B1F3A" stroke-width="3"/><rect x="652" y="194" width="36" height="126" rx="4" fill="#F9A825" stroke="#0B1F3A" stroke-width="3"/><circle cx="716" cy="160" r="28" fill="#F9A825" stroke="#0B1F3A" stroke-width="4"/><text x="716" y="171" text-anchor="middle" font-size="30" font-weight="bold" fill="#0B1F3A">₹</text><path d="M560 250 l46 -36 46 -40 40 -20" fill="none" stroke="#F5F7FA" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 8"/></g><rect x="220" y="350" width="360" height="40" rx="20" fill="#F9A825"/><text x="400" y="377" text-anchor="middle" font-size="22" font-weight="bold" fill="#0B1F3A">गाँव से वीडियो-क्रिएटर तक</text></svg></div>\n';
  const heroChip = function(t){ return '<span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:20px;padding:7px 14px;font-size:16px;margin:4px 6px 0 0">' + t + '</span>'; };
  const heroHtml =
    '<section style="background:linear-gradient(135deg,#0B1F3A 0%,#1565C0 100%);border-bottom:4px solid #F9A825;border-radius:14px;padding:26px 20px;margin:0 0 26px;color:#fff;text-align:center">\n' +
    '<p class="lsn-crumb" style="color:#cfe0f5;margin:0 0 10px"><a href="/courses/hi/" style="color:#F9A825">कोर्स</a> › ' + course.title + '</p>\n' +
    heroImg +
    '<div style="display:flex;flex-wrap:wrap;gap:22px;align-items:center;justify-content:center">\n' +
    '<div style="flex:1 1 300px;min-width:260px">\n' +
    '<h1 style="color:#fff;margin:0 0 6px;line-height:1.35">' + course.title + '</h1>\n' +
    '<p style="font-size:17px;color:#cfe0f5;margin:0 0 10px">' + course.titleEn + '</p>\n' +
    '<p style="font-size:19px;color:#eaf2fc;margin:0 0 12px">मोबाइल से वीडियो बनाना, YouTube चैनल चलाना और वीडियो से कमाई के सच्चे रास्ते: AI (एआई) औज़ारों के साथ, कक्षा-6 की हिंदी में।</p>\n' +
    heroChip('📖 150 पाठ: पूरी तरह मुफ़्त') + heroChip('📝 120-प्रश्न online परीक्षा: मुफ़्त (ईमेल से रजिस्ट्रेशन)') + heroChip('📜 प्रमाणपत्र ₹125: गोल्डन बैज के साथ') + '\n' +
    '<p style="margin:18px 0 0">\n' +
    '<a href="' + fileName(course, lessons[0]) + '" style="display:inline-block;background:#F9A825;color:#0B1F3A;font-weight:bold;font-size:20px;border-radius:10px;padding:13px 22px;text-decoration:none;margin:0 10px 10px 0">🚀 पाठ-1 से पढ़ना शुरू करो</a>\n' +
    '<a href="#aidm-fees" style="display:inline-block;background:transparent;color:#fff;border:2px solid #fff;font-size:18px;border-radius:10px;padding:11px 18px;text-decoration:none;margin:0 0 10px">💰 फीस चार्ट देखो</a></p>\n' +
    '</div>\n' +
    '</div>\n' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">\n' +
    ['13 खंड','150 पाठ','750 अभ्यास-सवाल','कक्षा-6 हिंदी · बिना login'].map(function(t){ return '<div style="flex:1 1 120px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:10px;text-align:center;font-size:17px;font-weight:bold">' + t + '</div>'; }).join('\n') + '\n' +
    '</div>\n</section>\n';

  const body = '\n<article class="lsn-wrap ci-wrap" data-course-index="' + course.slug + '">\n' +
    heroHtml +
    '<section class="lsn-sec">\n<h2>यह कोर्स किसके लिए है</h2>\n' +
    course.introHtml +
    "</section>\n\n" +
    partSections +
    '<section class="lsn-sec">\n<h2>आगे के हिस्से</h2>\n' +
    "<p>पूरा कोर्स " + course.totalLessons + " पाठों का है, " + course.parts.length + " खंडों में। हर पाठ ऊपर की सूची से खुलता है।</p>\n</section>\n\n" +
    '<nav class="lsn-nav"><a class="lsn-navbtn" href="/">🏠 होम</a>' +
    '<a class="lsn-navbtn lsn-next" style="background:#F9A825;border-bottom-color:#c47f12;color:#0B1F3A" href="' +
      fileName(course, lessons[0]) + '">पाठ-1 से शुरू करें →</a>'+'<a class="lsn-navbtn" href="/dashboard/">🔑 लॉगिन</a></nav>\n' +
    "</article>\n";

  /* index की check-robot: bracket · font · कूट-नाम (शब्द-गिनती नियम पाठों का है, परिचय का नहीं) */
  const vis = visibleText(body);
  const holes = [];
  if (/[\[\]]/.test(vis)) holes.push("square bracket");
  if (vis.indexOf("\u2014") !== -1) holes.push("लंबी रेखा (वर्जित)");
  const small = body.match(/font(?:-size)?\s*:\s*0*([0-9]{1,2})(?:\.[0-9]+)?px/gi) || [];
  for (const m of small){
    const n = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?px/i)[1], 10);
    if (n < 16) holes.push("font " + n + "px");
  }
  if (new RegExp("\\b" + course.code + "\\b", "i").test(vis)) holes.push("कूट-नाम दिखने वाले text में");
  if (holes.length){ console.error("❌ कोर्स-परिचय check-robot fail: " + holes.join(" · ")); return false; }

  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);
  const canonical = "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/";
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>AI से वीडियो बनाना सीखें: YouTube चैनल का मुफ़्त हिंदी कोर्स | ACS</title>\n" +
    '<meta name="description" content="' + course.title + ' का पूरा मुफ़्त ऑनलाइन कोर्स सरल हिंदी में। AI से वीडियो, YouTube चैनल और कमाई के रास्ते, ' + course.totalLessons + ' पाठ। बिना login पढ़िए।">\n' +
    '<meta name="robots" content="' + (MODE==="release" ? "index, follow, max-image-preview:large" : "noindex, nofollow") + '">\n' +
    '<link rel="canonical" href="' + canonical + '">');
  page = page.replace("</head>",
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n' + HEAD_CENTER_CSS +
    "<style>.ci-list{list-style:none;padding:0;margin:12px 0}.ci-item{display:flex;justify-content:space-between;gap:10px;padding:12px 4px;border-bottom:1px solid #E2E8F0;font-size:18px}.ci-item a{color:#1565C0;text-decoration:none;font-weight:600}.ci-min{color:#2E7D32;font-size:16px;white-space:nowrap}.ci-soon{color:#0B1F3A;font-size:17px;font-weight:600;margin-top:10px}</style>\n</head>");
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + (course.progressJs ? '\n<script src="' + course.progressJs + '" defer></scr' + 'ipt>' : "") + "\n</body>");
  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE_IDX);
  fs.writeFileSync(path.join(outDir, "index.html"), page, "utf8");
  console.log("✅ कोर्स-परिचय → courses/" + course.lang + "/" + course.slug + "/index.html");
  return true;
}
if (!buildCourseIndex(AIDM_COURSE, AIDM_LESSONS)) fail++;

/* ---------- पुराने पते → नया पता: v1.1 से पर्चियाँ moved_pages.js में (build_moved_stubs.js लिखता है) ---------- */
const SLIP_MARK = "<!-- ACS redirect-पर्ची v2 · build_moved_stubs.js · हाथ से न बदलें -->";
const slips = 0;
if (MODE === "release"){
  const OLD = require("./data/legacy_rename_map_aidm.json");
  const MV = require("./data/moved_pages.js");
  const base = "/courses/" + AIDM_COURSE.lang + "/" + AIDM_COURSE.slug + "/";
  const have = {};
  [].concat(MV.exact_gsc || [], MV.upgrade || [], MV.exact ? MV.exact.map(function(r){return [r.from, r.to];}) : []).forEach(function(r){ have[r[0]] = r[1]; });
  let need = 0, miss = [];
  LIST.LESSONS.forEach(function(E){
    const lid = "L" + pad3(E.n), newRel = base + E.file;
    [lid + ".html", OLD[lid]].forEach(function(oldName){
      if (!oldName || oldName === E.file) return;
      need++;
      if (have[base + oldName] !== newRel) miss.push(oldName + " → " + (have[base + oldName] || "कोई पंक्ति नहीं"));
    });
  });
  if (miss.length){ console.error("❌ moved_pages.js में पुराने पते नए पते पर नहीं: " + miss.length + " (जैसे " + miss.slice(0,3).join(" · ") + ")"); fs.rmSync(outDir, { recursive: true, force: true }); process.exit(1); }
  console.log("↪️ पुराने पते: " + need + " पंक्तियाँ moved_pages.js में नए पते पर (पर्ची: node generator/build_moved_stubs.js)");
}

/* ---- P0.2: post-build स्वतंत्र HTML-जाँच (tmp पर) + atomic promote ---- */
function abortBuild(msg){
  console.error("❌ " + msg + " — tmp हटाया, पुराना output byte-अछूता।");
  fs.rmSync(outDir, { recursive: true, force: true });
  process.exit(1);
}
if (fail) abortBuild("नतीजा: " + ok + " बने · " + fail + " fail");
(function postCheck(){
  const names = fs.readdirSync(outDir).filter(function(f){return /\.html$/.test(f);});
  if (names.length !== AIDM_LESSONS.length + 1 + slips) abortBuild("पेज-गिनती " + names.length + " (" + (AIDM_LESSONS.length+1+slips) + " चाहिए)");
  const set = {}; names.forEach(function(n){set[n]=1;});
  for (const n of names){
    const h = fs.readFileSync(path.join(outDir, n), "utf8");
    if (h.indexOf("ACS redirect-पर्ची") > -1) continue;
    const S = h.indexOf("<!-- PAGE-CONTENT-START -->"), E = h.indexOf("<!-- PAGE-CONTENT-END -->");
    if (S < 0 || E < 0) abortBuild(n + ": PAGE-CONTENT निशान नहीं");
    const bodyC = h.slice(S, E);
    if (/<script\b/i.test(bodyC)) abortBuild(n + ": PAGE-CONTENT क्षेत्र में <script>");
    if (/\son[a-z]+\s*=/i.test(bodyC)) abortBuild(n + ": on*-event attribute मिला");
    let mh; const hre = /href="(aidm-[^"]+\.html)"/g;
    while ((mh = hre.exec(bodyC)) !== null){ if (!set[mh[1]]) abortBuild(n + ": मरी-href " + mh[1]); }
    const wantRobots = (MODE === "release") ? "index, follow" : "noindex, nofollow";
    if (h.indexOf('name="robots" content="' + wantRobots) < 0) abortBuild(n + ": robots-meta mode से बेमेल");
  }
  console.log("🛡️ post-build जाँच PASS (" + names.length + " पेज · script/on*-attr/मरी-href शून्य · robots=" + (MODE==="release"?"index":"noindex") + ")");
})();
/* v1.2 swap-promote: पुराना dir मिटाने के बजाय पहले .bak-swap में; rename-त्रुटि पर पुराना बहाल */
const bak = finalDir + ".bak-swap";
fs.rmSync(bak, { recursive: true, force: true });
const hadOld = fs.existsSync(finalDir);
try {
  if (hadOld) fs.renameSync(finalDir, bak);
  fs.renameSync(outDir, finalDir);
} catch (e) {
  if (hadOld && !fs.existsSync(finalDir) && fs.existsSync(bak)) try { fs.renameSync(bak, finalDir); } catch(_){}
  abortBuild("promote-त्रुटि (" + e.message + ") — पुराना output बहाल");
}
const bakImg = path.join(bak, "img"), finImg = path.join(finalDir, "img");
if (fs.existsSync(bakImg) && !fs.existsSync(finImg)) fs.renameSync(bakImg, finImg);
/* v1.1: पर्ची v2 वाली फ़ाइलें (build_moved_stubs.js की) बचें; उसी नाम का नया पाठ हो तो पाठ जीतता है */
let keptSlips = 0;
if (hadOld) fs.readdirSync(bak).forEach(function(n){
  if (!/\.html$/.test(n) || fs.existsSync(path.join(finalDir, n))) return;
  const h = fs.readFileSync(path.join(bak, n), "utf8");
  if (h.indexOf(SLIP_MARK) > -1){ fs.renameSync(path.join(bak, n), path.join(finalDir, n)); keptSlips++; }
});
fs.rmSync(bak, { recursive: true, force: true });
console.log("\n🏁 नतीजा: " + ok + " पाठ + परिचय — atomic promote → " + path.relative(ROOT, finalDir) + " (img/ सुरक्षित · पर्ची v2 बचीं: " + keptSlips + ")");
