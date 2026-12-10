/* dev_lang_link_sync_check.js v1.0 (10-Dec-2026, Panel Audit v1.1)
   होल जिसकी यह रखवाली करता है: भाषा-पन्नों (English, বাংলা, ಕನ್ನಡ ...) के मेनू/बटन हिंदी पन्ने पर ले जाते थे
   (जैसे English करियर-पन्ने का "Courses" → /courses/hi/)।
   नियम: भाषा-पन्ने पर मेनू-पन्ने की कड़ी = उस भाषा का पन्ना (links.js का href_lang[code], वरना href_en);
   घर (home) और ब्रांड-लोगो = उसी भाषा का घर /code/।
   यह यंत्र बिना browser के, पन्ने की HTML पढ़ता है (script, style, टिप्पणी छोड़कर)।
   चलाओ: node generator/dev_lang_link_sync_check.js   (ROOT से) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const L = require("./lib_menu_lang.js").readLinks();
const uni = fs.readFileSync(path.join(ROOT, "assets/acs-universal.js"), "utf8");
const HOMES = Object.keys(JSON.parse(uni.match(/var ACS_LANG_HOMES = (\{[^}]*\})/)[1].replace(/(\w+):1/g, '"$1":1')));
let fails = 0, pages = 0, links = 0;
const bad = (m) => { fails++; if (fails <= 60) console.log("  ⛔ " + m); };

/* कौन-से पन्ने: हर भाषा-घर का होम, करियर, अभिरुचि, सीखने वाले के नियम + English के हाथ-बने पन्ने */
const files = [];
const add = (rel) => { if (fs.existsSync(path.join(ROOT, rel))) files.push(rel); };
for (const c of HOMES) {
  add(c + "/index.html");
  const dir = path.join(ROOT, c);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (/^(career|aptitude)[\w-]*\.html$|^rules-consent-learner\.html$/.test(f)) add(c + "/" + f);
}
["en/counseling.html", "en/mission.html", "en/industries/index.html", "en/verify/index.html", "vani/en/index.html", "courses/en/index.html"].forEach(add);
const codeOf = (rel) => { const p = rel.split("/"); return (p[0] === "vani" || p[0] === "courses") ? p[1] : p[0]; };

const strip = (s) => s.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, "");
for (const rel of [...new Set(files)]) {
  const code = codeOf(rel), s = strip(fs.readFileSync(path.join(ROOT, rel), "utf8"));
  pages++;
  const want = {};
  L.menu.forEach(m => {
    const exp = m.key === "home" ? (HOMES.indexOf(code) > -1 ? "/" + code + "/" : m.href_en) : ((m.href_lang && m.href_lang[code]) || m.href_en);
    if (exp && exp !== m.href) want[m.href] = exp;
  });
  const re = /<a\b([^>]*)>/g; let a;
  while ((a = re.exec(s))) {
    const attrs = a[1], h = (attrs.match(/\shref="([^"]*)"/) || [])[1];
    if (h == null) continue;
    links++;
    const p = h.split("#")[0].split("?")[0];
    if (/\sclass="[^"]*\bacs-brand\b/.test(attrs) && HOMES.indexOf(code) > -1 && p !== "/" + code + "/") bad(rel + ": ब्रांड-लोगो " + h + " (चाहिए /" + code + "/)");
    if (Object.prototype.hasOwnProperty.call(want, p) && !/\shreflang="hi"/.test(attrs)) bad(rel + ": हिंदी पन्ने की कड़ी " + h + " (चाहिए " + want[p] + ")");
  }
}
console.log("dev_lang_link_sync_check: पन्ने " + pages + " · कड़ियाँ " + links + " · भाषा-घर " + HOMES.length);
if (fails) { console.log("⛔ dev_lang_link_sync_check: " + fails + " fail"); process.exit(1); }
console.log("🏁 dev_lang_link_sync_check v1.0: हर भाषा-पन्ने के मेनू/लोगो अपनी भाषा पर");
