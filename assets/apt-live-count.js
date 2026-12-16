/* /assets/apt-live-count.js v1.0 (10-Dec-2026) · मूल भाषा: हिंदी · हाथ से बना छोटा साझा असेट (पन्ने generator से)
   Founder (10-Dec-2026): "फिक्स को लाइव गिनती लगा दो। जो सही होगा वही दिखेगा।"
   काम: करियर-पन्ने पर छपी प्रश्न-गिनती (build-समय की) को live server की गिनती से बदलना।
   - script-tag पर data-apt-lang (जिस भाषा का भंडार) और data-apt-baked (पन्ने पर छपा अंक, जैसे "22,729")।
   - server: aptGate {bankInfo: <कोड>} → result.bank.count (सिर्फ़ गिनती; कोई प्रश्न, नाम या निजी जानकारी नहीं जाती, न आती)।
   - गिनती ठीक मिले तो पन्ने के पाठ में छपा अंक नए अंक से बदलता है (अंक ASCII, भारतीय अल्पविराम: 22,729)।
   - server न मिले, देर हो, या जवाब अजीब हो: कुछ नहीं बदलता, छपा अंक ही रहता है।
   - एक session में 6 घंटे तक दोबारा server से नहीं पूछता (sessionStorage)। */
(function () {
  "use strict";
  try {
    var me = document.currentScript || document.querySelector("script[data-apt-lang][data-apt-baked]");
    if (!me) return;
    var lang = me.getAttribute("data-apt-lang") || "", baked = me.getAttribute("data-apt-baked") || "";
    if (!/^[a-z]{2,3}$/.test(lang) || !/^[0-9][0-9,]*$/.test(baked)) return;
    var URL = "https://us-central1-acslearn-platform.cloudfunctions.net/aptGate";
    var KEY = "acs_aptc_" + lang, TTL = 6 * 3600 * 1000;

    /* भारतीय अल्पविराम: 3467 → 3,467 · 22729 → 22,729 · 1234567 → 12,34,567 (build का toLocaleString("en-IN") जैसा) */
    function fmt(n) {
      var s = String(n), last = s.slice(-3), rest = s.slice(0, -3);
      if (!rest) return last;
      return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last;
    }
    function good(n) { return typeof n === "number" && n > 0 && n < 100000000 && Math.floor(n) === n; }
    function apply(n) {
      if (!good(n)) return;
      var s = fmt(n);
      if (s === baked || !document.body) return;
      var skip = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
      var stack = [document.body], node, i, k;
      while (stack.length) {
        node = stack.pop();
        for (i = 0; i < node.childNodes.length; i++) {
          k = node.childNodes[i];
          if (k.nodeType === 3) {
            if (k.nodeValue.indexOf(baked) >= 0) k.nodeValue = k.nodeValue.split(baked).join(s);
          } else if (k.nodeType === 1 && !skip[k.nodeName.toUpperCase()]) {
            stack.push(k);
          }
        }
      }
      baked = s;
    }
    function remember(n) {
      try { sessionStorage.setItem(KEY, JSON.stringify({ n: n, t: Date.now() })); } catch (e) {}
    }
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (c && good(c.n) && Date.now() - c.t < TTL) { apply(c.n); return; }
    } catch (e) {}

    function done(text) {
      try {
        var j = JSON.parse(text), b = j && j.result && j.result.bank;
        if (b && good(b.count)) { apply(b.count); remember(b.count); }
      } catch (e) {}
    }
    var body = JSON.stringify({ data: { bankInfo: lang } });
    if (window.fetch) {
      var ctl = window.AbortController ? new AbortController() : null;
      var tm = setTimeout(function () { try { if (ctl) ctl.abort(); } catch (e) {} }, 9000);
      window.fetch(URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: body, signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (t) { clearTimeout(tm); if (t) done(t); })
        ["catch"](function () { clearTimeout(tm); });
    } else {
      var x = new XMLHttpRequest();
      x.open("POST", URL, true);
      x.setRequestHeader("Content-Type", "application/json");
      x.timeout = 9000;
      x.onload = function () { if (x.status >= 200 && x.status < 300) done(x.responseText); };
      x.send(body);
    }
  } catch (e) {}
})();
