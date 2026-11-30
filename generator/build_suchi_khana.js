#!/usr/bin/env node
/* ============================================================
   generator/build_suchi_khana.js v1.0 (परत-4, 29-Nov-2026, खेप S-4) : रजिस्ट्रेशन में «सेवा या वस्तु» के चार डिब्बे
   Founder (27-Nov-2026): हर व्यक्ति बताए कि वह क्या बेचता है (वस्तु, सेवा) और क्या ख़रीदता है (वस्तु, सेवा)।
     ACS की टीम इससे बाहर। Founder (29-Nov-2026): दुनिया-भर की सेवा/वस्तु की सूची वहीं दिखे।
   यह generator तीन जगह बदलता है (हर जगह निशान के बीच; दोबारा चलाने पर वही नतीजा):
     1. assets/roles.js: खाना F.suchi4 (बेचना ज़रूरी) और F.suchi4Opt (सब वैकल्पिक), और नीचे की भूमिकाओं के फ़ॉर्म में आख़िरी खाना।
     2. _JOIN_TEMPLATE.html: डिब्बों की फ़ाइल assets/suchi_chunav.js, खाने की जगह, सेक्टर और उम्र से जुड़ाव, अंतिम चरण की झलक।
        (join.html इसी टेम्पलेट से generator/build_dashboards.js बनाता है; वह अलग से चलाना है।)
   भूमिकाएँ (Founder के नियम से; टीम के पद कभी नहीं):
     बेचना ज़रूरी: teacher, ustad, center, workshop, counselor, employer, foreign_agent, finance_mitra, vendor
     सब वैकल्पिक:  learner (विद्यार्थी, नौकरी-इच्छुक, उद्यमी), volunteer
   चलाना:  node generator/build_suchi_khana.js          (लिखता है)
           node generator/build_suchi_khana.js --check  (सिर्फ़ जाँच: दोनों फ़ाइलें ताज़ा हैं या नहीं)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = (function () { const i = process.argv.indexOf("--root"); return i > -1 ? path.resolve(process.argv[i + 1]) : path.join(__dirname, ".."); })();
const CHECK = process.argv.includes("--check");
const stop = (m) => { console.error("⛔ build_suchi_khana: " + m); process.exit(1); };
const NEED = ["teacher", "ustad", "center", "workshop", "counselor", "employer", "foreign_agent", "finance_mitra", "vendor"];
const OPT = ["learner", "volunteer"];
const LABEL = { hi: "आप क्या बेचते और क्या ख़रीदते हैं", en: "What you sell and what you buy" };
const once = (s, a, what) => { const n = s.split(a).length - 1; if (n !== 1) stop(what + ": जगह ठीक एक बार नहीं मिली (" + n + " बार)"); };

/* ---------------- 1. roles.js ---------------- */
const RF = path.join(ROOT, "assets", "roles.js");
const R_START = "    /* SUCHI-KHANA:START (generator/build_suchi_khana.js से बना; हाथ से न बदलें) */";
const R_END = "    /* SUCHI-KHANA:END */";
const R_ANCHOR = "    /* SECTOR-KHANA:END */\n";
function rolesRegion() {
  const q = JSON.stringify;
  return [R_START,
    "    /* रजिस्ट्रेशन के चार डिब्बे «सेवा या वस्तु» (Founder, 27-Nov और 29-Nov-2026)। मान एक पंक्ति है, जैसे",
    "       \"S4.1;ds=U0116,+नया नाम;dv=;ls=;lv=\" (नियम: assets/suchi_chunav.js का validate)। सूची: assets/suchi_data.js।",
    "       need:true = बेचने वाले दो डिब्बों (सेवा या वस्तु) में कम से कम एक नाम ज़रूरी। 18 से कम उम्र पर ख़रीदने वाले डिब्बे नहीं। */",
    "    F.suchi4 = { id:\"suchi4\", type:\"suchi4\", required:true, need:true, hi:" + q(LABEL.hi) + ", en:" + q(LABEL.en) + " };",
    "    F.suchi4Opt = { id:\"suchi4\", type:\"suchi4\", required:false, need:false, hi:" + q(LABEL.hi) + ", en:" + q(LABEL.en) + " };",
    R_END].join("\n") + "\n";
}
/* कार्ड के fields: [ … ] का बंद होने वाला "]" (टिप्पणी, string और भीतर के कोष्ठक छोड़कर) */
function fieldsClose(src, from) {
  const a = src.indexOf("fields: [", from); if (a < 0) return -1;
  let i = a + "fields: [".length, depth = 1;
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (c === "/" && d === "*") { i = src.indexOf("*/", i + 2) + 2; continue; }
    if (c === "/" && d === "/") { i = src.indexOf("\n", i); continue; }
    if (c === '"' || c === "'" || c === "`") { let j = i + 1; while (src[j] !== c) { if (src[j] === "\\") j++; j++; } i = j + 1; continue; }
    if (c === "[" || c === "(" || c === "{") depth++;
    else if (c === "]" || c === ")" || c === "}") { depth--; if (depth === 0) return c === "]" ? i : -1; }
    i++;
  }
  return -1;
}
function patchRoles(src) {
  const body = rolesRegion();
  if (src.includes(R_START)) {
    once(src, R_START, "roles.js START"); once(src, R_END, "roles.js END");
    const a = src.indexOf(R_START), b = src.indexOf(R_END) + R_END.length + 1;
    src = src.slice(0, a) + body + src.slice(b);
  } else { once(src, R_ANCHOR, "roles.js (SECTOR-KHANA:END के बाद)"); src = src.replace(R_ANCHOR, R_ANCHOR + body); }
  for (const k of NEED.concat(OPT)) {
    const want = NEED.includes(k) ? "F.suchi4" : "F.suchi4Opt";
    const key = '{ key:"' + k + '", group:"';
    once(src, key, "भूमिका " + k);
    const a = src.indexOf(key), nx = src.indexOf('{ key:"', a + 10), end = nx < 0 ? src.length : nx;
    const card = src.slice(a, end), has = (card.match(/F\.suchi4(Opt)?\b/g) || []);
    if (has.length > 1) stop("भूमिका " + k + " में चार-डिब्बों का खाना एक से ज़्यादा बार");
    if (has.length === 1) { if (has[0] !== want) stop("भूमिका " + k + " में ग़लत खाना (" + has[0] + ", चाहिए " + want + ")"); continue; }
    const close = fieldsClose(src, a); if (close < 0 || close > end) stop("भूमिका " + k + " का fields-सूची का अंत नहीं मिला");
    let p = close; while (p > 0 && /\s/.test(src[p - 1])) p--;
    src = src.slice(0, p) + ", " + want + src.slice(p);
  }
  return src;
}

