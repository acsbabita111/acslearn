/* ============================================================
   generator/sector_darj.js v1.3 (29-Nov-2026) : सेक्टर-नियम और नंबर-कतार का दर्ज-औज़ार
   नया नंबर देना, दूसरा नाम दर्ज करना, नया उद्यम-कार्ड बनाना या छापना, कार्ड का नाम बदलना, किसी कोर्स का सेक्टर या कार्ड-कोड लगाना: सबका यही एक रास्ता है।
   v1.3 (Founder, 29-Nov-2026: "पहले अपना सीरियल फिक्स करो … एक ही सेवा या वस्तु को दुबारा नंबर ना मिल जाए"):
     पूरी साइट की एक नंबर-कतार = generator/data/udyam_serial_ledger.json। नया नंबर = कतार का सबसे बड़ा + 1 (कार्ड-सूची का नहीं)।
     हर नए नाम की जाँच पूरी कतार और दूसरे नामों (generator/data/suchi/upnaam.json) से; मिले तो नया नंबर नहीं।
     हर नए नंबर का प्रकार (--prakar V वस्तु, S सेवा, D दोनों) ज़रूरी। नियमों का घर: generator/lib_suchi.js।
   हाथ से assets/udyam_data.js, कोर्स का कार्ड-कोड या खाते न बदलें: जाँच-यंत्र पकड़ लेगा।

   नए कोर्स का मिलान (Founder का नियम, 26-Nov-2026), कदम-दर-कदम:
     1. कोर्स का सेक्टर तय करें (24 में से एक; कहीं न बैठे तो 25 «उपरोक्त में कोई नहीं»)।
     2. उस सेक्टर की उद्यम-सूची देखें:
          node generator/sector_darj.js suchi --mg 3
          node generator/sector_darj.js suchi --khoj वेल्डिंग        (सब सेक्टर में शब्द खोजना)
     3क. कार्ड पहले से है → उसी का कोड लगाएँ:
          node generator/sector_darj.js course --id SE027 --udyam 116
     3ख. कार्ड नहीं है → नया कार्ड (नया serial अपने-आप = नंबर-कतार का सबसे बड़ा + 1), फिर उसका कोड लगाएँ:
          node generator/sector_darj.js card --mg 3 --name "नाम (English Name)" --slug english-name-business --prakar S
          node generator/sector_darj.js course --id SE027 --udyam <नया serial>
         नए कार्ड का परिचय-पन्ना (/udyam/<slug>.html) और sitemap बनना ज़रूरी है; उसके बिना दरवाज़ा बंद रहेगा।
     3ग. नया कार्ड अभी बन नहीं सकता, और Founder ने रुकने की मंज़ूरी दी है → «उपरोक्त में कोई नहीं» (कोड 0):
          node generator/sector_darj.js course --id SE027 --udyam 0 --muhar --karan "कारण और सुझाया कार्ड"
         (नाम मुहर की प्रतीक्षा-सूची में जुड़ता है; सूची की सीमा भरी हो तो आदेश रुक जाता है।)
     4. जाँच:  node generator/dev_sector_niyam_check.js
   v1.2: हर बदलाव के बाद यह औज़ार पूरा पोर्टल अपने-आप ताज़ा कर देता है (generator/portal_sync.js): निकली सूची, उद्यम-पन्ने,
         कार्ड के परिचय-पन्ने का कोर्स-बटन, निवेदन-फ़ॉर्म, भाषा-पैक, sitemap, और sw.js का संस्करण। अलग से कुछ चलाना नहीं पड़ता।
         कई आदेश एक साथ हों तो हर एक में --no-sync दें और अंत में एक बार: node generator/portal_sync.js --sw "कारण" --sw-always

   दूसरे आदेश:
     course --id <कोड> --udyam <serial> --badlo       पक्का हो चुका कार्ड-कोड बदलना (Founder के फ़ैसले के बाद ही)
     course --id <कोड> --udyam <serial> --mg-badlo    कोर्स का सेक्टर कार्ड वाला करना (Founder के फ़ैसले के बाद ही)
     mg --id <कोड> --mg <1 से 24>                     उस कोर्स का सेक्टर लिखना जिसके पन्ने अभी बने नहीं (कार्ड-कोड बाद में)
     naam --n <serial> --name "नया नाम (English)"       कार्ड का नाम बदलना (serial, पन्ना और सेक्टर वही रहते हैं)
     sector --n <serial> --mg <1 से 24> --badlo        कार्ड को दूसरे सेक्टर में ले जाना (Founder के फ़ैसले के बाद ही; serial वही)।
                                                      उस कार्ड पर कोड वाले कोर्स हों तो --saath जोड़ें: वे भी उसी सेक्टर में जाते हैं।
     net --key <tw|csc|it> --udyam <serial>           नेटवर्क-सेक्टर का कार्ड-कोड (taxonomy.js और मुहर की प्रतीक्षा-सूची, दोनों यही बदलता है)
     nambar --mg <1 से 24> --name "नाम (English)" --slug <पता> --prakar <V|S|D> --srot "स्रोत"
                                                      नई सूची की नई चीज़ को नंबर देना (कतार में, «पन्ना बाक़ी»; कार्ड-सूची में अभी नहीं)
     nambar --upnaam-se "दूसरा नाम" --mg <1 से 24> --slug <पता> --prakar <V|S|D>
                                                      टीम ने तय किया कि कोई दूसरा नाम अलग चीज़ है: उसे नया नंबर (नाम और स्रोत वहीं से)
     upnaam --n <serial> --name "नाम (English)" --srot "स्रोत"
                                                      नई सूची का नाम किसी पुरानी चीज़ का ही दूसरा नाम हो: उसी नंबर पर दर्ज (नया नंबर नहीं)
     prakashit --n <serial> [--invest "₹… से ₹…"]     «पन्ना बाक़ी» वाले नंबर का कार्ड छापना (परिचय-पन्ना पहले बना हो)
     khata-v2      कार्ड के खाते को नए रूप (पन्ना + नाम + सेक्टर) में लाना; एक ही बार
     kcode-banao   कोर्स के कोड का खाता पहली बार बनाना; एक ही बार
   हर आदेश में --root <folder> दिया जा सकता है (जाँच के लिए; आम काम में नहीं चाहिए)।
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const LIB = require("./lib_sector.js"), SU = require("./lib_suchi.js");
const stop = (m) => { console.error("⛔ sector_darj: " + m); process.exit(1); };
const argv = process.argv.slice(2), cmd = argv[0];
const opt = (k) => { const i = argv.indexOf("--" + k); return i > -1 ? argv[i + 1] : undefined; };
const flag = (k) => argv.indexOf("--" + k) > -1;
const ROOT = opt("root") ? path.resolve(opt("root")) : path.join(__dirname, "..");
const F = { cards: path.join(ROOT, "assets/udyam_data.js"), courses: path.join(ROOT, "assets/courses_data.js"),
  ledger: path.join(ROOT, LIB.F_LEDGER), cledger: path.join(ROOT, LIB.F_CLEDGER), seal: path.join(ROOT, "generator/data/sector_muhar.js"), net: path.join(ROOT, "generator/data/network/taxonomy.js") };
const NONE = LIB.NONE_NAME;

/* ---- v1.3: नंबर-कतार के साझा हिस्से (नियम का घर generator/lib_suchi.js) ---- */
const F_PRAKAR = path.join(ROOT, SU.F_PRAKAR), F_UPNAAM = path.join(ROOT, SU.F_UPNAAM);
const readJ = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const writeJ = (f, o) => fs.writeFileSync(f, JSON.stringify(o, null, 1) + "\n");
const nextSerial = (LG) => Math.max.apply(null, Object.keys(LG).map(Number)) + 1;
/* नया नाम: हिंदी और English दोनों चाहिए; पूरी कतार और दूसरे नामों में कहीं न हो (एक चीज़ = एक नंबर) */
function checkNewName(name, selfN, dropAlias) {
  const p = SU.parseName(name);
  if (!p || !p.h || !p.e || /[ऀ-ॿ]/.test(p.e)) stop("नाम दो हिस्सों में दें: देवनागरी नाम, फिर गोल कोष्ठक में English, जैसे \"बांस शिल्प (Bamboo Craft)\"");
  if (/[—–]/.test(name)) stop("नाम में लंबी डैश नहीं; उसकी जगह : लिखें");
  if (!SU.idKey(p.h) || !SU.idKey(p.e)) stop("नाम की पहचान-कुंजी ख़ाली है (नाम में अक्षर ही नहीं): «" + name + "»। ऐसा नाम कतार में नहीं जुड़ता।");   /* स्वतंत्र ऑडिट F3, 29-Nov-2026 */
  const S = SU.load(ROOT);
  if (dropAlias) S.UPNAAM = Object.assign({}, S.UPNAAM, { upnaam: S.UPNAAM.upnaam.filter((a) => a !== dropAlias && !(a.h === dropAlias.h && a.serial === dropAlias.serial)) });
  const hit = SU.findName(S, p.h, p.e);
  if (hit && hit.serial !== selfN) stop("यह नाम पहले से नंबर " + SU.ucode(hit.serial) + " का " + hit.kind + " है (serial " + hit.serial + "): «" + S.LEDGER[hit.serial].n + "»। " +
    "नया नंबर नहीं बनेगा। वही चीज़ है तो उसी नंबर पर रहें; सचमुच अलग चीज़ है तो नाम में फ़र्क़ साफ़ लिखें।");
  return p;
}
function needPrakar() { const k = String(opt("prakar") || "").toUpperCase(); if (SU.PRAKAR.indexOf(k) < 0) stop("--prakar दें: V (वस्तु), S (सेवा) या D (दोनों)"); return k; }
function setPrakar(n, k) { if (!fs.existsSync(F_PRAKAR)) return; const P = readJ(F_PRAKAR); P.card[String(n)] = k; writeJ(F_PRAKAR, P); }
function slugFree(LG, slug) { const u = "/udyam/" + slug + ".html"; const n = Object.keys(LG).find((k) => LG[k].u === u); if (n) stop("यह पन्ना-पता पहले से नंबर " + n + " का है: " + u); return u; }

