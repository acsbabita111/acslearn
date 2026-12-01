/* build_wld_vqr_md.js v1.0 (01-Dec-2026): one small search file per lesson of the Welding course (SE021, 630 lessons)
   for the video robot (VQR, office script vqr_khoj.js). Same shape as build_ecom_vqr_md.js v1.0.
   Source: generator/data/welding_lessons_data.js (lesson number and title, as the page generator build_course_pages.js
           reads them) + generator/data/wld_vqr_khoj.json (search words, one row per lesson).
   Output: generator/data/wld_vqr_md/wld-001.md ... wld-630.md (front matter only; the same fields as the Digital Mitra,
   Python, DCA, E-Commerce and Two-Wheeler files: lesson_id, title, primary_search_intent_hi, supporting_queries_hi).
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_wld_vqr_md.js          (writes)
         node generator/build_wld_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "generator", "data", "wld_vqr_md");
const CHECK = process.argv.indexOf("--check") > -1;
const N = 630;
const { WELDING_COURSE, WELDING_LESSONS } = require("./data/welding_lessons_data.js");
const K = JSON.parse(fs.readFileSync(path.join(ROOT, "generator", "data", "wld_vqr_khoj.json"), "utf8"));
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };

if (WELDING_COURSE.totalLessons !== N || WELDING_LESSONS.length !== N) fail("Welding must have " + N + " lessons");
if (!K || !Array.isArray(K.lessons) || K.lessons.length !== N) fail("wld_vqr_khoj.json must have " + N + " rows");
const byN = {};
K.lessons.forEach((r) => {
  if (!Number.isInteger(r.n) || r.n < 1 || r.n > N || byN[r.n]) fail("wld_vqr_khoj.json: bad or repeated lesson number " + r.n);
  if (typeof r.q !== "string" || !r.q.trim() || /[\r\n]/.test(r.q)) fail("lesson " + r.n + ": empty or broken search phrase");
  if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !x.trim() || /[\r\n]/.test(x))) fail("lesson " + r.n + ": need 3 supporting phrases");
  /* "crack" is in the robot's banned word list (vqr_core.js GLOBAL_PROHIBITED): never search with it */
  if ([r.q].concat(r.s).some((x) => /crack|क्रैक/i.test(x))) fail("lesson " + r.n + ": the banned word 'crack' in a search phrase");
  byN[r.n] = r;
});
const one = (s) => String(s).replace(/\s+/g, " ").trim();
const want = {};
WELDING_LESSONS.forEach((l, i) => {
  const n = i + 1;
  if (l.num !== n) fail("lesson " + n + ": number in welding_lessons_data.js is " + l.num);
  if (!one(l.title)) fail("lesson " + n + ": no title");
  const r = byN[n];
  if (!r) fail("no search words for lesson " + n);
  const id = "wld-" + String(n).padStart(3, "0");
  want[id + ".md"] = "---\n" +
    "lesson_id: " + id + "\n" +
    "title: " + one(l.title) + "\n" +
    "course: वेल्डिंग (Welding) कोर्स\n" +
    "primary_search_intent_hi: " + one(r.q) + "\n" +
    "supporting_queries_hi: " + JSON.stringify(r.s.map(one)) + "\n" +
    "made_by: generator/build_wld_vqr_md.js v1.0 (from welding_lessons_data.js + wld_vqr_khoj.json)\n" +
    "---\n";
});
const names = Object.keys(want).sort();
if (names.length !== N) fail("expected " + N + " files, got " + names.length);
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
  const extra = have.filter((f) => !want[f]), bad = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== want[f]);
  if (extra.length || bad.length) { console.log("not as made: " + bad.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); process.exit(1); }
  console.log("wld_vqr_md: " + N + " files exactly as made");
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach((f) => { if (!want[f]) fs.unlinkSync(path.join(OUT, f)); });
let changed = 0;
names.forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== want[f]) { fs.writeFileSync(p, want[f]); changed++; } });
console.log("wld_vqr_md: " + N + " files (" + changed + " written)");
