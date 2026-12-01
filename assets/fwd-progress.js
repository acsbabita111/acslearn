/* ============================================================
   ACS fwd-progress.js v1.0 · 01-Dec-2026 · चार पहिया पेशेवर चालक कोर्स का घर (कोर्स-परिचय): प्रगति-रंग
   ------------------------------------------------------------
   Founder-नियम (13-Aug-2026), वेल्डिंग जैसा (इस कोर्स में टिक-डिब्बे नहीं, "पढ़ा" = पूरा):
   • पढ़ा हुआ पाठ              → सूची में हरा
   • अभी बाक़ी                 → काला (सामान्य)
   • आगे बढ़ गए पर यह छूट गया → लाल
   जिस अध्याय में आख़िरी पढ़ा पाठ है, वह अपने-आप खुलता है (नया पढ़ने वाला: अध्याय-1)।
   ------------------------------------------------------------
   device-local नियम (v3.2): सिर्फ़ localStorage पढ़ता है (course-lesson.js की चाबी acs_learn_progress),
   कुछ लिखता नहीं, server नहीं। रूप (CSS) पन्ने में ही है; यह सिर्फ़ रंग की class लगाता है। ES5 (Android-8)।
   ============================================================ */
(function () {
  "use strict";
  try {
    if (location.pathname.indexOf("/courses/hi/four-wheeler-driver/") !== 0) return;
    if (!document.querySelector('[data-course-index="four-wheeler-driver"]')) return;
    var read = {};
    try { read = (JSON.parse(localStorage.getItem("acs_learn_progress") || "{}").read) || {}; } catch (e) { read = {}; }
    var base = location.pathname.replace(/[^\/]*$/, "");
    var links = document.querySelectorAll("a.crs-lsn[data-num]");
    var last = -1, i, done = [];
    for (i = 0; i < links.length; i++) {
      done[i] = !!read[base + links[i].getAttribute("href")];
      if (done[i]) last = i;
    }
    for (i = 0; i < links.length; i++) {
      if (done[i]) links[i].className += " fwd-g";
      else if (i < last) links[i].className += " fwd-r";
    }
    var a = links[last >= 0 ? last : 0], d = a;
    while (d && d.nodeName !== "DETAILS") d = d.parentNode;
    if (d) d.setAttribute("open", "");
  } catch (e) {}
})();
