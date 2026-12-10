/* ============================================================
   sudhar_courses_en_layer.js v1.0 (10-Dec-2026, पैनल-ऑडिट v1.1)
   courses/hi/index.html (हाथ का बना पन्ना; पहले के सुधार sudhar_courses_khoj.js से) के script में
   "भाषा-परत" जोड़ता है, ताकि यही पन्ना build_menu_lang.js से /courses/en/ (English) भी बन सके।
   Founder का नियम (16-Nov-2026): जो पन्ना उस भाषा में नहीं बना, वह English में दिखे। अब तक 13 भाषाओं
   में "कोर्स" मेन्यू हिंदी पन्ने /courses/hi/ पर खुलता था (पैनल-ऑडिट v1.0 का खुला होल-1)।

   हिंदी पन्ने पर: व्यवहार हूबहू वही (PG_EN = false; हर बदली पंक्ति हिंदी में पुराना ही नतीजा देती है)।
   English पन्ने पर (<html lang="en">): data के English नाम (name_en, [ ] का English हिस्सा, KKB_GROUPS.en,
   EDU_LEVELS.en, mg_names.en), अवधि/निवेश के हिंदी शब्द English में, विषय-नाम ACADEMIC_SUBJECTS_EN से।
   दो तर्क-शब्द (bhCounts) \u-रूप में: अनुवाद-यंत्र इन्हें पाठ समझकर न बदले (वरना English पन्ने पर गिनती 0)।

   fail-closed: हर बदलाव ठीक तय बार मिले, वरना कुछ नहीं लिखा जाता। दोबारा चलाने पर "पहले से" (idempotent)।
   चलाएँ: node generator/sudhar_courses_en_layer.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
const F = path.join(ROOT, "courses/hi/index.html");
const CHECK = process.argv.includes("--check");
const MARK = "/* PG_EN v1.0 */";
const u = (s) => s.replace(/[\u0900-\u097F]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));

let s = fs.readFileSync(F, "utf8");
const crlf = /\r\n/.test(s); if (crlf) s = s.replace(/\r\n/g, "\n");
if (s.indexOf("courses-saaf v1.0") > -1) { console.log("courses/hi/index.html साफ़ रूप में है: भाषा-परत उसी के script में (generator/data/courses_saaf/script.html); यह यंत्र अब नहीं चलता"); process.exit(0); }
if (s.indexOf(MARK) > -1) { console.log("पहले से: courses/hi/index.html में भाषा-परत लगी है"); process.exit(0); }
if (CHECK) { console.log("FAIL: courses/hi/index.html में भाषा-परत नहीं (यह script चलाएँ)"); process.exit(1); }

const LAYER = [
  "// ══ भाषा-परत (PG_EN) ══",
  MARK + " /* 10-Dec-2026: यही script /courses/en/ पर भी चलता है (build_menu_lang.js से बना English पन्ना)। वहाँ data के English नाम दिखें; हिंदी पन्ने का व्यवहार हूबहू वही। */",
  "var PG_EN=!!(document.documentElement&&document.documentElement.lang==='en');",
  "var PG_DEV=/[\\u0900-\\u097F]/;",
  "function pgBr(s){ var m=/\\[([^\\]]+)\\]/.exec(String(s==null?'':s)); return m?m[1].trim():''; }",
  "function pgName(c){ if(!PG_EN) return c.name_hi; return c.name_en||pgBr(c.name_hi)||''; }",
  "function pgTxt(s){",
  "  s=String(s==null?'':s); if(!PG_EN) return s;",
  "  var b=pgBr(s); if(b&&!PG_DEV.test(b)) return b;",
  "  s=s.replace(/(\\d+)\\s*" + u("माह") + "/g,function(a,n){return n+(n==='1'?' month':' months');})",
  "   .replace(/(\\d+)\\s*" + u("दिन") + "/g,function(a,n){return n+(n==='1'?' day':' days');})",
  "   .replace(/\\s" + u("से") + "\\s/g,' to ').replace(/" + u("करो") + "(?:" + u("ड़") + "|\\u095c)/g,'crore').replace(/" + u("लाख") + "/g,'lakh');",
  "  return PG_DEV.test(s)?'':s;",
  "}",
  "var PG_SCR={" + [["ओल चिकी","Ol Chiki"],["मेइतेइ मयेक","Meitei Mayek"],["बांग्ला लिपि","Bengali script"],["शाहमुखी","Shahmukhi"],["वायली","Wylie"],["सिलेटी नागरी","Syloti Nagri"],["पिनयिन","Pinyin"],["रोमाजी","Romaji"],["जावी","Jawi"],["येल","Yale"]].map(x => "'" + u(x[0]) + "':'" + x[1] + "'").join(",") + "};",
  "function pgScr(t){ t=String(t||'').replace(/\\s*\\(([^)]*)\\)/g,function(a,x){ return PG_DEV.test(x)?(PG_SCR[x.trim()]?' ('+PG_SCR[x.trim()]+')':''):a; }).trim(); return PG_DEV.test(t)?'':t; }",
  "function pgSeal(c,id){ if(!PG_EN||!PG_DEV.test(c.seal||'')) return c.seal||'🗣️'; var k=((window.BHASHA_KHOJ||{})[id]||{}).c||''; return k?k.charAt(0).toUpperCase()+k.slice(1):'🗣️'; }   /* English पन्ना: देवनागरी मुहर की जगह भाषा-कोड (Es, Pt जैसा) */",
  "function pgSub(name){ return PG_EN?((window.ACADEMIC_SUBJECTS_EN||{})[name]||''):name; }",
  "function pgCor(g){ return String(g.en||'').replace(/^Indian languages:\\s*/,'India: '); }",
  ""
].join("\n");

