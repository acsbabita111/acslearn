/* build_twv_vqr_md.js v1.0 (01-Dec-2026): one small search file per lesson of the Two-Wheeler course (SE022, 466 lessons)
   for the video robot (VQR, office script vqr_khoj.js). Same shape as build_ecom_vqr_md.js v1.0.
   Source: the live lesson pages courses/hi/two-wheeler/twv-*.html (lesson id = page file name without .html; title = the
           <h1> after "अध्याय-X · पाठ-Y: ") + generator/data/twv_vqr_khoj.json (search words, one row per lesson id).
           The pages are the truth for this course: the old data file twv_course_data.js is stale (see sudhar_twv_mitra.js).
   Output: generator/data/twv_vqr_md/<lesson id>.md (front matter only; the same fields as the Digital Mitra, Python, DCA and
   E-Commerce files: lesson_id, title, primary_search_intent_hi, supporting_queries_hi).
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_twv_vqr_md.js          (writes)
         node generator/build_twv_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const DIR = path.join(ROOT, "courses", "hi", "two-wheeler");
const OUT = path.join(ROOT, "generator", "data", "twv_vqr_md");
const CHECK = process.argv.indexOf("--check") > -1;
const N = 466;
const PAGE_RE = /^(twv-\d{2}[a-z]?-\d{2}(?:-\d)?-[a-z0-9-]+)\.html$/;
const K = JSON.parse(fs.readFileSync(path.join(ROOT, "generator", "data", "twv_vqr_khoj.json"), "utf8"));
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };

const pages = fs.readdirSync(DIR).filter((f) => PAGE_RE.test(f)).sort();
if (pages.length !== N) fail("Two-Wheeler must have " + N + " lesson pages, found " + pages.length);
if (!K || !Array.isArray(K.lessons) || K.lessons.length !== N) fail("twv_vqr_khoj.json must have " + N + " rows");
const byId = {}, seenN = {};
K.lessons.forEach((r) => {
  if (!Number.isInteger(r.n) || r.n < 1 || r.n > N || seenN[r.n]) fail("twv_vqr_khoj.json: bad or repeated row number " + r.n);
  seenN[r.n] = 1;
  if (typeof r.id !== "string" || !/^twv-\d{2}[a-z]?-\d{2}(?:-\d)?-[a-z0-9-]+$/.test(r.id) || r.id.length > 64 || byId[r.id]) fail("row " + r.n + ": bad or repeated id " + r.id);
  if (typeof r.q !== "string" || !r.q.trim() || /[\r\n]/.test(r.q)) fail(r.id + ": empty or broken search phrase");
  if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !x.trim() || /[\r\n]/.test(x))) fail(r.id + ": need 3 supporting phrases");
  byId[r.id] = r;
});
const one = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const want = {};
pages.forEach((f) => {
  const id = PAGE_RE.exec(f)[1];
  const r = byId[id];
  if (!r) fail("no search words for " + id);
  const m = /<h1>अध्याय-[^<]*? · पाठ-[0-9.]+: ([\s\S]*?)<\/h1>/.exec(fs.readFileSync(path.join(DIR, f), "utf8"));
  if (!m || !one(m[1])) fail(f + ": no '<h1>अध्याय-X · पाठ-Y: ...' title line");
  want[id + ".md"] = "---\n" +
    "lesson_id: " + id + "\n" +
    "title: " + one(m[1]) + "\n" +
    "course: मोटरसाइकिल व टू-व्हीलर रिपेयरिंग कोर्स (Motorcycle & Two-Wheeler Repair)\n" +
    "primary_search_intent_hi: " + one(r.q) + "\n" +
    "supporting_queries_hi: " + JSON.stringify(r.s.map(one)) + "\n" +
    "made_by: generator/build_twv_vqr_md.js v1.0 (from the lesson pages + twv_vqr_khoj.json)\n" +
    "---\n";
});
const extraRows = Object.keys(byId).filter((id) => !want[id + ".md"]);
if (extraRows.length) fail("search words for pages that do not exist: " + extraRows.slice(0, 5).join(", "));
const names = Object.keys(want).sort();
if (names.length !== N) fail("expected " + N + " files, got " + names.length);
if (CHECK) {
  const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
  const extra = have.filter((f) => !want[f]), bad = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== want[f]);
  if (extra.length || bad.length) { console.log("not as made: " + bad.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); process.exit(1); }
  console.log("twv_vqr_md: " + N + " files exactly as made");
  process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach((f) => { if (!want[f]) fs.unlinkSync(path.join(OUT, f)); });
let changed = 0;
names.forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== want[f]) { fs.writeFileSync(p, want[f]); changed++; } });
console.log("twv_vqr_md: " + N + " files (" + changed + " written)");