/* ---------------- 2. _JOIN_TEMPLATE.html ---------------- */
const JF = path.join(ROOT, "_JOIN_TEMPLATE.html");
const J = [
  { what: "डिब्बों की फ़ाइल", mark: "<!-- SUCHI-KHANA:SCRIPT -->",
    anchor: '<script src="assets/roles.js"></script>\n',
    add: '<script src="assets/suchi_chunav.js"></script><!-- SUCHI-KHANA:SCRIPT -->\n', after: true },
  { what: "खाने की जगह", mark: "/* SUCHI-KHANA:FIELD */",
    anchor: "    if(f.type === 'select'){\n      var opts = '<option value=\"\">",
    add: "    if(f.type === 'suchi4'){   /* SUCHI-KHANA:FIELD */ /* «सेवा या वस्तु» के चार डिब्बे: generator/build_suchi_khana.js */\n" +
         "      return '<div class=\"row\" id=\"s4Row_'+f.id+'\"><label>'+f.hi+reqStar+'</label><div id=\"s4Mount_'+f.id+'\"></div><input type=\"hidden\" '+idAttr+'></div>';\n" +
         "    }\n", after: false },
  { what: "हर बार नई शुरुआत", mark: "/* SUCHI-KHANA:RESET */",
    anchor: "    dynamicFields.innerHTML = '';\n    step3FieldEls = {};\n",
    add: "    window._suchi4 = null;   /* SUCHI-KHANA:RESET */\n", after: true },
  { what: "डिब्बों का जुड़ाव", mark: "/* SUCHI-KHANA:WIRE */",
    anchor: "      if(f.type === 'emergency_contact'){\n        var ecHidden",
    add: "      if(f.type === 'suchi4'){   /* SUCHI-KHANA:WIRE */\n" +
         "        var s4h = dynamicFields.querySelector('[data-fid=\"'+f.id+'\"]'), s4sec = step3FieldEls['sector'];\n" +
         "        step3FieldEls[f.id] = s4h;\n" +
         "        window._suchi4 = window.ACS_SUCHI4 ? window.ACS_SUCHI4.mountWhenReady(document.getElementById('s4Mount_'+f.id),\n" +
         "          { need: !!f.need, sector: s4sec ? s4sec.value : '', onChange: function(v){ s4h.value = v; validateStep3(); } }) : null;\n" +
         "        if(s4sec) s4sec.addEventListener('change', function(){ if(window._suchi4) window._suchi4.setSector(this.value); });\n" +
         "        return;\n" +
         "      }\n", after: false },
  { what: "उम्र से जुड़ाव", mark: "/* SUCHI-KHANA:MINOR */",
    anchor: "        var isMinor = !isNaN(age) && age>0 && age<18;\n",
    add: "        if(window._suchi4) window._suchi4.setMinor(isMinor);   /* SUCHI-KHANA:MINOR */\n", after: true },
  { what: "अंतिम चरण की झलक", mark: "/* SUCHI-KHANA:REVIEW */",
    anchor: "          val = opt ? opt.hi : val;\n        } else {\n",
    add: "          val = opt ? opt.hi : val;\n        } else if(f.type==='suchi4' && window.ACS_SUCHI4){   /* SUCHI-KHANA:REVIEW */\n          val = window.ACS_SUCHI4.reviewHtml(val, window.ACS_SUCHI);\n        } else {\n", replace: true }
];
function patchJoin(src) {
  for (const p of J) {
    const n = src.split(p.mark).length - 1;
    if (n > 1) stop("टेम्पलेट में निशान एक से ज़्यादा बार: " + p.what);
    if (n === 1) continue;                       /* पहले से लगा है */
    once(src, p.anchor, "टेम्पलेट: " + p.what);
    if (p.replace) src = src.replace(p.anchor, p.add);
    else if (p.after) src = src.replace(p.anchor, p.anchor + p.add);
    else src = src.replace(p.anchor, p.add + p.anchor);
  }
  return src;
}

