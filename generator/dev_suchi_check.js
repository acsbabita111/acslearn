#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   generator/dev_suchi_check.js v2.2 (29-Nov-2026, खेप S-3 और S-4) · एक नंबर-कतार और «सेवा या वस्तु» डिब्बों का पहरेदार
   Founder का नियम: "पहले अपना सीरियल फिक्स करो … एक ही सेवा या वस्तु को दुबारा नंबर ना मिल जाए।"
   जाँचता है (browser नहीं चाहिए; असली browser की जाँच: generator/dev_suchi_browser.py):
     क. data: एक नंबर-कतार (U0001 से लगातार); हर नंबर का प्रकार; एक नाम = एक नंबर; दूसरे नाम; सरकारी नंबर; मिलान-रिकॉर्ड (lib_suchi.js का audit)
     ख. कतार सिर्फ़ जुड़ती है: पिछले संस्करण (git HEAD, या --base-file) से कोई नंबर हटा, पन्ना-पता बदला या दूसरा नाम चुपके से हटा नहीं
     ग. बनी फ़ाइलें ताज़ा: assets/suchi_data.js, roles.js का खाना, रजिस्ट्रेशन टेम्पलेट, join.html
     घ. हर कार्ड का परिचय-पन्ना (/udyam/<पन्ना>.html) सचमुच मौजूद
     ङ. मान के नियम (assets/suchi_chunav.js का validate): सही मान पास, ग़लत मान रुकें (server इसी नियम की नक़ल करेगा)
     च. पढ़ने वाले पाठ: लंबी डैश, चौकोर कोष्ठक, «छेद», «खोल» नहीं; हर वाक्य का English रूप
     छ. पैनल-भाषाएँ (en, kn, bn) ताज़ा (--fast में छूटता है)
   v2.3 (30-Nov-2026): सब नए नंबर छप गए (पन्ना बाक़ी 0), तो ङ1 और ङ6 की «नया नंबर» जाँच 952 के बाद के छपे नंबर पर।
   v2.2 (स्वतंत्र ऑडिट F3, 29-Nov-2026): क6 नाम-पहचान की कुंजी हर लिपि में; पुराने नामों की कुंजी वही; ख़ाली कुंजी वाला नाम नहीं जुड़ता।
   v2.1 (ऑडिट 29-Nov-2026): ङ1 में हर लिपि के नए नाम; ङ7 लिखे हुए हर S4.1 उदाहरण की असली जाँच (--doc <फ़ाइल> से दस्तावेज़ भी);
        ङ8 पुराने browser का रास्ता।
   चलाना:  node generator/dev_suchi_check.js            (पूरी जाँच)
           node generator/dev_suchi_check.js --fast     (पैनल-भाषा के पैक छोड़कर)
           [--root <folder>] [--base-file <पिछला udyam_serial_ledger.json>]
   ═══════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process"), vm = require("vm");
