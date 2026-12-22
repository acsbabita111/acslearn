/* generator/patch_career_hi_v3.js : v1.0 (22-Dec-2026, website zip V3). ChatGPT joint audit 22-Dec:
   UDV2-04 (fee line with its date), UDV2-05 (privacy: what stays on the phone, what goes to the server), UDV2-06 (the product name
   "Warm-up Test" in all 44 languages, stale counts), UDV2-08 (ACS code beside every enterprise of the sample result).
   Runs once (stops when career.html is already new). It changes career.html (Hindi) and re-aligns the 44 tables
   (generator/career_<code>_strings.js). After it, build_career_lang.js runs for every language.
   New sentences: generator/data/career_v3_strings.js (25 keys x 44 languages, machine draft). Sentences that did not change are
   taken from the old table of that language (cut at sentence ends; where a language has no sentence marks, written by hand below). */
"use strict";
var fs = require("fs"), path = require("path");
var ROOT = path.resolve(__dirname, ".."), G = __dirname;
var V3 = require("./data/career_v3_strings.js");

/* ---- Hindi: the new sentences ---- */
var HI = {
  W14: "ACS का वॉर्म-अप टेस्ट 14 भाषाओं में है।",
  W0: "24 प्रश्न का वॉर्म-अप टेस्ट ₹0 का है।",
  Wa: "वॉर्म-अप टेस्ट बिना खाते के चलता है।",
  Wb: "वॉर्म-अप टेस्ट में आपके टेस्ट-उत्तर, नाम या खाते की कोई जानकारी ACS server पर नहीं भेजी जाती।",
  I1: "🧭 ACS अभिरुचि-टेस्ट (Career Interest Test): भारत में बना, 14 भाषाओं में।",
  A1: "वॉर्म-अप के जवाब फ़ोन में ही",
  PH: "वॉर्म-अप टेस्ट के जवाब आपके फ़ोन में रहते हैं।",
  FS: "फुल टेस्ट के जवाब टेस्ट पूरा होने पर ACS के server को जाते हैं। server उनसे नतीजा गिनता है और जवाब सहेजता नहीं।",
  A4: "फुल टेस्ट का नतीजा",
  A5: "ACS के server पर: खाते की पहचान, टेस्ट का नंबर, भाषा, जवाबों की गिनती, सबसे मज़बूत सेक्टर, उद्यम और समय।",
  A6: "सेव की हुई करियर रिपोर्ट",
  A8: "यहाँ: वॉर्म-अप के जवाब फ़ोन में · फुल टेस्ट के जवाब server गिनता है, सहेजता नहीं",
  A10: "यहाँ: करियर रिपोर्ट 26 जनवरी 2027 तक मुफ़्त · उसके बाद ₹125 (गोल्डन बैज के साथ)",
  TIME: "यह फीस 26 जनवरी 2027 से लागू है। तब तक करियर रिपोर्ट मुफ़्त सेव होती है: न गोल्डन बैज चाहिए, न ₹125।",
  N225: "यहाँ: सरल हिंदी · वॉर्म-अप टेस्ट 14 भाषाओं में",
  CODE: "ACS कोड: "
};
/* ---- Hindi: old node -> new node (every old text must be found exactly) ---- */
var O = {
  n11: "24 क्षेत्र · 950 से ज़्यादा उद्यम · हिंदी में, अपने फ़ोन पर",
  n34: "टेस्ट के जवाब फ़ोन में ही",
  n39: "नतीजे के साथ कोर्स की सीधी कड़ी मिलती है। 950 से ज़्यादा उद्यमों की कड़ी भी मिलती है। पढ़ाई वहीं से शुरू हो जाती है।",
  n43: "सवाल रोज़ की ज़िंदगी से हैं। भाषा कक्षा-6 जैसी हिंदी है। वॉर्म-अप टेस्ट English में भी है।",
  n45: "टेस्ट के जवाब आपके फ़ोन में रहते हैं। वॉर्म-अप टेस्ट बिना login चलता है। पूरा ब्योरा नीचे निजता-तालिका में है।",
  n80: " नतीजे के लिए कोई अलग शुल्क नहीं है। 24 प्रश्न का वॉर्म-अप टेस्ट 0 रुपये का है। पूरा 120-प्रश्न टेस्ट भी मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए। ",
  n82: "; 10 से 17 वर्ष में जन्मतिथि के अनुसार उम्र-आधारित छूट अपने-आप लगती है। छपने-लायक़ रिपोर्ट 125 रुपये की है, मर्ज़ी हो तो; यह सिर्फ़ सक्रिय गोल्डन बैज (Golden Pass) वालों को मिलती है।",
  n93: "नतीजे के बाद उसी पेज से मिलती है। यह सिर्फ़ सक्रिय गोल्डन बैज (Golden Pass) वालों को मिलती है। न लें तो भी नतीजा दिखता ही है।",
  n158: "₹125 रिपोर्ट का सार",
  n159: "वॉर्म-अप टेस्ट बिना खाते के चलता है। वॉर्म-अप टेस्ट में आपके टेस्ट-उत्तर, नाम या खाते की कोई जानकारी ACS server पर नहीं भेजी जाती। पेज खुलने के सामान्य web-log हर वेबसाइट की तरह बनते हैं।",
  n162: "टेस्ट के जवाब आपके फ़ोन में रहते हैं। नतीजा दिशा दिखाता है: फ़ैसला हमेशा आपका। \"100 प्रतिशत गारंटी\" जैसे झूठे दावे ACS कभी नहीं करता।",
  n211: "ज़्यादातर टेस्ट अंग्रेज़ी में हैं। ACS का वॉर्म-अप टेस्ट English में भी है।",
  n217: "🧭 ACS अभिरुचि-टेस्ट (Career Interest Test): भारत में, हिंदी में। 24 प्रश्न का वॉर्म-अप टेस्ट ₹0 है। पूरा 120-प्रश्न टेस्ट भी मुफ़्त है (ईमेल से रजिस्ट्रेशन करके); नतीजे के लिए अलग शुल्क नहीं। छपने लायक़ रिपोर्ट ₹125 में, मर्ज़ी हो तो, सिर्फ़ active Golden Pass के साथ। ",
  n225: "यहाँ: सरल हिंदी · English वॉर्म-अप टेस्ट भी",
  n231: "यहाँ: टेस्ट के जवाब सिर्फ़ फ़ोन में",
  n234: "यहाँ: रिपोर्ट ₹125 में, मर्ज़ी हो तो (गोल्डन बैज के साथ)"
};
var NEWHI = {};
NEWHI[O.n11] = O.n11.replace("950", "1,100");
NEWHI[O.n34] = HI.A1;
NEWHI[O.n39] = O.n39.replace("950", "1,100");
NEWHI[O.n43] = "सवाल रोज़ की ज़िंदगी से हैं। भाषा कक्षा-6 जैसी हिंदी है। " + HI.W14;
NEWHI[O.n45] = HI.PH + " " + HI.FS + " पूरा ब्योरा नीचे निजता-तालिका में है।";
NEWHI[O.n80] = " नतीजे के लिए कोई अलग शुल्क नहीं है। " + HI.W0 + " पूरा 120-प्रश्न टेस्ट भी मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए। ";
NEWHI[O.n82] = O.n82 + " " + HI.TIME;
NEWHI[O.n93] = O.n93 + " " + HI.TIME;
NEWHI[O.n158] = HI.A6;
NEWHI[O.n159] = O.n159;   /* Hindi stays; the 44 tables get the new name */
NEWHI[O.n162] = "नतीजा दिशा दिखाता है: फ़ैसला हमेशा आपका। \"100 प्रतिशत गारंटी\" जैसे झूठे दावे ACS कभी नहीं करता।";
NEWHI[O.n211] = "ज़्यादातर टेस्ट अंग्रेज़ी में हैं। " + HI.W14;
NEWHI[O.n217] = HI.I1 + " " + HI.W0 + " पूरा 120-प्रश्न टेस्ट भी मुफ़्त है (ईमेल से रजिस्ट्रेशन करके); नतीजे के लिए अलग शुल्क नहीं। छपने लायक़ रिपोर्ट ₹125 में, मर्ज़ी हो तो, सिर्फ़ active Golden Pass के साथ। " + HI.TIME + " ";
NEWHI[O.n225] = HI.N225;
NEWHI[O.n231] = HI.A8;
NEWHI[O.n234] = HI.A10;

