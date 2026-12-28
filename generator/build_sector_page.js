/* ============================================================
   build_sector_page.js v1.3 (28-Dec-2026, Founder ने ऑडिट का होल 5 सुधारने को कहा): हर सेक्टर-कार्ड में एक बंद पंक्ति
        «इस सेक्टर के N उद्यम»; खोलने पर उस सेक्टर के हर उद्यम के पन्ने की सीधी कड़ी (JavaScript के बिना, Google के लिए भी)।
        /udyam/ पर पूरी सूची नहीं लौटी (Founder 15-Dec: «नीचे की अनावश्यक सूची लटक रही है, ख़त्म करो»)।
   build_sector_page.js v1.2 (02-Dec-2026: हर सेक्टर में जल्द-कोर्स का नाम ज़रूरी, न हो तो पन्ना नहीं बनता) · v1.1 (सर्वे-पट्टी का शब्द data से) · v1.0 (परत-4, 02-Dec-2026)
   Founder: "इस सूची को वेबसाइट पर आम पब्लिक को हमेशा दिखाना है।"
   बनाता है: /sector.html  ("24 सेक्टर: एक नज़र में")
   स्रोत (एक चीज़ = एक जगह; यहाँ कोई गिनती हाथ से नहीं लिखी):
     _TEMPLATE.html (परत-2) + assets/links.js (मेन्यू)
     assets/mg_names.js            : 24 सेक्टर के नाम
     assets/courses_data.js        : लाइव कोर्स (जिनका url है)
     assets/network/index.json     : नेटवर्क की गिनती (राज्य × सेक्टर)
     generator/data/network/taxonomy.js : नेटवर्क-सेक्टर का ACS-सेक्टर (mg)
     generator/data/sector_master.js    : रास्ता, जल्द आने वाला कोर्स, सर्वे
   नियम: सारा पाठ बीच में (center); कार्ड 3D रंगीन (नीला, सुनहरा, हरा बारी-बारी);
   लैपटॉप पर एक पंक्ति में 2 कार्ड, मोबाइल पर 1; पाठ में लंबी रेखा नहीं; फ़ॉन्ट 16px से कम नहीं।
   जाँच: हर कोर्स और नेटवर्क की कड़ी की फ़ाइल repo में हो, वरना पन्ना नहीं बनता।
   चलाना: node generator/build_sector_page.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");
const { noDashHtml, dashesInReaderText } = require("./lib_nodash.js");
const SM = require("./data/sector_master.js");
const TAX = require("./data/network/taxonomy.js");
const OUT = "sector.html";
const VER = "v1.3";
const WA = "919431210092";

let FAIL = 0;
const fail = m => { console.log("⛔", m); FAIL++; };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const num = n => Number(n).toLocaleString("en-IN");

/* ---- स्रोत पढ़ना ---- */
function runBrowserFile(rel, expr) {
  const box = {};
  new Function("window", fs.readFileSync(path.join(ROOT, rel), "utf8") + ";window.__R=" + expr + ";")(box);
  return box.__R;
}
const MENU = runBrowserFile("assets/links.js", "(typeof ACS_LINKS!=='undefined')?ACS_LINKS.menu:null");
if (!Array.isArray(MENU)) throw new Error("links.js से मेन्यू नहीं मिला");
const MG = runBrowserFile("assets/mg_names.js", "window.MG_NAMES");
if (!MG || Object.keys(MG).length !== 24) throw new Error("mg_names.js में 24 सेक्टर नहीं");
const ALL = runBrowserFile("assets/courses_data.js",
  '[].concat(typeof SELF_EMP_COURSES!=="undefined"?SELF_EMP_COURSES:[],typeof PRIVATE_JOB_COURSES!=="undefined"?PRIVATE_JOB_COURSES:[],typeof GOVT_JOB_COURSES!=="undefined"?GOVT_JOB_COURSES:[],typeof GOVT_SCHOLAR_COURSES!=="undefined"?GOVT_SCHOLAR_COURSES:[],typeof ACADEMIC_COURSES!=="undefined"?ACADEMIC_COURSES:[])');
