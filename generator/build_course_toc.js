#!/usr/bin/env node
/* ============================================================================
   build_course_toc.js v1.0 · 25-Nov-2026 · कोर्स की पाठ-सूची (TOC) का data (परत-4 → परत-3)
   Founder (25-Nov): "laptop पर कोर्स खोलें, तो बाईं ओर Claude-पैनल जैसी पट्टी में सब खंड;
   खंड छुएँ तो उसके सब पाठ; पाठ दाईं ओर।" पट्टी assets/course-toc.js बनाती है; उसका data यही फ़ाइल।
   ------------------------------------------------------------
   स्रोत: बने हुए पाठ-पन्ने ही (जो website पर हैं, वही सच):
     - फ़ाइल-नाम  → पाठ का पता
     - <h1>पाठ 1.1: शीर्षक</h1> → पाठ-संख्या और शीर्षक
     - lsn-crumb का आख़िरी हिस्सा "खंड-1: नाम" → खंड
   नतीजा: assets/toc/<कोर्स>.json  (हाथ से कभी नहीं)
   चलाना:  node generator/build_course_toc.js            (लिखे)
           node generator/build_course_toc.js --check    (सिर्फ़ जाँचे: फ़ाइल ताज़ा है? कुछ नहीं लिखता)
   जाँच (कुछ भी गड़बड़ = रुके, कुछ नहीं लिखे): हर पन्ने पर h1 और खंड · खंड-संख्या = पाठ-संख्या का पहला अंक ·
   हर खंड में पाठ 1,2,3… बिना छूटे · खंड 1,2,3… बिना छूटे · कुल पाठ = पन्नों की गिनती · पता दोहराया नहीं।
   v1.1 · 30-Nov-2026 (Founder: "डिजिटल मित्र जैसी पाठ-सूची पायथन में भी"): दूसरा कोर्स SE025 "पहला कोड: पायथन"।
   उसके पन्नों का रूप अलग है: <h1>पाठ-131: शीर्षक</h1> (पाठ-संख्या पूरे कोर्स में एक कतार) और crumb में
   "हिस्सा-16: नाम"। जाँच: पाठ 1 से 218 बिना छूटे · हर हिस्से के पाठ लगातार · हिस्से 1,2,3… बिना छूटे ·
   हर हिस्से का पहला-आख़िरी पाठ generator/data/pl0_parts.json से मिले। data में unit/units ("हिस्सा"/"हिस्से"),
   ताकि पट्टी "24 हिस्से" लिखे। SE026 की data का रूप वही (सिर्फ़ made_by का version बदला)।
   ============================================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const VERSION = "build_course_toc.js v1.1";
const COURSES = {
  SE026: { dir: "courses/hi/digital-mitra-basic", file: /^dmt-(\d{1,2})-(\d{2})-[a-z0-9-]+\.html$/, expect: 109 },
  SE025: { dir: "courses/hi/first-code", file: /^pl0-(\d{3})-[a-z0-9-]+\.html$/, expect: 218, flat: true,
           h1: /^पाठ-(\d{1,3}): (.+)$/, part: /^हिस्सा-(\d{1,2}): (.+)$/, label: "हिस्सा", unit: "हिस्सा", units: "हिस्से",
           parts: "generator/data/pl0_parts.json" }
};

function stop(m) { console.error("❌ " + m); process.exit(1); }
function txt(s) { return s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim(); }

/* v1.1: पूरे कोर्स में एक कतार वाले पाठ (पायथन): पाठ-131, हिस्सा-16 */
function buildFlat(id) {
  const C = COURSES[id];
  const dir = path.join(ROOT, C.dir);
  const files = fs.readdirSync(dir).filter(f => C.file.test(f));
  if (files.length !== C.expect) stop(id + ": " + C.expect + " पाठ-पन्ने चाहिए, मिले " + files.length);
  let title = "";
  const rows = files.map(f => {
    const h = fs.readFileSync(path.join(dir, f), "utf8");
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h), cr = /<p class="lsn-crumb">([\s\S]*?)<\/p>/.exec(h);
    if (!h1 || !cr) stop(f + ": h1 या lsn-crumb नहीं मिला");
    const m = C.h1.exec(txt(h1[1]));
    if (!m) stop(f + ": h1 \"पाठ-N: शीर्षक\" रूप में नहीं");
    const parts = txt(cr[1]).split("›").map(s => s.trim());
    const kh = C.part.exec(parts[parts.length - 1] || "");
    if (!kh) stop(f + ": crumb के आख़िर में \"" + C.label + "-N: नाम\" नहीं");
    if (+C.file.exec(f)[1] !== +m[1]) stop(f + ": फ़ाइल-नाम और h1 की पाठ-संख्या अलग");
    const t = parts.length >= 3 ? parts[parts.length - 2] : "";
    if (!title) title = t; else if (t !== title) stop(f + ": कोर्स-नाम दूसरे पन्नों से अलग");
    return { k: +kh[1], kn: kh[2], n: +m[1], t: m[2], u: "/" + C.dir + "/" + f };
  }).sort((a, b) => a.n - b.n);
  const chapters = [];
  rows.forEach((r, i) => {
    if (r.n !== i + 1) stop("पाठ " + (i + 1) + " छूटा या दोहराया");
    let c = chapters[chapters.length - 1];
    if (!c || c.k !== r.k) {
      if (r.k !== chapters.length + 1) stop(C.label + "-" + r.k + " ग़लत जगह (पाठ " + r.n + "): हिस्से 1,2,3… लगातार और हर हिस्से के पाठ लगातार चाहिए");
      c = { k: r.k, name: C.label + "-" + r.k + ": " + r.kn, from: r.n, lessons: [] }; chapters.push(c);
    } else if (c.name !== C.label + "-" + r.k + ": " + r.kn) stop(C.label + "-" + r.k + " के दो नाम");
    c.lessons.push({ n: String(r.n), t: r.t, u: r.u });
  });
  if (C.parts) {
    const P = JSON.parse(fs.readFileSync(path.join(ROOT, C.parts), "utf8"));
    if (P.length !== chapters.length) stop(C.parts + ": " + P.length + " हिस्से, पन्नों में " + chapters.length);
    chapters.forEach((c, i) => { const p = P[i], to = c.from + c.lessons.length - 1;
      if (p.n !== c.k || p.from !== c.from || p.to !== to || p.name !== c.name.slice(c.name.indexOf(": ") + 2))
        stop(C.label + "-" + c.k + ": पन्नों में पाठ " + c.from + "-" + to + " \"" + c.name + "\", " + C.parts + " में " + p.from + "-" + p.to + " \"" + p.name + "\""); });
  }
  const urls = new Set(rows.map(r => r.u));
  if (urls.size !== rows.length) stop("एक पता दो बार");
  return { course_id: id, made_by: VERSION, title: title, intro: "/" + C.dir + "/", unit: C.unit, units: C.units, total: rows.length,
           chapters: chapters.map(c => ({ name: c.name, lessons: c.lessons })) };
}