/* ---------------- चलाना और पहरा ---------------- */
const r0 = fs.readFileSync(RF, "utf8"), j0 = fs.readFileSync(JF, "utf8");
const r1 = patchRoles(r0), j1 = patchJoin(j0);
if (patchRoles(r1) !== r1 || patchJoin(j1) !== j1) stop("दोबारा चलाने पर नतीजा बदलता है (generator का दोष)");
const w = {}; try { new Function("window", r1)(w); } catch (e) { stop("बनी हुई roles.js नहीं चली: " + e.message); }
const cards = w.ACS_ROLES.cards, got = {};
for (const c of cards) { const f = (c.fields || []).filter((x) => x.id === "suchi4"); if (f.length > 1) stop(c.key + ": खाना दो बार"); if (f.length) got[c.key] = f[0]; }
const want = NEED.concat(OPT).sort().join(","), have = Object.keys(got).sort().join(",");
if (have !== want) stop("चार-डिब्बों का खाना इन भूमिकाओं में मिला: " + have + " (चाहिए: " + want + ")");
for (const k of NEED) if (!(got[k].required === true && got[k].need === true)) stop(k + ": बेचना ज़रूरी होना चाहिए");
for (const k of OPT) if (!(got[k].required === false && got[k].need === false)) stop(k + ": सब वैकल्पिक होना चाहिए");
for (const c of cards) { const fs2 = c.fields || []; if (got[c.key] && fs2[fs2.length - 1].id !== "suchi4") stop(c.key + ": खाना आख़िर में नहीं"); }
if (w.ACS_ROLES.teamCardFor) { const t = w.ACS_ROLES.teamCardFor("rm"); if (t && (t.fields || []).some((x) => x.id === "suchi4")) stop("टीम के पद में खाना नहीं होना चाहिए"); }
for (const p of J) if (j1.split(p.mark).length !== 2) stop("टेम्पलेट में निशान ठीक एक बार नहीं: " + p.what);
if (CHECK) {
  const stale = []; if (r1 !== r0) stale.push("assets/roles.js"); if (j1 !== j0) stale.push("_JOIN_TEMPLATE.html");
  if (stale.length) stop("--check: बासी है: " + stale.join(", ") + " (चलाएँ: node generator/build_suchi_khana.js, फिर node generator/build_dashboards.js)");
  console.log("🏁 --check पास: चार-डिब्बों का खाना roles.js (" + NEED.length + " ज़रूरी, " + OPT.length + " वैकल्पिक) और टेम्पलेट में ताज़ा है।");
} else {
  for (const [f, a, b] of [[RF, r0, r1], [JF, j0, j1]]) { if (a === b) console.log("= पहले जैसा: " + path.relative(ROOT, f)); else { fs.writeFileSync(f, b); console.log("✅ लिखा: " + path.relative(ROOT, f) + " (" + a.length + " → " + b.length + " अक्षर)"); } }
  console.log("🏁 build_suchi_khana v1.0 (" + NEED.length + " ज़रूरी, " + OPT.length + " वैकल्पिक)। अब चलाएँ: node generator/build_dashboards.js");
}
