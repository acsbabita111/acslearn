/* home-awaz.js v1.1 (28-Dec-2026) : होम के तीनों कामों पर 🔊 बटन। फ़ोन की अपनी आवाज़ से शीर्षक सुनाता है।
   उस भाषा की आवाज़ फ़ोन में न हो, तो बटन दिखता ही नहीं (ग़लत भाषा की आवाज़ कभी नहीं)। */
(function () {
  "use strict";
  var y = window.speechSynthesis, lang = (document.documentElement.lang || "hi").toLowerCase().split("-")[0], made = false;
  if (!y || !window.SpeechSynthesisUtterance) return;
  var same = { tl: ["tl", "fil"], he: ["he", "iw"], id: ["id", "in"], zh: ["zh", "cmn"] }[lang] || [lang];
  function voice() {
    var v = y.getVoices() || [], i;
    for (i = 0; i < v.length; i++) if (same.indexOf(String(v[i].lang).replace("_", "-").toLowerCase().split("-")[0]) >= 0) return v[i];
    return null;
  }
  window.ACS_HOME_BOLO = function (t) { var v = voice(), u; if (!v) return; y.cancel(); u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 0.9; y.speak(u); };
  function make() {
    if (made || !voice()) return; made = true;
    Array.prototype.forEach.call(document.querySelectorAll(".kaam .kt"), function (k) {
      var h = k.querySelector("h2"), b = document.createElement("button"), t;
      b.type = "button"; b.className = "suno"; b.textContent = "🔊"; b.setAttribute("aria-label", "🔊 " + h.textContent);
      b.onclick = function () {
        var u = new SpeechSynthesisUtterance(h.textContent), v = voice();
        function off() { clearTimeout(t); b.classList.remove("on"); }
        y.cancel(); if (v) { u.voice = v; u.lang = v.lang; } u.rate = 0.9; u.onend = u.onerror = off;
        b.classList.add("on"); t = setTimeout(off, 8000); y.speak(u);
      };
      h.insertAdjacentElement("afterend", b);
    });
  }
  make(); if ("onvoiceschanged" in y) y.addEventListener ? y.addEventListener("voiceschanged", make) : (y.onvoiceschanged = make);
})();

/* शीर्षक का खेल v1.0 (Founder 28-Dec 13:48: "थोड़ा गेम वाला फीलिंग लाओ"): सुनहरा सिक्का शब्द-दर-शब्द कूदता है, जिस पर उतरे वह शब्द
   उछलता है, आख़िर में हरा वाक्य तारों के साथ फूटता है। 3 बार चलकर रुकता है; शीर्षक दबाने पर फिर चलता है और (आवाज़ हो तो) बोलता है।
   फ़ोन में "कम हलचल" चालू हो, या पुराना ब्राउज़र हो, तो शीर्षक सादा ही रहता है। */
