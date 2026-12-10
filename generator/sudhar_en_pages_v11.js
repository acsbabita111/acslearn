/* ============================================================
   sudhar_en_pages_v11.js v1.0 (10-Dec-2026, पैनल-ऑडिट v1.1)
   हाथ के बने चार English पन्नों के पकड़े गए होल एक साथ बंद करता है (lib_menu_lang.js के अनुसार ये पन्ने
   हाथ के बने हैं, इसलिए इनका सुधार इसी यंत्र से; बाद में कोई इन्हें दोबारा न बिगाड़े, इसलिए --check भी)।

   1) सब चार पन्ने: पन्ने के ढाँचे (ऊपर की पट्टी, नीचे का हिस्सा, मेन्यू-खिड़की, aria-label) में बचा हर हिंदी
      टुकड़ा English में: अनुवाद generator/data/menu_lang/_chrome.en.js से (एक ही घर), वरना नीचे की LOCAL तालिका से।
      script, style, टिप्पणी और JSON-LD नहीं छूते। कोई टुकड़ा बिना अनुवाद = FAIL।
   2) brand (ऊपर का नाम) "/" (हिंदी होम) की जगह /en/; English पन्नों से हिंदी पन्नों की कड़ियाँ उनके English पन्नों पर
      (कोर्स /courses/en/, उद्यम /en/industries/, रजिस्ट्रेशन-फ़ॉर्म /join.html?lang=en)।
   3) en/industries: मशीन-अनुवाद के टूटे वाक्य सही English में; रकम में "से" की जगह "to"; data (1171 उद्यम, राज्य-ज़िले,
      राज्य-आयोग, सरकारी नौकरियाँ) के हिंदी नाम पन्ने पर English में (उद्यम: [ ] का English हिस्सा; राज्य-ज़िले:
      assets/geo + English पैनल-पैक का geo; नौकरियाँ: नीचे की JOBS_EN तालिका, एक भी छूटे तो FAIL)।
   4) vani/en: पुराना हाथ का मेन्यू और साइट-मैप links.js से (English पते और नाम; पहले 7 कड़ियाँ हिंदी पन्नों पर थीं)।
   fail-closed: हर बदलाव गिनती से; दोबारा चलाने पर बदलाव शून्य (निशान MARK)। चलाएँ:
     node generator/sudhar_en_pages_v11.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const CHECK = process.argv.includes("--check");
const MARK = "<!-- en-pages v1.1 (generator/sudhar_en_pages_v11.js) -->";
const DEV = /[ऀ-ॿ]/;
const CH = require("./data/menu_lang/_chrome.en.js").T;
const LK = require("./lib_menu_lang.js").readLinks();
const GEO = require("./data/panel_i18n/en.json").geo;

/* _chrome.en.js में नहीं, पर इन पन्नों में लिखे ढाँचे के टुकड़े */
const LOCAL = {
  "अपनी भाषा में गाँव से ग्लोबल साउथ तक: मोबाइल फ्रेंडली कोर्स कंटेंट!": CH["अपनी भाषा में गाँव से ग्लोबल साउथ तक — मोबाइल फ्रेंडली कोर्स कंटेंट!"],
  "📍 एसीएस भवन, विद्यार्थी नगर, चौथम, खगड़िया, बिहार, 851201": "📍 ACS Building, Vidyarthi Nagar, Chautham, Khagaria, Bihar, 851201",
  "Original language: Hindi (हिंदी) — this page is a translation.": "Original language: Hindi. This page is a translation."
};
/* सरकारी नौकरियों के नाम (assets/govt_jobs_embassy.js, GOVT_JOBS): हिंदी नाम → English */
const JOBS_EN = {
  "IAS/PCS अधिकारी [Collector, SDM, BDO]": "IAS/PCS Officer (Collector, SDM, BDO)",
  "ग्राम पंचायत अधिकारी [VPO]": "Gram Panchayat Officer (VPO)",
  "राजस्व निरीक्षक/लेखपाल": "Revenue Inspector / Lekhpal",
  "नगर पालिका अधिकारी [Municipal Officer]": "Municipal Officer",
  "BDO Assistant [ब्लॉक विकास सहायक]": "BDO Assistant (Block Development Assistant)",
  "पुलिस कांस्टेबल [Police Constable]": "Police Constable",
  "सब-इंस्पेक्टर [SI]": "Sub-Inspector (SI)",
  "होम गार्ड [Home Guard]": "Home Guard",
  "जेल प्रहरी [Jail Guard]": "Jail Guard",
  "फायरमैन [Fireman]": "Fireman",
  "प्राथमिक शिक्षक [PRT Class 1-5]": "Primary Teacher (PRT, Class 1-5)",
  "माध्यमिक शिक्षक [TGT Class 6-10]": "Secondary Teacher (TGT, Class 6-10)",
  "वरिष्ठ शिक्षक [PGT Class 11-12]": "Senior Teacher (PGT, Class 11-12)",
  "प्रधानाध्यापक [Headmaster]": "Headmaster",
  "सरकारी कॉलेज व्याख्याता [Lecturer]": "Government College Lecturer",
  "पुस्तकालयाध्यक्ष [Librarian]": "Librarian",
  "सरकारी चिकित्सक [Medical Officer]": "Government Medical Officer",
  "स्टाफ नर्स [Staff Nurse]": "Staff Nurse",
  "फार्मासिस्ट [Pharmacist]": "Pharmacist",
  "लैब टेक्नीशियन [Lab Technician]": "Lab Technician",
  "ASHA/ANM — स्वास्थ्य कार्यकर्ता": "ASHA/ANM Health Worker",
  "कृषि विकास अधिकारी [ADO]": "Agriculture Development Officer (ADO)",
  "पशु चिकित्सक [Veterinary Doctor]": "Veterinary Doctor",
  "उद्यान निरीक्षक [Horticulture Inspector]": "Horticulture Inspector",
  "लेखाकार [Accountant]": "Accountant",
  "कोषागार अधिकारी [Treasury Officer]": "Treasury Officer",
  "जूनियर इंजीनियर [JE Civil/Electrical]": "Junior Engineer (JE Civil/Electrical)",
  "सहायक इंजीनियर [AE]": "Assistant Engineer (AE)",
  "कंप्यूटर ऑपरेटर [Computer Operator]": "Computer Operator",
  "ITI प्रशिक्षक [ITI Instructor]": "ITI Instructor",
  "न्यायालय क्लर्क [Court Clerk]": "Court Clerk",
  "स्टेनोग्राफर [Stenographer]": "Stenographer",
  "प्रक्रिया सेवक [Process Server]": "Process Server",
  "लाइनमैन [Lineman Electricity Board]": "Lineman (Electricity Board)",
  "वन रक्षक [Forest Guard]": "Forest Guard",
  "वन दरोगा/रेंजर [Forest Ranger]": "Forester / Forest Ranger",
  "बस चालक [State Transport Driver]": "Bus Driver (State Transport)",
  "परिवहन निरीक्षक [MVI]": "Motor Vehicle Inspector (MVI)",
  "सड़क निरीक्षक [Road Inspector PWD]": "Road Inspector (PWD)",
  "सफाई कर्मचारी [Sanitation Worker]": "Sanitation Worker",
  "सामुदायिक स्वास्थ्य अधिकारी [CHO]": "Community Health Officer (CHO)",
  "चपरासी/पियून [Peon/Office Attendant]": "Peon / Office Attendant",
  "रसोइया [Cook Govt Hostel/School]": "Cook (Government Hostel/School)",
  "माली [Gardener Government]": "Gardener (Government)",
  "आंगनबाड़ी कार्यकर्ता [Anganwadi Worker]": "Anganwadi Worker",
  "ग्राम रोजगार सेवक [VES]": "Gram Rozgar Sevak (VES)",
  "मिड डे मील रसोइया [MDM Cook]": "Mid-Day Meal Cook (MDM)",
  "राशन दुकान संचालक [PDS Dealer]": "Ration Shop Dealer (PDS)",
  "अतिथि शिक्षक [Guest Teacher]": "Guest Teacher",
  "संविदा शिक्षक [Contract Teacher]": "Contract Teacher",
  "शिक्षा मित्र [Shiksha Mitra]": "Shiksha Mitra"
};
/* राज्य-आयोग के तीन नाम जो हिंदी में लिखे थे */
const PSC_NAME = {
  "BPSC: बिहार लोक सेवा आयोग": "BPSC: Bihar Public Service Commission",
  "UPPSC: उत्तर प्रदेश लोक सेवा आयोग": "UPPSC: Uttar Pradesh Public Service Commission",
  "MPSC: महाराष्ट्र लोक सेवा आयोग": "MPSC: Maharashtra Public Service Commission"
};