const S = require("./lib_suchi.js");
const A = process.argv.slice(2), opt = (k) => { const i = A.indexOf(k); return i > -1 ? A[i + 1] : null; };
const ROOT = opt("--root") ? path.resolve(opt("--root")) : path.join(__dirname, "..");
const FAST = A.includes("--fast");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
let pass = 0, fail = 0;
function ck(name, ok, extra) { if (ok) { pass++; return true; } fail++; console.log("❌ " + name + (extra ? "\n     " + String(extra).slice(0, 700) : "")); return false; }
function run(args) { const r = cp.spawnSync(process.execPath, args, { cwd: ROOT, encoding: "utf8" }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; }

/* ── क. data ── */
const D = S.load(ROOT), err = S.audit(D, null), X0 = S.derive(D), nAll = S.serials(D.LEDGER).length;
const TW = S.serials(D.LEDGER).filter((n) => D.LEDGER[n].sthiti === S.JUDWA), nLive = nAll - TW.length;   /* v2.2: जुड़वाँ नंबर कतार में, सूची में नहीं */
ck("क1 data की पूरी जाँच (कतार, प्रकार, एक नाम = एक नंबर, दूसरे नाम, सरकारी नंबर, मिलान, नियम-पाठ)", err.length === 0, err.slice(0, 8).join(" ; "));
const twSet = {}; TW.forEach((n) => { twSet[n] = 1; });
const expC = S.serials(D.LEDGER).filter((n) => !twSet[n]).map(S.ucode);
ck("क2 सूची में कतार के सब " + nAll + " नंबर (जुड़वाँ " + TW.length + " को छोड़कर), U-नंबर = serial, बढ़ते क्रम में", X0.c.length === nLive && X0.c.every((r, i) => r[0] === expC[i]));
const pend = X0.c.filter((r) => !r[5]);
ck("क3 पहले " + S.PAKKA + " नंबर पक्के और छपे (या जुड़वाँ); «पन्ना बाक़ी» सिर्फ़ उसके बाद के नंबर (" + pend.length + ")", X0.c.filter((r) => S.uNum(r[0]) <= S.PAKKA).every((r) => !!r[5]) && pend.every((r) => S.uNum(r[0]) > S.PAKKA));
const od = S.oldDups(D);
ck("क4 पुराने दोहरे नाम: " + od.length + " (Founder, 29-Nov-2026: हूबहू एक चीज़ = जुड़वाँ, अलग काम = नाम में फ़र्क़; अब कोई नाम दो नंबर पर नहीं)", od.length === 0, JSON.stringify(od.slice(0, 6)));
if (fs.existsSync(path.join(ROOT, "generator/data/suchi/sudhar_sector_v1.json")) && fs.existsSync(path.join(ROOT, "generator/data/udyam_intro_mg01.js"))) {
const r0 = run([path.join(__dirname, "suchi_factory.js"), "--root", ROOT]);
ck("क5 सूची-फ़ैक्टरी: सेक्टर, नाम और जुड़वाँ के सब फ़ैसले लगे हैं; हर नाम नियम से; दायरा-पहरा (suchi_factory.js)", r0.code === 0, r0.out.split("\n").slice(-6).join(" ; ")); } else console.log("   (क5: इस folder में सूची-फ़ैक्टरी का data नहीं; जाँच असली folder में चलती है)");
console.log("   (अभिरुचि-भंडार: Founder का नियम हर नए नंबर पर 18 प्रश्न; " + S.PAKKA + " के बाद के नंबर " + (nAll - S.PAKKA) + " × 18 = " + (nAll - S.PAKKA) * 18 + " प्रश्न server-पैकेज के भंडार में जोड़ने हैं)");

/* ── क6 (स्वतंत्र ऑडिट F3, 29-Nov-2026): नाम-पहचान की कुंजी हर लिपि में; पुराने नामों की कुंजी वही ── */
{ /* पुरानी कुंजी (v2.1 तक): सिर्फ़ a-z, 0-9 और देवनागरी-खंड। नई कुंजी इनके लिए हूबहू यही रहे। */
  const legacy = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/\u093C/g, "").replace(/\u0901/g, "\u0902").replace(/[\u200C\u200D]/g, "").replace(/[^a-z0-9\u0900-\u097F]+/g, "");
  const all = []; S.serials(D.LEDGER).forEach((n) => { const p = S.parseName(D.LEDGER[n].n); if (p) all.push(p.h, p.e); });
  X0.c.forEach((r) => all.push(r[1], r[2]));   /* दूसरे नाम इसमें नहीं: आगे वे किसी और लिपि में भी जुड़ सकते हैं */
  const diff = all.filter((v) => S.idKey(v) !== legacy(v));
  ck("क6a नंबरों के अपने सब नाम (" + all.length + ", कतार + सूची) की कुंजी पहले जैसी: किसी नंबर की पहचान नहीं बदली", diff.length === 0, diff.slice(0, 6).join(" | "));
  const K = S.idKey, CASES = [
    ["মোবাইল কভার", "মোবাইল  কভার", true], ["ಮೊಬೈಲ್ ಕವರ್", "ಮೊಬೈಲ್\u200cಕವರ್", true], ["மொபைல் கவர்", "மொபைல் கவர்", true], ["موبائل کور", "موبائل-کور", true],
    ["মোবাইল কভার", "মোবাইল রিপেয়ার", false], ["ಮೊಬೈಲ್ ಕವರ್", "மொபைல் கவர்", false], ["प्याज़ दुकान", "प्याज दुकान", true], ["Palm-Oil", "palm oil", true]];
  const bad = CASES.filter(([a, b, same]) => !K(a) || !K(b) || (K(a) === K(b)) !== same).map(([a, b]) => a + " / " + b);
  ck("क6b बांग्ला, कन्नड़, तमिल, उर्दू के नाम की कुंजी ख़ाली नहीं; space, ZWNJ और चिह्न का फ़र्क़ एक ही; अलग नाम अलग", bad.length === 0, bad.join(" ; "));
  /* असली folder को कभी न छुए: ज़रूरी फ़ाइलों की नक़ल एक अस्थायी folder में, आदेश वहीं */
  const os = require("os"), T6 = fs.mkdtempSync(path.join(os.tmpdir(), "suchi-k6-"));
  for (const f of ["assets/udyam_data.js", "assets/mg_names.js", "assets/courses_data.js", "assets/suchi_index.js", "generator/data/network/taxonomy.js", "generator/data/sector_muhar.js", S.F_LEDGER]) {
    /* जाँच का folder (--root, जैसे mutation की नक़ल) में फ़ाइल न हो, तो इसी repo की (ये फ़ाइलें यहाँ सिर्फ़ आदेश चलाने के लिए हैं) */
    const src = [path.join(ROOT, f), path.join(__dirname, "..", f)].find((x) => fs.existsSync(x));
    if (src) { fs.mkdirSync(path.dirname(path.join(T6, f)), { recursive: true }); fs.copyFileSync(src, path.join(T6, f)); } }
  fs.cpSync(path.join(ROOT, S.D_SUCHI), path.join(T6, S.D_SUCHI), { recursive: true });
  const before6 = fs.readFileSync(path.join(T6, S.F_UPNAAM), "utf8");
  const r6 = cp.spawnSync(process.execPath, [path.join(__dirname, "sector_darj.js"), "upnaam", "--n", "1", "--name", "!!! (Test)", "--srot", "k6 jaanch", "--root", T6], { encoding: "utf8" });
  const out6 = (r6.stdout || "") + (r6.stderr || "");
  ck("क6c नंबर-कतार में ऐसा नाम नहीं जुड़ता जिसकी कुंजी ख़ाली हो (sector_darj रुकता है, कुछ नहीं लिखता)",
    r6.status !== 0 && /कुंजी ख़ाली/.test(out6) && fs.readFileSync(path.join(T6, S.F_UPNAAM), "utf8") === before6, out6.slice(-300));
  fs.rmSync(T6, { recursive: true, force: true }); }

