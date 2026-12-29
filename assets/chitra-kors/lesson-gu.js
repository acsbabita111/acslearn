

(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var D = window.ACS_DATA;
  if (!D) { $("err").hidden = false; return; }
  var M = D.meta, UNIT = M.unit || "ચિત્ર";
  var MODE = window.ACS_MODE || {}, REVIEW = !!MODE.review, EK = !REVIEW; /* EK: neeche sirf ek button (Founder 29-Dec-2026) */
  var KEY = "acs-" + M.key + (REVIEW ? "-jaanch-" + (MODE.id || "1") : "-pos");

  var LOGO = "/assets/chitra-kors/acs-logo.webp", BASE = window.ACS_BASE || "awaz/";
  var T = [], CATS = [], DUR = {}, S = []; 
  function src(t) { return (window.ACS_IMG && window.ACS_IMG[t.n]) || t.f; }
  function aud(key) { return (window.ACS_AUD && window.ACS_AUD[key]) || BASE + (/^(v-|qintro|done)/.test(key) ? "sab/" : M.awaz + "/") + key + ".mp3"; }
  function curTool() { var x = S[cur]; return x && x.k === "tool" ? x.t : null; }
  var deck = $("deck"), cur = 0, autoOn = false, autoTarget = -1, hold = 0, rl = 0;
  var A = new Audio(), token = 0, raf = 0, playing = null;
  var cine = false, fsWas = false, hideT = 0, swT = 0, toastT = 0;
  var RV = {}; 

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }

  
  function locked() {
    if (!REVIEW) return "";
    var now = Date.now();
    if (MODE.until && now > Date.parse(MODE.until)) return "આ ફાઇલનો સમય પૂરો થઈ ગયો છે.";
    var f = ls(KEY + "-first");
    if (ls(KEY + "-sent")) return "તમારો અભિપ્રાય મોકલાઈ ગયો છે. આભાર.";
    if (f && now - (+f) > (MODE.hours || 3) * 3600000) return "આ ફાઇલ એક વાર જોવાઈ ગઈ છે.";
    if (!f) ls(KEY + "-first", String(now));
    return "";
  }
  var why = locked();
  if (why) {
    document.body.classList.add("review");
    $("vTool").hidden = true; $("ctl").hidden = true; $("lock").hidden = false; $("lockWhy").textContent = why;
    return;
  }
  if (REVIEW) {
    document.body.classList.add("review");
    $("toQuiz").textContent = "અભિપ્રાય મોકલો →";
    document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    try { RV = JSON.parse(ls(KEY + "-marks") || "{}") || {}; } catch (e) { RV = {}; }
  }

  
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function words(s, st) { 
    return s.split(/\s+/).filter(Boolean).map(function (w) { return '<span class="w" data-i="' + (st.i++) + '">' + esc(w) + "</span>"; }).join(" ");
  }
  function arrows(t) { 
    if (!t.tr || !t.tr.length) return "";
    return '<svg class="tr" viewBox="0 0 100 100" aria-hidden="true">' + t.tr.map(function (a) {
      return '<g transform="translate(' + a[0] + " " + a[1] + ") rotate(" + a[2] + ')"><path d="M0 0L-3.5-5.6H-1.4V-' + a[3] + "H1.4V-5.6H3.5Z\"/></g>";
    }).join("") + "</svg>";
  }
  function slideHTML(t) {
    var st = { i: 0 }, b = "";
    if (t.c) b += '<span class="b-chk">' + (REVIEW ? "આ ચિત્રને ધ્યાનથી જુઓ" : "ચિત્ર: મિકેનિકની તપાસ બાકી") + "</span>";
    if (t.d1) b += '<span class="b-day">પહેલા દિવસનું ઓજાર</span>';
    var rv = REVIEW ? '<div class="rv" data-n="' + t.n + '"><button type="button" class="ok" data-v="1">✔ સાચું છે</button><button type="button" class="no" data-v="0">✘ ખોટું છે</button></div>' : "";
    var h = '<article class="card" data-n="' + t.n + '">' +
      '<div class="pic"><img class="ph" loading="lazy" decoding="async" width="640" height="640" draggable="false" src="' + src(t) + '" alt="' + esc(t.hi) + '">' + arrows(t) +
      '<img class="lg" src="' + LOGO + '" alt="" draggable="false"><span class="lgn" aria-hidden="true">' + esc(D.meta.org) + '</span></div>' + rv +
      '<div class="txt">' + (b ? '<div class="badges">' + b + "</div>" : "") +
      '<h2 class="name">' + words(t.hi, st) + "</h2>" +
      (t.en ? '<p class="en">' + esc(t.en) + "</p>" : "") +
      '<p class="kaam">' + words(t.k, st) + "</p>" +
      '<p class="desc">' + words(t.d, st) + "</p>" +
      "</div></article>";
    return '<div class="slide" id="s' + t.n + '">' + h + "</div>";
  }
  function titleHTML(m) {
    return '<div class="slide" id="sTitle"><article class="card titlec">' +
      '<img class="tlogo" src="' + LOGO + '" alt="ACSનો લોગો" draggable="false">' +
      '<div class="tsite">' + esc(m.site) + '</div><div class="torg">' + esc(m.org) + "</div>" +
      '<dl class="tmeta"><div><dt>કોર્સ</dt><dd>' + esc(m.course) + "</dd></div>" +
      (m.intro ? '<div class="big"><dt>શરૂઆતમાં</dt><dd>' + esc(m.lesson) + "</dd></div></dl>" + '<button class="say tbtn" type="button" data-act="start">▶ પરિચય શરૂ કરો</button></article></div>' :
      "<div><dt>પ્રકરણ " + m.chapNo + "</dt><dd>" + esc(m.chap) + "</dd></div>" +
      '<div class="big"><dt>પાઠ ' + m.lessonNo + "</dt><dd>" + esc(m.lesson.replace(/\s*\([^)]*\)/g, "")) + "</dd></div></dl>" +
      '<button class="say tbtn" type="button" data-act="start">▶ પાઠ શરૂ કરો</button></article></div>');
  }
  function endHTML() {
    var q = D.quizCount;
    var b = REVIEW
      ? '<button class="say endbtn" type="button" data-act="finish">અભિપ્રાય મોકલો →</button><button class="sm" type="button" data-act="quiz">' + q + " સવાલ પણ જુઓ</button>"
      : '<button class="say endbtn" type="button" data-act="finish">' + (M.intro ? "▶ પાઠ 1 શરૂ કરો" : q + " સવાલ શરૂ કરો →") + "</button>";
    return '<div class="slide" id="sEnd"><article class="card endc"><img class="tlogo" src="' + LOGO + '" alt="" draggable="false">' +
      '<h2 class="name">બધાં ' + T.length + " " + esc(UNIT) + ' પૂરાં</h2><p class="desc">' + (REVIEW ? "હવે તમારો અભિપ્રાય મોકલો." : M.intro ? "કોર્સ તમારા માટે યોગ્ય લાગે, તો પાઠ 1 થી શરૂ કરો." : "હવે " + q + " સવાલ: સવાલ સાંભળો અને સાચું ચિત્ર દબાવો.") + "</p>" + b + "</article></div>";
  }
  function finish() { if (REVIEW) showSum(); else if (M.intro) location.href = "path-01.html"; else startQuiz(); }

  function init(d) {
    $("say").setAttribute("data-t", $("say").textContent);
    T = d.items; CATS = d.cats; DUR = d.dur || {};
    S = [{ k: "title" }].concat(T.map(function (t) { return { k: "tool", t: t }; })).concat([{ k: "end" }]);
    deck.innerHTML = titleHTML(M) + T.map(slideHTML).join("") + endHTML();
    $("tag").textContent = REVIEW ? "તપાસ માટે" : M.intro ? "પરિચય" : "પાઠ " + M.lessonNo + "";
    $("quizH").textContent = d.quizCount + " સવાલ: સાચું ચિત્ર દબાવો";
    var g = "";
    CATS.forEach(function (c, i) {
      var list = T.filter(function (t) { return t.g === i; });
      g += '<button class="g" type="button" data-first="' + list[0].n + '" data-g="' + i + '"><span>' + esc(c) + "</span><b>" + list.length + " " + esc(UNIT) + "</b></button>";
    });
    if (EK) g += '<button class="g" type="button" data-first="' + (S.length - 1) + '"><span>' + esc($("toQuiz").textContent) + "</span></button>";
    $("groups").innerHTML = g;
    cur = Math.min(S.length - 1, Math.max(0, parseInt(ls(KEY), 10) || 0));
    if (REVIEW) for (var n in RV) paintRv(+n);
    requestAnimationFrame(function () { realign(); update(); });
    bind();
    if (EK) ekBanao();
    if (REVIEW) toast("દરેક ચિત્ર જુઓ અને ✔ કે ✘ દબાવો", 5000);
  }

  
  /* ek hi button: ruka ho to "suno", chalte samay wahi button aadha ◀ aadha ▶ */
  function ekBanao() {
    document.body.classList.add("ek");
    var w = document.createElement("div"); w.className = "ekb";
    w.innerHTML = '<button class="say ek1" id="ek1" type="button"></button><div class="ek2"><button id="ekP" type="button" aria-label="પાછલું">◀</button><button id="ekN" type="button" aria-label="આગળનું">▶</button></div>';
    $("ctl").querySelector(".wrap").appendChild(w);
    $("ek1").onclick = enterCine;
    $("ekP").onclick = function () { cineGo(-1); };
    $("ekN").onclick = function () { if (cur === S.length - 1) { exitCine(); finish(); } else cineGo(1); };
  }
  var warmed = {};
  function warm() {
    var step = function (i) {
      if (i > cur + 4 || i >= S.length) return;
      var t = S[i] && S[i].t, im = t && $("s" + t.n).querySelector(".ph");
      if (t && !warmed[t.n]) { warmed[t.n] = 1; var a = new Audio(); a.preload = "auto"; a.src = aud("t-" + pad(t.n)); warmed["a" + t.n] = a; }
      if (!im) return step(i + 1);
      im.loading = "eager";
      if (im.complete) return step(i + 1);
      var f = function () { im.removeEventListener("load", f); im.removeEventListener("error", f); step(i + 1); };
      im.addEventListener("load", f); im.addEventListener("error", f);
    };
    step(cur);
  }
  function picReady(t, cb) { 
    var im = t && $("s" + t.n).querySelector(".ph");
    if (!im || im.complete) return cb();
    var d = false, f = function () { if (d) return; d = true; im.removeEventListener("load", f); im.removeEventListener("error", f); cb(); };
    im.loading = "eager"; im.addEventListener("load", f); im.addEventListener("error", f); setTimeout(f, 6000);
  }
  function update() {
    warm();
    var t = curTool(), k = S[cur].k;
    $("count").textContent = t ? t.n + " / " + T.length : (k === "title" ? "શરૂ" : "પૂરું");
    $("prog").style.width = (t ? t.n / T.length * 100 : (k === "title" ? 0 : 100)) + "%";
    $("grpBtn").textContent = (t ? CATS[t.g] : "ભાગ પસંદ કરો") + " ▾";
    $("prev").disabled = cur === 0;
    $("next").disabled = cur === S.length - 1; document.body.classList.toggle("atstart", k === "title"); document.body.classList.toggle("atend", k === "end");
    if (EK) { $("ek1").textContent = k === "title" ? document.querySelector("#sTitle .tbtn").textContent : $("say").getAttribute("data-t"); $("ekP").disabled = cur === 0; }
    ls(KEY, String(cur));
  }
  function realign() { 
    var my = ++rl; hold = Date.now() + 600;
    deck.scrollLeft = cur * deck.clientWidth;
    setTimeout(function () { if (my === rl) deck.scrollLeft = cur * deck.clientWidth; }, 300);
  }
  function go(i, byAuto) {
    i = Math.max(0, Math.min(S.length - 1, i));
    autoTarget = byAuto ? i : -1; rl++; hold = 0;
    deck.scrollTo({ left: i * deck.clientWidth, behavior: REDUCE || window.ACS_KHEL ? "auto" : "smooth" }); if (window.ACS_KHEL) window.ACS_KHEL(deck.children[i], i);
  }
  function toast(msg, ms) {
    var el = $("toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { el.hidden = true; }, ms || 3500);
  }

  
  function clearMarks() {
    var m = document.querySelectorAll(".w.now,.w.done");
    for (var i = 0; i < m.length; i++) m[i].classList.remove("now", "done");
    m = document.querySelectorAll(".tr .on");
    for (i = 0; i < m.length; i++) m[i].classList.remove("on");
  }
  function sayBtn(on) { $("say").classList.toggle("on", on); $("say").textContent = on ? "⏹ રોકો" : (cine ? "▶ ચાલુ કરો" : "🔊 સાંભળો"); }
  function stop() { token++; A.pause(); cancelAnimationFrame(raf); playing = null; clearMarks(); sayBtn(false); }
  function setAuto(on) {
    autoOn = on; $("auto").classList.toggle("on", on); $("auto").setAttribute("aria-pressed", on ? "true" : "false");
    $("auto").textContent = on ? "✕ આખો પડદો બંધ કરો" : "▶ સતત સાંભળો";
  }
  function play(key, onend, mark) {
    token++; var my = token;
    A.pause(); cancelAnimationFrame(raf); clearMarks();
    A.src = aud(key); playing = key;
    A.onended = function () { if (my !== token) return; cancelAnimationFrame(raf); playing = null; if (mark) mark(1.01); if (onend) onend(); };
    A.onerror = function () { if (my !== token) return; playing = null; if (onend) onend(); };
    var p = A.play(); if (p && p.catch) p.catch(function () { if (my === token) stop(); });
    if (mark) (function loop() {
      if (my !== token) return;
      var dur = A.duration || DUR[key] || 0;
      if (dur) mark(A.currentTime / dur);
      raf = requestAnimationFrame(loop);
    })();
  }
  function marker(t) { 
    var sp = $("s" + t.n).querySelectorAll(".w"), wt = t.wt, sum = 0, cum = [];
    for (var i = 0; i < sp.length; i++) { sum += (wt[i] || 3) + 1; cum.push(sum); }
    var tr = t.tr || [], g = $("s" + t.n).querySelectorAll(".tr g");
    return function (f) {
      var x = f * sum, at = 0, on = -1, j;
      while (at < sp.length - 1 && x >= cum[at]) at++;
      var last = tr.map(function (a) { return a[4].reduce(function (m, k) { return k <= at ? k : m; }, -1); }); 
      for (j = 0; j < tr.length; j++) if (last[j] > on) on = last[j];
      for (j = 0; j < g.length; j++) g[j].classList.toggle("on", !tr[j][4].length || (on >= 0 && last[j] === on));
      for (var i = 0; i < sp.length; i++) {
        var a = i ? cum[i - 1] : 0;
        sp[i].classList.toggle("now", x >= a && x < cum[i]);
        sp[i].classList.toggle("done", x >= cum[i]);
      }
    };
  }
  function sayCur() {
    var t = curTool(), k = S[cur].k, here = cur;
    sayBtn(true);
    if (cine) armHide();
    token++; var w = token; playing = "wait";
    picReady(t, function () { if (w === token && cur === here) play(t ? "t-" + pad(t.n) : k, function () { 
      sayBtn(false);
      setTimeout(clearMarks, 600);
      if (!autoOn) return;
      if (k === "end") { exitCine(); if (M.intro) setAuto(false); else finish(); return; } 
      go(here + 1, true);
      setTimeout(function () { if (autoOn && cur === here + 1 && !playing) sayCur(); }, REDUCE ? 250 : 800);
    }, t ? marker(t) : null); });
  }

  
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function fsOn() {
    var el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!f) return; 
    try { var p = f.call(el); if (p && p.catch) p.catch(function () { }); } catch (e) { }
  }
  function fsOff() {
    var f = document.exitFullscreen || document.webkitExitFullscreen;
    if (fsEl() && f) { try { var p = f.call(document); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
  }
  function showCtl() { if (EK) return; document.body.classList.add("showctl"); armHide(); }
  function hideCtl() { clearTimeout(hideT); document.body.classList.remove("showctl"); }
  function armHide() { clearTimeout(hideT); if (cine && playing) hideT = setTimeout(hideCtl, 4000); }
  function enterCine() {
    cine = true; fsWas = false; setAuto(true);
    document.body.classList.add("cine"); hideCtl();
    fsOn(); realign();
    toast(EK ? "રોકવા માટે ચિત્રને અડો" : "બટન જોવા માટે સ્ક્રીનને અડો કે કોઈ બટન દબાવો", 4000);
    sayCur();
  }
  function exitCine() {
    if (!cine) { setAuto(false); return; }
    cine = false; if (EK) $("toast").hidden = true; clearTimeout(swT); hideCtl(); setAuto(false); stop();
    document.body.classList.remove("cine");
    fsOff(); realign(); update();
  }
  function cineGo(d) {
    var i = Math.max(0, Math.min(S.length - 1, cur + d)); if (i === cur) return;
    stop(); go(i, true);
    clearTimeout(swT); swT = setTimeout(function () { if (cine && cur === i && !playing) sayCur(); }, REDUCE ? 250 : 800);
  }

  
  var Q = { list: [], i: 0, first: 0, tried: false, lock: false, res: [] };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function startQuiz() {
    exitCine(); stop();
    Q.list = shuffle(D.quiz.slice()).slice(0, D.quizCount); Q.i = 0; Q.first = 0; Q.res = [];
    $("vTool").hidden = true; $("ctl").hidden = true; $("vQuiz").hidden = false;
    $("qEnd").hidden = true; $("qBody").hidden = false;
    window.scrollTo(0, 0);
    showQ(true);
  }
  function stars() {
    var h = "";
    for (var i = 0; i < Q.list.length; i++) h += '<i class="' + (Q.res[i] === 1 ? "ok" : Q.res[i] === 0 ? "miss" : "") + (i === Q.i ? " at" : "") + '"></i>';
    $("stars").innerHTML = h;
  }
  function showQ(withIntro) {
    var q = Q.list[Q.i], o = shuffle([q.a].concat(q.o));
    Q.tried = false; Q.lock = false;
    $("qNo").textContent = "સવાલ " + (Q.i + 1) + " / " + Q.list.length;
    $("qText").textContent = q.q;
    $("fb").textContent = ""; $("fb").className = "fb";
    $("opts").innerHTML = o.map(function (n) {
      return '<button class="opt" type="button" data-n="' + n + '" aria-label="ચિત્ર"><img src="' + src(T[n - 1]) + '" alt="" draggable="false"></button>';
    }).join("");
    stars();
    if (withIntro) play("qintro", function () { play("q-" + pad(q.a)); }); else play("q-" + pad(q.a));
  }
  function answer(btn) {
    if (Q.lock) return;
    var q = Q.list[Q.i], n = +btn.getAttribute("data-n");
    if (n === q.a) {
      Q.lock = true; btn.classList.add("right");
      if (!Q.tried) { Q.first++; Q.res[Q.i] = 1; } else Q.res[Q.i] = 0;
      $("fb").textContent = "સાચું! " + T[n - 1].ye; $("fb").className = "fb ok";
      stars();
      var nextQ = function () { if (Q.i >= Q.list.length - 1) return endQuiz(); Q.i++; showQ(false); };
      var done = false, once = function () { if (done) return; done = true; setTimeout(nextQ, 900); };
      play("v-" + ["07", "08", "09", "10"][Math.floor(Math.random() * 4)] + (Math.random() < 0.5 ? "m" : "f"), once); setTimeout(once, 6000);
    } else {
      Q.tried = true; btn.classList.add("wrong"); btn.disabled = true;
      $("fb").textContent = T[n - 1].ye + " ફરી જુઓ."; $("fb").className = "fb no";
      play("y-" + pad(n));
    }
  }
  function endQuiz() {
    Q.i = Q.list.length; stars();
    $("qBody").hidden = true; $("qEnd").hidden = false;
    $("score").textContent = Q.first + " / " + Q.list.length;
    play("done");
  }
  function backToTools() {
    stop();
    $("vQuiz").hidden = true; $("vSum").hidden = true; $("vTool").hidden = false; $("ctl").hidden = false;
    requestAnimationFrame(realign);
  }

  
  function paintRv(n) {
    var box = document.querySelector('.rv[data-n="' + n + '"]'); if (!box) return;
    box.querySelector(".ok").classList.toggle("on", RV[n] === 1);
    box.querySelector(".no").classList.toggle("on", RV[n] === 0);
  }
  function markRv(n, v) {
    RV[n] = v; paintRv(n); ls(KEY + "-marks", JSON.stringify(RV));
    setTimeout(function () { stop(); go(cur + 1); }, 350);
  }
  function showSum() {
    exitCine(); stop();
    var ok = [], no = [], left = [];
    T.forEach(function (t) { if (RV[t.n] === 1) ok.push(t.n); else if (RV[t.n] === 0) no.push(t.n); else left.push(t.n); });
    var h = "<p><b>જોયાં:</b> " + (ok.length + no.length) + " / " + T.length + "</p><p><b>✔ સાચાં:</b> " + ok.length + "</p><p><b>✘ ખોટાં:</b> " + no.length + "</p>";
    if (no.length) h += "<ul>" + no.map(function (n) { return "<li>" + n + ". " + esc(T[n - 1].hi) + "</li>"; }).join("") + "</ul>";
    if (left.length) h += '<p class="left">' + left.length + " " + esc(UNIT) + " હજી જોયાં નથી. ઇચ્છો તો પહેલાં તે જોઈ લો.</p>";
    $("sumBox").innerHTML = h;
    var msg = "ACS પાઠની તપાસ: " + M.course + ", પાઠ " + M.lessonNo + " (" + M.lesson + ")\n" +
      "જોયાં: " + (ok.length + no.length) + "/" + T.length + "\nસાચાં: " + ok.length + "\nખોટાં: " + (no.length ? no.join(", ") : "કોઈ નહીં") +
      (left.length ? "\nનથી જોયાં: " + left.length : "") + "\n(આગળ મારી વાત અવાજમાં મોકલું છું)";
    $("waLink").href = "https://wa.me/" + (MODE.wa || "") + "?text=" + encodeURIComponent(msg);
    $("vTool").hidden = true; $("ctl").hidden = true; $("vSum").hidden = false;
    window.scrollTo(0, 0);
  }

  
  function bind() {
    var tick = false;
    deck.addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        tick = false;
        if (Date.now() < hold) return;
        var i = Math.round(deck.scrollLeft / Math.max(1, deck.clientWidth));
        i = Math.max(0, Math.min(S.length - 1, i));
        if (i === cur) return;
        var byAuto = (i === autoTarget);
        cur = i; update(); if (window.ACS_KHEL && window.ACS_KHEL.n !== i) window.ACS_KHEL(deck.children[i], i, true);
        if (byAuto) { autoTarget = -1; return; }
        
        if (playing) stop();
        if (cine) { clearTimeout(swT); swT = setTimeout(function () { if (cine && !playing) sayCur(); }, 700); }
        else if (autoOn) setAuto(false);
      });
    }, { passive: true });
    window.addEventListener("resize", realign);
    document.addEventListener("fullscreenchange", onFs); document.addEventListener("webkitfullscreenchange", onFs);
    function onFs() { if (fsEl()) fsWas = true; else if (cine && fsWas) exitCine(); realign(); }

    $("prev").onclick = function () { if (cine) { cineGo(-1); showCtl(); } else { setAuto(false); go(cur - 1); } };
    $("next").onclick = function () { if (cine) { cineGo(1); showCtl(); } else { setAuto(false); go(cur + 1); } };
    $("say").onclick = function () {
      if (playing) { stop(); if (cine) { clearTimeout(swT); showCtl(); } }
      else { sayCur(); if (cine) showCtl(); }
    };
    $("auto").onclick = function () { if (cine) exitCine(); else enterCine(); };
    $("toQuiz").onclick = finish;
    $("qBack").onclick = backToTools; $("qBack2").onclick = backToTools; $("sumBack").onclick = backToTools;
    $("qAgain").onclick = startQuiz;
    $("qSay").onclick = function () { if (Q.i < Q.list.length) play("q-" + pad(Q.list[Q.i].a)); };
    $("opts").addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest(".opt") : null; if (b) answer(b); });
    $("waLink").addEventListener("click", function () { ls(KEY + "-sent", "1"); });

    deck.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".rv button") : null;
      if (b) { markRv(+b.parentNode.getAttribute("data-n"), +b.getAttribute("data-v")); return; }
      var a = e.target.closest ? e.target.closest("[data-act]") : null;
      if (a) {
        var act = a.getAttribute("data-act");
        if (act === "start" && EK) enterCine(); else if (act === "start") { setAuto(false); stop(); go(1); } else if (act === "quiz") startQuiz(); else finish();
        return;
      }
      if (cine && EK) { exitCine(); return; }
      if (cine) { if (document.body.classList.contains("showctl")) hideCtl(); else showCtl(); }
    });
    document.addEventListener("keydown", function (e) {
      if (!$("sheet").hidden) { if (e.key === "Escape") closeSheet(); return; }
      if ($("vTool").hidden) return;
      if (cine) {
        if (e.key === "Escape") { exitCine(); return; }
        showCtl();
        if (e.key === "ArrowRight") cineGo(1);
        else if (e.key === "ArrowLeft") cineGo(-1);
        else if (e.key === " " || e.key === "Spacebar") { e.preventDefault(); if (EK) exitCine(); else $("say").click(); }
        return;
      }
      if (e.key === "ArrowRight") { setAuto(false); go(cur + 1); }
      else if (e.key === "ArrowLeft") { setAuto(false); go(cur - 1); }
    });
    $("grpBtn").onclick = function () {
      var gs = $("groups").children;
      for (var i = 0; i < gs.length; i++) gs[i].classList.toggle("cur", !!curTool() && +gs[i].getAttribute("data-g") === curTool().g);
      $("sheet").hidden = false; $("sheetClose").focus({ preventScroll: true });
    };
    $("sheetClose").onclick = closeSheet;
    $("sheet").addEventListener("click", function (e) { if (e.target === $("sheet")) closeSheet(); });
    $("groups").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".g") : null; if (!b) return;
      closeSheet(); setAuto(false); stop();
      cur = +b.getAttribute("data-first"); realign(); update();
    });
  }
  function closeSheet() { $("sheet").hidden = true; $("grpBtn").focus(); }

  init(D); window.ACS_STOP = function () { exitCine(); stop(); };
  if (M.intro) try { localStorage.setItem("acs-mc31-intro", "1"); } catch (e) { }
})();



