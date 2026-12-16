/* dev_live_count_check.js v1.0 (10-Dec-2026) · जाँच-यंत्र (सिर्फ़ पढ़ता है) · मूल भाषा: हिंदी
   Founder (10-Dec-2026): "करियर-पन्ने पर पुराने आँकड़े (14 भाषाओं में): फिक्स को लाइव गिनती लगा दो। जो सही होगा वही दिखेगा।"
   जाँचें:
   (क) assets/apt-live-count.js: कोड compile होता है; नक़ली पन्ने (vm, बिना internet) पर चलाकर:
       server की सही गिनती → पन्ने के पाठ में छपा अंक बदलता है (script/style के भीतर नहीं); server न मिले, ग़लत जवाब,
       0, ऋण, दशमलव, शब्द → कुछ नहीं बदलता; 6 घंटे की session-याद दोबारा पूछे बिना लगती है; भारतीय अल्पविराम।
   (ख) generator/data/apt_counts.json: bank.hi = question_shards; lib_apt_langs.js की LIVE-पंक्ति की हर भाषा का भंडार दर्ज।
   (ग) हिंदी करियर-पन्ना (/career.html) और हर भाषा का करियर-पन्ना (generator/career_<कोड>_strings.js वाली हर भाषा):
       live-गिनती का script ठीक एक बार; data-apt-lang = वही भाषा जिसका भंडार उस पन्ने का टेस्ट इस्तेमाल करता है
       (LIVE-भाषा = अपना, बाक़ी = en; हिंदी = hi); data-apt-baked = उस भंडार की गिनती; वही अंक पन्ने के पाठ में छपा है;
       पुराने अंक (22,651 और 1,115) कहीं नहीं; LIVE-भाषा के पन्ने पर हिंदी-भंडार का अंक नहीं (उनका अपना अंक ही)।
   चलाना: node generator/dev_live_count_check.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ck(name, c, extra) { if (c) pass++; else { fail++; console.log("  ❌ " + name + (extra ? " : " + extra : "")); } }
const rd = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

/* (क) script runtime, नक़ली पन्ने पर */
console.log("-- (क) assets/apt-live-count.js");
const SRC = rd("assets/apt-live-count.js");
let compiled = true; try { new vm.Script(SRC); } catch (e) { compiled = false; }
ck("कोड compile होता है", compiled);
function T(v) { return { nodeType: 3, nodeValue: v }; }
function E(name, kids) { return { nodeType: 1, nodeName: name, childNodes: kids }; }
function page() {
  const a = T("ACS के 3,467 प्रश्न"), b = T("कुल 3,467 · फिर 3,467"), s = T("var x='3,467';"), st = T(".a{content:'3,467'}"), o = T("1,171 उद्यम");
  const body = E("BODY", [E("P", [a]), E("DIV", [E("SPAN", [b]), E("SCRIPT", [s]), E("STYLE", [st])]), E("P", [o])]);
  return { body, a, b, s, st, o };
}
async function runOnce(opt) {
  const P = page(), store = opt.store || {}, calls = [];
  const me = { getAttribute: (k) => ({ "data-apt-lang": opt.lang || "ta", "data-apt-baked": opt.baked || "3,467" })[k] };
  let resolveDone; const doneP = new Promise((r) => { resolveDone = r; });
  const ctx = {
    document: { currentScript: me, querySelector: () => me, body: P.body },
    sessionStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } },
    fetch: (url, init) => { calls.push({ url, init }); const p = opt.fetch ? opt.fetch(url, init) : Promise.reject(new Error("offline")); p.then(() => setTimeout(resolveDone, 0), () => setTimeout(resolveDone, 0)); return p; },
    AbortController: function () { this.signal = {}; this.abort = function () {}; },
    setTimeout, clearTimeout, XMLHttpRequest: function () {}
  };
  ctx.window = ctx;   /* in a browser, window is the global object */
  vm.runInNewContext(SRC, ctx, { filename: "apt-live-count.js" });
  if (calls.length) await Promise.race([doneP, new Promise((r) => setTimeout(r, 300))]);
  await new Promise((r) => setTimeout(r, 10));
  return { P, calls, store };
}
function answer(obj) { return () => Promise.resolve({ ok: true, text: () => Promise.resolve(JSON.stringify(obj)) }); }
(async function () {
  let r = await runOnce({ fetch: answer({ result: { langs: ["ta"], bank: { files: 25, count: 22729, sha256: "x" } } }) });
  ck("सही गिनती: पाठ में अंक बदला (22,729)", r.P.a.nodeValue === "ACS के 22,729 प्रश्न" && r.P.b.nodeValue === "कुल 22,729 · फिर 22,729", r.P.a.nodeValue + " | " + r.P.b.nodeValue);
  ck("script और style के भीतर का पाठ नहीं बदला", r.P.s.nodeValue === "var x='3,467';" && r.P.st.nodeValue === ".a{content:'3,467'}");
  ck("दूसरा अंक (1,171) नहीं छुआ", r.P.o.nodeValue === "1,171 उद्यम");
  ck("server से सिर्फ़ bankInfo माँगा (aptGate, POST)", r.calls.length === 1 && /\/aptGate$/.test(r.calls[0].url) && r.calls[0].init.method === "POST" && r.calls[0].init.body === JSON.stringify({ data: { bankInfo: "ta" } }));
  const st = r.store["acs_aptc_ta"];
  ck("गिनती session में याद", !!st && JSON.parse(st).n === 22729);
  let r2 = await runOnce({ store: r.store, fetch: answer({ result: { bank: { count: 5 } } }) });
  ck("6 घंटे के भीतर: याद से लगा, server से दोबारा नहीं पूछा", r2.calls.length === 0 && r2.P.a.nodeValue === "ACS के 22,729 प्रश्न");
  const old = {}; old["acs_aptc_ta"] = JSON.stringify({ n: 22729, t: Date.now() - 7 * 3600 * 1000 });
  let r3 = await runOnce({ store: old, fetch: answer({ result: { bank: { count: 123456 } } }) });
  ck("6 घंटे बाद: दोबारा पूछा; भारतीय अल्पविराम (1,23,456)", r3.calls.length === 1 && r3.P.a.nodeValue === "ACS के 1,23,456 प्रश्न", r3.P.a.nodeValue);
  for (const [nm, f] of [["server नहीं मिला", null], ["HTTP 500", () => Promise.resolve({ ok: false, text: () => Promise.resolve("") })],
    ["टूटा JSON", () => Promise.resolve({ ok: true, text: () => Promise.resolve("{oops") })], ["bank नहीं", answer({ result: { langs: [] } })],
    ["गिनती 0", answer({ result: { bank: { count: 0 } } })], ["गिनती ऋण", answer({ result: { bank: { count: -5 } } })],
    ["गिनती दशमलव", answer({ result: { bank: { count: 12.5 } } })], ["गिनती शब्द", answer({ result: { bank: { count: "22729" } } })]]) {
    const rr = await runOnce({ fetch: f || undefined });
    ck(nm + ": कुछ नहीं बदला", rr.P.a.nodeValue === "ACS के 3,467 प्रश्न" && rr.P.b.nodeValue === "कुल 3,467 · फिर 3,467");
  }
  const rb = await runOnce({ lang: "TA<", fetch: answer({ result: { bank: { count: 22729 } } }) });
  ck("ग़लत data-apt-lang: कुछ नहीं, server से नहीं पूछा", rb.calls.length === 0 && rb.P.a.nodeValue === "ACS के 3,467 प्रश्न");

  /* (ख) apt_counts.json */
  console.log("-- (ख) generator/data/apt_counts.json");
  const C = JSON.parse(rd("generator/data/apt_counts.json")), BANK = C.bank || {};
  const LIVE = require("./lib_apt_langs.js").LIVE;
  ck("bank.hi = question_shards (" + C.question_shards + ")", BANK.hi === C.question_shards && BANK.hi > 18000);
  ck("LIVE की हर भाषा (" + LIVE.length + ") का भंडार दर्ज", LIVE.every((c) => BANK[c] > 0), LIVE.filter((c) => !(BANK[c] > 0)).join(","));
  const U = (rd("assets/udyam_data.js").match(/ALL_SECTORS/) ? true : false);
  ck("udyam_data.js मौजूद (उद्यम-गिनती का स्रोत)", U);

  /* (ग) करियर-पन्ने */
  console.log("-- (ग) करियर-पन्ने");
  const codes = fs.readdirSync(__dirname).map((f) => (/^career_([a-z]{2,3})_strings\.js$/.exec(f) || [])[1]).filter(Boolean).sort();
  const pages = [["hi", "career.html"]].concat(codes.map((c) => [c, c + "/career.html"]));
  const TAG = /<script src="\/assets\/apt-live-count\.js" data-apt-lang="([a-z]{2,3})" data-apt-baked="([0-9,]+)" defer><\/script>/g;
  let nOk = 0;
  for (const [c, p] of pages) {
    if (!fs.existsSync(path.join(ROOT, p))) { ck(p + " मौजूद", false); continue; }
    const h = rd(p), tags = [...h.matchAll(TAG)];
    const want = c === "hi" ? "hi" : (LIVE.indexOf(c) >= 0 && BANK[c] > 0 ? c : "en");
    const wantN = (BANK[want] || 0).toLocaleString("en-IN");
    const body = h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ");
    const ok1 = tags.length === 1 && tags[0][1] === want && tags[0][2] === wantN;
    const ok2 = body.indexOf(wantN) >= 0;
    const ok3 = h.indexOf("22,651") < 0 && h.indexOf("1,115") < 0;
    const ok4 = (want === "hi" || want === "en" || BANK.hi === BANK[want]) || body.indexOf(BANK.hi.toLocaleString("en-IN")) < 0;
    ck(p + ": live-गिनती script ठीक एक, भंडार " + want + " " + wantN, ok1, tags.map((t) => t[1] + " " + t[2]).join(" | ") || "script नहीं मिला");
    ck(p + ": अंक " + wantN + " पन्ने के पाठ में छपा", ok2);
    ck(p + ": पुराने अंक (22,651 / 1,115) नहीं", ok3);
    ck(p + ": अपने भंडार का अंक ही (हिंदी-भंडार का अंक नहीं)", ok4);
    if (ok1 && ok2 && ok3 && ok4) nOk++;
  }
  console.log("करियर-पन्ने ठीक: " + nOk + " / " + pages.length);
  console.log("जाँचें: पास " + pass + " · फेल " + fail);
  console.log(fail ? "⛔ dev_live_count_check रुका" : "🏁 dev_live_count_check v1.0 : करियर-पन्नों पर live गिनती, सही भंडार का अंक");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("⛔ dev_live_count_check टूटा: " + (e && e.stack || e)); process.exit(1); });