/* ── ख. खाता सिर्फ़ जुड़ता है ── */
let base = null, baseFrom = "";
if (opt("--base-file")) { base = JSON.parse(fs.readFileSync(opt("--base-file"), "utf8")); baseFrom = opt("--base-file"); }
else {
  const g = cp.spawnSync("git", ["show", "HEAD:" + S.F_LEDGER], { cwd: ROOT, encoding: "utf8" });
  if (g.status === 0) { base = { ledger: JSON.parse(g.stdout) }; baseFrom = "git HEAD";
    const g2 = cp.spawnSync("git", ["show", "HEAD:" + S.F_UPNAAM], { cwd: ROOT, encoding: "utf8" }); if (g2.status === 0) base.upnaam = JSON.parse(g2.stdout); }
}
if (base && !base.ledger) base = { ledger: base };
if (base) { const e2 = S.audit(D, base).filter((m) => /पिछले संस्करण|फिर «/.test(m)); ck("ख1 नंबर-कतार पिछले संस्करण (" + baseFrom + ", " + Object.keys(base.ledger).length + " नंबर) से: कोई नंबर हटा या पन्ना-पता बदला नहीं", e2.length === 0, e2.slice(0, 6).join(" ; ")); }
else console.log("   (ख: पिछला संस्करण नहीं मिला, पहली बार; यह जाँच अगली खेप से चलेगी)");

/* ── ग. बनी फ़ाइलें ताज़ा ── */
let r = run([path.join(__dirname, "build_suchi.js"), "--check", "--root", ROOT]);
ck("ग1 assets/suchi_data.js ताज़ा (build_suchi --check)", r.code === 0, r.out);
r = run([path.join(__dirname, "build_suchi_khana.js"), "--check", "--root", ROOT]);
ck("ग2 roles.js का खाना और रजिस्ट्रेशन टेम्पलेट ताज़ा (build_suchi_khana --check)", r.code === 0, r.out);
const JOIN = rd("join.html"), MARKS = ["<!-- SUCHI-KHANA:SCRIPT -->", "/* SUCHI-KHANA:FIELD */", "/* SUCHI-KHANA:RESET */", "/* SUCHI-KHANA:WIRE */", "/* SUCHI-KHANA:MINOR */", "/* SUCHI-KHANA:REVIEW */"];
ck("ग3 join.html में छहों जुड़ाव (टेम्पलेट से बना)", MARKS.every((m) => JOIN.split(m).length === 2), MARKS.filter((m) => JOIN.split(m).length !== 2).join(" , "));
ck("ग4 join.html डिब्बों की फ़ाइल लादता है", /<script src="assets\/suchi_chunav\.js"><\/script>/.test(JOIN));