(function () {
  "use strict";
  var h = document.querySelector(".teen h1"), g = h && h.querySelector("span"), calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!g || calm || !h.animate || !window.Promise) return;
  var words = [], rounds = 0, busy = false, timer, text = h.textContent.trim();
  function split(node, box) {
    node.textContent.split(/(\s+)/).forEach(function (t) {
      if (!t) return;
      if (/^\s+$/.test(t)) { box.appendChild(document.createTextNode(" ")); return; }
      var w = document.createElement("i"); w.className = "w"; w.textContent = t; box.appendChild(w); words.push(w);
    });
  }
  var a = document.createDocumentFragment(), gg = document.createElement("span");
  Array.prototype.slice.call(h.childNodes).forEach(function (n) { if (n !== g) split(n, a); });
  split(g, gg); gg.className = "g"; h.textContent = ""; h.appendChild(a); h.appendChild(gg); h.className += " khel";
  var coin = document.createElement("b"); coin.className = "sikka"; coin.setAttribute("aria-hidden", "true"); h.appendChild(coin);
  function stars(x, y, n, far) {
    for (var i = 0; i < n; i++) (function (i) {
      var s = document.createElement("b"), r = 6.283 * i / n + 0.3, c = ["#F9A825", "#2E7D32", "#1565C0"][i % 3];
      s.className = "tara"; s.setAttribute("aria-hidden", "true"); s.style.cssText = "left:" + x + "px;top:" + y + "px;background:" + c; h.appendChild(s);
      s.animate([{ transform: "translate(0,0) scale(.3)", opacity: 1 }, { transform: "translate(" + Math.cos(r) * far * 1.7 + "px," + Math.sin(r) * far * .7 + "px) scale(1.1) rotate(200deg)", opacity: 1, offset: .6 },
        { transform: "translate(" + Math.cos(r) * far * 2 + "px," + (Math.sin(r) * far * .7 + 14) + "px) scale(.2) rotate(320deg)", opacity: 0 }], { duration: 900, easing: "ease-out" }).onfinish = function () { s.remove(); };
    })(i);
  }
  function play() {
    if (busy) return; busy = true; clearTimeout(timer);
    var o = h.getBoundingClientRect(), p = words.map(function (w) { var r = w.getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, y: r.top - o.top, w: r.width, m: r.height / 2 }; });
    var rtl = getComputedStyle(h).direction === "rtl" ? 1 : -1, HOP = 330, k = [], N = p.length, x0 = p[0].x + rtl * (p[0].w / 2 + 26), i;
    var T = function (x, y, s) { return "translate(" + x + "px," + y + "px) " + (s || ""); };
    k.push({ transform: T(x0, p[0].y + p[0].m, "scale(.2)"), opacity: 0, offset: 0, easing: "ease-out" });
    for (i = 0; i < N; i++) {
      var q = i ? p[i - 1] : { x: x0, y: p[0].y + 8 }, top = Math.min(q.y, p[i].y) - 9;
      k.push({ transform: T((q.x + p[i].x) / 2, top, "scale(1) rotateY(180deg)"), opacity: 1, offset: (i + .5) / N, easing: "ease-in" });
      k.push({ transform: T(p[i].x, p[i].y - 4, "scale(1.15,.8) rotateY(360deg)"), opacity: 1, offset: (i + 1) / N, easing: "ease-out" });
    }
    words.forEach(function (w, i) {
      w.animate([{ transform: "none", color: getComputedStyle(w).color }, { transform: "translateY(5px) scale(1.08,.86)", color: "#C77700", offset: .2 }, { transform: "translateY(-8px) scale(.97,1.08)", color: "#C77700", offset: .5 },
        { transform: "translateY(2px) scale(1.02,.97)", offset: .8 }, { transform: "none", color: getComputedStyle(w).color }], { duration: 520, delay: (i + 1) * HOP - 30, easing: "ease-out" });
      setTimeout(function () { stars(p[i].x, p[i].y, 3, 13); }, (i + 1) * HOP);
    });
    coin.animate(k, { duration: N * HOP }).onfinish = function () {
      var G = words.filter(function (w) { return gg.contains(w); }).map(function (w) { return p[words.indexOf(w)]; }), cx = 0; G.forEach(function (r) { cx += r.x / G.length; });
      stars(cx, G[G.length - 1].y + G[0].m, 16, 62);
      gg.animate([{ transform: "scale(1)" }, { transform: "scale(1.16) rotate(-1.5deg)", offset: .25 }, { transform: "scale(.95) rotate(1deg)", offset: .5 }, { transform: "scale(1.05)", offset: .75 }, { transform: "scale(1)" }], { duration: 800, easing: "ease-in-out" })
        .onfinish = function () { busy = false; if (++rounds < 3) timer = setTimeout(auto, 5000); };
    };
  }
  function auto() { if (document.hidden) { timer = setTimeout(auto, 3000); return; } play(); }
  h.addEventListener("click", function () {
    play(); if (window.ACS_HOME_BOLO) window.ACS_HOME_BOLO(text);
  });
  var go = function () { timer = setTimeout(auto, 500); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
})();
