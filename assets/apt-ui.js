/* /assets/apt-ui.js : v1.1 (24-Dec-2026: फ़ोटो जैसे चित्र, न खुलें तो रेखा-चित्र) · v1.0 (23-Dec-2026, Founder: "प्रश्न पूरे स्क्रीन पर फैले, जगह फिक्स हो, अक्षर बड़े हों, प्रश्न आते ही आवाज़ सुनाई दे")
   करियर टेस्ट के प्रश्न का एक ही पर्दा, जो वॉर्म-अप टेस्ट (aptitude-test.js) और फुल टेस्ट (apt-session.js) दोनों में लगता है।
   यह फ़ाइल सिर्फ़ दिखाती और बोलती है। जवाब, गिनती, समय और server की कोई बात यहाँ नहीं है।
   - हर प्रश्न का ढाँचा एक जैसा: ऊपर पट्टी, प्रश्न का डिब्बा, चित्र, जवाब के बटन, नीचे पट्टी। नाप पर्दे से तय होती है, प्रश्न की लंबाई से नहीं।
   - अक्षर डिब्बे में समाने वाले सबसे बड़े आकार में आते हैं।
   - प्रश्न आते ही फ़ोन की अपनी आवाज़ उसे पढ़ती है। भाषा की आवाज़ फ़ोन में न हो तो साफ़ लिखा आता है; दूसरी भाषा की आवाज़ नहीं लगाई जाती।
   - ES5 ही (पुराने Android-8 फ़ोन पर भी चले)। */