const NET = JSON.parse(fs.readFileSync(path.join(ROOT, "assets", "network", "index.json"), "utf8"));

/* ---- लाइव कोर्स: हर सेक्टर के ---- */
function shortName(c) {
  let n = String((c.t2 && c.t2[0]) || c.name_hi || "").replace(/\[/g, "(").replace(/\]/g, ")");
  for (const k of [" में प्रमाणपत्र", " का प्रमाणपत्र", " पढ़ना-लिखना"]) { const i = n.indexOf(k); if (i > 0) { n = n.slice(0, i); break; } }
  return n.trim();
}
const LIVE = {}, BH = {};
(function () {
  const seen = {};
  ALL.forEach(c => {
    if (!c || !c.url) return;
    const u = String(c.url);
    if (u.indexOf("/courses/") !== 0 || seen[u]) return;
    seen[u] = 1;
    const mg = Number(c.mg);
    if (!MG[mg]) { fail("कोर्स का सेक्टर अनजान: " + c.id + " mg=" + c.mg); return; }
    if (u.indexOf("/bhasha/") > -1) { BH[mg] = (BH[mg] || 0) + 1; return; }
    (LIVE[mg] = LIVE[mg] || []).push({ id: c.id, n: shortName(c), lessons: c.lessons, url: u });
  });
})();
const BH_TOTAL = Object.values(BH).reduce((a, b) => a + b, 0);
const HUNAR_TOTAL = Object.values(LIVE).reduce((a, l) => a + l.length, 0);
if (!BH_TOTAL || !HUNAR_TOTAL) throw new Error("कोर्स-गिनती 0: courses_data.js जाँचो");

/* ---- नेटवर्क: हर सेक्टर का ---- */
const NETMG = {};
NET.states.forEach(st => {
  Object.keys(st.sectors || {}).forEach(key => {
    const s = st.sectors[key], t = TAX.SECTORS[key];
    if (!t) { fail("नेटवर्क-सेक्टर taxonomy में नहीं: " + key); return; }
    if (!s.n) return;
    const meta = (NET.sectors || []).find(x => x.key === key) || {};
    (NETMG[t.mg] = NETMG[t.mg] || []).push({ label: meta.hiPlace || meta.hi || key, n: s.n, state: st.hi, page: s.page && s.page.hi });
  });
});

