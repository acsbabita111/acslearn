/* udyam-card.js v1.0 (29-Dec-2026): उद्यम-कार्ड की आवाज़ और आगे-पीछे। आवाज़ फ़ोन की अपनी (मुफ़्त); फ़ोन में हिंदी आवाज़ न हो तो साफ़ बताता है। */
(function () {
  "use strict";
  var d = document, U = d.querySelector(".uk"); if (!U) return;
  d.body.classList.add("uk-on");
  var D = U.querySelector(".uk-d"), C = [].slice.call(U.querySelectorAll(".uk-c")), all = U.querySelector(".uk-all"), nb = U.querySelector(".uk-nav b"), P = U.querySelector(".uk-p"), X = U.querySelector(".uk-x");
  var now = 0, seq = 0, run = -1, sab = false, EN = U.lang === "en", W = EN ? ["🔊 Listen", "⏹ Stop", "▶ Listen to all", "This phone has no English voice."] : ["🔊 सुनो", "⏹ रोको", "▶ सब सुनो", "इस फ़ोन में हिंदी आवाज़ नहीं है।"];
  function phone() { return !!X && getComputedStyle(X.parentNode).display !== "none"; }
  function show(i) { now = Math.max(0, Math.min(C.length - 1, i)); if (nb) nb.textContent = (now + 1) + " / " + C.length; if (P) { P.disabled = now === 0; X.disabled = now === C.length - 1; } }
  function go(i) { show(i); if (phone()) D.scrollTo({ left: C[now].offsetLeft - D.offsetLeft - 4, behavior: "smooth" }); else C[now].scrollIntoView({ block: "center", behavior: "smooth" }); }
  function stop() { seq++; if (window.speechSynthesis) speechSynthesis.cancel(); C.forEach(function (c) { c.classList.remove("bol"); var b = c.querySelector(".uk-s"); if (b) b.textContent = W[0]; }); all.textContent = W[2]; run = -1; }
  function text(c) { return [].map.call(c.querySelectorAll(".uk-t small,.uk-t h2,.uk-t p:not(.uk-a)"), function (p) { return p.textContent.trim(); }).filter(Boolean).map(function (t) { return /[।.?!]$/.test(t) ? t : t + (EN ? "." : "।"); }); }
  function voice() { var v = speechSynthesis.getVoices(), k = EN ? /^en/i : /^hi/i, i, a = null; for (i = 0; i < v.length; i++) if (k.test(v[i].lang)) { if (/IN/i.test(v[i].lang)) return v[i]; a = a || v[i]; } return a; }
  function bolo(i) {
    stop(); if (!window.speechSynthesis) { alert(W[3]); return; }
    var v = voice(); if (!v && speechSynthesis.getVoices().length) { sab = false; alert(W[3]); return; }
    var me = seq, L = text(C[i]), k = 0, b = C[i].querySelector(".uk-s"); run = i; C[i].classList.add("bol"); if (b) b.textContent = W[1]; if (sab) all.textContent = W[1];
    (function next() {
      if (me !== seq) return;
      if (k >= L.length) { var s = sab; stop(); if (s && i + 1 < C.length) { go(i + 1); setTimeout(function () { if (sab) bolo(i + 1); }, 600); } else sab = false; return; }
      var u = new SpeechSynthesisUtterance(L[k++]); u.lang = EN ? "en-IN" : "hi-IN"; if (v) u.voice = v; u.rate = 0.92; u.onend = next; u.onerror = function () { if (me === seq) { sab = false; stop(); } }; window.__uk = u; speechSynthesis.speak(u);
    })();
  }
  C.forEach(function (c, i) { var b = c.querySelector(".uk-s"); if (b) b.addEventListener("click", function () { sab = false; if (run === i) stop(); else { show(i); bolo(i); } }); });
  all.addEventListener("click", function () { if (sab) { sab = false; stop(); return; } sab = true; go(now); bolo(now); });
  if (P) { P.addEventListener("click", function () { sab = false; stop(); go(now - 1); }); X.addEventListener("click", function () { sab = false; stop(); go(now + 1); }); }
  var t; D.addEventListener("scroll", function () { if (!phone()) return; clearTimeout(t); t = setTimeout(function () { var i = Math.round(D.scrollLeft / (C[0].offsetWidth + 14)); if (i !== now) { show(i); if (run >= 0 && !sab) stop(); } }, 120); }, { passive: true });
  window.addEventListener("pagehide", stop); if (window.speechSynthesis) speechSynthesis.getVoices(); show(0);
})();
