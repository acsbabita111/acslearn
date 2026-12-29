/* generator/dev_hindi_raah_check.js v1.2 (16-Dec-2026, फ़ीस-नियम: परीक्षा मुफ़्त, इसलिए परीक्षा के परदे पर refund कड़ी न हो तो भी पास) · v1.1 (16-Dec-2026; v1.1 = ChatGPT ऑडिट के दो सुधार: याद हिंदी + दूसरी भाषा का पिछला पन्ना,
   और Refund/Privacy/Terms के English पन्ने; नीति-कड़ी अब चेतावनी नहीं, FAIL)
   v1.0 (16-Dec-2026)
   Founder का आदेश (16-Dec-2026): "हिन्दी के अलावे कोई भाषा का कोई पेज अगर हिन्दी पर आता है तो उसको इंग्लिश पर
   जाने के लिए डायवर्ट करना होगा।"
   यह पहरेदार दो बातें जाँचता है:
   (क) पैनल की भाषा का चुनाव (assets/panel_i18n.js का pick): जिस भाषा का पैनल नहीं (खमेर ...), उसका संकेत मिले
       तो English; पैनल वाली भाषा का संकेत मिले तो वही; कोई संकेत न हो तो हिंदी।
   (ख) हिंदी के सिवा हर भाषा का पन्ना (करियर, होम, करियर टेस्ट, नियम-पत्र) किसी हिंदी-मात्र पन्ने पर कड़ी नहीं देता:
       /aptitude-test.html, /bhasha.html, /hunar.html, /udyam-shuruat.html। करियर पन्नों पर रजिस्ट्रेशन और Dashboard
       की कड़ियाँ भाषा साथ ले जाती हैं (?lang=)।
       जान-बूझकर छूट: "हिंदी मूल" वाली कड़ी (/career.html, /rules-consent-*.html; मूल-भाषा नियम)।
       (v1.1) /refund.html, /privacy.html, /terms.html: हिंदी के सिवा किसी भाषा-पन्ने (सब तहों में) पर इनकी कड़ी = FAIL;
       छूट सिर्फ़ English नीति-पन्ने की "हिंदी मूल पढ़ें" कड़ी (hreflang="hi")।
   (ग) (v1.1) English नीति-पन्ने: lang=en, देवनागरी शून्य, "हिंदी मूल मान्य" सूचना; साझा JS (footer, करियर टेस्ट, परीक्षा) की कड़ियाँ।
   चलाना: node generator/dev_hindi_raah_check.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0, warn = 0;
const ok = m => { pass++; }, bad = m => { fail++; console.log('  ✗ FAIL: ' + m); };

/* (क) pick() */
const src = fs.readFileSync(path.join(ROOT, 'assets/panel_i18n.js'), 'utf8');
function grab(name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('panel_i18n.js: function ' + name + ' नहीं मिला');
  let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) return src.slice(i, k + 1); } }
  throw new Error('panel_i18n.js: ' + name + ' अधूरा');
}
const PANEL = require('./lib_panel_langs.js').ORDER;
const code = ['known', 'foreign', 'refLang', 'keep', 'handHi', 'pick'].map(grab).join('\n') + '\n;pick();';
function run(search, stored, referrer, extra) {
  const store = Object.assign({}, extra || {}); if (stored) store.acs_dash_lang = stored;
  const PACK = {}; PANEL.forEach(c => { PACK[c] = '/assets/i18n/panel_' + c + '.js'; });
  const ctx = { PACK, LSK: 'acs_dash_lang', HSK: 'acs_dash_lang_hand', URL,
    location: { search: search || '', host: 'acslearn.com' },
    document: { referrer: referrer || '' },
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } } };
  const lang = vm.runInNewContext(code, ctx);
  return { lang, stored: store.acs_dash_lang || '' };
}
const S = 'https://acslearn.com';
[
  ['?lang=nl', '', '', 'en', 'en', '?lang=nl → English'],
  ['?lang=ja', 'hi', '', 'ja', 'ja', '?lang=ja (पहले हिंदी चुनी) → जापानी'],
  ['', '', S + '/pt/career.html', 'pt', 'pt', 'पिछला पन्ना /pt/career.html → पुर्तगाली'],
  ['?lang=nl', 'hi', '', 'en', 'en', '?lang=nl (पहले हिंदी चुनी) → English'],
  ['?lang=zh', 'hi', '', 'zh', 'zh', '?lang=zh (पहले हिंदी चुनी) → चीनी'],
  ['?lang=es', 'hi', '', 'es', 'es', '?lang=es (पहले हिंदी चुनी) → स्पेनिश'],
  ['', '', S + '/es/career.html', 'es', 'es', 'पिछला पन्ना /es/career.html → स्पेनिश'],
  ['?lang=fr', 'hi', '', 'fr', 'fr', '?lang=fr (पहले हिंदी चुनी) → फ़्रेंच'],
  ['', '', S + '/fr/career.html', 'fr', 'fr', 'पिछला पन्ना /fr/career.html → फ़्रेंच'],
  ['?lang=ar', 'hi', '', 'ar', 'ar', '?lang=ar (पहले हिंदी चुनी) → अरबी'],
  ['', '', S + '/ar/career.html', 'ar', 'ar', 'पिछला पन्ना /ar/career.html → अरबी'],
  ['?lang=gu', '', '', 'gu', 'gu', '?lang=gu → गुजराती'],
  ['?lang=hi', 'en', '', 'hi', 'hi', '?lang=hi → हिंदी'],
  ['', 'nl', '', 'en', 'en', 'चुनी भाषा nl → English'],
  ['', 'kn', S + '/ar/career.html', 'kn', 'kn', 'चुनी भाषा kn → कन्नड़ (पिछला पन्ना नहीं देखा जाता)'],
  ['', '', S + '/nl/career.html', 'en', 'en', 'पिछला पन्ना /nl/career.html → English'],
  ['', '', S + '/ja/', 'ja', 'ja', 'पिछला पन्ना /ja/ → जापानी'],
  ['', '', S + '/zh/', 'zh', 'zh', 'पिछला पन्ना /zh/ → चीनी'],
  ['', '', S + '/gu/rules-consent-center.html', 'gu', 'gu', 'पिछला पन्ना गुजराती नियम-पत्र → गुजराती'],
  ['', '', S + '/courses/en/', 'en', 'en', 'पिछला पन्ना /courses/en/ → English'],
  ['', '', S + '/career.html', 'hi', '', 'पिछला पन्ना हिंदी करियर → हिंदी'],
  ['', '', S + '/hi/', 'hi', '', 'पिछला पन्ना /hi/ → हिंदी'],
  ['', '', S + '/dashboard/student/', 'hi', '', 'पिछला पन्ना dashboard → हिंदी (भाषा-संकेत नहीं)'],
  ['', '', S + '/vc/x.html', 'hi', '', 'पिछला पन्ना /vc/ (भाषा नहीं) → हिंदी'],
  ['', '', 'https://www.google.com/ar/search', 'hi', '', 'दूसरी साइट से → हिंदी'],
  ['', '', '', 'hi', '', 'कोई संकेत नहीं → हिंदी'],
  /* (v1.1, ChatGPT ऑडिट P1) पहले से याद हिंदी + दूसरी भाषा का पिछला पन्ना */
  ['', 'hi', S + '/nl/career.html', 'en', 'en', 'याद हिंदी (हाथ से नहीं), पिछला पन्ना डच → English'],
  ['', 'hi', S + '/ja/', 'ja', 'ja', 'याद हिंदी (हाथ से नहीं), पिछला पन्ना जापानी होम → जापानी'],
  ['', 'hi', S + '/gu/career.html', 'gu', 'gu', 'याद हिंदी (हाथ से नहीं), पिछला पन्ना गुजराती → गुजराती'],
  ['', 'hi', S + '/ar/career.html', 'hi', '', 'हाथ से चुनी हिंदी (पैनल-पट्टी/🌐), पिछला पन्ना अरबी → हिंदी', { acs_dash_lang_hand: 'hi' }],
  ['', 'hi', S + '/ar/career.html', 'hi', '', 'पुराने यूजर की 🌐-चुनी हिंदी (acs_lang_pick), पिछला पन्ना अरबी → हिंदी', { acs_lang_pick: 'hi' }],
  ['', 'hi', S + '/nl/career.html', 'en', 'en', 'हाथ से बाद में English चुनी (पुरानी acs_lang_pick हिंदी), याद हिंदी, पिछला डच → English', { acs_dash_lang_hand: 'en', acs_lang_pick: 'hi' }],
  ['?lang=hi', 'en', S + '/ar/career.html', 'hi', 'hi', 'साफ़ ?lang=hi (पिछला पन्ना अरबी) → हिंदी'],
  ['?lang=en', 'hi', '', 'en', 'en', 'साफ़ ?lang=en (हाथ से चुनी हिंदी भी हो) → English', { acs_dash_lang_hand: 'hi' }],
  ['', 'hi', S + '/career.html', 'hi', '', 'याद हिंदी, पिछला पन्ना हिंदी → हिंदी'],
  ['', 'hi', S + '/dashboard/student/', 'hi', '', 'याद हिंदी, पैनल के भीतर का पन्ना → हिंदी'],
  ['', 'hi', '', 'hi', '', 'याद हिंदी, कोई पिछला पन्ना नहीं → हिंदी']
].forEach(([q, st, ref, want, wantStored, label, extra]) => {
  const r = run(q, st, ref, extra);
  if (r.lang === want && (wantStored === '' ? (r.stored === (st || '')) : r.stored === wantStored)) ok(label);
  else bad('pick: ' + label + ' | मिला ' + r.lang + ' (याद: ' + (r.stored || '-') + ')');
});
console.log('(क) पैनल की भाषा का चुनाव: ' + pass + ' पास');

