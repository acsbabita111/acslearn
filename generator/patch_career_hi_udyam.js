/* generator/patch_career_hi_udyam.js : v1.0 (22-Dec-2026). Founder 22-Dec: "करियर रिपोर्ट में सेक्टर के नाम नहीं; 5 उद्यम और हर उद्यम का सेक्टर";
   "मुफ़्त झलक अब वॉर्म-अप टेस्ट बन गया है"। काम (एक बार चला; दोबारा चलाने पर रुक जाता है): career.html (हिंदी) में नाम बदला, नमूना-नतीजे के चित्र में
   5 उद्यम और उनका सेक्टर, और 44 भाषाओं की तालिकाएँ (career_<कोड>_strings.js) नए पन्ने से दोबारा मिलाई गईं। इसके बाद हर भाषा पर build_career_lang.js चलता है। */
"use strict";
var fs = require("fs"), path = require("path");
var ROOT = path.resolve(__dirname, "..");
var G = __dirname;
var HS = "120 प्रश्नों के फुल टेस्ट के बाद आपको 5 उद्यमों तक के नाम मिलते हैं। हर उद्यम के साथ उसका सेक्टर लिखा होता है।";
var OLD37 = "टेस्ट आपके सबसे मज़बूत 4 क्षेत्र बताता है। पूरे 24 क्षेत्रों के अंक भी मिलते हैं। अंक घटते क्रम में दिखते हैं।";
var OLD74 = "नतीजे में 24 क्षेत्रों के अंक और आगे कोर्स व उद्यम की सीधी कड़ी मिलती है।";
var SUB = [
  ["24 प्रश्न की मुफ़्त झलक + पूरा टेस्ट", "24 प्रश्न का वॉर्म-अप टेस्ट + फुल टेस्ट"],
  ["24 प्रश्न की मुफ़्त अभिरुचि-झलक (Career Interest Test)", "24 प्रश्न का मुफ़्त वॉर्म-अप टेस्ट (Career Interest Test)"],
  ["24 प्रश्न की मुफ़्त झलक दें →", "24 प्रश्न का वॉर्म-अप टेस्ट दें →"],
  ["24 प्रश्न की मुफ़्त झलक शुरू करें →", "24 प्रश्न का वॉर्म-अप टेस्ट शुरू करें →"],
  ["ACS की मुफ़्त झलक English में भी है।", "ACS का वॉर्म-अप टेस्ट English में भी है।"],
  ["मुफ़्त झलक English में भी है।", "वॉर्म-अप टेस्ट English में भी है।"],
  ["झलक बिना login चलती है।", "वॉर्म-अप टेस्ट बिना login चलता है।"],
  ["24-प्रश्न झलक 0 रुपये की है।", "24 प्रश्न का वॉर्म-अप टेस्ट 0 रुपये का है।"],
  ["मुफ़्त झलक शुरू करें →", "वॉर्म-अप टेस्ट शुरू करें →"],
  ["झलक के जवाब (24 प्रश्न)", "वॉर्म-अप टेस्ट के जवाब (24 प्रश्न)"],
  ["झलक बिना खाते के चलती है। झलक में आपके", "वॉर्म-अप टेस्ट बिना खाते के चलता है। वॉर्म-अप टेस्ट में आपके"],
  ["24-प्रश्न झलक ₹0 है।", "24 प्रश्न का वॉर्म-अप टेस्ट ₹0 है।"],
  ["यहाँ: झलक और पूरा टेस्ट, दोनों मुफ़्त", "यहाँ: वॉर्म-अप टेस्ट और फुल टेस्ट, दोनों मुफ़्त"],
  ["English झलक भी", "English वॉर्म-अप टेस्ट भी"],
  ["यहाँ: झलक बिना खाते के", "यहाँ: वॉर्म-अप टेस्ट बिना खाते के"]
];
var used = {};
function f(t) {
  if (t === "मुफ़्त झलक") { used.eq = 1; return "वॉर्म-अप टेस्ट"; }
  if (t === OLD37) { used.o37 = 1; return HS; }
  if (t === OLD74) { used.o74 = 1; return HS; }
  SUB.forEach(function (p, i) { if (t.indexOf(p[0]) >= 0) { used[i] = 1; t = t.split(p[0]).join(p[1]); } });
  return t;
}
var nodeRe = />([^<>]*[\u0900-\u097F][^<>]*)</g, attrRe = /(aria-label|alt|content|title|placeholder)="([^"]*[\u0900-\u097F][^"]*)"/g;
function nodes(h) { var s = new Set(), a = [], m; nodeRe.lastIndex = 0; while ((m = nodeRe.exec(h)) !== null) if (m[1].trim() && !s.has(m[1])) { s.add(m[1]); a.push(m[1]); } return a; }
function attrs(h) { var s = new Set(), a = [], m; attrRe.lastIndex = 0; while ((m = attrRe.exec(h)) !== null) if (!s.has(m[2])) { s.add(m[2]); a.push(m[2]); } return a; }
var SRC = path.join(ROOT, "career.html"), hi = fs.readFileSync(SRC, "utf8");
if (hi.indexOf("res2t") >= 0) { console.log("career.html already new"); process.exit(1); }
var oldN = nodes(hi), oldA = attrs(hi);
/* the sample result drawing */
var MG = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/mg_names.js"), "utf8"))(MG); MG = MG.MG_NAMES;
var UW = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + ";window.A=ALL_SECTORS;")(UW);
var byN = {}; UW.A.forEach(function (u) { byN[u.n] = u; });
var PICK = [21, 364, 310, 23, 368];
function hiName(n) { return byN[n].name.replace(/\[/g, "(").replace(/\]/g, ")"); }
function enName(n) { return /\[([^\]]+)\]/.exec(byN[n].name)[1]; }
function secHi(m) { return "सेक्टर: " + MG[m].e + " " + MG[m].n; }
var a = hi.indexOf('<svg viewBox="0 0 760 444"'), b = hi.indexOf("</svg>", a); if (a < 0 || b < 0) throw new Error("sample svg not found");
var oldSvg = hi.slice(a, b + 6);
var FONT = /font-family="([^"]*Devanagari[^"]*)"/.exec(oldSvg)[1];
var svg = '<svg viewBox="0 0 760 444" role="img" aria-labelledby="res2t" style="width:100%;max-width:760px;display:block;margin:10px auto">'
  + '<rect x="20" y="26" width="722" height="402" rx="20" fill="#0B1F3A" opacity=".18"/>'
  + '<rect x="10" y="12" width="722" height="402" rx="20" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="2"/>'
  + '<text x="371" y="268" text-anchor="middle" font-size="120" font-weight="900" fill="#0B1F3A" opacity=".06" transform="rotate(-22 371 268)" font-family="' + FONT + '">नमूना</text>'
  + '<path d="M10 32 q0 -20 20 -20 h682 q20 0 20 20 v38 h-722 Z" fill="#0B1F3A"/>'
  + '<text id="res2t" x="340" y="52" text-anchor="middle" font-size="25" font-weight="900" fill="#F9A825" font-family="' + FONT + '">📊 आपका नतीजा</text>'
  + '<rect x="626" y="26" width="84" height="30" rx="15" fill="#F9A825"/><text x="668" y="47" text-anchor="middle" font-size="17" font-weight="800" fill="#0B1F3A">नमूना</text>'
  + '<g font-family="' + FONT + '">'
  + PICK.map(function (n, i) { var y = 104 + 56 * i;
      return '<text x="34" y="' + y + '" font-size="20" font-weight="800" fill="#0B1F3A">' + (i + 1) + ". " + hiName(n) + '</text>'
        + '<text x="60" y="' + (y + 24) + '" font-size="17" font-weight="700" fill="#1565C0">' + secHi(byN[n].mg) + '</text>'
        + (i < 4 ? '<rect x="34" y="' + (y + 33) + '" width="676" height="1" fill="#0B1F3A" opacity=".15"/>' : ""); }).join("")
  + '</g>'
  + /<text x="34" y="398"[^>]*>[^<]*<\/text>/.exec(oldSvg)[0]
  + '</svg>';
var nh = hi.slice(0, a) + svg + hi.slice(b + 6);
nh = nh.replace(nodeRe, function (all, t) { return ">" + f(t) + "<"; }).replace(attrRe, function (all, k, v) { return k + '="' + f(v) + '"'; });
SUB.forEach(function (p, i) { if (!used[i]) throw new Error("rename not used: " + p[0]); }); if (!used.eq || !used.o37 || !used.o74) throw new Error("fixed node not found " + JSON.stringify(used));
var newN = nodes(nh), newA = attrs(nh);
var oldIdx = {}; oldN.forEach(function (t, i) { var k = f(t); if (!(k in oldIdx)) oldIdx[k] = i; });
var oldAIdx = {}; oldA.forEach(function (t, i) { var k = f(t); if (!(k in oldAIdx)) oldAIdx[k] = i; });
var I53 = oldN.indexOf("🌾 कृषि"), I55 = oldN.indexOf("🛒 व्यापार"), I56 = oldN.indexOf("🚚 परिवहन"); if (I53 < 0 || I55 < 0 || I56 < 0) throw new Error("sector nodes");
var SECI = { 1: I53, 9: I55, 8: I56 };
var fresh = newN.filter(function (t) { return !(t in oldIdx) || t === HS; });
console.log("hi nodes", oldN.length, "->", newN.length, "| attrs", oldA.length, "->", newA.length, "| new nodes:", fresh.length); fresh.forEach(function (t) { console.log("   +", t); });
newA.forEach(function (t) { if (!(t in oldAIdx)) throw new Error("new attr without source: " + t); });
var NEW = require("./data/career_udyam_sample.js");
var TEST = ["as", "bn", "gu", "kn", "ml", "mr", "ne", "or", "pa", "ta", "te", "ur"];
var J = JSON.stringify, pad = function (i) { return ("00" + i).slice(-3); };
var codes = fs.readdirSync(G).map(function (x) { var m = /^career_([a-z]+)_strings\.js$/.exec(x); return m && m[1]; }).filter(Boolean);
codes.forEach(function (c) {
  var fn = path.join(G, "career_" + c + "_strings.js"), src = fs.readFileSync(fn, "utf8"), S = require(fn);
  var TN = S.T ? "T" : "EN", AN = S.ATTR_T ? "ATTR_T" : "ATTR_EN", T = S[TN], AT = S[AN];
  if (T.length !== oldN.length || AT.length !== oldA.length) throw new Error(c + ": table not aligned to the old page");
  var names, secw, sent;
  if (c === "en") { names = PICK.map(enName); secw = "Sector"; sent = require(path.join(G, "data/aptitude/en/apt_en_strings.js")).ui.doneP2; }
  else if (TEST.indexOf(c) >= 0) {
    var W = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/apt_udyam_" + c + ".js"), "utf8"))(W); names = PICK.map(function (n) { var v = W.APT_UDN.n[n]; if (!v) throw new Error(c + ": name " + n); return v; });
    var SS = require(path.join(G, "data/aptitude", c, "strings.js")); sent = SS.ui.doneP2;
    var lab = SS.session.filter(function (x) { return /[:：]\s$/.test(x) && x.length < 14; }); secw = null;
    lab.forEach(function (x) { var w = x.replace(/[:：]\s*$/, ""); if (sent.indexOf(w) >= 0 && !secw) secw = w; }); if (!secw) throw new Error(c + ": sector word");
  } else { var D = NEW[c]; if (!D) throw new Error(c + ": no data"); names = D.n; secw = D.s; sent = D.t; }
  if (names.length !== 5 || !sent || !/120/.test(sent) || !/5/.test(sent)) throw new Error(c + ": bad data");
  function secName(m) { return T[SECI[m]].replace(/^[^\s]+\s+/, ""); }
  var add = {}; add[HS] = sent;
  PICK.forEach(function (n, i) { add[(i + 1) + ". " + hiName(n)] = (i + 1) + ". " + names[i]; add[secHi(byN[n].mg)] = secw + ": " + MG[byN[n].mg].e + " " + secName(byN[n].mg); });
  var nT = newN.map(function (t) { if (t in add) return add[t]; if (t in oldIdx) return T[oldIdx[t]]; throw new Error(c + ": no translation for " + t); });
  var nA = newA.map(function (t) { return AT[oldAIdx[t]]; });
  var ex = {}; Object.keys(S.NUM_EXEMPT || {}).forEach(function (k) { var ni = newN.indexOf(f(oldN[Number(k)])); if (ni < 0) throw new Error(c + ": exempt node gone"); ex[ni] = true; });
  var i0 = src.search(/\nconst COUNT = /), i1 = src.search(/\nconst META = /); if (i0 < 0 || i1 < 0) throw new Error(c + ": file shape");
  var mid = src.slice(i0, i1), exNote = (/const NUM_EXEMPT = \{[^\n]*?(\/\*[^\n]*\*\/)/.exec(mid) || [])[1] || "";
  var out = "\nconst COUNT = " + nT.length + ";\nconst " + TN + " = [\n" + nT.map(function (t, i) { return "/*" + pad(i) + "*/ " + J(t) + (i < nT.length - 1 ? "," : ""); }).join("\n") + "\n];\n"
    + "const NUM_EXEMPT = {" + Object.keys(ex).map(function (k) { return k + ": true"; }).join(", ") + (exNote ? " " + exNote + " " : "") + "};\n"
    + (/ATTR_COUNT/.test(mid) ? "const ATTR_COUNT = " + nA.length + ";\n" : "")
    + "const " + AN + " = [\n" + nA.map(function (t, i) { return "  " + J(t) + (i < nA.length - 1 ? "," : ""); }).join("\n") + "\n];";
  fs.writeFileSync(fn, src.slice(0, i0) + out + src.slice(i1));
});
fs.writeFileSync(SRC, nh);
console.log("written: career.html + " + codes.length + " tables");