/* text में start पर खुले कोष्ठक का जोड़ीदार ढूँढना (string के भीतर के कोष्ठक छोड़कर) */
function matchEnd(s, start) {
  const open = s[start], close = open === "{" ? "}" : "]"; let d = 0, inStr = false;
  for (let i = start; i < s.length; i++) { const ch = s[i];
    if (inStr) { if (ch === "\\") i++; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') inStr = true; else if (ch === open) d++; else if (ch === close) { d--; if (d === 0) return i; } }
  return -1;
}
const writeLedger = (obj) => { const k = Object.keys(obj).map(Number).sort((a, b) => a - b); fs.writeFileSync(F.ledger, "{\n" + k.map((n) => '"' + n + '": ' + JSON.stringify(obj[n])).join(",\n") + "\n}\n"); };
const writeCLedger = (obj) => { fs.writeFileSync(F.cledger, "{\n" + Object.keys(obj).map((id) => JSON.stringify(id) + ": " + JSON.stringify(obj[id])).join(",\n") + "\n}\n"); };
const ledgerV2 = (L) => !!L && Object.keys(L).every((k) => L[k] && typeof L[k] === "object");
const needLedgers = (D) => { if (!ledgerV2(D.LEDGER)) stop("कार्ड का खाता नहीं है या पुराने रूप में है; पहले khata-v2"); if (!D.CLEDGER) stop("कोर्स के कोड का खाता नहीं है; पहले kcode-banao"); };

/* कोर्स की पंक्ति ढूँढना और उसमें खाने बदलना */
function courseRow(s, id) {
  const key = '{"id": ' + JSON.stringify(id) + ", ";
  if (s.split(key).length !== 2) stop("कोर्स की पंक्ति ठीक एक बार नहीं मिली: " + id);
  const a = s.indexOf(key), e = matchEnd(s, a); if (e < 0) stop("कोर्स की पंक्ति का अंत नहीं मिला");
  return { key, a, e, obj: s.slice(a, e + 1) };
}
function setField(row, name, val) {   /* name = udyam या mg; पंक्ति की सबसे ऊपरी परत में */
  const re = new RegExp('"' + name + '": -?\\d+', "g"), hits = row.obj.match(re) || [];
  if (hits.length > 1) stop(name + " खाना एक से ज़्यादा बार");
  row.obj = hits.length ? row.obj.replace(re, '"' + name + '": ' + val) : row.key + '"' + name + '": ' + val + ", " + row.obj.slice(row.key.length);
}

/* मुहर की प्रतीक्षा-सूची (PRATIKSHA.courses) में नाम जोड़ना या हटाना; टिप्पणियाँ बची रहती हैं */
function sealCourses(addId, addWhy, removeId) { return sealList("courses", addId, addWhy, removeId); }
function sealList(which, addId, addWhy, removeId) {
  let s = fs.readFileSync(F.seal, "utf8"); const mark = "  " + which + ": [";
  if (s.split(mark).length !== 2) stop("मुहर में प्रतीक्षा-सूची की जगह नहीं मिली");
  const a = s.indexOf(mark) + mark.length, e = s.indexOf("\n  ]", a); if (e < 0) stop("मुहर में प्रतीक्षा-सूची का अंत नहीं मिला");
  const rows = [];
  for (const ln of s.slice(a, e).split("\n")) { if (!ln.trim()) continue;
    const m = ln.match(/^\s*"([^"]+)",?\s*(\/\*.*\*\/)?\s*$/); if (!m) stop("मुहर की प्रतीक्षा-सूची की पंक्ति समझ नहीं आई: " + ln.trim());
    rows.push({ id: m[1], c: m[2] || "" }); }
  let out = rows.filter((r) => r.id !== removeId);
  if (addId && !out.some((r) => r.id === addId)) out.push({ id: addId, c: "/* " + String(addWhy).replace(/\*\//g, "").trim() + " */" });
  const body = out.map((r, i) => '    "' + r.id + '"' + (i < out.length - 1 ? "," : "") + (r.c ? "   " + r.c : "")).join("\n");
  fs.writeFileSync(F.seal, s.slice(0, a) + (out.length ? "\n" + body : "") + s.slice(e));
  const now = LIB.load(ROOT).seal.PRATIKSHA[which];
  if (now.join(",") !== out.map((r) => r.id).join(",")) stop("मुहर लिखने के बाद सूची नहीं मिली");
  return now;
}

/* v1.2: हर बदलाव के बाद पूरा पोर्टल अपने-आप ताज़ा (generator/portal_sync.js): निकली सूची, उद्यम-पन्ने, परिचय-पन्नों के कोर्स-बटन,
   निवेदन-फ़ॉर्म, भाषा-पैक, sitemap, और sw.js का संस्करण। --no-sync दें तो नहीं चलता (कई आदेश एक साथ हों; अंत में एक बार चला लें)।
   --root (जाँच का अलग folder) में कभी नहीं चलता। */
function syncAfter(note) {
  if (opt("root")) return;
  if (flag("no-sync")) { console.log("   (--no-sync) अंत में एक बार चलाएँ: node generator/portal_sync.js --sw \"कारण\" --sw-always"); return; }
  console.log("\n── अब पूरा पोर्टल अपने-आप ताज़ा हो रहा है (generator/portal_sync.js) ──");
  const r = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "portal_sync.js"), "--sw", note, "--sw-always"], { cwd: ROOT, stdio: "inherit" });
  if (r.status !== 0) { console.log("⚠️ बदलाव दर्ज हो गया है, पर पोर्टल अभी पूरा ताज़ा नहीं। ऊपर लिखी बातें ठीक करके चलाएँ: node generator/portal_sync.js"); process.exit(3); }
}

if (cmd === "khata-v2") {
  const D = LIB.load(ROOT); if (!D.LEDGER) stop("खाता है ही नहीं");
  if (ledgerV2(D.LEDGER)) stop("खाता पहले से नए रूप में है। यह आदेश एक ही बार चलता है।");
  const o = {}; D.CARDS.forEach((c, i) => { if (c.n !== i + 1) stop("serial लगातार नहीं: " + c.n);
    if (D.LEDGER[c.n] !== c.intro) stop("पुराने खाते से मेल नहीं: serial " + c.n + " (पहले यह ठीक करें)"); o[c.n] = { u: c.intro, n: c.name, mg: c.mg }; });
  if (Object.keys(D.LEDGER).length !== D.CARDS.length) stop("पुराने खाते की गिनती कार्डों से अलग");
  writeLedger(o); console.log("✅ कार्ड का खाता नए रूप में: " + D.CARDS.length + " serial, हर एक के साथ पन्ना, नाम और सेक्टर");
}
else if (cmd === "kcode-banao") {
  if (fs.existsSync(F.cledger)) stop("कोर्स के कोड का खाता पहले से है। उसे दोबारा नहीं बनाया जाता।");
  const D = LIB.load(ROOT), o = {}; D.COURSES.forEach((c) => { if (c.udyam !== undefined) o[c.id] = LIB.codeOf(c.mg, c.udyam); });
  writeCLedger(o); console.log("✅ कोर्स के कोड का खाता बना: " + Object.keys(o).length + " कोर्स");
}
else if (cmd === "suchi") {
  const D = LIB.load(ROOT), mg = opt("mg") !== undefined ? +opt("mg") : null, q = (opt("khoj") || "").toLowerCase();
  if (mg !== null && !LIB.okMg25(mg)) stop("--mg 1 से 25 के बीच हो");
  const L = D.CARDS.filter((c) => (mg === null || c.mg === mg) && (!q || c.name.toLowerCase().indexOf(q) > -1));
  for (const c of L) console.log("  serial " + c.n + " · सेक्टर " + c.mg + " " + D.MG[c.mg].n + " · " + c.name);
  if (mg !== null && !q) console.log("  कोड 0 · सेक्टर " + mg + " " + LIB.sectorName(D, mg) + " · «" + NONE + "» (सूची के सबसे नीचे; सिर्फ़ Founder की मंज़ूरी से)");
  console.log(L.length + " कार्ड मिले" + (mg !== null ? " (सेक्टर " + mg + " " + LIB.sectorName(D, mg) + ")" : "") + (q ? " · खोज: " + q : ""));
}
else if (cmd === "card") {
  const D = LIB.load(ROOT), mg = +opt("mg"), name = (opt("name") || "").trim(), slug = (opt("slug") || "").trim(), invest = opt("invest") || "₹0 से ₹200 करोड़";
  if (!LIB.okMg(mg)) stop("--mg 1 से 24 के बीच हो (24 सेक्टर अटल हैं; 25वाँ «" + NONE + "» ख़ाली कार्ड है, उसमें कार्ड नहीं बनता)");
  if (name.length < 3) stop("--name दें: देवनागरी नाम, फिर गोल कोष्ठक में English");
  if (LIB.normName(name) === NONE) stop("यह नाम «" + NONE + "» कार्ड का है; वह पहले से हर सूची के नीचे है");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 60) stop("--slug सिर्फ़ छोटे Roman अक्षर, अंक और - (अधिकतम 60)");
  const prakar = needPrakar(); needLedgers(D);
  const intro = slugFree(D.LEDGER, slug);
  if (D.CARDS.some((c) => c.intro === intro)) stop("इस slug का कार्ड पहले से है: " + intro);
  checkNewName(name, null);
  const n = nextSerial(D.LEDGER);          /* नंबर-कतार का सबसे बड़ा + 1 («पन्ना बाक़ी» वाले नंबर भी गिने जाते हैं) */
  if (D.LEDGER[n] !== undefined) stop("खाते में serial " + n + " पहले से है");
  let s = fs.readFileSync(F.cards, "utf8"); const a = s.indexOf("const ALL_SECTORS = ["); if (a < 0 || s.split("const ALL_SECTORS = [").length !== 2) stop("ALL_SECTORS की जगह नहीं मिली");
  const st = a + "const ALL_SECTORS = ".length, en = matchEnd(s, st); if (en < 0) stop("ALL_SECTORS का अंत नहीं मिला");
  const row = '{"n": ' + n + ', "name": ' + JSON.stringify(name) + ', "mg": ' + mg + ', "invest": ' + JSON.stringify(invest) + ', "intro": ' + JSON.stringify(intro) + "}";
  s = s.slice(0, en) + ", " + row + s.slice(en); fs.writeFileSync(F.cards, s);
  const led = Object.assign({}, D.LEDGER); led[n] = { u: intro, n: name, mg: mg }; writeLedger(led); setPrakar(n, prakar);
  const chk = LIB.load(ROOT); if (chk.CARDS.length !== D.CARDS.length + 1 || chk.CARDS[chk.CARDS.length - 1].n !== n) stop("लिखने के बाद गिनती नहीं मिली");
  console.log("✅ नया कार्ड: serial " + n + " (" + SU.ucode(n) + ") · सेक्टर " + mg + " " + D.MG[mg].n + " · " + name + " · प्रकार " + prakar + " · " + intro);
  console.log("   अब ज़रूरी (इनके बिना दरवाज़ा बंद रहेगा):");
  console.log("     1. इसका परिचय लिखें: generator/data/udyam_intro_mg" + ("0" + mg).slice(-2) + ".js में serial " + n + " की प्रविष्टि (slug: " + slug + ")।");
  console.log("     2. अभिरुचि के हर भाषा-पैक में इसका नाम: generator/data/aptitude/<भाषा>/udyam.txt में पंक्ति  " + n + "|<नाम>");
  console.log("     3. अभिरुचि-भंडार (server-पैकेज) में इसके 18 नए प्रश्न (Founder का नियम: हर नए नंबर पर 18)।");
  console.log("     4. फिर: node generator/portal_sync.js --sw \"नया उद्यम-कार्ड " + n + "\" --sw-always");
}
else if (cmd === "nambar") {
  /* नई सूची की नई चीज़: नंबर अभी, कार्ड बाद में (पन्ना बनने पर prakashit)।
     --upnaam-se "<दूसरे नाम का हिंदी रूप>": टीम ने तय किया कि कोई दूसरा नाम असल में अलग चीज़ है। वह दूसरा नाम हटता है,
     उसी नाम को नया नंबर मिलता है, और मिलान-रिकॉर्ड में उसका फ़ैसला "naya" होता है। पुराना नंबर जैसा था वैसा रहता है। */
  const D = LIB.load(ROOT), mg = +opt("mg"), slug = (opt("slug") || "").trim(), US = opt("upnaam-se");
  let alias = null;
  if (US !== undefined) { const U0 = readJ(F_UPNAAM); alias = U0.upnaam.find((a) => SU.idKey(a.h) === SU.idKey(US));
    if (!alias) stop("दूसरे नामों में यह नाम नहीं मिला: " + US); }
  const name = (opt("name") || (alias ? alias.h + " [" + alias.e + "]" : "")).trim(), srot = (opt("srot") || (alias ? alias.srot : "")).trim();
  if (!LIB.okMg(mg)) stop("--mg 1 से 24 के बीच हो (24 सेक्टर अटल हैं)");
  const prakar = needPrakar();
  if (LIB.normName(name) === NONE) stop("यह नाम «" + NONE + "» कार्ड का है");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 60) stop("--slug सिर्फ़ छोटे Roman अक्षर, अंक और - (अधिकतम 60)");
  if (srot.length < 4) stop("--srot दें: यह नाम किस सूची से आया (जैसे \"ODOP 2026 पंक्ति 412\" या \"रजिस्ट्रेशन का नया नाम\")");
  needLedgers(D); const u = slugFree(D.LEDGER, slug); checkNewName(name, null, alias);
  if (alias && SU.idKey(SU.parseName(name).h) !== SU.idKey(alias.h)) stop("--upnaam-se के साथ हिंदी नाम वही रहे जो दूसरे नाम का है: " + alias.h);
  const n = nextSerial(D.LEDGER), led = Object.assign({}, D.LEDGER);
  led[n] = { u: u, n: name.replace(/\s*\(([A-Za-z][^()]*)\)\s*$/, " [$1]"), mg: mg, sthiti: SU.PENDING, srot: srot }; writeLedger(led); setPrakar(n, prakar);
  if (alias) {
    const U = readJ(F_UPNAAM); U.upnaam = U.upnaam.filter((a) => !(a.h === alias.h && a.serial === alias.serial)); writeJ(F_UPNAAM, U);
    const tok = String(alias.srot).split(" ").pop(), dir = path.join(ROOT, SU.D_SUCHI);
    for (const f of fs.readdirSync(dir).filter((x) => /^milan_.+\.json$/.test(x))) {
      const M = readJ(path.join(dir, f)), x = (M.milan || []).find((y) => y.faisla === "samaan" && y.serial === alias.serial && y.srot === tok);
      if (!x) continue; x.faisla = "naya"; x.serial = n;
      const g = {}; M.milan.forEach((y) => { g[y.faisla] = (g[y.faisla] || 0) + 1; }); M.ginti = Object.assign({}, M.ginti, g); writeJ(path.join(dir, f), M);
    }
  }
  const chk = SU.load(ROOT), bad = SU.audit(chk, null); if (bad.length) stop("लिखने के बाद जाँच रुकी: " + bad.slice(0, 3).join(" ; "));
  console.log("✅ नया नंबर: " + SU.ucode(n) + " (serial " + n + ") · सेक्टर " + mg + " " + D.MG[mg].n + " · " + name + " · प्रकार " + prakar + " · «" + SU.PENDING + "»" +
    (alias ? " · पहले यह " + SU.ucode(alias.serial) + " का दूसरा नाम था (वह नंबर जैसा था वैसा)" : ""));
  console.log("   यह नंबर पक्का है: अब कभी नहीं बदलेगा, किसी और चीज़ को नहीं मिलेगा। रजिस्ट्रेशन की सूची में अभी से दिखेगा।");
  console.log("   कार्ड छापने के लिए: परिचय (generator/data/udyam_intro_mg" + ("0" + mg).slice(-2) + ".js, slug " + slug + "), फिर: node generator/sector_darj.js prakashit --n " + n);
  console.log("   अभिरुचि-भंडार (server-पैकेज) में इसके 18 नए प्रश्न भी (Founder का नियम)।");
  syncAfter("नया नंबर " + SU.ucode(n));
}
else if (cmd === "upnaam") {
  /* नई सूची का नाम पुरानी चीज़ का ही दूसरा नाम: वही नंबर, नाम दर्ज */
  const D = LIB.load(ROOT), n = +opt("n"), name = (opt("name") || "").trim(), srot = (opt("srot") || "").trim();
  if (!D.LEDGER || !D.LEDGER[n]) stop("नंबर-कतार में ऐसा serial नहीं: " + opt("n"));
  if (srot.length < 4) stop("--srot दें: यह नाम किस सूची से आया");
  const p = checkNewName(name, null), U = readJ(F_UPNAAM);
  U.upnaam.push({ h: p.h, e: p.e, serial: n, srot: srot }); writeJ(F_UPNAAM, U);
  const bad = SU.audit(SU.load(ROOT), null); if (bad.length) stop("लिखने के बाद जाँच रुकी: " + bad.slice(0, 3).join(" ; "));
  console.log("✅ दूसरा नाम दर्ज: «" + p.h + "» → " + SU.ucode(n) + " «" + D.LEDGER[n].n + "» (नया नंबर नहीं बना)");
  syncAfter("दूसरा नाम " + SU.ucode(n));
}
else if (cmd === "prakashit") {
  /* «पन्ना बाक़ी» वाला नंबर: परिचय-पन्ना बन चुका, अब कार्ड-सूची में (क्रम से, अपनी जगह) */
  const D = LIB.load(ROOT), n = +opt("n"), invest = opt("invest") || "₹0 से ₹200 करोड़"; needLedgers(D);
  const L = D.LEDGER[n]; if (!L) stop("नंबर-कतार में ऐसा serial नहीं: " + opt("n"));
  if (L.sthiti !== SU.PENDING) stop("नंबर " + n + " पहले से छपा है (या उसकी स्थिति «" + SU.PENDING + "» नहीं)");
  if (D.CARDS.some((c) => c.n === n)) stop("नंबर " + n + " का कार्ड पहले से सूची में है");
  let pg = 0; try { pg = fs.statSync(path.join(ROOT, L.u)).size; } catch (e) { pg = 0; }
  if (pg < 500) stop("पहले इसका परिचय-पन्ना बनाएँ: " + L.u + " (generator/data/udyam_intro_mg" + ("0" + L.mg).slice(-2) + ".js, फिर node generator/build_udyam_intro_pages.js)");
  const name = L.n;                        /* कार्ड-सूची का रूप वही: "हिंदी [English]" */
  let s = fs.readFileSync(F.cards, "utf8"); const prev = D.CARDS.filter((c) => c.n < n).map((c) => c.n).sort((a, b) => b - a)[0];
  const key = '{"n": ' + prev + ', "name": '; if (prev === undefined || s.split(key).length !== 2) stop("कार्ड-सूची में पिछले कार्ड (" + prev + ") की पंक्ति ठीक एक बार नहीं मिली");
  const a = s.indexOf(key), e = matchEnd(s, a); if (e < 0) stop("पिछले कार्ड की पंक्ति का अंत नहीं मिला");
  const row = '{"n": ' + n + ', "name": ' + JSON.stringify(name) + ', "mg": ' + L.mg + ', "invest": ' + JSON.stringify(invest) + ', "intro": ' + JSON.stringify(L.u) + "}";
  s = s.slice(0, e + 1) + ", " + row + s.slice(e + 1); fs.writeFileSync(F.cards, s);
  const led = Object.assign({}, D.LEDGER), o = Object.assign({}, L); delete o.sthiti; o.n = name; led[n] = o; writeLedger(led);
  const chk = LIB.load(ROOT), k2 = chk.CARDS.find((c) => c.n === n); if (!k2 || chk.CARDS.length !== D.CARDS.length + 1) stop("लिखने के बाद कार्ड नहीं मिला");
  console.log("✅ छपा: " + SU.ucode(n) + " · सेक्टर " + L.mg + " " + D.MG[L.mg].n + " · " + name + " · " + L.u);
  console.log("   अभिरुचि के हर भाषा-पैक में इसका नाम ज़रूरी: generator/data/aptitude/<भाषा>/udyam.txt में पंक्ति  " + n + "|<नाम>");
  syncAfter("नंबर " + SU.ucode(n) + " छपा");
}
else if (cmd === "naam") {
  const D = LIB.load(ROOT), n = +opt("n"), name = (opt("name") || "").trim();
  const k = D.CARDS.find((x) => x.n === n); if (!k) stop("कार्ड नहीं मिला: serial " + opt("n"));
  if (name.length < 3) stop("--name दें: देवनागरी नाम, फिर गोल कोष्ठक में English"); needLedgers(D);
  if (LIB.normName(name) === NONE) stop("यह नाम «" + NONE + "» कार्ड का है");
  const dup = D.CARDS.find((c) => c.n !== n && LIB.normName(c.name) === LIB.normName(name)); if (dup) stop("यही नाम serial " + dup.n + " का है");
  checkNewName(name, n);
  let s = fs.readFileSync(F.cards, "utf8"); const key = '{"n": ' + n + ', "name": ' + JSON.stringify(k.name);
  if (s.split(key).length !== 2) stop("कार्ड की पंक्ति ठीक एक बार नहीं मिली: serial " + n);
  s = s.replace(key, '{"n": ' + n + ', "name": ' + JSON.stringify(name)); fs.writeFileSync(F.cards, s);
  const led = Object.assign({}, D.LEDGER); led[n] = Object.assign({}, D.LEDGER[n], { u: k.intro, n: name, mg: k.mg }); writeLedger(led);
  const k2 = LIB.load(ROOT).CARDS.find((x) => x.n === n); if (!k2 || k2.name !== name) stop("लिखने के बाद नाम नहीं मिला");
  console.log("✅ कार्ड " + n + " का नाम: «" + k.name + "» → «" + name + "» (serial, पन्ना और सेक्टर वही)");
  console.log("   ध्यान: परिचय-पन्ने का शीर्षक generator/data/udyam_intro_mgNN.js में अलग लिखा है; वहाँ भी यही नाम कर दें।");
  syncAfter("उद्यम-कार्ड " + n + " का नाम बदला");
}
else if (cmd === "sector") {
  const D = LIB.load(ROOT), n = +opt("n"), mg = +opt("mg"); needLedgers(D);
  const k = D.CARDS.find((x) => x.n === n); if (!k) stop("कार्ड नहीं मिला: serial " + opt("n"));
  if (!LIB.okMg(mg)) stop("--mg 1 से 24 के बीच हो (25वाँ «" + NONE + "» ख़ाली कार्ड है, उसमें कार्ड नहीं रखा जाता)");
  if (mg === k.mg) stop("कार्ड " + n + " पहले से सेक्टर " + mg + " में है");
  if (!flag("badlo")) stop("कार्ड का सेक्टर उसकी पक्की पहचान का हिस्सा है। बदलना हो तो --badlo जोड़ें (Founder के फ़ैसले के बाद ही)।");
  const net = Object.keys(D.NET).filter((x) => D.NET[x].udyam === n);
  if (net.length) stop("इस कार्ड पर नेटवर्क-सेक्टर " + net.join(", ") + " का कोड लगा है। पहले generator/data/network/taxonomy.js में उसका सेक्टर और कोड ठीक करें।");
  const on = D.COURSES.filter((c) => c.udyam === n);
  if (on.length && !flag("saath")) stop("इस कार्ड पर " + on.length + " कोर्स का कोड लगा है (" + on.slice(0, 5).map((c) => c.id).join(", ") + (on.length > 5 ? " …" : "") + ")। उन्हें साथ ले जाना हो तो --saath जोड़ें।");
  let s = fs.readFileSync(F.cards, "utf8"); const key = '{"n": ' + n + ', "name": ';
  if (s.split(key).length !== 2) stop("कार्ड की पंक्ति ठीक एक बार नहीं मिली: serial " + n);
  const a = s.indexOf(key), e = matchEnd(s, a); let obj = s.slice(a, e + 1);
  if ((obj.match(/"mg": \d+/g) || []).length !== 1) stop("कार्ड की पंक्ति में mg खाना ठीक एक बार नहीं");
  obj = obj.replace(/"mg": \d+/, '"mg": ' + mg); s = s.slice(0, a) + obj + s.slice(e + 1); fs.writeFileSync(F.cards, s);
  const led = Object.assign({}, D.LEDGER); led[n] = Object.assign({}, D.LEDGER[n], { u: k.intro, n: k.name, mg: mg }); writeLedger(led);
  if (on.length) { let cs = fs.readFileSync(F.courses, "utf8"); const cl = Object.assign({}, D.CLEDGER);
    for (const c of on) { const row = courseRow(cs, c.id); setField(row, "mg", mg); cs = cs.slice(0, row.a) + row.obj + cs.slice(row.e + 1); cl[c.id] = LIB.codeOf(mg, n); }
    fs.writeFileSync(F.courses, cs); writeCLedger(cl); }
  const D2 = LIB.load(ROOT), k2 = D2.CARDS.find((x) => x.n === n); if (!k2 || k2.mg !== mg || D2.COURSES.some((c) => c.udyam === n && c.mg !== mg)) stop("लिखने के बाद मिलान नहीं हुआ");
  console.log("✅ कार्ड " + n + " (" + k.name + "): सेक्टर " + k.mg + " " + D.MG[k.mg].n + " → " + mg + " " + D.MG[mg].n + (on.length ? " · साथ में " + on.length + " कोर्स" : "") + " (serial और पन्ना वही)");
  console.log("   ध्यान 1: परिचय की प्रविष्टि generator/data/udyam_intro_mgNN.js में सेक्टर के हिसाब से रखी है; उसे नए सेक्टर की फ़ाइल में ले जाएँ और उसका mg बदलें।");
  console.log("   ध्यान 2: अभिरुचि-परीक्षा के प्रश्नों में इस उद्यम का सेक्टर अलग से दर्ज है; कार्ड ले जाने पर उसे भी उसी खेप में मिलाना होगा।");
  syncAfter("उद्यम-कार्ड " + n + " सेक्टर " + k.mg + " से " + mg + " में");
}
else if (cmd === "mg") {
  const D = LIB.load(ROOT), id = opt("id"), mg = +opt("mg");
  const c = D.COURSES.find((x) => x.id === id); if (!c) stop("कोर्स नहीं मिला: " + id);
  if (!LIB.okMg(mg)) stop("--mg 1 से 24 के बीच हो (25 «" + NONE + "» के लिए: course --udyam 0 --mg 25 --muhar)");
  if (c.udyam !== undefined) stop("इस कोर्स पर कार्ड-कोड लगा है (" + LIB.codeOf(c.mg, c.udyam) + ")। सेक्टर बदलना हो तो: course --id " + id + " --udyam <serial> --mg-badlo");
  if (c.url) stop("यह चालू कोर्स है; इसका सेक्टर कार्ड-कोड के साथ ही लगता है: course --id " + id + " --udyam <serial>");
  let s = fs.readFileSync(F.courses, "utf8"); const row = courseRow(s, id); setField(row, "mg", mg);
  s = s.slice(0, row.a) + row.obj + s.slice(row.e + 1); fs.writeFileSync(F.courses, s);
  const c2 = LIB.load(ROOT).COURSES.find((x) => x.id === id); if (!c2 || c2.mg !== mg) stop("लिखने के बाद मिलान नहीं हुआ");
  console.log("✅ कोर्स " + id + " → सेक्टर " + mg + " " + D.MG[mg].n + " (कार्ड-कोड तब लगेगा जब इसके पन्ने बनेंगे)");
  syncAfter("कोर्स " + id + " का सेक्टर " + mg);
}
else if (cmd === "course") {
  const D = LIB.load(ROOT), id = opt("id"), n = +opt("udyam"); needLedgers(D);
  const c = D.COURSES.find((x) => x.id === id); if (!c) stop("कोर्स नहीं मिला: " + id);
  if (opt("udyam") === undefined || !Number.isInteger(n) || n < 0) stop("--udyam दें: कार्ड का serial, या 0 «" + NONE + "»");
  const old = c.udyam, wasWaiting = old === LIB.NONE_CARD, inSeal = D.seal.PRATIKSHA.courses.indexOf(id) > -1;
  let newMg, label;
  if (n === LIB.NONE_CARD) {
    newMg = opt("mg") !== undefined ? +opt("mg") : c.mg;
    if (!LIB.okMg25(newMg)) stop("कोर्स का सेक्टर नहीं लिखा; --mg <1 से 25> दें");
    if (newMg !== c.mg && c.mg !== undefined && !flag("mg-badlo")) stop("कोर्स का सेक्टर " + c.mg + " से " + newMg + " करना हो तो --mg-badlo जोड़ें (Founder के फ़ैसले के बाद ही)");
    if (!flag("muhar")) stop("«" + NONE + "» (कोड 0) पर कोई कोर्स तभी रुकता है जब Founder ने मंज़ूरी दी हो। पहले देखें कि कार्ड सचमुच नहीं है (suchi --mg " + newMg + "); " +
      "नहीं है तो नया कार्ड बनाएँ (card …)। रुकना ही हो तो आदेश में --muhar --karan \"कारण\" जोड़ें।");
    if (!wasWaiting && !inSeal) { const why = (opt("karan") || "").trim(); if (why.length < 8) stop("--karan दें: क्यों रुका है और कौन-सा नया कार्ड सुझाया है");
      const P = D.seal.PRATIKSHA.courses; if (P.length >= Math.min(D.seal.LIMIT.courses, LIB.HARD_LIMIT.courses)) stop("प्रतीक्षा-सूची भरी है (" + P.length + ")। नया कार्ड बनाइए, या Founder के लिखित आदेश से सीमा बढ़ाइए (मुहर और यंत्र, दोनों जगह)।"); }
    if (old !== undefined && old > 0 && !flag("badlo")) stop("इस कोर्स का कोड " + LIB.codeOf(c.mg, old) + " पक्का हो चुका है। उसे हटाकर «" + NONE + "» पर लाना हो तो --badlo जोड़ें (Founder के फ़ैसले के बाद ही)।");
    label = "«" + NONE + "»";
  } else {
    const k = D.CARDS.find((x) => x.n === n); if (!k) stop("कार्ड नहीं मिला: serial " + opt("udyam") + "। पहले suchi से ढूँढें, या card से नया बनाएँ।");
    newMg = k.mg; label = k.name;
    if (c.mg !== k.mg && !flag("mg-badlo")) stop("कोर्स " + id + " सेक्टर " + c.mg + " में दर्ज है, पर कार्ड " + n + " सेक्टर " + k.mg + " (" + D.MG[k.mg].n + ") का है। कोर्स उसी सेक्टर में बैठता है जिसमें उसका कार्ड है। " +
      "कोर्स का सेक्टर कार्ड वाला करना हो तो आदेश में --mg-badlo जोड़ें (Founder के फ़ैसले के बाद ही)।");
    if (old !== undefined && old > 0 && old !== n && !flag("badlo")) stop("इस कोर्स का कोड " + LIB.codeOf(c.mg, old) + " पक्का हो चुका है। कार्ड बदलना हो तो --badlo जोड़ें (Founder के फ़ैसले के बाद ही)।");
  }
  let s = fs.readFileSync(F.courses, "utf8"); const row = courseRow(s, id);
  setField(row, "udyam", n); if (newMg !== c.mg) setField(row, "mg", newMg);
  s = s.slice(0, row.a) + row.obj + s.slice(row.e + 1); fs.writeFileSync(F.courses, s);
  const c2 = LIB.load(ROOT).COURSES.find((x) => x.id === id); if (!c2 || c2.udyam !== n || c2.mg !== newMg) stop("लिखने के बाद मिलान नहीं हुआ");
  const cl = Object.assign({}, D.CLEDGER); cl[id] = LIB.codeOf(newMg, n); writeCLedger(cl);
  if (n === LIB.NONE_CARD && !inSeal) sealCourses(id, opt("karan"), null);
  if (n !== LIB.NONE_CARD && inSeal) sealCourses(null, null, id);
  console.log("✅ कोर्स " + id + " → कोड " + LIB.codeOf(newMg, n) + " · " + label + " · सेक्टर " + newMg + " " + LIB.sectorName(D, newMg) + (newMg !== c.mg ? " · कोर्स का सेक्टर " + c.mg + " से " + newMg + " हुआ" : "") +
    (n === LIB.NONE_CARD && !inSeal ? " · प्रतीक्षा-सूची में जुड़ा" : "") + (n !== LIB.NONE_CARD && inSeal ? " · प्रतीक्षा-सूची से हटा" : ""));
  syncAfter("कोर्स " + id + " का कोड " + LIB.codeOf(newMg, n));
}
else if (cmd === "net") {
  /* नेटवर्क-सेक्टर (tw, csc, it …) का कार्ड-कोड: generator/data/network/taxonomy.js में, और प्रतीक्षा-सूची मुहर में */
  const D = LIB.load(ROOT), key = String(opt("key") || ""), n = +opt("udyam");
  const N = D.NET[key]; if (!N) stop("नेटवर्क-सेक्टर नहीं मिला: " + key + " (हैं: " + Object.keys(D.NET).join(", ") + ")");
  if (opt("udyam") === undefined || !Number.isInteger(n) || n < 0) stop("--udyam दें: कार्ड का serial, या 0 «" + NONE + "»");
  const inSeal = D.seal.PRATIKSHA.network.indexOf(key) > -1; let newMg = N.mg, label = "«" + NONE + "»";
  if (n === LIB.NONE_CARD) {
    if (!flag("muhar")) stop("«" + NONE + "» (कोड 0) पर नेटवर्क-सेक्टर तभी रुकता है जब Founder ने मंज़ूरी दी हो: --muhar --karan \"कारण\"");
    if (!inSeal) { const why = (opt("karan") || "").trim(); if (why.length < 8) stop("--karan दें");
      if (D.seal.PRATIKSHA.network.length >= Math.min(D.seal.LIMIT.network, LIB.HARD_LIMIT.network)) stop("नेटवर्क की प्रतीक्षा-सूची भरी है"); }
    if (N.udyam > 0 && !flag("badlo")) stop("इसका कोड " + LIB.codeOf(N.mg, N.udyam) + " पक्का है। हटाना हो तो --badlo जोड़ें (Founder के फ़ैसले के बाद ही)।");
  } else {
    const k = D.CARDS.find((x) => x.n === n); if (!k) stop("कार्ड नहीं मिला: serial " + opt("udyam"));
    newMg = k.mg; label = k.name;
    if (N.mg !== k.mg && !flag("mg-badlo")) stop("नेटवर्क-सेक्टर " + key + " सेक्टर " + N.mg + " में है, कार्ड " + n + " सेक्टर " + k.mg + " का। सेक्टर भी बदलना हो तो --mg-badlo (तब नेटवर्क के रिकॉर्ड भी उसी खेप में बदलें)।");
    if (N.udyam > 0 && N.udyam !== n && !flag("badlo")) stop("इसका कोड " + LIB.codeOf(N.mg, N.udyam) + " पक्का है। कार्ड बदलना हो तो --badlo जोड़ें (Founder के फ़ैसले के बाद ही)।");
  }
  let s = fs.readFileSync(F.net, "utf8");
  const re = new RegExp("(\\n\\s*" + key + ": \\{[^\\n]*?\\bmg: )(\\d+)(, udyam: )(\\d+)", "g"), m = s.match(re);
  if (!m || m.length !== 1) stop("taxonomy.js में " + key + " की पंक्ति (mg: N, udyam: M) ठीक एक बार नहीं मिली");
  s = s.replace(re, (x, a, b, c2) => a + newMg + c2 + n); fs.writeFileSync(F.net, s);
  const N2 = LIB.load(ROOT).NET[key]; if (!N2 || N2.udyam !== n || N2.mg !== newMg) stop("लिखने के बाद मिलान नहीं हुआ");
  if (n === LIB.NONE_CARD && !inSeal) sealList("network", key, opt("karan"), null);
  if (n !== LIB.NONE_CARD && inSeal) sealList("network", null, null, key);
  console.log("✅ नेटवर्क-सेक्टर " + key + " → कोड " + LIB.codeOf(newMg, n) + " · " + label + (n !== LIB.NONE_CARD && inSeal ? " · प्रतीक्षा-सूची से हटा" : "") + (n === LIB.NONE_CARD && !inSeal ? " · प्रतीक्षा-सूची में जुड़ा" : ""));
  syncAfter("नेटवर्क-सेक्टर " + key + " का कोड " + LIB.codeOf(newMg, n));
}
else {
  console.log("आदेश: suchi [--mg N] [--khoj शब्द] | course --id <कोड> --udyam <serial या 0> [--mg-badlo] [--badlo] [--muhar --karan \"…\"] | mg --id <कोड> --mg N | card --mg N --name \"…\" --slug … --prakar V|S|D [--invest \"…\"] | nambar --mg N --name \"…\" --slug … --prakar V|S|D --srot \"…\" | upnaam --n <serial> --name \"…\" --srot \"…\" | prakashit --n <serial> [--invest \"…\"] | naam --n <serial> --name \"…\" | sector --n <serial> --mg N --badlo [--saath] | net --key <tw|csc|it> --udyam <serial या 0> [--badlo] [--muhar --karan \"…\"] | khata-v2 | kcode-banao\nहर बदलाव के बाद पोर्टल अपने-आप ताज़ा होता है (portal_sync); कई आदेश एक साथ हों तो हर एक में --no-sync दें।");
  process.exit(cmd ? 2 : 0);
}
