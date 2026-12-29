/* lagao_patti.js v1.0 (29-Dec-2026): जिन पन्नों में साइट की पट्टी नहीं लिखी है, उनमें </body> से ठीक पहले acs-patti.js की एक पंक्ति।
   चलाना: node generator/lagao_patti.js  · जाँच: node generator/lagao_patti.js --check  (idempotent; पन्ने का और कोई अक्षर नहीं बदलता) */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, ".."), CHECK = process.argv.includes("--check");
const LINE = '<script src="/assets/acs-patti.js" defer></script>\n';
const list = ["join.html", "_JOIN_TEMPLATE.html", "registration-guide.html", "vani/en/index.html", "courses/hi/vocational/printer/index.html"];
for (const dir of ["", ...fs.readdirSync(R).filter(x => /^[a-z]{2,3}$/.test(x) && fs.statSync(path.join(R, x)).isDirectory())])
  for (const f of fs.readdirSync(path.join(R, dir))) if (/^rules-consent-[a-z0-9-]+\.html$/.test(f)) list.push(path.posix.join(dir, f));
let w = 0, bad = [];
for (const f of list) {
  const p = path.join(R, f), s = fs.readFileSync(p, "utf8");
  if (s.includes("/assets/acs-patti.js")) continue;
  const i = s.lastIndexOf("</body>"); if (i < 0) { bad.push(f + ": </body> नहीं"); continue; }
  if (CHECK) { bad.push(f); continue; }
  fs.writeFileSync(p, s.slice(0, i) + LINE + s.slice(i)); w++;
}
if (bad.length) { console.log("❌ पट्टी नहीं: " + bad.length + " पन्ने: " + bad.slice(0, 5).join(", ")); process.exit(1); }
console.log("🏁 lagao_patti: " + list.length + " पन्ने, नए " + w);
