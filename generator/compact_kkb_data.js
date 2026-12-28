/* compact_kkb_data.js v1.0 (25-Dec-2026) · भाषा-कोर्स की data फ़ाइलों से पंक्ति के आगे की ख़ाली जगह हटाता है।
   एक भी अक्षर, वाक्य या क्रम नहीं बदलता: हर फ़ाइल को पहले और बाद में चलाकर पूरी data बराबर मिलाता है; फ़र्क़ हो तो रुकता है।
   चलाना: node generator/compact_kkb_data.js          (लिखता है)
          node generator/compact_kkb_data.js --check    (सिर्फ़ देखता है कि कोई फ़ाइल फैली हुई तो नहीं)
          node generator/compact_kkb_data.js --vs-head  (commit से पहले: आज की हर फ़ाइल की data = git HEAD वाली data) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.resolve(__dirname, '..', 'assets'), CHECK = process.argv.includes('--check');
const read = (src) => { const w = {}; w.window = w; vm.runInNewContext(src, w); delete w.window; return JSON.stringify(w); };
if (process.argv.includes('--vs-head')) {
  const { execFileSync } = require('child_process'), root = path.resolve(__dirname, '..');
  const git = (a) => execFileSync('git', ['-C', root].concat(a), { maxBuffer: 1 << 28 }).toString('utf8');
  const L = git(['diff', 'HEAD', '--name-only', '--', 'assets']).split(/\r?\n/).filter(f => /^assets\/kkb2?_[a-z0-9_]+_data\.js$/i.test(f));
  let no = 0;
  for (const f of L) { const d = read(git(['show', 'HEAD:' + f])); if (d.length < 1000 || d !== read(fs.readFileSync(path.join(root, f), 'utf8'))) { no++; console.log('❌ data बराबर नहीं: ' + f); } }
  console.log((no ? '⛔ ' : '🏁 ') + 'बदली फ़ाइलें ' + L.length + ' · data में फ़र्क़ ' + no);
  process.exit(no ? 1 : 0);
}
let n = 0, bad = 0, saved = 0;
const files = fs.readdirSync(DIR).filter(f => /^kkb2?_[a-z0-9_]+_data\.js$/i.test(f)).sort();
for (const f of files) {
  const p = path.join(DIR, f), a = fs.readFileSync(p, 'utf8'), b = a.replace(/\n[ \t]+/g, '\n');
  if (a === b) continue;
  const da = read(a), db = read(b);
  if (da.length < 1000 || da !== db) { bad++; console.log('❌ data बदल जाती, फ़ाइल नहीं छुई: ' + f); continue; }
  n++; saved += Buffer.byteLength(a) - Buffer.byteLength(b);
  if (!CHECK) fs.writeFileSync(p, b);
}
console.log((CHECK ? 'फैली हुई फ़ाइलें: ' : 'सिमटी फ़ाइलें: ') + n + ' / ' + files.length + ' · बचत ' + (saved / 1048576).toFixed(1) + ' MiB · data में फ़र्क़ ' + bad);
process.exit(bad || (CHECK && n) ? 1 : 0);
