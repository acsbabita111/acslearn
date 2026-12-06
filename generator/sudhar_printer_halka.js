#!/usr/bin/env node
/* ============================================================
   sudhar_printer_halka.js v1.0 (परत-4, 06-Dec-2026) : प्रिंटर कोर्स के 900 पाठ-पन्ने हल्के
   क्यों: साइट का आकार 989 MiB हो गया था (GitHub Pages की सीमा 1,024 MiB; हमारा पहरा 1,000 MiB पर रुकता है)।
   प्रिंटर के हर पाठ-पन्ने में एक ही data दो बार लिखा था: पूरे कोर्स की पाठ-सूची (पाठ-नंबर → फ़ाइल) "lesson-map" में
   और वही सूची "course-progress-data" के भीतर भी। 900 पन्ने × क़रीब 40 KB = क़रीब 36 MiB, और हर पन्ने में हूबहू वही।
   अब: वह data एक ही फ़ाइल courses/hi/vocational/printer/lesson-data.js में है। हर पन्ना उसे एक पंक्ति से लेता है,
   और पन्ने में सिर्फ़ उसका अपना पाठ-नंबर रहता है। lesson-data.js खुलते ही पन्ने में वही दो टुकड़े (lesson-map और
   पूरा course-progress-data) दोबारा बना देती है, इसलिए assets/app.js को बदलना नहीं पड़ा (पुराना cache भी चलता है)।
   ध्यान: generator/build_legacy_migrate.js एक बार चलने वाला पुराना यंत्र है; उसे इन पन्नों पर दोबारा न चलाएँ।
   पन्ने का पाठ, कड़ियाँ और रूप नहीं बदलते। sitemap की बदलाव-तारीख़ भी नहीं बदलती: यह यंत्र बही-खाते
   (generator/data/sitemap_ledger.json) में इन पन्नों की छाप नई लिखता है और तारीख़ वही रखता है, और यह तभी करता है,
   जब पन्ने का दिखने वाला पाठ (script हटाकर) पहले जैसा ही हो।
   सुरक्षा (fail-closed):
     (क) हर पन्ने में दोनों पुराने टुकड़े ठीक एक बार और ठीक एक के बाद एक मिलें, वरना रुकना।
     (ख) हर पन्ने का data बाक़ी सब पन्नों जैसा ही हो (सिर्फ़ currentPage अलग), वरना रुकना।
     (ग) दोबारा चलाना सुरक्षित: जो पन्ना नए रूप में है, वह छुआ नहीं जाता।
   चलाना: node generator/sudhar_printer_halka.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const DIR = "courses/hi/vocational/printer", DATA = DIR + "/lesson-data.js";
const LEDGER = path.join(ROOT, "generator/data/sitemap_ledger.json");
const CHECK = process.argv.includes("--check");
const OLD = /<script type="application\/json" id="lesson-map">([\s\S]*?)<\/script>(\r?\n)<script type="application\/json" id="course-progress-data">([\s\S]*?)<\/script>/g;
const NEW = /<script type="application\/json" id="course-progress-data">\{"currentPage": (\d+)\}<\/script>(\r?\n)<script src="lesson-data\.js"><\/script>/g;
const stop = (m) => { console.log("⛔ sudhar_printer_halka: " + m); process.exit(1); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

/* build_sitemap.js v2.8 की दोनों छापें (हूबहू वही नियम) */
function fileHash(s) { const b = Buffer.from(Buffer.from(s, "utf8").toString("latin1").replace(/\r\n/g, "\n"), "latin1"); return crypto.createHash("sha1").update("blob " + b.length + "\0").update(b).digest("hex").slice(0, 12); }
function textHash(s0) {
  const s = s0.replace(/\r\n/g, "\n");
  const t = (s.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ""])[1];
  const d = (s.match(/<meta\b[^>]*name=["']description["'][^>]*>/i) || [""])[0];
  const m = s.match(/<main\b[\s\S]*<\/main>/i) || s.match(/<body\b[\s\S]*<\/body>/i) || [s];
  const body = m[0].replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]+>/g, " ");
  const txt = (t + "\n" + d.replace(/^.*?content=["']/i, "").replace(/["'][^"']*$/, "") + "\n" + body).replace(/\s+/g, " ").trim();
  return crypto.createHash("sha1").update(txt, "utf8").digest("hex").slice(0, 12);
}
/* दिखने वाला पाठ: script और style हटाकर */
const seen = (s) => s.replace(/\r\n/g, "\n").replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const pages = fs.readdirSync(path.join(ROOT, DIR)).filter((f) => /^L\d{3}\.html$/.test(f)).sort();
if (pages.length < 100) stop("पाठ-पन्ने बहुत कम मिले: " + pages.length);
let canonMap = null, canonProg = null; const todo = [], done = [];
for (const f of pages) {
  const rel = DIR + "/" + f, s = rd(rel);
  OLD.lastIndex = 0; NEW.lastIndex = 0;
  const o = [...s.matchAll(OLD)], n = [...s.matchAll(NEW)];
  if (o.length === 1 && n.length === 0) {
    const map = o[0][1]; let p;
    try { JSON.parse(map); p = JSON.parse(o[0][3]); } catch (e) { stop(rel + ": data पढ़ा नहीं गया"); }
    const keys = Object.keys(p).sort().join(",");
    if (keys !== "courseKey,courseTitle,currentPage,lessonMap,lessonPages,totalLessons") stop(rel + ": progress-data के खाने अलग हैं (" + keys + ")");
    const cur = p.currentPage; delete p.currentPage;
    if (!(Number.isInteger(cur) && cur >= 1)) stop(rel + ": currentPage ठीक नहीं");
    const ps = JSON.stringify(p);
    if (canonMap === null) { canonMap = map; canonProg = ps; }
    if (map !== canonMap || ps !== canonProg) stop(rel + ": इसका data बाक़ी पन्नों से अलग है; कुछ नहीं बदला गया");
    if (JSON.stringify(JSON.parse(map)) !== JSON.stringify(p.lessonMap)) stop(rel + ": lesson-map और progress की पाठ-सूची अलग हैं");
    todo.push([rel, s, o[0], cur]);
  } else if (o.length === 0 && n.length === 1) done.push([rel, +n[0][1]]);
  else stop(rel + ": पुराने टुकड़े " + o.length + " बार, नए " + n.length + " बार (ठीक एक रूप चाहिए)");
}