const R = [
  /* [पुराना, नया, गिनती, नाम] */
  ["<script>\n// ══ MG NAMES ══\n", "<script>\n" + LAYER + "// ══ MG NAMES ══\n", 1, "भाषा-परत"],
  ['MG_NAMES[k] = (M[k].e||"") + " " + (M[k].n||"");', 'MG_NAMES[k] = (M[k].e||"") + " " + ((PG_EN && M[k].en) || M[k].n || "");', 1, "MG नाम"],
  ["      name_hi: u.name,\n", "      name_hi: u.name,\n      name_en: pgBr(u.name),\n", 1, "उद्यम का English नाम"],
  ["function linkSubject(name){\n", "function linkSubject(name){\n  if(PG_EN) return pgSub(name);   /* English पन्ना: विषय के पन्ने अभी हिंदी में हैं, इसलिए सादा नाम */\n", 1, "विषय-नाम"],
  ["  var nat=t3[1], alt=(t3.length===4)?t3[2]:'', en=t3[t3.length-1];\n",
   "  var nat=t3[1], alt=(t3.length===4)?t3[2]:'', en=t3[t3.length-1];\n  if(PG_EN){ nat=pgScr(nat); alt=pgScr(alt); }   /* English पन्ना: देवनागरी वाली पंक्ति नहीं; लिपि के नाम English में */\n", 1, "कार्ड की दूसरी-तीसरी पंक्ति"],
  ["    +'<span class=\"lc-nat\">'+esc(nat)+'</span>'\n", "    +(PG_EN&&!nat?'':'<span class=\"lc-nat\">'+esc(nat)+'</span>')\n", 1, "ख़ाली दूसरी पंक्ति"],
  ["    +'<span class=\"lc-seal\" aria-hidden=\"true\">'+esc(c.seal||'🗣️')+'</span>'\n", "    +'<span class=\"lc-seal\" aria-hidden=\"true\">'+esc(pgSeal(c,id))+'</span>'\n", 1, "भाषा-कार्ड की मुहर"],
  ["    +'<span class=\"lc-hi\">'+esc(t3[0])+'</span>'\n", "    +(PG_EN?'':'<span class=\"lc-hi\">'+esc(t3[0])+'</span>')\n", 1, "भाषा-कार्ड की हिंदी पंक्ति"],
  ['"name":(c.t3||[c.name_hi])[0]', '"name":(PG_EN?(c.name_en||""):(c.t3||[c.name_hi])[0])', 1, "JSON-LD नाम"],
  ["'+esc(g.e)+' '+esc(g.t)+' <span class=\"bh-count\">", "'+esc(g.e)+' '+esc(PG_EN?(g.en||g.t):g.t)+' <span class=\"bh-count\">", 1, "समूह-शीर्षक"],
  ["esc(g.t.split(' (')[0].replace('भारतीय भाषाएँ — ','भारत: '))", "esc(PG_EN?pgCor(g):g.t.split(' (')[0].replace('भारतीय भाषाएँ — ','भारत: '))", 1, "गलियारा-बटन"],
  ["if(n.indexOf('प्रमाणपत्र कोर्स')>-1) gold++; else if(n.indexOf('परिचय-कोर्स')>-1) intro++;",
   "if(n.indexOf('" + u("प्रमाणपत्र कोर्स") + "')>-1) gold++; else if(n.indexOf('" + u("परिचय-कोर्स") + "')>-1) intro++;", 1, "गिनती के तर्क-शब्द"],
  ["        opt.textContent = e.hi;\n", "        opt.textContent = (PG_EN && e.en) || e.hi;\n", 1, "शिक्षा-स्तर"],
  ["    const name = (c.name_hi || '').toLowerCase();\n", "    const name = (PG_EN ? (c.name_en || '') + ' ' + (c.name_hi || '') : (c.name_hi || '')).toLowerCase();\n", 1, "खोज"],
  ["        + '<span class=\"lc-hi\">' + esc(t2[0]) + '</span>'\n", "        + (PG_EN ? '' : '<span class=\"lc-hi\">' + esc(t2[0]) + '</span>')\n", 1, "हुनर-कार्ड की हिंदी पंक्ति"],
  ["      return found ? found.hi.split('[')[0].trim() : e;\n", "      return found ? ((PG_EN && found.en) || found.hi.split('[')[0].trim()) : e;\n", 1, "कार्ड का शिक्षा-स्तर"],
  ['<div class="cc-name">${fx(c.name_hi)}</div>', '<div class="cc-name">${fx(pgName(c))}</div>', 1, "कार्ड का नाम"],
  ["${c.duration ? `<span class=\"cc-tag tag-duration\">⏱ ${fx(c.duration)}</span>` : ''}", "${pgTxt(c.duration) ? `<span class=\"cc-tag tag-duration\">⏱ ${fx(pgTxt(c.duration))}</span>` : ''}", 1, "अवधि"],
  ["${c.salary ? `<span class=\"cc-tag tag-salary\">💰 ${fx(c.salary)}</span>` : ''}", "${pgTxt(c.salary) ? `<span class=\"cc-tag tag-salary\">💰 ${fx(pgTxt(c.salary))}</span>` : ''}", 1, "वेतन"],
  ["${c.invest ? `<span class=\"cc-tag tag-salary\">💰 ${fx(c.invest)}</span>` : ''}", "${pgTxt(c.invest) ? `<span class=\"cc-tag tag-salary\">💰 ${fx(pgTxt(c.invest))}</span>` : ''}", 1, "निवेश"],
  ["wa:'919431210092'}); }", "wa:'919431210092',T:BK_T}); }", 1, "खोज के शब्द (o.T)"],
  ["function bhKhojMount(){\n", "/* bhasha-khoj.js v1.1 के शब्द (o.T): हिंदी पन्ने पर हूबहू वही जो engine के अपने हैं; English पन्ने पर अनुवाद-फ़ाइल से English */\nvar BK_T={hiT:'🙂 हिंदी तो आप जानते हो!',hiTip:'यहाँ हिंदी से <b>दूसरी भाषा</b> सीखते हैं। जैसे: <b>अंग्रेज़ी</b>, <b>अरबी</b>, <b>जापानी</b>। उसका नाम लिखो।',one:'भाषा मिली',many:'भाषाएँ मिलीं',best:' · सबसे सही सबसे ऊपर',more:'और {n} भाषाएँ दिखाओ ⬇',none:'😕 \"{q}\" नाम की भाषा नहीं मिली।',tryTip:'ऐसे लिखकर देखो: <b>जापानी</b>, <b>japani</b>, <b>Japan</b> या देश का नाम।',sug:'क्या आप इनमें से कोई खोज रहे हो? 👇',waMsg:'नमस्ते ACS, मुझे यह भाषा सीखनी है: ',wa:'💬 यह भाषा हमें बताओ (व्हाट्सऐप)'};\nfunction bhKhojMount(){\n", 1, "खोज के शब्दों की सूची"],
  ["${c.exam ? `<span class=\"cc-tag tag-level\">📝 ${fx(c.exam)}</span>` : ''}", "${pgTxt(c.exam) ? `<span class=\"cc-tag tag-level\">📝 ${fx(pgTxt(c.exam))}</span>` : ''}", 1, "परीक्षा"]
];
let bad = 0;
for (const [a, b, n, name] of R) {
  const c = s.split(a).length - 1;
  if (c !== n) { console.log("FAIL " + name + ": ×" + c + " (चाहिए " + n + ")"); bad++; continue; }
  s = s.split(a).join(b); console.log("✓ " + name);
}
if (bad) { console.log("कुछ नहीं लिखा।"); process.exit(1); }
/* script की syntax-जाँच */
const scripts = s.match(/<script>[\s\S]*?<\/script>/g) || [];
for (const sc of scripts) {
  const code = sc.replace(/^<script>/, "").replace(/<\/script>$/, "");
  const r = cp.spawnSync(process.execPath, ["--check"], { input: code, encoding: "utf8" });
  if (r.status !== 0) { console.log("FAIL syntax: " + (r.stderr || "").split("\n").slice(0, 4).join(" | ")); process.exit(1); }
}
if (crlf) s = s.replace(/\n/g, "\r\n");
fs.writeFileSync(F, s); console.log("✅ लिखा: courses/hi/index.html (भाषा-परत v1.0)");
