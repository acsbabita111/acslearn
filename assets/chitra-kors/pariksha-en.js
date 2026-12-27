
(function () {
  "use strict";
  var D = window.EXAM = JSON.parse(JSON.stringify(window.EXAM).split("../chitra/").join(window.ACS_GHAR + "chitra/")), $ = function (id) { return document.getElementById(id); }, KEY = "acs-mc-exam-v2-" + D.lang, SEEN = "acs-mc-exam-seen2";
  var TOTAL = D.total, MIN = D.minutes, S = null, cur = null, pick = 0, au = new Audio(), seq = [], idle = 0, tick = 0, lock = false, prac = 0;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function show(id) { ["home", "ask", "zoom", "pause", "result", "wait"].forEach(function (s) { $(s).hidden = s !== id; }); }

  
  function play(list, then) { stop(); seq = list.slice(); next(then); }
  function next(then) {
    if (!seq.length) { $("say").classList.remove("on"); if (then) then(); return; }
    var u = seq.shift(); $("say").classList.add("on"); au.src = u;
    var done = function () { au.onended = au.onerror = null; next(then); };
    au.onended = done; au.onerror = done;
    var p = au.play(); if (p) p.catch(function () { $("say").classList.remove("on"); });
  }
  function stop() { au.onended = au.onerror = null; au.pause(); seq = []; $("say").classList.remove("on"); }
  var V = function (k) { return window.ACS_BASE + "pariksha/" + k + ".mp3"; };

  
  function paper() {
    var seen = get(SEEN) || {}, usedPic = {}, usedText = {}, out = [];
    D.parts.forEach(function (p) {
      var pools = shuffle(p.lessons.slice()).map(function (l) {
        var qs = shuffle(D.q.filter(function (q) { return q.l === l; }));
        qs.sort(function (a, b) { return (seen[a.k] || 0) - (seen[b.k] || 0); }); return qs;
      });
      var got = [], guard = 0;
      while (got.length < p.n && guard++ < 999) for (var i = 0; i < pools.length && got.length < p.n; i++) {
        while (pools[i].length) {
          var q = pools[i].shift(); if (usedPic[q.id] || usedText[q.q]) continue;
          usedPic[q.id] = usedText[q.q] = 1; got.push(q.k); break;
        }
      }
      out = out.concat(shuffle(got));
    });
    return out;
  }
  var BYK = {}; D.q.forEach(function (q) { BYK[q.k] = q; });

  
  var warm = {};
  function qv(q) { return window.ACS_BASE + D.dir[q.l] + "/q-" + (q.a < 10 ? "0" : "") + q.a + ".mp3"; }
  function prefetch() {
    for (var i = S.i + 1; i < Math.min(S.i + 4, S.order.length); i++) {
      var q = BYK[S.order[i]]; if (warm[q.k]) continue;
      var x = [q.a].concat(q.o).map(function (n) { var m = new Image(); m.src = D.pics[q.l][n]; return m; }), a = new Audio(); a.preload = "auto"; a.src = qv(q); warm[q.k] = [x, a];
    }
  }
  
  function fit() {
    var w = $("opts").parentNode.clientWidth, h = window.innerHeight, top = $("bar").offsetHeight, foot = $("foot").offsetHeight, g = 8;
    var free = h - top - foot, wide = w > h * 1.15, minQ = wide ? Math.min(130, h * .2) : 128;
    var two = Math.min((w - g * 3) / 2, (free - minQ - g * 3) / 2), four = Math.min((w - g * 5) / 4, free - minQ - g * 2);
    var f = four > two; document.documentElement.style.setProperty("--c", f ? 4 : 2);
    document.documentElement.style.setProperty("--s", Math.floor(f ? four : two) + "px");
  }

  function ask(q, pics, voice) {
    cur = { q: q, pics: pics, voice: voice }; pick = 0; lock = false; show("ask"); $("bar").hidden = false;
    $("qText").textContent = q.q;
    var o = shuffle([q.a].concat(q.o)); cur.o = o;
    $("opts").innerHTML = o.map(function (n, i) { return '<button type="button" data-n="' + n + '" aria-label="Picture ' + (i + 1) + '"><img src="' + pics[n] + '" alt="" draggable="false"></button>'; }).join("");
    fit(); say(); idle = Date.now();
  }
  function say() { play([cur.voice]); }
  function zoom(n) {
    pick = n; stop(); $("big").src = cur.pics[n]; show("zoom"); $("bar").hidden = false; idle = Date.now();
    if (prac || !S || !S.told || S.told < 3) { play([V("confirm")]); if (S && !prac) { S.told = (S.told || 0) + 1; } }
  }
  function sure() {
    if (lock || !pick) return; lock = true; stop();
    if (prac) return practice(pick === cur.q.a);
    var k = S.order[S.i]; S.ans[k] = pick === cur.q.a ? 1 : 0; S.i++; put(KEY, S); step();
  }
  function later() {
    if (lock || prac) return; lock = true; stop();
    var k = S.order[S.i];
    if (S.back[k]) { S.ans[k] = 0; S.i++; } else { S.back[k] = 1; S.order.splice(S.i, 1); S.order.push(k); if (!S.later) S.later = 1; }
    put(KEY, S); step();
  }

  function step() {
    if (Date.now() >= S.end) return finish("timeup");
    if (S.i >= S.order.length) return finish("end");
    var k = S.order[S.i], q = BYK[k], n = S.i;
    if (S.back[k] && !S.backTold) { S.backTold = 1; put(KEY, S); return pause("later", "Questions you left", ""); }
    if (n && n % 24 === 0 && !S.back[k] && S.part !== n) { S.part = n; put(KEY, S); return pause("part" + n / 24, n / 24 + " / 5 parts done", ""); }
    head();
    prefetch(); $("later").textContent = S.back[k] ? "⏭ Don't know" : "⏭ Later";
    ask(q, D.pics[q.l], qv(q));
  }
  function pause(v, h) { head(); show("pause"); $("pauseH").textContent = h; $("dots").innerHTML = D.parts.map(function (p, i) { return '<i class="' + (i < Math.floor(S.i / 24) ? "y" : "") + '"></i>'; }).join(""); play([V(v)]); }
  function head() {
    $("num").textContent = Math.min(S.i + 1, TOTAL) + " / " + TOTAL; $("fill").style.width = S.i / TOTAL * 100 + "%"; clock();
  }
  function clock() {
    if (!S || S.done) return;
    var left = Math.max(0, S.end - Date.now()), m = Math.ceil(left / 60000);
    $("mins").textContent = m; $("pie").style.setProperty("--p", left / (MIN * 60000) * 100); $("time").classList.toggle("low", m <= 10);
    if (left <= 0) return finish("timeup");
    ["half", "ten"].forEach(function (w, i) { if (m <= [MIN / 2, 10][i] && !S[w]) { S[w] = 1; put(KEY, S); if (m > [MIN / 2, 10][i] - 2) { var v = cur && !$("ask").hidden ? [V(w), cur.voice] : [V(w)]; play(v); } } });
    if (!$("ask").hidden && !prac && idle && Date.now() - idle > 45000 && au.paused) { idle = Date.now() + 45000; say(); }
  }

  function full() { var e = document.documentElement, f = e.requestFullscreen || e.webkitRequestFullscreen; if (f && !document.fullscreenElement) try { var p = f.call(e); if (p) p.catch(function () { }); } catch (x) { } wake(); }
  function wake() { try { navigator.wakeLock && navigator.wakeLock.request("screen").catch(function () { }); } catch (e) { } }

  
  function startPractice() { full(); prac = 1; drill(); }
  function drill() { var p = D.practice[prac - 1]; $("num").textContent = "Practice " + prac + " / 2"; $("fill").style.width = "0"; $("time").hidden = true; $("later").hidden = true; ask(p, D.practicePics, V("prac" + prac)); }
  function practice(ok) {
    if (!ok) { show("ask"); return play([V("pracNo")], function () { drill(); }); }
    if (prac === 1) { prac = 2; return play([V("pracYes")], drill); }
    prac = 0; $("bar").hidden = true; show("pause"); $("pauseH").textContent = "Now the real exam"; $("dots").innerHTML = ""; S = null; play([V("start")]);
  }
  function begin() {
    var o = paper(); S = { order: o, i: 0, ans: {}, back: {}, start: Date.now(), end: Date.now() + MIN * 60000, away: 0, part: 0 };
    put(KEY, S); $("time").hidden = false; $("later").hidden = false; step();
  }
  function goOn() { stop(); if (!S) begin(); else step(); }

  function finish(why) {
    if (S.done) return; S.done = 1; S.used = Math.min(Date.now(), S.end) - S.start; stop();
    var seen = get(SEEN) || {}; S.order.forEach(function (k) { seen[k] = Date.now(); }); put(SEEN, seen); put(KEY, S); result(why);
  }
  function result(why) {
    $("bar").hidden = true; show("result"); try { document.exitFullscreen && document.fullscreenElement && document.exitFullscreen(); } catch (e) { }
    var right = 0, by = {}; S.order.forEach(function (k) { var q = BYK[k], r = by[q.l] = by[q.l] || [0, 0]; r[1]++; if (S.ans[k]) { r[0]++; right++; } });
    var pc = Math.floor(right / TOTAL * 100), ok = right >= D.pass;
    $("result").className = ok ? "ok" : "no"; $("rMark").textContent = ok ? "✔" : "↻"; $("rH").textContent = ok ? "Passed" : "Not yet; " + D.pass + " needed to pass";
    $("rN").textContent = right + " / " + TOTAL; $("rP").textContent = pc + "%"; $("rT").textContent = "Time taken: " + Math.max(1, Math.round(S.used / 60000)) + " minutes" + (S.away ? " · left the screen: " + S.away + " times" : "");
    $("ring").style.setProperty("--p", pc);
    $("rows").innerHTML = D.parts.map(function (p) {
      var r = 0, t = 0; p.lessons.forEach(function (l) { if (by[l]) { r += by[l][0]; t += by[l][1]; } }); var x = t ? Math.round(r / t * 100) : 0;
      return '<div class="row"><img src="' + p.pic + '" alt=""><div><b>' + p.name + "</b><span><i style=\"width:" + x + '%"></i></span></div><strong>' + r + " / " + t + "</strong></div>";
    }).join("");
    var w = Object.keys(by).filter(function (l) { return by[l][0] < by[l][1]; }).sort(function (a, b) { return by[a][0] / by[a][1] - by[b][0] / by[b][1]; }).slice(0, 4);
    $("weakBox").hidden = !w.length;
    $("weak").innerHTML = w.map(function (l) { var x = D.lessons[l]; return '<a href="' + x.href + '"' + (/^https/.test(x.href) ? ' target="_blank" rel="noopener"' : "") + '><img src="' + x.pic + '" alt=""><span><b>Lesson ' + x.no + "</b>" + x.hi + "</span></a>"; }).join("");
    $("rSay").onclick = function () { talk(); };
    function talk() { play([V("n" + right), V(ok ? "pass" : "fail")].concat(w.length ? [V("weak")] : [])); }
    if (why) play([V(why)], talk);
  }

  $("go").onclick = startPractice; $("hear").onclick = function () { play([V("welcome")]); };
  $("say").onclick = function () { idle = Date.now(); say(); };
  $("opts").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b && !lock) zoom(+b.dataset.n); });
  $("yes").onclick = sure; $("no").onclick = function () { stop(); show("ask"); fit(); idle = Date.now(); };
  $("later").onclick = later; $("cont").onclick = goOn;
  $("again").onclick = function () { put(KEY, null); S = null; show("home"); };
  $("resume").onclick = function () { full(); $("time").hidden = false; $("later").hidden = false; step(); };
  document.addEventListener("visibilitychange", function () {
    if (!S || S.done || prac || $("home").hidden === false) return;
    if (document.hidden) { stop(); S.away++; put(KEY, S); } else { wake(); clock(); if (!S.done) { full(); play([V("away")].concat(!$("ask").hidden ? [cur.voice] : [])); } }
  });
  window.addEventListener("resize", fit); setInterval(clock, 1000);
  document.addEventListener("keydown", function (e) { if (!$("ask").hidden && /^[1-4]$/.test(e.key)) zoom(cur.o[+e.key - 1]); else if (!$("zoom").hidden && e.key === "Enter" && document.activeElement !== $("no")) { e.preventDefault(); sure(); } else if (!$("zoom").hidden && e.key === "Escape") $("no").click(); });

  var old = get(KEY);
  if (old && old.order && old.order.length === TOTAL && old.order.every(function (k) { return BYK[k]; })) {
    S = old; if (S.done) { result(); } else if (Date.now() >= S.end) finish("timeup"); else { $("resume").hidden = false; $("go").hidden = true; $("resume").textContent = "▶ Go on from question " + (S.i + 1);  }
  }
})();