/* ── घ. परिचय-पन्ने ── */
const X = X0, live = X.c.filter((c) => c[5]), noPage = live.filter((c) => !fs.existsSync(path.join(ROOT, "udyam", c[5] + ".html"))).map((c) => c[0]);
ck("घ1 हर छपे नंबर का परिचय-पन्ना मौजूद (" + live.length + "); «पन्ना बाक़ी» वाले " + (X.c.length - live.length) + " पर कड़ी नहीं", noPage.length === 0, noPage.slice(0, 10).join(","));

/* ── ङ. मान के नियम ── */
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(rd("assets/mg_names.js"), ctx); vm.runInContext(rd("assets/suchi_data.js"), ctx); vm.runInContext(rd("assets/suchi_chunav.js"), ctx);
const S4 = ctx.window.ACS_SUCHI4, DATA = ctx.window.ACS_SUCHI;
ck("ङ0 डिब्बों की फ़ाइल और सूची node में चलती हैं", !!(S4 && DATA && S4.validate && DATA.c && DATA.c.length === nLive && Array.isArray(DATA.a)));
const anyOf = (list, want) => (list.find((x) => x[4] === want) || [])[0];
/* v2.3 (30-Nov-2026): 206 नए नंबरों के पन्ने बन गए, अब «पन्ना बाक़ी» कोई नहीं। तब नए नंबर = 952 के बाद वाले (छपे हुए) */
const NEWC0 = DATA.c.filter((x) => !x[5]);
const NEWC = NEWC0.length ? NEWC0 : DATA.c.filter((x) => +String(x[0]).slice(1) > 952);
const V1 = anyOf(DATA.c, "V"), S1 = anyOf(DATA.c, "S"), D1 = anyOf(DATA.c, "D"), PV = anyOf(NEWC, "V"), PS = anyOf(NEWC, "S");
const five = DATA.c.filter((x) => x[4] !== "V").slice(0, 6).map((x) => x[0]);
const v = (ds, dv, ls, lv) => "S4.1;ds=" + ds + ";dv=" + dv + ";ls=" + ls + ";lv=" + lv;
const CASES = [
  ["ख़ाली मान, वैकल्पिक", "", {}, true],
  ["ख़ाली मान, बेचना ज़रूरी", "", { need: true }, false],
  ["सेवा-कार्ड सेवा-डिब्बे में", v(S1, "", "", ""), { need: true }, true],
  ["दोनों-कार्ड दोनों डिब्बों में", v(D1, D1, D1, D1), {}, true],
  ["वस्तु-कार्ड सेवा-डिब्बे में", v(V1, "", "", ""), {}, false],
  ["सेवा-कार्ड वस्तु-डिब्बे में", v("", S1, "", ""), {}, false],
  ["नया नंबर (952 के बाद) वस्तु-डिब्बे में", v("", PV, "", ""), { need: true }, true],
  ["नया नंबर (सेवा) वस्तु-डिब्बे में", v("", PS, "", ""), {}, false],
  ["कतार से बाहर का नंबर (सबसे बड़ा + 1)", v(S.ucode(nAll + 1), "", "", ""), {}, false],
  ["जुड़वाँ नंबर (सूची में नहीं; उसका नाम असली नंबर पर ले जाता है)", v(TW.length ? S.ucode(TW[0]) : "U9998", "", "", ""), {}, false],
  ["सूची से बाहर का कूट", v("U9999", "", "", ""), {}, false],
  ["रद्द रूप: P-नंबर", v("P-0001", "", "", ""), {}, false],
  ["रद्द रूप: उत्पाद-नंबर (U0492-001)", v("U0492-001", "", "", ""), {}, false],
  ["बहुत लंबा U-नंबर (7 अंक)", v("U1234567", "", "", ""), {}, false],
  ["अनजाना रूप", v("X12", "", "", ""), {}, false],
  ["नया नाम", v("+मोबाइल कवर (Mobile Cover)", "", "", ""), { need: true }, true],
  ["एक डिब्बे में दो नए नाम", v("+एक नाम,+दूसरा नाम", "", "", ""), {}, false],
  ["नए नाम में मना चिह्न", v("+नाम<b>", "", "", ""), {}, false],
  ["नए नाम के आगे ख़ाली जगह", v("+ नाम", "", "", ""), {}, false],
  ["बहुत छोटा नया नाम", v("+क", "", "", ""), {}, false],
  ["60 अक्षर से लंबा नया नाम", v("+" + "क".repeat(61), "", "", ""), {}, false],
  ["दोहराया नाम", v(S1 + "," + S1, "", "", ""), {}, false],
  ["5 नाम (सीमा)", v(five.slice(0, 5).join(","), "", "", ""), {}, true],
  ["6 नाम (सीमा से ज़्यादा)", v(five.join(","), "", "", ""), {}, false],
  ["सिर्फ़ ख़रीदना, बेचना ज़रूरी", v("", "", S1, ""), { need: true }, false],
  ["18 से कम: ख़रीदने वाला डिब्बा भरा", v(S1, "", S1, ""), { minor: true }, false],
  ["18 से कम: सिर्फ़ बेचने वाले डिब्बे", v(S1, D1, "", ""), { minor: true, need: true }, true],
  ["डिब्बों का क्रम उलटा", "S4.1;dv=;ds=" + S1 + ";ls=;lv=", {}, false],
  ["शुरुआत का निशान नहीं", "ds=" + S1 + ";dv=;ls=;lv=", {}, false],
  ["पाँच से कम हिस्से", "S4.1;ds=" + S1 + ";dv=", {}, false],
  ["700 अक्षर से लंबा मान", v(S1, "", "", "") + "x".repeat(700), {}, false],
  /* हर लिपि में नया नाम (ऑडिट F2): सही पास, ख़तरनाक रुके */
  ["नया नाम बांग्ला में", v("", "+মোবাইল কভার", "", ""), {}, true],
  ["नया नाम कन्नड़ में", v("", "+ಮೊಬೈಲ್ ಕವರ್", "", ""), {}, true],
  ["नया नाम तमिल में", v("", "+மொபைல் கவர்", "", ""), {}, true],
  ["नया नाम तेलुगु में", v("", "+మొబైల్ కవర్", "", ""), {}, true],
  ["नया नाम मलयालम में (ZWJ/चिल्लु सहित)", v("", "+മൊബൈൽ കവ\u200Dർ", "", ""), {}, true],
  ["नया नाम उर्दू में", v("", "+موبائل کور", "", ""), {}, true],
  ["नया नाम English में", v("", "+MOBILE COVER", "", ""), {}, true],
  ["नए नाम में emoji", v("", "+मोबाइल 📱", "", ""), {}, false],
  ["नए नाम में उलटी-दिशा का छिपा चिह्न (RLO)", v("", "+\u202Eনাম", "", ""), {}, false],
  ["नया नाम NFC रूप में नहीं (टूटा é)", v("", "+cafe\u0301 shop", "", ""), {}, false],
  ["नया नाम सिर्फ़ बांग्ला अंक", v("", "+১২৩", "", ""), {}, false],
  ["नए नाम में < (बांग्ला के साथ)", v("", "+মোবাইল<b>", "", ""), {}, false]
];
const wrong = [];
for (const [name, val, o, want] of CASES) { const got = S4.validate(val, DATA, o); if (!!got.ok !== want) wrong.push(name + " (चाहिए " + (want ? "पास" : "रुकना") + ", मिला " + (got.ok ? "पास" : "रुका: " + got.err) + ")"); }
ck("ङ1 मान के " + CASES.length + " नियम: सही पास, ग़लत रुके", wrong.length === 0 && !!(V1 && S1 && D1 && PV && PS), wrong.join(" ; "));
const rt = [v(S1, PV + "," + D1, "", ""), v("+नया काम", "", D1, "")].every((s) => S4.encode(S4.parse(s).b) === s) && S4.encode({ ds: [], dv: [], ls: [], lv: [] }) === "";
ck("ङ2 पढ़कर दोबारा लिखा मान हूबहू (और ख़ाली = \"\")", rt);
const rv = S4.reviewHtml(v(S1, "", "", ""), DATA);
ck("ङ3 अंतिम चरण की झलक में नाम दिखता है, कूट नहीं", rv.indexOf(DATA.c.find((x) => x[0] === S1)[1]) > -1 && rv.indexOf(S1) < 0, rv);
ck("ङ4 हर सेवा-डिब्बे में दिखने लायक़ कार्ड हैं और हर वस्तु-डिब्बे में भी", DATA.c.filter((x) => S4.fits("ds", x[4])).length > 100 && DATA.c.filter((x) => S4.fits("dv", x[4])).length > 100 && DATA.c.every((x) => S4.fits("ds", x[4]) || S4.fits("dv", x[4])));
/* ङ5: दूसरा नाम लिखकर खोजें तो वही पुराना नंबर मिले, साथ में «दूसरा नाम» पंक्ति; दूसरे नाम का अपना नंबर कहीं नहीं */
const AL = DATA.a[0], alBox = (code) => { const t = (DATA.c.find((x) => x[0] === code) || [])[4]; return t === "V" ? "dv" : "ds"; };
let al5 = !!AL;
if (AL) { const hits = S4.find(DATA, alBox(AL[2]), AL[0], ""), top = hits.find((x) => x.c === AL[2]);
  al5 = !!top && !!S4.altHit(top, S4.norm(AL[0]).split(" ")) && hits.every((x) => S.RE_U.test(x.c)); }
