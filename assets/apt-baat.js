/* /assets/apt-baat.js v1.0 (28-Dec-2026) : करियर टेस्ट के पन्ने पर दीदी की बातचीत।
   Founder 16:42: "पेज स्टूडेंट से बात करे और टेस्ट देने के लिए मजबूर कर दे"; 16:55: "एक ही पेज रहे"।
   एक पर्दा = एक बात = एक बड़ा बटन। पाठ: window.BT_S (generator/data/apt_baat से, lib_apt_ek.js पन्ने में लिखता है)।
   आवाज़ और प्रश्न का पर्दा assets/apt-ui.js का है। जवाब, गिनती, server की कोई बात यहाँ नहीं। ES5। */
(function () {
  "use strict";
  var UI = window.ACS_APT_UI, T = window.BT_S || {}, PH = "/assets/home-photo/ladki_computer.webp", Q = window.BT_Q || "";
  if (!UI) return;
  var CALM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(i) { return document.getElementById(i); }
  function S(k, n) { return String(T[k] == null ? "" : T[k]).replace("{n}", n); }
  /* शब्द एक-एक करके आते हैं; जिन भाषाओं में शब्दों के बीच ख़ाली जगह नहीं, वहाँ पूरा वाक्य एक साथ */
  function words(t) { var d = 0; return t.split(" ").map(function (w) { d += .07; return '<span class="w" style="animation-delay:' + d.toFixed(2) + 's">' + w + "</span>"; }).join(" "); }
  function head(tag, a, b) { return "<" + tag + ">" + words(a) + " <em>" + words(b) + "</em></" + tag + ">"; }
  /* पर्दा: फ़ोटो, बुलबुला (h), उसके नीचे बटन वग़ैरह (rest) */
  function shell(h, rest) {
    return '<div class="bt"><div class="bt-ph"><img src="' + PH + '" width="800" height="450" alt=""><button type="button" class="bt-ear aq-ear" aria-label="' + (UI.listen || "") + '">' + UI.ear + "</button></div>" +
      '<div class="bt-tx"><div class="bt-bub">' + h + "</div>" + rest + UI.note() + "</div></div>";
  }
  function cr(tul, jan) { document.body.classList.remove("apt-li"); var c = $("cr"), t = $("tulna"), j = $("jankari"); if (c) c.style.display = tul || jan ? "" : "none"; if (t) t.style.display = tul ? "" : "none"; if (j) j.style.display = jan ? "" : "none"; }
  /* छोटे फ़ोन पर लंबी भाषा: फ़ोटो और अक्षर थोड़े छोटे, ताकि बड़ा बटन पहले ही पर्दे पर दिखे */
  function fit(box) { var g = box.querySelector(".bt-go"), w = box.querySelector(".bt"), k; if (!g || !w) return; for (k = 1; k < 3 && g.getBoundingClientRect().bottom + (window.pageYOffset || 0) > window.innerHeight - 6; k++) w.className = "bt bt-c" + k; }
  function put(box, h, say) { box.innerHTML = h; fit(box); try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(box); }); } catch (e) {} UI.say(say.map(function (t) { return { t: t }; })); }
  function top() { try { window.scrollTo(0, 0); } catch (e) {} }
  /* ---- 10 टेस्ट वाला हिस्सा ---- */
  function tulna(start) {
    var t = $("tulna"), b, v; if (!t) return;
    if (window.IntersectionObserver && !t._o) { t._o = new IntersectionObserver(function (l) { if (l[0].isIntersecting) t.classList.add("in2"); }, { threshold: .05 }); t._o.observe(t); } else if (!t._o) t.classList.add("in2");
    b = t.querySelector(".b"); if (b) b.onclick = function (e) { e.preventDefault(); start(); };
    v = t.querySelector(".v"); if (v) v.onclick = function () { UI.say(String(t.getAttribute("data-say") || "").split("|").map(function (x) { return { t: x }; })); };
  }
  var N = { 1: 1, 6: 1, 12: 1, 18: 1, 23: 1 };
  window.ACS_APT_BAAT = {
    S: S, shell: shell, head: head, cr: cr,
    /* login किया हुआ व्यक्ति भीतर: बातचीत का डिब्बा छिपे, असली टेस्ट दिखे */
    andar: function (on) { if (!on) document.body.classList.remove("apt-li"); document.body.classList[on ? "add" : "remove"]("apt-in"); },
    gate: function (box, n, at, f) {
      put(box, shell(n ? head("h1", S("bRa"), S("bRb", at)) + "<p>" + S("bRp", n) + "</p>" : head("h1", S("b1a"), S("b1b")) + "<p>" + S("b1p") + "</p>",
        '<button type="button" class="bt-go" id="bt-go">' + (n ? S("bAge") : S("bGo")) + '</button><a class="bt-l" href="#tulna">' + S("bTul") + " ↓</a>"),
        n ? [S("bRa") + " " + S("bRb", at), S("bRp", n), S("bHara")] : [S("b1a") + " " + S("b1b"), S("b1p"), S("bHara")]);
      $("bt-go").onclick = f; cr(1, 1); tulna(f);
    },
    has: function (n) { return N[n] === 1; },
    /* शाबाशी: आवाज़ पूरी हो तब आगे (ज़्यादा से ज़्यादा 7 सेकंड); दबाने पर तुरंत आगे */
    sab: function (n, f) {
      var d = document.createElement("div"), a = S("s" + n + "a"), b = S("s" + n + "b"), done = 0, i, t0 = Date.now(), iv;
      function go() { if (done) return; done = 1; clearInterval(iv); UI.stop(); if (d.parentNode) d.parentNode.removeChild(d); f(); }
      if (!a) { f(); return; }
      d.className = "sb"; d.setAttribute("role", "status"); d.innerHTML = '<span class="didi" aria-hidden="true"></span><b>' + a + "</b><span>" + b + "</span>"; document.body.appendChild(d);
      if (!CALM && d.animate) for (i = 0; i < 26; i++) {
        var s = document.createElement("i"), g = 6.283 * i / 26, q = 170 + (i % 4) * 70, x = Math.cos(g) * q, y = Math.sin(g) * q;
        s.style.background = ["#F9A825", "#fff", "#1565C0"][i % 3]; d.appendChild(s);
        s.animate([{ transform: "translate(0,0) scale(.3)", opacity: 1 }, { transform: "translate(" + x + "px," + y + "px) rotate(300deg)", opacity: 1, offset: .7 }, { transform: "translate(" + x * 1.2 + "px," + (y + 140) + "px) rotate(500deg)", opacity: 0 }], { duration: 1700, easing: "ease-out", fill: "forwards" });
      }
      UI.say([{ t: a }, { t: b }]); d.onclick = go;
      iv = setInterval(function () { var z = window.speechSynthesis, k = z && (z.speaking || z.pending), t = Date.now() - t0; if (t > 7000 || (t > 2200 && !k)) go(); }, 200);
    },
    /* अभ्यास पूरा: अब असली टेस्ट */
    pul: function (box, again) {
      put(box, shell(head("h2", S("e1"), S("e2")) + "<p>" + S("eP") + "</p>",
        '<button type="button" class="bt-go" id="bt-go">' + S("eGo") + '</button><button type="button" class="bt-l" id="bt-ag">' + S("eAg") + "</button>"), [S("e1") + " " + S("e2"), S("eP"), S("bHara")]);
      top(); cr(0, 1); $("bt-ag").onclick = again;
      $("bt-go").onclick = function () { if (location.hash === "#apt-full") window.ACS_APT_BAAT.khata(box); else location.hash = "#apt-full"; };
    },
    /* बिना login: खाता बनाओ या लॉगिन करो */
    khata: function (box) {
      put(box, shell(head("h2", S("k1"), S("k2")) + "<p>" + S("kP") + "</p>",
        '<a class="bt-go" id="bt-go" href="/join.html' + Q + '">' + S("kGo") + '</a><a class="bt-l" href="/dashboard/' + Q + '">' + S("kLog") + "</a>"), [S("k1") + " " + S("k2"), S("kP")]);
      top(); cr(0, 1);
    }
  };
})();