/* (ख) भाषा-पन्नों की कड़ियाँ */
const pass0 = pass;
const LANGS = fs.readdirSync(ROOT).filter(d => /^[a-z]{2,3}$/.test(d) && d !== 'hi' && d !== 'vc' && fs.statSync(path.join(ROOT, d)).isDirectory());
const HINDI_ONLY = ['/aptitude-test.html', '/bhasha.html', '/hunar.html', '/udyam-shuruat.html'];
const LEGAL = ['/refund.html', '/privacy.html', '/terms.html'];
let pages = 0;
const A = /<a\b[^>]*?\shref="([^"]+)"/g;
for (const L of LANGS) {
  const dir = path.join(ROOT, L);
  const files = fs.readdirSync(dir).filter(f => f === 'index.html' || f === 'career.html' || f === 'aptitude-test.html' || /^rules-consent-.+\.html$/.test(f));
  const pl = PANEL.indexOf(L) >= 0 ? L : 'en';
  for (const f of files) {
    const rel = L + '/' + f, html = fs.readFileSync(path.join(dir, f), 'utf8'); pages++;
    let m; const hrefs = [];
    while ((m = A.exec(html)) !== null) hrefs.push(m[1]);
    const toHi = hrefs.filter(h => HINDI_ONLY.indexOf(h.split('#')[0].split('?')[0]) >= 0);
    if (toHi.length) bad(rel + ': हिंदी-मात्र पन्ने की कड़ी ' + toHi.join(' ')); else ok(rel);
    if (f === 'career.html') {
      const plain = hrefs.filter(h => /^\/(join\.html|registration-guide\.html|dashboard\/)$/.test(h));
      const want = hrefs.filter(h => h === '/join.html?lang=' + pl || h === '/dashboard/?lang=' + pl || h === '/registration-guide.html?lang=' + pl);
      if (plain.length) bad(rel + ': भाषा के बिना पैनल-कड़ी ' + plain.join(' '));
      else if (want.length >= 4) ok(rel + ' पैनल-कड़ियाँ ?lang=' + pl);
      else bad(rel + ': पैनल-कड़ियाँ ?lang=' + pl + ' ×' + want.length + ' (4 चाहिए)');
    }
  }
}
console.log('(ख) भाषा-पन्ने: ' + pages + ' पन्ने, ' + (pass - pass0) + ' जाँच पास');