const BRIDGE = '(function(d){try{var D=window.ACS_LESSON_DATA,p=d.getElementById("course-progress-data"),o={},c={},k;' +
  'if(p){try{c=JSON.parse(p.textContent||"{}")||{}}catch(e){}for(k in D.progress)o[k]=D.progress[k];for(k in c)o[k]=c[k];p.textContent=JSON.stringify(o)}' +
  'if(!d.getElementById("lesson-map")){var s=d.createElement("script");s.type="application/json";s.id="lesson-map";s.textContent=JSON.stringify(D.lessonMap);(d.head||d.documentElement).appendChild(s)}' +
  '}catch(e){}})(document);\n';
function dataText(mapStr, progStr) {
  return "/* courses/hi/vocational/printer/lesson-data.js : generator/sudhar_printer_halka.js से बनी (हाथ से न बदलें)।\n" +
    "   प्रिंटर कोर्स की पाठ-सूची, जो पहले हर पाठ-पन्ने में दो बार लिखी थी। नीचे का छोटा टुकड़ा पन्ने में वही दो\n" +
    "   डिब्बे (lesson-map और पूरा course-progress-data) बना देता है, जिन्हें assets/app.js पढ़ता है। */\n" +
    "window.ACS_LESSON_DATA={\"lessonMap\":" + JSON.stringify(JSON.parse(mapStr)) + ",\"progress\":" + progStr + "};\n" + BRIDGE;
}
function readData() {
  if (!fs.existsSync(path.join(ROOT, DATA))) return null;
  const txt = rd(DATA); if (!txt.endsWith(BRIDGE)) return null;
  const box = { window: {}, document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } } };
  try { vm.runInNewContext(txt, box); } catch (e) { return null; }
  return box.window.ACS_LESSON_DATA || null;
}
function dataOk(D) {
  if (!D || !D.lessonMap || !D.progress) return "lesson-data.js नहीं मिली, नहीं पढ़ी गई, या उसका पुल-टुकड़ा बदला हुआ है";
  const P = D.progress;
  if (JSON.stringify(P.lessonMap) !== JSON.stringify(D.lessonMap)) return "lesson-data.js की दोनों पाठ-सूचियाँ अलग हैं";
  if (P.totalLessons !== pages.length || !Array.isArray(P.lessonPages)) return "lesson-data.js में पाठों की गिनती " + P.totalLessons + ", पन्ने " + pages.length;
  for (const f of pages) { const n = String(+f.slice(1, 4)); if (D.lessonMap[n] !== f) return "lesson-data.js में पाठ " + n + " का पता " + D.lessonMap[n] + ", चाहिए " + f; }
  return "";
}

