/* build_msh_vqr_md.js v1.0 (01-Dec-2026): one small search file per lesson of the Mushroom course (SE023, 627 lessons)
   for the video robot (VQR, office script vqr_khoj.js). Same shape as build_wld_vqr_md.js v1.0.
   Source: generator/data/mushroom_lessons_k01.js ... k12.js (lesson number and title, read exactly as the page generator
           build_mushroom_pages.js reads them: the line "# पाठ N — title") + generator/data/msh_vqr_khoj.json (search words).
   Output: generator/data/msh_vqr_md/msh-001.md ... msh-627.md (front matter only; the same fields as the other courses:
   lesson_id, title, primary_search_intent_hi, supporting_queries_hi).
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_msh_vqr_md.js          (writes)
         node generator/build_msh_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "generator", "data", "msh_vqr_md");
const CHECK = process.argv.indexOf("--check") > -1;
const N = 627;
const { MUSHROOM_COURSE } = require("./data/mushroom_course_data.js");
const SRC = {};
for (let k = 1; k <= 12; k++) Object.assign(SRC, require("./data/mushroom_lessons_k" + String(k).padStart(2, "0") + ".js").LESSONS);
const K = JSON.parse(fs.readFileSync(path.join(ROOT, "generator", "data", "msh_vqr_khoj.json"), "utf8"));
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };

if (MUSHROOM_COURSE.totalLessons !== N || Object.keys(SRC).length !== N) fail("Mushroom must have " + N + " lessons");
if (!K || !Array.isArray(K.lessons) || K.lessons.length !== N) fail("msh_vqr_khoj.json must have " + N + " rows");
const byN = {};
K.lessons.forEach((r) => {
  if (!Number.isInteger(r.n) || r.n < 1 || r.n > N || byN[r.n]) fail("msh_vqr_khoj.json: bad or repeated lesson number " + r.n);
  if (typeof r.q !== "string" || !r.q.trim() || /[\r\n]/.test(r.q)) fail("lesson " + r.n + ": empty or broken search phrase");
  if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !x.trim() || /[\r\n]/.test(x))) fail("lesson " + r.n + ": need 3 supporting phrases");
  /* the robot's banned, caution and news words (vqr_core.js) are never in a search phrase */
  const BAD = /(^|[^a-z0-9ऀ-ॿ])(crack|क्रैक|trick|ट्रिक|hack|हैक|jugaad|जुगाड़|guarantee|गारंटी|loan app|news|vacancy|भर्ती|bharti|recruitment)s?($|[^a-z0-9ऀ-ॿ])/i;
  if ([r.q].concat(r.s).some((x) => BAD.test(x))) fail("lesson " + r.n + ": a banned, caution or news word in a search phrase");
  byN[r.n] = r;
});
const one = (s) => String(s).replace(/\s+/g, " ").trim();
const want = {};
for (let n = 1; n <= N; n++) {
  const src = SRC[String(n)];
  const hm = src && src.match(/^# पाठ (\d+)\s*[—-]\s*(.+)$/m);
  if (!hm || parseInt(hm[1], 10) !== n) fail("lesson " + n + ": header not as the page generator reads it");
  const r = byN[n];
  if (!r) fail("no search words for lesson " + n);
  const id = "msh-" + String(n).padStart(3, "0");
  want[id + ".md"] = "---\n" +
    "lesson_id: " + id + "\n" +
    "title: " + one(hm[2]) + "\n" +
    "course: मशरूम उत्पादन व विपणन कोर्स\n" +
    "primary_search_intent_hi: " + one(r.q) + "\n" +
    "supporting_queries_hi: " + JSON.stringify(r.s.map(one)) + "\n" +
    "made_by: generator/build_msh_vqr_md.js v1.0 (from mushroom_lessons_k01-k12.js + msh_vqr_khoj.json)\n" +
    "---\n";
}
const names = Object.keys(want).sort();
if (names.length !== N) fail("expected " + N + " files, got " + names.length);
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
  const extra = have.filter((f) => !want[f]), bad = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== want[f]);
  if (extra.length || bad.length) { console.log("not as made: " + bad.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); process.exit(1); }
  console.log("msh_vqr_md: " + N + " files exactly as made");
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach((f) => { if (!want[f]) fs.unlinkSync(path.join(OUT, f)); });
let changed = 0;
names.forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== want[f]) { fs.writeFileSync(p, want[f]); changed++; } });
console.log("msh_vqr_md: " + N + " files (" + changed + " written)");
