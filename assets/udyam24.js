/* udyam24.js v1.0 (29-Dec-2026): उद्यम पन्ना। ड्रॉपडाउन में नाम चुनते ही उसका पन्ना; ऊपर की खोज उन्हीं नामों में। */
(function () {
  "use strict";
  var d = document, R = d.querySelector(".u4"), q = d.getElementById("u4q"), r = d.getElementById("u4r"); if (!R) return;
  var B = R.getAttribute("data-base"), S = [].slice.call(R.querySelectorAll("select")), all = null;
  S.forEach(function (s) { s.selectedIndex = 0; s.addEventListener("change", function () { if (s.value) location.href = B + s.value; }); });
  window.addEventListener("pageshow", function () { S.forEach(function (s) { s.selectedIndex = 0; }); });
  function norm(t) { return t.toLowerCase().replace(/\u093c/g, "").replace(/[^0-9a-z\u0900-\u097f]+/g, " ").trim(); }
  function list() { if (all) return all; all = []; S.forEach(function (s) { [].forEach.call(s.options, function (o) { if (o.value) all.push([o.value, o.text, norm(o.text + " " + o.value.replace(".html", ""))]); }); }); return all; }
  q.addEventListener("input", function () {
    var k = norm(q.value), w = k.split(" "); r.innerHTML = ""; if (k.length < 2) { r.hidden = true; return; }
    var hit = list().filter(function (x) { return w.every(function (y) { return x[2].indexOf(y) > -1; }); });
    hit.sort(function (a, b) { return (a[2].indexOf(k) || 0) - (b[2].indexOf(k) || 0); });
    hit.slice(0, 8).forEach(function (x) { var a = d.createElement("a"); a.href = B + x[0]; a.textContent = x[1]; r.appendChild(a); });
    if (!hit.length) { var p = d.createElement("p"); p.textContent = R.getAttribute("data-none"); r.appendChild(p); }
    r.hidden = false;
  });
  q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var a = r.querySelector("a"); if (a) location.href = a.href; } });
})();
