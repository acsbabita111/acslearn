/* udyam-card-lib.js v2.0 · 29-Dec-2026 (Founder 22:08, 22:11): उद्यम-परिचय का पाठ → आवाज़ वाले कार्ड। एक कार्ड = 25 से 45 शब्द, कुल 35 तक।
   कोई नया तथ्य नहीं: हर शब्द उसी पन्ने के पाठ से। जो कार्ड में नहीं आया, वह नीचे "पूरा पाठ" में बंद रहता है।
   कार्ड पन्ने पर खुलते समय बनते हैं (पन्ने में पाठ दो बार नहीं; साइट 1 GB की सीमा में रहे)। यही फ़ाइल generator/build_udyam_card.js भी चलाता है: वहाँ हर कार्ड की गिनती पहले ही जाँची जाती है। */
(function () {
"use strict";
const MAX = 45, KUL = 35;
const txt = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<table[\s\S]*?<\/table>/g, " ").replace(/<div class="udy-(?:stat|icon)[\s\S]*?<\/div>\s*<\/div>/g, " ").replace(/<p class="udy-(?:cta-wrap|note)">[\s\S]*?<\/p>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ").replace(/([\u0900-\u097F])- +(?=[\u0900-\u097F])/g, "$1-").replace(/\s+/g, " ").replace(/ ([।,:;])/g, "$1").trim();
const wc = (t) => t.split(/\s+/).filter(Boolean).length;
const saaf = (t) => { let p; t = t.replace(/\s*\((?:बाहरी|अनुमान)[^)]*\)/g, ""); do { p = t; t = t.replace(/\s*\([^()]*\)/g, (m) => /[A-Za-z]|₹/.test(m) && !/₹/.test(m) ? "" : (/₹/.test(m) ? m : (wc(m) <= 5 ? m : ""))); } while (t !== p && /\([^()]*[A-Za-z]/.test(t));
  return t.replace(/ व /g, " और ").replace(/([\u0900-\u097F])-(?=[\u0900-\u097F])/g, "$1 ").replace(/([\u0900-\u097F/,]+(?: [\u0900-\u097F/,]+){0,5}) \(\1\)/g, "$1").replace(/ ?\/ ?/g, "/").replace(/\s+/g, " ").replace(/ ([।,:;])/g, "$1").replace(/^[\s),:]+/, "").trim(); };