const alNoOwn = DATA.a.every((r) => !DATA.c.some((x) => S.idKey(x[1]) === S.idKey(r[0])));
ck("ङ5 दूसरे नाम से खोज = वही पुराना नंबर (और «दूसरा नाम» दिखता है); " + DATA.a.length + " दूसरे नामों में से किसी का अपना नंबर नहीं", al5 && alNoOwn);
const nw = NEWC[0], nwHits = nw ? S4.find(DATA, S4.fits("ds", nw[4]) ? "ds" : "dv", nw[2], "") : [];
ck("ङ6 नया नंबर (952 के बाद) भी खोज में मिलता है: " + (nw ? nw[0] : "?"), !!nw && nwHits.some((x) => x.c === nw[0]));

/* ङ8: पुराना browser (\p{} नहीं जानता) भी हर भारतीय लिपि का नया नाम ले, emoji रोके: फ़ाइल को ऐसे RegExp के साथ चलाकर */
{ const c2 = { window: {}, RegExp: function (src, fl) { if (fl && fl.indexOf("u") > -1) throw new SyntaxError("u नहीं"); return new RegExp(src, fl); } };
  vm.createContext(c2); vm.runInContext(rd("assets/suchi_chunav.js"), c2); const O = c2.window.ACS_SUCHI4;
  const okOld = ["+মোবাইল কভার", "+ಮೊಬೈಲ್ ಕವರ್", "+மொபைல் கவர்", "+मोबाइल कवर", "+موبائل کور", "+MOBILE COVER"].every((n) => O.validate(v("", n, "", ""), DATA, {}).ok)
    && ["+मोबाइल 📱", "+১২৩", "+নাম<b>"].every((n) => !O.validate(v("", n, "", ""), DATA, {}).ok);
  ck("ङ8 पुराने browser वाला रास्ता भी हर लिपि का नया नाम लेता है और ख़तरनाक रोकता है", okOld); }

