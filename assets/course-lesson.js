/* ============================================================
   ACS course-lesson.js v1.5 — आवाज़ 🔊 + प्रगति + ⏱ घड़ी + हीरो + 👍👎💬🔗 पट्टी
   v1.7 · 25-Nov-2026 (ChatGPT-ऑडिट कार्य B, वीडियो-रोबोट VQR): सिर्फ़ डिजिटल मित्र के पाठों पर
   /assets/vqr-player.js + .css load (रोबोट के चुने ऊपर के 3 वीडियो)। बाक़ी कोर्सों पर शून्य असर।
   v1.8 · 25-Nov-2026 (Founder): उन्हीं पाठों पर /assets/course-toc.js + .css भी (laptop पर बाईं पाठ-सूची)।
   v1.9 · 30-Nov-2026 (Founder): "पहला कोड: पायथन" (first-code) के पाठों पर भी वीडियो-player (ऊपर के 4)।
   v2.0 · 30-Nov-2026 (Founder, शाम): पायथन के पाठों पर laptop की बाईं पाठ-सूची भी, डिजिटल मित्र जैसी
          (assets/course-toc.js v1.1 + assets/toc/SE025.json)।
   v2.1 · 30-Nov-2026 (Founder: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"): बाईं पाठ-सूची का अपना loader;
          छह और कोर्स (ई-कॉमर्स, वेल्डिंग, टू-व्हीलर, मशरूम, चार-पहिया चालक, DCA)। वीडियो-player अब भी
          सिर्फ़ डिजिटल मित्र और पायथन पर (बाक़ी कोर्सों की वीडियो-सूची अभी नहीं बनी)।
   v2.2 · 01-Dec-2026 (Founder: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स", पहला कोर्स DCA): DCA (digital/dca)
          के पाठों पर भी वीडियो-player (vqr-player.js v1.3; ऊपर के 3)। सूची न हो तो पन्ना पहले जैसा।
   v2.3 · 01-Dec-2026 (उसी योजना में दूसरा कोर्स): ई-कॉमर्स (digital/ecom) के पाठों पर भी वीडियो-player
          (vqr-player.js v1.4; ऊपर के 3)। सूची न हो तो पन्ना पहले जैसा।
   v2.4 · 01-Dec-2026 (उसी योजना में तीसरा कोर्स): टू-व्हीलर (two-wheeler) के 466 पाठों पर भी वीडियो-player
          (vqr-player.js v1.5; ऊपर के 3)। कोर्स-घर पर नहीं। सूची न हो तो पन्ना पहले जैसा।
   v2.5 · 01-Dec-2026 (उसी योजना में चौथा कोर्स): वेल्डिंग (welding) के 630 पाठों पर भी वीडियो-player
          (vqr-player.js v1.6; ऊपर के 3)। कोर्स-घर पर नहीं। सूची न हो तो पन्ना पहले जैसा।
   v2.6 · 01-Dec-2026 (उसी योजना में पाँचवाँ कोर्स): चार पहिया पेशेवर चालक (four-wheeler-driver) के 440 पाठों पर भी
          वीडियो-player (vqr-player.js v1.7; ऊपर के 3)। कोर्स-घर पर नहीं। सूची न हो तो पन्ना पहले जैसा।
   v2.7 · 01-Dec-2026 (उसी योजना में छठा कोर्स): मशरूम (mushroom-cultivation-marketing) के 627 पाठों पर भी
          वीडियो-player (vqr-player.js v1.8; ऊपर के 3)। कोर्स-घर और "यह कोर्स क्यों" पर नहीं। सूची न हो तो पन्ना पहले जैसा।
          साथ में (सब कोर्सों में): पढ़ाई-घड़ी, "पाठ पढ़ा", राय-संदेश, पाठ-परीक्षा का शीर्षक व नतीजा, और WhatsApp-संदेश
          के दिखने वाले वाक्य अब लंबी रेखा के बिना (उसकी जगह ":" या "।")।
   v2.8 · 02-Dec-2026 (Founder: "AI डिजिटल मास्टर को डिजिटल मित्र जैसा"): एआई डिजिटल मास्टर (digital/ai-digital-master)
          के 150 पाठों पर वीडियो-player (vqr-player.js v1.9; ऊपर के 3) और laptop की बाईं पाठ-सूची (PJ017)।
          कोर्स-घर पर नहीं। पुराने पते की पर्चियों पर यह फ़ाइल उतरती ही नहीं। सूची न हो तो पन्ना पहले जैसा।
   v2.9 · 02-Dec-2026 (Founder: "सभी लाल क्रॉस को हरे टिक में बदलो", खेप-1): सिलाई के दोनों भाग (silai-katai-dress-making,
          silai-vyavsay-boutique) के 329 पाठों पर भी laptop की बाईं पाठ-सूची (course-toc.js v1.4; SE010, SE027)। वीडियो-player नहीं।
   v3.0 · 02-Dec-2026 (गुणवत्ता-योजना चरण-2): सिलाई के उन्हीं 329 पाठों पर वीडियो-player भी (vqr-player.js v2.0,
          प्रश्न-वार: हर प्रश्न पर 1)। कोर्स-घर पर नहीं। सूची न हो तो पन्ना पहले जैसा। बाक़ी सब v2.9 जैसा।
   v1.5 · 27-Oct-2026 (Founder-आदेश): हर पाठ पर reaction-पट्टी — पसंद/नापसंद
   (device-local राय; बेनाम गिनती server-दौर में) · 💬 WhatsApp-सुझाव · 🔗 share
   (navigator.share, fallback WhatsApp)। साझा-असेट — पाठ-HTML regen शून्य।
   v1.4 · 03-Aug-2026 (Founder हीरो-आदेश): सिर्फ़ two-wheeler पाठों पर
   /assets/twv-hero.js load — बाक़ी कोर्सों पर शून्य असर, शून्य वज़न।
   v1.3 · 30-Jul-2026 (Founder हलचल-नियम): 10s हलचल-शून्य/छिपा-tab = ⏸;
   25s-दर्ज सक्रिय-सेकंड से; छत 30 मि/पेज; d.time-बचत; दो-घड़ी टकराव हटा।
   v1.2 · 30-Jul-2026 (Founder: "अंधा पेज") — हर पाठ पर तैरता timer:
   बीता-समय (ऊपर गिनता) + 25s उल्टी-गिनती + दर्ज होते ही हरा ✅ (+10)।
   v1.1-सार: पाठ "पढ़ा" = नीचे-तक या 25s — जो पहले (गिनती-ईमानदारी)।
   v1.0 · 17-Jul-2026 (काम-कोर्स-2) — आवाज़-सुविधा
   ------------------------------------------------------------
   browser की अपनी बोली-मशीन (Web Speech API, hi-IN) से —
   कोई server नहीं, कोई ख़र्च नहीं; Android के Chrome में हिंदी आवाज़ आती है।
   progressive: JS/आवाज़ न हो तो पेज वैसा ही पूरा रहता है।
   ============================================================ */
