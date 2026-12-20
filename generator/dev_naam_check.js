/* ============================================================
   generator/dev_naam_check.js v1.0 · 21-Dec-2026 (dev-tool, browser पर कभी नहीं जाती)
   Founder 21-Dec-2026 03:43: सार्वजनिक नाम अब «उद्यम यात्रा»। पुराना नाम किसी भाषा में कहीं न लौटे।
   यह रोबोट पूरी repo की पाठ-फ़ाइलें पढ़ता है:
     N1  पुराना हिंदी नाम (हर वर्तनी) कहीं नहीं
     N2  पुराना English नाम कहीं नहीं
     N3  13 भाषाओं के पुराने अनुवाद कहीं नहीं
     N4  नया नाम अपनी जगहों पर मौजूद (/udyam/, रिफंड पन्ना, तीनों प्रशिक्षु-पैनल, 13 भाषा-पैक)
   छूट (सिर्फ़ पुरानी डायरी, जो किसी उपयोगकर्ता को नहीं दिखती): CHANGELOG-sw.md, CHANGELOG-live.md,
   sw.js की वह एक पुरानी टिप्पणी-पंक्ति (v971), और यह फ़ाइल ख़ुद।
   कौन-सी फ़ाइलें: जो git में दर्ज हैं (वही GitHub पर जाती हैं)। repo-फ़ोल्डर में पड़ी कोई और फ़ाइल
   (जो git में नहीं है) पुराना नाम रखे, तो सिर्फ़ चेतावनी छपती है, चढ़ाई नहीं रुकती। git न चले, तो सब फ़ाइलें सख़्ती से।
   चलाना: node generator/dev_naam_check.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
const EXT = new Set([".html", ".js", ".json", ".md", ".css", ".txt", ".xml", ".svg", ".webmanifest", ".csv", ".mjs"]);
const SKIP_DIR = new Set([".git", "node_modules"]);
const SELF = path.join("generator", "dev_naam_check.js");
const DIARY = new Set(["CHANGELOG-sw.md", "CHANGELOG-live.md"]);

const HI = /बि(?:ज\u093c?|\u095b)न[ेै]?स[ \u00a0\-]*गे[मं]/;
const EN = /business[ \u00a0\-_]*game/i;
/* 13 भाषाओं के पुराने अनुवाद (पैनल-पैक में यही थे) */
const OLD_TR = {
  as: "ব্যৱসায় খেল", bn: "বিজনেস গেম", gu: "બિઝનેસ ગેમ", kn: "ಬಿಸಿನೆಸ್ ಗೇಮ್", ml: "ബിസിനസ് ഗെയി",
  mr: "व्यवसाय खेळ", ne: "व्यापार खेल", or: "ବ୍ୟବସାୟ ଖେଳ", pa: "ਬਿਜ਼ਨਸ ਗੇਮ", ta: "தொழில் விளையாட்ட",
  te: "వ్యాపార ఆట", ur: "بزنس گیم"
};
const OLD_LIST = [];
Object.keys(OLD_TR).forEach(function (k) {
  const t = OLD_TR[k];
  [t, t.normalize("NFC"), t.normalize("NFD")].forEach(function (f) { if (OLD_LIST.findIndex(x => x[1] === f) < 0) OLD_LIST.push([k, f]); });
});
/* नया नाम: हिंदी और 13 भाषाएँ */
const NEW_TR = {
  en: "Enterprise Journey", as: "উদ্যোগ যাত্ৰা", bn: "উদ্যোগ যাত্রা", gu: "ઉદ્યોગ યાત્રા", kn: "ಉದ್ಯಮ ಯಾತ್ರೆ", ml: "സംരംഭ യാത്ര",
  mr: "उद्योग यात्रा", ne: "उद्यम यात्रा", or: "ଉଦ୍ୟୋଗ ଯାତ୍ରା", pa: "ਉੱਦਮ ਯਾਤਰਾ", ta: "தொழில் பயணம்", te: "వ్యాపార యాత్ర", ur: "کاروباری سفر"
};
const NAYA = "उद्यम यात्रा";

let pass = 0, fail = 0, files = 0;
const bad = [], warn = [];
/* git में दर्ज फ़ाइलें (null = git नहीं चला: तब हर फ़ाइल सख़्ती से) */
let TRACKED = null;
try {
  const o = cp.execFileSync("git", ["-c", "core.quotepath=false", "ls-files", "-z"], { cwd: ROOT, maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }).toString("utf8");
  const L = o.split("\0").filter(Boolean);
  if (L.length > 3000) TRACKED = new Set(L);
} catch (e) { TRACKED = null; }
function ok(c, m) { if (c) pass++; else { fail++; console.log("❌ " + m); } }

function walk(dir) {
  let list;
  try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
  for (const d of list) {
    if (d.isDirectory()) { if (!SKIP_DIR.has(d.name)) walk(path.join(dir, d.name)); continue; }
    if (!d.isFile() || !EXT.has(path.extname(d.name).toLowerCase())) continue;
    const full = path.join(dir, d.name), rel = path.relative(ROOT, full);
    if (rel === SELF) continue;
    if (dir === ROOT && DIARY.has(d.name)) continue;
    let s;
    try { s = fs.readFileSync(full, "utf8"); } catch (e) { continue; }
    files++;
    if (rel === "sw.js") s = s.split("\n").filter(l => !(/^\/\/ पिछला 'v971'/.test(l))).join("\n");
    const strict = !TRACKED || TRACKED.has(rel.split(path.sep).join("/"));
    const put = function (a, b) { if (strict) bad.push([a, b]); else warn.push([a, b]); };
    if (HI.test(s)) put("N1 हिंदी", rel);
    if (s.indexOf("usiness") > -1 || s.indexOf("USINESS") > -1) { if (EN.test(s)) put("N2 English", rel); }
    for (const [k, f] of OLD_LIST) { if (s.indexOf(f) > -1) { put("N3 " + k, rel); break; } }
  }
}
walk(ROOT);