/* ङ7: टिप्पणियों और दस्तावेज़ों में लिखा हर S4.1 उदाहरण असली नियम से पास (ग़लत उदाहरण = दूसरों को ग़लत सीख; ऑडिट F1, 29-Nov-2026) */
const exFiles = ["assets/suchi_chunav.js", "assets/roles.js"].map((f) => [f, rd(f)])
  .concat([["generator/build_suchi_khana.js", fs.readFileSync(path.join(__dirname, "build_suchi_khana.js"), "utf8")]])
  .concat((opt("--doc") ? [opt("--doc")] : []).map((f) => [f, fs.readFileSync(f, "utf8")]));
const exBad = [], exAll = [];
for (const [f, txt] of exFiles) for (const m of txt.matchAll(/S4\.1;ds=[^;"`\\\n]*;dv=[^;"`\\\n]*;ls=[^;"`\\\n]*;lv=[^;"`\\\n|]*/g)) {
  const ex = m[0].replace(/\s+$/, ""), ln = txt.slice(txt.lastIndexOf("\n", m.index) + 1, txt.indexOf("\n", m.index) < 0 ? txt.length : txt.indexOf("\n", m.index));
  const neg = ln.indexOf("ग़लत उदाहरण") > -1;   /* जान-बूझकर ग़लत उदाहरण: उसी पंक्ति में "ग़लत उदाहरण" लिखा हो, तब उसे रुकना ही चाहिए */
  exAll.push(f); const g = S4.validate(ex, DATA, {}); if (!!g.ok === neg) exBad.push(f + ": " + ex + (neg ? " (ग़लत उदाहरण, पर पास हो गया)" : " (" + g.err + ")")); }
ck("ङ7 लिखे हुए " + exAll.length + " S4.1 उदाहरण असली नियम से पास", exAll.length >= 2 && exBad.length === 0, exBad.join(" ; "));

/* ── च. पढ़ने वाले पाठ ── */
const T = S4.T, badT = [], PACK = {};
for (const L of ["en", "kn", "bn"]) { const j = JSON.parse(rd("generator/data/panel_i18n/" + L + ".json")); PACK[L] = Object.assign({}, j.data || {}, j.ui || {}); }
for (const k of Object.keys(T)) {
  const hi = T[k];
  if (!hi) badT.push(k + ": ख़ाली");
  if (/[—–]/.test(hi)) badT.push(k + ": लंबी डैश");
  if (/[\[\]]/.test(hi)) badT.push(k + ": चौकोर कोष्ठक");
  if (/छेद|खोल/.test(hi)) badT.push(k + ": मना शब्द");
  for (const L of Object.keys(PACK)) if (!PACK[L][hi]) badT.push(k + ": " + L + " पैनल-शब्दकोश में नहीं");
}
ck("च1 डिब्बों के " + Object.keys(T).length + " वाक्य: नियम-पाठ ठीक, और en, kn, bn तीनों पैनल-शब्दकोश में", badT.length === 0, badT.join(" ; "));
const nameBad = X.c.filter((r2) => /[\[\]—]/.test(r2[1]) || /[ऀ-ॿ\[\]—]/.test(r2[2]) || !r2[2]).map((r2) => r2[0])
  .concat(X.a.filter((r2) => /[\[\]—]/.test(r2[0]) || /[ऀ-ॿ\[\]—]/.test(r2[1]) || !r2[1]).map((r2) => "दूसरा नाम " + r2[0]));
ck("च2 सूची के हर नाम में चौकोर कोष्ठक और लंबी डैश नहीं, English नाम में देवनागरी नहीं", nameBad.length === 0, nameBad.slice(0, 10).join(","));
const kb = Buffer.byteLength(rd("assets/suchi_data.js"));
ck("च3 सूची की फ़ाइल का आकार सीमा में (" + Math.round(kb / 1024) + " KB, सीमा 250 KB; यह सिर्फ़ रजिस्ट्रेशन के तीसरे चरण में आती है)", kb < 250 * 1024);

/* ── छ. पैनल-भाषाएँ ── */
for (const L of ["kn", "bn"]) {
  const N = JSON.parse(rd("generator/data/panel_i18n/" + L + ".json")).names || {};
  const miss = X.c.filter((r2) => !N[r2[2]]).map((r2) => r2[0]).concat(X.a.filter((r2) => !N[r2[1]]).map((r2) => "दूसरा नाम " + r2[1]));
  ck("छ0 " + L + ": सूची के हर नाम (" + X.c.length + " नंबर + " + X.a.length + " दूसरे नाम) का उस भाषा में नाम (पैनल की नाम-तालिका)", miss.length === 0, miss.slice(0, 12).join(","));
}
if (!FAST) for (const L of ["en", "kn", "bn"]) { r = run([path.join(__dirname, "build_panel_i18n.js"), L, "--check"]); ck("छ " + L + " पैनल-पैक ताज़ा (नया खाना उस भाषा में)", r.code === 0, r.out.split("\n").slice(-4).join(" ")); }

console.log((fail ? "⛔" : "🏁") + " dev_suchi_check v2.3: " + pass + " पास, " + fail + " फ़ेल" + (FAST ? " (--fast: पैनल-पैक छोड़े)" : ""));
process.exit(fail ? 1 : 0);