/* (ख-2, v1.1) नीति-पन्नों की कड़ी: हिंदी के सिवा हर भाषा-folder की हर तह का हर पन्ना */
const pass1 = pass; let lpages = 0;
function walkHtml(d, out) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f), st = fs.statSync(p); if (st.isDirectory()) walkHtml(p, out); else if (f.endsWith('.html')) out.push(p); } return out; }
const NOTE = /<div class="lg-warn" role="note" data-acs-legal-note="1">[\s\S]*?<\/div>/;
for (const L of LANGS) for (const p of walkHtml(path.join(ROOT, L), [])) {
  const rel = path.relative(ROOT, p).split(path.sep).join('/');
  const html = fs.readFileSync(p, 'utf8').replace(NOTE, ''); lpages++;
  let m; const hits = []; A.lastIndex = 0;
  while ((m = A.exec(html)) !== null) if (LEGAL.indexOf(m[1].split('#')[0].split('?')[0]) >= 0) hits.push(m[1]);
  if (hits.length) bad(rel + ': हिंदी नीति-पन्ने की कड़ी ' + hits.join(' '));
}
if (pass === pass1) ok('नीति-कड़ियाँ: ' + lpages + ' भाषा-पन्नों में हिंदी नीति-पन्ने की कोई कड़ी नहीं');
console.log('(ख-2) नीति-कड़ियाँ: ' + lpages + ' भाषा-पन्ने जाँचे');

