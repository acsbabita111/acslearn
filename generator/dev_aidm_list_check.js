#!/usr/bin/env node
/* dev_aidm_list_check.js v1.0 · 01-Dec-2026 — AI डिजिटल मास्टर पाठ-सूची (aidm_path_suchi.js) की जाँच।
   चलाओ: node generator/dev_aidm_list_check.js        (उलटी-जाँच: --reverse)
   जाँचें: 150 पाठ क्रम से · 13 खंड क्रम से · नाम '?' पर ख़त्म, 14 शब्द तक, अलग-अलग, लंबी रेखा/चौकोर कोष्ठक नहीं ·
   पता छोटे Roman अक्षर, 60 तक, अलग-अलग · खोज-शब्द Roman · पुराने पतों से टकराव नहीं (पुराना पता किसी दूसरे पाठ का नया पता न बने)। */
"use strict";
const path = require("path");
function check(D, OLD) {
  const errs = [];
  const L = D.LESSONS, K = D.KHAND;
  if (L.length !== 150) errs.push("पाठ-गिनती " + L.length + " (150 चाहिए)");
  if (K.length !== 13) errs.push("खंड-गिनती " + K.length);
  K.forEach(function (x, i) { if (x.k !== i + 1) errs.push("खंड-क्रम " + x.k); if (/[—–\[\]]/.test(x.t)) errs.push("खंड-नाम चिह्न " + x.k); });
  const T = new Set(), S = new Set(), F = new Set(); let lastK = 1;
  L.forEach(function (x, i) {
    const id = "पाठ " + x.n;
    if (x.n !== i + 1) errs.push(id + ": क्रम");
    if (!(x.k >= lastK && x.k <= lastK + 1)) errs.push(id + ": खंड-क्रम"); lastK = x.k;
    if (!/\?$/.test(x.t)) errs.push(id + ": '?' नहीं");
    if (x.t.split(/\s+/).length > 14) errs.push(id + ": 14 से ज़्यादा शब्द");
    if (/[—–\[\]]/.test(x.t)) errs.push(id + ": लंबी रेखा/चौकोर कोष्ठक");
    if (T.has(x.t)) errs.push(id + ": नाम दोहराया"); T.add(x.t);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.s)) errs.push(id + ": पता-अक्षर");
    if (x.s.length > 60) errs.push(id + ": पता 60 से लंबा (" + x.s.length + ")");
    if (S.has(x.s)) errs.push(id + ": पता दोहराया"); S.add(x.s);
    if (!/^[a-z0-9 ]+$/.test(x.q)) errs.push(id + ": खोज-शब्द Roman नहीं");
    if (F.has(x.file)) errs.push(id + ": फ़ाइल दोहराई"); F.add(x.file);
  });
  if (OLD) Object.keys(OLD).forEach(function (lid) {
    const oldFile = OLD[lid], n = parseInt(lid.slice(1), 10);
    L.forEach(function (x) { if (x.file === oldFile && x.n !== n) errs.push("टकराव: पुराना " + oldFile + " अब पाठ " + x.n + " का नया पता"); });
  });
  return errs;
}
const D = require("./data/aidm_path_suchi.js");
const OLD = require("./data/legacy_rename_map_aidm.json");
if (process.argv.includes("--reverse")) {
  /* उलटी-जाँच: जान-बूझकर ग़लत सूची robot को पकड़नी चाहिए */
  const bad = JSON.parse(JSON.stringify(D));
  const cases = [
    ["'?' हटाया", function (b) { b.LESSONS[4].t = b.LESSONS[4].t.replace(/\?$/, ""); }],
    ["लंबी रेखा", function (b) { b.LESSONS[9].t = "क — ख?"; }],
    ["पता बड़े अक्षर", function (b) { b.LESSONS[2].s = "YouTube-shorts"; }],
    ["पता दोहराया", function (b) { b.LESSONS[3].s = b.LESSONS[2].s; }],
    ["पता लंबा", function (b) { b.LESSONS[7].s = "a".repeat(61); }],
    ["पाठ कम", function (b) { b.LESSONS.pop(); }],
    ["खोज हिंदी", function (b) { b.LESSONS[1].q = "वीडियो"; }],
    ["नाम दोहराया", function (b) { b.LESSONS[6].t = b.LESSONS[5].t; }]
  ];
  let ok = 0;
  cases.forEach(function (c) { const b = JSON.parse(JSON.stringify(D)); c[1](b); b.LESSONS.forEach(function (x) { x.file = "aidm-" + String(x.n).padStart(3, "0") + "-" + x.s + ".html"; }); const e = check(b, null); if (e.length) ok++; else console.log("❌ उलटी-जाँच नहीं पकड़ी: " + c[0]); });
  console.log((ok === cases.length ? "🏁" : "❌") + " उलटी-जाँच " + ok + "/" + cases.length);
  process.exit(ok === cases.length ? 0 : 1);
}
const errs = check(D, OLD);
let changed = 0; D.LESSONS.forEach(function (x) { if (OLD["L" + String(x.n).padStart(3, "0")] !== x.file) changed++; });
if (errs.length) { errs.forEach(function (e) { console.log("❌ " + e); }); process.exit(1); }
const maxLen = Math.max.apply(null, D.LESSONS.map(function (x) { return x.s.length; }));
console.log("🏁 aidm पाठ-सूची पास: 150 पाठ · 13 खंड · नए पते " + changed + " (पुराने से अलग) · सबसे लंबा पता " + maxLen + " अक्षर");
