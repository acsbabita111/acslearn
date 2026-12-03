/* build_silai_vqr_md.js v1.1 (02-Dec-2026): one small search file per QUESTION of the two tailoring courses
   v1.1 (Founder, 02-Dec-2026: "सिलाई में हर पन्ने की एक खोज वाला तरीक़ा अपनाएँ"): every file also gets page_query_hi,
        the ONE search phrase of its lesson page. The robot (vqr_khoj.js v0.6.0) searches YouTube once per page with it
        (50 results) and then picks the best video for each of the 5 questions from those results, with each question's
        own words. 329 searches instead of 1,645. page_query_hi = the page heading (title in the lesson data), with the
        part in brackets removed and "-" or ":" made a space. A page that needs a better phrase gets a row in PAGE_Q below
        (none yet). The 5 files of one page always carry the same page_query_hi.
   v1.0 (02-Dec-2026):
   for the video robot (VQR, office script vqr_khoj.js). Founder, 01-Dec-2026: "one public YouTube video per question".
   Quality plan stage 2 (Founder, 02-Dec-2026: "अब आगे").
   Source: generator/data/silai_lessons_m01.js ... m08.js (the same lesson data the page generator build_silai_pages.js
           reads): each lesson has 5 questions (q) and, for each question, one search phrase and 3 supporting phrases (vqr).
   Output: generator/data/silai1_vqr_md/tg-NNN-qK.md  (part 1, course SE010, 245 lessons x 5 = 1,225 files)
           generator/data/silai2_vqr_md/tg-NNN-qK.md  (part 2, course SE027,  84 lessons x 5 =   420 files)
   Front matter only; the same fields as the other courses: lesson_id, title, primary_search_intent_hi, supporting_queries_hi.
   lesson_id = tg-NNN-qK: NNN = the start of the lesson page name, K = the question number (the page section id="prashn-K").
   title = the question itself (the robot also takes its words to check that a video title fits).
   These files are only for the robot. No page is made from them; the lesson pages stay as they are.
   Use:  node generator/build_silai_vqr_md.js          (writes)
         node generator/build_silai_vqr_md.js --check  (writes nothing; exit 1 if any file is not exactly as made) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const CHECK = process.argv.indexOf("--check") > -1;
const VER = "v1.1";
const PARTS = {
  1: { dir: "silai1_vqr_md", course: "SE010", slug: "silai-katai-dress-making", n: 245 },
  2: { dir: "silai2_vqr_md", course: "SE027", slug: "silai-vyavsay-boutique", n: 84 }
};
const fail = (m) => { console.log("[STOP] " + m); process.exit(1); };
/* the robot's banned, caution and news words (vqr_core.js GLOBAL_PROHIBITED, CAUTION, NEWS): never search with them.
   Whole words only, as the robot matches them (same list as build_fwd_vqr_md.js). */
const NO_LIST = ["crack", "क्रैक", "betting", "सट्टा", "जुआ", "casino", "rummy", "रमी", "teen patti", "adult", "sexy", "सेक्सी", "dating", "डेटिंग",
  "mod apk", "otp bypass", "hack", "हैक", "trick", "ट्रिक", "jugaad", "जुगाड़", "loan app", "लोन ऐप", "guarantee", "गारंटी",
  "news", "न्यूज", "समाचार", "खबर", "breaking", "vacancy", "vacancies", "वैकेंसी", "भर्ती", "bharti", "recruitment", "admit card", "apply date"];
const EDGE = "[^a-z0-9ऀ-ॿ]";
const NO_WORDS = new RegExp("(^|" + EDGE + ")(" + NO_LIST.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")s?(?=$|" + EDGE + ")", "i");
const one = (s) => String(s).replace(/\s+/g, " ").trim();
/* 8 search phrases in the lesson data carry a word the robot rejects in a video title (breaking, adult, trick, loan app).
   Searching with them would only bring videos that the robot throws out. Here (not in the lesson data, which comes from the
   factory) each such phrase gets the same meaning without that word. Every row must still be found in the data: if the data
   changes, this file stops with a clear message, so no fix is applied silently to a phrase it was not written for. */
const SWAP = {
  "TG-L022|5|s2": ["thread breaking sewing machine fix", "sewing machine thread snapping fix"],
  "TG-L023|5|s3": ["sewing machine thread breaking fix", "sewing machine thread keeps snapping fix"],
  "TG-L091|3|s1": ["baby skin vs adult skin", "baby skin care sensitive skin hindi"],
  "TG-L167|3|s2": ["cyber fraud tricks explained Hindi", "cyber fraud se kaise bachen Hindi"],
  "TG-L217|3|s1": ["Reilly law of retail gravitation breaking point", "Reilly law of retail gravitation formula"],
  "TG-L217|3|s3": ["breaking point formula example", "retail gravitation formula example"],
  "TG-L284|5|q": ["फर्जी लोन ऐप से कैसे बचें RBI", "फर्जी कर्ज़ ऐप से कैसे बचें RBI"],
  "TG-L284|5|s3": ["illegal loan app warning hindi", "illegal lending app warning hindi"]
};
const usedSwap = {};
/* (v1.1) a better page search phrase for a page, if one is ever needed: "TG-Lnnn": "phrase". None yet. */
const PAGE_Q = {};
function pageQuery(l) {
  const own = PAGE_Q[l.id];
  const t = own !== undefined ? own : String(l.title).replace(/\([^()]*\)/g, " ").replace(/[-:\u2013\u2014,]/g, " ");
  const q = one(t);
  if (!q || q.length > 120) fail("lesson " + l.id + ": page search phrase empty or too long: \"" + q + "\"");
  if (/[()\[\]{}<>]/.test(q)) fail("lesson " + l.id + ": page search phrase has a bracket: \"" + q + "\"");
  if (NO_WORDS.test(q)) fail("lesson " + l.id + ": a banned, caution or news word in the page search phrase \"" + q + "\"");
  return q;
}
function phrase(lessonId, k, slot, text) {
  const key = lessonId + "|" + k + "|" + slot, w = SWAP[key];
  if (!w) return one(text);
  if (one(text) !== w[0]) fail("search-phrase fix " + key + ": the data now says \"" + one(text) + "\", not \"" + w[0] + "\"");
  usedSwap[key] = 1;
  return w[1];
}

