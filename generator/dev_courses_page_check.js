/* dev_courses_page_check.js v2.2 (29-Dec-2026: तीन परदे "kp"; स्कूल मदद में generator/data/madad_sites.js की हर साइट का कार्ड, खोज, हर कक्षा में कार्ड) · v2.1 (13-Dec-2026: तीसरा बटन "स्कूल की पढ़ाई" : 35 विषय-कार्ड पन्ने में पहले से लिखे, हर कार्ड जीवित विषय-पन्ने पर, बटन दबाने पर वही खंड) · v2.0 (10-Dec-2026: पन्ना साफ़ रूप में: दो बटन, समूह से भाषाएँ, हुनर; कार्ड का नाम BhashaKhoj.coreHi/coreEn से; t3 अब सिर्फ़ चेतावनी) · v1.4 (24-Nov-2026: गिनती में सिर्फ़ भाषाएँ; ऊपर का बड़ा अंक, title, og:title, ItemList, description और लिपि-गिनती data से) · v1.3 (24-Nov-2026: भाषा-खोज के दो नए असेट पन्ने के script-क्रम में; असली mount + "japani" खोज नक़ली-DOM में; हर भाषा-कार्ड #shuru पर) · v1.2 (13-Sep-2026 रात: आलसी-render + 50-खेप जाँच, ऑडिट H1) · v1.1 (13-Sep-2026: तीन-लिपि कार्ड नियम t3/seal + नाम-एकरूपता + ACS-टैग निषेध) · v1.0 (10-Sep-2026) — /courses/hi/ पेज का असली-render check-robot
   जन्म-कारण: ALL27-शृंखला की courses_data में `}, , {` ख़ाली-slot (PJ138 हटाते-सरकाते छूटा) —
   node --check इसे वैध मानता है, data-गिनती वाले यंत्र इसे छोड़ देते हैं, पर browser में
   kkbCourse() की for-loop `undefined.id` पर टूटती है → renderBhasha रुका → init() अधूरा →
   भाषा-समूह + हुनर-सूची दोनों ख़ाली (live v549 पर Founder ने पकड़ा)।
   नियम = robot नियम: अब पेज का inline-JS असली data-फ़ाइलों के साथ नक़ली-DOM में चलता है —
   init() पूरा होना + हर डिब्बे की गिनती data से मिलना अनिवार्य। fail = upload नहीं।
   चलाओ: node generator/dev_courses_page_check.js   (ROOT से) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const R = f => fs.readFileSync(path.join(ROOT, f), "utf8");
let fails = 0, warns = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("  ⛔ " + m); } };
const warn = (c, m) => { if (!c) { warns++; console.log("  ⚠️ " + m); } };

const html = R("courses/hi/index.html");

/* ── (A) data-सूचियों की अखंडता: ख़ाली-slot / id-रहित / id-दोहराव ── */
const dataSrc = R("assets/courses_data.js");
const arrs = new Function("window", dataSrc + "; return {PRIVATE_JOB_COURSES, SELF_EMP_COURSES, ACADEMIC_COURSES, GOVT_SCHOLAR_COURSES, G: window.KKB_GROUPS||[], POP: window.KKB_POPULAR||[]};")({});
ok(!/\},\s*,\s*\{/.test(dataSrc) && !/\[\s*,/.test(dataSrc) && !/,\s*,/.test(dataSrc), "courses_data में ख़ाली-slot (`, ,`) — browser की for-loop यहीं टूटती है");
const allIds = [];
["PRIVATE_JOB_COURSES", "SELF_EMP_COURSES", "ACADEMIC_COURSES", "GOVT_SCHOLAR_COURSES"].forEach(k => {
  const a = arrs[k];
  for (let i = 0; i < a.length; i++) { ok(a[i] && a[i].id, k + "[" + i + "] ख़ाली/id-रहित"); if (a[i] && a[i].id) allIds.push(a[i].id); }
});
const dup = allIds.filter((x, i) => allIds.indexOf(x) !== i);
ok(dup.length === 0, "id-दोहराव: " + dup.slice(0, 5).join(","));
const byId = {}; [].concat(arrs.PRIVATE_JOB_COURSES, arrs.SELF_EMP_COURSES, arrs.ACADEMIC_COURSES, arrs.GOVT_SCHOLAR_COURSES).forEach(c => { if (c && c.id) byId[c.id] = c; });

/* ── (B) KKB समूह-सूची बनाम data ── */
const gIds = [].concat(...arrs.G.map(g => g.ids || []));
ok(arrs.G.length >= 7, "KKB_GROUPS < 7 समूह");
ok(new Set(gIds).size === gIds.length, "KKB_GROUPS में id-दोहराव");
gIds.forEach(id => ok(byId[id], "समूह-id data में नहीं: " + id));
arrs.POP.forEach(id => ok(byId[id], "popular-id data में नहीं: " + id));
/* url जीवित */
gIds.forEach(id => { const u = (byId[id] || {}).url; ok(u, "url-रहित भाषा: " + id); if (u) ok(fs.existsSync(path.join(ROOT, u.replace(/\/$/, "/index.html"))), "मरी कड़ी: " + id + " → " + u); });

/* ── (C) पेज का असली inline-JS नक़ली-DOM में (v2.0, 10-Dec-2026: साफ़ रूप, Founder "सिर्फ 2 बटन, कोई भाषण नहीं, बड़े साफ़ कार्ड") ── */
const lines = html.split("\n");
const start = lines.findIndex(l => l.trim() === "<script>");
const end = lines.findIndex((l, i) => i > start && l.includes("</script>"));
ok(start > 0 && end > start, "inline <script> नहीं मिला");
const inline = lines.slice(start + 1, end).join("\n");
ok(/courses-saaf v1\.\d+/.test(html), "पन्ना साफ़ रूप में नहीं (node generator/sudhar_courses_saaf.js)");
const store = {};
const mkEl = id => {
  const o = { id, innerHTML: "", textContent: "", value: "", style: {}, children: [], _cls: {}, _at: {},
    appendChild() {}, querySelectorAll() { return []; }, querySelector() { return null; },
    setAttribute(k, v) { o._at[k] = String(v); }, removeAttribute(k) { delete o._at[k]; }, getAttribute(k) { return o._at[k] || null; },
    addEventListener() {}, scrollIntoView() {}, focus() {} };
  o.classList = { add(c) { o._cls[c] = 1; }, remove(c) { delete o._cls[c]; }, toggle(c, on) { if (on === undefined) on = !o._cls[c]; if (on) o._cls[c] = 1; else delete o._cls[c]; return on; }, contains(c) { return !!o._cls[c]; } };
  return o;
};
const idsInHtml = new Set((html.match(/\sid="([^"]+)"/g) || []).map(x => x.replace(/^\sid="|"$/g, "")));
const el = id => { if (!idsInHtml.has(id)) return null; /* असली DOM-नियम: अनजान id = null */
  if (!store[id]) store[id] = mkEl(id); return store[id]; };
const fakeWin = { location: { hash: "", search: "", pathname: "/courses/hi/" }, addEventListener() {}, scrollTo() {}, navigator: { language: "hi" },
  localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} } };
