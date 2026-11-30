/* ============================================================
   lib_nodash.js v1.0 (30-Nov-2026) : पढ़ने वाले पाठ से लंबी रेखा (— और –) हटाने का एक नियम
   Founder का स्थायी नियम: पाठ में "—" कभी नहीं; उसकी जगह ":"।
   नियम (एक ही क्रम में):
     1. अंकों की दूरी (बिना जगह): "₹9,000–₹23,000", "L1–L15", "2–5" → "₹9,000 से ₹23,000", "L1 से L15", "2 से 5"
     2. बड़े नाम की पंक्ति: "📍 नक़्शा</a> — विवरण" → "📍 नक़्शा</a>: विवरण" (उद्यम-फ़ैक्टरी वाला ही रूप; नियम 5 से अपने-आप)
     3. वाक्य या पंक्ति की शुरुआत की रेखा ("<li>— पाठ", "<br>— पाठ") हटती है
     4. कोष्ठक के भीतर: "(बाहरी site — जानकारी ...)" → "(बाहरी site: जानकारी ...)"
     5. वाक्य की पहली रेखा → ":" ; उसी वाक्य की बाद वाली रेखा → ","
        पहली रेखा के बाद उसी वाक्य में पहले से ":" हो, तो पहली रेखा भी "," बनती है (दो ":" न हों)
   वाक्य की सीमा: । ? ! पंक्ति-अंत, उद्धरण-चिह्न, और p/li/td/div/h/br जैसे खंड-tag।
   चलाना (एक बार, data-फ़ाइलें बदलने के लिए):  node generator/lib_nodash.js <फ़ाइल> [<फ़ाइल> ...]
   ============================================================ */
"use strict";
const BLOCK = /<\/?(?:p|li|ul|ol|td|th|tr|table|div|h[1-6]|br|section|article|header|footer|blockquote|figcaption|caption)\b[^>]*>/gi;

function boundaries(s) {
  /* हर स्थान से पहले की आख़िरी वाक्य-सीमा */
  const marks = [];
  for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === "।" || c === "?" || c === "!" || c === "\n" || c === '"') marks.push(i + 1); }
  let m; BLOCK.lastIndex = 0; while ((m = BLOCK.exec(s)) !== null) marks.push(m.index + m[0].length);
  marks.sort((a, b) => a - b);
  return marks;
}
function lastBefore(marks, p) { let lo = 0, hi = marks.length - 1, r = 0; while (lo <= hi) { const mid = (lo + hi) >> 1; if (marks[mid] <= p) { r = marks[mid]; lo = mid + 1; } else hi = mid - 1; } return r; }
function firstAfter(marks, p, n) { let lo = 0, hi = marks.length - 1, r = n; while (lo <= hi) { const mid = (lo + hi) >> 1; if (marks[mid] > p) { r = marks[mid]; hi = mid - 1; } else lo = mid + 1; } return r; }
const stripTags = (t) => t.replace(/<[^>]*>/g, " ");

function noDash(input) {
  let s = String(input);
  /* 1. अंकों की दूरी */
  s = s.replace(/([0-9%]|L\d+)[–—](?=[₹$]?[0-9]|L\d)/g, "$1 से ");
  /* बची हुई "–" को "—" मानकर आगे के नियम */
  s = s.replace(/–/g, "—");
  if (s.indexOf("—") < 0) return s;
  const marks = boundaries(s);
  const out = []; let last = 0; const seenInSentence = new Map();
  const re = /[  ]*—[  ]*/g; let m;
  while ((m = re.exec(s)) !== null) {
    const p = m.index, end = p + m[0].length;
    const b = lastBefore(marks, p), e = firstAfter(marks, end, s.length);
    const before = s.slice(b, p), after = s.slice(end, e);
    let rep;
    if (stripTags(before).trim() === "" && !/<\/(?:a|b|strong|span|i|em)>\s*$/i.test(before)) rep = "";          /* 3. शुरुआत */
    else {
      const open = (before.match(/\(/g) || []).length - (before.match(/\)/g) || []).length;
      if (open > 0 && after.indexOf(")") > -1) rep = ": ";                                                          /* 4. कोष्ठक */
      else {
        const k = seenInSentence.get(b) || 0; seenInSentence.set(b, k + 1);
        if (k > 0) rep = ", ";
        else rep = /:/.test(stripTags(after).replace(/https?:/g, "")) ? ", " : ": ";                              /* 5. */
      }
    }
    /* पहले से विराम-चिह्न हो तो दोहराव नहीं */
    if (rep && /[:,;।!?]\s*$/.test(s.slice(last, p))) rep = " ";
    /* जगह सिर्फ़ इसी बदलाव के आसपास सँभलती है; फ़ाइल की बाक़ी जगह (indent) अछूती */
    if (rep === " " && / $/.test(s.slice(last, p))) rep = "";
    out.push(s.slice(last, p), rep); last = end;
  }
  out.push(s.slice(last));
  return out.join("");
}

module.exports = { noDash };

if (require.main === module) {
  const fs = require("fs");
  const files = process.argv.slice(2);
  if (!files.length) { console.log("उपयोग: node generator/lib_nodash.js <फ़ाइल> ..."); process.exit(1); }
  let total = 0;
  for (const f of files) {
    const s = fs.readFileSync(f, "utf8"), n = (s.match(/[—–]/g) || []).length;
    const t = noDash(s); fs.writeFileSync(f, t);
    total += n; console.log(f + ": " + n + " रेखाएँ बदलीं, बची " + (t.match(/[—–]/g) || []).length);
  }
  console.log("कुल " + total);
}
