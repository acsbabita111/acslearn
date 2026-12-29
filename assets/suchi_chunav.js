/* ============================================================
   assets/suchi_chunav.js v2.1 (29-Nov-2026, खेप S-4; v2.1: हर लिपि में नया नाम, सही उदाहरण) : रजिस्ट्रेशन के चार डिब्बे «सेवा या वस्तु»
   Founder (27-Nov-2026): हर व्यक्ति बताए कि वह क्या बेचता है (वस्तु, सेवा) और क्या ख़रीदता है (वस्तु, सेवा)।
   Founder (29-Nov-2026): सेवा या वस्तु की दुनिया-भर की सूची वहीं दिखे; सूची में न हो तो नया नाम।
   चार डिब्बे (कूट सिर्फ़ भीतर, पढ़ने वाले को कभी नहीं दिखते):
     ds = आप कौन-सी सेवा देते हैं · dv = आप कौन-सी वस्तु बनाते या बेचते हैं
     ls = आप कौन-सी सेवा लेते हैं  · lv = आप कौन-सी वस्तु ख़रीदते हैं
   सूची: assets/suchi_data.js (generator/build_suchi.js से)। पूरी साइट की एक नंबर-कतार: हर सेवा और वस्तु का एक U-नंबर
   (U0001 से; नया नाम = अगला नंबर)। दूसरे नाम से खोजने पर वही नंबर मिलता है। पक्के सरकारी नंबर (HSN आदि) सिर्फ़ दिखते और खोजे जाते हैं।
   सहेजा जाने वाला मान (एक पंक्ति; server यही जाँचता है, नियम नीचे validate में):
     "S4.1;ds=U0116,+मोबाइल रिपेयर;dv=U0953;ls=;lv="   (U0116 इस्पात संरचना = दोनों, इसलिए सेवा-डिब्बे में; U0953 प्याज़ एवं लहसुन = वस्तु,
     इसलिए वस्तु-डिब्बे में। "+" के बाद = आवेदक का लिखा नया नाम; उसे नंबर बाद में मिलता है, टीम के मिलान के बाद।
     यहाँ लिखा हर उदाहरण असली नियम से पास होना चाहिए: जाँच generator/dev_suchi_check.js का ङ7)
     कुछ न चुना हो = "" (ख़ाली)। बेचने वाले दो डिब्बों में कुछ न हो और भूमिका को ज़रूरी हो, तब भी "" (ताकि आगे का बटन बंद रहे)।
   यह फ़ाइल browser और node (जाँच-यंत्र, server की नक़ल) दोनों में चलती है: parse, encode, validate document नहीं छूते।
   जाँच: node generator/dev_suchi_check.js
   ============================================================ */
