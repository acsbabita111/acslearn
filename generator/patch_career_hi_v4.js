/* generator/patch_career_hi_v4.js : v1.0 (28-Dec-2026, Founder: audit hole 2). The career test is now in 45 languages (was 17) and
   every language has the same question bank. Runs once (says so when nothing is left). It changes only two things in career.html (Hindi) and in the 44
   tables generator/career_<code>_strings.js: the number of languages (17 -> 45, four sentences: nodes 043, 215, 221, 229) and the printed
   question count (22,729 -> the count of generator/data/apt_counts.json). The line "other categories have no questions yet" of
   zh, es, ar goes away: their bank now has questions for all 1,172 categories.
   After it: node generator/build_career_lang.js <code> for every language. */
"use strict";
const fs = require("fs"), path = require("path"), G = __dirname, ROOT = path.join(G, "..");
const NEW = JSON.parse(fs.readFileSync(path.join(G, "data/apt_counts.json"), "utf8")).bank.hi.toLocaleString("en-IN"), OLD = "22,729";
const stop = m => { console.error("⛔ patch_career_hi_v4: " + m); process.exit(1); };
const P = path.join(ROOT, "career.html"); let s = fs.readFileSync(P, "utf8"), out = [];
if (s.indexOf("17 भाषाओं में") < 0 && s.indexOf(OLD) < 0) { console.log("✅ पहले से नया"); process.exit(0); }
if (s.split("17 भाषाओं में").length !== 5) stop("हिंदी में 17 भाषाओं वाले वाक्य 4 नहीं");
if (s.split(OLD).length !== 5) stop("हिंदी में " + OLD + " ठीक 4 बार नहीं");
out.push([P, s.split("17 भाषाओं में").join("45 भाषाओं में").split(OLD).join(NEW)]);
for (const f of fs.readdirSync(G).filter(f => /^career_[a-z]+_strings\.js$/.test(f))) {
  const p = path.join(G, f); let n = 0;
  let L = fs.readFileSync(p, "utf8").split("\n").map(x => {
    if (/^\/\*(043|215|221|229)\*\//.test(x)) {
      const head = x.slice(0, 7), t = x.slice(7), h = t.match(/(?<![\d,.])(?<!\d[\-–])17(?![\d,.]\d|\d)/g) || [];
      if (h.length !== 1) stop(f + ": 17 एक बार नहीं: " + x.slice(0, 90));
      n++; x = head + t.replace(/(?<![\d,.])(?<!\d[\-–])17(?![\d,.]\d|\d)/, "45");
    }
    return x.split(OLD).join(NEW);
  });
  if (n !== 4) stop(f + ": 4 वाक्य नहीं (" + n + ")");
  L = L.filter(x => !/^\s*cover(Note|After):/.test(x));
  out.push([p, L.join("\n")]);
}
out.forEach(([p, t]) => fs.writeFileSync(p, t));
console.log("🏁 patch_career_hi_v4: " + out.length + " फ़ाइलें, गिनती " + NEW);
