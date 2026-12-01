/* build_fwd_vqr_md.js v1.0 (01-Dec-2026): one small search file per lesson of the Professional Four-Wheeler Driver
   course (SE024, 440 lessons) for the video robot (VQR, office script vqr_khoj.js). Same shape as build_wld_vqr_md.js v1.0.
   Source: generator/data/fwd_course_data.js + generator/data/fwd_lessons_ch01..28.js (lesson key and title, read the same
           way as the page generator build_fwd_pages.js reads them) + generator/data/fwd_vqr_khoj.json (search words, one
           row per lesson, keyed by "chapter.lesson").
   Output: generator/data/fwd_vqr_md/fwd-01-01.md ... fwd-28-08.md (front matter only; the same fields as the Digital Mitra,
   Python, DCA, E-Commerce, Two-Wheeler and Welding files: lesson_id, title, primary_search_intent_hi, supporting_queries_hi).
   Lesson id = fwd-CC-NN (chapter and lesson number, two digits each), the start of the lesson page name.
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_fwd_vqr_md.js          (writes)
         node generator/build_fwd_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "generator", "data", "fwd_vqr_md");
const CHECK = process.argv.indexOf("--check") > -1;
const N = 440;
const { FWD_COURSE } = require("./data/fwd_course_data.js");
const SRC = {};
for (let k = 1; k <= 28; k++) Object.assign(SRC, require("./data/fwd_lessons_ch" + String(k).padStart(2, "0") + ".js").LESSONS);
const K = JSON.parse(fs.readFileSync(path.join(ROOT, "generator", "data", "fwd_vqr_khoj.json"), "utf8"));
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };
/* the robot's banned, caution and news words (vqr_core.js GLOBAL_PROHIBITED, CAUTION, NEWS): never search with them.
   Whole words only, as the robot matches them ("इलेक्ट्रिक" is not "ट्रिक"). */
const NO_LIST = ["crack", "क्रैक", "betting", "सट्टा", "जुआ", "casino", "rummy", "रमी", "teen patti", "adult", "sexy", "सेक्सी", "dating", "डेटिंग",
  "mod apk", "otp bypass", "hack", "हैक", "trick", "ट्रिक", "jugaad", "जुगाड़", "loan app", "लोन ऐप", "guarantee", "गारंटी",
  "news", "न्यूज", "समाचार", "खबर", "breaking", "vacancy", "vacancies", "वैकेंसी", "भर्ती", "bharti", "recruitment", "admit card", "apply date"];
const EDGE = "[^a-z0-9\u0900-\u097f]";
const NO_WORDS = new RegExp("(^|" + EDGE + ")(" + NO_LIST.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")s?(?=$|" + EDGE + ")", "i");

if (FWD_COURSE.totalLessons !== N) fail("the driver course must have " + N + " lessons");
if (!K || !Array.isArray(K.lessons) || K.lessons.length !== N) fail("fwd_vqr_khoj.json must have " + N + " rows");
const byK = {};
K.lessons.forEach((r) => {
  if (typeof r.k !== "string" || !/^\d{1,2}\.\d{1,2}$/.test(r.k) || byK[r.k]) fail("fwd_vqr_khoj.json: bad or repeated lesson key " + r.k);
  if (typeof r.q !== "string" || !r.q.trim() || /[\r\n]/.test(r.q)) fail("lesson " + r.k + ": empty or broken search phrase");
  if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !x.trim() || /[\r\n]/.test(x))) fail("lesson " + r.k + ": need 3 supporting phrases");
  if ([r.q].concat(r.s).some((x) => NO_WORDS.test(x))) fail("lesson " + r.k + ": a banned, caution or news word in a search phrase");
  byK[r.k] = r;
});
const one = (s) => String(s).replace(/\s+/g, " ").trim();
const two = (n) => String(n).padStart(2, "0");
const want = {};
FWD_COURSE.chapters.forEach((c) => {
  for (let n = 1; n <= c.count; n++) {
    const key = c.no + "." + n, src = SRC[key];
    if (!src) fail("lesson " + key + ": not in the lesson data");
    const hm = src.match(/^## पाठ (\d+)\.(\d+)\s*[—-]\s*(.+)$/m);
    if (!hm || hm[1] + "." + hm[2] !== key || !one(hm[3])) fail("lesson " + key + ": no title line");
    const r = byK[key];
    if (!r) fail("no search words for lesson " + key);
    const id = "fwd-" + two(c.no) + "-" + two(n);
    want[id + ".md"] = "---\n" +
      "lesson_id: " + id + "\n" +
      "title: " + one(hm[3]) + "\n" +
      "course: चार पहिया पेशेवर चालक (Professional Four-Wheeler Driver) कोर्स\n" +
      "primary_search_intent_hi: " + one(r.q) + "\n" +
      "supporting_queries_hi: " + JSON.stringify(r.s.map(one)) + "\n" +
      "made_by: generator/build_fwd_vqr_md.js v1.0 (from fwd_lessons_ch01..28.js + fwd_vqr_khoj.json)\n" +
      "---\n";
  }
});
const names = Object.keys(want).sort();
if (names.length !== N) fail("expected " + N + " files, got " + names.length);
if (Object.keys(byK).some((k) => !want["fwd-" + k.split(".").map((x) => two(+x)).join("-") + ".md"])) fail("fwd_vqr_khoj.json has a key that is not a lesson");
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
  const extra = have.filter((f) => !want[f]), bad = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== want[f]);
  if (extra.length || bad.length) { console.log("not as made: " + bad.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); process.exit(1); }
  console.log("fwd_vqr_md: " + N + " files exactly as made");
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach((f) => { if (!want[f]) fs.unlinkSync(path.join(OUT, f)); });
let changed = 0;
names.forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== want[f]) { fs.writeFileSync(p, want[f]); changed++; } });
console.log("fwd_vqr_md: " + N + " files (" + changed + " written)");
