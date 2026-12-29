/* ACS chitra-kors: wapsi ke raaste (peeche, home, panel, sab paath). Har panne par yahi ek jagah. */
(function () {
  "use strict";
  var d = document, L = (d.documentElement.lang || "hi").slice(0, 2);
  /* (29-Dec-2026) course ka pehla panna: saari site jaisi upar-neeche ki patti */
  if (/\/two-wheeler\/(index\.html)?$/.test(location.pathname) && !d.querySelector("header.acs-nav")) { var ps = d.createElement("script"); ps.src = "/assets/acs-patti.js"; d.head.appendChild(ps); }
  var T = { hi: ["परीक्षा से बाहर जाना है?", "आपके जवाब इसी फ़ोन में सुरक्षित हैं। समय चलता रहेगा।", "▶ परीक्षा जारी रखो", "बाहर"], en: ["Leave the exam?", "Your answers are safe on this phone. The time keeps running.", "▶ Go on with the exam", "Exit"], gu: ["પરીક્ષામાંથી બહાર જવું છે?", "તમારા જવાબ આ જ ફોનમાં સુરક્ષિત છે. સમય ચાલતો રહેશે.", "▶ પરીક્ષા ચાલુ રાખો", "બહાર"] }[L] || null;
  if (!T) return;
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-back]"); if (!a) return;
    var ok = false; try { ok = d.referrer && new URL(d.referrer).origin === location.origin && history.length > 1; } catch (x) { }
    if (ok) { e.preventDefault(); history.back(); }
  });
  /* poora parda: hamesha dikhne wala menu button */
  var deck = d.getElementById("deck");
  if (deck) {
    var m = d.createElement("button"); m.type = "button"; m.className = "cmenu"; m.textContent = "☰"; m.setAttribute("aria-label", { hi: "मेन्यू", en: "Menu", gu: "મેનૂ" }[L]);
    m.onclick = function () { deck.click(); }; d.body.appendChild(m);
  }
  /* pariksha ke beech mein: bahar jaane ka raasta, poochhkar */
  var bar = d.getElementById("bar"), ask = d.getElementById("ask");
  if (bar && ask) {
    var x = d.createElement("button"); x.type = "button"; x.className = "xbtn"; x.textContent = "✕ " + T[3];
    var o = d.createElement("div"); o.className = "xask"; o.hidden = true;
    o.innerHTML = "<div><h2>" + T[0] + "</h2><p>" + T[1] + '</p><button type="button">' + T[2] + "</button>" + d.querySelector(".raasta").outerHTML + "</div>";
    x.onclick = function () { o.hidden = false; }; o.querySelector("button").onclick = function () { o.hidden = true; };
    bar.appendChild(x); d.body.appendChild(o);
  }
})();
