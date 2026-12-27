/* ACS chitra-kors: har paath ki apni chaal (theme ke hisaab se) + sahi jawab par inaam. Sirf 1 second; padhai ke beech kuchh nahin hilta. */
(function () {
  "use strict";
  var D = window.ACS_DATA, L = D && D.meta ? +D.meta.lessonNo || 0 : 0;
  if (!D || !Element.prototype.animate || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var N = "#0B1F3A", B = "#1565C0", G = "#F9A825", R = "#D32F2F", H = "#2E7D32", W = "#fff", S = "#9AA7B8";
  function st(c, w, f) { return ' fill="' + (f || "none") + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"'; }
  function gear(x, y, r) { var s = "", i; for (i = 0; i < 8; i++) s += '<rect x="' + (x - 6) + '" y="' + (y - r - 8) + '" width="12" height="16" rx="2" fill="' + N + '" transform="rotate(' + i * 45 + " " + x + " " + y + ')"/>'; return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + N + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .42 + '" fill="' + G + '"/>'; }
  var tyre = '<circle cx="50" cy="50" r="40"' + st(N, 15) + '/><circle cx="50" cy="50" r="27"' + st(S, 5) + '/><path d="M50 24V76M24 50H76M32 32 68 68M68 32 32 68"' + st(S, 4) + '/><circle cx="50" cy="50" r="7" fill="' + G + '"/>';
  var P = {
    shutter: "", tyre: tyre, gears: gear(50, 50, 30),
    bike: '<circle cx="21" cy="68" r="16"' + st(N, 7) + '/><circle cx="79" cy="68" r="16"' + st(N, 7) + '/><path d="M21 68 38 46H62L79 68M62 46 57 30H70M36 44H20"' + st(B, 7) + '/><path d="M40 44Q50 30 62 44Z" fill="' + B + '"/><rect x="40" y="52" width="20" height="17" rx="4" fill="' + S + '"/>',
    piston: '<rect x="26" y="12" width="48" height="36" rx="6" fill="' + S + '" stroke="' + N + '" stroke-width="5"/><path d="M28 22H72M28 31H72"' + st(N, 4) + '/><path d="M50 44V84"' + st(N, 11) + '/><circle cx="50" cy="86" r="10" fill="' + G + '" stroke="' + N + '" stroke-width="5"/>',
    pana: '<path d="M30 12A19 19 0 0 0 28 48L62 84A11 11 0 0 0 80 68L46 32A19 19 0 0 0 42 12V28L30 32L24 24Z" fill="' + S + '" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/>',
    meter: '<circle cx="50" cy="50" r="40" fill="' + W + '" stroke="' + N + '" stroke-width="7"/><path d="M22 62A30 30 0 1 1 78 62"' + st(H, 7) + '/><path d="M50 52 72 34"' + st(R, 7) + '/><circle cx="50" cy="52" r="7" fill="' + N + '"/>',
    nut: '<path d="M50 8 87 29V71L50 92 13 71V29Z" fill="' + S + '" stroke="' + N + '" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="50" r="19" fill="' + W + '" stroke="' + N + '" stroke-width="6"/>',
    helmet: '<path d="M12 62C10 26 34 12 54 13C78 14 90 34 88 62L84 80H30Q14 78 12 62Z" fill="' + G + '" stroke="' + N + '" stroke-width="6" stroke-linejoin="round"/><path d="M44 38H88V60H50Q40 50 44 38Z" fill="' + N + '"/>',
    jhadu: '<path d="M72 8 48 50"' + st("#8D5A2B", 8) + '/><path d="M36 46 62 58 48 92 12 80Z" fill="' + G + '" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/><path d="M40 58 28 84M50 62 40 88"' + st(N, 3) + '/>',
    paani: '<path d="M50 8C64 32 78 46 78 62A28 28 0 0 1 22 62C22 46 36 32 50 8Z" fill="#4FC3F7" stroke="' + B + '" stroke-width="5"/><path d="M36 62A14 14 0 0 0 48 76"' + st(W, 6) + '/>',
    tel: '<path d="M50 8C64 32 78 46 78 62A28 28 0 0 1 22 62C22 46 36 32 50 8Z" fill="' + G + '" stroke="' + N + '" stroke-width="5"/><path d="M36 62A14 14 0 0 0 48 76"' + st(W, 6) + '/>',
    chain: '<g' + st(N, 5, S) + '><rect x="2" y="36" width="42" height="26" rx="13"/><rect x="56" y="36" width="42" height="26" rx="13"/><rect x="30" y="40" width="40" height="18" rx="9" fill="' + G + '"/></g><g fill="' + N + '"><circle cx="15" cy="49" r="4"/><circle cx="37" cy="49" r="4"/><circle cx="63" cy="49" r="4"/><circle cx="85" cy="49" r="4"/></g>',
    bijli: '<path d="M58 6 20 56H46L38 94 82 40H54Z" fill="' + G + '" stroke="' + N + '" stroke-width="6" stroke-linejoin="round"/>',
    spring: '<path d="M26 12H74M26 88H74"' + st(N, 9) + '/><path d="M50 14 74 24 26 36 74 48 26 60 74 72 50 86"' + st(B, 8) + '/>',
    spray: '<rect x="30" y="38" width="36" height="54" rx="7" fill="' + R + '" stroke="' + N + '" stroke-width="5"/><rect x="38" y="20" width="20" height="18" rx="3" fill="' + S + '" stroke="' + N + '" stroke-width="5"/><g fill="' + B + '"><circle cx="24" cy="22" r="5"/><circle cx="12" cy="12" r="5"/><circle cx="10" cy="28" r="5"/><circle cx="24" cy="8" r="4"/></g>',
    fuhar: '<path d="M38 6H62V34L54 46H46L38 34Z" fill="' + S + '" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/><g fill="' + B + '"><circle cx="50" cy="58" r="5"/><circle cx="38" cy="68" r="5"/><circle cx="62" cy="68" r="5"/><circle cx="28" cy="84" r="5"/><circle cx="50" cy="82" r="5"/><circle cx="72" cy="84" r="5"/></g>',
    battery: '<rect x="10" y="26" width="74" height="48" rx="8" fill="' + W + '" stroke="' + N + '" stroke-width="7"/><rect x="86" y="40" width="9" height="20" rx="3" fill="' + N + '"/><g fill="' + H + '"><rect x="19" y="35" width="15" height="30" rx="3"/><rect x="39" y="35" width="15" height="30" rx="3"/><rect x="59" y="35" width="15" height="30" rx="3"/></g>',
    sikka: '<circle cx="50" cy="50" r="40" fill="' + G + '" stroke="#B56F00" stroke-width="7"/><path d="M34 30H67M34 44H67M36 30C62 28 62 57 36 57L60 78"' + st(N, 6) + '/>',
    graph: '<path d="M10 90H92"' + st(N, 6) + '/><rect x="16" y="62" width="16" height="26" fill="' + G + '"/><rect x="42" y="44" width="16" height="44" fill="' + B + '"/><rect x="68" y="22" width="16" height="66" fill="' + H + '"/>',
    neeche: '<path d="M10 18 40 48 56 36 86 76M86 50V76H60"' + st(R, 10) + '/>',
    phone: '<rect x="26" y="6" width="48" height="88" rx="10" fill="' + N + '"/><rect x="32" y="17" width="36" height="62" rx="2" fill="#4FC3F7"/><circle cx="50" cy="86" r="4" fill="' + W + '"/><path d="M40 48 48 56 61 38"' + st(W, 6) + '/>',
    rocket: '<path d="M50 4C68 22 70 46 64 68H36C30 46 32 22 50 4Z" fill="' + W + '" stroke="' + N + '" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="38" r="9" fill="' + B + '"/><path d="M36 52 20 74 36 70M64 52 80 74 64 70" fill="' + R + '" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/><path d="M42 72 50 96 58 72Z" fill="' + G + '"/>',
    sawal: '<circle cx="50" cy="50" r="42" fill="' + B + '"/><path d="M35 38A15 15 0 1 1 54 54Q50 57 50 64"' + st(W, 9) + '/><circle cx="50" cy="78" r="6" fill="' + W + '"/>',
    khatra: '<path d="M50 8 94 86H6Z" fill="' + G + '" stroke="' + N + '" stroke-width="7" stroke-linejoin="round"/><path d="M50 36V60"' + st(N, 9) + '/><circle cx="50" cy="74" r="5" fill="' + N + '"/>',
    seedhi: '<path d="M8 92H30V70H52V48H74V26H94"' + st(H, 10) + '/><path d="M70 8 94 8 94 26" ' + st(G, 8) + "/>",
    kainchi: '<path d="M34 34 88 82M34 66 88 18"' + st(S, 9) + '/><circle cx="22" cy="26" r="13"' + st(R, 8) + '/><circle cx="22" cy="74" r="13"' + st(R, 8) + "/>",
    tara: '<path d="M50 6 63 37 96 39 70 60 79 93 50 75 21 93 30 60 4 39 37 37Z" fill="' + G + '" stroke="#B56F00" stroke-width="5" stroke-linejoin="round"/>'
  };
  /* chitra ke aane ki chaal: d = 1 / -1 (baari-baari dono taraf se) */
  var bnc = "cubic-bezier(.2,1.5,.4,1)", out = "cubic-bezier(.15,.8,.3,1)";
  function k() { return [].slice.call(arguments); }
  function T(t, x) { var o = { transform: t }; for (var i in x || {}) o[i] = x[i]; return o; }
  function C(c, x) { var o = { clipPath: c }; for (var i in x || {}) o[i] = x[i]; return o; }
  var full = "inset(0% 0% 0% 0%)";
  /* [cheez, cheez ka raasta, chitra ki chaal(d), easing, samay] */
  var Y = {
    0: ["tara", "ghoom", function () { return k(C("circle(0% at 50% 50%)"), C("circle(75% at 50% 50%)")); }, out],
    1: ["shutter", "shutter", function () { return k(C("inset(100% 0% 0% 0%)"), C(full)); }, "linear"],
    2: ["bike", "daud", function (d) { return k(T("translateX(" + -100 * d + "%)"), T("translateX(4%)", { offset: .8 }), T("none")); }, out],
    3: ["piston", "pump", function () { return k(T("translateY(-100%)"), T("translateY(0)", { offset: .5 }), T("translateY(-14%)", { offset: .7 }), T("none")); }, "ease-in"],
    4: ["piston", "pump", function () { return k(T("scaleY(.1)"), T("scaleY(1)", { offset: .25 }), T("scaleY(.55)", { offset: .5 }), T("scaleY(1.05)", { offset: .8 }), T("none")); }, "ease-in-out"],
    5: ["pana", "ghumao", function (d) { return k(T("rotate(" + -80 * d + "deg)", { transformOrigin: "0% 100%" }), T("rotate(5deg)", { transformOrigin: "0% 100%", offset: .75 }), T("none", { transformOrigin: "0% 100%" })); }, out],
    6: ["meter", "ghumao", function () { return k(C("polygon(50% 50%,50% 0%,50% 0%,50% 0%,50% 0%,50% 0%)"), C("polygon(50% 50%,50% 0%,100% 0%,100% 100%,100% 100%,100% 100%)", { offset: .45 }), C("polygon(50% 50%,50% 0%,100% 0%,100% 100%,0% 100%,0% 0%)")); }, "linear"],
    7: ["nut", "ghoom", function (d) { return k(T("rotate(" + -300 * d + "deg) scale(.15)"), T("none")); }, out],
    8: ["tyre", "phoolo", function () { return k(T("scale(.1)"), T("scale(.5)", { offset: .3 }), T("scale(.45)", { offset: .4 }), T("scale(.85)", { offset: .65 }), T("scale(.8)", { offset: .75 }), T("none")); }, "ease-out"],
    9: ["helmet", "giro", function () { return k(C("polygon(50% 0%,50% 0%,50% 100%,50% 100%)"), C("polygon(0% 0%,100% 0%,100% 100%,0% 100%)")); }, out],
    10: ["jhadu", "jhaado", function (d) { return k(C(d > 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)"), C(full)); }, "ease-in-out"],
    11: ["paani", "baarish", function () { return k({ filter: "blur(14px)", opacity: .2 }, { filter: "blur(9px)", opacity: .8, offset: .5 }, { filter: "blur(0px)", opacity: 1 }); }, "ease-out"],
    12: ["tyre", "ludhko", function (d) { return k(T("translateX(" + -110 * d + "%) rotate(" + -360 * d + "deg)"), T("none")); }, out],
    13: ["chain", "khincho", function (d) { return k(T("translateX(" + 100 * d + "%)"), T("translateX(" + 60 * d + "%)", { offset: .3 }), T("translateX(" + 55 * d + "%)", { offset: .4 }), T("translateX(" + -3 * d + "%)", { offset: .85 }), T("none")); }, "ease-out"],
    14: ["tel", "giro", function () { return k(C("inset(100% 0% 0% 0%)"), C("inset(55% 0% 0% 0%)", { offset: .5 }), C(full)); }, "ease-in-out"],
    15: ["bijli", "chamko", function () { return k({ opacity: 0 }, { opacity: .8, offset: .3 }, { opacity: .35, offset: .55 }, { opacity: 1 }); }, "linear"],
    16: ["bijli", "daud", function () { return k({ filter: "brightness(.05)" }, { filter: "brightness(1.9)", offset: .6 }, { filter: "brightness(1)" }); }, "ease-out"],
    17: ["spring", "uchhlo", function () { return k(T("translateY(-70%) scaleY(1.15)"), T("translateY(12%) scaleY(.72)", { offset: .35 }), T("translateY(-9%) scaleY(1.1)", { offset: .6 }), T("translateY(4%) scaleY(.92)", { offset: .8 }), T("none")); }, "ease-out"],
    18: ["gears", "gear", function (d) { var a = [], i, x = [100, 75, 75, 50, 50, 25, 25, 0, 0]; for (i = 0; i < 9; i++) a.push(T("translateX(" + x[i] * d + "%)")); return a; }, "ease-in-out"],
    19: ["pana", "kholo", function (d) { return k(T("perspective(700px) rotateX(" + 100 * d + "deg)", { transformOrigin: "50% 0%" }), T("perspective(700px) rotateX(" + -14 * d + "deg)", { transformOrigin: "50% 0%", offset: .7 }), T("perspective(700px) rotateX(0deg)", { transformOrigin: "50% 0%" })); }, out],
    20: ["spray", "spray", function () { return k({ filter: "grayscale(1) contrast(.6)", opacity: .15 }, { filter: "grayscale(1)", opacity: 1, offset: .35 }, { filter: "grayscale(0)", opacity: 1 }); }, "ease-in"],
    21: ["fuhar", "fuhar", function () { return k(T("translateY(-45%) scale(.03)"), T("none")); }, out],
    22: ["battery", "charge", function () { return k(C("inset(0% 100% 0% 0%)"), C("inset(0% 66% 0% 0%)", { offset: .3 }), C("inset(0% 66% 0% 0%)", { offset: .4 }), C("inset(0% 33% 0% 0%)", { offset: .6 }), C("inset(0% 33% 0% 0%)", { offset: .7 }), C(full)); }, "ease-out"],
    23: ["sikka", "baarish", function (d) { return k(T("perspective(700px) rotateY(" + 540 * d + "deg) scale(.4)"), T("perspective(700px) rotateY(0deg) scale(1)")); }, out],
    24: ["graph", "upar", function () { return k(T("translateY(100%)"), T("translateY(66%)", { offset: .25 }), T("translateY(33%)", { offset: .5 }), T("translateY(-4%)", { offset: .8 }), T("none")); }, "ease-out"],
    25: ["neeche", "giro", function (d) { return k(T("translateY(-30%) rotate(" + 35 * d + "deg)", { opacity: 0 }), T("translateY(6%) rotate(" + -12 * d + "deg)", { opacity: 1, offset: .5 }), T("rotate(" + 6 * d + "deg)", { offset: .75 }), T("none", { opacity: 1 })); }, "ease-out"],
    26: ["phone", "scan", function () { return k(C("inset(0% 0% 100% 0%)"), C(full)); }, "linear"],
    27: ["rocket", "udo", function () { return k(T("scale(5)", { opacity: 0, filter: "blur(8px)" }), T("none", { opacity: 1, filter: "blur(0px)" })); }, out],
    28: ["sawal", "ghoom", function (d) { return k(T("perspective(700px) rotateY(" + -100 * d + "deg)"), T("perspective(700px) rotateY(" + 15 * d + "deg)", { offset: .7 }), T("perspective(700px) rotateY(0deg)")); }, out],
    29: ["khatra", "hilo", function () { return k(T("translateX(-8%)", { opacity: .2 }), T("translateX(8%)", { offset: .15 }), T("translateX(-7%)", { offset: .3 }), T("translateX(6%)", { offset: .45, opacity: 1 }), T("translateX(-4%)", { offset: .6 }), T("translateX(2%)", { offset: .8 }), T("none")); }, "linear"],
    30: ["seedhi", "upar", function (d) { return k(T("translate(" + -75 * d + "%,75%)"), T("translate(" + -50 * d + "%,75%)", { offset: .15 }), T("translate(" + -50 * d + "%,50%)", { offset: .3 }), T("translate(" + -25 * d + "%,50%)", { offset: .45 }), T("translate(" + -25 * d + "%,25%)", { offset: .6 }), T("translate(0,25%)", { offset: .75 }), T("none")); }, "ease-out"],
    31: ["kainchi", "kaato", function () { return k(C("inset(0% 50% 0% 50%)"), C("inset(0% 50% 0% 50%)", { offset: .35 }), C(full)); }, "ease-in-out"]
  };
  /* cheez (prop) ke raaste: [x%, y%, ghumav, bada-chhota, dikhna] pic ke hisaab se */
  var M = {
    daud: [[-20, 72, 0, 1, 1], [120, 72, 0, 1, 1]], ludhko: [[-20, 74, 0, 1, 1], [120, 74, 720, 1, 1]], khincho: [[120, 50, 0, 1.3, 1], [-20, 50, 0, 1.3, 1]],
    pump: [[50, 20, 0, 1.2, 1], [50, 50, 0, 1.2, 1], [50, 22, 0, 1.2, 1], [50, 50, 0, 1.2, 1], [50, 24, 0, 1.2, 0]], ghumao: [[50, 50, -90, 1.4, 1], [50, 50, 60, 1.4, 1], [50, 50, 40, 1.4, 0]],
    ghoom: [[50, 50, 0, 1.3, 1], [50, 50, 540, .3, 0]], phoolo: [[50, 50, 0, .3, 1], [50, 50, 0, 1.6, 1], [50, 50, 0, 2.2, 0]], giro: [[50, -15, 0, 1.2, 1], [50, 50, 0, 1.2, 1], [50, 44, 0, 1.2, 1], [50, 50, 0, 1.2, 0]],
    jhaado: [[0, 60, 25, 1.4, 1], [30, 60, -15, 1.4, 1], [60, 60, 25, 1.4, 1], [110, 60, -15, 1.4, 1]], chamko: [[50, 50, 0, .6, 0], [50, 50, 0, 1.6, 1], [50, 50, 0, 1.3, .6], [50, 50, 0, 2, 0]],
    uchhlo: [[50, 60, 0, 1.5, 1], [50, 72, 0, 1.1, 1], [50, 56, 0, 1.6, 1], [50, 60, 0, 1.4, 0]], gear: [[50, 50, 0, 1.5, 1], [50, 50, 180, 1.5, 1], [50, 50, 220, 1.5, 0]], kholo: [[50, 50, 0, 1.4, 1], [50, 50, -120, 1.4, 1], [85, 10, -160, .8, 0]],
    spray: [[88, 20, 0, 1.3, 1], [60, 50, 0, 1.3, 1], [90, 60, 0, 1.3, 1], [70, 85, 0, 1.3, 0]], fuhar: [[50, 14, 0, 1.4, 1], [50, 18, 0, 1.6, 1], [50, 14, 0, 1.6, 0]], charge: [[50, 50, 0, 1.4, 1], [50, 50, 0, 1.7, 1], [50, 50, 0, 1.9, 0]],
    upar: [[20, 90, 0, 1.2, 1], [80, 20, 0, 1.4, 1], [80, 14, 0, 1.4, 0]], scan: [[50, 0, 0, 1.3, 1], [50, 85, 0, 1.3, 1], [50, 90, 0, 1.3, 0]], udo: [[50, 110, 0, 1.4, 1], [50, -25, 0, 1.4, 1]], hilo: [[50, 50, -14, 1.5, 1], [50, 50, 14, 1.5, 1], [50, 50, -14, 1.5, 1], [50, 50, 10, 1.5, 1], [50, 50, 0, 1.5, 0]],
    kaato: [[50, 105, -90, 1.3, 1], [50, 0, -90, 1.3, 1], [50, -20, -90, 1.3, 0]]
  };
  function svg(n) { var e = document.createElement("div"); e.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%">' + P[n] + "</svg>"; return e; }
  function gone(e, a) { a.onfinish = a.oncancel = function () { if (e.parentNode) e.parentNode.removeChild(e); }; }
  function prop(pic, n, way, d, ms) {
    var w = pic.clientWidth, h = pic.clientHeight, z = Math.min(w, h) * .3, e, i, a;
    if (way === "shutter") {
      e = document.createElement("div"); e.style.cssText = "position:absolute;inset:0;z-index:3;pointer-events:none;background:repeating-linear-gradient(#8794A6 0 14px,#5F6C7E 14px 18px);border-bottom:12px solid " + N;
      pic.appendChild(e); return gone(e, e.animate([{ transform: "none" }, { transform: "translateY(-102%)" }], { duration: ms, easing: "linear", fill: "both" }));
    }
    if (way === "baarish") {
      for (i = 0; i < 9; i++) { e = svg(n); e.style.cssText = "position:absolute;z-index:3;pointer-events:none;width:" + z * .5 + "px;height:" + z * .5 + "px;left:" + (4 + i * 10.5) + "%;top:0"; pic.appendChild(e); gone(e, e.animate([{ transform: "translateY(" + -z + "px) rotate(0deg)" }, { transform: "translateY(" + (h + z) + "px) rotate(0deg)" }], { duration: ms * .75, delay: (i * 7 % 9) * ms * .03, easing: "ease-in", fill: "both" })); }
      return;
    }
    e = svg(n); e.style.cssText = "position:absolute;left:0;top:0;z-index:3;pointer-events:none;width:" + z + "px;height:" + z + "px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))"; pic.appendChild(e);
    var flat = way === "daud" || way === "ludhko" || way === "khincho" || way === "jhaado";
    a = M[way].map(function (p) { var x = flat && d < 0 ? 100 - p[0] : p[0]; return { transform: "translate(" + (w * x / 100 - z / 2) + "px," + (h * p[1] / 100 - z / 2) + "px) rotate(" + p[2] * (flat ? d : 1) + "deg) scale(" + (d < 0 && (n === "bike" || n === "jhadu") ? -p[3] : p[3]) + "," + p[3] + ")", opacity: p[4] }; });
    gone(e, e.animate(a, { duration: ms, easing: way === "daud" || way === "ludhko" ? "linear" : "ease-in-out", fill: "both" }));
  }
  var y = Y[L] || Y[0], last = [];
  /* lesson.js har chitra badalne par bulata hai */
  window.ACS_KHEL = function (slide, i, swipe) {
    window.ACS_KHEL.n = i;
    last.forEach(function (a) { try { a.cancel(); } catch (e) { } }); last = [];
    var pic = slide && slide.querySelector(".pic"), ph = pic && pic.querySelector(".ph"); if (!ph) return;
    var d = i % 2 ? 1 : -1, ms = 950;
    try {
      pic.style.overflow = "hidden";
      if (swipe) { if (y[1] !== "shutter") prop(pic, y[0], y[1], d, ms); setTimeout(function () { pic.style.overflow = ""; }, ms); return; }
      var a = ph.animate(y[2](d), { duration: ms, easing: y[3] }); last.push(a);
      a.onfinish = a.oncancel = function () { pic.style.overflow = ""; };
      var t = pic.querySelector(".tr"); if (t) last.push(t.animate([{ opacity: 0 }, { opacity: 0, offset: .95 }, { opacity: 1 }], { duration: ms }));
      prop(pic, y[0], y[1], d, ms);
    } catch (e) { pic.style.overflow = ""; }
  };
  /* sahi jawab: isi paath ki cheezein aur taare uchhlte hain */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest(".opt"); if (!b) return;
    setTimeout(function () {
      if (!b.classList.contains("right") || b.kh) return; b.kh = 1;
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2, yy = r.top + r.height / 2, i, e, q, f;
      for (i = 0; i < 12; i++) {
        e = svg(i % 2 || !P[y[0]] ? "tara" : y[0]); e.style.cssText = "position:fixed;z-index:40;pointer-events:none;width:46px;height:46px;left:" + (x - 23) + "px;top:" + (yy - 23) + "px";
        document.body.appendChild(e); q = i / 12 * 6.283; f = 90 + (i % 3) * 38;
        gone(e, e.animate([{ transform: "scale(.2)", opacity: 1 }, { transform: "translate(" + Math.cos(q) * f + "px," + Math.sin(q) * f + "px) rotate(12deg) scale(1.1)", opacity: 1, offset: .6 }, { transform: "translate(" + Math.cos(q) * f * 1.25 + "px," + (Math.sin(q) * f * 1.25 + 70) + "px) rotate(-12deg) scale(.5)", opacity: 0 }], { duration: 1000, easing: "ease-out", fill: "both" }));
      }
      b.animate([{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { duration: 420, easing: bnc });
    }, 0);
  });
})();
