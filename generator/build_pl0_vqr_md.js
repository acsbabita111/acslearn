/* build_pl0_vqr_md.js v1.0 (30-Nov-2026): one small search file per lesson of "पहला कोड: पायथन" (SE025)
   for the video robot (VQR, office script vqr_khoj.js).
   Source: generator/data/pl0_lessons_data.js (lesson number and title) + generator/data/pl0_vqr_khoj.json (search words).
   Output: generator/data/pl0_vqr_md/pl0-001.md ... pl0-218.md (front matter only; the same fields as the
   Digital Mitra lesson files: lesson_id, title, primary_search_intent_hi, supporting_queries_hi).
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_pl0_vqr_md.js          (writes)
         node generator/build_pl0_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "generator", "data", "pl0_vqr_md");
const CHECK = process.argv.indexOf("--check") > -1;
const { PL0_LESSONS } = require("./data/pl0_lessons_data.js");
const K = JSON.parse(fs.readFileSync(path.join(ROOT, "generator", "data", "pl0_vqr_khoj.json"), "utf8"));
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };

if (!Array.isArray(PL0_LESSONS) || PL0_LESSONS.length !== 218) fail("pl0_lessons_data.js must have 218 lessons");
if (!K || !Array.isArray(K.lessons) || K.lessons.length !== 218) fail("pl0_vqr_khoj.json must have 218 rows");
const byN = {};
K.lessons.forEach((r) => {
  if (!Number.isInteger(r.n) || r.n < 1 || r.n > 218 || byN[r.n]) fail("pl0_vqr_khoj.json: bad or repeated lesson number " + r.n);
  if (typeof r.q !== "string" || !r.q.trim() || /[\r\n]/.test(r.q)) fail("lesson " + r.n + ": empty or broken search phrase");
  if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !x.trim() || /[\r\n]/.test(x))) fail("lesson " + r.n + ": need 3 supporting phrases");
  byN[r.n] = r;
});
const one = (s) => String(s).replace(/\s+/g, " ").trim();
const want = {};
PL0_LESSONS.forEach((l) => {
  const r = byN[l.num];
  if (!r) fail("no search words for lesson " + l.num);
  const id = "pl0-" + String(l.num).padStart(3, "0");
  want[id + ".md"] = "---\n" +
    "lesson_id: " + id + "\n" +
    "title: " + one(l.title) + "\n" +
    "course: पहला कोड: पायथन (First Code: Python)\n" +
    "primary_search_intent_hi: " + one(r.q) + "\n" +
    "supporting_queries_hi: " + JSON.stringify(r.s.map(one)) + "\n" +
    "made_by: generator/build_pl0_vqr_md.js v1.0 (from pl0_lessons_data.js + pl0_vqr_khoj.json)\n" +
    "---\n";
});
const names = Object.keys(want).sort();
if (names.length !== 218) fail("expected 218 files, got " + names.length);
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
  const extra = have.filter((f) => !want[f]), bad = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== want[f]);
  if (extra.length || bad.length) { console.log("not as made: " + bad.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); process.exit(1); }
  console.log("pl0_vqr_md: 218 files exactly as made");
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach((f) => { if (!want[f]) fs.unlinkSync(path.join(OUT, f)); });
let n = 0;
names.forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== want[f]) { fs.writeFileSync(p, want[f]); n++; } });
console.log("pl0_vqr_md: 218 files (" + n + " written)");
