#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   generator/dev_suchi_mutation.js v2.2 (29-Nov-2026) · पहरेदार की परीक्षा (उल्टी जाँच)
   हर बार एक जान-बूझकर ग़लती डालकर देखता है कि generator/dev_suchi_check.js उसे पकड़ता है या नहीं।
   असली repo नहीं छूता: फ़ाइलों की नक़ल एक अस्थायी folder में बनती है (परिचय-पन्नों की जगह ख़ाली फ़ाइलें)।
   चलाना: node generator/dev_suchi_mutation.js
   ═══════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
const COPY = ["generator/data/panel_i18n/en.json", "generator/data/panel_i18n/kn.json", "generator/data/panel_i18n/bn.json", "assets/udyam_data.js", "assets/mg_names.js", "assets/roles.js", "assets/suchi_data.js", "assets/suchi_chunav.js",
  "generator/data/udyam_serial_ledger.json", "generator/data/suchi/prakar_card.json", "generator/data/suchi/upnaam.json",
  "generator/data/suchi/kod.json", "generator/data/suchi/milan_gupcr_v9.json", "_JOIN_TEMPLATE.html", "join.html"];
function fresh() {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), "suchi-mut-"));
  for (const f of COPY) { fs.mkdirSync(path.dirname(path.join(t, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(t, f)); }
  fs.mkdirSync(path.join(t, "udyam"));
  for (const f of fs.readdirSync(path.join(ROOT, "udyam"))) if (f.endsWith(".html")) fs.writeFileSync(path.join(t, "udyam", f), "");
  return t;
}
const J = (t, f) => JSON.parse(fs.readFileSync(path.join(t, f), "utf8"));
const W = (t, f, o) => fs.writeFileSync(path.join(t, f), JSON.stringify(o, null, 1) + "\n");
/* नंबर-कतार उसी रूप में लिखना जैसे sector_darj.js लिखता है */
const WL = (t, o) => { const k = Object.keys(o).map(Number).sort((a, b) => a - b); fs.writeFileSync(path.join(t, LG), "{\n" + k.map((n) => '"' + n + '": ' + JSON.stringify(o[n])).join(",\n") + "\n}\n"); };
const edit = (t, f, a, b) => { const p = path.join(t, f), s = fs.readFileSync(p, "utf8"); if (s.split(a).length < 2) throw new Error("mutation anchor missing: " + a); fs.writeFileSync(p, s.replace(a, b)); };
const PK = "generator/data/suchi/prakar_card.json", UP = "generator/data/suchi/upnaam.json", KD = "generator/data/suchi/kod.json", MI = "generator/data/suchi/milan_gupcr_v9.json", LG = "generator/data/udyam_serial_ledger.json";
const base = (t) => { fs.writeFileSync(path.join(t, "base.json"), fs.readFileSync(path.join(t, LG))); return ["--base-file", path.join(t, "base.json")]; };
const M = [
  ["नंबर का प्रकार ग़ायब (पुराना 116)", (t) => { const o = J(t, PK); delete o.card["116"]; W(t, PK, o); }],
  ["नंबर का प्रकार ग़ायब (नया 1000)", (t) => { const o = J(t, PK); delete o.card["1000"]; W(t, PK, o); }],
  ["नंबर का प्रकार अनजाना", (t) => { const o = J(t, PK); o.card["1"] = "X"; W(t, PK, o); }],
  ["कतार के बीच से नंबर हटा (छूट)", (t) => { const o = J(t, LG); delete o["1000"]; WL(t, o); }],
  ["नए नंबर को पुरानी चीज़ का नाम (एक चीज़ दो नंबर)", (t) => { const o = J(t, LG); o["1000"].n = o["116"].n; WL(t, o); }],
  ["नए नंबर को नुक़्ते के फ़र्क़ वाला वही नाम", (t) => { const o = J(t, LG); o["954"].n = o["953"].n.replace("प्याज़", "प्याज").replace("Onion and Garlic", "Onion Garlic Farm"); WL(t, o); }],
  ["नए नंबर को सिर्फ़ English में वही नाम", (t) => { const o = J(t, LG); o["955"].n = "कोई और नाम [" + o["953"].n.replace(/^.*\[|\]$/g, "") + "]"; WL(t, o); }],
  ["दूसरा नाम किसी नंबर के अपने नाम जैसा", (t) => { const o = J(t, UP), L = J(t, LG); o.upnaam[0].h = L["953"].n.replace(/\s*\[.*$/, ""); W(t, UP, o); }],
  ["दूसरा नाम ऐसे नंबर का जो कतार में नहीं", (t) => { const o = J(t, UP); o.upnaam[0].serial = 99999; W(t, UP, o); }],
  ["एक दूसरा नाम दो बार", (t) => { const o = J(t, UP); o.upnaam.push(Object.assign({}, o.upnaam[0], { serial: 116 })); W(t, UP, o); }],
  ["पक्के नंबर पर «पन्ना बाक़ी»", (t) => { const o = J(t, LG); o["5"].sthiti = "पन्ना बाक़ी"; WL(t, o); }],
  ["एक पन्ना-पता दो नंबरों पर", (t) => { const o = J(t, LG); o["1000"].u = o["999"].u; WL(t, o); }],
  ["नए नंबर के English नाम में देवनागरी", (t) => { const o = J(t, LG); o["1000"].n = "नाम [नाम]"; WL(t, o); }],
  ["सरकारी नंबर का प्रकार अनजाना", (t) => { const o = J(t, KD); o.kod["1"].xyz = { v: "12", pushti: false, srot: "x" }; W(t, KD, o); }],
  ["सरकारी नंबर ऐसे ACS-नंबर पर जो कतार में नहीं", (t) => { const o = J(t, KD); o.kod["99999"] = { hsn: { v: "1006", pushti: false, srot: "x" } }; W(t, KD, o); }],
  ["मिलान की गिनती हाथ से बदली", (t) => { const o = J(t, MI); o.ginti.naya += 1; W(t, MI, o); }],
  ["मिलान का नया नाम ग़लत नंबर पर", (t) => { const o = J(t, MI); o.milan[0].serial = 954; W(t, MI, o); }],
  ["मिलान का दूसरा नाम, दूसरे नामों में दर्ज नहीं", (t) => { const o = J(t, UP); o.upnaam.shift(); W(t, UP, o); }],
  ["v1.0 की रद्द फ़ाइल लौटी (prastav.json)", (t) => fs.writeFileSync(path.join(t, "generator/data/suchi/prastav.json"), "{}")],
  ["पिछले संस्करण का नंबर हटा (आख़िरी, कतार फिर भी लगातार)", (t) => { const a = base(t), o = J(t, LG), last = Math.max.apply(null, Object.keys(o).map(Number)); delete o[last]; WL(t, o);
      const p = J(t, PK); delete p.card[String(last)]; W(t, PK, p); const m = J(t, MI); m.milan = m.milan.filter((x) => x.serial !== last); m.ginti.naya -= 1; W(t, MI, m); return a; }],
  ["पिछले संस्करण के नंबर का पन्ना-पता बदला", (t) => { const a = base(t), o = J(t, LG); o["953"].u = "/udyam/naya-pata-xyz.html"; WL(t, o); return a; }],
  ["सूची की फ़ाइल बासी", (t) => edit(t, "assets/suchi_data.js", '"धान/चावल"', '"धान"')],
  ["roles.js में शिक्षक से खाना हटा", (t) => edit(t, "assets/roles.js", "F.emergencyContact1, F.emergencyContact2, F.suchi4 ],\n        documents: [ F.docPhoto, F.docPhotoId1, F.docPhotoId2, F.docMatric", "F.emergencyContact1, F.emergencyContact2 ],\n        documents: [ F.docPhoto, F.docPhotoId1, F.docPhotoId2, F.docMatric")],
  ["टेम्पलेट से झलक का जुड़ाव हटा", (t) => edit(t, "_JOIN_TEMPLATE.html", "/* SUCHI-KHANA:REVIEW */", "")],
  ["join.html पुराना (जुड़ाव नहीं)", (t) => edit(t, "join.html", "/* SUCHI-KHANA:WIRE */", "")],
  ["एक छपे कार्ड का परिचय-पन्ना ग़ायब", (t) => fs.unlinkSync(path.join(t, "udyam", "rice-cultivation-milling.html"))],
  ["डिब्बे की सीमा 5 से 6", (t) => edit(t, "assets/suchi_chunav.js", "MAX_ITEMS = 5,", "MAX_ITEMS = 6,")],
  ["प्रकार का मिलान हटा (सेवा-डिब्बे में वस्तु)", (t) => edit(t, "assets/suchi_chunav.js", "if (!fits(box, x.p)) return", "if (false) return")],
  ["18 से कम का नियम हटा", (t) => edit(t, "assets/suchi_chunav.js", "else if (opt.minor && list.length)", "else if (false)")],
  ["नए नाम की चिह्न-जाँच हटा", (t) => edit(t, "assets/suchi_chunav.js", "if (!RE_NEW_OK.test(s)) return \"e_chars\";", "")],
  ["दूसरे नाम की खोज हटाई", (t) => edit(t, "assets/suchi_chunav.js", "if (by[r[2]]) by[r[2]].alt.push", "if (false) by[r[2]].alt.push")],
  ["सूची से मिलान हटा (कतार से बाहर का नंबर भी चले)", (t) => edit(t, "assets/suchi_chunav.js", "x = I.by[it];\n        if (!x)", "x = I.by[it] || { p: \"D\" };\n        if (!x)")],
  ["डिब्बे के वाक्य में मना शब्द", (t) => edit(t, "assets/suchi_chunav.js", "इंटरनेट जाँचकर पन्ना ताज़ा करें।", "इंटरनेट जाँचकर पन्ना दोबारा खोलें।")],
  ["डिब्बे का नया वाक्य पैनल-शब्दकोश में नहीं", (t) => edit(t, "assets/suchi_chunav.js", "\"ऊपर खोजें या सेक्टर चुनें।\"", "\"ऊपर खोजें।\"")],
  ["टिप्पणी में ग़लत S4.1 उदाहरण (वस्तु सेवा-डिब्बे में)", (t) => edit(t, "assets/suchi_chunav.js", "\"S4.1;ds=U0116,+मोबाइल रिपेयर;dv=U0953;ls=;lv=\"", "\"S4.1;ds=U0116,U0953,+मोबाइल कवर;dv=;ls=;lv=\"")],
  ["नए नाम का पुराना नियम लौटा (सिर्फ़ देवनागरी और Latin)", (t) => edit(t, "assets/suchi_chunav.js", "  /* ---------- पढ़ने वाले के वाक्य: हिंदी मूल ----------", "  RE_NEW_OK = /^[ऀ-ॿA-Za-z0-9 ().\\/&'\\-]+$/; RE_LETTER = /[ऀ-ॿA-Za-z]/;\n  /* ---------- पढ़ने वाले के वाक्य: हिंदी मूल ----------")],
  ["नए नाम की NFC-जाँच हटा", (t) => edit(t, "assets/suchi_chunav.js", "if (s.normalize) s = s.normalize(\"NFC\");", "")],
  ["नंबर के अपने नाम में दूसरी लिपि (पहचान-कुंजी बदली)", (t) => { const o = J(t, LG); o["1"].n = o["1"].n.replace("धान", "ধান"); WL(t, o); }],
  ["कन्नड़ नाम-तालिका से नए नंबर का नाम हटा", (t) => { const o = J(t, "generator/data/panel_i18n/kn.json"), L = J(t, LG); delete o.names[L["953"].n.replace(/^.*\[|\]$/g, "")]; W(t, "generator/data/panel_i18n/kn.json", o); }]
];
let caught = 0, missed = [];
for (const [name, fn] of M) {
  const t = fresh(); let extra = [];
  try { extra = fn(t) || []; } catch (e) { missed.push(name + " (mutation नहीं लगी: " + e.message + ")"); fs.rmSync(t, { recursive: true, force: true }); continue; }
  const r = cp.spawnSync(process.execPath, [path.join(__dirname, "dev_suchi_check.js"), "--fast", "--root", t].concat(extra), { encoding: "utf8" });
  const out = (r.stdout || "") + (r.stderr || "");
  if (r.status !== 0 && /dev_suchi_check v2\.\d+: \d+ पास, [1-9]\d* फ़ेल/.test(out)) caught++; else missed.push(name);
  fs.rmSync(t, { recursive: true, force: true });
}
/* बिना ग़लती वाली नक़ल पास होनी चाहिए (वरना ऊपर का "पकड़ा" झूठा) */
const t0 = fresh(); const r0 = cp.spawnSync(process.execPath, [path.join(__dirname, "dev_suchi_check.js"), "--fast", "--root", t0], { encoding: "utf8" }); fs.rmSync(t0, { recursive: true, force: true });
const cleanOk = r0.status === 0;
console.log((missed.length || !cleanOk ? "⛔" : "🏁") + " dev_suchi_mutation v2.2: " + caught + "/" + M.length + " ग़लतियाँ पकड़ीं · बिना ग़लती की नक़ल " + (cleanOk ? "पास" : "फ़ेल: " + ((r0.stdout || "") + (r0.stderr || "")).slice(-400)));
if (missed.length) console.log("   नहीं पकड़ी: " + missed.join(" ; "));
process.exit(missed.length || !cleanOk ? 1 : 0);
