/* ============================================================
   generator/dev_apt_guard.js : v1.21 (18-Dec-2026, server zip v1.14, ChatGPT संयुक्त ऑडिट 19-Dec S04: करियर टेस्ट के जवाब server पर, रिपोर्ट सेव server के नतीजे के बाद; बिना जवाब का पैमाना-प्रश्न नहीं गिना जाता)
   v1.20 (17-Dec-2026, ChatGPT संयुक्त ऑडिट v1.10 पर: रिपोर्ट सेव की बुलाहट में चौथा हिस्सा opt, सिर्फ़ "पुरानी रसीद" के नीचे वाले अलग बटन की हामी) · v1.19 (17-Dec-2026, ChatGPT ऑडिट v1.9 पर: order माँगते समय ही server कहे कि पैसा वापस हो चुका, तो उसी order और उसी खाते की फ़ोन-प्रति तुरंत हटती है; बाक़ी प्रतियाँ नहीं) · v1.18 (17-Dec-2026, ChatGPT ऑडिट v1.8 पर: फ़ोन में रखी रिपोर्ट एक और हालत में हटती है: server कहे कि उस order का पैसा वापस (refund) हो चुका, क्योंकि वह order कभी सेव नहीं होगा; रिपोर्ट सेव पर भुगतान-जाँच के जवाब "नहीं हो पाया" के बिना) · v1.17 (17-Dec-2026, ChatGPT ऑडिट v1.7 पर: छपाई के लिए रखा हिस्सा छपाई ख़त्म/रद्द होते ही, अगली छुअन पर, दूसरी रिपोर्ट खुलते ही, पैनल ताज़ा होने पर और लॉगआउट पर हटे) · v1.16 (17-Dec-2026, ChatGPT ऑडिट v1.6 पर: pop-up रुके तब भी नतीजे पर और पैनल में वही सहेजा पाठ छपे) · v1.15 (17-Dec-2026, ChatGPT ऑडिट v1.5 पर, होल 03: नंबर, तारीख़ और स्थिति आए बिना Print/WhatsApp नहीं; "दोबारा" सिर्फ़ नंबर की जाँच; अवधि पूरी हो तो साफ़ लिखा; Print = सहेजा पाठ; "सलाह" पैनल भी) · v1.14 (17-Dec-2026, ChatGPT ऑडिट v1.4 पर: Print और WhatsApp में सिर्फ़ server में सेव मूल पाठ; हर रिपोर्ट-पन्ने का क्रमांक, देर से आया पुराना जवाब छूटता है; पाठ, नंबर और तारीख़ें आने तक दोनों बटन बंद) · v1.13 (17-Dec-2026, सहेजी रिपोर्ट का नंबर सिर्फ़ उसी order से: reportNumber बिना orderId कभी नहीं, नतीजे और "सलाह" पैनल दोनों जगह) · v1.12 (17-Dec-2026, ₹125 रिपोर्ट-order के साथ परीक्षा की पहचान rk; दूसरी रिपोर्ट का order मिले तो फ़ोन का रिकॉर्ड हटे) · v1.11 (16-Dec-2026, फ़ीस-नियम muft-pariksha-v1: करियर-पेज पर पूरा टेस्ट मुफ़्त, दिन की सीमा दो जगह, ₹100 कहीं नहीं; नियम-पत्रों में दिन की सीमा 2 और ₹125 नियम 6 में) · v1.10 (17-Nov-2026, कन्नड़ क-4: करियर-पन्ने पर उत्पाद का नाम उस भाषा की लिपि में भी मान्य, तालिका के META.requiredOwn से; और द्वार के बटन का नाम भाषा की तालिका से, एक नई जाँच; v1.9 14-Nov-2026, खेप 5-ग संस्करण 1.1; v1.8 14-Nov-2026, खेप 5-ग; v1.7 14-Nov-2026, खेप 5-क; v1.6 13-Nov-2026) · पहरेदार जाँच-यंत्र
   v1.9: देवनागरी में लिखी जाने वाली भाषा (मराठी) के लिए तीन जाँचें और: (1) उद्यम-नामों में हिंदी का रिसाव 0; (2) झलक की तालिका में हिंदी का रिसाव 0;
     (3) हिंदी-पहचान के नियम के नमूने: तय हिंदी शब्द, "हिंदी जैसे" शब्द और शब्द-मूल पकड़े जाते हैं, और मराठी के अपने शब्द नहीं पकड़े जाते
     (ताकि रजिस्टर की सूची चुपचाप ख़ाली या ढीली न हो सके)।
   v1.8: खंड 8 की "हिंदी का रिसाव" जाँच अब देवनागरी में लिखी जाने वाली भाषा (मराठी) पर भी सच में चलती है (रजिस्टर की हिंदी-पहचान सूची से);
     पहले ऐसी भाषा पर यह जाँच ख़ाली रहती थी। बाक़ी भाषाओं पर जाँच वही है।
   Founder का नियम (13-Nov-2026): जो content फीस से जुड़ा है, वह server पर रहेगा; repo पर सिर्फ़ मुफ़्त चीज़ें।
   यह यंत्र repo पर कुछ भी चढ़ाने से पहले देखता है कि:
     1. करियर टेस्ट का पूरा प्रश्न-भंडार या उसकी कच्ची फ़ाइलें repo में नहीं हैं।
     2. परीक्षा का इंजन repo के भंडार पर टिका नहीं है, और उसमें नए समय-नियम के अंक सही हैं।
     3. मुफ़्त नमूना-सेट 48 प्रश्नों का है, और 24 प्रश्नों का हर बेतरतीब चुनाव सब 24 सेक्टर ढकता है।
     4. इंजन पुराने फ़ोन (ES5) पर चलने लायक़ है।
     5. English की पाठ-तालिका इंजन के हर वाक्य से मेल खाती है।
     6. करियर-पेज (53 भाषाएँ) और टेस्ट-पेज परीक्षा के बारे में एक ही बात कहते हैं।
     7. निजता: server को क्या जाता है।
     8. (v1.7) नई भाषाएँ (generator/lib_apt_langs.js की LIVE सूची): किसी भी भाषा का भंडार या उसका स्रोत-पाठ repo में नहीं;
        हर नई भाषा की चारों फ़ाइलें यंत्र से ताज़ा; पन्नों की भाषा-कड़ियाँ रजिस्टर के बराबर; करियर-पन्ने की कड़ियाँ उसी भाषा की परीक्षा पर।
   एक भी दोष = ⛔ और exit 1। चलाना: node generator/dev_apt_guard.js
   ============================================================ */
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm"), cp = require("child_process");
var ROOT = path.resolve(__dirname, "..");
var pass = 0, fail = 0;
function ok(c, m) { if (c) { pass++; console.log("  ✅ " + m); } else { fail++; console.log("  ❌ " + m); } }
function rd(p) { return fs.readFileSync(path.join(ROOT, p), "utf8"); }
function ex(p) { return fs.existsSync(path.join(ROOT, p)); }
function noComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, ""); }