/* ---- sentence cut (keeps the end marks with the sentence) ---- */
function split(s) {
  var out = [], re = /[^.。۔।။។።]*[.。۔।။។።]+["”»’)]*\s*/g, m, last = 0;
  while ((m = re.exec(s)) !== null) { if (m[0] === "") { re.lastIndex++; continue; } out.push(m[0]); last = re.lastIndex; }
  if (last < s.length && s.slice(last).trim()) out.push(s.slice(last));
  else if (last < s.length && out.length) out[out.length - 1] += s.slice(last);
  return out;
}
/* languages where the cut does not give the wanted sentences: the old sentences, by hand (text copied from the old table) */
var HAND = {
  es: { 43: ["Las preguntas vienen de la vida diaria. ", "El lenguaje es sencillo, de nivel de 6.º grado. "] },
  tr: { 43: ["Sorular günlük hayattan gelir. ", "Dil sade, 6. sınıf düzeyindedir. "] },
  th: {
    43: ["คำถามมาจากชีวิตประจำวัน ", "ภาษาเรียบง่ายระดับชั้น ป.6 "],
    45: [null, null, "รายละเอียดทั้งหมดอยู่ในตารางความเป็นส่วนตัวด้านล่าง"],
    80: [" ผลลัพธ์ไม่มีค่าใช้จ่ายแยก ", null, "แบบทดสอบฉบับเต็ม 120 ข้อก็ฟรีเช่นกัน แค่ลงทะเบียนด้วยอีเมล "],
    159: [null, null, "มีบันทึกเว็บทั่วไปของการเข้าชมหน้า เหมือนทุกเว็บไซต์"],
    162: [null, "ผลลัพธ์บอกทิศทาง: การตัดสินใจเป็นของคุณเสมอ ", "ACS ไม่เคยกล่าวอ้างเท็จอย่าง \"รับประกัน 100 เปอร์เซ็นต์\""],
    211: ["แบบทดสอบส่วนใหญ่เป็นภาษาอังกฤษ "],
    217: [null, null, "ฉบับเต็ม 120 ข้อก็ฟรีเช่นกัน (หลังลงทะเบียนด้วยอีเมล) ผลลัพธ์ไม่มีค่าใช้จ่ายแยก ", "รายงานแบบพิมพ์ได้ ₹125 เฉพาะเมื่อต้องการ และต้องมี Golden Pass ที่ใช้งานอยู่ "]
  }
};
var NOSPACE = { ja: 1, zh: 1 };   /* sentences follow each other without a space */
function pieces(c, i, old, want) {
  if (HAND[c] && HAND[c][i]) return HAND[c][i];
  var p = split(old);
  if (c === "ja" && i === 217 && p.length === 5) p = [p[0], p[1], p[2] + p[3], p[4]];
  if (p.length !== want) throw new Error(c + " @" + i + ": " + p.length + " sentences, wanted " + want + " :: " + old);
  return p;
}
function glue(c, arr) {
  var s = "";
  arr.forEach(function (x, k) {
    if (k > 0 && !NOSPACE[c] && !/\s$/.test(s)) s += " ";
    if (k > 0 && NOSPACE[c]) s = s.replace(/\s+$/, "");
    s += x;
  });
  return s;
}

var nodeRe = />([^<>]*[\u0900-\u097F][^<>]*)</g, attrRe = /(aria-label|alt|content|title|placeholder)="([^"]*[\u0900-\u097F][^"]*)"/g;
function nodes(h) { var s = new Set(), a = [], m; nodeRe.lastIndex = 0; while ((m = nodeRe.exec(h)) !== null) if (m[1].trim() && !s.has(m[1])) { s.add(m[1]); a.push(m[1]); } return a; }
function attrs(h) { var s = new Set(), a = [], m; attrRe.lastIndex = 0; while ((m = attrRe.exec(h)) !== null) if (!s.has(m[2])) { s.add(m[2]); a.push(m[2]); } return a; }
function cnt(h, n) { return h.split(n).length - 1; }

var SRC = path.join(ROOT, "career.html"), hi = fs.readFileSync(SRC, "utf8");
if (hi.indexOf("res3code") >= 0) { console.log("career.html already new (V3)"); process.exit(1); }
if (hi.indexOf("res2t") < 0) { console.log("career.html is not the V2 page: run patch_career_hi_udyam.js first"); process.exit(1); }
var oldN = nodes(hi), oldA = attrs(hi);
var IDX = {}; Object.keys(O).forEach(function (k) { var i = oldN.indexOf(O[k]); if (i < 0) throw new Error("old Hindi node not found: " + k); IDX[k] = i; });
var I0 = 0, I1j = 1, I12 = oldN.indexOf("🆓 24 प्रश्न का वॉर्म-अप टेस्ट दें →"), I84 = oldN.indexOf("वॉर्म-अप टेस्ट"), I86 = oldN.indexOf("वॉर्म-अप टेस्ट शुरू करें →"),
  I150 = oldN.indexOf("वॉर्म-अप टेस्ट के जवाब (24 प्रश्न)"), I222 = oldN.indexOf("यहाँ: वॉर्म-अप टेस्ट और फुल टेस्ट, दोनों मुफ़्त · दिन में 2 बार तक"),
  I228 = oldN.indexOf("यहाँ: वॉर्म-अप टेस्ट बिना खाते के"), I238 = oldN.indexOf("🧭 24 प्रश्न का वॉर्म-अप टेस्ट शुरू करें →");
[I12, I84, I86, I150, I222, I228, I238].forEach(function (x, k) { if (x < 0) throw new Error("fixed Hindi node not found #" + k); });
if (oldN[0].indexOf("अपना करियर चुनें") !== 0 || oldN[1].charAt(0) !== "{") throw new Error("title / schema nodes moved");

/* ---- 1) Hindi page ---- */
var nh = hi;
/* the sample result: ACS code beside the sector of every enterprise (UDV2-08) */
var UW = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + ";window.A=ALL_SECTORS;")(UW);
var byN = {}; UW.A.forEach(function (u) { byN[u.n] = u; });
var PICK = [21, 364, 310, 23, 368];
function ucode(n) { n = String(n); while (n.length < 4) n = "0" + n; return "U" + n; }
function hiName(n) { return byN[n].name.replace(/\[/g, "(").replace(/\]/g, ")"); }
var a = nh.indexOf('<svg viewBox="0 0 760 444" role="img" aria-labelledby="res2t"'), b = nh.indexOf("</svg>", a); if (a < 0 || b < 0) throw new Error("sample svg not found");
var svg = nh.slice(a, b + 6), done = 0;
PICK.forEach(function (n, i) {
  var y = 104 + 56 * i, head = '<text x="34" y="' + y + '" font-size="20" font-weight="800" fill="#0B1F3A">' + (i + 1) + ". " + hiName(n) + "</text>",
    secOpen = '<text x="60" y="' + (y + 24) + '" font-size="17" font-weight="700" fill="#1565C0">';
  if (cnt(svg, head + secOpen) !== 1) throw new Error("sample row " + (i + 1) + " not found");
  svg = svg.replace(head + secOpen, head + secOpen + '<tspan fill="#0B1F3A"' + (i === 0 ? ' id="res3code"' : "") + ">" + HI.CODE + "</tspan><tspan fill=\"#0B1F3A\">" + ucode(n) + " · </tspan>"); done++;
});
if (done !== 5) throw new Error("sample rows");
nh = nh.slice(0, a) + svg + nh.slice(b + 6);
/* the privacy table (UDV2-05) */
var ROW2 = "<tr><td>पूरे टेस्ट के जवाब (120 प्रश्न)</td><td>सिर्फ़ आपके फ़ोन में।</td></tr>";
if (cnt(nh, ROW2) !== 1) throw new Error("privacy row of the full test not found");
nh = nh.replace(ROW2, "<tr><td>पूरे टेस्ट के जवाब (120 प्रश्न)</td><td>" + HI.FS + "</td></tr><tr><td>" + HI.A4 + "</td><td>" + HI.A5 + "</td></tr>");
/* the English link on the Hindi page (UDV2-06) */
var ENOLD = ">Free 24-question preview in English \u2192<", ENNEW = ">24-question Warm-up Test in English \u2192<";
if (cnt(nh, ENOLD) !== 1) throw new Error("English link of the Hindi page not found");
nh = nh.replace(ENOLD, ENNEW);
/* the changed Hindi nodes */
var usedHi = {};
function f(t) { if (Object.prototype.hasOwnProperty.call(NEWHI, t)) { usedHi[t] = 1; return NEWHI[t]; } return t; }
nh = nh.replace(nodeRe, function (all, t) { return ">" + f(t) + "<"; });
Object.keys(NEWHI).forEach(function (t) { if (!usedHi[t]) throw new Error("Hindi node not replaced: " + t.slice(0, 40)); });
var newN = nodes(nh), newA = attrs(nh);
if (newA.join("\u0001") !== oldA.join("\u0001")) throw new Error("attributes changed");
console.log("hi nodes", oldN.length, "->", newN.length);

