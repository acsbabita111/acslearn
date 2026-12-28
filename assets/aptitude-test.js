/* /assets/aptitude-test.js : v2.3 (14-Nov-2026, खेप 5-क): चित्र (SVG) के भीतर लिखा हिंदी अक्षर अब दूसरी भाषा के पन्ने पर उस भाषा के अक्षर में दिखता है
   (तालिका का "@art:…" जोड़, जो पूरी परीक्षा का इंजन पहले से लगाता है)। पहले झलक के एक चित्र में "क" हर भाषा के पन्ने पर हिंदी में ही दिखता था। हिंदी पन्ने पर कुछ नहीं बदला।
   v2.1 (13-Nov-2026)
   Founder के 13-Nov-2026 के नियम: झलक के 24 प्रश्न अब 48 के नमूना-सेट में से हर बार बेतरतीब चुने जाते हैं,
   और चुनाव ऐसा होता है कि 24 में से कोई सेक्टर न छूटे। login किए हुए व्यक्ति को झलक नहीं दिखती। */
/* v3.1 (28-Dec-2026, Founder 16:42 और 16:55): दीदी की बातचीत (assets/apt-baat.js): शुरुआत, शाबाशी, अंत और खाता, सब एक-एक बात के पर्दे।
   पुराना द्वार-कार्ड, "जवाब कैसे देना है" वाला पर्दा और अंत का भरा हुआ पन्ना हट गए। जवाब और गिनती वही। */
/* ============================================================
   /assets/aptitude-test.js — v3.0 (अभिरुचि-टेस्ट इंजन · वॉर्म-अप टेस्ट 24 प्रश्न)
   v3.0 · 23-Dec-2026 (Founder 18:12 और 20:46): प्रश्न का पर्दा और आवाज़ साझा फ़ाइल assets/apt-ui.js से; पहले एक पन्ना "जवाब कैसे देना है"; जवाब
     दबाते ही अगला प्रश्न। जवाब की गिनती और फ़ोन में रखने का तरीक़ा नहीं बदला।
   v2.5 · 22-Dec-2026 (website zip V3; ChatGPT संयुक्त ऑडिट 22-Dec, UDV2-04 और UDV2-07): अंत के पन्ने पर फीस की पंक्ति तारीख़ से
     (26 जनवरी 2027 से पहले: करियर रिपोर्ट मुफ़्त; उसके बाद: सक्रिय गोल्डन बैज और ₹125), शब्द "करियर रिपोर्ट"; सबसे पहले बटन
     "फुल टेस्ट शुरू करें" (इसी पन्ने का हिस्सा #apt-full); आख़िरी प्रश्न का बटन "वॉर्म-अप पूरा करें"; "950" वाला बटन अब बिना संख्या।
   v2.4 · 22-Dec-2026 (Founder 05:02): अंत में सेक्टर की सूची और अंक नहीं; सिर्फ़ "वॉर्म-अप टेस्ट पूरा हुआ" का पन्ना।
   v2.1 · 09-Nov-2026: H1 strings-table — दिखने वाली हर UI-पंक्ति अब
   /assets/apt_strings.js (hi मास्टर) से S() द्वारा; दूसरी भाषा = overlay
   (window.APT_LANG + /assets/apt_<कोड>.js: APT_STR.<कोड> UI + APT_TR
   प्रश्न/कथा/MG-नाम)। हिंदी-रास्ते का render-व्यवहार byte-हूबहू वही
   (A/B runtime-प्रमाण dev_anuvad_runtime_check.js)। अपवाद: फ़ाइल-न-खुलने
   वाला error-संदेश जान-बूझकर hardcoded (वह ख़ुद फ़ाइल पर टिक नहीं सकता)।
   v2.0 · 08-Nov-2026: app-mode (O*NET-शैली) — टेस्ट पूरे पर्दे पर।
   v1.4 · 22-Jul-2026: बैज-निशान (acs_apt_gate_v1) सक्रिय → झलक छिपे, सिर्फ़
   सूचना-पंक्ति दिखे — बैज वाला सीधे पूरा टेस्ट दे (Jio-नियम v3.7)।
   v1.3 · 20-Jul-2026: ↩ अब सीधे उसी dashboard-घर पर लौटाता है जहाँ से आए
   (आने वाले पन्ने का पता याद रखता है — दोबारा login कभी नहीं)।
   v1.2 · 20-Jul-2026: (1) हर क़दम पर '↩ Dashboard' वापसी-कड़ी; (2) प्रश्न-पाठ
   पहले, चित्र उसके नीचे (पढ़ने का सहज क्रम) — Founder-screenshot से।
   v1.1 · 20-Jul-2026: scroll-सुधार — जवाब दबाने पर पन्ना अपनी जगह रहे;
   सिर्फ़ प्रश्न बदलने पर टेस्ट-डिब्बे के ऊपर आए (पन्ने के ऊपर नहीं)।
   ------------------------------------------------------------
   - स्रोत-data: APT_DATA (प्रश्न) + APT_ART (चित्र) + MG_NAMES (समूह-नाम)।
   - device-local नियम: जवाब व नतीजा सिर्फ़ इसी फ़ोन में (localStorage) —
     server पर कुछ नहीं जाता (DPDP-सुरक्षित, ख़र्च शून्य)।
   - गिनती पूरा गणित — AI नहीं (v3.8 लोहे का नियम)।
   - ES5 ही (पुराने Android-8 फ़ोन पर भी चले)।
   ============================================================ */