(function (root) {
  "use strict";
  var VER = "2.1", HEAD = "S4.1", BOXES = ["ds", "dv", "ls", "lv"], MAX_ITEMS = 5, MAX_LEN = 700, MAX_NEW = 60;
  var SELL = { ds: 1, dv: 1 }, SEVA = { ds: 1, ls: 1 };
  var RE_U = /^U\d{4,6}$/;
  /* नया नाम किसी भी लिपि में (ऑडिट F2, 29-Nov-2026: बांग्ला, कन्नड़, तमिल … में लिखा नाम भी चले):
     अक्षर (L), मात्रा (M), अंक (N), space और ( ) . / & ' -, साथ में ZWNJ/ZWJ (कई भारतीय लिपियों में शब्द का हिस्सा)।
     ; , < > " और emoji कभी नहीं (मान का ढाँचा और सुरक्षा)। नाम NFC रूप में ही (cleanNew बदलता है, validate जाँचता है)।
     जो पुराना browser \p{} नहीं जानता: Latin, अरबी-उर्दू और सब भारतीय लिपियों (U+0900 से U+0DFF) की पक्की सूची। */
  var RE_NEW_OK, RE_LETTER, RE_DIGIT_X = null;   /* RE_DIGIT_X: पुराने रास्ते में लिपियों के अपने अंक (अक्षर नहीं गिने जाते) */
  try { RE_NEW_OK = new RegExp("^[\\p{L}\\p{M}\\p{N}\\u200C\\u200D ().\\/&'\\-]+$", "u"); RE_LETTER = new RegExp("\\p{L}", "u"); }
  catch (e) { var RNG = "A-Za-z\\u00C0-\\u024F\\u0600-\\u06FF\\u0900-\\u0DFF"; RE_NEW_OK = new RegExp("^[" + RNG + "0-9\\u200C\\u200D ().\\/&'\\-]+$"); RE_LETTER = new RegExp("[" + RNG + "]");
    RE_DIGIT_X = /[\u0660-\u0669\u06F0-\u06F9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF]/g; }

  /* ---------- पढ़ने वाले के वाक्य: हिंदी मूल ----------
     दूसरी भाषाएँ: पैनल का भाषा-इंजन (assets/panel_i18n.js) इन्हीं वाक्यों को पैक के शब्दकोश से बदलता है।
     शब्दकोश का घर: generator/data/panel_i18n/<भाषा>.json का "ui" (en, kn, bn)। नया वाक्य = वहाँ तीनों में जोड़ना ज़रूरी
     (जाँच: generator/dev_suchi_check.js का च1)। उद्यम-कार्ड के नाम data-tr-en से (कन्नड़/बांग्ला में पैक की नाम-तालिका से)। */
  var T = {
    intro: "बताइए कि आप कौन-सी सेवा या वस्तु बेचते हैं, और कौन-सी ख़रीदते हैं। सूची में अपना काम खोजें।",
    need: "बेचने वाले दो डिब्बों (सेवा या वस्तु) में कम से कम एक नाम चुनना ज़रूरी है।",
    opt: "चारों डिब्बे वैकल्पिक हैं।",
    buyopt: "ख़रीदने वाले दो डिब्बे वैकल्पिक हैं।",
    minor: "18 साल से कम उम्र पर ख़रीदने वाले डिब्बे नहीं दिखते।",
    ds: "🛠️ आप कौन-सी सेवा देते हैं",
    dv: "📦 आप कौन-सी वस्तु बनाते या बेचते हैं",
    ls: "🛒 आप कौन-सी सेवा लेते हैं",
    lv: "🧺 आप कौन-सी वस्तु ख़रीदते हैं",
    r_ds: "सेवा देते हैं",
    r_dv: "वस्तु बनाते या बेचते हैं",
    r_ls: "सेवा लेते हैं",
    r_lv: "वस्तु ख़रीदते हैं",
    maxn: "ज़्यादा से ज़्यादा 5 नाम।",
    find: "🔍 खोजें: नाम के कुछ अक्षर लिखें",
    all: "सब सेक्टर",
    start: "ऊपर खोजें या सेक्टर चुनें।",
    found: "मिले",
    more: "और देखें (अगले 50)",
    none: "कोई नाम नहीं मिला। नीचे अपना नाम लिख सकते हैं।",
    alt: "दूसरा नाम",
    num: "सूची-नंबर",
    about: "परिचय",
    newph: "सूची में नहीं? अपना नाम लिखें",
    add: "जोड़ें",
    newtag: "नया नाम: टीम जाँचेगी",
    remove: "हटाएँ",
    e_dup: "यह नाम पहले से चुना है।",
    e_max: "इस डिब्बे में 5 नाम पूरे हो गए।",
    e_one: "हर डिब्बे में एक ही नया नाम लिख सकते हैं।",
    e_chars: "नाम में सिर्फ़ अक्षर, अंक और ( ) - . / & लिखें।",
    e_short: "नाम कम से कम 2 अक्षर का हो।",
    soon: "किस ज़िले में काम मिलेगा, कौन-सी भाषा बोलनी होगी और कितना हुनर-स्तर चाहिए: यह जानकारी जल्द जुड़ेगी।",
    loading: "सूची लाई जा रही है…",
    loadfail: "सूची नहीं आई। इंटरनेट जाँचकर पन्ना ताज़ा करें।"
  };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function TT(k) { return "<span>" + esc(T[k]) + "</span>"; }
  function NM(h, e) { return e ? '<span data-tr-en="' + esc(e) + '">' + esc(h) + "</span>" : esc(h); }
  function TX(k) { return T[k]; }   /* placeholder और aria-label भी हिंदी में; इंजन उन्हें भी बदलता है */

  /* ---------- सूची का सूचकांक ---------- */
  var IDX = null;
  function index(data) {
    if (IDX && IDX.data === data) return IDX;
    var by = {}, all = [], i, r;
    for (i = 0; i < (data.c || []).length; i++) { r = data.c[i]; by[r[0]] = { c: r[0], h: r[1], e: r[2], mg: r[3], p: r[4], slug: r[5], alt: [], kod: [] }; all.push(by[r[0]]); }
    /* दूसरे नाम: उसी नंबर की खोज में (अपना नंबर नहीं) · पक्के सरकारी नंबर: दिखते और खोजे जाते हैं */
    for (i = 0; i < (data.a || []).length; i++) { r = data.a[i]; if (by[r[2]]) by[r[2]].alt.push({ h: r[0], e: r[1], hay: norm(r[0] + " " + r[1]) }); }
    var K = data.k || {}, kc; for (kc in K) if (by[kc]) by[kc].kod = K[kc];
    for (i = 0; i < all.length; i++) {
      var x = all[i], extra = "", j;
      for (j = 0; j < x.alt.length; j++) extra += " " + x.alt[j].h + " " + x.alt[j].e;
      for (j = 0; j < x.kod.length; j++) extra += " " + x.kod[j][0] + " " + x.kod[j][1];
      x.own = norm(x.h + " " + x.e + " " + x.c); x.hay = norm(x.h + " " + x.e + " " + x.c + extra);
    }
    IDX = { data: data, by: by, all: all };
    return IDX;
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/़/g, "").replace(/ँ/g, "ं").replace(/\s+/g, " ").trim(); }
  /* खोज अपने नाम से नहीं, दूसरे नाम से मिली हो: वह दूसरा नाम (नतीजे में दिखाने के लिए) */
  function altHit(x, toks) {
    if (!toks.length) return null; var k, j, own = true;
    for (k = 0; k < toks.length; k++) if (x.own.indexOf(toks[k]) < 0) { own = false; break; }
    if (own) return null;
    for (j = 0; j < x.alt.length; j++) { var ok = true; for (k = 0; k < toks.length; k++) if (x.alt[j].hay.indexOf(toks[k]) < 0 && x.own.indexOf(toks[k]) < 0) { ok = false; break; } if (ok) return x.alt[j]; }
    return null;
  }
  /* खोज (browser और node): डिब्बे के प्रकार और सेक्टर में, हर शब्द नाम, दूसरे नाम, नंबर या सरकारी नंबर में।
     जो नाम उसी शब्द से शुरू हो, वह ऊपर। */
  function find(data, box, q, sg) {
    var I = index(data), qq = norm(q), toks = qq ? qq.split(" ") : [], out = [], i, k, x, ok;
    sg = sg ? String(sg) : "";
    for (i = 0; i < I.all.length; i++) {
      x = I.all[i];
      if (!fits(box, x.p) || (sg && String(x.mg) !== sg)) continue;
      ok = true; for (k = 0; k < toks.length; k++) if (x.hay.indexOf(toks[k]) < 0) { ok = false; break; }
      if (ok) out.push(x);
    }
    if (qq) out.sort(function (a, c) { var sa = (norm(a.h).indexOf(qq) === 0 || norm(a.e).indexOf(qq) === 0) ? 0 : 1, sc = (norm(c.h).indexOf(qq) === 0 || norm(c.e).indexOf(qq) === 0) ? 0 : 1; return sa - sc; });
    return out;
  }
  function fits(box, p) { return SEVA[box] ? (p === "S" || p === "D") : (p === "V" || p === "D"); }

  /* ---------- मान: पढ़ना, लिखना, जाँचना (browser और node, दोनों) ---------- */
  function emptyB() { return { ds: [], dv: [], ls: [], lv: [] }; }
  function parse(str) {
    var b = emptyB();
    if (str === "" || str == null) return { ok: true, b: b, empty: true };
    str = String(str);
    var parts = str.split(";");
    if (parts.length !== 5 || parts[0] !== HEAD) return { ok: false, err: "रूप ग़लत (5 हिस्से, पहला " + HEAD + ")" };
    for (var i = 0; i < 4; i++) {
      var pre = BOXES[i] + "=";
      if (parts[i + 1].indexOf(pre) !== 0) return { ok: false, err: "डिब्बा " + BOXES[i] + " अपनी जगह पर नहीं" };
      var v = parts[i + 1].slice(pre.length);
      b[BOXES[i]] = v === "" ? [] : v.split(",");
    }
    return { ok: true, b: b };
  }
  function encode(b) {
    var n = 0, i; for (i = 0; i < 4; i++) n += (b[BOXES[i]] || []).length;
    if (!n) return "";
    var out = [HEAD]; for (i = 0; i < 4; i++) out.push(BOXES[i] + "=" + (b[BOXES[i]] || []).join(","));
    return out.join(";");
  }
  function cleanNew(s) { s = String(s || ""); if (s.normalize) s = s.normalize("NFC"); return s.replace(/\s+/g, " ").trim(); }
  function newErr(s) {
    if (s.length < 2 || !RE_LETTER.test(RE_DIGIT_X ? s.replace(RE_DIGIT_X, "") : s)) return "e_short";
    if (s.length > MAX_NEW) return "e_chars";
    if (!RE_NEW_OK.test(s)) return "e_chars";
    return "";
  }
  /* opt: { need: बेचने वाले डिब्बों में कम से कम एक, minor: ख़रीदने वाले डिब्बे ख़ाली } */
  function validate(str, data, opt) {
    opt = opt || {};
    var P = parse(str), I, i, j, box, list, seen, nNew, it, x, sell = 0;
    if (!P.ok) return { ok: false, err: P.err };
    if (String(str || "").length > MAX_LEN) return { ok: false, err: "मान " + MAX_LEN + " अक्षर से लंबा" };
    if (P.empty) return opt.need ? { ok: false, err: "बेचने वाले डिब्बों में कोई नाम नहीं" } : { ok: true, b: P.b };
    I = index(data);
    for (i = 0; i < 4; i++) {
      box = BOXES[i]; list = P.b[box]; seen = {}; nNew = 0;
      if (list.length > MAX_ITEMS) return { ok: false, err: box + ": " + MAX_ITEMS + " से ज़्यादा नाम" };
      for (j = 0; j < list.length; j++) {
        it = list[j];
        if (seen[it]) return { ok: false, err: box + ": दोहराया नाम " + it }; seen[it] = 1;
        if (it.charAt(0) === "+") {
          var nm = it.slice(1);
          if (nm !== cleanNew(nm) || newErr(nm)) return { ok: false, err: box + ": नया नाम ग़लत" };
          if (++nNew > 1) return { ok: false, err: box + ": एक से ज़्यादा नया नाम" };
          continue;
        }
        if (!RE_U.test(it)) return { ok: false, err: box + ": अनजाना कूट " + it };
        x = I.by[it];
        if (!x) return { ok: false, err: box + ": सूची में नहीं " + it };
        if (!fits(box, x.p)) return { ok: false, err: box + ": " + it + " इस डिब्बे के प्रकार का नहीं" };
      }
      if (SELL[box]) sell += list.length;
      else if (opt.minor && list.length) return { ok: false, err: "18 से कम उम्र पर ख़रीदने वाले डिब्बे ख़ाली होने चाहिए" };
    }
    if (opt.need && !sell) return { ok: false, err: "बेचने वाले डिब्बों में कोई नाम नहीं" };
    return { ok: true, b: P.b };
  }
  /* रजिस्ट्रेशन के अंतिम चरण की झलक: हर डिब्बे की एक पंक्ति */
  function reviewHtml(str, data) {
    var P = parse(str); if (!P.ok || P.empty) return "";
    var I = data ? index(data) : null, rows = [], i, j, box, names, it, x;
    for (i = 0; i < 4; i++) {
      box = BOXES[i]; names = [];
      for (j = 0; j < P.b[box].length; j++) {
        it = P.b[box][j];
        if (it.charAt(0) === "+") names.push('<span data-i18n-skip>' + esc(it.slice(1)) + "</span>");
        else { x = I && I.by[it]; names.push(x ? NM(x.h, x.e) : esc(it)); }
      }
      if (names.length) rows.push('<div class="s4-rv"><b>' + TT("r_" + box) + ":</b> " + names.join(", ") + "</div>");
    }
    return rows.join("");
  }

  /* ---------- browser: सूची लाना ---------- */
  /* सूची (assets/suchi_data.js) और सेक्टर के नाम (assets/mg_names.js, नामों का एकमात्र घर) */
  var waiting = null;
  function load(cb) {
    if (root.ACS_SUCHI && root.MG_NAMES) { cb(true); return; }
    if (waiting) { waiting.push(cb); return; }
    waiting = [cb];
    function done(ok) { var L = waiting; waiting = null; for (var i = 0; i < L.length; i++) L[i](ok && !!root.ACS_SUCHI && !!root.MG_NAMES); }
    function add(src, next) {
      var s = document.createElement("script"); s.src = src; s.async = true;
      s.onload = next; s.onerror = function () { done(false); };
      (document.head || document.documentElement).appendChild(s);
    }
    function data() { if (root.ACS_SUCHI) done(true); else add("/assets/suchi_data.js", function () { done(true); }); }
    if (root.MG_NAMES) data(); else add("/assets/mg_names.js", data);
  }
  function mgName(g) { var M = root.MG_NAMES || {}, m = M[g]; return m ? [m.n, m.en] : ["", ""]; }
  function css() {
    if (document.getElementById("s4css")) return;
    var st = document.createElement("style"); st.id = "s4css";
    st.textContent = ".s4{border:1.5px solid #1565C0;border-radius:10px;padding:10px;background:#F5F7FA}" +
      ".s4-note{font-size:16px;color:#0B1F3A;margin:4px 0}.s4-box{background:#fff;border:1px solid #c9d6ea;border-radius:9px;padding:10px;margin-top:10px}" +
      ".s4-h{font-weight:700;font-size:18px;color:#0B1F3A}.s4-chips{margin:6px 0}.s4-chip{display:inline-flex;align-items:center;gap:6px;background:#E8F5E9;border:1px solid #2E7D32;border-radius:16px;padding:4px 10px;margin:3px;font-size:16px}" +
      ".s4-chip button{border:0;background:#2E7D32;color:#fff;border-radius:50%;width:26px;height:26px;font-size:16px;cursor:pointer;padding:0}" +
      ".s4-find{display:flex;gap:6px;flex-wrap:wrap}.s4-find input{flex:1 1 180px;font-size:17px;padding:8px}.s4-find select{flex:0 1 170px;font-size:16px;padding:8px}" +
      ".s4-list{max-height:320px;overflow-y:auto;margin-top:6px}.s4-it{display:block;width:100%;text-align:left;background:#fff;border:1px solid #dbe3ef;border-radius:8px;padding:8px;margin:4px 0;font-size:17px;cursor:pointer;color:#0B1F3A}" +
      ".s4-it:hover{border-color:#1565C0}.s4-m{display:block;font-size:16px;color:#4a5a73}.s4-tag{background:#FFF8E1;border:1px solid #F9A825;border-radius:6px;padding:0 6px;font-size:16px}" +
      ".s4-more{margin-top:6px;font-size:16px;padding:8px 12px;border:1px solid #1565C0;background:#fff;color:#1565C0;border-radius:8px;cursor:pointer}" +
      ".s4-new{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.s4-new input{flex:1 1 200px;font-size:17px;padding:8px}.s4-new button{font-size:16px;padding:8px 14px;background:#1565C0;color:#fff;border:0;border-radius:8px;cursor:pointer}" +
      ".s4-err{color:#B23A3A;font-size:16px;min-height:0}.s4-soon{font-size:16px;color:#4a5a73;margin-top:10px}.s4-rv{margin:2px 0}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- browser: चार डिब्बे ---------- */
  /* opt: { need, sector (1-24 या ख़ाली), onChange(मान) } */
  function mount(el, opt) {
    opt = opt || {};
    var data = root.ACS_SUCHI, I = index(data), b = emptyB(), minor = false, sector = okMg(opt.sector) ? String(opt.sector) : "";
    var shown = { ds: 50, dv: 50, ls: 50, lv: 50 }, touched = {};   /* touched: आवेदक ने इस डिब्बे का सेक्टर ख़ुद चुना */
    css();
    function okMg(v) { v = parseInt(v, 10); return v >= 1 && v <= 24; }
    function mgOpts(sel) {
      var h = '<option value="">' + esc(TX("all")) + "</option>", g, m;
      for (g = 1; g <= 24; g++) { m = mgName(g); h += '<option value="' + g + '"' + (String(g) === sel ? " selected" : "") + ">" + esc(m[0]) + "</option>"; }
      return h;
    }
    function boxHtml(box) {
      var sellBox = !!SELL[box];
      return '<div class="s4-box" data-box="' + box + '"' + (!sellBox && minor ? ' style="display:none"' : "") + ">" +
        '<div class="s4-h">' + TT(box) + (sellBox && opt.need ? ' <span style="color:#B23A3A">*</span>' : "") + "</div>" +
        '<div class="s4-note">' + TT("maxn") + "</div>" +
        '<div class="s4-chips"></div>' +
        '<div class="s4-find"><input type="search" class="s4-q" autocomplete="off" placeholder="' + esc(TX("find")) + '"><select class="s4-s">' + mgOpts(sector) + "</select></div>" +
        '<div class="s4-list"></div>' +
        '<div class="s4-new"><input type="text" class="s4-nn" maxlength="' + MAX_NEW + '" placeholder="' + esc(TX("newph")) + '"><button type="button" class="s4-add">' + TT("add") + "</button></div>" +
        '<div class="s4-err"></div></div>';
    }
    el.setAttribute("data-s4", VER);
    el.className = (el.className ? el.className + " " : "") + "s4";
    el.innerHTML = '<div class="s4-note">' + TT("intro") + "</div>" +
      '<div class="s4-note">' + TT(opt.need ? "need" : "opt") + "</div>" +
      (opt.need ? '<div class="s4-note">' + TT("buyopt") + "</div>" : "") +
      '<div class="s4-note s4-minor" style="display:none">' + TT("minor") + "</div>" +
      boxHtml("ds") + boxHtml("dv") + boxHtml("ls") + boxHtml("lv") +
      '<div class="s4-soon">' + TT("soon") + "</div>";
    function q(box, cls) { return el.querySelector('.s4-box[data-box="' + box + '"] .' + cls); }
    function emit() { if (opt.onChange) opt.onChange(current()); }
    function current() {
      var sell = b.ds.length + b.dv.length;
      if (opt.need && !sell) return "";
      return encode(minor ? { ds: b.ds, dv: b.dv, ls: [], lv: [] } : b);
    }
    function say(box, k) { var e = q(box, "s4-err"); e.innerHTML = k ? TT(k) : ""; }
    function chips(box) {
      var h = "", i, it, x;
      for (i = 0; i < b[box].length; i++) {
        it = b[box][i];
        if (it.charAt(0) === "+") h += '<span class="s4-chip"><span data-i18n-skip>' + esc(it.slice(1)) + "</span> " + '<span class="s4-tag">' + TT("newtag") + "</span>";
        else { x = I.by[it]; h += '<span class="s4-chip">' + (x ? NM(x.h, x.e) : esc(it)); }
        h += '<button type="button" data-rm="' + i + '" aria-label="' + esc(TX("remove")) + '">✕</button></span>';
      }
      q(box, "s4-chips").innerHTML = h;
    }
    function results(box) {
      var qq = norm(q(box, "s4-q").value), sg = q(box, "s4-s").value, i, x, toks = qq ? qq.split(" ") : [];
      var L = q(box, "s4-list");
      if (!qq && !sg) { L.innerHTML = '<div class="s4-note">' + TT("start") + "</div>"; return; }
      var out = find(data, box, qq, sg);
      if (!out.length) { L.innerHTML = '<div class="s4-note">' + TT("none") + "</div>"; return; }
      var h = '<div class="s4-note">' + TT("found") + ": " + out.length + "</div>", n = Math.min(out.length, shown[box]);
      for (i = 0; i < n; i++) {
        x = out[i]; var m = mgName(x.mg), al = altHit(x, toks), kd = "", j;
        for (j = 0; j < x.kod.length; j++) kd += " · " + esc(x.kod[j][0]) + " " + esc(x.kod[j][1]);
        h += '<button type="button" class="s4-it" data-c="' + esc(x.c) + '">' + NM(x.h, x.e) +
          (al ? '<span class="s4-m">' + TT("alt") + ": " + NM(al.h, al.e) + "</span>" : "") +
          '<span class="s4-m">' + TT("num") + " " + esc(x.c) + " · <span>" + esc(m[0]) + "</span>" + kd + "</span></button>" +
          (x.slug ? '<div class="s4-m" style="margin:-2px 0 4px 8px"><a href="' + (/^hi/i.test(document.documentElement.lang || "hi") ? "" : "/en") + '/udyam/' + esc(x.slug) + '.html" target="_blank" rel="noopener">' + TT("about") + " ↗</a></div>" : "");
      }
      if (out.length > n) h += '<button type="button" class="s4-more">' + TT("more") + "</button>";
      L.innerHTML = h;
    }
    function add(box, it) {
      if (b[box].indexOf(it) > -1) { say(box, "e_dup"); return false; }
      if (b[box].length >= MAX_ITEMS) { say(box, "e_max"); return false; }
      b[box].push(it); say(box, ""); chips(box); emit(); return true;
    }
    BOXES.forEach(function (box) {
      var qi = q(box, "s4-q"), si = q(box, "s4-s");
      qi.addEventListener("input", function () { shown[box] = 50; results(box); });
      si.addEventListener("change", function () { touched[box] = true; shown[box] = 50; results(box); });
      q(box, "s4-list").addEventListener("click", function (ev) {
        var t = ev.target; while (t && t !== this && !(t.getAttribute && (t.getAttribute("data-c") || t.className === "s4-more"))) t = t.parentNode;
        if (!t || t === this) return;
        if (t.className === "s4-more") { shown[box] += 50; results(box); return; }
        add(box, t.getAttribute("data-c"));
      });
      q(box, "s4-chips").addEventListener("click", function (ev) {
        var t = ev.target; if (!t || !t.getAttribute || t.getAttribute("data-rm") === null) return;
        b[box].splice(parseInt(t.getAttribute("data-rm"), 10), 1); say(box, ""); chips(box); emit();
      });
      q(box, "s4-add").addEventListener("click", function () {
        var inp = q(box, "s4-nn"), v = cleanNew(inp.value), k;
        if (!v) return;
        for (k = 0; k < b[box].length; k++) if (b[box][k].charAt(0) === "+") { say(box, "e_one"); return; }
        var e = newErr(v); if (e) { say(box, e); return; }
        if (add(box, "+" + v)) inp.value = "";
      });
      results(box);
    });
    /* भाषा बदलने पर पाठ, placeholder और aria-label पैनल का भाषा-इंजन ख़ुद बदलता है (MutationObserver) */
    return {
      value: current,
      /* ऊपर का «सेक्टर» खाना बदले: जिन डिब्बों का सेक्टर आवेदक ने ख़ुद नहीं चुना, वे उसी सेक्टर पर */
      setSector: function (v) { var s = okMg(v) ? String(v) : ""; if (s === sector) return; sector = s; BOXES.forEach(function (box) { if (touched[box]) return; q(box, "s4-s").value = s; shown[box] = 50; results(box); }); },
      setMinor: function (m) {
        m = !!m; if (m === minor) return; minor = m;
        el.querySelector(".s4-minor").style.display = m ? "" : "none";
        ["ls", "lv"].forEach(function (box) { el.querySelector('.s4-box[data-box="' + box + '"]').style.display = m ? "none" : ""; if (m) { b[box] = []; chips(box); } });
        emit();
      }
    };
  }
  /* roles.js के खाने के लिए जगह: डिब्बे बनने तक "सूची लाई जा रही है" */
  function mountWhenReady(el, opt) {
    el.innerHTML = '<div class="s4-note">' + TT("loading") + "</div>";
    var ctl = null, pend = { sector: opt && opt.sector, minor: null };
    load(function (ok) {
      if (!ok) { el.innerHTML = '<div class="s4-err">' + TT("loadfail") + "</div>"; return; }
      opt = opt || {}; opt.sector = pend.sector; ctl = mount(el, opt); if (pend.minor !== null) ctl.setMinor(pend.minor);
    });
    return {
      value: function () { return ctl ? ctl.value() : ""; },
      setSector: function (v) { if (ctl) ctl.setSector(v); else pend.sector = v; },
      setMinor: function (m) { if (ctl) ctl.setMinor(m); else pend.minor = !!m; }
    };
  }
  root.ACS_SUCHI4 = { VER: VER, HEAD: HEAD, BOXES: BOXES, MAX_ITEMS: MAX_ITEMS, MAX_LEN: MAX_LEN, MAX_NEW: MAX_NEW, T: T,
    parse: parse, encode: encode, validate: validate, reviewHtml: reviewHtml, load: load, mount: mount, mountWhenReady: mountWhenReady, fits: fits, norm: norm, find: find, altHit: altHit };
})(typeof window !== "undefined" ? window : this);
