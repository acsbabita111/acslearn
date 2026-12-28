/* ════════════════════════════════════════════════════════════
   dev_role_switch_check.js v1.0 · 21-Dec-2026
   Founder 21-Dec-2026 01:54: "ऊपर वाले जगह पर मेरी भूमिका वाले बटन को सेट करो।"

   नियम (dashboard.js v6.74.0, addRoleBar):
     • "मेरी भूमिका" का dropdown बड़ी स्क्रीन पर ऊपर की सफ़ेद पट्टी के भीतर (नाम और भाषा के बीच);
       छोटी स्क्रीन पर पट्टी के ठीक नीचे एक पतली पंक्ति। पुरानी पीली पट्टी कहीं नहीं।
     • सहमति का वाक्य और नियम-पत्र की कड़ी छोटे डिब्बे में, जो नई भूमिका चुनने पर खुलता है।
     • server को बुलावा सिर्फ़ "आगे बढ़ें" दबाने पर, और वही पुराना बुलावा:
       googleSetRole({ role, consent:true, ui:"panel", sid })। "रद्द करें" पर कुछ नहीं जाता।
     • ग़लती पर संदेश और "ठीक है, बंद करें"; dropdown फिर काम का।
     • सिर्फ़ Google से आए यूजर को; बाक़ी को कुछ नहीं दिखता।
     • कोई नया हिंदी वाक्य नहीं: सब वाक्य 13 भाषाओं के पैक में पहले से हैं।

   जाँचें (असली dashboard.js, नक़ली Firebase, jsdom):
     S1..S7  code की सीधी जाँच (बुलावा कहाँ है, अक्षर 16px से छोटे नहीं, वाक्य पैकों में, code की पिन)
     R1..R14 हर खुले घर पर: जगह, डिब्बा, रद्द, आगे बढ़ें, ग़लती, स्क्रीन बदलना, भाषा
   चलाना: node generator/dev_role_switch_check.js   (repo की जड़ से)
     पूरी जाँच: ACS_JSDOM=<jsdom का पता> node generator/dev_role_switch_check.js
     ACS_JSDOM न दिया हो तो सिर्फ़ S1 से S7 (यह बात छपती है)।
   ════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");   /* Windows की पंक्ति-समाप्ति से जाँच न बदले */
let pass = 0, fail = 0, FINISHED = false;
let MIN_CHECKS = 20;   /* code की सीधी जाँचें; jsdom हो तो घर खोलकर कुल 90 से ज़्यादा */
function ck(name, cond, extra) { if (cond) pass++; else { fail++; console.log("❌ " + name + (extra !== undefined ? "  [" + String(extra).slice(0, 300) + "]" : "")); } }
/* चुप रह जाना = फ़ेल (robot बीच में रुक जाए या जाँचें कम चलें तो हरा नहीं) */
process.on("exit", code => {
  if (code === 0 && (!FINISHED || pass + fail < MIN_CHECKS)) {
    console.log("❌ dev_role_switch_check: robot पूरा नहीं चला (" + (pass + fail) + " जाँचें, कम से कम " + MIN_CHECKS + " चाहिए)");
    process.exitCode = 1;
  }
});
const DEV = /[ऀ-ॿ]/;
const D = rd("assets/dashboard.js");

