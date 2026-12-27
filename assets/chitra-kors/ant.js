/* ACS: har paath ke ant ka parda (rai, share, kami, network). Sab bhashaon ka ek hi ghar. */
(function () {
  "use strict";
  var WA = "919431210092", NET = "https://acslearn.com/hi/network.html", NET_EN = "https://acslearn.com/en/network.html";
  var X = {
    hi: { l: ["यह पाठ आपको कैसा लगा, कृपया हमें ज़रूर बताएँ।", "अगर पाठ अच्छा लगा, तो अपने दोस्तों से शेयर करें।", "अगर कुछ कमियाँ हैं, तो सुधार के लिए ज़रूर बताएँ।", "सुंदर भविष्य के लिए आप हमारे नेटवर्क से भी जुड़ सकते हैं।", "हम ग्लोबल साउथ के युवाओं की उन्नति के लिए ग्लोबल नेटवर्क तैयार कर रहे हैं।"],
      say: "🔊 सुनो", stop: "⏹ रोको", back: "← पाठ दोबारा देखें", go: "आगे →", next: "अगला पाठ", all: "सब पाठ देखें", p: "पाठ", rai: "यह पाठ मुझे ऐसा लगा: ", kami: "इस पाठ में यह कमी है: ", no: "चित्र नंबर: ", sh: "यह पाठ देखिए, मुफ़्त है:" },
    en: { l: ["Please tell us how you liked this lesson.", "If you liked it, share it with your friends.", "If something is wrong or missing, please tell us so that we can improve it.", "For a brighter future, you can also join our network.", "We are building a global network for the progress of the youth of the Global South."],
      say: "🔊 Listen", stop: "⏹ Stop", back: "← See the lesson again", go: "Next →", next: "Lesson", all: "See all lessons", p: "Lesson", rai: "I found this lesson: ", kami: "This is wrong or missing in this lesson: ", no: "Picture number: ", sh: "See this lesson, it is free:" },
    gu: { l: ["આ પાઠ તમને કેવો લાગ્યો, કૃપા કરીને અમને જરૂર જણાવો.", "જો પાઠ સારો લાગ્યો હોય, તો તમારા મિત્રો સાથે શેર કરો.", "જો કોઈ ખામી હોય, તો સુધારા માટે જરૂર જણાવો.", "સુંદર ભવિષ્ય માટે તમે અમારા નેટવર્ક સાથે પણ જોડાઈ શકો છો.", "અમે ગ્લોબલ સાઉથના યુવાનોની પ્રગતિ માટે ગ્લોબલ નેટવર્ક તૈયાર કરી રહ્યા છીએ."],
      say: "🔊 સાંભળો", stop: "⏹ રોકો", back: "← પાઠ ફરી જુઓ", go: "આગળ →", next: "આગળનો પાઠ", all: "બધા પાઠ જુઓ", p: "પાઠ", rai: "આ પાઠ મને આવો લાગ્યો: ", kami: "આ પાઠમાં આ ખામી છે: ", no: "ચિત્ર નંબર: ", sh: "આ પાઠ જુઓ, મફત છે:" },
    bn: { l: ["এই পাঠ আপনার কেমন লাগল, দয়া করে আমাদের অবশ্যই জানান।", "পাঠ ভালো লাগলে বন্ধুদের সঙ্গে শেয়ার করুন।", "কোনো ত্রুটি থাকলে, সংশোধনের জন্য অবশ্যই জানান।", "সুন্দর ভবিষ্যতের জন্য আপনি আমাদের নেটওয়ার্কেও যোগ দিতে পারেন।", "আমরা গ্লোবাল সাউথের তরুণদের উন্নতির জন্য একটি গ্লোবাল নেটওয়ার্ক তৈরি করছি।"],
      say: "🔊 শুনুন", stop: "⏹ থামান", back: "← পাঠ আবার দেখুন", go: "এগিয়ে যান →", next: "পরের পাঠ", all: "সব পাঠ দেখুন", p: "পাঠ", rai: "এই পাঠ আমার এমন লাগল: ", kami: "এই পাঠে এই ত্রুটি আছে: ", no: "ছবির নম্বর: ", sh: "এই পাঠ দেখুন, বিনামূল্যে:" }
  };
  var L = (document.documentElement.lang || "hi").slice(0, 2), t = X[L] || X.hi;
  var $ = function (i) { return document.getElementById(i); }, D = window.ACS_DATA, C = window.ACS_COURSE || {};
  if (!D || !D.meta || D.meta.intro || (window.ACS_MODE && window.ACS_MODE.review) || !$("qEnd")) return;
  var M = D.meta, BASE = window.ACS_BASE || "awaz/", A = new Audio(), tk = 0;
  var name = "ACS " + t.p + " " + M.lessonNo + " (" + L + "): " + M.lesson;
  function wa(m) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m); }
  var st = document.createElement("style");
  st.textContent = "#vAnt{padding:10px 0 24px}#vAnt .ar{display:flex;align-items:center;gap:12px;width:100%;text-align:left;text-decoration:none;color:var(--navy);background:#fff;border:3px solid var(--navy);border-radius:16px;padding:10px 12px;margin-bottom:10px;font:700 20px/1.4 var(--font);box-shadow:0 4px 0 var(--navy);cursor:pointer}" +
    "#vAnt .ar b{flex:0 0 52px;height:52px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:27px;line-height:1}#vAnt .ar:active{transform:translateY(2px)}#vAnt .ar.on{background:#FFF3D6;border-color:#C77700}" +
    "#vAnt .ft{background:var(--navy);color:#fff;box-shadow:none;cursor:default}#vAnt .ft.on{background:#1565C0;border-color:#1565C0}#vAnt .rw{display:flex;gap:10px;margin-top:4px}#vAnt .rw>*{min-height:58px}#vAnt a.sm{display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;font-size:20px}#vAnt .bk{width:100%;margin-top:10px}#vAnt .say{font-size:20px;min-height:58px}" +
    "#antGo{width:100%;margin-top:8px;font-size:22px;min-height:60px}";
  document.head.appendChild(st);
  var v = document.createElement("section"); v.id = "vAnt"; v.hidden = true;
  var ic = ["💬", "📤", "🛠️", "🤝", "🌍"], h = [wa(name + "\n" + t.rai), "#", wa(name + "\n" + t.kami + "\n" + t.no), L === "hi" ? NET : NET_EN];
  v.innerHTML = t.l.map(function (s, i) {
    return i < 4 ? '<a class="ar" data-i="' + i + '" href="' + h[i] + '"' + (i === 1 ? "" : ' target="_blank" rel="noopener"') + "><b>" + ic[i] + "</b><span>" + s + "</span></a>"
      : '<div class="ar ft" data-i="4"><b>' + ic[4] + "</b><span>" + s + "</span></div>";
  }).join("") + '<div id="ustJ"></div><div class="rw"><button class="say" id="antSay" type="button"></button><a class="sm go" href="' + (C.next || "./") + '">' + (C.next ? t.next + " " + C.nextNo + " →" : t.all) + '</a></div><button class="sm bk" id="antBack" type="button">' + t.back + "</button>";
  $("vQuiz").parentNode.insertBefore(v, $("vQuiz").nextSibling);
  var GO = null, SAYU = null, rows = v.querySelectorAll(".ar"), say = $("antSay");
  function mark(n) { for (var i = 0; i < rows.length; i++) rows[i].classList.toggle("on", i === n); }
  function stop() { tk++; A.pause(); mark(-1); say.textContent = t.say; say.classList.remove("on"); }
  function speak() {
    stop(); var my = tk; say.textContent = t.stop; say.classList.add("on");
    (function one(i) {
      if (my !== tk) return; if (i > 4) { stop(); if (GO) { try { GO.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { } SAYU(); } return; }
      mark(i); A.src = (window.ACS_AUD && window.ACS_AUD["ant-" + (i + 1)]) || BASE + "sab/ant-" + (i + 1) + ".mp3";
      var nx = function () { if (my === tk) setTimeout(function () { one(i + 1); }, 250); };
      A.onended = nx; A.onerror = function () { if (my === tk) stop(); };
      var p = A.play(); if (p && p.catch) p.catch(function () { if (my === tk) stop(); });
    })(0);
  }
  function open() {
    if (window.ACS_STOP) window.ACS_STOP();
    $("vTool").hidden = true; $("ctl").hidden = true; $("vQuiz").hidden = true; v.hidden = false; window.scrollTo(0, 0); speak();
  }
  say.onclick = function () { if (say.classList.contains("on")) stop(); else speak(); };
  $("antBack").onclick = function () { stop(); v.hidden = true; $("qBack2").click(); };
  for (var i = 0; i < 4; i++) rows[i].addEventListener("click", stop);
  rows[1].addEventListener("click", function (e) {
    e.preventDefault(); var u = location.href.split("#")[0], m = t.sh + " " + M.lesson;
    if (navigator.share) navigator.share({ title: M.lesson, text: m, url: u }).catch(function () { });
    else window.open("https://wa.me/?text=" + encodeURIComponent(m + "\n" + u), "_blank", "noopener");
  });
  /* ustad ke saath padho: ek line ka drop-down, chunte hi naam bolta hai */
  var UL = $("ustL"), J = $("ustJ");
  if (UL) {
    var UT = JSON.parse(UL.getAttribute("data-t")), as = UL.querySelectorAll("a"), d = document.createElement("div"); d.className = "ust";
    d.innerHTML = '<h2>📖 ' + UT.h + "<small>" + as.length + " " + UT.p + '</small></h2><select aria-label="' + UT.h + '"></select><a class="kh" target="_blank" rel="noopener">' + UT.b + '</a><button class="sn" type="button">' + t.say + "</button>";
    var se = d.querySelector("select"), kh = d.querySelector(".kh"), sn = d.querySelector(".sn"), GA = new Audio();
    for (var j = 0; j < as.length; j++) { var o = document.createElement("option"); o.value = j; o.textContent = (j + 1) + ". " + as[j].textContent; se.appendChild(o); }
    var hush = function () { GA.pause(); sn.classList.remove("on"); sn.textContent = t.say; };
    var play = function (u, on) { stop(); hush(); GA.src = u; if (on) { sn.classList.add("on"); sn.textContent = t.stop; } var p = GA.play(); if (p && p.catch) p.catch(hush); };
    var pick = function () { kh.href = as[+se.value].href; };
    GA.onended = GA.onerror = hush; pick();
    se.onchange = function () { pick(); play(window.ACS_GHAR + "hi/awaz/ust/" + as[+se.value].getAttribute("data-k") + ".mp3"); };
    sn.onclick = function () { if (sn.classList.contains("on")) hush(); else play(BASE + "sab/ust.mp3", 1); };
    kh.addEventListener("click", function () { stop(); hush(); });
    say.addEventListener("click", hush); $("antBack").addEventListener("click", hush); se.addEventListener("focus", stop);
    J.appendChild(d); GO = d; SAYU = function () { play(BASE + "sab/ust.mp3", 1); };
  }
  var g = document.createElement("button"); g.id = "antGo"; g.type = "button"; g.className = "say"; g.textContent = t.go; g.onclick = open;
  $("score").parentNode.insertBefore(g, $("score").nextSibling);
  if ($("nextLesson")) $("nextLesson").hidden = true, $("nextLesson").style.display = "none";
  var e = document.querySelector("#sEnd .endc");
  if (e) { var b = document.createElement("button"); b.type = "button"; b.className = "sm"; b.textContent = "💬 " + t.l[0]; b.onclick = function (x) { x.stopPropagation(); open(); }; e.appendChild(b); }
})();
