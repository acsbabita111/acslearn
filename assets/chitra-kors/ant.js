/* ACS: har paath ke ant ka parda (rai, share, kami, network). Sab bhashaon ka ek hi ghar. */
(function () {
  "use strict";
  var WA = "919431210092", NET = "https://acslearn.com/hi/network.html", NET_EN = "https://acslearn.com/en/network.html";
  var X = {
    hi: { b: ["राय लिखो", "दोस्तों को भेजो", "कमी बताओ", "नेटवर्क से जुड़ो"],
      l: ["यह पाठ आपको कैसा लगा, कृपया हमें ज़रूर बताएँ।", "अगर पाठ अच्छा लगा, तो अपने दोस्तों से शेयर करें।", "अगर कुछ कमियाँ हैं, तो सुधार के लिए ज़रूर बताएँ।", "सुंदर भविष्य के लिए आप हमारे नेटवर्क से भी जुड़ सकते हैं।", "हम ग्लोबल साउथ के युवाओं की उन्नति के लिए ग्लोबल नेटवर्क तैयार कर रहे हैं।"],
      say: "🔊 सुनो", stop: "⏹ रोको", back: "← पाठ दोबारा देखें", go: "आगे →", next: "अगला पाठ", all: "सब पाठ देखें", p: "पाठ", rai: "यह पाठ मुझे ऐसा लगा: ", kami: "इस पाठ में यह कमी है: ", no: "चित्र नंबर: ", sh: "यह पाठ देखिए, मुफ़्त है:" },
    en: { b: ["Write to us", "Send to friends", "Tell us", "Join the network"],
      l: ["Please tell us how you liked this lesson.", "If you liked it, share it with your friends.", "If something is wrong or missing, please tell us so that we can improve it.", "For a brighter future, you can also join our network.", "We are building a global network for the progress of the youth of the Global South."],
      say: "🔊 Listen", stop: "⏹ Stop", back: "← See the lesson again", go: "Next →", next: "Lesson", all: "See all lessons", p: "Lesson", rai: "I found this lesson: ", kami: "This is wrong or missing in this lesson: ", no: "Picture number: ", sh: "See this lesson, it is free:" },
    gu: { b: ["અમને લખો", "મિત્રોને મોકલો", "ખામી જણાવો", "નેટવર્ક સાથે જોડાઓ"],
      l: ["આ પાઠ તમને કેવો લાગ્યો, કૃપા કરીને અમને જરૂર જણાવો.", "જો પાઠ સારો લાગ્યો હોય, તો તમારા મિત્રો સાથે શેર કરો.", "જો કોઈ ખામી હોય, તો સુધારા માટે જરૂર જણાવો.", "સુંદર ભવિષ્ય માટે તમે અમારા નેટવર્ક સાથે પણ જોડાઈ શકો છો.", "અમે ગ્લોબલ સાઉથના યુવાનોની પ્રગતિ માટે ગ્લોબલ નેટવર્ક તૈયાર કરી રહ્યા છીએ."],
      say: "🔊 સાંભળો", stop: "⏹ રોકો", back: "← પાઠ ફરી જુઓ", go: "આગળ →", next: "આગળનો પાઠ", all: "બધા પાઠ જુઓ", p: "પાઠ", rai: "આ પાઠ મને આવો લાગ્યો: ", kami: "આ પાઠમાં આ ખામી છે: ", no: "ચિત્ર નંબર: ", sh: "આ પાઠ જુઓ, મફત છે:" },
    bn: { b: ["WhatsApp-এ লিখুন", "বন্ধুদের পাঠান", "WhatsApp-এ ত্রুটি জানান", "নেটওয়ার্কে যোগ দিন"],
      l: ["এই পাঠ আপনার কেমন লাগল, দয়া করে আমাদের অবশ্যই জানান।", "পাঠ ভালো লাগলে বন্ধুদের সঙ্গে শেয়ার করুন।", "কোনো ত্রুটি থাকলে, সংশোধনের জন্য অবশ্যই জানান।", "সুন্দর ভবিষ্যতের জন্য আপনি আমাদের নেটওয়ার্কেও যোগ দিতে পারেন।", "আমরা গ্লোবাল সাউথের তরুণদের উন্নতির জন্য একটি গ্লোবাল নেটওয়ার্ক তৈরি করছি।"],
      say: "🔊 শুনুন", stop: "⏹ থামান", back: "← পাঠ আবার দেখুন", go: "এগিয়ে যান →", next: "পরের পাঠ", all: "সব পাঠ দেখুন", p: "পাঠ", rai: "এই পাঠ আমার এমন লাগল: ", kami: "এই পাঠে এই ত্রুটি আছে: ", no: "ছবির নম্বর: ", sh: "এই পাঠ দেখুন, বিনামূল্যে:" }
  };
  var L = (document.documentElement.lang || "hi").slice(0, 2), t = X[L] || X.hi;
  var $ = function (i) { return document.getElementById(i); }, D = window.ACS_DATA, C = window.ACS_COURSE || {};
  if (!D || !D.meta || D.meta.intro || (window.ACS_MODE && window.ACS_MODE.review) || !$("qEnd")) return;
  var M = D.meta, BASE = window.ACS_BASE || "awaz/", A = new Audio(), tk = 0;
  var name = "ACS " + t.p + " " + M.lessonNo + " (" + L + "): " + M.lesson;
  function wa(m) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m); }
  var st = document.createElement("style");
  st.textContent = "#vAnt{padding:12px 0 20px}#vAnt .dt{display:flex;gap:8px;margin-bottom:14px}#vAnt .dt i{flex:1;height:10px;border-radius:5px;background:#C9D3E3}#vAnt .dt i.on{background:#2E7D32}" +
    "#vAnt .ck{min-height:calc(100vh - 270px);min-height:calc(100svh - 270px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;background:#fff;border:3px solid var(--navy);border-radius:24px;padding:26px 18px;text-align:center;color:var(--navy)}#vAnt .ck[hidden]{display:none}" +
    "#vAnt .ck .ic{font-size:92px;line-height:1.1}#vAnt .ck p{margin:0;font-size:29px;line-height:1.45;font-weight:800;text-wrap:balance}#vAnt .ck.ft{background:var(--navy);color:#fff}" +
    "#vAnt .bt{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:80px;padding:10px 14px;border-radius:20px;font:800 25px/1.25 var(--font);text-decoration:none;cursor:pointer;color:#fff;background:#0E7A3F;box-shadow:0 6px 0 #07502A}#vAnt .bt i{font-style:normal;font-size:36px;line-height:1;animation:antU .8s ease-in-out infinite alternate}#vAnt .bt:active{transform:translateY(5px);box-shadow:none}" +
    "#vAnt .c1 .bt{background:#1565C0;box-shadow:0 6px 0 #0B1F3A}#vAnt .c3 .bt{background:var(--gold);color:var(--navy);box-shadow:0 6px 0 #B56F00}" +
    "@keyframes antU{from{transform:translateX(-6px)}to{transform:translateX(5px)}}@media(prefers-reduced-motion:reduce){#vAnt .bt i{animation:none}}@media(max-height:640px){#vAnt .ck{gap:16px;padding:16px 14px}#vAnt .ck .ic{font-size:64px}#vAnt .ck p{font-size:25px}}" +
    "#vAnt .ck.us{display:block;border:0;padding:0;background:none}#vAnt .ck.us[hidden]{display:none}#vAnt .ck.us .ust{margin:0 0 18px}#vAnt a.nx{display:flex;align-items:center;justify-content:center;min-height:72px;border-radius:18px;background:var(--navy);color:#fff;font-size:24px;font-weight:800;text-decoration:none}" +
    "#vAnt .rw{display:grid;grid-template-columns:72px 1fr 1fr;gap:10px;margin-top:16px}#vAnt .rw>*{min-height:64px;margin:0;font-size:21px;font-weight:800;border-radius:16px;font-family:var(--font);cursor:pointer}#vAnt .rw .pv,#vAnt .rw .sy{background:#fff;border:2px solid var(--navy);color:var(--navy)}#vAnt .rw .sy.on{background:#FFF3D6}#vAnt .rw .fw{background:var(--navy);border:0;color:#fff}#vAnt .rw.z{grid-template-columns:72px 1fr}#vAnt .rw.z .fw,#vAnt .rw.z .sy{display:none}#vAnt .bk{width:100%;margin-top:0}#vAnt .rw:not(.z) .bk{display:none}" +
    "#antGo{width:100%;margin-top:8px;font-size:22px;min-height:60px}";
  document.head.appendChild(st);
  var v = document.createElement("section"); v.id = "vAnt"; v.hidden = true;
  /* ek parda = ek card = ek sandesh = ek button */
  var ic = ["💬", "📤", "🛠️", "🤝", "🌍"], h = [wa(name + "\n" + t.rai), "#", wa(name + "\n" + t.kami + "\n" + t.no), L === "hi" ? NET : NET_EN];
  v.innerHTML = '<div class="dt" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>' + t.l.map(function (s, i) {
    return '<div class="ck c' + i + (i > 3 ? " ft" : "") + '" hidden><span class="ic" aria-hidden="true">' + ic[i] + "</span><p>" + s + "</p>" +
      (i < 4 ? '<a class="bt" href="' + h[i] + '"' + (i === 1 ? ' role="button"' : ' target="_blank" rel="noopener"') + '><i aria-hidden="true">👉</i><span>' + t.b[i] + "</span></a>" : "") + "</div>";
  }).join("") + '<div class="ck us" hidden><div id="ustJ"></div><a class="nx" href="' + (C.next || "./") + '">' + (C.next ? t.next + " " + C.nextNo + " →" : t.all) + '</a></div>' +
    '<div class="rw"><button class="pv" id="antPv" type="button" aria-label="←">◀</button><button class="sy" id="antSay" type="button"></button><button class="fw" id="antFw" type="button">' + t.go + '</button><button class="sm bk" id="antBack" type="button">' + t.back + "</button></div>";
  $("vQuiz").parentNode.insertBefore(v, $("vQuiz").nextSibling);
  var SAYU = null, cs = v.querySelectorAll(".ck"), ds = v.querySelectorAll(".dt i"), say = $("antSay"), rw = v.querySelector(".rw"), at = 0, tm = 0;
  function stop() { tk++; clearTimeout(tm); A.pause(); say.textContent = t.say; say.classList.remove("on"); }
  function speak() {
    stop(); var my = tk, i = at; say.textContent = t.stop; say.classList.add("on");
    A.src = (window.ACS_AUD && window.ACS_AUD["ant-" + (i + 1)]) || BASE + "sab/ant-" + (i + 1) + ".mp3";
    A.onended = function () { if (my !== tk) return; say.textContent = t.say; say.classList.remove("on"); tm = setTimeout(function () { if (my === tk && !document.hidden) show(i + 1); }, 8000); };
    A.onerror = function () { if (my === tk) stop(); };
    var p = A.play(); if (p && p.catch) p.catch(function () { if (my === tk) stop(); });
  }
  function show(n) {
    if (UH) UH(); stop(); at = n; for (var i = 0; i < 6; i++) { cs[i].hidden = i !== n; ds[i].className = i <= n ? "on" : ""; }
    rw.classList.toggle("z", n === 5); $("antPv").style.visibility = n ? "" : "hidden"; window.scrollTo(0, 0);
    if (n < 5) speak(); else if (SAYU) SAYU();
  }
  var UH = null;
  function foot(x) { var f = document.querySelector(".foot"); if (f) f.hidden = !!x; }
  function open() {
    if (window.ACS_STOP) window.ACS_STOP();
    $("vTool").hidden = true; $("ctl").hidden = true; $("vQuiz").hidden = true; v.hidden = false; foot(1); show(0);
  }
  say.onclick = function () { if (say.classList.contains("on")) stop(); else speak(); };
  $("antPv").onclick = function () { show(Math.max(0, at - 1)); };
  $("antFw").onclick = function () { show(Math.min(5, at + 1)); };
  $("antBack").onclick = function () { stop(); v.hidden = true; foot(0); $("qBack2").click(); };
  var bs = v.querySelectorAll(".bt"); for (var i = 0; i < 4; i++) bs[i].addEventListener("click", stop);
  bs[1].addEventListener("click", function (e) {
    e.preventDefault(); var u = location.href.split("#")[0], m = t.sh + " " + M.lesson;
    if (navigator.share) navigator.share({ title: M.lesson, text: m, url: u }).catch(function () { });
    else window.open("https://wa.me/?text=" + encodeURIComponent(m + "\n" + u), "_blank", "noopener");
  });
  /* ustad ke saath padho: ek line ka drop-down, chunte hi naam bolta hai */
  var UL = $("ustL"), J = $("ustJ");
  if (UL) {
    var UT = JSON.parse(UL.getAttribute("data-t")), as = UL.querySelectorAll("a"), d = document.createElement("div"); d.className = "ust";
    d.innerHTML = '<h2>📖 ' + UT.h + "<small>" + as.length + " " + UT.p + '</small></h2><select aria-label="' + UT.h + '"></select><a class="kh" target="_blank" rel="noopener">' + UT.b.replace("📖", "👉") + '</a><button class="sn" type="button">' + t.say + "</button>";
    var se = d.querySelector("select"), kh = d.querySelector(".kh"), sn = d.querySelector(".sn"), GA = new Audio();
    for (var j = 0; j < as.length; j++) { var o = document.createElement("option"); o.value = j; o.textContent = (j + 1) + ". " + as[j].textContent; se.appendChild(o); }
    var hush = function () { GA.pause(); sn.classList.remove("on"); sn.textContent = t.say; };
    var play = function (u, on) { stop(); hush(); GA.src = u; if (on) { sn.classList.add("on"); sn.textContent = t.stop; } var p = GA.play(); if (p && p.catch) p.catch(hush); };
    var pick = function () { kh.href = as[+se.value].href; };
    GA.onended = GA.onerror = hush; pick();
    se.onchange = function () { pick(); play(window.ACS_GHAR + "hi/awaz/ust/" + as[+se.value].getAttribute("data-k") + ".mp3"); };
    sn.onclick = function () { if (sn.classList.contains("on")) hush(); else play(BASE + "sab/ust.mp3", 1); };
    kh.addEventListener("click", function () { stop(); hush(); });
    UH = hush; $("antBack").addEventListener("click", hush); se.addEventListener("focus", stop);
    J.appendChild(d); SAYU = function () { play(BASE + "sab/ust.mp3", 1); };
  }
  var g = document.createElement("button"); g.id = "antGo"; g.type = "button"; g.className = "say"; g.textContent = t.go; g.onclick = open;
  $("score").parentNode.insertBefore(g, $("score").nextSibling);
  if ($("nextLesson")) $("nextLesson").hidden = true, $("nextLesson").style.display = "none";
  var e = document.querySelector("#sEnd .endc");
  if (e) { var b = document.createElement("button"); b.type = "button"; b.className = "sm"; b.textContent = "💬 " + t.l[0]; b.onclick = function (x) { x.stopPropagation(); open(); }; e.appendChild(b); }
})();