console.log("1. फीस वाला content repo में नहीं");
["assets/apt_sets", "assets/apt_sets_en", "generator/data/aptitude/en/bank", "functions", "apt_bank"].forEach(function (d) { ok(!ex(d), d + " : repo में नहीं है"); });
var aptDirs = fs.readdirSync(path.join(ROOT, "assets")).filter(function (n) { return /^apt_sets/.test(n); });
ok(aptDirs.length === 0, "assets में apt_sets से शुरू होने वाला कोई फ़ोल्डर नहीं (किसी भी भाषा का): " + aptDirs.join(","));
var gen = fs.readdirSync(path.join(ROOT, "generator")), gdata = fs.readdirSync(path.join(ROOT, "generator/data"));
var raw = gen.filter(function (n) { return /^build_khep|^split_apt_pool|^apt_en_bank|^build_apt_en_sets/.test(n); }).concat(gdata.filter(function (n) { return /^khep.*_texts/.test(n); }));
ok(raw.length === 0, "भंडार बनाने की कच्ची फ़ाइलें repo में नहीं: " + raw.slice(0, 4).join(","));
var leak = [];
fs.readdirSync(path.join(ROOT, "assets")).forEach(function (n) {
  if (!/\.js$/.test(n)) return;
  var s = fs.readFileSync(path.join(ROOT, "assets", n), "utf8");
  if (/APT_POOL\.push\.apply|APT_POOL\.push\(\s*\[/.test(s)) leak.push(n);
});
ok(leak.length === 0, "assets की किसी फ़ाइल में प्रश्न-भंडार दर्ज नहीं: " + leak.join(","));

console.log("2. इंजन server से प्रश्न लेता है, और समय-नियम के अंक सही हैं");
var eng = rd("assets/apt-session.js"), code = noComments(eng), pay = rd("assets/apt-pay.js");
ok(!/apt_sets|D\.pool\b|loadTopShards|pickSpread/.test(code), "इंजन में repo के भंडार का कोई रास्ता नहीं");
ok(/PAYAPI\(\)\.start\(/.test(code) && /PAYAPI\(\)\.next\(/.test(code) && /PAYAPI\(\)\.finish\(/.test(code), "इंजन तीनों server-काम बुलाता है (शुरू, अगला खंड, पूरी)");
ok(/"aptGate"/.test(pay) && /"aptStart"/.test(pay) && /"aptNext"/.test(pay) && /"aptFinish"/.test(pay), "भुगतान-पुल में चारों server-काम जुड़े हैं");
ok(!/"saveAptitudeResult"|"latestAptitudeResult"|saveResult\s*\(/.test(noComments(pay)) && !/saveResult|latestResult/.test(code), "बिना ₹125 के नतीजा server पर भेजने का कोई रास्ता नहीं");
/* v1.10 (कन्नड़ क-4): द्वार के बटन का नाम भाषा की वाक्यांश-तालिका से आता है। जिस भाषा की तालिका में "login" है, उसकी फ़ाइल में वही नाम "@login" पर है। */
var loginBad = [], loginLangs = fs.readdirSync(path.join(ROOT, "generator", "data", "aptitude")).filter(function (d) { return ex("generator/data/aptitude/" + d + "/strings.js") && typeof require(path.join(ROOT, "generator", "data", "aptitude", d, "strings.js")).login === "string"; });
loginLangs.forEach(function (d) { var nm = require(path.join(ROOT, "generator", "data", "aptitude", d, "strings.js")).login; if (!ex("assets/apt_session_" + d + ".js") || rd("assets/apt_session_" + d + ".js").indexOf('"@login":' + JSON.stringify(nm)) < 0) loginBad.push(d); });
ok(code.indexOf("((SX && SX['@login']) || 'Login / Dashboard')") >= 0 && code.split("Login / Dashboard").length - 1 === 1 && loginLangs.indexOf("kn") >= 0 && loginBad.length === 0, "द्वार का \"Login / Dashboard\" बटन भाषा की तालिका से नाम लेता है; तालिका में नाम वाली भाषाएँ: " + loginLangs.join(",") + " · दोष " + loginBad.join(","));
ok(/minSetSec:\s*600\b/.test(code) && /maxSetSec:\s*2400\b/.test(code) && /pauseMinSec:\s*60\b/.test(code) && /pauseMaxSec:\s*300\b/.test(code), "इंजन के अंक: खंड 10 से 40 मिनट, विराम 1 से 5 मिनट");
ok(/अधिकतम 40 मिनट और कम से कम 10 मिनट/.test(eng) && /1 से 5 मिनट का विराम/.test(eng) && /एक दिन में कुल 2 परीक्षाएँ/.test(eng), "पन्ने पर दिखने वाला पाठ उन्हीं अंकों से मेल खाता है");
ok(!/acs_apt_gate_v1/.test(code) && !/acs_apt_gate_v1/.test(noComments(pay)), "फ़ोन का पुराना निशान अब ताला नहीं है");

console.log("3. मुफ़्त नमूना-सेट और 24 का बेतरतीब चुनाव");
var win = {}; vm.runInNewContext(rd("assets/aptitude_data.js"), { window: win });
var D = win.APT_DATA, pv = rd("assets/aptitude-test.js");
ok(D && D.questions && D.questions.length === 48, "नमूना-सेट में 48 प्रश्न: " + (D && D.questions ? D.questions.length : 0));
var a = pv.indexOf("  function mgOf(q) {"), b = pv.indexOf("  function buildFlow(ids) {");
ok(a > 0 && b > a, "झलक-इंजन में चुनाव का हिस्सा मिला");
var sb = { D: D, Math: Math, out: null };
vm.runInNewContext(pv.slice(a, b) + "\nout = { pick24: pick24, mgOf: mgOf };", sb);
var bad = 0, kinds = {}, byId = {}; D.questions.forEach(function (q) { byId[q.id] = q; });
for (var i = 0; i < 2000; i++) {
  var ids = sb.out.pick24(), u = {}, m = {};
  ids.forEach(function (id) { u[id] = 1; sb.out.mgOf(byId[id]).forEach(function (x) { m[x] = 1; }); });
  if (ids.length !== 24 || Object.keys(u).length !== 24 || Object.keys(m).length !== 24) bad++;
  kinds[ids.slice().sort().join()] = 1;
}
ok(bad === 0, "2000 बार चुनाव: हर बार 24 अलग प्रश्न और सब 24 सेक्टर ढके (दोष " + bad + ")");
ok(Object.keys(kinds).length > 1500, "चुनाव सचमुच बेतरतीब है: 2000 में " + Object.keys(kinds).length + " अलग सेट");
ok(/acs_apt_li/.test(pv) && /ACS_APT_PREVIEW/.test(pv) && /previewHide\(!!user\)/.test(pay), "login होने पर झलक छिपाने का रास्ता जुड़ा है");

console.log("4. पुराने फ़ोन (ES5) पर चलने लायक़");
["assets/apt-session.js", "assets/aptitude-test.js", "assets/apt_strings.js"].forEach(function (f) {
  var c = noComments(rd(f)).replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g, "''");
  ok(!/=>|\blet\s|\bconst\s|`/.test(c), f + " : ES5 ही (arrow, let, const, backtick नहीं)");
  try { new vm.Script(rd(f)); ok(true, f + " : syntax ठीक"); } catch (e) { ok(false, f + " : syntax दोष " + e.message); }
});

console.log("5. English की पाठ-तालिका");
var r = cp.spawnSync(process.execPath, [path.join(__dirname, "build_apt_session_en.js"), "--check"], { encoding: "utf8" });
ok(r.status === 0 && /दोष 0/.test(r.stdout || ""), "इंजन के हर हिंदी वाक्य का English जोड़ा मौजूद है: " + ((r.stdout || "").split("\n")[0] || "").slice(0, 110));
var sx = {}; vm.runInNewContext(rd("assets/apt_session_en.js"), { window: sx });
var tb = (sx.APT_SX && sx.APT_SX.en) || {}, devIn = Object.keys(tb).filter(function (k) { return typeof tb[k] === "string" && /[\u0900-\u097F]/.test(tb[k]); });
ok(Object.keys(tb).length > 100 && devIn.length === 0, "English तालिका के English पाठ में देवनागरी नहीं (जोड़े " + Object.keys(tb).length + ")");

console.log("6. करियर-पेज और टेस्ट-पेज एक ही बात कहते हैं");
/* 28-Dec-2026: दिखने वाला करियर-पन्ना build_career_naya.py का है; नियमों का पूरा पाठ उसके स्रोत purana/ में जाँचते हैं, और नीचे नया पन्ना ताज़ा है यह भी */
var PUR = "generator/data/career_naya/purana/";
var hiC = rd(PUR + "hi.html"), enC = rd(PUR + "en.html");
ok(!/90 मिनट|असीमित|जितनी बार चाहें/.test(hiC), "हिंदी करियर-पेज पर पुराना दावा (90 मिनट, असीमित, जितनी बार चाहें) नहीं");
/* (16-Dec-2026, muft-pariksha-v1) पूरा टेस्ट सबके लिए मुफ़्त; दिन की सीमा अब पूरे टेस्ट के कार्ड और तुलना-तालिका में (2 जगह); ₹100 कहीं नहीं */
ok(/समय 3 × 40 मिनट का है/.test(hiC) && hiC.split("दिन में 2 बार तक").length - 1 === 2 && hiC.indexOf("पूरा 120-प्रश्न टेस्ट भी मुफ़्त है") > -1 && !/₹ ?100(?!\d)|100 रुपये/.test(hiC), "हिंदी करियर-पेज: 3 × 40 मिनट, पूरा टेस्ट मुफ़्त, \"दिन में 2 बार तक\" दोनों जगह, ₹100 कहीं नहीं");
ok(!/90 minutes|Unlimited times|as many times as you like|unlimited for pass holders|chances are unlimited|currently in Hindi/.test(enC), "English करियर-पेज पर पुराना दावा नहीं");
ok(/The time is 3 × 40 minutes/.test(enC) && enC.split("p to 2 times a day").length - 1 === 2 && enC.indexOf("The full 120-question test is also free") > -1 && !/₹ ?100(?!\d)|100 rupees/.test(enC) && enC.split('href="/en/aptitude-test.html#apt-full"').length - 1 === 3, "English करियर-पेज: 3 × 40 मिनट, पूरा टेस्ट मुफ़्त, \"up to 2 times a day\" दोनों जगह, ₹100 कहीं नहीं, और पूरी परीक्षा की तीनों कड़ियाँ English पेज पर");
var langDirs = fs.readdirSync(ROOT).filter(function (d) { return /^[a-z]{2,3}$/.test(d) && ex(d + "/career.html"); }), stale = [];
/* (v1.24, 22-Dec-2026, website zip V3) तालिका की जगहें अब हिंदी करियर-पन्ने से निकलती हैं (पक्के नंबर नहीं): पन्ने में पंक्ति जुड़े, तो जाँच ख़ुद सही जगह देखे */
var hiCarN = (function () { var h = rd(PUR + "hi.html"), re = />([^<>]*[\u0900-\u097F][^<>]*)</g, m, seen = {}, o = []; while ((m = re.exec(h))) { if (m[1].trim() && !seen[m[1]]) { seen[m[1]] = 1; o.push(m[1]); } } return o; })();
function hiAt(start) { for (var i = 0; i < hiCarN.length; i++) if (hiCarN[i].indexOf(start) === 0) return i; return -1; }
var IX_FULL = hiAt("इसमें 120 सवाल हैं।"), IX_CMP = hiAt("यहाँ: वॉर्म-अप टेस्ट और फुल टेस्ट, दोनों मुफ़्त"), IX_CERT = hiAt("📜 ₹125 का प्रमाणपत्र"), IX_PRIV = hiAt("फुल टेस्ट के जवाब टेस्ट पूरा होने पर ACS के server को जाते हैं।"), IX_FEE = hiAt("यहाँ: करियर रिपोर्ट 25 जनवरी 2027 तक मुफ़्त");
ok(IX_FULL > 0 && IX_CMP > 0 && IX_CERT > 0 && IX_PRIV > 0 && IX_FEE > 0 && hiCarN.length === 265, "हिंदी करियर-पन्ने की पाँच पंक्तियाँ मिलीं (पूरा टेस्ट, तुलना, ₹125, निजता, फीस की तारीख़); कुल 265 खंड", [IX_FULL, IX_CMP, IX_CERT, IX_PRIV, IX_FEE, hiCarN.length].join(","));
langDirs.forEach(function (d) {
  var src = path.join(ROOT, "generator", "career_" + d + "_strings.js");
  if (!fs.existsSync(src)) { stale.push(d + ":तालिका नहीं"); return; }
  var S = require(src), T = S.T || S.EN, pg = rd(PUR + d + ".html");
  if (!T || !/(^|\D)2(\D|$)/.test(T[IX_FULL]) || !/3 × 40/.test(T[IX_FULL]) || /(^|\D)90(\D|$)/.test(T[IX_FULL]) || !/(^|\D)2(\D|$)/.test(T[IX_CMP]) || !/125/.test(T[IX_CERT]) || /₹ ?100(?!\d)/.test(T.join("\n")) || T.length !== hiCarN.length) { stale.push(d + ":तालिका पुरानी"); return; }
  /* (v1.24, UDV2-04, UDV2-05; V3.2, UDV3-07) फीस की पंक्ति में मुफ़्त का आख़िरी दिन (25, 2027, 125) और निजता की पंक्ति हर भाषा की तालिका में */
  if (!/25/.test(String(T[IX_FEE]).replace(/125/g, "")) || /26/.test(T[IX_FEE]) || !/2027/.test(T[IX_FEE]) || !/125/.test(T[IX_FEE]) || !T[IX_PRIV] || T[IX_PRIV].length < 30) { stale.push(d + ":फीस या निजता की पंक्ति"); return; }
  /* v1.10: जिस भाषा का पन्ना उत्पाद का नाम अपनी लिपि में लिखता है (तालिका का META.requiredOwn; Founder का आदेश 16-Nov-2026, कन्नड़), वहाँ वही रूप देखा जाता है */
  var gp = (S.META && S.META.requiredOwn && S.META.requiredOwn["ACS GOLDEN PASS"]) ? String(S.META.requiredOwn["ACS GOLDEN PASS"]).replace(/^ACS\s+/, "") : "Golden Pass";
  if (!gp || pg.indexOf(gp) < 0) stale.push(d + ":पेज");
});
ok(langDirs.length === 52 && stale.length === 0, "52 भाषाओं के करियर-पेज और उनकी तालिकाएँ नए नियम पर: " + langDirs.length + " पेज, दोष " + stale.join(","));
ok(/पहले और दूसरे खंड के बाद 1 से 5 मिनट का विराम/.test(eng) && !/5 साल/.test(noComments(eng)), "टेस्ट-पेज का पाठ: विराम सिर्फ़ पहले और दूसरे खंड के बाद; \"5 साल\" का दावा नहीं (वह खेप 3 में आएगा)");

var allCareer = ["career.html", PUR + "hi.html"].concat(langDirs.map(function (d) { return d + "/career.html"; }), langDirs.map(function (d) { return PUR + d + ".html"; })), claim = [];
allCareer.forEach(function (f) { var t = rd(f); if (/QR|career-report-sample/.test(t)) claim.push(f); });
ok(allCareer.length === 106 && claim.length === 0, "53 करियर-पेजों पर QR, जाँच-नंबर या नमूना-रिपोर्ट का दावा नहीं (ये खेप 3 में प्रमाणपत्र के साथ लौटेंगे): " + claim.join(","));
ok(!/unique नंबर|Unique नंबर|फ़ोन बदलने पर भी|नतीजा-सार \(login पर\)/.test(hiC) && !/unique number|survives a phone change|Full-test result summary/.test(enC), "करियर-पेज पर \"नतीजा अपने-आप server पर सेव\" और \"unique नंबर\" वाली पंक्तियाँ नहीं");
ok(!/id="apt-all24"/.test(code) && code.indexOf("सभी 24 सेक्टर के स्कोर") < 0, "(22-Dec-2026, Founder: रिपोर्ट में सेक्टर के नाम नहीं) नतीजे में 24 सेक्टरों के स्कोर की सूची नहीं; सिर्फ़ उद्यम, हर एक के साथ उसका सेक्टर");
var prevJs = noComments(rd("assets/aptitude-test.js"));
/* (22-Dec-2026, aptitude-test.js v2.4; Founder: "करियर रिपोर्ट में सेक्टर के नाम नहीं") वॉर्म-अप टेस्ट अब सिर्फ़ अभ्यास है: अंत में कोई गिनती, कोई सेक्टर, कोई अंक नहीं */
ok(!/function compute\(/.test(prevJs) && !/apt-row/.test(prevJs) && !/S\("res(Strong|Next|24|Head)"\)/.test(prevJs) && /BT\.pul\(box,/.test(prevJs) && /head\("h2", S\("e1"\), S\("e2"\)\)/.test(rd("assets/apt-baat.js")), "वॉर्म-अप टेस्ट के अंत में सेक्टर की सूची और अंक नहीं; सिर्फ़ \"पूरा हुआ\" का पन्ना");
(function () { var H = fs.readFileSync(path.join(ROOT, "assets/apt_strings.js"), "utf8"); ok(!/res(Strong|Next|24|Head): |unk[HP]: |note1: /.test(H) && /doneHead: "✅ वॉर्म-अप टेस्ट पूरा हुआ \("/.test(H) && /doneP2: "120 प्रश्नों के फुल टेस्ट के बाद आपको 5 उद्यमों तक के नाम मिलते हैं। हर उद्यम के साथ उसका सेक्टर लिखा होता है।"/.test(H), "हिंदी वाक्य-तालिका: सेक्टर वाले नतीजे की कुंजियाँ हटीं, \"पूरा हुआ\" के वाक्य जुड़े"); ["en","as","bn","gu","kn","ml","mr","ne","or","pa","ta","te","ur"].forEach(function (c) { var P = fs.readFileSync(path.join(ROOT, "assets/apt_" + c + ".js"), "utf8"); ok(!/"res(Strong|Next|24|Head)"|"unk[HP]"|"note1"/.test(P) && /"doneHead"/.test(P) && /"doneP1"/.test(P) && /"doneP2"/.test(P), "पैक " + c + ": वही कुंजियाँ (सेक्टर वाला नतीजा नहीं)"); }); })();

var consent = ["rules-consent-learner.html"].concat(fs.readdirSync(ROOT).filter(function (d) { return /^[a-z]{2,3}$/.test(d) && ex(d + "/rules-consent-learner.html"); }).map(function (d) { return d + "/rules-consent-learner.html"; })), cbad = [];
consent.forEach(function (f) { if (/असीमित|unlimited|ilimitad|illimit|সীমাহীন|безлимит|tanpa batas|لامحدود|غير محدودة|unbegrenzt|無制限|无限次|अमर्याद|అపరిమిత|ಅಪರಿಮಿತ|ಅನಿಯಮಿತ|ಮಿತಿಯಿಲ್ಲ|ଅସୀମିତ|ଅସୀମ|ସୀମାହୀନ|અમર્યાદિત|અસીમિત|અનલિમિટેડ|வரம்பற்ற|எல்லையற்ற|அளவற்ற|പരിധിയില്ലാ|അപരിമിത|അൺലിമിറ്റഡ്|অসীম|আনলিমিটেড|ਅਸੀਮਤ|ਅਸੀਮਿਤ|ਬੇਅੰਤ|ਅਨਲਿਮਿਟਿਡ|ਅਣਗਿਣਤ|अनलिमिटेड|अनगिन्ती|बेहिसाब/.test(rd(f))) cbad.push(f); });
/* (07-Dec-2026, ओड़िया) 17वाँ पत्र: /or/rules-consent-learner.html ("ଦିନକୁ 2 ଥର ପର୍ଯ୍ୟନ୍ତ") · (08-Dec-2026, गुजराती) 18वाँ पत्र: /gu/rules-consent-learner.html ("દિવસમાં 2 વાર સુધી") · (09-Dec-2026, तमिल) 19वाँ पत्र: /ta/rules-consent-learner.html ("ஒரு நாளில் 2 முறை வரை") · (09-Dec-2026, मलयालम) 20वाँ पत्र: /ml/rules-consent-learner.html ("ഒരു ദിവസം 2 തവണ വരെ") · (09-Dec-2026, असमिया) 21वाँ पत्र: /as/rules-consent-learner.html ("দিনত 2 বাৰলৈকে") · (09-Dec-2026, पंजाबी) 22वाँ पत्र: /pa/rules-consent-learner.html ("ਦਿਨ ਵਿੱਚ 2 ਵਾਰ ਤੱਕ") · (09-Dec-2026, नेपाली) 23वाँ पत्र: /ne/rules-consent-learner.html ("दिनमा 2 पटकसम्म") */
/* (16-Dec-2026, muft-pariksha-v1) Golden Pass वाली "पूरा टेस्ट मुफ़्त, दिन में 2 बार तक" पंक्ति हटी: अब परीक्षा सबके लिए मुफ़्त।
   दिन की सीमा नियम 6 के ruleFeeX में ("सब परीक्षाएँ मिलाकर अधिकतम 2") हर भाषा में रहती है; पहरा उसी पर। */
var dbad = []; consent.forEach(function (f) { var x = ((rd(f).match(/<span id="ruleFeeX">([\s\S]*?)<\/span>/) || [])[1] || "").replace(/<[^>]+>/g, ""); if (!(/(^|\D)2(\D|$)/.test(x) || /اختباران في اليوم/.test(x)) || !/125/.test(x)) dbad.push(f); });   /* अरबी में "2" द्विवचन-शब्द से: اختباران */
var hiL = rd("rules-consent-learner.html");
ok(consent.length === 53 && cbad.length === 0 && dbad.length === 0 && hiL.indexOf("एक दिन में सब परीक्षाएँ मिलाकर अधिकतम 2") > -1 && hiL.indexOf("कोर्स की अंतिम online परीक्षा सबके लिए मुफ़्त") > -1 && !/में पूरा टेस्ट मुफ़्त, दिन में 2 बार तक/.test(hiL), "learner नियम-पत्र (53 भाषाएँ): \"असीमित\" कहीं नहीं; नियम 6 में दिन की सीमा 2 और ₹125 हर भाषा में; हिंदी में परीक्षा सबके लिए मुफ़्त (16-Dec-2026)" + (cbad.length || dbad.length ? ": " + cbad.concat(dbad).join(",") : ""));

console.log("7. निजता: server को क्या जाता है");
var payJs = noComments(rd("assets/apt-pay.js"));
ok(!/yob\s*:/.test(noComments(eng)) && /band:\s*bandOf\(/.test(eng), "जन्म का साल server को नहीं भेजा जाता; सिर्फ़ उम्र-वर्ग जाता है");
ok(/var orderReq = \{ v: 3, rk: String\(rk \|\| ""\) \};/.test(payJs) && /createAptitudeReportOrder"\)\(orderReq\)/.test(payJs) && !/orderReq\.reportText/.test(payJs) && /reportText: p\.t, rk: p\.rk \|\| ""/.test(payJs) && /\}, C && C\.sid, opt\);/.test(noComments(eng)) && !/createAptitudeReportOrder"\)\(\{[^}]*reportText/.test(payJs) && /verifyAptitudeReportPayment"\)\(\{[\s\S]{0,200}reportText: p\.t/.test(payJs), "₹125: रिपोर्ट का पाठ order के साथ नहीं, भुगतान पक्का होने पर ही भेजा जाता है");
var dashJs = noComments(rd("assets/dashboard.js"));
ok(/reportNumber: function \(cb, orderId\) \{\s*if \(!orderId\) \{ cb\(new Error\("no order"\)\); return; \}\s*httpsCallable\(functions, "reportNumber"\)\(\{ orderId: String\(orderId\) \}\)/.test(payJs)
   && /showSavedOptions\(info && info\.reportText, info && info\.orderId, my\)/.test(code) && /function showSavedOptions\(savedText, orderId, my\)/.test(code) && /\}, orderId\);/.test(code)
   && (dashJs.match(/httpsCallable\(functions, "reportNumber"\)/g) || []).length === 1 && /if \(d\.orderId\) \{ try \{ const r2 = await httpsCallable\(functions, "reportNumber"\)\(\{ orderId: String\(d\.orderId\) \}\)/.test(dashJs)
   && !/httpsCallable\(functions, "reportNumber"\)\(\{\}\)/.test(payJs + dashJs),
   "रिपोर्ट-नंबर सिर्फ़ उसी order का: नतीजे पर सेव वाले order से, \"सलाह\" पैनल में latestAptitudeReport के orderId से; बिना orderId कभी नहीं");
/* (v1.14) ChatGPT ऑडिट v1.4 पर: (1) अगले दिन खोली रिपोर्ट का पाठ नई तारीख़ वाला था; (2) देर से आया पुराना जवाब नए पन्ने पर लिखा गया */
var sso = code.slice(code.indexOf("function showSavedOptions("), code.indexOf("function renderResult("));
ok(sso.length > 200 && !/reportText/.test(sso.replace(/info && info\.reportText/g, "")) && /encodeURIComponent\(full\)/.test(sso) && /var full = '';/.test(sso) && /full = savedText \+ '\\n' \+ line;/.test(sso)
   && /typeof savedText !== 'string' \|\| !savedText \|\| !orderId/.test(sso) && (sso.match(/full = /g) || []).length === 2,
   "(v1.15) Print और WhatsApp में सिर्फ़ server में सेव मूल पाठ (savedText) + इसी order की नंबर-पंक्ति; नंबर न आए तो कोई पाठ नहीं (full ख़ाली); इस पन्ने पर बना पाठ कभी नहीं");
ok(/var REP_GEN = 0;/.test(code) && /var my = \+\+REP_GEN;/.test(code) && (code.match(/if \(my !== REP_GEN\) return;/g) || []).length === 5,
   "(v1.14, v1.21) हर रिपोर्ट-पन्ने का अपना क्रमांक; बटन, सेव का जवाब, showSavedOptions, नंबर का जवाब और (v1.21) server के नतीजे की प्रतीक्षा, पाँचों जगह पुराना जवाब छूट जाता है");
/* (v1.21, 18-Dec-2026, server zip v1.14, ChatGPT संयुक्त ऑडिट 19-Dec S04; Founder: "जवाब server पर जाएँ, अंक server गिने") */
var finJs = code.slice(code.indexOf("function finish(byClock)"), code.indexOf("function secScore("));
ok(/tellFinish\(C\.sid, 0, ansOut\(C\.ans\)\)/.test(finJs) && /PAYAPI\(\)\.finish\(\{ sid: sid, ans: ans \}/.test(finJs)
   && /\['v', 'v11', 'first', 'last'\]\.forEach/.test(finJs) && /finSet\(sid, r && r\.done === true \? 'done' : 'no', r\)/.test(finJs),   /* (v2.31) r: server के गिने उद्यम भी */
   "(v1.21, S04) अंतिम जमा पर इसी परीक्षा के जवाब (सिर्फ़ अंक-रूप v, v11, first, last) aptFinish के साथ server पर; server का done / नहीं याद रहता");
var wrsJs = code.slice(code.indexOf("function wireReportSave("), code.indexOf("function showSavedOptions("));
ok(/if \(C && C\.fin === 'wait'\)/.test(wrsJs) && /if \(C && C\.fin === 'no'\)/.test(wrsJs) && /FIN_WAIT\.push\(/.test(wrsJs)
   && /no-test\|report-mismatch/.test(wrsJs) && wrsJs.indexOf("C.fin === 'wait'") < wrsJs.indexOf("go(null);"),
   "(v1.21, S04) रिपोर्ट सेव server के जवाब के बाद: प्रतीक्षा में रुकता है, परीक्षा पूरी न मानी गई तो साफ़ संदेश (सेव नहीं); server के no-test और report-mismatch संदेश वैसे ही");
ok(/if \(typeof sc !== 'number'\) return;/.test(code.slice(code.indexOf("function tally("), code.indexOf("function rank("))),
   "(v1.21) बिना जवाब वाला पैमाना-प्रश्न किसी सेक्टर में नहीं जुड़ता (server की गिनती जैसा; पहले अंक NaN हो सकते थे)");
var okNoRe = /if \(err \|\| !d \|\| d\.found !== true \|\| typeof d\.reportNo !== 'string' \|\| !d\.reportNo \|\| !\/\^\\d\{4\}-\\d\\d-\\d\\d\$\/\.test\(vu\) \|\| \(d\.status !== 'valid' && d\.status !== 'expired'\)\) \{ fail\(\); return; \}/;
ok(/lock\(true\);/.test(sso) && /lock\(false\);/.test(sso) && sso.indexOf("lock(true);") < sso.indexOf("reportNumber(") && sso.lastIndexOf("lock(false);") > sso.indexOf("reportNumber(") && (sso.match(/lock\(false\)/g) || []).length === 1
   && /if \(pb\) pb\.disabled = on;/.test(sso) && /wa\.removeAttribute\('href'\)/.test(sso) && okNoRe.test(sso) && sso.search(okNoRe) < sso.indexOf("lock(false);")
   && sso.indexOf("if (me !== att) return;") > sso.indexOf("reportNumber(") && sso.indexOf("if (me !== att) return;") < sso.search(okNoRe),
   "(v1.15) Print और WhatsApp तभी खुलते हैं जब इसी order का नंबर, तारीख़ (YYYY-MM-DD) और स्थिति (valid/expired) आएँ; ग़लती, \"नहीं मिला\" या अधूरा जवाब = दोनों बंद; पुरानी कोशिश का जवाब छूटता है");
ok(/if \(pb\) pb\.onclick = function \(\) \{ if \(!pb\.disabled && full\) printSaved\(full\); \};/.test(sso) && !/window\.print\(\)/.test(sso.slice(0, sso.indexOf("function printSaved(")))
   && /function printSaved\(t\) \{[\s\S]{0,200}window\.open\(''/.test(code) && /esc\(t\)/.test(code.slice(code.indexOf("function printSaved("), code.indexOf("function renderResult("))),
   "(v1.15) Print भी वही सहेजा पाठ + नंबर-पंक्ति छापता है जो WhatsApp में जाता है (\"सलाह\" पैनल जैसा), पन्ना नहीं; pop-up रुके तभी पन्ना");
ok(/var fail = function \(\) \{[\s\S]{0,400}L\('server से जवाब नहीं मिला।'\)[\s\S]{0,200}id="apt-report-retry">' \+ L\('🔄 दोबारा'\)/.test(sso) && /if \(rb\) rb\.onclick = function \(\) \{ rb\.disabled = true; ask\(\); \};/.test(sso)
   && (sso.match(/reportNumber\(/g) || []).length === 1 && sso.indexOf("reportNumber(") > sso.indexOf("var ask = function") && /var ask = function \(\) \{\s*var me = \+\+att;/.test(sso),
   "(v1.15) नंबर न मिले तो \"server से जवाब नहीं मिला\" और \"🔄 दोबारा\": वह सिर्फ़ नंबर की जाँच दोहराता है (सेव या भुगतान नहीं)");
var prSl = code.slice(code.indexOf("function printSaved("), code.indexOf("function renderResult("));
ok(/if \(w && w\.document\) \{[^\n]*esc\(t\)[^\n]*return; \}\s*printHere\('<pre dir="auto" style="font-size:16px;white-space:pre-wrap">' \+ esc\(t\) \+ '<\/pre>'\);/.test(prSl) && !/\n\s*window\.print\(\);\s*\n\s*\}\s*\n\s*function printHere/.test(prSl)
   && /function printHere\(html\) \{[\s\S]{0,500}@media print\{body>\*:not\(#acs-print-only\)\{display:none!important\}#acs-print-only\{display:block!important\}\}[\s\S]{0,200}document\.body\.appendChild\(d\);[\s\S]{0,700}window\.print\(\);/.test(prSl)
   && /const ph = "<pre style='font-size:16px;white-space:pre-wrap'>"\+esc\(o2 \?/.test(dashJs) && /if \(w\) \{ w\.document\.write\(ph\); w\.print\(\); \}\s*else \{[\s\S]{0,300}@media print\{body>\*:not\(#acs-print-only\)\{display:none!important\}#acs-print-only\{display:block!important\}\}[\s\S]{0,120}document\.body\.appendChild\(pd\);[\s\S]{0,700}window\.print\(\);/.test(dashJs),
   "(v1.16) छपाई की खिड़की न खुले (फ़ोन पर pop-up रोक), तो भी नतीजे पर और पैनल में वही सहेजा पाठ + नंबर-पंक्ति छपती है (इसी पन्ने से, बाक़ी पन्ना छपाई में छिपा); पूरा पन्ना या कुछ नहीं, ऐसा नहीं");
var phSl = code.slice(code.indexOf("function printHere("), code.indexOf("function renderResult("));
var pdSl = dashJs.slice(dashJs.indexOf('document.body.appendChild(pd);'), dashJs.indexOf('if (rn) { ownSync();'));
ok(/function printClear\(\) \{ var o = document\.getElementById\('acs-print-only'\); if \(o && o\.parentNode\) o\.parentNode\.removeChild\(o\); \}/.test(code)
   && /window\.addEventListener\('afterprint', off\)/.test(phSl) && /window\.removeEventListener\('afterprint', off\)/.test(phSl) && /\['pointerdown', 'keydown', 'touchstart'\]/.test(phSl) && /document\.addEventListener\(n, off, true\)/.test(phSl) && /if \(d\.parentNode\) d\.parentNode\.removeChild\(d\);/.test(phSl)
   && /var my = \+\+REP_GEN;\s*printClear\(\);/.test(code) && /function renderResult\(byClock\) \{\s*printClear\(\);/.test(code)
   && /window\.addEventListener\("afterprint", off\)/.test(pdSl) && /window\.removeEventListener\("afterprint", off\)/.test(pdSl) && /\["pointerdown", "keydown", "touchstart"\]/.test(pdSl) && /pd\.remove\(\); \};/.test(pdSl)
   && /const me = \+\+aptRun;\s*try \{ const po = document\.getElementById\("acs-print-only"\); if \(po\) po\.remove\(\); \} catch/.test(dashJs)
   && /window\.doLogout = async \(\)=>\{ try\{ const po=document\.getElementById\("acs-print-only"\); if\(po\) po\.remove\(\); \}catch/.test(dashJs)
   && /onAuthStateChanged\(auth, function \(user\) \{\s*if \(!user\) \{ try \{ var po = document\.getElementById\("acs-print-only"\); if \(po && po\.parentNode\) po\.parentNode\.removeChild\(po\); \}/.test(payJs),
   "(v1.17) छपाई के लिए रखा हिस्सा (उसकी शैली समेत) छपाई ख़त्म या रद्द होते ही, पन्ने पर अगली छुअन पर, दूसरी रिपोर्ट या नया नतीजा खुलते ही, \"सलाह\" पैनल ताज़ा होने पर और लॉगआउट पर हटता है (नतीजा-पन्ना और पैनल दोनों)");
ok(/name: o\.name \|\| "Applied Computer School®",\s*description: L\("अभिरुचि-रिपोर्ट सेव \(₹125\)"\)/.test(payJs), "(v1.17) करियर-रिपोर्ट की भुगतान-खिड़की में पंजीकृत नाम Applied Computer School®");
ok(/d\.status === 'valid' \? L\(' · online जाँच: acslearn\.com\/verify · मान्य: '\) : L\(' · online जाँच: acslearn\.com\/verify · जाँच की अवधि पूरी हुई: '\)/.test(sso),
   "(v1.15) जाँच की अवधि पूरी हो चुकी हो, तो नतीजे पर साफ़ \"जाँच की अवधि पूरी हुई\" (\"मान्य\" सिर्फ़ valid पर)");
ok(/if \(!rn\) \{ aptRetry\(/.test(dashJs) && /x\.found === true && typeof x\.reportNo === "string" && x\.reportNo && \/\^\\d\{4\}-\\d\\d-\\d\\d\$\/\.test\(String\(x\.validUntil \|\| ""\)\) && \(x\.status === "valid" \|\| x\.status === "expired"\)\) rn = x;/.test(dashJs)
   && dashJs.indexOf("if (!rn) { aptRetry(") < dashJs.indexOf('id="apt-old-print"') && /🔄 दोबारा कोशिश करें/.test(dashJs) && /rb\.onclick = function \(\) \{ rb\.disabled = true; aptLast\(\); \};/.test(dashJs)
   && (dashJs.match(/if \(me !== aptRun\) return;/g) || []).length === 2 && /catch\(e\) \{ if \(me === aptRun\) aptRetry\(""\); \}/.test(dashJs),
   "(v1.15) \"सलाह\" पैनल भी: नंबर, तारीख़ और स्थिति न आएँ तो Print/WhatsApp नहीं बनते, \"🔄 दोबारा कोशिश करें\" पूरी जाँच दोहराता है; पुराने दौर का जवाब छूटता है");
ok(/if \(savingReport\) \{ var be = new Error\("busy"\); be\.code = "busy"; onDone\(be\); return; \}/.test(payJs) && /if \(err && err\.code === 'busy'\) \{ if \(msg\) msg\.textContent = L\('⏳ रुकिए…'\); return; \}/.test(code), "(v1.14) एक सेव चल रहा हो और दूसरा दबे, तो बटन चुपचाप अटका नहीं रहता: पन्ना \"⏳ रुकिए…\" दिखाता है और बटन फिर खुलता है");
ok(!/\d+ \* 86400000/.test(payJs) && (payJs.match(/pendDrop\(/g) || []).length === 3 && /\(e\.details\.code === "other" \|\| e\.details\.code === "refunded"\)\) pendDrop\(p\.o\)/.test(payJs) && /if \(d\.ok && d\.saved !== false\) \{ pendDrop\(p\.o\); cb\(null, \{ orderId: p\.o, reportText: \(typeof d\.reportText === "string" && d\.reportText\) \? d\.reportText : null \}\); \}/.test(payJs) && !/not-paid/.test(payJs), "फ़ोन में रखी रिपोर्ट अपने-आप सिर्फ़ तब मिटती है जब server \"सेव हो गई\" कहे (या (v1.18) कहे कि order दूसरी रिपोर्ट का है या उसका पैसा वापस हो चुका, यानी वह कभी सेव नहीं होगा); समय देखकर या \"भुगतान नहीं हुआ\" सुनकर कभी नहीं");
ok(/function pendDropMine\(o, uid\) \{ pendPut\(pendAll\(\)\.filter\(function \(x\) \{ return !\(x && x\.o === o && x\.u === uid\); \}\)\); \}/.test(payJs) && (payJs.match(/pendDropMine\(/g) || []).length === 2 && /if \(dc === "refunded" && e\.details\.orderId\) pendDropMine\(String\(e\.details\.orderId\), u\.uid\);/.test(payJs), "(v1.19) order माँगते समय refunded: सिर्फ़ उसी order और उसी खाते की फ़ोन-प्रति हटती है, बाक़ी कोई नहीं");
ok(/तीन बातें बताता है/.test(eng) && /उम्र-वर्ग/.test(eng) && /पहले आ चुके प्रश्नों के नंबर/.test(eng), "शुरुआती कार्ड पर server को जाने वाली तीनों बातें लिखी हैं");
ok(/ऊपर के सेक्टर परीक्षा के दौरान रिकॉर्ड में रहते हैं/.test(eng) && (eng.match(/सेक्टर-समूहों के नाम/g) || []).length >= 3 && !/इन तीनों को सेव नहीं करता/.test(eng) && /your top sectors do stay in the record/.test(rd("assets/apt_session_en.js")) && !/does not save these three/.test(rd("assets/apt_session_en.js")), "शुरुआती कार्ड (हिंदी और English) सच बताता है: ऊपर के सेक्टर परीक्षा के दौरान सेक्टर-समूहों के नाम के रूप में server के रिकॉर्ड में रहते हैं");
ok(["आपके खाते की पहचान", "परीक्षा की भाषा", "परीक्षा का रास्ता", "बेतरतीब नंबर", "समय-सीमाएँ", "दिए गए प्रश्नों के नंबर", "कितनी परीक्षाएँ शुरू और पूरी कीं", "48 घंटे बाद", "भुगतान का रिकॉर्ड"].every(function (k) { return eng.indexOf(k) >= 0; }) && !/सिर्फ़ दिए जा चुके प्रश्नों की सूची/.test(eng) && !/₹100/.test(noComments(eng)), "(16-Dec) करियर टेस्ट का ₹100 अब नहीं; शुरुआती कार्ड बताता है कि server परीक्षा के दौरान सचमुच क्या-क्या रखता है, कब मिटाता है, और भुगतान का रिकॉर्ड अलग रहता है");

console.log("8. नई भाषाएँ (भाषा-सूची की LIVE पंक्ति)");
var LANGS = require("./lib_apt_langs.js"), NEWL = LANGS.LIVE.filter(function (c) { return c !== "hi" && c !== "en"; });
var aroot = path.join(ROOT, "generator/data/aptitude");
var bankDirs = fs.readdirSync(aroot).filter(function (d) { return fs.existsSync(path.join(aroot, d, "bank")) || fs.existsSync(path.join(aroot, d, "_stamp")); });
ok(bankDirs.length === 0 && !ex("generator/data/aptitude/session_subset.json"), "किसी भी भाषा के भंडार का स्रोत-पाठ, मुहर या सूची repo में नहीं: " + bankDirs.join(","));
var shardLike = [];
fs.readdirSync(path.join(ROOT, "assets")).forEach(function (n) { if (/\.js$/.test(n) && /APT_EN\s*=\s*window\.APT_EN/.test(fs.readFileSync(path.join(ROOT, "assets", n), "utf8"))) shardLike.push(n); });
ok(shardLike.length === 0, "assets की किसी फ़ाइल में किसी भाषा का प्रश्न-टुकड़ा नहीं: " + shardLike.join(","));
ok(!ex("generator/apt_lang_bank.js") && !ex("generator/build_apt_bank.js"), "भंडार के औज़ार repo में नहीं (वे server-पैकेज में रहते हैं)");
ok(/function UN\(name, n\)/.test(code) && (code.match(/UN\(p\.u\.name, p\.u\.n\)/g) || []).length === 3 && /UDN_URL \? \[UDN_URL\] : \[\]/.test(code) && !/@sets/.test(code), "इंजन: नतीजे की तीनों जगह उद्यम का नाम भाषा की तालिका से; repo के टुकड़ों का पता नहीं");
ok(/function AX\(svg\)/.test(prevJs) && (prevJs.match(/AX\(ART\[/g) || []).length === 4 && !/[^(]ART\[[a-z.]+\] \+ "<\/div>"/.test(prevJs), "वॉर्म-अप इंजन: हर जगह चित्र के भीतर का हिंदी अक्षर इस भाषा के अक्षर से बदला जाता है");
var HL = LANGS.hreflangLines().join("\n");
function hlOf(f) { return (rd(f).match(/<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g) || []).join("\n"); }
var hlBad = ["career.html", "en/career.html"].concat(NEWL.map(function (c) { return c + "/career.html"; })).filter(function (f) { return !ex(f) || hlOf(f) !== (typeof HL === "string" ? HL.split("/aptitude-test.html").join("/career.html") : HL); });
ok(hlBad.length === 0, "हिंदी, English और हर नई भाषा के परीक्षा-पन्ने पर भाषा-कड़ियाँ रजिस्टर के बराबर (" + LANGS.hreflangLines().length + " पंक्तियाँ): " + hlBad.join(","));
var testPages = fs.readdirSync(ROOT).filter(function (d) { return /^[a-z]{2,3}$/.test(d) && ex(d + "/career.html"); }).sort();
ok(testPages.join() === LANGS.LIVE.filter(function (c) { return c !== "hi"; }).sort().join(), "परीक्षा-पन्ने ठीक उन्हीं भाषाओं के हैं जो LIVE सूची में हैं: " + testPages.join(","));
NEWL.forEach(function (c) {
  var r2 = cp.spawnSync(process.execPath, [path.join(__dirname, "build_apt_lang.js"), c, "--check"], { encoding: "utf8" });
  ok(r2.status === 0 && /दोष 0/.test(r2.stdout || "") && /5 फ़ाइलें ताज़ा/.test(r2.stdout || ""), c + ": चारों फ़ाइलें यंत्र से ताज़ा हैं: " + ((r2.stdout || "").split("\n").filter(function (l) { return /⛔|🏁/.test(l); })[0] || "").slice(0, 110));
  var pg = ex(c + "/career.html") ? rd(c + "/career.html") : "";
  ok(pg.indexOf('window.APT_LANG="' + c + '"') > 0 && pg.indexOf("/assets/apt_" + c + ".js") > 0 && pg.indexOf("/assets/apt_session_" + c + ".js") > 0 && pg.indexOf('<html lang="' + c + '"') >= 0, c + ": पन्ने पर भाषा का निशान और उसी भाषा की दोनों तालिकाएँ");
  var sx = {}; try { var w3 = { APT_SX: {} }; vm.runInNewContext(rd("assets/apt_session_" + c + ".js"), { window: w3 }); sx = w3.APT_SX[c] || {}; } catch (e3) {}
  var hiKeys = Object.keys(sx).filter(function (k) { return k.charAt(0) !== "@"; });
  /* देवनागरी में लिखी जाने वाली भाषा (मराठी) में "देवनागरी अक्षर" से हिंदी नहीं पहचानी जा सकती; वहाँ रजिस्टर की हिंदी-पहचान सूची (LANGS.hindiMark) लगती है */
  var devLeak = LANGS.L[c].script === "Deva" ? hiKeys.filter(function (k) { return LANGS.hindiMark(c, String(sx[k]).replace(/<[^>]*$/, " ").replace(/<[^>]+>/g, " ")); }) : hiKeys.filter(function (k) { return /[\u0900-\u0963\u0966-\u097F]/.test(sx[k]); });
  ok(hiKeys.length > 100 && devLeak.length === 0 && sx["@udyam"] === "/assets/apt_udyam_" + c + ".js" && !sx["@sets"], c + ": वाक्यांश-तालिका में " + hiKeys.length + " जोड़े, हिंदी का रिसाव 0, उद्यम-नामों का पता दर्ज");
  var un = {}; try { var w4 = {}; vm.runInNewContext(rd("assets/apt_udyam_" + c + ".js"), { window: w4 }); un = (w4.APT_UDN && w4.APT_UDN.lang === c && w4.APT_UDN.n) || {}; } catch (e4) {}
  /* (26-Nov-2026, सेक्टर-नियम v1.2) गिनती assets/udyam_data.js से: नया उद्यम-कार्ड जुड़े तो हर भाषा-पैक में उसका नाम भी हो */
  var nCards = new Function(rd("assets/udyam_data.js") + ";return ALL_SECTORS.length;")();
  /* (29-Nov-2026, सेक्टर-सुधार) गिनती नंबर-कतार से: छपे नंबर (न «पन्ना बाक़ी», न «जुड़वाँ») = कार्ड-सूची = भाषा-पैक */
  var LGx = JSON.parse(rd("generator/data/udyam_serial_ledger.json")), nPub = Object.keys(LGx).filter(function (k) { return !LGx[k].sthiti; }).length;
  ok(nCards === nPub && Object.keys(un).length === nCards, c + ": उद्यमों के नाम " + nCards + " (उद्यम-सूची जितने): " + Object.keys(un).length);
  if (LANGS.L[c].script === "Deva") {
    var unLeak = Object.keys(un).filter(function (k) { return LANGS.hindiMark(c, String(un[k])); });
    ok(unLeak.length === 0, c + ": उद्यम-नामों में हिंदी का रिसाव 0" + (unLeak.length ? " (पहला: " + unLeak[0] + " " + un[unLeak[0]] + ")" : ""));
    var pv = [], w5 = {}; try { vm.runInNewContext(rd("assets/apt_" + c + ".js"), { window: w5 }); } catch (e5) {}
    (function walk(o) { if (typeof o === "string") pv.push(o); else if (o && typeof o === "object") Object.keys(o).forEach(function (k) { walk(o[k]); }); })([(w5.APT_STR || {})[c], (w5.APT_TR && w5.APT_TR.lang === c) ? [w5.APT_TR.mg, w5.APT_TR.q, w5.APT_TR.k] : null]);
    var pvLeak = pv.filter(function (x) { return LANGS.hindiMark(c, x.replace(/<[^>]*$/, " ").replace(/<[^>]+>/g, " ")); });
    ok(pv.length > 200 && pvLeak.length === 0, c + ": झलक की तालिका में " + pv.length + " पाठ, हिंदी का रिसाव 0" + (pvLeak.length ? " (पहला: " + pvLeak[0].slice(0, 50) + ")" : ""));
    if (c === "mr") {
      var MUST = ["सामन्यात हार असो वा जीत", "खिलाडूवृत्ती ठेवणे", "आकड्यांचा मिलान", "घाऊक कटाई", "देशी जुगाड", "तुम्हाला मदद हवी", "हे काम अच्छा आहे", "शेत में काम"],
          FREE = ["सामन्यात पराभव असो वा विजय, खेळाडूवृत्ती ठेवणे", "फुलांचे हार", "को-वर्किंग चालवणे", "के-पॉप नृत्याचा वर्ग", "खेळाडूंची टीम", "माल रोखून ठेवणे", "आवडेल का?"];
      var miss = MUST.filter(function (x) { return !LANGS.hindiMark(c, x); }), wrong = FREE.filter(function (x) { return LANGS.hindiMark(c, x); });
      ok(miss.length === 0 && wrong.length === 0, c + ": हिंदी-पहचान के नियम के नमूने: " + MUST.length + " पकड़े, " + FREE.length + " छूटे" + (miss.length ? " (नहीं पकड़ा: " + miss[0] + ")" : "") + (wrong.length ? " (ग़लत पकड़ा: " + wrong[0] + ")" : ""));
    }
  }
  var cz = ex(PUR + c + ".html") ? rd(PUR + c + ".html") : "", nz = ex(c + "/career.html") ? rd(c + "/career.html") : "", sl = ex(c + "/aptitude-test.html") ? rd(c + "/aptitude-test.html") : "";
  ok(nz.indexOf('id="tulna"') > 0 && nz.indexOf('<i style="--p:1.000"></i><b>53</b>') > 0 && nz.indexOf('id="jankari"') > 0 && nz.indexOf("window.BT_S=") > 0 && nz.indexOf('aptitude-test.html') < 0 && nz.indexOf('href="/career.html') < 0 && nz.indexOf('<link rel="canonical" href="https://acslearn.com/' + c + '/career.html">') > 0 && sl.indexOf('url=/' + c + '/career.html"') > 0, c + ": एक ही पन्ना: दीदी की बातचीत, 10 टेस्ट की तुलना (53 भाषाएँ), और जानना है; पता career.html, पुराना टेस्ट-पता उसी पर ले जाता है");
  ok(cz.split('href="/' + c + '/aptitude-test.html#apt-full"').length - 1 === 3 && cz.indexOf('href="/aptitude-test.html#apt-full"') < 0, c + ": करियर-पन्ने की तीनों \"पूरी परीक्षा\" कड़ियाँ इसी भाषा की परीक्षा पर");
  ok(rd("sitemap-core.xml").indexOf("https://acslearn.com/" + c + "/career.html") > 0, c + ": परीक्षा-पन्ना sitemap में है");
});

console.log((fail ? "⛔ " : "🏁 ") + "पहरेदार जाँच: पास " + pass + " · फेल " + fail);
process.exit(fail ? 1 : 0);