/* ── S: code की सीधी जाँच ── */
const A0 = D.indexOf("function addRoleBar(user){"), A1 = D.indexOf("/* ═══ साझा helpers (v4.0");
const ARB = A0 > -1 && A1 > A0 ? D.slice(A0, A1) : "";
ck("S1 dashboard.js: addRoleBar मिला", ARB.length > 2000, ARB.length);
const CALL = 'fbCallable(functions,"googleSetRole")({ role: role, consent: true, ui: "panel", sid: sid })';
ck("S2 server का बुलावा पूरे dashboard.js में एक ही जगह, और वही पुराना (role, consent, ui panel, sid)", D.split('"googleSetRole"').length === 2 && ARB.indexOf(CALL) > -1);
const chg = (ARB.match(/sel\.onchange=function\(\)\{[\s\S]*?\n    \};/) || [""])[0];
const yes = (ARB.match(/yes\.onclick=async function\(\)\{[\s\S]*?\n    \};/) || [""])[0];
ck("S3 dropdown बदलने पर server को कुछ नहीं जाता (सिर्फ़ डिब्बा खुलता है)", chg.length > 80 && chg.indexOf("fbCallable") < 0 && /box\.style\.display="block"/.test(chg));
ck("S4 बुलावा सिर्फ़ \"आगे बढ़ें\" के बटन में", yes.indexOf(CALL) > -1 && ARB.split("fbCallable").length === 2);
const css = (ARB.match(/st\.textContent=([\s\S]*?);\n      document\.head\.appendChild\(st\);/) || ["", ""])[1];
const sizes = Array.from(css.matchAll(/font-size:(\d+)px/g)).map(x => +x[1]);
ck("S5 पट्टी, डिब्बे और बटन के अक्षर 16px या बड़े; बटन और dropdown 44px ऊँचे", sizes.length >= 4 && sizes.every(n => n >= 16) && (css.match(/min-height:44px/g) || []).length >= 2, sizes.join());
ck("S5 पुरानी पीली पट्टी नहीं (पट्टी का अपना रंग नहीं; पीला सिर्फ़ खुलने वाले डिब्बे का)", /\.rbBar\{[^}]*\}/.test(css) && !/\.rbBar\{[^}]*background/.test(css) && /\.rbBox\{[^}]*background:#FFF8E1/.test(css));
/* S7: पूरा addRoleBar वही है जिस पर घर खोलने वाली पूरी जाँच (R1 से R14) चली थी।
   जहाँ jsdom नहीं (अपलोड वाला लैपटॉप), वहाँ यही पिन बताती है कि code अक्षर-अक्षर जाँचा हुआ code है।
   addRoleBar बदलो तो: पहले jsdom के साथ यह robot पूरा चलाओ, सब हरा हो तभी नीचे की पिन बदलो। */