let fails = 0; const bad = (m) => { fails++; console.log("  ⛔ " + m); };
const jsU = (s) => JSON.stringify(s).replace(/[\u0080-￿]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));

/* ढाँचे का अनुवाद: सिर्फ़ markup (script/style/टिप्पणी अछूते) */
function chrome(html, file) {
  const parts = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->)/);
  const tr = (u) => { const k = u.trim(); const v = Object.prototype.hasOwnProperty.call(CH, k) ? CH[k] : LOCAL[k];
    if (v == null) { bad(file + ": अनुवाद नहीं: " + k.slice(0, 70)); return u; } return u.replace(k, v); };
  for (let i = 0; i < parts.length; i += 2) {
    parts[i] = parts[i].replace(/>([^<>]*[ऀ-ॿ][^<>]*)</g, (a, t) => ">" + tr(t) + "<")
      .replace(/="([^"]*[\u0900-\u097F][^"]*)"/g, (a, t) => { const r = tr(t); if (/"/.test(r)) bad(file + ": attribute के अनुवाद में \" चिह्न"); return '="' + r + '"'; });
  }
  return parts.join("");
}
function rep(s, file, a, b, n) {
  const c = s.split(a).length - 1;
  if (c !== n) { bad(file + ": \"" + a.slice(0, 60) + "\" ×" + c + " (चाहिए " + n + ")"); return s; }
  return s.split(a).join(b);
}
function menuHtml(fmt, activeKey) {
  return LK.menu.map(m => { if (!m.href_en || !m.label_en) throw new Error("links.js: English पता/नाम नहीं: " + m.key);
    return fmt(m.href_en, m.icon + " " + m.label_en, m.key === activeKey); }).join("\n");
}
/* English राज्य → ज़िले (assets/geo; हिंदी लिखे नाम English पैनल-पैक के geo से) */
function enStates() {
  const box = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/geo/states/in.js"), "utf8"))(box);
  const out = {}; const titled = (v) => v.split("-").map(w => w === "and" ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  for (const s of box.ACS_GEO_STATES.in) {
    const name = GEO[s.name] || titled(s.v);
    const b = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/geo/districts/in-" + s.v + ".js"), "utf8"))(b);
    out[name] = b.ACS_GEO_DISTRICTS["in-" + s.v].map(d => { const e = DEV.test(d) ? GEO[d] : d; if (!e || DEV.test(e)) bad("ज़िले का English नाम नहीं: " + d); return e; });
  }
  return Object.keys(out).sort().reduce((o, k) => (o[k] = out[k], o), {});
}

const PAGES = {
  "en/counseling.html": (s, f) => {
    s = rep(s, f, '<a class="acs-brand" href="/">', '<a class="acs-brand" href="/en/">', 1);
    s = rep(s, f, '<a href="/courses/hi/" style="padding:12px 20px;', '<a href="/courses/en/" style="padding:12px 20px;', 1);
    return s;
  },
  "en/mission.html": (s, f) => {
    s = rep(s, f, '<a class="acs-brand" href="/">', '<a class="acs-brand" href="/en/">', 1);
    s = rep(s, f, 'href="/join.html"', 'href="/join.html?lang=en"', 1);
    s = rep(s, f, '<a href="/udyam/" class="btn btn-gold">🌍 Explore Enterprises</a>', '<a href="/en/industries/" class="btn btn-gold">🌍 Explore Enterprises</a>', 1);
    return s;
  },
  "vani/en/index.html": (s, f) => {
    s = rep(s, f, '<a href="/" class="nav-brand">', '<a href="/en/" class="nav-brand">', 1);
    const ul = /<ul class="menu-links">\n[\s\S]*?\n  <\/ul>/; const sg = /<div class="sitemap-grid">\n[\s\S]*?\n      <\/div>/;
    if (!ul.test(s) || !sg.test(s)) { bad(f + ": मेन्यू या साइट-मैप नहीं मिला"); return s; }
    s = s.replace(ul, '<ul class="menu-links">\n' + menuHtml((h, t, act) => '    <li><a href="' + h + '"' + (act ? ' class="active"' : "") + ">" + t + "</a></li>", "vani") + "\n  </ul>");
    s = s.replace(sg, '<div class="sitemap-grid">\n' + menuHtml((h, t) => '        <a href="' + h + '">' + t + "</a>") + "\n      </div>");
    return s;
  },
  "en/industries/index.html": (s, f) => {
    s = rep(s, f, '<a class="acs-brand" href="/">', '<a class="acs-brand" href="/en/">', 1);
    s = rep(s, f, 'href="/join.html"', 'href="/join.html?lang=en"', 7);
    /* टूटे वाक्य */
    const T = [
      ["<p>your Coaching here Register .<br/>district Students your about will find you: <strong>Free।</strong></p>",
       "<p>Register your coaching centre here.<br/>Students in your district will find you: <strong>Free.</strong></p>"],
      ["If you are <strong>Employer</strong>: Register and reach thousands of Students and reach them.",
       "If you are an <strong>employer</strong>: register and reach thousands of students."],
      ["your district Companies here will appear as they Register will appear.<br/>",
       "Companies in your district will appear here as they register.<br/>"],
      ["📋 No Shop/Workshop registered in your district Yyet.<br/>\n   If you are <strong>Workers needed</strong>: Register now.",
       "📋 No shop or workshop registered in your district yet.<br/>\n   If you <strong>need workers</strong>: register now."],
      ["your district shops here will appear as they Register will appear.<br/>\n   If you are Workers needed: <strong>Register now, Free!</strong>",
       "Shops in your district will appear here as they register.<br/>\n   If you need workers: <strong>Register now, Free!</strong>"],
      ["✅ Only <strong>eMigrate registered agents</strong> Contact us<br/>", "✅ Contact only <strong>eMigrate registered agents</strong><br/>"],
      ["✅ ACS Counselor  must consult<br/>", "✅ Always talk to an ACS Counselor first<br/>"],
      ['❌ Fake agents avoid: <a href="https://emigrate.gov.in" target="_blank" style="color:var(--blue);font-weight:700">eMigrate.gov.in</a> to verify',
       '❌ Avoid fake agents: verify on <a href="https://emigrate.gov.in" target="_blank" style="color:var(--blue);font-weight:700">eMigrate.gov.in</a>'],
      ["Most Indians work here. Tax-free salary. here। Tax-free salary.", "Most Indians abroad work here. Tax-free salary."],
      ["📋 No agent registered in your district yet. <strong>Foreign Agent</strong> has not registered yet.<br/>",
       "📋 No <strong>foreign recruitment agent</strong> is registered in your district yet.<br/>"],
      ["your district eMigrate Registered Agents will appear here.<br/>\n    If you are <strong>Licensed Foreign Recruitment Agent</strong> <br/>\nRegister now: <strong>Free Listing!</strong>",
       "eMigrate registered agents in your district will appear here.<br/>\n    If you are a <strong>licensed foreign recruitment agent</strong>,<br/>\nregister now: <strong>Free Listing!</strong>"]
    ];
    for (const [a, b] of T) s = rep(s, f, a, b, 1);
    /* रकम: "₹X से ₹Y" → "₹X to ₹Y" (देश-वार कार्ड) */
    s = s.replace(/(💰 ₹[0-9.,]+) से (₹[0-9.,]+ Lakh\/month)/g, "$1 to $2");
    /* script: data के हिंदी नाम English में */
    s = rep(s, f, "function renderSectors(){\n",
      "/* 10-Dec-2026 (panel audit v1.1): Hindi words of the shared data are shown in English on this page */\n" +
      "function enName(n){ var m=/\\[([^\\]]+)\\]/.exec(String(n||'')); return m?m[1].trim():String(n||'').replace(/\\[/g,'(').replace(/\\]/g,')'); }\n" +
      "function enMoney(t){ return String(t||'').replace(/\\s\\u0938\\u0947\\s/g,' to ').replace(/\\u0915\\u0930\\u094b(?:\\u0921\\u093c|\\u095c)/g,'crore').replace(/\\u0932\\u093e\\u0916/g,'lakh').replace(/\\/\\u092e\\u093e\\u0939/g,'/month'); }\n" +
      "function enJob(n){ var E=window.GOVT_JOBS_EN||{}; return E[n]||String(n||'').replace(/\\[/g,'(').replace(/\\]/g,')'); }\n" +
      "function renderSectors(){\n", 1);
    s = rep(s, f, "<div class=\"s-name\">${s.name.replace(/\\[/g,'(').replace(/\\]/g,')')}</div>", "<div class=\"s-name\">${enName(s.name)}</div>", 1);
    s = rep(s, f, "<div class=\"s-invest\">💰 ${s.invest}</div>", "<div class=\"s-invest\">💰 ${enMoney(s.invest)}</div>", 1);
    s = rep(s, f, "const states=typeof STATES_DISTRICTS!=='undefined'?Object.keys(STATES_DISTRICTS):[];", "const states=Object.keys(window.EN_STATES_DISTRICTS||{});", 1);
    s = rep(s, f, "if(state&&typeof STATES_DISTRICTS!=='undefined'&&STATES_DISTRICTS[state]){\n  STATES_DISTRICTS[state].forEach(",
      "if(state&&window.EN_STATES_DISTRICTS&&EN_STATES_DISTRICTS[state]){\n  EN_STATES_DISTRICTS[state].forEach(", 1);
    s = rep(s, f, '<div class="p-name" style="font-size:16px">${j.name}</div>', '<div class="p-name" style="font-size:16px">${enJob(j.name)}</div>', 2);
    s = rep(s, f, "margin-top:4px\">💰 ${j.salary}</div>", "margin-top:4px\">💰 ${enMoney(j.salary)}</div>", 2);
    /* राज्य-आयोग: कुंजी (dropdown का नाम) English, और तीन हिंदी नाम */
    for (const k of Object.keys(PSC_NAME)) s = rep(s, f, "name:'" + k + "'", "name:'" + PSC_NAME[k] + "'", 1);
    const blk = /const STATE_PSC = \{[\s\S]*?\n\};/.exec(s);
    if (!blk) bad(f + ": STATE_PSC नहीं मिला");
    else {
      const nb = blk[0].replace(/^ '([^']+)': \{/gm, (a, k) => { if (!DEV.test(k)) return a; const e = GEO[k] || { "जम्मू और कश्मीर": "Jammu and Kashmir" }[k]; if (!e) bad("राज्य का English नाम नहीं: " + k); return " '" + (e || k) + "': {"; });
      s = s.replace(blk[0], nb);
    }
    /* data: राज्य-ज़िले और नौकरियों के English नाम (पन्ने में \u-रूप, देवनागरी शून्य) */
    const G = enStates();
    const vm = require("vm"), ctx = {}; ctx.window = ctx; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/govt_jobs_embassy.js"), "utf8") + ";this.__G=GOVT_JOBS;", ctx);
    const jobs = [].concat(ctx.__G.permanent, ctx.__G.contract), JE = {};
    for (const j of jobs) if (DEV.test(j.name)) { if (!JOBS_EN[j.name]) bad("नौकरी का English नाम नहीं: " + j.name); else JE[j.name] = JOBS_EN[j.name]; }
    for (const j of jobs) if (DEV.test(String(j.qual) + String(j.salary).replace("/माह", ""))) bad("नौकरी की योग्यता/वेतन में हिंदी: " + j.name);
    s = rep(s, f, '<script src="/assets/govt_jobs_embassy.js"></script>\n',
      '<script src="/assets/govt_jobs_embassy.js"></script>\n<script>window.EN_STATES_DISTRICTS=' + jsU(G) + ';window.GOVT_JOBS_EN=' + jsU(JE) + ';</script>\n', 1);
    return s;
  }
};