(function () {
  "use strict";
  if (!("speechSynthesis" in window)) return; /* आवाज़-मशीन ही नहीं — चुपचाप हट जाओ */

  var synth = window.speechSynthesis;
  var session = 0; /* रोको-सुधार: cancel के बाद onend अगला टुकड़ा न चलाए */
  var current = null; /* {btn, queue:[], i} */

  function textOf(el) {
    var clone = el.cloneNode(true);
    /* SVG/चित्र/बटन की लिखावट आवाज़ में नहीं */
    ["svg", "figure", "button", "details", "nav", "script", "style"].forEach(function (t) {
      var xs = clone.querySelectorAll(t);
      for (var i = 0; i < xs.length; i++) xs[i].remove();
    });
    return (clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  function stopAll() {
    session++;
    synth.cancel();
    if (current && current.btn) markBtn(current.btn, false);
    document.querySelectorAll(".lsn-speakall").forEach(function (b) {
      b.textContent = "🔊 पूरा पाठ सुनो";
    });
    current = null;
  }

  function markBtn(btn, on) {
    btn.textContent = on ? "⏸ रोको" : "🔊 सुनो";
    btn.classList.toggle("speaking", !!on);
  }

  function speakChunks(chunks, btn, onDone) {
    /* लंबा text टुकड़ों में — कुछ फ़ोन लंबी बोली बीच में काट देते हैं */
    var i = 0, my = session; /* रोको दबते ही session बदलती है — यह कड़ी वहीं मर जाती है */
    function next() {
      if (my !== session) return;
      if (i >= chunks.length) { if (onDone) onDone(); return; }
      var u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = "hi-IN"; u.rate = 0.95;
      u.onend = next;
      u.onerror = next;
      synth.speak(u);
    }
    next();
  }

  function chunkify(text) {
    var out = [], s = text;
    while (s.length > 180) {
      var cut = s.lastIndexOf("।", 180);
      if (cut < 60) cut = s.lastIndexOf(" ", 180);
      if (cut < 60) cut = 180;
      out.push(s.slice(0, cut + 1)); s = s.slice(cut + 1);
    }
    if (s.trim()) out.push(s);
    return out;
  }

  /* हर खंड (lsn-sec) पर 🔊 बटन */
  var secs = document.querySelectorAll(".lsn-sec");
  secs.forEach(function (sec) {
    var h2 = sec.querySelector("h2");
    if (!h2) return;
    var t = textOf(sec);
    if (t.length < 40) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "lsn-speak"; btn.textContent = "🔊 सुनो";
    btn.setAttribute("aria-label", "यह खंड सुनो");
    btn.addEventListener("click", function () {
      if (current && current.btn === btn) { stopAll(); return; }
      stopAll();
      current = { btn: btn };
      markBtn(btn, true);
      speakChunks(chunkify(textOf(sec)), btn, function () { markBtn(btn, false); current = null; });
    });
    h2.appendChild(btn);
  });

  /* पूरा पाठ सुनो */
  document.querySelectorAll("[data-speakall]").forEach(function (big) {
    big.addEventListener("click", function () {
      if (current && current.btn === big) { stopAll(); return; }
      stopAll();
      current = { btn: big };
      big.textContent = "⏸ रोको (पूरा पाठ चल रहा है)";
      var all = [];
      secs.forEach(function (sec) {
        var h2 = sec.querySelector("h2");
        var head = h2 ? (h2.childNodes[0] && h2.childNodes[0].textContent || "") : "";
        var t = textOf(sec);
        if (t.length >= 40) all = all.concat(chunkify(head + "। " + t));
      });
      speakChunks(all, big, function () {
        big.textContent = "🔊 पूरा पाठ सुनो"; current = null;
      });
    });
  });

  /* पेज छोड़ते समय आवाज़ बंद */
  window.addEventListener("pagehide", function () { synth.cancel(); });
})();

/* ============================================================
   काम-9+ (18-Jul-2026): learner-progress — device-local (आपके फ़ोन में ही),
   शून्य-server, DPDP-सुरक्षित, offline-OK, ES5 (Android-8)। पाठ "पढ़ा" तभी
   गिनता है जब पढ़ने वाला नीचे तक पहुँचे या 25 सेकंड रुके (गिनती-ईमानदारी)।
   सिर्फ़ सकारात्मक feedback — कोई दबाव/leaderboard नहीं (हल्की gamification)।
   ============================================================ */
(function () {
  "use strict";
  try {
    if (location.pathname.indexOf("/courses/") < 0) return;
    var KEY = "acs_learn_progress", path = location.pathname;
    var d; try { d = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { d = {}; }
    if (!d.read) d.read = {}; if (!d.days) d.days = {};
    var now = new Date();
    var ds = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
    function box() {
      var b = document.getElementById("acsLsnProg");
      if (!b) {
        b = document.createElement("div"); b.id = "acsLsnProg"; b.className = "lsn-prog";
        var m = document.querySelector("main") || document.body; m.appendChild(b);
      }
      return b;
    }
    function count() { var n = 0, k; for (k in d.read) { if (d.read.hasOwnProperty(k)) n++; } return n; }
    function paint(justEarned) {
      var n = count();
      var head = justEarned ? "✓ यह पाठ पढ़ा (+10 अंक)"
        : (d.read[path] ? "✓ यह पाठ आप पढ़ चुके हैं" : "📖 यह पाठ पढ़ते रहिए");
      box().innerHTML = "<b>" + head + "</b><br>आपके कुल अंक: " + (n * 10) + " · पाठ पढ़े: " + n +
        " &nbsp;<a href=\"/dashboard/\">📈 मेरी पूरी प्रगति</a>";
    }
    function mark() {
      if (d.read[path]) return;
      d.read[path] = Date.now(); d.days[ds] = 1;
      try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
      paint(true);
      flPaint();   /* (v1.2) तैरता ⏱ तुरंत हरा हो */
    }
    paint(false);
    /* ── (v1.2, Founder) तैरता ⏱ — "अंधा पेज" इलाज ──
       ऊपर: पेज पर बीता समय (हमेशा गिनता, दर्ज-बाद भी);
       नीचे: 25s उल्टी-गिनती/"नीचे तक" इशारा → दर्ज पर हरा ✅ (+10)।
       style JS से inject — CSS-कड़ी न भी हो तो चले (गूँगा-fallback निषेध)। */
    /* ── (v1.3, Founder हलचल-नियम) सक्रिय-सेकंड इंजन ──
       चले तभी: पिछली हलचल <10s + tab दिखता + बैठक-छत (30 मि) बाक़ी।
       हर 10 सक्रिय-सेकंड व पन्ना-छोड़ते समय d.time[कोर्स-घर] में बचत। */
    var home = path.slice(0, path.lastIndexOf("/") + 1);
    if (!d.time) d.time = {};
    var baseT = Number(d.time[home]) || 0;
    var sess = 0, accT = 0, lastAct = Date.now(), CAPS = 30 * 60;
    function poke(){ lastAct = Date.now(); }
    ["touchstart","mousemove","scroll","keydown","click"].forEach(function (ev) {
      window.addEventListener(ev, poke, { passive: true });
    });
    function flushT(){
      if (accT <= 0) return;
      d.time[home] = (Number(d.time[home]) || 0) + accT; accT = 0;
      try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    }
    function two(n){ n = Math.floor(n) % 60; return (n < 10 ? "0" : "") + n; }
    function flBox(){
      var f = document.getElementById("acsLsnTimer");
      if (!f) {
        var st = document.createElement("style");
        st.textContent =
          "#acsLsnTimer{position:fixed;right:12px;bottom:12px;z-index:9999;" +
          "background:#0B1F3A;color:#F5F7FA;border:2px solid #F9A825;border-radius:16px;" +
          "padding:10px 14px;font-size:18px;font-weight:900;line-height:1.5;" +
          "box-shadow:0 4px 14px rgba(0,0,0,.35);text-align:center;max-width:78vw}" +
          "#acsLsnTimer .fl2{display:block;font-size:16px;font-weight:700;color:#F9A825}" +
          "#acsLsnTimer.done{background:#2E7D32;border-color:#66BB6A}" +
          "#acsLsnTimer.done .fl2{color:#F5F7FA}";
        document.head.appendChild(st);
        f = document.createElement("div"); f.id = "acsLsnTimer";
        document.body.appendChild(f);
      }
      return f;
    }
    function fmtT(sec){ var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
      return h ? (h + " घं " + m + " मि") : (m + " मि"); }
    function flPaint(running){
      var f = flBox();
      var clock = "⏱ " + Math.floor(sess / 60) + ":" + two(sess) + (running ? "" : " ⏸");
      var total = '<span class="fl2">कोर्स कुल: ' + fmtT(baseT + sess) + "</span>";
      if (d.read[path]) {
        f.className = "done";
        f.innerHTML = clock + '<span class="fl2">✅ पाठ दर्ज (+10 अंक)</span>' + total;
      } else {
        var rem = Math.max(0, 25 - sess);
        f.className = "";
        f.innerHTML = clock + '<span class="fl2">📖 ' + rem + ' सेकंड (पढ़ते हुए) या नीचे तक, फिर दर्ज</span>' + total;
      }
    }
    var done = !!d.read[path];
    function chk() {
      if (done) return;
      if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 140)) { done = true; mark(); }
    }
    window.addEventListener("scroll", chk, false);
    setInterval(function () {
      var running = (Date.now() - lastAct) < 10000 &&
                    document.visibilityState !== "hidden" && sess < CAPS;
      if (running) {
        sess++; accT++;
        if (accT >= 10) flushT();
        if (!done && sess >= 25) { done = true; mark(); }
      }
      flPaint(running);
    }, 1000);
    document.addEventListener("visibilitychange", function () { if (document.hidden) flushT(); });
    window.addEventListener("pagehide", flushT);
    flPaint(true);
  } catch (e) {}
})();

/* ═══ (30-Jul तुरंत-2, Founder) हर पाठ-पन्ने पर वापसी-बटन — v4.0 वापसी-पता नियम का कोर्स-रूप ═══ */
(function(){
  try{
    if(document.getElementById("lsnBackHome")) return;
    var back="/dashboard/";
    try{ var b=localStorage.getItem("acs_back_home"); if(b && b.indexOf("/dashboard/")===0) back=b; }catch(e){}
    var a=document.createElement("a");
    a.id="lsnBackHome"; a.href=back; a.textContent="↩ मेरा पैनल";
    a.style.cssText="position:fixed;left:12px;bottom:12px;z-index:9999;background:#0B1F3A;color:#fff;"+
      "font-weight:800;font-size:17px;padding:10px 16px;border-radius:999px;text-decoration:none;"+
      "box-shadow:0 4px 12px rgba(0,0,0,.35);font-family:'Noto Sans Devanagari',sans-serif";
    document.body.appendChild(a);
  }catch(e){}
})();

/* ═══ (05-Aug, Founder-ऑडिट) नीचे-nav में "अध्याय-सूची" वापसी-बटन — सब कोर्सों पर।
   होल: पाठ के अंत में सिर्फ़ ←पिछला/अगला→ थे; सूची-वापसी कड़ी सिर्फ़ ऊपर थी।
   इलाज साझा-असेट से (v3.2-घ4) — कोई पाठ-HTML regen नहीं; './' = उसी कोर्स का index। ═══ */
(function(){
  try{
    if(document.getElementById("lsnBackList")) return;
    var nav=document.querySelector("nav.lsn-nav");
    if(!nav) return; /* पुराने ढाँचे के पाठ — उनका exit-nav अलग दर्ज होल */
    var a=document.createElement("a");
    a.id="lsnBackList"; a.href="./";
    a.className="lsn-navbtn";
    a.textContent="📚 अध्याय-सूची";
    a.style.cssText="background:#F9A825;color:#0B1F3A;font-weight:800";
    var nxt=nav.querySelector(".lsn-next");
    if(nxt){ nav.insertBefore(a,nxt); } else { nav.appendChild(a); }
  }catch(e){}
})();

/* ═══ (27-Oct, Founder) reaction-पट्टी 👍👎💬🔗 v1.0 — साझा-असेट (v3.2-घ4):
   हर पाठ-HTML अछूता। पसंद/नापसंद = device-local राय (DPDP; बेनाम गिनती
   server-दौर के analytics-hook से) · 💬 = WhatsApp-सुझाव (असली रास्ता —
   बच्चों के खुले comment-board का जोखिम नहीं) · 🔗 = navigator.share,
   fallback WhatsApp। nav.lsn-nav न हो (legacy ढाँचा) तो चुपचाप नहीं बनती। ═══ */
(function(){
  try{
    if(document.getElementById("lsnReact")) return;
    var nav=document.querySelector("nav.lsn-nav");
    if(!nav) return;
    var KEY="acsReact:"+location.pathname;
    var cur=""; try{ cur=localStorage.getItem(KEY)||""; }catch(e){}
    var ttl=(document.title||"ACS पाठ").split("|")[0].replace(/\s+$/,"");
    var url=location.origin+location.pathname;
    var WAPP="https://wa.me/919431210092?text=";

    var box=document.createElement("div");
    box.id="lsnReact"; box.className="lsn-react";
    box.innerHTML=
      '<p class="lsn-react-q">यह पाठ कैसा लगा?</p>'+
      '<div class="lsn-react-row">'+
      '<button type="button" id="rxLike" class="lsn-rbtn" aria-pressed="false">👍 <span>पसंद</span></button>'+
      '<button type="button" id="rxDis" class="lsn-rbtn" aria-pressed="false">👎 <span>नापसंद</span></button>'+
      '<a id="rxCmt" class="lsn-rbtn" target="_blank" rel="noopener" href="'+WAPP+
        encodeURIComponent("पाठ पर मेरी बात/सवाल: "+ttl+": "+url)+'">💬 <span>कमेंट</span></a>'+
      '<button type="button" id="rxShare" class="lsn-rbtn">🔗 <span>शेयर</span></button>'+
      '</div>'+
      '<p id="rxNote" class="lsn-react-note" style="display:none"></p>';
    nav.parentNode.insertBefore(box,nav);

    var L=document.getElementById("rxLike"), D=document.getElementById("rxDis"),
        S=document.getElementById("rxShare"), N=document.getElementById("rxNote");
    function paint(){
      L.className="lsn-rbtn"+(cur==="like"?" lsn-ron":"");
      D.className="lsn-rbtn"+(cur==="dis"?" lsn-roff":"");
      L.setAttribute("aria-pressed",cur==="like"?"true":"false");
      D.setAttribute("aria-pressed",cur==="dis"?"true":"false");
    }
    function note(msg){ N.textContent=msg; N.style.display="block"; }
    function vote(v){
      cur=(cur===v)?"":v;
      try{ localStorage.setItem(KEY,cur); }catch(e){}
      paint();
      if(cur==="like") note("धन्यवाद! आपकी राय दर्ज हुई।");
      else if(cur==="dis") note("राय दर्ज। क्या सुधारें? 💬 कमेंट से बताइए। हम पढ़ते हैं।");
      else N.style.display="none";
    }
    L.onclick=function(){ vote("like"); };
    D.onclick=function(){ vote("dis"); };
    S.onclick=function(){
      var done=false;
      try{
        if(navigator.share){ navigator.share({title:ttl,url:url}); done=true; }
      }catch(e){}
      if(!done){
        try{ window.open(WAPP+encodeURIComponent(ttl+": "+url),"_blank"); }catch(e){}
      }
    };
    paint();
  }catch(e){}
})();

/* ═══ (05-Aug, Founder) पाठ-अंत 5-प्रश्न quiz-इंजन v1.0 — साझा-असेट (v3.2-घ4)।
   प्रश्न परत-3 shards में: /assets/twv_quiz/twvq_ch(अध्याय).js — वही भंडार आगे
   120-प्रश्न परीक्षा का स्रोत (एक चीज़ = एक जगह)। shard न बना हो तो पेज चुपचाप
   पहले जैसा (ईमानदार-चुप); जवाब-जाँच device पर, कोई server नहीं। ═══ */
(function(){
  try{
    if(location.pathname.indexOf("/courses/hi/two-wheeler/")!==0) return;
    var m=location.pathname.match(/twv-([0-9]+[a-z]?)-/);
    if(!m) return;
    var ch=m[1], file=location.pathname.split("/").pop();
    var sc=document.createElement("script");
    sc.src="/assets/twv_quiz/twvq_ch"+ch+".js";
    sc.onload=function(){
      try{
        var bank=(window.TWV_QUIZ||{})["ch"+ch]; if(!bank) return;
        var qs=bank[file]; if(!qs||qs.length!==5) return;
        var nav=document.querySelector("nav.lsn-nav"); if(!nav||document.getElementById("twvQuiz")) return;
        var box=document.createElement("section");
        box.id="twvQuiz"; box.className="lsn-sec";
        box.style.cssText="border:2px solid #1565C0;border-radius:14px;background:#F5F7FA;padding:14px";
        var h=document.createElement("h2"); h.textContent="📝 पाठ-परीक्षा: 5 प्रश्न"; box.appendChild(h);
        var tip=document.createElement("p"); tip.style.fontSize="17px";
        tip.textContent="हर प्रश्न में सही उत्तर पर टच करें। यही प्रश्न आगे कोर्स की बड़ी परीक्षा में भी आ सकते हैं।";
        box.appendChild(tip);
        var score=0, done=0;
        function mkQ(idx,item){
          var wrap=document.createElement("div");
          wrap.style.cssText="margin:14px 0;padding:10px;border-radius:10px;background:#fff;border:1px solid rgba(11,31,58,.15)";
          var qp=document.createElement("p");
          qp.style.cssText="font-weight:800;font-size:18px;color:#0B1F3A;margin:0 0 8px";
          qp.textContent="प्रश्न-"+(idx+1)+": "+item.q; wrap.appendChild(qp);
          var locked=false;
          for(var j=0;j<item.o.length;j++){
            (function(j){
              var b=document.createElement("button");
              b.type="button"; b.textContent=item.o[j];
              b.style.cssText="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;"+
                "font-size:17px;border-radius:9px;border:1px solid #1565C0;background:#fff;color:#0B1F3A;"+
                "font-family:inherit;cursor:pointer";
              b.onclick=function(){
                if(locked) return; locked=true; done++;
                var kids=wrap.getElementsByTagName("button");
                for(var k=0;k<kids.length;k++){ kids[k].disabled=true; kids[k].style.cursor="default"; }
                if(j===item.a){ score++; b.style.background="#2E7D32"; b.style.color="#F5F7FA"; b.textContent="✅ "+item.o[j]; }
                else{
                  b.style.background="#8b1a1a"; b.style.color="#F5F7FA"; b.textContent="❌ "+item.o[j];
                  var c=kids[item.a]; c.style.background="#2E7D32"; c.style.color="#F5F7FA"; c.textContent="✅ "+item.o[item.a];
                }
                if(done===5){
                  var r=document.getElementById("twvQuizRes");
                  r.textContent=(score===5?"🏆 ":"")+"आपके अंक: "+score+" / 5"+(score<5?"। ग़लत वालों के खंड दोबारा पढ़ लें।":"। शाबाश!");
                  r.style.display="block";
                }
              };
              wrap.appendChild(b);
            })(j);
          }
          return wrap;
        }
        for(var i=0;i<5;i++){ box.appendChild(mkQ(i,qs[i])); }
        var res=document.createElement("p"); res.id="twvQuizRes";
        res.style.cssText="display:none;font-size:19px;font-weight:800;color:#0B1F3A;background:rgba(249,168,37,.25);"+
          "border-left:4px solid #F9A825;border-radius:8px;padding:10px 12px";
        box.appendChild(res);
        nav.parentNode.insertBefore(box,nav);
      }catch(e){}
    };
    sc.onerror=function(){}; /* shard अभी न बना हो — पेज वैसा ही */
    document.head.appendChild(sc);
  }catch(e){}
})();

/* ═══ (03-Aug, Founder) टू-व्हीलर हीरो-इमेज loader — साझा-असेट-लाभ नियम (v3.2-घ4):
   466 पाठ-HTML अछूते; चित्र-लाइब्रेरी सिर्फ़ इसी कोर्स के पेजों पर उतरती है। ═══ */
(function(){
  try{
    if(location.pathname.indexOf("/courses/hi/two-wheeler/")!==0) return;
    var sc=document.createElement("script");
    sc.src="/assets/twv-hero.js"; sc.defer=true;
    document.head.appendChild(sc);
  }catch(e){}
})();

/* ═══ (25-Nov-2026, v1.7) डिजिटल मित्र वीडियो-loader (VQR): साझा-असेट-लाभ नियम।
   109 पाठ-HTML अछूते; player सिर्फ़ इसी कोर्स के पाठ-पन्नों पर उतरता है। ═══ */
(function(){
  try{
    var dmt=/^\/courses\/hi\/digital-mitra-basic\/dmt-\d{1,2}-\d{2}-[a-z0-9-]+\.html$/.test(location.pathname);
    var pl0=/^\/courses\/hi\/first-code\/pl0-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v1.9 */
    var dca=/^\/courses\/hi\/digital\/dca\/dca-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.2 */
    var ecm=/^\/courses\/hi\/digital\/ecom\/ecm-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.3 */
    var twv=/^\/courses\/hi\/two-wheeler\/twv-\d{2}[a-z]?-\d{2}(?:-\d)?-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.4 */
    var wld=/^\/courses\/hi\/welding\/wld-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.5 */
    var fwd=/^\/courses\/hi\/four-wheeler-driver\/fwd-\d{2}-\d{2}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.6 */
    var msh=/^\/courses\/hi\/mushroom-cultivation-marketing\/msh-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.7 */
    var aidm=/^\/courses\/hi\/digital\/ai-digital-master\/aidm-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v2.8 */
    var tg=/^\/courses\/hi\/(silai-katai-dress-making|silai-vyavsay-boutique)\/tg-\d{3}-[a-z0-9-]+\.html$/.test(location.pathname);   /* v3.0 */
    if(!dmt && !pl0 && !dca && !ecm && !twv && !wld && !fwd && !msh && !aidm && !tg) return;
    if(document.getElementById("vqrCss")) return;
    var l=document.createElement("link");
    l.id="vqrCss"; l.rel="stylesheet"; l.href="/assets/vqr-player.css";
    document.head.appendChild(l);
    var sc=document.createElement("script");
    sc.src="/assets/vqr-player.js"; sc.defer=true;
    document.head.appendChild(sc);
  }catch(e){}
})();

/* ═══ v1.8 (Founder, 25-Nov): laptop पर बाईं पाठ-सूची (course-toc.js; फ़ोन पर वह ख़ुद कुछ नहीं उतारती)।
   v2.0 (30-Nov): पायथन (first-code) पर भी। v2.1 (30-Nov, "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"):
   अब अपना अलग loader — वीडियो-player से अलग, ताकि बिना वीडियो-सूची वाले कोर्सों पर सिर्फ़ पाठ-सूची उतरे।
   छह और कोर्स: ई-कॉमर्स, वेल्डिंग, टू-व्हीलर, मशरूम, चार-पहिया चालक, DCA। कौन-सा पन्ना सूची में है,
   यह course-toc.js ख़ुद data से जाँचता है (पुराने पते की पर्ची/परिचय-पन्ने पर कुछ नहीं उतरता)। ═══ */
(function(){
  try{
    var TOC=/^\/courses\/hi\/(digital-mitra-basic|first-code|digital\/ecom|welding|two-wheeler|mushroom-cultivation-marketing|four-wheeler-driver|digital\/dca|digital\/ai-digital-master|silai-katai-dress-making|silai-vyavsay-boutique)\/[a-z0-9-]+\.html$/;   /* v2.8: + एआई डिजिटल मास्टर */
    if(!TOC.test(location.pathname) || /\/index\.html$/.test(location.pathname)) return;
    if(document.getElementById("ctocCss")) return;
    var l2=document.createElement("link");
    l2.id="ctocCss"; l2.rel="stylesheet"; l2.href="/assets/course-toc.css";
    document.head.appendChild(l2);
    var s2=document.createElement("script");
    s2.src="/assets/course-toc.js"; s2.defer=true;
    document.head.appendChild(s2);
  }catch(e){}
})();

/* ---- v1.6 lsn-quiz: पाठ के 5 प्रश्नों पर छू-कर जवाब (DMT से; markup data-quiz वाले पेजों पर ही) ---- */
(function(){
  var qzs = document.querySelectorAll('.lsn-quiz .qz');
  if(!qzs.length) return;
  function mark(box, chosen){
    var ans = +box.getAttribute('data-ans');
    var opts = box.querySelectorAll('.qz-opt');
    for(var i=0;i<opts.length;i++){ opts[i].className = 'qz-opt'; }
    var pick = opts[chosen];
    if(chosen === ans){ pick.className = 'qz-opt qz-right'; }
    else { pick.className = 'qz-opt qz-wrong'; opts[ans].className = 'qz-opt qz-show'; }
    var d = box.querySelector('details.qz-ans'); if(d) d.open = true;
  }
  for(var k=0;k<qzs.length;k++){
    (function(box){
      var opts = box.querySelectorAll('.qz-opt');
      for(var i=0;i<opts.length;i++){
        (function(el, idx){
          el.setAttribute('role','button'); el.setAttribute('tabindex','0');
          el.addEventListener('click', function(){ mark(box, idx); });
          el.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); mark(box, idx); } });
        })(opts[i], i);
      }
    })(qzs[k]);
  }
})();
