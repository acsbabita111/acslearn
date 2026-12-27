/* ACS: reward coin. Ginti sirf isi phone me; chhoot registration ke baad server se. */
(function () {
  "use strict";
  var X = {"hi": {"left": "{n} दिन बाक़ी", "late": "छूट रोज़ ₹1 घट रही है", "zero": "छूट ख़त्म", "got": "शाबाश! {n} कॉइन", "sum": "कुल", "my": "मेरे कॉइन", "l": [["📚", "₹0", "पढ़ाई मुफ़्त, परीक्षा भी मुफ़्त!"], ["🎓", "₹125", "प्रमाणपत्र प्रिंट करने के"], ["🏅", "₹300", "सालाना गोल्डन बैज भी चाहिए"], ["🎉", "₹25 की छूट", "31 दिन में कोर्स पूरा, तो प्रमाणपत्र ₹100 में"], ["🪙", "6 कॉइन", "हर पाठ के 10 सवाल पूरे करने पर"], ["✍️", "14 कॉइन", "अंतिम परीक्षा पहली बार पूरी देने पर"], ["🏆", "50 कॉइन", "परीक्षा पास करने पर"], ["💰", "250 = ₹25", "10 कॉइन का मतलब ₹1"], ["⏳", "रोज़ −₹1", "31 दिन के बाद छूट घटती है"], ["😮", "छूट ₹0", "25वें दिन छूट ख़त्म, प्रमाणपत्र ₹125"], ["📱", "पहले पाठ से गिनती", "छूट रजिस्ट्रेशन शुरू होने पर मिलेगी"]]}, "en": {"left": "{n} days left", "late": "Dropping ₹1 a day", "zero": "No discount left", "got": "Well done! {n} coins", "sum": "Total", "my": "My coins", "l": [["📚", "₹0", "Learning is free. The exam is free too!"], ["🎓", "₹125", "to print the certificate"], ["🏅", "₹300", "yearly Golden Badge is also needed"], ["🎉", "₹25 off", "Finish in 31 days: certificate for ₹100"], ["🪙", "6 coins", "for the 10 questions of each lesson"], ["✍️", "14 coins", "for finishing the final exam the first time"], ["🏆", "50 coins", "for passing the exam"], ["💰", "250 = ₹25", "10 coins mean ₹1"], ["⏳", "−₹1 a day", "after 31 days"], ["😮", "₹0 off", "on the 25th day; certificate ₹125"], ["📱", "Counts from lesson 1", "Discount is given when registration starts"]]}, "gu": {"left": "{n} દિવસ બાકી", "late": "છૂટ રોજ ₹1 ઘટે છે", "zero": "છૂટ પૂરી", "got": "શાબાશ! {n} કોઇન", "sum": "કુલ", "my": "મારા કોઇન", "l": [["📚", "₹0", "ભણવાનું મફત, પરીક્ષા પણ મફત!"], ["🎓", "₹125", "પ્રમાણપત્ર પ્રિન્ટ કરવાના"], ["🏅", "₹300", "વાર્ષિક ગોલ્ડન બેજ પણ જોઈએ"], ["🎉", "₹25 ની છૂટ", "31 દિવસમાં કોર્સ પૂરો, તો પ્રમાણપત્ર ₹100 માં"], ["🪙", "6 કોઇન", "દરેક પાઠના 10 સવાલ પૂરા કરવા પર"], ["✍️", "14 કોઇન", "છેલ્લી પરીક્ષા પહેલી વાર પૂરી આપવા પર"], ["🏆", "50 કોઇન", "પરીક્ષા પાસ કરવા પર"], ["💰", "250 = ₹25", "10 કોઇન એટલે ₹1"], ["⏳", "રોજ −₹1", "31 દિવસ પછી છૂટ ઘટે છે"], ["😮", "છૂટ ₹0", "25મા દિવસે છૂટ પૂરી, પ્રમાણપત્ર ₹125"], ["📱", "પહેલા પાઠથી ગણતરી", "છૂટ નોંધણી શરૂ થાય ત્યારે મળશે"]]}}, L = (document.documentElement.lang || "hi").slice(0, 2), t = X[L] || X.hi, $ = function (i) { return document.getElementById(i); };
  var K = "acs-mc31-coin", DONE = "acs-mc31-done", DAY = 864e5;
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } }
  function put(v) { try { localStorage.setItem(K, JSON.stringify(v)); } catch (e) { } }
  function full(s) { return 6 * Object.keys(s.l || {}).length + (s.e ? 14 : 0) + (s.p ? 50 : 0); }
  function late(s) { return s.t ? Math.max(0, Math.floor(((s.f || Date.now()) - s.t) / DAY) - 30) : 0; }
  function net(s) { return Math.max(0, full(s) - 10 * late(s)); }
  function save(s) { if (!s.f && full(s) >= 250) s.f = Date.now(); put(s); }
  function box(n, s) { var d = document.createElement("div"); d.className = "coin"; d.style.cssText = "background:#2E7D32;color:#fff;border-radius:16px;padding:12px 14px;margin:12px 0;font-size:27px;font-weight:800;line-height:1.35;text-align:center"; d.textContent = "🪙 " + t.got.replace("{n}", n) + " · " + t.sum + " " + net(s) + " / 250"; return d; }
  var C = window.ACS_COURSE, s = get(K);
  if (C && $("qEnd")) {
    if (!s.t) { s.t = Date.now(); put(s); }
    new MutationObserver(function () {
      if ($("qEnd").hidden) return; s = get(K); s.l = s.l || {}; if (s.l[C.id]) return;
      s.l[C.id] = 1; if (!s.t) s.t = Date.now(); save(s);
      var o = $("qEnd").querySelector(".coin"); if (o) o.remove(); $("score").parentNode.insertBefore(box(6, s), $("score").nextSibling);
      setTimeout(function () { if (!$("qEnd").hidden && !$("vQuiz").hidden) { var a = new Audio((window.ACS_BASE || "awaz/") + "sab/coin-6.mp3"), p = a.play(); if (p) p.catch(function () { }); ["antGo", "qAgain", "qBack2"].forEach(function (i) { if ($(i)) $(i).addEventListener("click", function () { a.pause(); }); }); } }, 5000);
    }).observe($("qEnd"), { attributes: true, attributeFilter: ["hidden"] });
  }
  if (window.EXAM && $("result")) new MutationObserver(function () {
    if ($("result").hidden) return; s = get(K); var n = 0, ok = $("result").className === "ok";
    if (!s.e) { s.e = 1; n += 14; } if (ok && !s.p) { s.p = 1; n += 50; }
    if (!n) return; if (!s.t) s.t = Date.now(); save(s); $("rH").parentNode.insertBefore(box(n, s), $("rH").nextSibling);
  }).observe($("result"), { attributes: true, attributeFilter: ["hidden", "class"] });
  if ($("inaam")) {
    var B = $("inaam"), go = $("go"), draw = function () { s = get(K); var g = late(s), d = s.t ? 31 - Math.floor((Date.now() - s.t) / DAY) : 0;
      B.lastChild.textContent = t.my + ": " + net(s) + " / 250" + (!s.t || s.f ? "" : " · " + (g >= 25 ? t.zero : g ? t.late : t.left.replace("{n}", d))); };
    draw(); addEventListener("pageshow", draw);
    var P = t.l, n = 0, au = new Audio(), box0 = null, tm = 0;
    var shut = function () { clearTimeout(tm); au.pause(); au.onended = null; if (box0) box0.remove(); box0 = null; document.body.style.overflow = ""; B.focus(); };
    var view = function (i) {
      clearTimeout(tm); n = i; var z = n === P.length - 1;
      box0.innerHTML = '<button class="x" type="button" aria-label="✕">✕</button><div class="m"><i>' + P[n][0] + "</i><b>" + P[n][1] + "</b><span>" + P[n][2] + '</span></div><div class="d">' + P.map(function (_, j) { return '<u class="' + (j === n ? "on" : "") + '"></u>'; }).join("") + '</div><div class="k"><button class="p" type="button" aria-label="◀"' + (n ? "" : " disabled") + ">◀</button>" + (z ? '<a href="' + go.getAttribute("href") + '">' + go.textContent + "</a>" : '<button class="f" type="button" aria-label="▶">▶</button>') + "</div>";
      box0.querySelector(".x").onclick = shut; box0.querySelector(".p").onclick = function () { if (n) view(n - 1); }; if (!z) box0.querySelector(".f").onclick = function () { view(n + 1); };
      au.pause(); au.src = (window.ACS_BASE || "awaz/") + "sab/niyam-" + (n + 1) + ".mp3"; au.onended = function () { if (!z) tm = setTimeout(function () { if (box0) view(n + 1); }, 700); }; var p = au.play(); if (p) p.catch(function () { });
    };
    B.onclick = function () { document.querySelectorAll("[data-k].on").forEach(function (q) { q.click(); }); box0 = document.createElement("div"); box0.id = "niyam"; box0.setAttribute("role", "dialog"); document.body.appendChild(box0); document.body.style.overflow = "hidden"; view(0); };
    document.addEventListener("keydown", function (e) { if (box0 && e.key === "Escape") shut(); });
  }
})();