fakeWin.sessionStorage = fakeWin.localStorage;
const fakeDoc = { getElementById: el, querySelectorAll() { return []; }, querySelector() { return null; }, addEventListener() {}, readyState: "complete", body: mkEl("_body"),
  documentElement: mkEl("_html"), createElement() { return mkEl("_tmp"); } };
fakeDoc.documentElement.lang = "hi";
fakeWin.document = fakeDoc;
/* पेज के script-क्रम से (courses_data → bhasha_khoj_data → bhasha-khoj → inline) */
const seq = ["assets/courses_data.js", "assets/bhasha_khoj_data.js", "assets/bhasha-khoj.js"];
seq.forEach(f => ok(html.indexOf('<script src="/' + f + '"></script>') > -1, "पन्ने में script नहीं: " + f));
let initErr = null;
try {
  const code = seq.map(f => R(f)).join("\n;\n") + "\n;\n" + inline + "\n;\n";
  new Function("window", "document", "location", "localStorage", "sessionStorage", "navigator", "addEventListener", "self", code)
    (fakeWin, fakeDoc, fakeWin.location, fakeWin.localStorage, fakeWin.sessionStorage, fakeWin.navigator, fakeWin.addEventListener, fakeWin);
} catch (e) { initErr = e; }
ok(!initErr, "पेज-JS टूटा: " + (initErr && (initErr.message + " @ " + String(initErr.stack).split("\n")[1])));
const W = name => (typeof fakeWin[name] === "function") ? fakeWin[name] : null;
const chips = h => (String(h || "").match(/class="bh-chip[" ]/g) || []).length;
const S = id => store[id] || mkEl(id);
/* तीन बटन (v2.1): पहले कोई खंड खुला नहीं; भाषा दबाओ = भाषा-खंड; हुनर दबाओ = हुनर-खंड; स्कूल दबाओ = स्कूल-खंड */
ok((html.match(/<section class="kp kp[123]">/g) || []).length === 3 && (html.match(/class="kp-b"/g) || []).length === 3, "परदे/बटन ठीक तीन नहीं");
ok(!S("sec0").classList.contains("active") && !S("sec6").classList.contains("active") && !S("sec7").classList.contains("active"), "पन्ना खुलते ही कोई खंड खुला (पहले सिर्फ़ तीन बटन)");
ok(W("goTab"), "goTab नहीं"); if (W("goTab")) { try { W("goTab")(0); } catch (e) { ok(false, "goTab(0) टूटा: " + e.message); } }
ok(S("sec0").classList.contains("active") && !S("sec6").classList.contains("active"), "भाषा बटन: भाषा-खंड नहीं खुला");
ok(S("tab0").getAttribute("aria-pressed") === "true" && S("tab6").getAttribute("aria-pressed") === "false" && S("tab7").getAttribute("aria-pressed") === "false", "भाषा बटन: aria-pressed ठीक नहीं");
const groupsHtml = S("bhashaGroups").innerHTML || "";
const gCards = (groupsHtml.match(/class="cx-gcard"/g) || []).length;
ok(gCards === arrs.G.length, "भाषा-समूह कार्ड " + gCards + " ≠ " + arrs.G.length);
ok(chips(groupsHtml) === 0, "समूह-सूची में भाषा-कार्ड (समूह दबाने से पहले भाषाएँ नहीं दिखनी चाहिए)");
/* हर समूह खोलो: उसकी हर भाषा का कार्ड, नाम + दूसरी पंक्ति, कड़ी #shuru पर, नाम में "प्रमाणपत्र" या [ ] नहीं */
let allCards = 0; const noName = [], badHref = [];
arrs.G.forEach((g, gi) => {
  if (!W("cxOpenGroup")) return;
  try { W("cxOpenGroup")(gi); } catch (e) { ok(false, "cxOpenGroup(" + gi + ") टूटा: " + e.message); return; }
  const v = S("bhGroupView").innerHTML || "";
  ok(chips(v) === g.ids.length, "समूह " + gi + ": कार्ड " + chips(v) + " ≠ " + g.ids.length);
  ok(v.indexOf("cxCloseGroup()") > -1, "समूह " + gi + ": वापसी-बटन नहीं");
  ok(S("bhashaGroups").style.display === "none" && S("bhGroupView").style.display !== "none", "समूह " + gi + ": खोलने पर समूह-सूची नहीं छिपी");
  allCards += chips(v);
  (v.match(/<a class="bh-chip[^>]*>[\s\S]*?<\/a>/g) || []).forEach(a => {
    const nm = (a.match(/<span class="cx-name">([^<]*)<\/span>/) || [])[1] || "", sub = (a.match(/<span class="cx-sub">([^<]*)<\/span>/) || [])[1] || "";
    if (!nm.trim() || !sub.trim() || /प्रमाणपत्र|\[|\]/.test(nm)) noName.push(nm + "|" + sub);
    if (!/href="[^"]+#shuru"/.test(a)) badHref.push(a.slice(0, 80));
  });
});
ok(W("cxOpenGroup") && allCards === gIds.length, "सब समूहों के कार्ड " + allCards + " ≠ data " + gIds.length);
ok(noName.length === 0, "कार्ड का नाम ख़ाली/लंबा/[ ] वाला (" + noName.length + "): " + noName.slice(0, 4).join(", "));
ok(badHref.length === 0, "भाषा-कार्ड की कड़ी #shuru पर नहीं (" + badHref.length + ")");
if (W("cxCloseGroup")) { try { W("cxCloseGroup")(); } catch (e) { ok(false, "cxCloseGroup टूटा: " + e.message); } }
ok(S("bhashaGroups").style.display !== "none" && S("bhGroupView").style.display === "none", "वापसी-बटन से समूह-सूची वापस नहीं");
/* हुनर */
if (W("goTab")) { try { W("goTab")(6); } catch (e) { ok(false, "goTab(6) टूटा: " + e.message); } }
ok(S("sec6").classList.contains("active") && !S("sec0").classList.contains("active") && !S("sec7").classList.contains("active"), "हुनर बटन: हुनर-खंड नहीं खुला");
const g6 = S("grid6").innerHTML || "";
ok(chips(g6) >= 8, "हुनर-कार्ड " + chips(g6) + " < 8");
ok(!/प्रमाणपत्र/.test((g6.match(/<span class="cx-name">[^<]*/g) || []).join("")), "हुनर-कार्ड के नाम में \"प्रमाणपत्र\" (छोटा नाम चाहिए)");
/* स्कूल की पढ़ाई (v2.1): कार्ड पन्ने में पहले से लिखे (JS के बिना भी); गिनती और क्रम generator/data/school_subjects.js से; हर कड़ी जीवित */
if (W("goTab")) { try { W("goTab")(7); } catch (e) { ok(false, "goTab(7) टूटा: " + e.message); } }
ok(S("sec7").classList.contains("active") && !S("sec0").classList.contains("active") && !S("sec6").classList.contains("active"), "स्कूल बटन: स्कूल-खंड नहीं खुला");
ok(S("tab7").getAttribute("aria-pressed") === "true", "स्कूल बटन: aria-pressed ठीक नहीं");
/* स्कूल-खंड में सबसे ऊपर शिक्षा मंत्रालय का मुफ़्त पोर्टल (Founder 13-Dec-2026: "examprepkaro.education.gov.in इसको भी अकेडमिक वाले पेज में जोड़ देना") */
{ const MS = require("./data/madad_sites.js"), mc = html.match(/<article class="md-c"[\s\S]*?<\/article>/g) || [];
  ok(MS.length >= 30 && mc.length === MS.length, "मदद-कार्ड " + mc.length + " ≠ madad_sites.js " + MS.length);
  MS.forEach((x, i) => { const c = mc[i] || ""; ok(c.indexOf('href="' + x.u + '" target="_blank" rel="noopener"') > -1 && c.indexOf(x.hi) > -1 && c.indexOf(x.p) > -1, "मदद-कार्ड अधूरा: " + x.s);
    ok(x.np ? c.indexOf('class="md-p"') > -1 : c.indexOf("/assets/madad-photo/" + x.s + ".webp") > -1 && fs.existsSync(path.join(ROOT, "assets/madad-photo", x.s + ".webp")), "मदद-तस्वीर नहीं: " + x.s);
    ok(x.p.split(/\s+/).length <= 26, "परिचय लंबा: " + x.s); });
  "abcdefgw".split("").forEach(k => ok(MS.filter(x => x.l.indexOf(k) > -1).length >= 5 && html.indexOf('data-l="' + k + '">') > -1, "कक्षा-बटन " + k + " में 5 से कम साइट"));
  ok(/id="mdKhoj"/.test(html) && MS[0].s === "examprep", "मदद की खोज नहीं / Exam Prep Karo सबसे पहले नहीं"); }
{ const SCH = require("./data/school_subjects.js"), SL = require(path.join(ROOT, "assets", "subject_slugs.js"));
  const g7 = (html.match(/<div class="bh-chips cx-hgrid" id="grid7">([\s\S]*?)<\/div><\/div>/) || [])[1] || "";
  const cards = g7.match(/<a class="bh-chip[^>]*>[\s\S]*?<\/a>/g) || [];
  ok(cards.length === SCH.length && SCH.length === 35, "स्कूल-कार्ड " + cards.length + " ≠ 35 (school_subjects.js " + SCH.length + ")");
  cards.forEach((a, i) => {
    const href = (a.match(/href="([^"]+)"/) || [])[1] || "", nm = (a.match(/<span class="cx-name">([^<]*)<\/span>/) || [])[1] || "";
    ok(SCH[i] && nm === SCH[i].hi, "स्कूल-कार्ड " + (i + 1) + ": नाम/क्रम school_subjects.js से नहीं (" + nm + ")");
    ok(SCH[i] && href === "/courses/hi/subject/" + SL[SCH[i].hi] + ".html", "स्कूल-कार्ड " + (i + 1) + ": कड़ी ग़लत (" + href + ")");
    ok(href && fs.existsSync(path.join(ROOT, href.slice(1))), "स्कूल-कार्ड " + (i + 1) + ": मरी कड़ी " + href);
    ok(fs.existsSync(path.join(ROOT, href.slice(1))) && /ncert\.nic\.in/.test(R(href.slice(1))), "स्कूल-कार्ड " + (i + 1) + ": विषय-पन्ने पर NCERT की कड़ी नहीं (" + href + ")");
  });
}
/* भाषा-खोज असली mount + कार्ड सीधे पाठ पर */
const K = fakeWin.__bhK;
ok(K && K.index && K.index.length === gIds.length, "भाषा-खोज mount नहीं हुआ (सूचकांक " + (K && K.index ? K.index.length : 0) + " ≠ " + gIds.length + ")");
if (K && typeof K.render === "function") {
  S("bhashaSearch").value = "japani"; K.render();
  const jp = gIds.find(id => /\/japanese\/$/.test((byId[id] || {}).url || ""));
  const out = S("bhKhojOut").innerHTML || "";
  ok(jp && out.indexOf((byId[jp] || {}).url + "#shuru") > -1, "\"japani\" खोज पर जापानी कार्ड नतीजा-डिब्बे में नहीं");
  ok(S("bhBrowse").style.display === "none", "खोजते समय समूह नहीं छिपे");
  S("bhashaSearch").value = ""; K.render();
  ok(S("bhBrowse").style.display !== "none", "खोज मिटाने पर समूह वापस नहीं");
}
/* भाषण हटा: पुराने खंड और वाक्य markup/script में नहीं */
const noStyle = html.replace(/<style\b[\s\S]*?<\/style>/g, "");
["h130-num", "formula-strip", "tab-bar", "raah-row", "bhPopular", "bhCorridors", "सफलता का सूत्र", "आपको क्या सीखना है", 'id="sec1"', 'id="sec5"'].forEach(x => ok(noStyle.indexOf(x) < 0, "पुराना भाषण/खंड बचा: " + x));
/* title, og:title, ItemList और description की गिनती data से */
const langIds = gIds.filter(id => /^\/courses\/hi\/bhasha\//.test((byId[id] || {}).url || ""));
const mAll = html.match(/दुनिया की (\d+) भाषाएँ/);
ok(mAll && +mAll[1] === langIds.length, "description '" + (mAll && mAll[0]) + "' ≠ data भाषाएँ " + langIds.length);
const mTitles = html.match(/\d+ भाषाएँ बोलना सीखो/g) || [];
ok(mTitles.length === 3 && mTitles.every(t => +t.split(" ")[0] === langIds.length), "title, og:title, ItemList की गिनती ≠ data भाषाएँ " + langIds.length + " (" + mTitles.join(", ") + ")");
/* data-गुणवत्ता (सिर्फ़ चेतावनी): कार्ड का नाम अब BhashaKhoj.coreHi/coreEn से बनता है, t3 पन्ने पर नहीं दिखता */
const t3bad = gIds.filter(id => { const c = byId[id] || {}; return !(Array.isArray(c.t3) && c.t3.length >= 3 && c.t3.length <= 4); }).length;
warn(t3bad === 0, "t3 (तीन-लिपि नाम) अधूरा: " + t3bad + " भाषाएँ (पन्ने पर अब नहीं दिखता, data-गुणवत्ता)");

console.log("dev_courses_page_check: भाषा " + gIds.length + " (भाषा-पाठ " + langIds.length + ") · समूह " + arrs.G.length + " · हुनर-कार्ड " + chips(g6) + " · स्कूल-कार्ड 35");
if (fails) { console.log("⛔ dev_courses_page_check: " + fails + " fail — upload नहीं"); process.exit(1); }
console.log("🏁 dev_courses_page_check v2.1: पेज असली-render पास" + (warns ? " · ⚠️ " + warns : ""));