const ARB_PIN = "25ad174be5b8f4bb15893c7a0f340b7882566eb519962a60be17ac60c857f7e0";
const arbHash = require("crypto").createHash("sha256").update(ARB.replace(/\r\n/g, "\n"), "utf8").digest("hex");   /* पंक्ति के अंत का फ़र्क़ (Windows) पिन नहीं बदलता */
ck("S7 addRoleBar का code वही, जिस पर पूरी जाँच चली (पिन)", arbHash === ARB_PIN, arbHash);
const RBT = {}; Array.from(((D.match(/const RB_T = \{([\s\S]*?)\};/) || ["", ""])[1]).matchAll(/(\w+):\s*"([^"]+)"/g)).forEach(x => { RBT[x[1]] = x[2]; });
ck("S6 नए बटन के वाक्य तालिका (RB_T) में", RBT.yes === "आगे बढ़ें" && RBT.no === "रद्द करें" && RBT.ok === "ठीक है, बंद करें" && !!RBT.cons && !!RBT.rules && RBT.lbl === "मेरी भूमिका:");
const LANGS = ["en", "kn", "bn", "or", "ur", "gu", "ta", "mr", "te", "ml", "as", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"];
for (const lg of LANGS) {
  let Dk = {};
  try { const P = rd("assets/i18n/panel_" + lg + ".js"), m = P.match(/window\.ACS_PANEL_PACKS\["[a-z]+"\]=(\{[\s\S]*\});\s*$/); Dk = JSON.parse(m[1]).D; } catch (e) {}
  const miss = Object.keys(RBT).map(k => RBT[k]).concat(["भूमिका चुनें"]).filter(t => !Dk[t]);
  ck("S6 " + lg + ": भूमिका-पट्टी का हर वाक्य पैक में", miss.length === 0, miss.slice(0, 4).join(" | "));
}

/* ── R: असली घर खोलकर (jsdom चाहिए) ──
   ये जाँचें तभी चलती हैं, जब ACS_JSDOM=<jsdom का पता> दिया गया हो (zip बनाते समय हमेशा दिया जाता है)।
   अपलोड वाले लैपटॉप पर (CHADHAO.bat) यह नहीं दिया जाता: वहाँ ऊपर की सीधी जाँचें और code की पिन (S7) चलती हैं,
   और यह बात साफ़ छपती है। पिन का अर्थ: code अक्षर-अक्षर वही है, जिस पर घर खोलने वाली पूरी जाँच चल चुकी है। */
function haveJsdom() { if (!process.env.ACS_JSDOM) return false; try { require(process.env.ACS_JSDOM); return true; } catch (e) { return false; } }
if (!haveJsdom()) {
  FINISHED = true;
  console.log("dev_role_switch_check: ACS_JSDOM नहीं दिया गया, इसलिए घर खोलने वाली जाँचें (R1 से R14) यहाँ नहीं चलीं; code की सीधी जाँचें और code की पिन चलीं।");
  console.log("dev_role_switch_check: " + pass + " पास, " + fail + " फ़ेल");
  process.exit(fail ? 1 : 0);
}
MIN_CHECKS = 90;
const P1 = require("./dev_panel_i18n_check.js"), PD = require("./dev_panel_dash_check.js");
const MQ = wide => '<script>window.__mq={matches:' + (wide ? "true" : "false") + ',ls:[]};window.matchMedia=function(){return {get matches(){return window.__mq.matches},addEventListener:function(t,f){window.__mq.ls.push(f)}}};</script>';
async function open(house, lang, wide, google) {
  const file = "dashboard/" + house + "/index.html";
  const info = PD.pageInfo(file), data = PD.fixture(info, "data");
  const user = { uid: "u1", email: "ram@example.com", providerData: [{ providerId: google ? "google.com" : "password" }] };
  const ls = {}; if (lang !== "hi") ls.acs_dash_lang = lang;
  const handlers = Object.assign({}, PD.HANDLERS, { googleSetRole: function (d, ctx) { if (ctx.rbFail) throw { code: "functions/unavailable" }; return ctx.rbReply || { ok: true, role: d.role }; } });
  const c = await P1.openPage(file, { transform: h => PD.dashTransform(h).replace(/<head([^>]*)>/, "<head$1>" + MQ(wide)), urlPath: "/" + file.replace(/index\.html$/, ""), ls,
    expect: lang !== "hi" ? lang : undefined, handlers, fb: PD.makeFB(data, user) });
  await P1.waitFor(c, () => !c.d.getElementById("appView").classList.contains("hidden"), 8000);
  for (let i = 0; i < 5; i++) await P1.settle(c);
  return c;
}
const setRoles = c => c.calls.filter(x => x.name === "googleSetRole");
async function runHouse(house, lang, wide, opt) {
  opt = opt || {};
  const T = house + " [" + lang + ", " + (wide ? "बड़ी स्क्रीन" : "छोटी स्क्रीन") + "] : ";
  const c = await open(house, lang, wide, true), d = c.d, w = c.dom.window;
  const st = async () => { await P1.settle(c); await P1.settle(c); };
  const tb = d.querySelector(".topbar"), bar = d.getElementById("rbBar"), sel = d.getElementById("rbSel"), box = d.getElementById("rbBox"),
    bYes = d.getElementById("rbYes"), bNo = d.getElementById("rbNo"), bOk = d.getElementById("rbOk"), msg = d.getElementById("rbMsg");
  ck(T + "R1 \"मेरी भूमिका\" का dropdown एक ही बार, अपने सब हिस्सों के साथ", !!(tb && bar && sel && box && bYes && bNo && bOk && msg) && d.querySelectorAll("#rbBar").length === 1 && d.querySelectorAll("#rbSel").length === 1);
  if (!(tb && bar && sel && box && bYes && bNo && bOk && msg)) { w.close(); return; }
  const kids = Array.from(tb.children), iB = kids.indexOf(tb.querySelector(".brand")), iR = kids.indexOf(bar), iL = kids.indexOf(d.getElementById("acsPanelLangSlot"));
  if (wide) ck(T + "R2 dropdown ऊपर की सफ़ेद पट्टी के भीतर, नाम के बाद और भाषा से पहले; पट्टी के नीचे कोई पंक्ति नहीं", bar.parentNode === tb && iB > -1 && iR > iB && iL > iR && bar.className === "rbBar rbIn" && tb.classList.contains("rbHas") && !(tb.nextElementSibling && tb.nextElementSibling.id === "rbBar"), bar.className + " " + iB + "/" + iR + "/" + iL);
  else ck(T + "R2 dropdown पट्टी के ठीक नीचे की पतली पंक्ति में (पट्टी के भीतर नहीं)", bar.parentNode === tb.parentNode && bar.previousElementSibling === tb && bar.className === "rbBar rbRow" && !tb.classList.contains("rbHas") && tb.querySelectorAll(".rbSp").length === 0, bar.className);
  const cur = sel.value, opts = Array.from(sel.options).map(o => o.value);
  ck(T + "R3 dropdown में 14 भूमिकाएँ, अभी की भूमिका चुनी हुई", opts.filter(Boolean).length === 14 && cur === opt.cur, cur + " / " + opts.length);
  const cons = box.querySelector(".rbCons"), link = cons && cons.querySelector("a");
  ck(T + "R4 शुरू में डिब्बा बंद; सहमति का वाक्य और नियम-पत्र की कड़ी डिब्बे के भीतर ही", box.style.display !== "block" && !!cons && !!link && bar.querySelectorAll(".rbCons").length === 1 && cons.parentNode === box && link.target === "_blank");
  /* हिंदी: हिंदी पन्ना; उस भाषा का अपना पन्ना बना हो तो वह; नहीं तो English */
  const own = "/" + lang + "/rules-consent-learner.html", wantHref = lang === "hi" ? "/rules-consent-learner.html" : (fs.existsSync(path.join(ROOT, own.slice(1))) ? own : "/en/rules-consent-learner.html");
  ck(T + "R5 नियम-पत्र की कड़ी सही पन्ने पर (" + lang + "), और वह पन्ना बना है", link && link.getAttribute("href") === wantHref && fs.existsSync(path.join(ROOT, wantHref.slice(1))), link && link.getAttribute("href"));
  const other = opts.filter(v => v && v !== cur);
  const pickRole = async v => { sel.value = v; sel.dispatchEvent(new w.Event("change", { bubbles: true })); await st(); };
  const n0 = setRoles(c).length;
  await pickRole(other[0]);
  ck(T + "R6 नई भूमिका चुनते ही डिब्बा खुलता है (दोनों बटन चालू), server को कुछ नहीं जाता", box.style.display === "block" && !bYes.disabled && !bNo.disabled && cons.style.display !== "none" && setRoles(c).length === n0);
  if (lang !== "hi" && !opt.devScript) ck(T + "R7 पट्टी और डिब्बे में हिंदी का कोई अक्षर नहीं (" + lang + ")", !DEV.test(bar.textContent), (bar.textContent.match(/[ऀ-ॿ][^\n]{0,30}/) || [""])[0]);
  else ck(T + "R7 पट्टी का नाम, वाक्य और बटन", lang !== "hi" || (bar.querySelector("label").textContent === RBT.lbl && cons.firstChild.textContent === RBT.cons && link.textContent === RBT.rules && bYes.textContent === RBT.yes && bNo.textContent === RBT.no));
  bNo.click(); await st();
  ck(T + "R8 \"रद्द करें\": डिब्बा बंद, dropdown पुरानी भूमिका पर, server को कुछ नहीं गया", box.style.display === "none" && sel.value === cur && setRoles(c).length === n0, sel.value);
  await pickRole(cur);
  ck(T + "R9 वही भूमिका दोबारा चुनने पर कुछ नहीं खुलता", box.style.display === "none" && setRoles(c).length === n0);
  /* ग़लती */
  c.rbFail = true; await pickRole(other[1]); bYes.click(); await st(); await st();
  const g1 = setRoles(c);
  ck(T + "R10 ग़लती पर: संदेश, सिर्फ़ \"ठीक है, बंद करें\" का बटन, dropdown फिर चालू और पुरानी भूमिका पर", g1.length === n0 + 1 && msg.textContent.length > 10 && /bad/.test(msg.className) && bOk.style.display !== "none" && bOk.parentNode.style.display !== "none" && bYes.parentNode.style.display === "none" && cons.style.display === "none" && !sel.disabled && sel.value === cur, msg.textContent);
  if (lang !== "hi" && !opt.devScript) ck(T + "R10 ग़लती का संदेश भी " + lang + " में", !DEV.test(box.textContent), box.textContent.slice(0, 60));
  bOk.click(); await st();
  ck(T + "R11 \"ठीक है, बंद करें\" पर डिब्बा बंद", box.style.display === "none" && msg.textContent === "");
  /* स्क्रीन बदलना: वही एक डिब्बा जगह बदलता है */
  w.__mq.matches = !wide; w.__mq.ls.forEach(f => f()); await st();
  ck(T + "R12 स्क्रीन बदलने पर वही dropdown जगह बदलता है, दो नहीं बनते", d.querySelectorAll("#rbBar").length === 1 && d.getElementById("rbBar") === bar && bar.className === (wide ? "rbBar rbRow" : "rbBar rbIn") && tb.querySelectorAll(".sp").length === (wide ? 1 : 2), bar.className + " sp " + tb.querySelectorAll(".sp").length);
  w.__mq.matches = wide; w.__mq.ls.forEach(f => f()); await st();
  ck(T + "R12 स्क्रीन वापस: dropdown वापस अपनी जगह", bar.className === (wide ? "rbBar rbIn" : "rbBar rbRow") && tb.querySelectorAll(".sp").length === (wide ? 2 : 1));
  /* आगे बढ़ें */
  c.rbFail = false; if (opt.apply) c.rbReply = { ok: true, apply: true };
  await pickRole(other[2]); const n1 = setRoles(c).length; bYes.click(); await st(); await st();
  const g2 = setRoles(c), last = g2[g2.length - 1], dd = (last && last.data) || {};
  ck(T + "R13 \"आगे बढ़ें\": server को ठीक एक बुलावा, वही पुराना रूप (role, consent true, ui panel, sid)", g2.length === n1 + 1 && Object.keys(dd).sort().join() === "consent,role,sid,ui" && dd.role === other[2] && dd.consent === true && dd.ui === "panel" && typeof dd.sid === "string" && dd.sid.length > 0, JSON.stringify(dd));
  ck(T + "R14 उसके बाद: संदेश दिखता है, dropdown और बटन बंद (दोबारा न दबे)", msg.textContent.length > 10 && /ok/.test(msg.className) && sel.disabled && bYes.disabled && bNo.disabled, msg.textContent);
  bYes.click(); await st();
  ck(T + "R14 बंद बटन दोबारा दबाने पर दूसरा बुलावा नहीं", setRoles(c).length === n1 + 1);
  ck(T + "पन्ने पर कोई JS-ग़लती नहीं", c.errors.length === 0, c.errors.slice(0, 2).join(" | "));
  w.close();
}

(async function main() {
  const RUNS = [
    ["jobseeker", "hi", true, { cur: "jobseeker" }], ["jobseeker", "hi", false, { cur: "jobseeker" }],
    ["student", "en", true, { cur: "student" }], ["entrepreneur", "ta", false, { cur: "entrepreneur" }],
    ["teacher", "hi", true, { cur: "teacher", apply: true }], ["regional", "hi", false, { cur: "team" }],
    ["center", "mr", true, { cur: "center", devScript: true }]
  ];
  for (const r of RUNS) { try { await runHouse(r[0], r[1], r[2], r[3]); } catch (e) { ck(r[0] + " [" + r[1] + "] : robot चला", false, String(e && e.stack || e).slice(0, 400)); } }
  /* Google से न आया यूजर: कुछ नहीं दिखता */
  try {
    const c = await open("jobseeker", "hi", true, false);
    ck("jobseeker [बिना Google] : \"मेरी भूमिका\" का dropdown नहीं दिखता, पट्टी जस की तस", !c.d.getElementById("rbBar") && !c.d.querySelector(".rbSp") && !c.d.querySelector(".topbar").classList.contains("rbHas") && c.errors.length === 0);
    c.dom.window.close();
  } catch (e) { ck("jobseeker [बिना Google] : robot चला", false, String(e && e.stack || e).slice(0, 400)); }
  FINISHED = true;
  console.log("dev_role_switch_check: " + pass + " पास, " + fail + " फ़ेल");
  process.exit(fail ? 1 : 0);
})();