let wrote = 0, same = 0; const stale = [];
for (const rel of Object.keys(PAGES)) {
  const F = path.join(ROOT, rel); let s = fs.readFileSync(F, "utf8");
  const crlf = /\r\n/.test(s); if (crlf) s = s.replace(/\r\n/g, "\n");
  if (s.indexOf(MARK) > -1) { same++; continue; }
  if (CHECK) { stale.push(rel); continue; }
  let t = PAGES[rel](s, rel);
  t = chrome(t, rel);
  t = t.replace(/<html([^>]*)>/, (a) => a + "\n" + MARK);
  /* अंतिम जाँच: markup में देवनागरी शून्य (script/style/टिप्पणी/JSON-LD के बाहर) */
  const mk = t.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, "");
  const left = mk.match(/.{0,30}[ऀ-ॿ].{0,30}/g);
  if (left) bad(rel + ": markup में देवनागरी बची: " + left.slice(0, 3).join(" | "));
  if (fails) continue;
  if (crlf) t = t.replace(/\n/g, "\r\n");
  fs.writeFileSync(F, t); wrote++; console.log("  ✅ लिखा: " + rel);
}
if (CHECK && stale.length) { console.log("⛔ --check: सुधार नहीं लगा: " + stale.join(", ")); process.exit(1); }
if (fails) { console.log("⛔ sudhar_en_pages_v11: " + fails + " FAIL (जिस पन्ने में दोष, वह नहीं लिखा)"); process.exit(1); }
console.log("🏁 sudhar_en_pages_v11 v1.0: लिखे " + wrote + ", पहले से " + same);