function sections(s) { const o = {}; for (const m of s.matchAll(/<section class="udy-sec[^"]*">\s*<h2>([\s\S]*?)<\/h2>([\s\S]*?)<\/section>/g)) { const k = m[1].replace(/<[^>]+>/g, "").trim().split(/[ :(]/)[0]; if (!o[k]) o[k] = m[2]; } return o; }
/* इन बातों वाले वाक्य कार्ड में नहीं: बिना स्रोत के बड़े आँकड़े, साइट की अपनी बातें, हर पन्ने पर एक जैसी पंक्ति */
const CHHODO = /अरब|\$|%|प्रतिशत|लाख टन|CAGR|verify|विकिपीडिया|Wikipedia|यह पेज|इस पेज|नीचे|ऊपर दी|ऊपर लिख|ACS|MG|Constitution|15-पड़ाव|15 पड़ाव|जानी-पहचानी जड़ें|पक्के सूत्र हैं|बदलाव साफ़ दिखते|तुलना देखें|सीढ़ी पर चलता|कड़ी|site|https?:|content|WhatsApp|📊|डॉलर|पढ़ें *$|ब्योरा|देखें *$|खुद देख|ख़ुद देख|क्लिक|साल की उम्र|उम्र की|न्यूनतम उम्र|18 साल|बच्चे परिवार/;
/* भारी शब्द → बोलचाल का शब्द (मतलब और लिंग वही) */
const SARAL = [[/बायोसिक्योरिटी \(संक्रमण से बचाव\)/g, "बीमारी से बचाव"], [/कड़ी बायोसिक्योरिटी/g, "बीमारी से पूरा बचाव"], [/बायोसिक्योरिटी की अनदेखी/g, "बीमारी से बचाव न करना"], [/बायोसिक्योरिटी/g, "बीमारी से बचाव"], [/नियामक अनुपालन की अनदेखी/g, "सरकारी नियम न मानना"], [/([\u0900-\u097F]+) की अनदेखी(?= *$|:)/g, "$1 पर ध्यान न देना"], [/बाज़ार अनुसंधान/g, "बाज़ार की जाँच"], [/अत्यंत/g, "बहुत"], [/सुनिश्चित कर/g, "पक्का कर"], [/सामान्यतः/g, "आम तौर पर"], [/निरंतर/g, "लगातार"], [/उत्कृष्ट/g, "बढ़िया"], [/न्यूनतम/g, "कम से कम"], [/प्रतिस्पर्धा/g, "होड़"], [/ट्रेसेबिलिटी/g, "माल की पहचान"], [/बड़ी संगठित/g, "बड़ी"], [/बड़ा संगठित/g, "बड़ा"], [/सीखता है/g, "सीखते हैं"], [/के रूप में शुरू करके/g, "बनकर शुरू करते हैं"]];
const saral = (t) => SARAL.reduce((a, x) => a.replace(x[0], x[1]), t);
const vaky = (h) => txt(h || "").replace(/\((?:बाहरी|अनुमान)[^)]*\)/g, " ").split("।").map((x) => x.replace(/^[\s),:]+/, "").trim()).filter((x) => x && !CHHODO.test(x)).map((x) => saaf(x)).map(saral).filter((x) => !/\bL\d/.test(x) && (x.match(/\(/g) || []).length === (x.match(/\)/g) || []).length && wc(x) >= 4 && /[\u0900-\u097F]/.test(x) && !/[\[\]]/.test(x));
/* 45 से लंबा वाक्य: उप-वाक्य की जगह पर दो हिस्से, दोनों अपने-आप में पढ़ने लायक */
function todo(v) {
  if (wc(v) <= MAX) return [v]; let best = null;
  for (const c of [": ", "; ", ", और ", ", जबकि ", ", इसलिए ", ", पर ", ", लेकिन ", ", फिर "]) { let i = -1; while ((i = v.indexOf(c, i + 1)) > 0) { const a = v.slice(0, i), b = v.slice(i + (c === ": " || c === "; " ? 2 : 2)); if (wc(a) >= 6 && wc(b) >= 6 && wc(a) <= MAX && wc(b) <= MAX) { const d = Math.abs(wc(a) - wc(b)); if (!best || d < best.d) best = { d, r: [a, b] }; } } }
  return best ? best.r : [];
}
function baant(list) { const out = []; let cur = []; const n = (a) => a.reduce((s, x) => s + wc(x), 0);
  list.forEach((v) => todo(v).forEach((x) => { if (cur.length && n(cur) + wc(x) > MAX) { out.push(cur); cur = []; } cur.push(x); if (n(cur) >= 26) { out.push(cur); cur = []; } })); if (cur.length) { const L = out[out.length - 1]; if (L && n(L) + n(cur) <= MAX) L.push(...cur); else out.push(cur); } return out; }
const GIN = "पहल[ाीे]|दूसर[ाीे]|तीसर[ाीे]|चौथ[ाीे]|पाँचव[ाीें]+";
/* "पहला, X: ... दूसरा, Y: ..." → हर बात का अपना कार्ड, X शीर्षक */
function gin(h) { const t = txt(h || ""), re = new RegExp("(?:^|[।\\s])(?:" + GIN + ")(?:\\s+(?:रुझान|बदलाव|सूत्र|जड़|ग़लती|कारण|वजह|बात))?\\s*[,:]\\s*([^:।]{3,90}?)\\s*:\\s*([^।]+)।", "g"), out = []; for (const m of t.matchAll(re)) { const a = saral(saaf(m[1])), b = saral(saaf(m[2])); if (wc(a) <= 9 && wc(b) >= 4 && !/\$|%|अरब/.test(b) && todo(b).length) out.push([a, todo(b)]); } return out; }
function levels(h) { const t = txt(h || ""), out = []; for (const m of t.matchAll(/L(\d+)\s*(?:-|से)\s*L?(\d+)\s*(\([^)]*\))?\s*(?:में|पर|:|तक)?\s*([^।]{8,400})।/g)) { if (m[1] === "1" && m[2] === "15") { const k = m[0].match(/L1-L3[^।]*।/); if (!k) continue; const q = k[0].match(/L1-L3\s*(\([^)]*\))?\s*(?:में|पर|:)?\s*([^।]+)।/); if (q) out.push([1, q[1], q[2]]); continue; } out.push([+m[1], m[3], m[4]]); }
  return out.map((x) => { const v = saral(saaf(x[2].replace(/^[^(]*\)\s*(?:पर|में)?\s*/, "").replace(/^(?:व्यक्ति|कोई भी व्यक्ति)\s+/, "").replace(/,? और L\d+-L\d+ पर .*$/, ""))); return { l: x[0], p: (x[1] || "").replace(/[()]/g, "").replace(/-/g, " से "), v: todo(v) }; }).filter((x) => x.v.length && x.v.every((y) => !/\bL\d/.test(y) && y.split("(").length === y.split(")").length && wc(y) >= 3)); }