function build(id) {
  const C = COURSES[id];
  if (C.flat) return buildFlat(id);
  const dir = path.join(ROOT, C.dir);
  const files = fs.readdirSync(dir).filter(f => C.file.test(f));
  if (files.length !== C.expect) stop(id + ": " + C.expect + " पाठ-पन्ने चाहिए, मिले " + files.length);
  let title = "";
  const rows = files.map(f => {
    const h = fs.readFileSync(path.join(dir, f), "utf8");
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h), cr = /<p class="lsn-crumb">([\s\S]*?)<\/p>/.exec(h);
    if (!h1 || !cr) stop(f + ": h1 या lsn-crumb नहीं मिला");
    const m = /^पाठ (\d{1,2})\.(\d{1,2}): (.+)$/.exec(txt(h1[1]));
    if (!m) stop(f + ": h1 \"पाठ X.Y: शीर्षक\" रूप में नहीं");
    const parts = txt(cr[1]).split("›").map(s => s.trim());
    const kh = /^खंड-(\d{1,2}): (.+)$/.exec(parts[parts.length - 1] || "");
    if (!kh) stop(f + ": crumb के आख़िर में \"खंड-N: नाम\" नहीं");
    if (+kh[1] !== +m[1]) stop(f + ": खंड " + kh[1] + " पर पाठ " + m[1] + "." + m[2]);
    const fm = C.file.exec(f);
    if (+fm[1] !== +m[1] || +fm[2] !== +m[2]) stop(f + ": फ़ाइल-नाम और h1 की पाठ-संख्या अलग");
    const t = parts.length >= 3 ? parts[parts.length - 2] : "";
    if (!title) title = t; else if (t !== title) stop(f + ": कोर्स-नाम दूसरे पन्नों से अलग");
    return { k: +m[1], kn: kh[2], n: +m[2], t: m[3], u: "/" + C.dir + "/" + f };
  }).sort((a, b) => a.k - b.k || a.n - b.n);
  const chapters = [];
  rows.forEach(r => {
    let c = chapters[chapters.length - 1];
    if (!c || c.k !== r.k) {
      if (r.k !== chapters.length + 1) stop("खंड-" + r.k + " से पहले कोई खंड छूटा");
      c = { k: r.k, name: "खंड-" + r.k + ": " + r.kn, lessons: [] }; chapters.push(c);
    } else if (c.name !== "खंड-" + r.k + ": " + r.kn) stop("खंड-" + r.k + " के दो नाम");
    if (r.n !== c.lessons.length + 1) stop("खंड-" + r.k + " में पाठ " + r.k + "." + r.n + " से पहले कोई पाठ छूटा");
    c.lessons.push({ n: r.k + "." + r.n, t: r.t, u: r.u });
  });
  const urls = new Set(rows.map(r => r.u));
  if (urls.size !== rows.length) stop("एक पता दो बार");
  return { course_id: id, made_by: VERSION, title: title, intro: "/" + C.dir + "/", total: rows.length,
           chapters: chapters.map(c => ({ name: c.name, lessons: c.lessons })) };
}

const check = process.argv.indexOf("--check") >= 0;
let bad = 0;
Object.keys(COURSES).forEach(id => {
  const o = build(id), out = path.join(ROOT, "assets", "toc", id + ".json"), text = JSON.stringify(o, null, 1) + "\n";
  const old = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : null;
  const sum = id + ": " + o.chapters.length + " " + (o.units || "खंड") + " · " + o.total + " पाठ (" + o.chapters.map(c => c.lessons.length).join("+") + ")";
  if (check) { if (old === text) console.log("✅ ताज़ा · " + sum); else { console.log("❌ बासी या ग़ायब: assets/toc/" + id + ".json · " + sum); bad++; } return; }
  if (old === text) { console.log("= बदलाव नहीं · " + sum); return; }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, text);
  console.log("✅ लिखा assets/toc/" + id + ".json · " + sum);
});
process.exit(bad ? 1 : 0);