/* course names from courses_data.js (read as text, never run), so the robot log uses the live names */
const CD = fs.readFileSync(path.join(ROOT, "assets", "courses_data.js"), "utf8");
function nameHi(id) {
  const m = CD.match(new RegExp('"id": "' + id + '"[^}]*?"name_hi": "([^"]+)"'));
  if (!m) fail("courses_data.js: no name_hi for " + id);
  return m[1];
}

let ALL = [];
for (let i = 1; i <= 8; i++) ALL = ALL.concat(require("./data/silai_lessons_m0" + i + ".js").SILAI_LESSONS);
const want = { 1: {}, 2: {} };
const seenN = {};
ALL.forEach((l) => {
  const P = PARTS[l.part];
  if (!P) fail("lesson " + l.id + ": part must be 1 or 2");
  const nnn = String(l.n).padStart(3, "0");
  if (seenN[nnn]) fail("lesson number " + nnn + " used twice");
  seenN[nnn] = 1;
  if (typeof l.slug !== "string" || l.slug.indexOf("tg-" + nnn + "-") !== 0) fail("lesson " + l.id + ": page name does not start with tg-" + nnn + "-");
  if (l.url !== "/courses/hi/" + P.slug + "/" + l.slug + ".html") fail("lesson " + l.id + ": page address is not in " + P.slug);
  if (!fs.existsSync(path.join(ROOT, l.url.slice(1)))) fail("lesson " + l.id + ": the page " + l.url + " is not in the repo");
  if (!Array.isArray(l.q) || l.q.length !== 5) fail("lesson " + l.id + ": need 5 questions");
  if (!Array.isArray(l.vqr) || l.vqr.length !== 5) fail("lesson " + l.id + ": need 5 search rows (one per question)");
  const course = nameHi(P.course), pq = pageQuery(l);
  for (let k = 0; k < 5; k++) {
    const q = one(l.q[k]), r = l.vqr[k];
    if (!q || /[\r\n]/.test(l.q[k])) fail("lesson " + l.id + " question " + (k + 1) + ": empty");
    if (!r || typeof r.q !== "string" || !one(r.q)) fail("lesson " + l.id + " question " + (k + 1) + ": empty search phrase");
    if (!Array.isArray(r.s) || r.s.length !== 3 || r.s.some((x) => typeof x !== "string" || !one(x))) fail("lesson " + l.id + " question " + (k + 1) + ": need 3 supporting phrases");
    const main = phrase(l.id, k + 1, "q", r.q), sup = r.s.map((x, j) => phrase(l.id, k + 1, "s" + (j + 1), x));
    if ([main].concat(sup).some((x) => NO_WORDS.test(x))) fail("lesson " + l.id + " question " + (k + 1) + ": a banned, caution or news word in a search phrase");
    const id = "tg-" + nnn + "-q" + (k + 1);
    want[l.part][id + ".md"] = "---\n" +
      "lesson_id: " + id + "\n" +
      "title: " + q + "\n" +
      "course: " + course + "\n" +
      "primary_search_intent_hi: " + main + "\n" +
      "supporting_queries_hi: " + JSON.stringify(sup) + "\n" +
      "page_query_hi: " + pq + "\n" +
      "made_by: generator/build_silai_vqr_md.js " + VER + " (from silai_lessons_m01..m08.js)\n" +
      "---\n";
  }
});

const unused = Object.keys(SWAP).filter((k) => !usedSwap[k]);
const unusedPq = Object.keys(PAGE_Q).filter((k) => !ALL.some((l) => l.id === k));
if (unusedPq.length) fail("page search phrase row for a lesson that is not in the data: " + unusedPq.join(", "));
if (unused.length) fail("search-phrase fix not used (lesson data changed?): " + unused.join(", "));
let bad = 0;
[1, 2].forEach((p) => {
  const P = PARTS[p], W = want[p], names = Object.keys(W).sort(), OUT = path.join(ROOT, "generator", "data", P.dir);
  if (names.length !== P.n * 5) fail(P.course + ": expected " + (P.n * 5) + " files, got " + names.length);
  if (CHECK) {
    const have = fs.existsSync(OUT) ? fs.readdirSync(OUT).sort() : [];
    const extra = have.filter((f) => !W[f]), diff = names.filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== W[f]);
    if (extra.length || diff.length) { bad++; console.log(P.dir + ": not as made: " + diff.slice(0, 10).join(", ") + (extra.length ? " | extra: " + extra.slice(0, 10).join(", ") : "")); }
    else console.log(P.dir + ": " + names.length + " files exactly as made (" + P.course + ", " + P.n + " lessons x 5 questions)");
    return;
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.readdirSync(OUT).forEach((f) => { if (!W[f]) fs.unlinkSync(path.join(OUT, f)); });
  let changed = 0;
  names.forEach((f) => { const fp = path.join(OUT, f); if (!fs.existsSync(fp) || fs.readFileSync(fp, "utf8") !== W[f]) { fs.writeFileSync(fp, W[f]); changed++; } });
  console.log(P.dir + ": " + names.length + " files (" + changed + " written)");
});
if (bad) process.exit(1);
