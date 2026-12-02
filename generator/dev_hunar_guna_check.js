/* ============================================================
   generator/dev_hunar_guna_check.js v1.1 (02-Dec-2026) : हुनर-कोर्स गुणवत्ता-तालिका का यंत्र
   v1.1 (गुणवत्ता-योजना चरण-2): "प्रश्न-वार" वीडियो वाले कोर्स (vqr-player की पंक्ति में perQ, अभी सिलाई के दोनों भाग)
        में वीडियो की गिनती प्रश्नों पर: हर पाठ के हर प्रश्न-हिस्से (id="prashn-K") की सूची assets/vqr/<कोर्स>/<पाठ>-qK.json।
        ✅ = 90% या ज़्यादा प्रश्नों पर वीडियो। बाक़ी कोर्सों में गिनती पहले जैसी (पाठ पर)।
   Founder, 02-Dec-2026: "जीतने भी गुणवत्ता इन्डिकेटर बनाए हो, उसमे से सभी को आसान से मुश्किल टास्क के रूप मे
   रेड क्रॉस को खत्म कर ग्रीन टिक में बदलने का योजना बनाओ।"
   हर खेप के बाद यही यंत्र चलता है: हर कोर्स के हर गुण का ✅ / 🟡 / ❌ असली फ़ाइलों से गिनकर छापता है।
   ✅ = मानक पूरा (90% या ज़्यादा पाठों में) · 🟡 = आधा-अधूरा · ❌ = नहीं है।
   कोई ✅ पिछली बार से नीचे गिरे तो यंत्र रुक जाता है (exit 1)। पिछला नतीजा: generator/data/hunar_guna_sthiti.json.
   चलाना:   node generator/dev_hunar_guna_check.js            (जाँच)
            node generator/dev_hunar_guna_check.js --likho    (जाँच पास हो तो नया नतीजा "पिछला" बनाकर लिखना)
   परीक्षा-भंडार office-server पर है, यंत्र उसे नहीं देख सकता: उसकी स्थिति इसी data-फ़ाइल के "bhandar" में Founder/ऑडिट से दर्ज होती है।
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const DATA = path.join(__dirname, "data/hunar_guna_sthiti.json");
const rd = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const ex = (p) => fs.existsSync(path.join(ROOT, p));
const D = JSON.parse(fs.readFileSync(DATA, "utf8"));
const LIKHO = process.argv.includes("--likho");

/* ---- साझा स्रोत ---- */
const CL = rd("assets/course-lesson.js");
const TOC_RE = (CL.match(/var TOC=\/(.*?)\/;/) || [])[1] || "";
const TOCJS = rd("assets/course-toc.js");
const DASH = rd("assets/dashboard.js");
const SEC_LINE = DASH.split("\n").find((l) => l.includes("const SERVER_EXAM_COURSES")) || "";
const CD = rd("assets/courses_data.js");
const UD = rd("assets/udyam_data.js");
/* वीडियो-player की कोर्स-सूची, जैसी browser में चलती है */
const VP = rd("assets/vqr-player.js");
const vpm = VP.match(/var COURSES = (\[[\s\S]*?\n  \]);/);
if (!vpm) { console.error("⛔ vqr-player.js में COURSES-सूची नहीं मिली"); process.exit(1); }
const VCOURSES = vm.runInNewContext(vpm[1]);
/* अभ्यास-प्रश्नों के JS-भंडार (पाठ-पन्ने पर JS से भरते हैं) */
function loadShards(files) { const ctx = {}; ctx.window = ctx; vm.createContext(ctx); for (const f of files) vm.runInContext(fs.readFileSync(f, "utf8"), ctx); return ctx; }
const A = path.join(ROOT, "assets") + "/";
const dirShards = (d) => fs.existsSync(A + d) ? fs.readdirSync(A + d).filter((f) => f.endsWith(".js")).map((f) => A + d + "/" + f) : [];
const BANKS = {
  dca: loadShards(dirShards("dca_quiz")), ecom: loadShards(dirShards("ecom_quiz")), wld: loadShards(dirShards("wld_quiz")),
  twv: loadShards(dirShards("twv_quiz")),
  msh: loadShards(fs.readdirSync(A).filter((f) => /^msh_quiz_k\d+\.js$/.test(f)).map((f) => A + f))
};
function inBank(ctx, num) {
  for (const k of Object.keys(ctx)) { const v = ctx[k]; if (k !== "window" && v && typeof v === "object" && Array.isArray(v[String(num)]) && v[String(num)].length) return true; }
  return false;
}
/* courses_data की एक प्रविष्टि (एक पंक्ति में कई प्रविष्टियाँ हो सकती हैं) */
function courseObj(id) {
  const i = CD.indexOf('"id": "' + id + '"'); if (i < 0) return null;
  let s = CD.lastIndexOf("{", i), depth = 0, inStr = false;
  for (let j = s; j < CD.length; j++) {
    const c = CD[j];
    if (inStr) { if (c === "\\") j++; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true; else if (c === "{") depth++; else if (c === "}") { depth--; if (!depth) return JSON.parse(CD.slice(s, j + 1)); }
  }
  return null;
}

const pct = (a, n) => (n ? a / n : 0);
const mark = (a, n) => (n && pct(a, n) >= 0.9 ? "✅" : a > 0 ? "🟡" : "❌");
const GUN = ["पाठ", "फ़ोटो", "रेखा-चित्र", "वीडियो", "बाईं पाठ-सूची", "ऊपर के बटन", "पाठ में प्रश्न", "परीक्षा",
  "बैनर", "फ़ीस-चार्ट", "प्रमाणपत्र-नमूना", "पूरी पाठ-सूची", "यह कोर्स क्यों", "उद्यम-कार्ड"];
const RANK = { "✅": 2, "🟡": 1, "❌": 0 };

const result = {}, table = [];
for (const [code, name, dir] of D.courses) {
  const DIR = "courses/hi/" + dir, abs = path.join(ROOT, DIR);
  const L = [];
  for (const f of fs.readdirSync(abs).sort()) {
    if (!f.endsWith(".html") || ["index.html", "kyon.html", "course-map.html"].includes(f)) continue;
    const s = fs.readFileSync(path.join(abs, f), "utf8");
    if (s.includes('http-equiv="refresh"')) continue;
    L.push([f, s]);
  }
  const n = L.length, cnt = (fn) => L.filter(([f, s]) => fn(f, s)).length;
  const photo = cnt((f, s) => {
    const re = /<img[^>]*src="([^"]+\.(?:webp|jpe?g|png))"/g; let m;
    while ((m = re.exec(s))) { const src = m[1]; if (/logo/.test(src)) continue;
      const p = src.startsWith("/") ? path.join(ROOT, src) : path.join(abs, src); if (fs.existsSync(p)) return true; }
    return false;
  });
  /* रेखा-चित्र = पाठ के हिस्से (lsn-sec / lsn-fig) के भीतर का svg; पुराने पन्नों का सजावटी svg नहीं गिनता */
  const svg = cnt((f, s) => { const k = s.search(/class="lsn-(?:sec|fig)/); return k > -1 && s.indexOf("<svg", k) > -1; });
  const vcfg = VCOURSES.find((c) => c.id === code);
  const video = vcfg ? cnt((f) => {
    const m = ("/" + DIR + "/" + f).match(vcfg.re); if (!m) return false;
    const j = path.join(A, "vqr", code, vcfg.lesson(m) + ".json");
    if (!fs.existsSync(j)) return false;
    try { return (JSON.parse(fs.readFileSync(j, "utf8")).list || []).length > 0; } catch (e) { return false; }
  }) : 0;
  /* v1.1: प्रश्न-वार कोर्स (perQ): गिनती प्रश्नों पर */
  let vq = 0, vn = 0;
  if (vcfg && vcfg.perQ) for (const [f, s] of L) {
    const m = ("/" + DIR + "/" + f).match(vcfg.re); if (!m) continue;
    const ks = [...new Set((s.match(/<section class="lsn-sec tg-ans" id="prashn-\d+"/g) || []).map((x) => x.match(/(\d+)"$/)[1]))];
    vn += ks.length;
    for (const k of ks) {
      const j = path.join(A, "vqr", code, vcfg.lesson(m) + "-q" + k + ".json");
      try { if (fs.existsSync(j) && (JSON.parse(fs.readFileSync(j, "utf8")).list || []).length > 0) vq++; } catch (e) { /* टूटी सूची = नहीं */ }
    }
  }
  const tocOk = ex("assets/toc/" + code + ".json") && TOCJS.includes('"/' + DIR + '/"') && TOC_RE.includes(dir.replace(/\//g, "\\/"));
  const tools = cnt((f, s) => s.includes("lsn-tools3") || s.includes("lsn-speakall"));
  let qStrong = 0, qText = 0;
  for (const [f, s] of L) {
    if (/class="qz"/.test(s)) { qStrong++; continue; }
    let ok = false; const m = s.match(/data-lsn-num="(\d+)"/);
    const pj = (s.match(/src="\/assets\/(course|ecom|msh|wld)-progress\.js"/) || [])[1];
    if (m && pj) { const key = pj === "course" ? ((s.match(/quizVar:"([A-Z]+)_QUIZ_K"/) || [])[1] || "").toLowerCase() : pj;
      if (BANKS[key] && inBank(BANKS[key], m[1])) ok = true; }
    if (dir === "two-wheeler") { const mm = f.match(/^twv-([0-9]+[a-z]?)-/); const ch = mm && (BANKS.twv.TWV_QUIZ || {})["ch" + mm[1]]; if (ch && ch[f] && ch[f].length === 5) ok = true; }
    if (ok) { qStrong++; continue; }
    if (/अपने-आप जाँचो|छोटी परीक्षा \(Quiz\)|<h2[^>]*>प्रश्न<\/h2>/.test(s)) qText++;
  }
  const quiz = qStrong ? mark(qStrong, n) : qText ? "🟡" : "❌";
  const inExam = new RegExp("\\b" + code + "\\s*:\\s*true").test(SEC_LINE);
  const bh = D.bhandar[code];
  const exam = !inExam ? "❌" : bh === "nija" ? "✅" : "🟡";
  /* कोर्स-घर */
  const H = ex(DIR + "/index.html") ? rd(DIR + "/index.html") : "";
  const heroPhoto = /<img[^>]*src="[^"]*hero[^"]*\.(webp|jpe?g|png)"/.test(H);
  const firstH2 = H.indexOf("<h2"), headPart = H.slice(Math.max(0, H.indexOf("<main")), firstH2 > 0 ? firstH2 : undefined);
  const banner = heroPhoto ? "✅" : headPart.includes("<svg") ? "🟡" : "❌";
  const fees = /id="[a-z0-9]+-fees"|फ़ीस चार्ट|फीस चार्ट/.test(H) ? "✅" : "❌";
  const cert = H.includes("प्रमाणपत्र का नमूना") ? "✅" : "❌";
  const linked = new Set(); { const re = /href="([a-z0-9][a-z0-9-]*\.html)"/g; let m; while ((m = re.exec(H))) linked.add(m[1]); }
  const listed = L.filter(([f]) => linked.has(f)).length;
  const kyon = ex(DIR + "/kyon.html") || H.includes("यह कोर्स क्यों") ? "✅" : "❌";
  const co = courseObj(code), udy = co && co.udyam > 0 && new RegExp('"n":\\s*' + co.udyam + "\\b").test(UD) ? "✅" : "❌";
  const row = { "पाठ": n ? "✅" : "❌", "फ़ोटो": mark(photo, n), "रेखा-चित्र": mark(svg, n), "वीडियो": vcfg ? (vcfg.perQ ? mark(vq, vn) : mark(video, n)) : "❌",
    "बाईं पाठ-सूची": tocOk ? "✅" : "❌", "ऊपर के बटन": mark(tools, n), "पाठ में प्रश्न": quiz, "परीक्षा": exam,
    "बैनर": banner, "फ़ीस-चार्ट": fees, "प्रमाणपत्र-नमूना": cert, "पूरी पाठ-सूची": mark(listed, n), "यह कोर्स क्यों": kyon, "उद्यम-कार्ड": udy };
  result[code] = row;
  table.push({ code, name, n, row, nums: { photo, svg, video: vcfg && vcfg.perQ ? vq + " / " + vn + " प्रश्न" : video, tools, qStrong, qText, listed, bh: bh || "-" } });
}

/* ---- छपाई ---- */
let tot = { "✅": 0, "🟡": 0, "❌": 0 };
console.log("हुनर-कोर्स गुणवत्ता-तालिका (dev_hunar_guna_check v1.1)\n");
for (const t of table) {
  const r = t.row; GUN.forEach((g) => tot[r[g]]++);
  console.log(t.code + " " + t.name + " (" + t.n + " पाठ)");
  console.log("  पाठ-पन्ने: " + GUN.slice(0, 8).map((g) => g + " " + r[g]).join(" · "));
  console.log("  कोर्स-घर: " + GUN.slice(8).map((g) => g + " " + r[g]).join(" · "));
  console.log("  गिनती: फ़ोटो " + t.nums.photo + " · रेखा-चित्र " + t.nums.svg + " · वीडियो " + t.nums.video + " · बटन " + t.nums.tools +
    " · प्रश्न " + t.nums.qStrong + (t.nums.qText ? " (सिर्फ़ लिखे प्रश्न " + t.nums.qText + ")" : "") + " · घर की सूची " + t.nums.listed + " · भंडार " + t.nums.bh);
}
console.log("\nकुल: ✅ " + tot["✅"] + " · 🟡 " + tot["🟡"] + " · ❌ " + tot["❌"] + " (" + table.length + " कोर्स × " + GUN.length + " गुण)");

/* ---- पिछले से तुलना: कोई ✅ नीचे न गिरे ---- */
const gire = [], sudhre = [];
for (const code of Object.keys(result)) {
  const old = (D.pichla || {})[code]; if (!old) continue;
  for (const g of GUN) {
    if (!old[g]) continue;
    if (RANK[result[code][g]] < RANK[old[g]]) gire.push(code + " " + g + ": " + old[g] + " → " + result[code][g]);
    else if (RANK[result[code][g]] > RANK[old[g]]) sudhre.push(code + " " + g + ": " + old[g] + " → " + result[code][g]);
  }
}
if (sudhre.length) console.log("\nसुधरे (" + sudhre.length + "): " + sudhre.join(" | "));
if (gire.length) { console.error("\n⛔ नीचे गिरे (" + gire.length + "): " + gire.join(" | ")); process.exit(1); }
if (LIKHO) {
  D.pichla = result;
  fs.writeFileSync(DATA, JSON.stringify(D, null, 2) + "\n");
  console.log("\n✍️ नया नतीजा 'pichla' में लिखा।");
}
console.log("\n🏁 गुणवत्ता-यंत्र पास: कोई ✅ नीचे नहीं गिरा।");