ok(files > 3000, "पाठ-फ़ाइलें बहुत कम पढ़ी गईं (" + files + "): repo-रूट ग़लत?");
ok(bad.filter(b => b[0].startsWith("N1")).length === 0, "N1 पुराना हिंदी नाम मिला: " + bad.filter(b => b[0].startsWith("N1")).slice(0, 12).map(b => b[1]).join(", "));
ok(bad.filter(b => b[0].startsWith("N2")).length === 0, "N2 पुराना English नाम मिला: " + bad.filter(b => b[0].startsWith("N2")).slice(0, 12).map(b => b[1]).join(", "));
ok(bad.filter(b => b[0].startsWith("N3")).length === 0, "N3 पुराना अनुवाद मिला: " + bad.filter(b => b[0].startsWith("N3")).slice(0, 12).map(b => b[0] + " " + b[1]).join(", "));

/* N4 नया नाम अपनी जगह */
function rd(p) { try { return fs.readFileSync(path.join(ROOT, p), "utf8"); } catch (e) { return ""; } }
function cnt(s, t) { return s.split(t).length - 1; }
const U = rd("udyam/index.html");
ok(cnt(U, NAYA) >= 5, "N4 /udyam/ पन्ने पर «उद्यम यात्रा» 5 से कम बार (" + cnt(U, NAYA) + ")");
ok(U.indexOf("शून्य से शिखर तक: उद्यम यात्रा") > -1, "N4 /udyam/ की सीढ़ी पर «शून्य से शिखर तक: उद्यम यात्रा» नहीं");
ok(U.indexOf("ग्लोबल साउथ के युवाओं को समर्पित उद्यम यात्रा") > -1, "N4 /udyam/ पर «ग्लोबल साउथ के युवाओं को समर्पित उद्यम यात्रा» नहीं");
ok(U.indexOf("यह उद्यम यात्रा के प्रवेश-शुल्क की व्यवस्था है") > -1, "N4 /udyam/ पर प्रवेश-शुल्क वाला वाक्य नहीं");
ok(rd("generator/data/udyam_game_src.html").indexOf(NAYA) > -1, "N4 स्रोत udyam_game_src.html में नया नाम नहीं");
ok(rd("refund.html").indexOf("उद्यम यात्रा बैज में शामिल नहीं है।") > -1, "N4 refund.html में नया वाक्य नहीं");
ok(rd("en/refund.html").indexOf("The Enterprise Journey is not included in the badge.") > -1, "N4 en/refund.html में नया वाक्य नहीं");
["student", "jobseeker", "entrepreneur"].forEach(function (h) {
  const D = rd("dashboard/" + h + "/index.html");
  ok(D.indexOf('data-nav="🏔️ उद्यम यात्रा"') > -1, "N4 dashboard/" + h + ": मेनू में «🏔️ उद्यम यात्रा» नहीं");
  ok(D.indexOf("🏔️ उद्यम यात्रा: सफलता के 15 दरवाज़े") > -1, "N4 dashboard/" + h + ": शीर्षक «उद्यम यात्रा: सफलता के 15 दरवाज़े» नहीं");
});
Object.keys(NEW_TR).forEach(function (l) {
  const P = rd("assets/i18n/panel_" + l + ".js"), J = rd("generator/data/panel_i18n/" + l + ".json");
  const t = NEW_TR[l];
  ok(P.normalize("NFC").indexOf(t.normalize("NFC")) > -1, "N4 भाषा-पैक " + l + ": नया नाम नहीं");
  let ui = null; try { ui = JSON.parse(J).ui; } catch (e) {}
  ok(ui && typeof ui["🏔️ उद्यम यात्रा"] === "string" && ui["🏔️ उद्यम यात्रा"].normalize("NFC").indexOf(t.normalize("NFC")) > -1, "N4 भाषा-data " + l + ": «🏔️ उद्यम यात्रा» का अनुवाद नहीं");
  ok(ui && Object.keys(ui).filter(k => k.indexOf(NAYA) > -1).length >= 6, "N4 भाषा-data " + l + ": नए नाम वाले 6 वाक्य नहीं");
});

if (warn.length) console.log("⚠️ चेतावनी: repo-फ़ोल्डर की " + warn.length + " फ़ाइल(ें) git में नहीं हैं और पुराना नाम रखती हैं (वेबसाइट पर नहीं जातीं): " + warn.slice(0, 8).map(b => b[1]).join(", "));
const MIN_CHECKS = 55;
if (pass + fail < MIN_CHECKS) { console.log("❌ जाँचें कम चलीं: " + (pass + fail) + " (कम से कम " + MIN_CHECKS + ")"); process.exit(1); }
if (fail) { console.log("❌ dev_naam_check: " + fail + " फेल (" + pass + " पास), फ़ाइलें " + files); process.exit(1); }
console.log("🏁 dev_naam_check v1.0 : " + pass + " पास, 0 फेल · " + files + " पाठ-फ़ाइलें पढ़ीं · " + (TRACKED ? "git में दर्ज फ़ाइलें सख़्ती से" : "git नहीं चला: सब फ़ाइलें सख़्ती से") + " · पुराना नाम किसी भाषा में नहीं, नया नाम «उद्यम यात्रा» अपनी जगह");