/* (ग, v1.1) English नीति-पन्ने और साझा JS */
const pass2 = pass;
for (const k of ['refund', 'privacy', 'terms']) {
  const f = path.join(ROOT, 'en', k + '.html');
  if (!fs.existsSync(f)) { bad('en/' + k + '.html नहीं बना'); continue; }
  const h = fs.readFileSync(f, 'utf8'), note = (h.match(NOTE) || [''])[0];
  if (!/<html lang="en"/.test(h)) bad('en/' + k + '.html: <html lang="en"> नहीं');
  else if (/[\u0900-\u097F]/.test(h)) bad('en/' + k + '.html: देवनागरी बची');
  else if (!/Hindi original applies/.test(note) || note.indexOf('href="/' + k + '.html"') < 0) bad('en/' + k + '.html: "हिंदी मूल मान्य" सूचना या मूल की कड़ी नहीं');
  else if (h.indexOf('<link rel="canonical" href="https://acslearn.com/en/' + k + '.html">') < 0) bad('en/' + k + '.html: canonical ग़लत');
  else ok('en/' + k + '.html');
}
const UNI = fs.readFileSync(path.join(ROOT, 'assets/acs-universal.js'), 'utf8');
/* (29-Dec-2026) नीचे की दो लाइन acsPatti बनाता है: हिंदी पर वही पता और data-href-en, बाक़ी भाषाओं पर /en/ */
const uniHi = (UNI.match(/"\/en\/(refund|privacy|terms)\.html"\]/g) || []).length;
const uniEn = (UNI.match(/nq\+"\/(refund|privacy|terms)\.html"/g) || []).length;
if (uniHi === 3 && uniEn === 3 && /nq=lang==="hi"\?"":"\/en"/.test(UNI) && /setAttribute\("data-href-en",x\[2\]\)/.test(UNI) && /localStorage\.setItem\("acs_dash_lang_hand", c\)/.test(UNI)) ok('acs-universal.js: नीचे की नीति-कड़ियाँ + हाथ से चुनी भाषा');
else bad('acs-universal.js: नीचे की नीति-कड़ियाँ (data-href-en ×' + uniHi + ', /en/ ×' + uniEn + ')');
const EXS = fs.readFileSync(path.join(ROOT, 'assets/exam-session.js'), 'utf8');
/* (16-Dec-2026, फ़ीस-नियम muft-pariksha-v1) परीक्षा मुफ़्त: ₹100 वाला बटन और उसकी वापसी-नीति कड़ी परदे से हटी।
   नियम अब: अगर कोई refund कड़ी है तो उसमें data-href-en हो; refund कड़ी न हो तो ठीक। */
var exsNoC = EXS.replace(/\/\*[\s\S]*?\*\//g, ' ');
if (!/href="\/refund\.html"/.test(exsNoC)) ok('exam-session.js: परदे पर refund कड़ी नहीं (परीक्षा मुफ़्त, 16-Dec-2026)');
else if (/href="\/refund\.html" data-href-en="\/en\/refund\.html"/.test(exsNoC)) ok('exam-session.js: refund कड़ी पैनल-भाषा में English'); else bad('exam-session.js: refund कड़ी में data-href-en नहीं');
{ const APS = fs.readFileSync(path.join(ROOT, 'assets/apt-session.js'), 'utf8');
  const i = APS.indexOf('function L(s)'), j = APS.indexOf('\n', i), fn = APS.slice(i, j);
  const k1 = '<a href="/refund.html">x</a>', k2 = 'y';
  const outL = vm.runInNewContext(fn + '; [L(K1), L(K2)]', { SX: { [k1]: '<a href="/refund.html">Refund policy</a>' }, K1: k1, K2: k2 });
  const outH = vm.runInNewContext(fn + '; L(K1)', { SX: null, K1: k1 });
  if (outL[0] === '<a href="/en/refund.html">Refund policy</a>' && outL[1] === 'y' && outH === k1) ok('apt-session.js: भाषा-पैक में refund कड़ी English, हिंदी में वही');
  else bad('apt-session.js L(): ' + JSON.stringify([outL, outH])); }
console.log('(ग) English नीति-पन्ने और साझा JS: ' + (pass - pass2) + ' जाँच पास');
console.log('\nजाँचें: पास ' + pass + ' · FAIL ' + fail + ' · चेतावनी ' + warn);
if (fail) { console.log('⛔ dev_hindi_raah_check v1.2 : FAIL ' + fail); process.exit(1); }
console.log('🏁 dev_hindi_raah_check v1.2 : भाषा-पन्ने हिंदी पर नहीं ले जाते, पैनल English/अपनी भाषा में खुलता है, नीति-पन्ने English में');
