/* acs-patti.js v1.0 (29-Dec-2026, Founder 19:54: "किसी पेज पर थोड़ा सा भी डायभर्जन नहीं"): जिन पन्नों में साइट की ऊपर-नीचे की पट्टी
   लिखी हुई नहीं थी (नियम-पत्र, रजिस्ट्रेशन, गाइड, वाणी का English पन्ना, प्रिंटर कोर्स का पहला पन्ना, मोटरसाइकिल कोर्स का पहला पन्ना),
   वहाँ यह फ़ाइल वही पट्टी जोड़ती है। रूप और शब्द यहाँ नहीं हैं: वे acs-universal.css, acs-universal.js और links.js में हैं।
   यह पंक्ति पन्नों में generator/lagao_patti.js जोड़ता है। पन्ने के अपने पाठ, नियम और फ़ॉर्म नहीं बदलते। */
(function () {
  "use strict";
  var d = document;
  if (window.top !== window.self || window.__ACS_PATTI) return;
  window.__ACS_PATTI = 1;
  var old = d.querySelector("header.acs-nav"); if (old) return;
  var P = window.ACS_PANEL_I18N, form = /^\/(join|registration-guide)\.html$/.test(location.pathname);
  function seg() { if (form && P && P.lang) window.ACS_SEG = P.lang(); }
  var HEAD = '<div class="acs-nav-in"><a class="acs-brand" href="/"><span class="mark"><img id="acsLogo" src="/logo.png" alt="ACS logo"></span><span class="name" id="acsName" translate="no">Applied Computer School®</span></a><div class="acs-navbtns"></div></div>';
  var h, f, x = [];
  function put() {
    x.forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); }); x = [];
    seg();
    h = d.createElement("header"); h.className = "acs-nav"; h.innerHTML = HEAD;
    var tp = d.createElement("div"); tp.className = "acs-translate-panel"; tp.id = "acsTranslatePanel";
    f = d.createElement("footer"); f.className = "acs-footer"; f.innerHTML = '<div class="wrap"></div>';
    var sc = d.createElement("div"); sc.className = "acs-scrim"; sc.id = "acsScrim"; sc.onclick = function () { acsCloseMenu(); };
    var dr = d.createElement("nav"); dr.className = "acs-drawer"; dr.id = "acsDrawer";
    dr.innerHTML = '<button class="close" type="button" onclick="acsCloseMenu()" aria-label="✕">✕</button><h4 id="acsDrawerTitle"></h4><div id="acsMenuList"></div><a class="login" id="acsLogin" href="/dashboard/"><span class="e">🔑</span> Login</a>';
    var b = d.body, c = getComputedStyle(b);
    /* पन्ने का अपना हाशिया हो तो भी पट्टी किनारे से किनारे तक */
    h.style.cssText = "margin:-" + c.paddingTop + " -" + c.paddingRight + " 0 -" + c.paddingLeft;
    f.style.cssText = "margin:28px -" + c.paddingRight + " -" + c.paddingBottom + " -" + c.paddingLeft;
    b.insertBefore(tp, b.firstChild); b.insertBefore(h, b.firstChild);
    b.appendChild(f); b.appendChild(sc); b.appendChild(dr);
    x = [h, tp, f, sc, dr];
    /* नियम-पत्र और गाइड की पुरानी छोटी "होम" पट्टी अब दोहराव है; रजिस्ट्रेशन में उसी में "नियम पढ़ो" की कड़ी है, वह रहती है */
    var eb = d.querySelector(".exitbar"); if (eb && location.pathname !== "/join.html") eb.style.display = "none";
    var j = d.querySelector(".acs-judo"); if (j) j.parentNode.removeChild(j);
    if (window.acsUniversalInit) acsUniversalInit();
    var t = d.getElementById("acsDrawerTitle"); if (t && !t.textContent) t.textContent = "☰";
    var jd = d.querySelector(".acs-judo"); if (jd) jd.style.margin = "28px -" + c.paddingRight + " 0 -" + c.paddingLeft; if (jd) f.style.marginTop = "0";
    /* अधूरा फ़ॉर्म: बाहर जाने से पहले वही पुराना सवाल */
    if (typeof window.acsExitOk === "function") h.addEventListener("click", ask, true), dr.addEventListener("click", ask, true);
  }
  function ask(e) { var a = e.target.closest && e.target.closest("a[href]"); if (a && !window.acsExitOk(window.ACS_SEG && window.ACS_SEG !== "hi" ? "Leave this form? What you filled will be lost." : "फ़ॉर्म बीच में छूट जाएगा। बाहर जाना है?")) { e.preventDefault(); e.stopPropagation(); } }
  function css(u) { if (d.querySelector('link[href="' + u + '"]')) return; var l = d.createElement("link"); l.rel = "stylesheet"; l.href = u; l.onload = go; l.onerror = go; n++; d.head.appendChild(l); }
  function js(u, ok) { if (ok) return; var s = d.createElement("script"); s.src = u; s.async = false; s.onload = go; s.onerror = go; n++; d.head.appendChild(s); }
  var n = 1;
  function go() { if (--n === 0) { put(); if (form) d.addEventListener("acs-panel-lang", put); } }
  css("/acs-universal.css");
  js("/assets/acs-config.js", window.ACS_CONFIG); js("/assets/links.js", window.ACS_LINKS); js("/assets/acs-universal.js", window.acsUniversalInit);
  go();
})();