(function () {
  "use strict";
  var C = window.ACS_COURSE, $ = function (id) { return document.getElementById(id); }, KEY = "acs-mc31-done";
  if (!C || !$("tag") || !$("qEnd")) return;
  var a = document.createElement("a"); a.href = "./"; a.className = "tag"; a.id = "allLessons";
  a.style.cssText = "text-decoration:none;padding:7px 14px;line-height:1.4"; a.textContent = "☰ બધા પાઠ";
  $("tag").hidden = true; $("tag").parentNode.appendChild(a);
  var n = document.createElement("a"); n.id = "nextLesson"; n.href = C.next || "./"; n.className = "sm go";
  n.style.cssText = "display:block;text-decoration:none;font-size:20px;padding:10px 8px";
  n.textContent = C.next ? "આગળનો પાઠ " + C.nextNo + " →" : "બધા પાઠ જુઓ";
  $("qAgain").className = "sm"; $("qAgain").parentNode.insertBefore(n, $("qAgain"));
  new MutationObserver(function () {
    if ($("qEnd").hidden) return;
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || "{}") || {}, s = parseInt($("score").textContent, 10) || 0;
      d[C.id] = Math.max(s, d[C.id] || 0); localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) { }
  }).observe($("qEnd"), { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
  try { localStorage.setItem("acs-mc31-last", C.id); } catch (e) { }
})();