(function () {
  "use strict";
  if (window.ACS_APT_UI) return;
  var LANG = (typeof window.APT_LANG === "string" && window.APT_LANG) ? window.APT_LANG : "hi";
  var TTS = { hi: "hi-IN", en: "en-IN", bn: "bn-IN", gu: "gu-IN", kn: "kn-IN", ml: "ml-IN", mr: "mr-IN", ne: "ne-NP", or: "or-IN", pa: "pa-IN", ta: "ta-IN", te: "te-IN", ur: "ur-IN", as: "as-IN", zh: "zh-CN", es: "es-ES", ar: "ar-SA", fr: "fr-FR", pt: "pt-BR", ru: "ru-RU", id: "id-ID", de: "de-DE", ja: "ja-JP", sd: "sd-IN", fa: "fa-IR", he: "he-IL", ps: "ps-AF", si: "si-LK", ms: "ms-MY", tr: "tr-TR", az: "az-AZ", kk: "kk-KZ", uz: "uz-UZ", vi: "vi-VN", tl: "fil-PH", sw: "sw-KE", ha: "ha-NG", so: "so-SO", yo: "yo-NG", zu: "zu-ZA", am: "am-ET", ko: "ko-KR", th: "th-TH", km: "km-KH", my: "my-MM", mai: "mai-IN", sa: "sa-IN", gom: "kok-IN", doi: "doi-IN", ks: "ks-IN", mni: "mni-IN", brx: "brx-IN", sat: "sat-IN" }[LANG] || LANG;
  function S(k) { var T = window.APT_STR || {}; return (T[LANG] && T[LANG][k] != null) ? T[LANG][k] : ((T.hi && T.hi[k] != null) ? T.hi[k] : ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* पर्दे पर लंबी रेखा की जगह ":" (Founder का विराम-नियम); भंडार का पाठ नहीं बदलता */
  function show(t) { return esc(String(t == null ? "" : t).replace(/\s*[\u2013\u2014]\s*/g, ": ")); }

  /* ---------- आवाज़ ---------- */
  var SY = ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) ? window.speechSynthesis : null;
  var GEN = 0, last = null, keep = [];
  function norm(l) { return String(l || "").replace("_", "-").toLowerCase(); }
  function voices() { try { return (SY && SY.getVoices()) || []; } catch (e) { return []; } }
  function voice() {
    var v = voices(), b = norm(TTS).split("-")[0], i, two = null;
    for (i = 0; i < v.length; i++) { if (norm(v[i].lang) === norm(TTS)) return v[i]; if (!two && norm(v[i].lang).split("-")[0] === b) two = v[i]; }
    return two;
  }
  /* "no" = पक्का पता है कि इस भाषा की आवाज़ नहीं है (सूची आ चुकी है और भाषा उसमें नहीं) */
  function state() { if (!SY) return "no"; return voices().length ? (voice() ? "yes" : "no") : "?"; }
  if (SY) { try { SY.getVoices(); if (SY.addEventListener) SY.addEventListener("voiceschanged", function () { paintVoice(); }); } catch (e) {} }
  /* बोलने लायक़ पाठ: चिह्न और इमोजी हटते हैं, शब्द वही रहते हैं */
  function clean(t) {
    t = String(t == null ? "" : t); if (LANG !== "en") t = t.replace(/\s*\([^()]*[A-Za-z][^()]*\)/g, " ");   /* कोष्ठक का English नाम दिखता है, बोला नहीं जाता */
    return t.replace(/<[^>]+>/g, " ").replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, " ").replace(/[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200D]/g, " ")
      .replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(/["\u201C\u201D'\u2018\u2019]/g, "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
  }
  function each(sel, f) { var a = document.querySelectorAll(sel), i; for (i = 0; i < a.length; i++) f(a[i]); }
  function quiet() { each(".aq-say", function (x) { x.classList.remove("aq-say"); }); each(".aq-ear", function (x) { x.classList.remove("on"); }); }
  function stop() { GEN++; try { if (SY) SY.cancel(); } catch (e) {} quiet(); }
  /* parts = [{t: पाठ, el: बोलते समय चमकने वाला डिब्बा (selector)}] */
  function say(parts) {
    last = parts; stop();
    if (!SY || state() === "no") { paintVoice(); return; }
    var my = GEN, i = 0, vo = voice(); keep = [];
    parts = parts.filter(function (p) { return p && clean(p.t); });
    function next() {
      if (my !== GEN) return;
      quiet();
      if (i >= parts.length) return;
      var p = parts[i++], u = new SpeechSynthesisUtterance(clean(p.t)); keep.push(u);
      u.lang = TTS; if (vo) u.voice = vo; u.rate = 0.88; u.volume = 1;
      u.onend = next; u.onerror = function (e) { var er = e && e.error; if (er === "language-unavailable" || er === "voice-unavailable") { noVo = 1; paintVoice(); return; } if (er !== "canceled" && er !== "interrupted") next(); };
      if (p.el) each(p.el, function (x) { x.classList.add("aq-say"); });
      each(".aq-ear", function (x) { x.classList.add("on"); });
      SY.speak(u);
    }
    setTimeout(next, 60);   /* cancel के ठीक बाद speak को कुछ फ़ोन निगल जाते हैं */
  }
  var noVo = 0;
  function paintVoice() { each(".aq-novoice", function (x) { x.style.display = (noVo || state() === "no") ? "" : "none"; }); }
  function again() { if (last) say(last); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });
  window.addEventListener("pagehide", stop);
  document.addEventListener("click", function (e) { var t = e.target; while (t && t !== document) { if (t.classList && t.classList.contains("aq-ear")) { again(); return; } t = t.parentNode; } });

  /* ---------- अक्षर: डिब्बे में समाने वाला सबसे बड़ा आकार ---------- */
  function fitOne(x) {
    var hi = Number(x.getAttribute("data-max")) || 60, lo = Number(x.getAttribute("data-min")) || 18, b = x.parentNode, m;
    function ok(n) { x.style.fontSize = n + "px"; return x.scrollHeight <= b.clientHeight + 1 && x.scrollWidth <= b.clientWidth + 1; }
    if (!b || !b.clientHeight) return;
    if (ok(hi)) return;
    while (hi - lo > 1) { m = Math.floor((hi + lo) / 2); if (ok(m)) lo = m; else hi = m; }
    ok(lo);
  }
  /* एक पर्दे के सब जवाब एक ही आकार में */
  function fit() {
    each(".aq-opts", function (x) { x.classList.remove("aq-tall"); });
    each(".aq-fit", fitOne);
    /* लंबे शब्दों वाली भाषा (तमिल, मलयालम, तेलुगु): जवाब 19px से छोटा पड़े तो बटन वही रहता है, उसके भीतर चित्र थोड़ा छोटा और अक्षर की जगह बड़ी */
    var small = 0; each(".aq-lab.aq-fit", function (x) { if ((parseFloat(x.style.fontSize) || 0) < 19) small = 1; });
    if (small) { each(".aq-opts", function (x) { x.classList.add("aq-tall"); }); each(".aq-lab.aq-fit", fitOne); }
    var m = 999; each(".aq-lab.aq-fit", function (x) { m = Math.min(m, parseFloat(x.style.fontSize) || 999); });
    if (m < 999) each(".aq-lab.aq-fit", function (x) { x.style.fontSize = m + "px"; });
  }
  var rz = null;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(fit, 120); });
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); } catch (e) {}

  /* ---------- पर्दा ---------- */
  function ico(p) { return '<svg viewBox="0 0 48 48" aria-hidden="true">' + p + "</svg>"; }
  var EAR = ico('<path d="M8 18h8l11-9v30l-11-9H8z" fill="currentColor"/><path d="M32 17c4 4 4 10 0 14M36 12c7 7 7 17 0 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>');
  var THUMB = '<path d="M7 21h8v20H7zM18 39V22l8-16c4 0 6 3 5 7l-2 6h11c3 0 4 2 4 4l-4 14c-1 2-2 3-4 3H22c-2 0-4-1-4-1z" fill="currentColor"/>';
  var ICO = { yes: ico(THUMB), no: ico('<g transform="rotate(180 24 24)">' + THUMB + "</g>"), dk: ico('<path d="M15 17c0-6 4-10 10-10s10 4 10 9c0 7-9 8-9 15" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="26" cy="40" r="4" fill="currentColor"/>') };
  function top(o) {
    return '<div class="aq-top"><button type="button" class="aq-x" id="' + o.closeId + '" aria-label="' + esc(o.closeText) + '">✕</button>' +
      '<div class="aq-pr"><div class="aq-num"><span dir="ltr">' + esc(o.count) + "</span>" + (o.clock ? '<span id="apt-clock" dir="ltr">' + esc(o.clock) + "</span>" : "") + '</div><div class="aq-bar"><i style="width:' + Math.max(2, Math.min(100, Math.round(o.pct))) + '%"></i></div></div>' +
      '<button type="button" class="aq-ear" aria-label="' + esc(S("listen")) + '">' + EAR + "</button></div>";
  }
  function note() { return '<div class="aq-novoice" style="display:none">' + esc(S("noVoice")) + "</div>"; }
  function qbox(t) { return '<div class="aq-q"><span class="didi" aria-hidden="true"></span><div class="aq-bub"><div class="aq-bin"><p class="aq-fit apt-qt" data-min="17" data-max="54">' + show(t) + "</p></div></div></div>";   /* (28-Dec-2026) प्रश्न = दीदी की बात */ }
  /* o = {type, text, img (svg पाठ), opts:[{t, img}], a (जवाब), count, pct, clock, closeId, closeText, prev:{id,text}|null, next:{id,text}|null} */
  function question(o) {
    var a = o.a || {}, h = top(o) + note() + qbox(o.text), i, c;
    if (o.type === "scale") {
      var B = [["no", -5, S("fNo")], ["dk", 0, S("fDk")], ["yes", 5, S("fYes")]];
      h += '<div class="aq-img">' + (o.img || "") + '</div><div class="aq-ans">';
      for (i = 0; i < 3; i++) h += '<button type="button" class="aq-b ' + B[i][0] + (a.s === B[i][1] ? " on" : "") + '" data-s="' + B[i][1] + '">' + ICO[B[i][0]] + '<span class="aq-w">' + esc(B[i][2]) + "</span></button>";
      h += "</div>";
    } else {
      h += '<div class="aq-opts n' + o.opts.length + (o.img ? " wi" : "") + '">' + (o.img ? '<div class="aq-img">' + o.img + "</div>" : "");
      for (i = 0; i < o.opts.length; i++) {
        c = o.type === "pick" ? (a.first === i ? " first" : (a.last === i ? " last" : "")) : (a.v === i ? " on" : "");
        h += '<button type="button" class="aq-o' + c + (o.opts[i].img ? "" : " txt") + '" data-i="' + i + '">' + (o.opts[i].img ? '<span class="aq-pic">' + o.opts[i].img + "</span>" : "") +
          '<span class="aq-lb"><span class="aq-lab aq-fit" data-min="16" data-max="34">' + show(o.opts[i].t) + "</span></span></button>";
      }
      h += "</div>";
    }
    h += '<div class="aq-nav">' + (o.prev ? '<button type="button" class="aq-n" id="' + o.prev.id + '">' + esc(o.prev.text) + "</button>" : "<span></span>") +
      (o.next ? '<button type="button" class="aq-n' + (o.next.go ? " go" : "") + '" id="' + o.next.id + '">' + esc(o.next.text) + "</button>" : "<span></span>") + "</div>";
    return h;
  }
  /* इस प्रश्न पर क्या-क्या बोला जाए */
  function speech(o) {
    var a = o.a || {}, p = [], i;
    if (o.type === "pick" && typeof a.first === "number" && typeof a.last !== "number") return [{ t: o.opts[a.first].t, el: '.aq-o[data-i="' + a.first + '"]' }, { t: S("hint2") }];
    p.push({ t: o.text, el: ".aq-q" });
    if (o.type !== "scale") for (i = 0; i < o.opts.length; i++) p.push({ t: o.opts[i].t, el: '.aq-o[data-i="' + i + '"]' });
    if (o.type === "pick") p.push({ t: S("hint1") });
    return p;
  }
  /* जवाब दबाने पर एक पल निशान दिखे, फिर आगे */
  function press(b, f) { stop(); b.classList.add("on"); try { if (navigator.vibrate) navigator.vibrate(30); } catch (e) {} each(".aq-b,.aq-o", function (x) { x.disabled = true; }); setTimeout(f, 320); }
  /* टेस्ट से पहले: जवाब कैसे देना है (बोलकर) */
  function howTo(o) {
    return top(o) + note() + qbox(S("howHead")) + '<div class="aq-how">' + [["yes", "howYes"], ["no", "howNo"], ["dk", "howDk"]].map(function (x) {
      return '<div class="aq-hr" id="aq-how-' + x[0] + '"><span class="aq-b ' + x[0] + '">' + ICO[x[0]] + "</span><b>" + esc(S(x[1])) + "</b></div>"; }).join("") +
      '</div><div class="aq-nav one"><button type="button" class="aq-n go big" id="' + o.goId + '">' + esc(S("howGo")) + "</button></div>";
  }
  function howSpeech() { return [{ t: S("howHead"), el: ".aq-q" }, { t: S("howYes"), el: "#aq-how-yes" }, { t: S("howNo"), el: "#aq-how-no" }, { t: S("howDk"), el: "#aq-how-dk" }, { t: S("howEnd"), el: ".aq-n.go" }]; }
  /* कहानी: चित्र, शीर्षक और पाठ */
  function story(o) {
    return top(o) + note() + '<div class="aq-st"><div class="aq-img">' + (o.img || "") + '</div><div class="aq-stx"><div class="aq-fit" data-min="16" data-max="40"><b>' + esc(o.title) + "</b><br>" + show(o.text) + "</div></div></div>" +
      '<div class="aq-nav">' + (o.prev ? '<button type="button" class="aq-n" id="' + o.prev.id + '">' + esc(o.prev.text) + "</button>" : "<span></span>") + '<button type="button" class="aq-n go" id="' + o.next.id + '">' + esc(o.next.text) + "</button></div>";
  }
  /* बाक़ी पर्दे (विराम, जमा, नतीजा): लिखी हुई पंक्तियाँ अपने-आप बोली जाती हैं; साथ में "फिर से सुनो" बटन */
  function earBtn() { return '<button type="button" class="aq-ear2 apt-ear2 aq-ear" aria-label="' + esc(S("listen")) + '">' + EAR + "<span>" + esc(S("listen")) + "</span></button>"; }
  function sayBox(box) {
    var a = box.querySelectorAll("p,.aq-hear"), p = [], i, t;
    for (i = 0; i < a.length; i++) { if (a[i].id || a[i].querySelector("p,.aq-hear")) continue; t = clean(a[i].textContent); if (t) p.push({ t: t }); }
    say(p);
  }
  /* फ़ोटो न खुले, या 4 सेकंड में न आए, तो उस पर्दे के सब चित्र रेखा-चित्र बन जाते हैं: एक विकल्प फ़ोटो और दूसरा रेखा-चित्र हो, तो आदमी फ़ोटो की ओर झुकेगा */
  function draw(g) { var a = g.querySelectorAll(".aq-ph"), i; for (i = 0; i < a.length; i++) a[i].classList.add("er"); }
  function group(x) { var g = x; while (g && g !== document && !(g.classList && (g.classList.contains("aq-opts") || g.classList.contains("apt-gimg")))) g = g.parentNode; return g && g !== document ? g : x.parentNode.parentNode; }
  document.addEventListener("error", function (e) { var t = e.target; if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList.contains("aq-ph")) draw(group(t)); }, true);
  var SLOW = null;
  function photos(box) {
    clearTimeout(SLOW);
    SLOW = setTimeout(function () { var a = box.querySelectorAll(".aq-ph img"), i; for (i = 0; i < a.length; i++) if (!(a[i].complete && a[i].naturalWidth)) { draw(group(a[i])); } }, 4000);
  }
  function screen(box, html) { box.classList.add("aq"); box.classList[html.indexOf('class="aq-ans"') > 0 ? "add" : "remove"]("aq-3"); box.innerHTML = html; photos(box); paintVoice(); fit(); }
  function plain(box) { box.classList.remove("aq"); box.classList.remove("aq-3"); }
  window.ACS_APT_UI = { question: question, speech: speech, howTo: howTo, howSpeech: howSpeech, story: story, screen: screen, plain: plain, say: say, sayBox: sayBox, earBtn: earBtn, stop: stop, again: again, press: press, fit: fit, ear: EAR, listen: S("listen"), note: note, state: state };
})();