if (CHECK) {
  if (todo.length) stop(todo.length + " पन्ने अभी पुराने (भारी) रूप में हैं, जैसे " + todo[0][0] + "। चलाएँ: node generator/sudhar_printer_halka.js");
  const bad = dataOk(readData()); if (bad) stop(bad);
  const wrong = done.filter((x) => x[1] !== +path.basename(x[0]).slice(1, 4));
  if (wrong.length) stop("पन्ने का अपना पाठ-नंबर फ़ाइल-नाम से अलग: " + wrong[0][0]);
  console.log("🏁 sudhar_printer_halka --check: " + done.length + " पाठ-पन्ने हल्के रूप में, lesson-data.js सही");
  process.exit(0);
}

if (!todo.length) {
  const bad = dataOk(readData()); if (bad) stop(bad);
  console.log("🏁 sudhar_printer_halka v1.0 : सब " + done.length + " पन्ने पहले से हल्के रूप में (कुछ नहीं बदला)");
  process.exit(0);
}
if (done.length) { const bad = dataOk(readData()); if (bad) stop("कुछ पन्ने नए रूप में हैं, पर " + bad); }
const dt = dataText(canonMap, canonProg);
{ const box = { window: {}, document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } } }; vm.runInNewContext(dt, box); const bad = dataOk(box.window.ACS_LESSON_DATA); if (bad) stop(bad); }
const ledger = JSON.parse(fs.readFileSync(LEDGER, "utf8")), writes = []; let saved = 0, kept = 0;
for (const [rel, s, m, cur] of todo) {
  if (cur !== +path.basename(rel).slice(1, 4)) stop(rel + ": currentPage " + cur + " फ़ाइल-नाम से अलग");
  const out = s.replace(m[0], () => '<script type="application/json" id="course-progress-data">{"currentPage": ' + cur + "}</script>" + m[2] + '<script src="lesson-data.js"></script>');
  if (seen(out) !== seen(s)) stop(rel + ": दिखने वाला पाठ बदल गया; कुछ नहीं लिखा गया");
  const u = "/" + rel, L = ledger[u];
  if (L && L[2]) { if (L[2] !== textHash(s) || L[0] !== fileHash(s)) stop(rel + ": बही-खाते की छाप आज की फ़ाइल से नहीं मिलती (पहले node generator/build_sitemap.js चलाएँ)"); ledger[u] = [fileHash(out), L[1], textHash(out)]; kept++; }
  writes.push([rel, out]); saved += Buffer.byteLength(s) - Buffer.byteLength(out);
}
fs.writeFileSync(path.join(ROOT, DATA), dt, "utf8");
writes.forEach((w) => fs.writeFileSync(path.join(ROOT, w[0]), w[1], "utf8"));
fs.writeFileSync(LEDGER, "{\n" + Object.keys(ledger).sort().map((k) => JSON.stringify(k) + ": " + JSON.stringify(ledger[k])).join(",\n") + "\n}\n");
console.log("  हल्के हुए: " + writes.length + " पन्ने · बचत " + (saved / 1048576).toFixed(1) + " MiB · बही-खाते में तारीख़ वही रखी: " + kept + " पते");
console.log("🏁 sudhar_printer_halka v1.0");