/* ---- 2) the 44 tables ---- */
var J = JSON.stringify, pad = function (i) { return ("00" + i).slice(-3); };
var codes = fs.readdirSync(G).map(function (x) { var m = /^career_([a-z]+)_strings\.js$/.exec(x); return m && m[1]; }).filter(Boolean);
var oldIdx = {}; oldN.forEach(function (t, i) { if (!(t in oldIdx)) oldIdx[t] = i; });
codes.forEach(function (c) {
  var fn = path.join(G, "career_" + c + "_strings.js"), src = fs.readFileSync(fn, "utf8"), S = require(fn);
  var TN = S.T ? "T" : "EN", AN = S.ATTR_T ? "ATTR_T" : "ATTR_EN", T = S[TN], AT = S[AN], D = V3[c];
  if (!D) throw new Error(c + ": no V3 sentences");
  if (T.length !== oldN.length || AT.length !== oldA.length) throw new Error(c + ": table not aligned to the V2 page");
  function old(k) { return T[IDX[k]]; }
  var add = {}, p;
  add[NEWHI[O.n11]] = old("n11").split("950").join("1,100");
  add[NEWHI[O.n39]] = old("n39").split("950").join("1,100");
  if (add[NEWHI[O.n11]] === old("n11") || add[NEWHI[O.n39]] === old("n39")) throw new Error(c + ": 950 not found");
  add[HI.A1] = D.A1;
  p = pieces(c, 43, old("n43"), 3); add[NEWHI[O.n43]] = glue(c, [p[0], p[1], D.W14]);
  p = pieces(c, 45, old("n45"), 3); add[NEWHI[O.n45]] = glue(c, [D.PH, D.FS, p[2]]);
  p = pieces(c, 80, old("n80"), 3); add[NEWHI[O.n80]] = glue(c, [p[0], D.W0, p[2]]);
  add[NEWHI[O.n82]] = glue(c, [old("n82"), D.TIME]);
  add[NEWHI[O.n93]] = glue(c, [old("n93"), D.TIME]);
  add[HI.A6] = D.A6;
  p = pieces(c, 159, old("n159"), 3); add[O.n159] = glue(c, [D.Wa, D.Wb, p[2]]);
  p = pieces(c, 162, old("n162"), 3); add[NEWHI[O.n162]] = glue(c, [p[1], p[2]]);
  p = pieces(c, 211, old("n211"), 2); add[NEWHI[O.n211]] = glue(c, [p[0], D.W14]);
  p = pieces(c, 217, old("n217"), 4);
  if (!/120/.test(p[2]) || !/125/.test(p[3])) throw new Error(c + ": the old sentences of the summary line are not the expected ones");
  add[NEWHI[O.n217]] = glue(c, [D.I1, D.W0, p[2], p[3], D.TIME]) + (NOSPACE[c] ? "" : " ");
  add[HI.N225] = D.N225; add[HI.A8] = D.A8; add[HI.A10] = D.A10;
  add[HI.FS] = D.FS; add[HI.A4] = D.A4; add[HI.A5] = D.A5; add[HI.CODE] = D.CODE;
  /* the product name on unchanged Hindi nodes */
  var fixed = {}; fixed[I0] = D.T0; fixed[I12] = D.N12; fixed[I84] = D.N84; fixed[I86] = D.N86; fixed[I150] = D.N150; fixed[I222] = D.N222; fixed[I228] = D.N228; fixed[I238] = D.N238;
  var sch; try { sch = JSON.parse(T[I1j]); } catch (e) { throw new Error(c + ": schema node is not JSON"); }
  if (typeof sch.name !== "string" || typeof sch.description !== "string") throw new Error(c + ": schema node without name / description");
  sch.name = D.T0; sch.description = D.D0; fixed[I1j] = JSON.stringify(sch);
  var nT = newN.map(function (t) {
    if (Object.prototype.hasOwnProperty.call(add, t)) return add[t];
    if (t in oldIdx) { var oi = oldIdx[t]; return Object.prototype.hasOwnProperty.call(fixed, oi) ? fixed[oi] : T[oi]; }
    throw new Error(c + ": no translation for " + t);
  });
  /* attributes: 0 = description, 1 = title (as on the Hindi page) */
  if (oldA[0].indexOf("24 प्रश्न का मुफ़्त वॉर्म-अप टेस्ट") !== 0 || oldA[1].indexOf("अपना करियर चुनें") !== 0) throw new Error("attribute order changed");
  var nA = AT.slice(); nA[0] = D.D0; nA[1] = D.T0;
  var ex = {}; Object.keys(S.NUM_EXEMPT || {}).forEach(function (k) { var t = oldN[Number(k)], ni = newN.indexOf(f(t)); if (ni < 0) throw new Error(c + ": exempt node gone"); ex[ni] = true; });
  var i0 = src.search(/\nconst COUNT = /), i1 = src.search(/\nconst META = /); if (i0 < 0 || i1 < 0) throw new Error(c + ": file shape");
  var mid = src.slice(i0, i1), exNote = (/const NUM_EXEMPT = \{[^\n]*?(\/\*[^\n]*\*\/)/.exec(mid) || [])[1] || "";
  var out = "\nconst COUNT = " + nT.length + ";\nconst " + TN + " = [\n" + nT.map(function (t, i) { return "/*" + pad(i) + "*/ " + J(t) + (i < nT.length - 1 ? "," : ""); }).join("\n") + "\n];\n"
    + "const NUM_EXEMPT = {" + Object.keys(ex).map(function (k) { return k + ": true"; }).join(", ") + (exNote ? " " + exNote + " " : "") + "};\n"
    + (/ATTR_COUNT/.test(mid) ? "const ATTR_COUNT = " + nA.length + ";\n" : "")
    + "const " + AN + " = [\n" + nA.map(function (t, i) { return "  " + J(t) + (i < nA.length - 1 ? "," : ""); }).join("\n") + "\n];";
  var tail = src.slice(i1);
  /* a required phrase that carried the old count */
  if (/950/.test(tail)) tail = tail.replace(/(required:\s*\[[^\]]*\])/, function (m0) { return m0.split("950").join("1,100"); });
  fs.writeFileSync(fn, src.slice(0, i0) + out + tail);
});
fs.writeFileSync(SRC, nh);
console.log("written: career.html + " + codes.length + " tables");
