/* build_dca_vqr_md.js v1.0 (01-Dec-2026): one small search file per lesson of DCA (PJ016, 498 lessons)
   for the video robot (VQR, office script vqr_khoj.js). Made from build_pl0_vqr_md.js v1.0 (same shape).
   Source: generator/data/dca_lessons_kNN.js (lesson number and title, the "# पाठ-N: शीर्षक" line, as the page generator
           reads it) + generator/data/dca_vqr_khoj.json (search words).
   Output: generator/data/dca_vqr_md/dca-001.md ... dca-498.md (front matter only; the same fields as the
   Digital Mitra and Python files: lesson_id, title, primary_search_intent_hi, supporting_queries_hi).
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_dca_vqr_md.js          (writes)
         node generator/build_dca_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "generator", "data", "dca_vqr_md");
const CHECK = process.argv.indexOf("--check") > -1;
const N = 498;
const { DCA_COURSE } = require("./data/dca_course_data.js");
const K = JSON.parse(fs.readFileSync(path.join(ROOT, "generator", "data", "dca_vqr_khoj.json"), "utf8"));
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };

const SRC = {};
DCA_COURSE.parts.forEach((p) => { Object.assign(SRC, require("./data/dca_lessons_k" + String(p.no).padStart(2, "0") + ".js").LESSONS); });
if (DCA_COURSE.totalLessons !== N || Object.keys(SRC).length !== N) fail("DCA must have " + N + " lessons");
if (!K || !Array.isArray(K.lessons) || K.lessons.length !== N) fail("dca_vqr_khoj.json must have " + N + " rows");
const byN = {};
K.lessons.forEach((r) => {
  if (!Number.isInteger(r.n) || r.n < 1 || r.n > N || byN[r.n]) fail("dca_vqr_khoj.json: bad or repeated lesson number " + r.n);
  if (typeof r.q !== "string" || !r.q.trim() || /[\r\n]/.test(r.q)) fail("lesson " + r.n + ": empty or broken search phrase");
  if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !x.trim() || /[\r\n]/.test(x))) fail("lesson " + r.n + ": need 3 supporting phrases");
  byN[r.n] = r;
});
const one = (s) => String(s).replace(/\s+/g, " ").trim();
const want = {};
for (let n = 1; n <= N; n++) {
  const m = /^# पाठ-(\d+):\s*(.+)$/m.exec(SRC[String(n)] || "");
  if (!m || +m[1] !== n) fail("lesson " + n + ": no '# पाठ-" + n + ": ...' title line");
  const r = byN[n];
  if (!r) fail("no search words for lesson " + n);
  const id = "dca-" + String(n).padStart(3, "0");
  want[id + ".md"] = "---\n" +
    "lesson_id: " + id + "\n" +
    "title: " + one(m[2]) + "\n" +
    "course: डीसीए: कंप्यूटर एप्लिकेशन (DCA)\n" +
    "primary_search_intent_hi: " + one(r.q) + "\n" +
    "supporting_queries_hi: " + JSON.stringify(r.s.map(one)) + "\n" +
    "made_by: generator/build_dca_vqr_md.js v1.0 (from dca_lessons_kNN.js + dca_vqr_khoj.json)\n" +
    "---\n";
}
const names = Object.keys(want).sort();
if (names.length !== N) fail("expected " + N + " files, got " + names.length);
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
  const extra = have.filter((f) => !want[f]), bad = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== want[f]);
  if (extra.length || bad.length) { console.log("not as made: " + bad.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); process.exit(1); }
  console.log("dca_vqr_md: " + N + " files exactly as made");
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach((f) => { if (!want[f]) fs.unlinkSync(path.join(OUT, f)); });
let changed = 0;
names.forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== want[f]) { fs.writeFileSync(p, want[f]); changed++; } });
console.log("dca_vqr_md: " + N + " files (" + changed + " written)");