/* ---- कड़ी-जाँच: फ़ाइल repo में हो ---- */
function mustExist(u, why) {
  const p = u.replace(/[?#].*$/, "");
  const f = path.join(ROOT, p.endsWith("/") ? p + "index.html" : p);
  if (!fs.existsSync(f)) fail("कड़ी की फ़ाइल नहीं (" + why + "): " + u);
}

/* ---- टुकड़े ---- */
const TH = ["c0", "c1", "c2"];
function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

/* v1.3: उद्यमों की सीधी कड़ियाँ (घर: assets/udyam_data.js) */
const UDY = runBrowserFile("assets/udyam_data.js", "ALL_SECTORS"), UBY = {};
if (!Array.isArray(UDY) || !UDY.length) throw new Error("udyam_data.js से सूची नहीं मिली");
{ const seen = new Set(); for (const u of UDY) { if (!u.intro || seen.has(u.intro)) fail("उद्यम " + u.n + " की कड़ी नहीं या दोहरी"); seen.add(u.intro); mustExist(u.intro, "उद्यम " + u.n); (UBY[u.mg] = UBY[u.mg] || []).push(u); } }
const uName = t => String(t).replace(/\[/g, "(").replace(/\]/g, ")").replace(/\s+/g, " ").trim();
function udyList(mg) {
  const L = UBY[mg] || []; if (!L.length) { fail("सेक्टर " + mg + " में उद्यम नहीं"); return ""; }
  return '<details class="sm-ud"><summary>🏭 इस सेक्टर के ' + num(L.length) + ' उद्यम <span class="ar" aria-hidden="true">▾</span></summary><ul>' +
    L.map(u => '<li><a href="' + esc(u.intro) + '">' + esc(uName(u.name)) + "</a></li>").join("") + "</ul></details>";
}
function sectorCard(mg, i) {
  const s = MG[mg];
  const name = s.e + " " + s.n;
  let net;
  if (NETMG[mg]) {
    net = '<p><span class="sm-chip ok">✅ नेटवर्क-सूची लाइव</span></p>' + NETMG[mg].map(x => {
      if (x.page) mustExist(x.page, "नेटवर्क");
      const t = esc(x.label) + ": " + num(x.n) + " (" + esc(x.state) + ")";
      return '<p class="sm-net">' + (x.page ? '<a href="' + x.page + '">' + t + ' ›</a>' : t) + "</p>";
    }).join("");
  } else if (SM.survey[mg]) {
    const sv = SM.survey[mg];
    if (!sv.chip || !sv.t) fail("sector_master.js survey " + mg + " में chip/t नहीं");
    net = '<p><span class="sm-chip sv">' + esc(sv.chip) + '</span></p><p class="sm-net">' + String(sv.t).split("<br>").map(esc).join("<br>") + "</p>";
  } else {
    net = '<p><span class="sm-chip wt">⏳ नेटवर्क आने वाला है</span></p>';
  }
  const live = LIVE[mg] || [];
  const bh = BH[mg] || 0;
  const cnt = live.length + bh;
  let courses;
  if (cnt) {
    let links = "";
    if (bh) { mustExist("/bhasha.html", "भाषा"); links += '<a class="sm-c" href="/bhasha.html">🗣️ ' + num(bh) + ' भाषाओं के कोर्स <span>(बोलचाल · मुफ़्त)</span></a>'; }
    links += live.map(c => { mustExist(c.url, c.id); return '<a class="sm-c" href="' + c.url + '">' + esc(c.n) + ' <span>(' + num(c.lessons) + ' पाठ · मुफ़्त)</span></a>'; }).join("");
    courses = '<p class="sm-lbl">📚 लाइव कोर्स: ' + num(cnt) + '</p><div class="sm-courses">' + links + "</div>";
  } else {
    courses = '<p class="sm-lbl">📚 लाइव कोर्स</p><p class="sm-none">अभी कोई कोर्स लाइव नहीं है।</p>';
  }
  const nx = SM.next[mg];
  let next;
  if (nx) {
    next = '<p class="sm-lbl">🔜 जल्द आने वाला कोर्स (योजना)</p><p class="sm-next">' + esc(nx.t) + "</p>" +
      '<a class="sm-wa" href="' + waLink("नमस्ते, मुझे ACS पर यह कोर्स चाहिए: " + nx.t + " (सेक्टर: " + s.n + ")") + '" target="_blank" rel="noopener">🙋 मुझे यह कोर्स चाहिए</a>';
  } else {
    next = '<p class="sm-lbl">🔜 जल्द आने वाला कोर्स</p><p class="sm-next">योजना बन रही है।</p>' +
      '<a class="sm-wa" href="' + waLink("नमस्ते, " + s.n + " सेक्टर में मुझे यह कोर्स चाहिए: ") + '" target="_blank" rel="noopener">💬 कोर्स का सुझाव दें</a>';
  }
  return '<article class="sm-card ' + TH[i % 3] + '" id="s' + mg + '">' +
    '<h3 class="sm-head"><span class="sm-n">' + mg + '</span> ' + esc(name) + ' <small>(' + esc(s.en) + ')</small></h3>' +
    '<div class="sm-body"><p class="sm-lbl">🤝 नेटवर्क</p>' + net + courses + udyList(mg) + '<div class="sm-nx">' + next + "</div></div></article>";
}

const KEYS = Object.keys(MG).map(Number).sort((a, b) => a - b);
for (const k of KEYS) if (!SM.next[k] || !SM.next[k].t) fail("sector_master.js में सेक्टर " + k + " का जल्द-कोर्स नाम नहीं (Founder 02-Dec-2026: हर सेक्टर में कम से कम एक)");
const NET_SECTORS = KEYS.filter(k => NETMG[k]).length;
const COURSE_SECTORS = KEYS.filter(k => (LIVE[k] || []).length + (BH[k] || 0) > 0).length;
const SURVEY_SECTORS = KEYS.filter(k => !NETMG[k] && SM.survey[k]).length;
const TOTAL = HUNAR_TOTAL + BH_TOTAL;

const HM = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
const NOW = new Date(Date.now() + 5.5 * 3600e3);
const DATE_HI = NOW.getUTCDate() + " " + HM[NOW.getUTCMonth()] + " " + NOW.getUTCFullYear();

const FLOW = '<div class="sm-flow">' + SM.flow.map((t, i) =>
  (i ? '<span class="sm-ar" aria-hidden="true"></span>' : "") + '<div class="sm-step f' + (i % 3) + '"><b>' + (i + 1) + "</b>" + esc(t) + "</div>").join("") + "</div>";

const CSS = "<style>" +
  ".sm-wrap{background:#F5F7FA;color:#0B1F3A;border-radius:18px;padding:20px 14px 26px;margin:14px auto;max-width:1000px;text-align:center}" +
  ".sm-wrap h1{font-size:clamp(26px,5vw,34px);color:#0B1F3A;margin:6px 0 8px;text-align:center}" +
  ".sm-wrap h2{font-size:23px;color:#0B1F3A;margin:26px 0 12px;text-align:center}" +
  ".sm-lead{font-size:19px;line-height:1.75;margin:0 auto 6px;max-width:720px;text-align:center}" +
  ".sm-flow{display:flex;flex-direction:column;align-items:center;gap:6px;margin:8px auto}" +
  ".sm-step{min-width:240px;max-width:320px;border-radius:14px;padding:10px 14px;font-size:18px;font-weight:800;line-height:1.45;box-shadow:0 5px 12px rgba(11,31,58,.22);text-align:center}" +
  ".sm-step b{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.92);color:#0B1F3A;margin-right:8px;font-size:17px}" +
  ".sm-step.f0{background:#F9A825;color:#0B1F3A;border-bottom:5px solid #c47f12}" +
  ".sm-step.f1{background:#1565C0;color:#fff;border-bottom:5px solid #0B1F3A}" +
  ".sm-step.f2{background:#2E7D32;color:#fff;border-bottom:5px solid #1b5e20}" +
  ".sm-ar::after{content:'⬇';font-size:22px;color:#1565C0;font-weight:900}" +
  "@media (min-width:1000px){.sm-flow{flex-direction:row;flex-wrap:nowrap;align-items:stretch;justify-content:center;gap:4px}.sm-step{flex:1 1 0;min-width:0;max-width:none;font-size:16px;padding:10px 6px}.sm-step b{display:flex;margin:0 auto 4px}.sm-ar{display:flex;align-items:center}.sm-ar::after{content:'➜';font-size:20px}}" +
  ".sm-stats{display:grid;grid-template-columns:1fr;gap:12px;margin:10px auto;max-width:860px}" +
  "@media (min-width:700px){.sm-stats{grid-template-columns:1fr 1fr 1fr}}" +
  ".sm-stat{background:#fff;border:2px solid #CBD5E1;border-bottom:6px solid #1565C0;border-radius:16px;padding:14px 10px;box-shadow:0 6px 14px rgba(11,31,58,.14);text-align:center}" +
  ".sm-stat:nth-child(2){border-bottom-color:#2E7D32}.sm-stat:nth-child(3){border-bottom-color:#F9A825}" +
  ".sm-stat b{display:block;font-size:32px;color:#0B1F3A;line-height:1.2}.sm-stat span{display:block;font-size:17px;font-weight:700;line-height:1.5;margin-top:4px}" +
  ".sm-grid{display:grid;grid-template-columns:1fr;gap:16px;margin:12px 0}" +
  "@media (min-width:700px){.sm-grid{grid-template-columns:1fr 1fr}}" +
  ".sm-card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 18px rgba(11,31,58,.22);display:flex;flex-direction:column;text-align:center;scroll-margin-top:90px}" +
  ".sm-head{margin:0;padding:12px 10px;font-size:21px;font-weight:900;line-height:1.4;text-align:center}" +
  ".sm-head small{display:block;font-size:16px;font-weight:700;opacity:.9}" +
  ".sm-n{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.92);color:#0B1F3A;font-size:17px;margin-right:6px}" +
  ".c0 .sm-head{background:#1565C0;color:#fff}.c0{border-bottom:6px solid #0B1F3A}" +
  ".c1 .sm-head{background:#F9A825;color:#0B1F3A}.c1{border-bottom:6px solid #c47f12}" +
  ".c2 .sm-head{background:#2E7D32;color:#fff}.c2{border-bottom:6px solid #1b5e20}" +
  ".sm-body{padding:8px 14px 16px;flex:1;display:flex;flex-direction:column;align-items:center}" +
  ".sm-body p{margin:6px 0;font-size:18px;line-height:1.6;text-align:center}" +
  ".sm-lbl{font-weight:900;color:#0B1F3A;margin-top:12px!important;border-top:1px dashed #CBD5E1;padding-top:10px;width:100%}" +
  ".sm-body > .sm-lbl:first-child{border-top:0;padding-top:0;margin-top:4px!important}" +
  ".sm-chip{display:inline-block;border-radius:999px;padding:5px 14px;font-size:17px;font-weight:800}" +
  ".sm-chip.ok{background:#E8F5E9;color:#1b5e20;border:2px solid #2E7D32}" +
  ".sm-chip.sv{background:#FFF8E1;color:#7a5200;border:2px solid #F9A825}" +
  ".sm-chip.wt{background:#EEF1F5;color:#334155;border:2px solid #94A3B8}" +
  ".sm-net a{color:#1565C0;font-weight:800;text-decoration:none}" +
  ".sm-courses{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}" +
  ".sm-c{display:block;width:100%;max-width:400px;background:#EEF4FF;border:2px solid #BBDEFB;border-bottom:4px solid #1565C0;border-radius:12px;padding:8px 10px;color:#0B1F3A;font-size:17px;font-weight:800;text-decoration:none;line-height:1.5;text-align:center}" +
  ".sm-c span{display:block;font-size:16px;font-weight:700;color:#1565C0}" +
  ".sm-none{color:#475569;font-weight:700}" +
  ".sm-next{font-weight:800;color:#0B1F3A;background:#FFF8E1;border:2px solid #F9A825;border-radius:12px;padding:8px 12px;max-width:400px;width:100%}" +
  ".sm-nx{margin-top:auto;width:100%;display:flex;flex-direction:column;align-items:center}" +
  ".sm-wa{display:inline-block;margin-top:8px;background:#2E7D32;color:#fff;font-size:17px;font-weight:800;padding:10px 18px;border-radius:999px;text-decoration:none;box-shadow:0 4px 10px rgba(11,31,58,.2)}" +
  ".sm-ud{width:100%;margin:12px 0 4px;border:2px solid #A5D6A7;border-bottom:4px solid #2E7D32;border-radius:12px;background:#F1F8E9}" +
  ".sm-ud>summary{cursor:pointer;list-style:none;padding:11px 10px;font-size:18px;font-weight:900;color:#1b5e20;line-height:1.5}.sm-ud>summary::-webkit-details-marker{display:none}" +
  ".sm-ud .ar{font-size:22px;display:inline-block;margin-left:4px}.sm-ud[open] .ar{transform:rotate(180deg)}" +
  ".sm-ud ul{list-style:none;margin:0;padding:0 10px 10px}.sm-ud li{border-top:1px solid #C8E6C9}" +
  ".sm-ud a{display:block;padding:11px 4px;font-size:17px;line-height:1.5;font-weight:700;color:#1565C0;text-decoration:none}" +
  ".sm-note{background:#fff;border:2px solid #CBD5E1;border-radius:16px;padding:12px 14px;margin:18px auto 6px;max-width:820px;text-align:center}" +
  ".sm-note p{font-size:17px;line-height:1.7;margin:6px 0;text-align:center}" +
  ".sm-cross{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:560px;margin:14px auto 4px}" +
  ".sm-cross a{display:block;background:#1565C0;color:#fff;font-size:17px;font-weight:800;padding:11px 10px;border-radius:999px;text-decoration:none;text-align:center}" +
  ".sm-reg{display:inline-block;margin:16px auto 2px;background:#F9A825;color:#0B1F3A;font-size:20px;font-weight:900;padding:13px 26px;border-radius:999px;text-decoration:none;box-shadow:0 5px 12px rgba(11,31,58,.25)}" +
  "</style>";

const CONTENT = CSS +
  '<div class="sm-wrap">' +
  "<h1>📊 24 सेक्टर: एक नज़र में</h1>" +
  '<p class="sm-lead">ACS की पढ़ाई और नेटवर्क 24 सेक्टरों में बँटे हैं।<br>हर सेक्टर में आज क्या तैयार है, और आगे क्या आएगा, यहाँ एक साथ देखें।</p>' +
  "<h2>🧭 ACS का रास्ता</h2>" + FLOW +
  "<h2>📈 आज की स्थिति</h2>" +
  '<div class="sm-stats">' +
  '<div class="sm-stat"><b>' + NET_SECTORS + ' / 24</b><span>सेक्टरों में नेटवर्क-सूची लाइव</span></div>' +
  '<div class="sm-stat"><b>' + COURSE_SECTORS + ' / 24</b><span>सेक्टरों में कोर्स लाइव</span></div>' +
  '<div class="sm-stat"><b>' + num(TOTAL) + '</b><span>लाइव कोर्स<br>(' + num(BH_TOTAL) + " भाषा + " + num(HUNAR_TOTAL) + " हुनर और लिपि)</span></div>" +
  "</div>" +
  "<h2>🗂️ सभी 24 सेक्टर</h2>" +
  '<div class="sm-grid">' + KEYS.map(sectorCard).join("") + "</div>" +
  '<div class="sm-note">' +
  "<p>🤝 नेटवर्क की सूची अभी बिहार की है।<br>ये जगहें सार्वजनिक स्रोतों से जुड़ी हैं।<br>ACS की ज़मीनी जाँच अभी बाक़ी है।</p>" +
  "<p>🔜 जल्द आने वाले कोर्स 2026 की माँग की खोज से चुने गए हैं।<br>यह योजना है, पक्का वादा नहीं।<br>जिस कोर्स की माँग ज़्यादा आएगी, वह पहले बनेगा।</p>" +
  "<p>📅 यह पन्ना ACS की कोर्स-सूची और नेटवर्क-सूची से अपने-आप बनता है।<br>जानकारी: " + DATE_HI + " की।</p>" +
  "</div>" +
  '<a class="sm-reg" href="/registration-guide.html">📝 मुफ़्त रजिस्ट्रेशन करें</a>' +
  '<div class="sm-cross">' +
  '<a href="/hunar.html">🛠️ नया हुनर सीखें</a><a href="/bhasha.html">🗣️ नई भाषा सीखें</a>' +
  '<a href="/hi/network.html">🤝 नेटवर्क देखें</a><a href="/udyam/">🌍 उद्यम खोजें</a>' +
  "</div>" +
  '<div id="acsReactSlot"></div>' +
  "</div>";

/* ---- पन्ना जोड़ना ---- */
const TITLE = "24 सेक्टर: मुफ़्त कोर्स और नेटवर्क एक नज़र में | Applied Computer School (ACS)";
const DESC = "ACS के 24 सेक्टर एक जगह: हर सेक्टर में कौन-से मुफ़्त ऑनलाइन कोर्स लाइव हैं, कहाँ नेटवर्क-सूची है, और कौन-सा कोर्स जल्द आएगा। हुनर, भाषा और उद्यम का पूरा नक़्शा।";
const LD = [
  { "@context": "https://schema.org", "@type": "WebPage", "name": TITLE, "description": DESC, "url": "https://acslearn.com/" + OUT, "inLanguage": "hi" },
  { "@context": "https://schema.org", "@type": "ItemList", "name": "ACS के 24 सेक्टर", "numberOfItems": 24,
    "itemListElement": KEYS.map((k, i) => ({ "@type": "ListItem", "position": i + 1, "name": MG[k].n + " (" + MG[k].en + ")", "url": "https://acslearn.com/" + OUT + "#s" + k })) }
];
const MENU_HTML = MENU.map(m => '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>").join("\n");
const MENU_FALLBACK_JS = '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + "ipt>";

const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
const a = TPL.indexOf(S), b = TPL.indexOf(E);
if (a < 0 || b < 0) throw new Error("_TEMPLATE.html में PAGE-CONTENT निशान नहीं");
let p = TPL.slice(0, a + S.length) + "\n" + CONTENT + "\n" + TPL.slice(b);
p = p.replace(/<title>[\s\S]*?<\/title>/,
  "<title>" + TITLE + "</title>\n" +
  '<meta name="description" content="' + esc(DESC) + '">\n' +
  '<meta name="robots" content="index, follow">\n' +
  '<link rel="canonical" href="https://acslearn.com/' + OUT + '">\n' +
  '<meta property="og:type" content="website">\n' +
  '<meta property="og:url" content="https://acslearn.com/' + OUT + '">\n' +
  '<meta property="og:title" content="' + esc(TITLE) + '">\n' +
  '<meta property="og:description" content="' + esc(DESC) + '">\n' +
  '<meta property="og:image" content="https://acslearn.com/logo.png">\n' +
  '<meta property="og:locale" content="hi_IN">\n' +
  '<meta name="twitter:card" content="summary">' +
  LD.map(x => '\n<script type="application/ld+json">' + JSON.stringify(x).replace(/</g, "\\u003c") + "</scr" + "ipt>").join(""));
p = p.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
p = p.replace("</body>", MENU_FALLBACK_JS + '\n<script src="/assets/acs-react.js" defer></scr' + "ipt>\n</body>");
p = p.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- generator: build_sector_page.js " + VER + " (data: sector_master.js " + SM.ver + ") — हाथ से न बदलें -->");
p = noDashHtml(p);

/* ---- जाँच-द्वार ---- */
const left = dashesInReaderText(p);
if (left.length) fail("लंबी रेखा बची: " + left.slice(0, 5).join(" | "));
const vis = CONTENT.replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<[^>]*>/g, " ");
if (/[\[\]]/.test(vis)) fail("चौकोर कोष्ठक दिखने वाले पाठ में");
if (/\bundefined\b|\bnull\b|NaN/.test(vis)) fail("undefined/null/NaN पाठ में");
(CSS.match(/font-size:\s*(\d+)px/g) || []).forEach(x => { const n = +x.replace(/\D/g, ""); if (n < 16) fail("फ़ॉन्ट " + n + "px (16 से कम)"); });
if ((p.match(/<li><a href="\/udyam\//g) || []).length !== UDY.length) fail("उद्यम-कड़ियाँ " + UDY.length + " नहीं बनीं");
if ((p.match(/class="sm-card /g) || []).length !== 24) fail("24 कार्ड नहीं बने");
["/hunar.html", "/bhasha.html", "/hi/network.html", "/udyam/", "/registration-guide.html"].forEach(u => mustExist(u, "नीचे की कड़ी"));
if (FAIL) { console.log("⛔ build_sector_page: " + FAIL + " होल; पन्ना नहीं लिखा"); process.exit(1); }
fs.writeFileSync(path.join(ROOT, OUT), p, "utf8");
console.log("✅ /" + OUT + " | नेटवर्क-सेक्टर " + NET_SECTORS + "/24 · कोर्स-सेक्टर " + COURSE_SECTORS + "/24 · सर्वे " + SURVEY_SECTORS +
  " · कुल कोर्स " + TOTAL + " (भाषा " + BH_TOTAL + " + हुनर/लिपि " + HUNAR_TOTAL + ") · तारीख़ " + DATE_HI);