(function () {
  "use strict";
  var KEY = "acs_apt_v1";

  /* ---- v2.1 भाषा-परत: hi मास्टर apt_strings.js से; overlay apt_<कोड>.js से ---- */
  var LANG = (typeof window.APT_LANG === "string" && window.APT_LANG) ? window.APT_LANG : "hi";
  var STRH = (window.APT_STR && window.APT_STR.hi) || null;
  var STRL = (window.APT_STR && window.APT_STR[LANG]) || STRH;
  var TR = (window.APT_TR && window.APT_TR.lang === LANG) ? window.APT_TR : null;
  function S(k) {
    if (STRL && STRL[k] != null) return STRL[k];
    if (STRH && STRH[k] != null) return STRH[k];
    return "";
  }
  function qTxt(q)      { var t = TR && TR.q && TR.q[q.id]; return (t && t.text) ? t.text : q.text; }
  function optTxt(q, i) { var t = TR && TR.q && TR.q[q.id]; return (t && t.opts && t.opts[i] != null) ? t.opts[i] : q.opts[i].label; }
  function kTitle(k)    { var t = TR && TR.k && TR.k[k.id]; return (t && t.title) ? t.title : k.title; }
  function kText(k)     { var t = TR && TR.k && TR.k[k.id]; return (t && t.text) ? t.text : k.text; }
  function mgN(m)       { return (TR && TR.mg && TR.mg[m]) ? TR.mg[m] : MG[m].n; }

  /* बैज वालों को झलक नहीं — सीधे पूरा टेस्ट (Jio-नियम v3.7 · 22-Jul-2026) */

  /* ---- वापसी-पता: जिस dashboard-घर से आए, ठीक वहीं लौटें (re-login नहीं) ---- */
  var BACK = "/dashboard/";
  (function () {
    var b = null;
    try {
      var m = /[?&]back=([^&]+)/.exec(location.search);
      if (m) { var q = decodeURIComponent(m[1]); if (q.indexOf("/dashboard/") === 0) b = q; }
    } catch (e) {}
    if (!b) {
      try {
        var r = document.referrer;
        if (r) {
          var a = document.createElement("a"); a.href = r;
          if (a.hostname === location.hostname && a.pathname.indexOf("/dashboard/") === 0 && a.pathname.length > 11) b = a.pathname;
        }
      } catch (e) {}
    }
    try {
      if (b) sessionStorage.setItem("acs_apt_back", b);
      else b = sessionStorage.getItem("acs_apt_back");
    } catch (e) {}
    if (b) BACK = b;
  })();
  var FACES = ["😖", "🙁", "😐", "🙂", "😍"];
  var FACE_TXT = S("faces") || [];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  var D = window.APT_DATA, ART = window.APT_ART, MG = window.MG_NAMES;
  var box = $("apt-box"), UI = window.ACS_APT_UI, BT = window.ACS_APT_BAAT;
  if (!box) return;
  if (!D || !ART || !MG || !STRH || !UI) {
    box.innerHTML = '<div class="apt-note">⚠️ टेस्ट की फ़ाइलें नहीं खुल पाईं। पन्ना दोबारा खोलें या बाद में आएँ।</div>';
    return;
  }

  /* ---- प्रवाह: 10 प्रश्न → कथा → 10 प्रश्न → कथा → 4 प्रश्न ---- */
  /* ---- बहाव: चुने हुए 24 प्रश्न + प्रश्न 10 और 20 के बाद कथा-विराम ---- */
  var flow = [], TOTAL_Q = 0;
  function mgOf(q) {
    var m = {};
    (q.mg || []).forEach(function (x) { m[x] = 1; });
    (q.opts || []).forEach(function (o) { (o.mg || []).forEach(function (x) { m[x] = 1; }); });
    return Object.keys(m).map(Number);
  }
  function mix(a) { var i, j, t; for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* 48 में से 24: पहले वे प्रश्न जो बचे हुए सेक्टरों को सबसे ज़्यादा ढकें, फिर बेतरतीब भराई */
  function pick24() {
    var left = mix(D.questions.slice()), need = {}, out = [], m, i;
    for (m = 1; m <= 24; m++) need[m] = 1;
    while (out.length < 24 && left.length) {
      var best = 0, bi = -1;
      for (i = 0; i < left.length; i++) {
        var c = mgOf(left[i]).filter(function (x) { return need[x]; }).length;
        if (c > best) { best = c; bi = i; }
      }
      if (bi < 0) break;
      var q = left.splice(bi, 1)[0]; out.push(q);
      mgOf(q).forEach(function (x) { delete need[x]; });
    }
    while (out.length < 24 && left.length) out.push(left.shift());
    out = mix(out);
    /* (28-Dec-2026) पहला प्रश्न सबसे आसान: दो बड़े चित्रों में से एक */
    for (i = 0; i < out.length; i++) if (out[i].type === "pair") { out.unshift(out.splice(i, 1)[0]); break; }
    return out.map(function (q) { return q.id; });
  }
  function buildFlow(ids) {
    var map = {}, i, n = 0;
    D.questions.forEach(function (q) { map[q.id] = q; });
    flow = [];
    for (i = 0; i < ids.length; i++) {
      if (!map[ids[i]]) continue;
      flow.push({ kind: "q", q: map[ids[i]] }); n++;
      if (n === 10 && D.stories[0]) flow.push({ kind: "k", k: D.stories[0] });
      if (n === 20 && D.stories[1]) flow.push({ kind: "k", k: D.stories[1] });
    }
    TOTAL_Q = n;
  }
  function idsOK(ids) {
    var map = {}; D.questions.forEach(function (q) { map[q.id] = 1; });
    return !!(ids && ids.length === 24 && ids.every(function (id) { return map[id]; }));
  }

  /* ---- स्थिति: सिर्फ़ इसी फ़ोन में ---- */
  function loadState() {
    try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.ans) return s; } catch (e) {}
    return { pos: 0, ans: {}, done: false, started: 0 };
  }
  function saveState() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  var ST = loadState();

  function qIndexAt(pos) { var n = 0, i; for (i = 0; i <= pos && i < flow.length; i++) if (flow[i].kind === "q") n++; return n; }
  /* पुरानी अधूरी झलक (पहले 24 वाली) वहीं से चलती है; नई झलक के लिए नया चुनाव */
  if (!idsOK(ST.ids)) {
    var _old = (ST.pos > 0 || ST.done || (ST.ans && Object.keys(ST.ans).length > 0));
    ST.ids = _old ? D.questions.slice(0, 24).map(function (q) { return q.id; }) : pick24();
    saveState();
  }
  buildFlow(ST.ids);

  /* v2.3: चित्र के भीतर का हिंदी पाठ → इस भाषा का जोड़ (window.APT_SX[भाषा]["@art:पाठ"]); जोड़ न हो तो ख़ाली (हिंदी कभी न रिसे)। apt-session.js के AX() जैसा ही। */
  function AX(svg) {
    if (LANG === "hi" || !svg) return svg;
    var SX = window.APT_SX && window.APT_SX[LANG];
    return String(svg).replace(/>([^<]*[\u0900-\u097F][^<]*)</g, function (all, t) { var k = t.replace(/^\s+|\s+$/g, ""); return ">" + ((SX && SX["@art:" + k]) || "") + "<"; });
  }
  function art(id, cls) {
    if (ART[id]) return '<div class="' + (cls || "apt-img") + '">' + AX(ART[id]) + "</div>";
    return '<div class="apt-note">' + S("imgFail") + '</div>';
  }

  /* ---- v2.0 app-mode (O*NET-शैली): टेस्ट पूरे पर्दे पर ---- */
  function appOn() { try { document.body.classList.add("apt-app"); box.classList.add("apt-live"); } catch (e) {} }
  function appOff() {
    try {
      UI.stop(); UI.plain(box);
      box.classList.remove("apt-live");
      if (!document.querySelector(".apt-live")) document.body.classList.remove("apt-app");
    } catch (e) {}
  }
  /* ---- द्वार-कार्ड: टेस्ट बटन दबाने पर ही पर्दा खुले ---- */
  function renderGate() {
    appOff();
    var n = 0, k; for (k in ST.ans) if (Object.prototype.hasOwnProperty.call(ST.ans, k)) n++;
    BT.gate(box, n, qIndexAt(ST.pos), function () { ST.started = Date.now(); saveState(); appOn(); render(); });
  }

  /* ---- नज़र टेस्ट-डिब्बे पर लाना (पन्ने के ऊपर नहीं) ---- */
  function focusBox() {
    if (document.body && document.body.classList && document.body.classList.contains("apt-app")) { box.scrollTop = 0; return; }
    try { box.scrollIntoView(true); } catch (e) { window.scrollTo(0, 0); }
  }

  /* ---- एक क़दम दिखाना (keep=true: जगह न बदले — जवाब-दबाव पर) ---- */
  function render(keep) {
    if (ST.done) { renderResult(); return; }
    if (ST.pos >= flow.length) { finish(); return; }
    appOn();
    var step = flow[ST.pos], qn = qIndexAt(ST.pos), html;
    var base = { count: qn + " / " + TOTAL_Q, pct: (qn - 1) * 100 / TOTAL_Q, closeId: "apt-close", closeText: S("btnClose"), prev: ST.pos > 0 ? { id: "apt-back", text: S("btnBack") } : null };
    if (step.kind === "k") {
      var k = step.k;
      base.img = AX(ART[k.img]) || ""; base.title = kTitle(k); base.text = kText(k); base.next = { id: "apt-next", text: S("btnNext") };
      UI.screen(box, UI.story(base)); UI.say([{ t: base.title }, { t: base.text }]);
      wireNav(); wireClose(); return;
    }
    var q = step.q, o = view(q, base);
    html = UI.question(o);
    UI.screen(box, html);
    if (window.APT_PHOTO_PRE) for (var pn = 1; pn < 4; pn++) { var nx = flow[ST.pos + pn]; if (nx) window.APT_PHOTO_PRE(nx.kind === "k" ? nx.k : nx.q); }
    if (!keep || q.type === "pick") UI.say(UI.speech(o));
    wireQ(q); wireNav(); wireClose();
  }
  /* प्रश्न को साझा पर्दे (assets/apt-ui.js) के रूप में: जवाब की गिनती वही पुरानी (scale: 0/2/4 = पसंद नहीं / पता नहीं / पसंद है) */
  var SV = { 0: -5, 2: 0, 4: 5 };
  function view(q, o) {
    var a = ST.ans[q.id] || {}, i;
    o.type = q.type; o.text = qTxt(q); o.img = q.img && ART[q.img] ? AX(ART[q.img]) : "";
    o.opts = []; for (i = 0; q.opts && i < q.opts.length; i++) o.opts.push({ t: optTxt(q, i), img: q.opts[i].img && ART[q.opts[i].img] ? AX(ART[q.opts[i].img]) : "" });
    o.a = q.type === "scale" ? { s: a.v == null ? null : SV[a.v] } : { v: a.v, first: a.first == null ? undefined : a.first, last: a.last == null ? undefined : a.last };
    o.next = answered(q) ? { id: "apt-next", go: 1, text: ST.pos >= flow.length - 1 ? S("btnFinish") : S("btnNext") } : null;
    return o;
  }
  function wireClose() { var x = $("apt-close"); if (x) x.onclick = function () { appOff(); renderGate(); }; }
  function answered(q) {
    var a = ST.ans[q.id];
    if (!a) return false;
    if (q.type === "pick") return a.first != null && a.last != null;
    return a.v != null;
  }
  function goNext() {
    /* (28-Dec-2026) 1, 6, 12, 18, 23 जवाब पर एक बार दीदी की शाबाशी */
    var s = flow[ST.pos], n = qIndexAt(ST.pos), sn = ST.seen || {};
    if (s && s.kind === "q" && ST.pos < flow.length - 1 && !sn[n] && BT.has(n)) { sn[n] = 1; ST.seen = sn; saveState(); BT.sab(n, step2); } else step2();
  }
  function step2() { ST.pos++; if (ST.pos >= flow.length) finish(); else { saveState(); render(); } }
  function wireNav() {
    var b = $("apt-back"), n = $("apt-next");
    if (b) b.onclick = function () { ST.pos--; saveState(); render(); };
    if (n) n.onclick = goNext;
  }
  /* जवाब दबाते ही निशान दिखता है और अगला प्रश्न अपने-आप आता है (कम पढ़े आदमी को "अगला" ढूँढना न पड़े)। ग़लती हो तो "पिछला"। */
  function wireQ(q) {
    var i, els = box.querySelectorAll(q.type === "scale" ? ".aq-b[data-s]" : ".aq-o");
    for (i = 0; i < els.length; i++) els[i].onclick = function () {
      var el = this;
      if (q.type === "scale") { ST.ans[q.id] = { v: { "-5": 0, "0": 2, "5": 4 }[el.getAttribute("data-s")] }; saveState(); UI.press(el, goNext); return; }
      var idx = parseInt(el.getAttribute("data-i"), 10);
      if (q.type !== "pick") { ST.ans[q.id] = { v: idx }; saveState(); UI.press(el, goNext); return; }
      var a = ST.ans[q.id] || { first: null, last: null };
      if (a.first == null || a.last != null) a = { first: idx, last: null };
      else if (idx === a.first) a = { first: null, last: null };
      else a.last = idx;
      ST.ans[q.id] = a; saveState(); render(true);
      if (a.last != null) UI.press(box.querySelector('.aq-o[data-i="' + idx + '"]'), goNext);
    };
  }

  /* (v2.4, 22-Dec-2026) यहाँ पहले सेक्टर के अंक गिने जाते थे (compute)। वॉर्म-अप टेस्ट अब सिर्फ़ अभ्यास है: कोई गिनती नहीं होती। */
  function finish() {
    appOff();
    ST.done = true; ST.doneAt = new Date().toLocaleDateString(S("dateLocale") || "hi-IN");
    saveState(); renderResult();
  }

  /* अंत: एक ही बात, एक ही बटन (assets/apt-baat.js)। वॉर्म-अप का नतीजा नहीं बनता; फीस की बात नीचे "और जानना है?" में है। */
  function renderResult() {
    appOff();
    BT.pul(box, function () {
      ST = { pos: 0, ans: {}, done: false, started: Date.now(), ids: pick24() };
      buildFlow(ST.ids);
      saveState(); appOn(); render();
    });
  }

  /* ---- शुरुआत: नतीजा बना हो तो वही; वरना द्वार-कार्ड (v2.0) ---- */
  var LI = false; try { LI = localStorage.getItem("acs_apt_li") === "1"; } catch (e) {}
  function full() { if (!LI && location.hash === "#apt-full") { appOff(); BT.khata(box); return true; } return false; }
  function shuru() { if (!full()) { if (ST.done) renderResult(); else renderGate(); } }
  if (!LI) shuru();
  window.addEventListener("hashchange", full);

  /* ---- login किए हुए व्यक्ति को झलक नहीं दिखती (apt-pay.js login की हालत बताता है) ---- */
  function showPreview(on) {
    try {
      BT.andar(!on);
      var ids = ["apt-jhalak-sec", "apt-dummy-notice"], i, el;
      for (i = 0; i < ids.length; i++) { el = $(ids[i]); if (el && el.style) el.style.display = on ? "" : "none"; }
      if (box.style) box.style.display = on ? "" : "none";
      if (!on) appOff();
      var a = document.querySelectorAll ? document.querySelectorAll('a[href="#apt-start"]') : [];
      for (i = 0; i < a.length; i++) a[i].style.display = on ? "" : "none";
    } catch (e) {}
  }
  window.ACS_APT_PREVIEW = { hide: function () { LI = true; showPreview(false); }, show: function () { if (window.ACS_APT_FULL_ON) return; var w = LI; LI = false; showPreview(true); if (w) shuru(); } };
  if (LI) showPreview(false);
})();