function cards(s, chihn) {
  const S = sections(s), C = [], add = (k, i, t, L, x) => { if (L && L.length) C.push(Object.assign({ k, i, t, L }, x)); };
  const many = (k, i, t, h, max) => baant(vaky(h)).slice(0, max).forEach((L, j) => add(k, Array.isArray(i) ? i[Math.min(j, i.length - 1)] : i, Array.isArray(t) ? t[Math.min(j, t.length - 1)] : t, L));
  many("a", [chihn || "🛠️", "🤝", "💡", "👀"], ["यह काम क्या है", "यह काम क्यों चलता है", "यह भी जानो"], S["परिचय"], 4);
  many("a", ["📅", "🔭", "🌍"], ["आज इसका हाल", "आगे मौक़ा कहाँ है", "आगे मौक़ा कहाँ है"], S["2026"], 3);
  const w = S["मिलते-जुलते"] && S["मिलते-जुलते"].replace(/<[^>]+>/g, " ").match(/₹[\d,]+ से ₹[\d,]+/);
  if (w) add("p", "💰", "शुरू में कमाई", ["सहायक का काम करते हुए महीने में लगभग " + w[0] + "।", "यह मोटा अनुमान है, पक्का वादा नहीं। जगह और हुनर से घट-बढ़ सकता है।"], { bada: w[0] });
  many("y", ["🎓", "🧰", "📚"], ["क्या आना चाहिए", "बड़े काम के लिए क्या चाहिए"], S["योग्यता"], 3);
  const T = { 1: "पहली सीढ़ी: सीखो", 2: "छोटी शुरुआत", 4: "छोटी शुरुआत", 5: "छोटा काम", 6: "दूसरी सीढ़ी: छोटा काम", 7: "छोटा काम", 9: "बढ़ता काम", 10: "तीसरी सीढ़ी: बड़ा काम", 12: "और बड़ा काम", 13: "सबसे ऊपर: अपनी कंपनी" };
  levels(S["L1"]).slice(0, 5).forEach((x) => add("s", "🪜", T[x.l] || "अगली सीढ़ी", x.v.length > 1 && wc(x.v.join(" ")) > MAX ? [x.v[0]] : x.v, { step: x.l <= 3 ? 1 : x.l <= 8 ? 2 : x.l <= 12 ? 3 : 4, lagat: x.p }));
  const G = (k, i, pre, h, alt) => { const g = gin(h); if (g.length >= 2) g.slice(0, 4).forEach((x, j) => add(k, i, x[0], x[1].length > 1 && wc(x[1].join(" ")) > MAX ? [x[1][0]] : x[1], { pre: pre + " " + (j + 1) })); else many(k, i, alt, h, 3); };
  G("h", "✅", "सफलता की बात", S["सफलता"], "सफल कैसे हों"); G("k", "⚠️", "पैसा यहाँ डूबता है", S["असफलता"], "पैसा कहाँ डूबता है");
  many("k", "🦺", "बचकर काम करो", S["सुरक्षा-आँकड़े"], 2); G("a", "🔄", "नया बदलाव", S["रुझान"], "क्या बदल रहा है");
  many("a", "🧑‍🏫", "देखकर सीखो", S["इंडस्ट्रियल"], 2); many("y", "🏛️", "सरकारी मदद", S["सरकारी"], 2);
  return C.slice(0, KUL);
}
const e = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const pv = (t) => { t = t.trim(); return /[।?!]$/.test(t) ? t : t + "।"; };
function kard(c, i, n) {
  let g = `<span class="uk-i">${c.i}</span>`;
  if (c.step) g = '<span class="uk-st" aria-hidden="true">' + [1, 2, 3, 4].map((j) => `<i class="${j < c.step ? "h" : j === c.step ? "on" : ""}">${j === c.step ? "🧍" : ""}</i>`).join("") + "</span>";
  if (c.bada) g = `<span class="uk-i">💰</span><b class="uk-b">${e(c.bada)}</b>`;
  return `<section class="uk-c ${c.k}" aria-label="कार्ड ${i + 1}"><div class="uk-g">${g}</div><div class="uk-t"><small>${c.pre ? e(c.pre) : ""}</small><h2>${e(c.t)}</h2>${c.L.map((x) => `<p>${e(pv(x))}</p>`).join("")}${c.lagat ? `<p class="uk-l">लागत: ${e(c.lagat)}</p>` : ""}${c.srot || ""}</div><div class="uk-n"><button type="button" class="uk-s">🔊 सुनो</button><span>${i + 1} / ${n}</span></div></section>`;
}
/* पन्ने का पूरा डिब्बा: s = पूरे पाठ का HTML, o = {n, naam, e} */
function deck(s, o) {
  const C = cards(s, o.e), m = s.match(/<section class="udy-sec udy-naam">([\s\S]*?)<\/section>/);
  if (m) { const N = [...m[1].matchAll(/<li><b>([^<]+)<\/b>/g)].map((x) => x[1]), a = m[1].match(/<a [^>]*href="(https:[^"]+)"[^>]*>([^<]+)<\/a>/);
    if (N.length && a) C.splice(Math.min(4, C.length), 0, { k: "a", i: "🏆", t: "इस धंधे के बड़े नाम", L: [N.join(", ")], srot: '<p class="uk-l">यह रैंकिंग नहीं है। नाम यहाँ से: <a href="' + a[1] + '" target="_blank" rel="noopener">' + a[2] + "</a></p>" }); }
  const n = C.length + 1, wa = "https://wa.me/919431210092?text=" + encodeURIComponent("मुझे " + o.naam + " (U" + ("000" + o.n).slice(-4) + ") के बारे में और जानकारी चाहिए");
  const last = `<section class="uk-c h" aria-label="कार्ड ${n}"><div class="uk-g"><span class="uk-i">🚀</span></div><div class="uk-t"><small></small><h2>अब क्या करो</h2><p>पहले जानो कि यह काम तुम्हारे लिए सही है या नहीं।</p><p class="uk-a"><a class="b1" href="/career.html">करियर टेस्ट दो</a><a class="b2" href="${wa}" target="_blank" rel="noopener">💬 WhatsApp पर पूछो</a></p></div><div class="uk-n"><button type="button" class="uk-s">🔊 सुनो</button><span>${n} / ${n}</span></div></section>`;
  return { C, n, html: `<p class="uk-top"><button type="button" class="uk-all">▶ सब सुनो</button></p><div class="uk-d">\n` + C.map((c, i) => kard(c, i, n)).join("\n") + "\n" + last + `\n</div><p class="uk-nav"><button type="button" class="uk-p" aria-label="पिछला कार्ड">◀</button><b>1 / ${n}</b><button type="button" class="uk-x" aria-label="अगला कार्ड">▶</button></p>` };
}
const OUT = { cards, deck, wc, MAX, KUL };
if (typeof module !== "undefined" && module.exports) module.exports = OUT;
else {   /* browser: पाठ से कार्ड बनाओ, पाठ बंद करो; पुराने browser में पाठ खुला ही रहता है */
  const U = document.querySelector(".uk[data-n]"), P = document.querySelector(".uk-pura");
  if (U && P) try { U.innerHTML = deck(P.innerHTML, { n: U.getAttribute("data-n"), naam: U.getAttribute("data-naam"), e: U.getAttribute("data-e") }).html; P.open = false; } catch (x) { U.style.display = "none"; }
}
})();
