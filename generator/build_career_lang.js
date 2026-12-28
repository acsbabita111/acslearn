/* build_career_lang.js v2.1 (22-Dec-2026, website zip V3: the hero cross-link anchor is found by its new text "24-question Warm-up Test in English")
   v2.0 (16-Dec-2026, ChatGPT audit: step 7b2 also sends the refund-policy link to /en/refund.html)
   v1.9 (16-Dec-2026, Founder: a language page never leads to a Hindi page; step 7b2: full test, panel links, course links -> English)
   v1.8 (10-Dec-2026, Founder "जो सही होगा वही दिखेगा": each page shows the question count of the bank its test uses, + live server count)
   v1.7 (10-Dec-2026, panel audit v1.1: baked menu links never to Hindi pages; forbidden-word gate reads page text, not link addresses)
   v1.6 (17-Nov-2026, Kannada batch K-4; v1.5 13-Nov-2026)
   v1.6: META.requiredOwn (optional): for a language whose page writes the product words in its own script
   (Founder order of 16-Nov-2026 for Kannada), the two required product phrases are checked in that form.
   A language without META.requiredOwn is checked exactly as before, and its page comes out byte-identical.
   v1.5: certificate-image swap is optional (the sample-report section left the page until khep-3).
   v1.4 (09-Nov-2026):
   v1.4: SVG-safe RTL wrapping (bidi isolates inside <svg>, <bdi> elsewhere).
   v1.3: RTL auto-bdi wrapper + per-language styleInject + RTL bare-Latin gate.
   v1.2: META.swaps surgical-op; version-less page stamp (builder upgrades
   no longer touch page bytes unless output ops change).
   Generic builder: /<code>/career.html from career.html (hi v1.8) +
   generator/career_<code>_strings.js. Supersedes build_career_en.js for
   all languages including en (same en output except hreflang set + stamp).
   Pure function of the hi source: re-run => byte-identical. Fail-closed:
   node/attr pin, per-pair digit guard, zero Devanagari, target-script
   minimum, forbidden/required gates, hreflang inherit check.
   Run: node generator/build_career_lang.js <code>   e.g. en, zh */
'use strict';
const fs = require('fs');
const path = require('path');

const code = (process.argv[2] || '').trim();
if (!code) { console.log('usage: node build_career_lang.js <code>'); process.exit(1); }
const S = require('./career_' + code + '_strings.js');
const T = S.T || S.EN;                 // translated node texts
const AT = S.ATTR_T || S.ATTR_EN;      // translated attr texts
const NUM_EXEMPT = S.NUM_EXEMPT || {};

/* per-language META with en defaults (keeps existing en output semantics) */
const DEF = {
  locale: 'en_US', dir: 'ltr',
  fontRepl: '',                        /* replaces the Noto-Devanagari family chunk */
  svgFont: 'Inter',                    /* replaces 'Noto Sans Devanagari' in SVG font-family */
  homeHref: '/en/',
  previewHref: '/en/aptitude-test.html',
  crossAnchor: 'href="/career.html" style="color:#F9A825;font-weight:800">Read this page in Hindi \u2192',
  certImg: '/assets/career-report-sample-en.webp',
  scriptRe: null, scriptMin: 0,
  required: [], forbidden: [],
  stampNote: ''
};
const META = Object.assign({}, DEF, S.META || {});

const ROOT = path.join(__dirname, '..');
/* 28-Dec-2026: करियर का दिखने वाला पन्ना अब build_career_naya.py बनाता है; यह यंत्र उसका पाठ-स्रोत बनाता है: data/career_naya/purana/ */
const PUR = path.join(ROOT, 'generator', 'data', 'career_naya', 'purana');
const SRC = path.join(PUR, 'hi.html');
const OUT_DIR = path.join(ROOT, code);
const OUT = path.join(PUR, code + '.html');

let fails = 0;
function ok(m){ console.log('  \u2713 ' + m); }
function bad(m){ console.log('  \u2717 FAIL: ' + m); fails++; }
function count(h, n){ return h.split(n).length - 1; }
function digits(s){ const m = s.match(/\d[\d,\.]*/g) || []; return m.map(x=>x.replace(/[,\.]+$/,'')); }

const hi = fs.readFileSync(SRC, 'utf8');
console.log('source: career.html (hi) bytes=' + Buffer.byteLength(hi) + ' | lang=' + code);
if (count(hi, 'report-sample v1.8') !== 1) { bad('hi source is not v1.8: run patch_career_hi.js first'); }

/* 1) extract hi nodes/attrs (unique, first-seen) */
const nodeRe = />([^<>]*[\u0900-\u097F][^<>]*)</g;
const seen = new Set(); const hiNodes = [];
let m;
while ((m = nodeRe.exec(hi)) !== null) {
  if (m[1].trim() && !seen.has(m[1])) { seen.add(m[1]); hiNodes.push(m[1]); }
}
const attrRe = /(aria-label|alt|content|title|placeholder)="([^"]*[\u0900-\u097F][^"]*)"/g;
const aSeen = new Set(); const hiAttrs = [];
while ((m = attrRe.exec(hi)) !== null) {
  if (!aSeen.has(m[2])) { aSeen.add(m[2]); hiAttrs.push(m[2]); }
}
if (hiNodes.length === T.length) ok('node-count pin ' + T.length + '/' + T.length);
else bad('node-count ' + hiNodes.length + ' \u2260 strings ' + T.length);
if (hiAttrs.length === AT.length) ok('attr-count pin ' + AT.length + '/' + AT.length);
else bad('attr-count ' + hiAttrs.length + ' \u2260 ' + AT.length);
if (fails) { console.log('\u26d4 stop.'); process.exit(1); }

/* 2) digit-set guard */
for (let i = 0; i < T.length; i++) {
  if (NUM_EXEMPT[i]) continue;
  const hd = digits(hiNodes[i]); if (!hd.length) continue;
  const ed = digits(T[i]);
  for (const d of hd) {
    const k = ed.indexOf(d);
    if (k === -1) { bad('digit "' + d + '" missing @idx ' + i + ' | hi: ' + hiNodes[i].slice(0,50)); break; }
    ed.splice(k, 1);
  }
}
if (!fails) ok('digit-set guard: all pairs pass');
if (fails) { console.log('\u26d4 stop.'); process.exit(1); }

let out = hi;

/* 3) hero cross-link anchor (Latin, exact once in hi source) */
/* (v2.1, 22-Dec-2026, website zip V3, UDV2-06) the Hindi page's English link now carries the new product name */
const oldA = 'href="/en/aptitude-test.html" style="color:#F9A825;font-weight:800">24-question Warm-up Test in English \u2192';
if (count(out, oldA) === 1) { out = out.split(oldA).join(META.crossAnchor); ok('hero cross-link set'); }
else bad('hero cross-link anchor \u00d7' + count(out, oldA));

/* 3b) RTL auto-bdi: wrap Latin/digit runs inside translated text nodes so
   phone numbers, brands, prices render LTR inside RTL flow (v7.9 rule).
   Exempt: title/JSON-LD indices (META.bdiExempt), nodes that already carry
   markup, and attribute strings (markup is invalid there).
   08-Dec-2026 (Urdu v1.0): a trailing ® or ™ stays inside the run, so "Applied Computer School®"
   shows the mark right after "School" in RTL (before, the mark jumped to the left of the name). */
const BDI_RUN = /[A-Za-z0-9](?:[A-Za-z0-9\u20b9$@.,:+%\/'&#;-]|(?: )(?=[A-Za-z0-9\u20b9$]))*[A-Za-z0-9%.\u20b9$\u00ae\u2122]|[A-Za-z0-9\u20b9$]/g;
const TT = T.slice();
function inSvg(doc, pos) { const a = doc.lastIndexOf('<svg', pos); const b2 = doc.lastIndexOf('</svg>', pos); return a !== -1 && a > b2; }
if (META.dir === 'rtl') {
  const exempt = new Set(META.bdiExempt || []);
  let wrapped = 0, isolated = 0;
  for (let i = 0; i < TT.length; i++) {
    if (exempt.has(i)) continue;
    if (TT[i].indexOf('<') !== -1) continue;        /* keep hand-written markup as-is */
    const pos = hi.indexOf('>' + hiNodes[i] + '<');
    if (pos !== -1 && inSvg(hi, pos)) {
      /* <bdi> is invalid inside SVG <text> (content gets dropped) — use
         Unicode bidi isolates LRI(U+2066)…PDI(U+2069) instead. */
      TT[i] = TT[i].replace(BDI_RUN, function (run) { isolated++; return '\u2066' + run + '\u2069'; });
      /* 24-Dec-2026 (Arabic v1.0): the browser draws SVG text with a left-to-right base, so a line with a number put its words in the
         wrong order ("24 sectors on your phone" became "sectors on your phone 24"). The whole line is a right-to-left isolate RLI(U+2067)…PDI.
         A numbered list line ("1. ...") stays: its number belongs to the left edge of the card; so does a label ending in ":" (its value is the next piece). */
      if (/[\u0590-\u06FF]/.test(TT[i]) && !/^\s*\u2066?\d+\./.test(TT[i]) && !/:\s*$/.test(TT[i])) TT[i] = '\u2067' + TT[i] + '\u2069';
    } else {
      /* 08-Dec-2026 (Urdu v1.0): a run inside ( ) keeps its spaces as no-break spaces, so "(Career Interest Test)"
         never breaks over two lines (a broken LTR run in RTL put the brackets on the wrong ends of the lines). */
      TT[i] = TT[i].replace(BDI_RUN, function (run, off, str) { wrapped++; if (str.charAt(off - 1) === '(' && str.charAt(off + run.length) === ')') run = run.replace(/ /g, '\u00a0'); return '<bdi dir="ltr">' + run + '</bdi>'; });
    }
  }
  ok('RTL auto-bdi: ' + wrapped + ' bdi runs + ' + isolated + ' SVG isolate runs');
}

/* 4) node replacements, longest first */
const order = Array.from({length: T.length}, (_, i) => i)
  .sort((a, b) => hiNodes[b].length - hiNodes[a].length);
let repl = 0;
for (const i of order) {
  const from = '>' + hiNodes[i] + '<';
  const c = count(out, from);
  if (c < 1) { bad('node @' + i + ' not found: ' + hiNodes[i].slice(0, 60)); continue; }
  out = out.split(from).join('>' + TT[i] + '<'); repl += c;
}
ok('nodes replaced: ' + repl + ' occurrences (' + T.length + ' unique)');

/* 5) attrs */
const aOrder = Array.from({length: AT.length}, (_, i) => i)
  .sort((a, b) => hiAttrs[b].length - hiAttrs[a].length);
for (const i of aOrder) {
  const from = '="' + hiAttrs[i] + '"';
  if (count(out, from) < 1) { bad('attr @' + i + ' not found'); continue; }
  out = out.split(from).join('="' + AT[i] + '"');
}
ok('attrs replaced');

/* 6) links */
function rew(from, to, min, label) {
  const c = count(out, from);
  if (c < min) { bad(label + ' \u00d7' + c + ' < ' + min); return; }
  out = out.split(from).join(to); ok(label + ' \u00d7' + c);
}
rew('href="/aptitude-test.html#apt-start"', 'href="' + META.previewHref + '"', 1, 'preview CTA');
const fullKeep = count(out, 'href="/aptitude-test.html#apt-full"');
rew('href="/aptitude-test.html"', 'href="' + META.previewHref + '"', 1, 'test-page link');
if (count(out, 'href="/aptitude-test.html#apt-full"') === fullKeep && fullKeep >= 1) ok('#apt-full (Hindi full test) untouched \u00d7' + fullKeep);
else bad('#apt-full changed');
rew('href="/"', 'href="' + META.homeHref + '"', 1, 'home link');
/* 6b) 10-Dec-2026 (panel audit v1.1): the other baked menu links never go to a Hindi page: the language's own page
   (links.js href_lang) if it exists, else English (Founder rule 16-Nov-2026). Before this, 7 items opened Hindi pages. */
require('./lib_menu_lang.js').readLinks().menu.forEach(m => {
  if (m.key === 'home') return;
  const to = (m.href_lang && m.href_lang[code]) || m.href_en;
  if (!to || to === m.href) return;
  rew('class="acs-mitem" href="' + m.href + '"', 'class="acs-mitem" href="' + to + '"', 1, 'menu link ' + m.key);
});

/* 7) head */
function one(from, to, label) {
  const c = count(out, from);
  if (c !== 1) { bad(label + ' \u00d7' + c + ' \u2260 1'); return; }
  out = out.split(from).join(to); ok(label);
}
one('<html lang="hi">', '<html lang="' + code + '"' + (META.dir === 'rtl' ? ' dir="rtl"' : '') + '>', 'lang=' + code);
one('rel="canonical" href="https://acslearn.com/career.html"',
    'rel="canonical" href="https://acslearn.com/' + code + '/career.html"', 'canonical');
one('property="og:url" content="https://acslearn.com/career.html"',
    'property="og:url" content="https://acslearn.com/' + code + '/career.html"', 'og:url');
one('content="hi_IN"', 'content="' + META.locale + '"', 'og:locale ' + META.locale);
const noto = '&family=Noto+Sans+Devanagari:wght@400;600;700;800;900';
if (count(out, noto) >= 1) { out = out.split(noto).join(META.fontRepl || ''); ok('fonts for ' + code); }
else bad('Noto-family chunk missing');
out = out.split('Noto Sans Devanagari').join(META.svgFont);
ok('SVG font-family \u2192 ' + META.svgFont);
one('<!-- generator: build_landing4.js v1.7.2 + hreflang v1.7.3 + report-sample v1.8 \u2014 \u0939\u093e\u0925 \u0938\u0947 \u0928 \u092c\u0926\u0932\u0947\u0902 -->',
    '<!-- generator: build_career_lang.js (lang=' + code + ', from career.html hi v1.8' + META.stampNote + ') \u2014 do not edit by hand -->', 'ver-stamp');
one('<!-- \u092a\u0930\u0924 1: CONFIG + LINKS -->', '<!-- layer 1: CONFIG + LINKS -->', 'comment: layer-1');
if (META.styleInject) {
  const mark = '</title>';
  if (count(out, mark) === 1) { out = out.split(mark).join(mark + '\n<style>' + META.styleInject + '</style>'); ok('styleInject'); }
  else bad('styleInject anchor');
}
/* v1.5: the sample-report section is off the Hindi page until khep-3 (certificate with number and QR); the swap runs only when the image is there */
if (count(out, 'src="/assets/career-report-sample-hi.webp"') === 0) ok('certificate image: not on the page (returns with khep-3)');
else one('src="/assets/career-report-sample-hi.webp"', 'src="' + META.certImg + '"', 'certificate image');

/* 7b) per-language surgical swaps (post-translation state, fail-closed) */
for (const sw of (META.swaps || [])) {
  const c = count(out, sw.from);
  const need = sw.min || 1;
  if (c < need) { bad('swap "' + (sw.label || sw.from.slice(0, 30)) + '" \u00d7' + c + ' < ' + need); continue; }
  out = out.split(sw.from).join(sw.to); ok('swap: ' + (sw.label || sw.from.slice(0, 30)) + ' \u00d7' + c);
}

/* 7c) 24-Dec-2026 (Arabic v1.0): a <bdi> written by hand inside SVG <text> is not drawn by the browser, so the numbers 120 and 5
   were missing from the last line of the engine picture in Urdu and Arabic. Such a line becomes one right-to-left isolate with its numbers. */
if (META.dir === 'rtl') {
  let fixed = 0;
  out = out.replace(/<svg[\s\S]*?<\/svg>/g, function (g) {
    return g.replace(/(<text[^>]*>)([^<]*(?:<bdi dir="ltr">[^<]*<\/bdi>[^<]*)+)(<\/text>)/g, function (m, a, t, z) {
      fixed++; return a + '\u2067' + t.replace(/<bdi dir="ltr">([^<]*)<\/bdi>/g, '\u2066$1\u2069') + '\u2069' + z;
    });
  });
  if (/<svg(?:(?!<\/svg>)[\s\S])*<bdi/.test(out)) bad('a <bdi> is still inside an SVG picture');
  else ok('SVG lines with hand-written numbers: ' + fixed);
}

/* 7b2) v1.9 (16-Dec-2026, Founder: "हिन्दी के अलावे कोई भाषा का कोई पेज अगर हिन्दी पर आता है तो उसको इंग्लिश पर
   जाने के लिए डायवर्ट करना होगा"). A language page never sends the reader to a Hindi page, except the one link to the
   Hindi original (/career.html, original-language rule):
   (a) a language without its own career test: the full-test buttons go to the English full test (before: Hindi test page);
   (b) panel links carry the language: the language's own panel (lib_panel_langs.js ORDER), else English (?lang=);
   (c) the three Hindi-only course pages: language and skill courses -> /courses/en/, own enterprise -> /en/industries/. */
{
  const PANEL = require('./lib_panel_langs.js').ORDER;
  const pl = PANEL.indexOf(code) >= 0 ? code : 'en';
  if (count(out, 'href="/aptitude-test.html#apt-full"') > 0)
    rew('href="/aptitude-test.html#apt-full"', 'href="/en/aptitude-test.html#apt-full"', 3, 'full test: English test page (16-Dec-2026)');
  rew('href="/join.html"', 'href="/join.html?lang=' + pl + '"', 1, 'registration link ?lang=' + pl);
  rew('href="/dashboard/"', 'href="/dashboard/?lang=' + pl + '"', 2, 'dashboard links ?lang=' + pl);
  rew('class="acs-mitem" href="/registration-guide.html"', 'class="acs-mitem" href="/registration-guide.html?lang=' + pl + '"', 1, 'menu registration ?lang=' + pl);
  rew('href="/bhasha.html"', 'href="/courses/en/"', 1, 'language courses: /courses/en/');
  rew('href="/hunar.html"', 'href="/courses/en/"', 1, 'skill courses: /courses/en/');
  rew('href="/udyam-shuruat.html"', 'href="/en/industries/"', 1, 'own enterprise: /en/industries/');
  /* (v2.0, 16-Dec-2026, ChatGPT audit P1) the refund-policy link -> the English refund page (/en/refund.html, build_menu_lang.js) */
  rew('href="/refund.html"', 'href="/en/refund.html"', 1, 'refund policy: /en/refund.html');
  const left = ['href="/aptitude-test.html', 'href="/bhasha.html"', 'href="/hunar.html"', 'href="/udyam-shuruat.html"',
                'href="/join.html"', 'href="/dashboard/"', 'href="/registration-guide.html"',
                'href="/refund.html"', 'href="/privacy.html"', 'href="/terms.html"'].filter(n => count(out, n) > 0);
  if (left.length === 0) ok('no link to a Hindi page left (except the Hindi original)');
  else bad('link to a Hindi page left: ' + left.join(' '));
}

/* 7c) v1.8 (10-Dec-2026, Founder: "फिक्स को लाइव गिनती लगा दो। जो सही होगा वही दिखेगा"): question count of the bank this page's
   test really uses. Languages whose career test is live in their own language (lib_apt_langs.js LIVE) show their own server bank
   (generator/data/apt_counts.json "bank"); every other language page leads to the English test and shows the English bank.
   The live script (assets/apt-live-count.js) then puts the live server count on the page; the printed number is only the fallback. */
const COUNTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'apt_counts.json'), 'utf8'));
const BANKC = COUNTS.bank || {};
const LIVE_LANGS = require('./lib_apt_langs.js').LIVE;
const bankLang = (LIVE_LANGS.indexOf(code) >= 0 && BANKC[code] > 0) ? code : 'en';
if (!(BANKC.hi > 0) || !(BANKC[bankLang] > 0)) bad('apt_counts.json bank: hi or ' + bankLang + ' missing');
const hiBaked = (BANKC.hi || 0).toLocaleString('en-IN'), myBaked = (BANKC[bankLang] || 0).toLocaleString('en-IN');
one('src="/assets/apt-live-count.js" data-apt-lang="hi" data-apt-baked="' + hiBaked + '"',
    'src="/assets/apt-live-count.js" data-apt-lang="' + bankLang + '" data-apt-baked="' + myBaked + '"', 'live count: bank ' + bankLang + ' ' + myBaked);
if (myBaked !== hiBaked) {
  const nHi = count(hi, hiBaked) - 1, nOut = count(out, hiBaked);
  if (nHi >= 2 && nOut === nHi) { out = out.split(hiBaked).join(myBaked); ok('question count ' + hiBaked + ' \u2192 ' + myBaked + ' \u00d7' + nOut); }
  else bad('question count ' + hiBaked + ': page \u00d7' + nOut + ' \u2260 hi source \u00d7' + nHi);
}

/* 7e) 25-Dec-2026 (ChatGPT audit of the Chinese zip, ZH-04 and ZH-05): two honest lines for a language that asks for them in its META.
   draftNote: "this text is an AI draft, the language committee has not checked it yet", at the top of the page.
   coverNote: 1,172 is the master list of enterprises; {q} questions of this language deal directly with {n} of them (apt_counts.json "bank_udyam", counted by machine
   from the server bank). Pages of the other languages are not touched. */
if (META.draftNote) {
  const m0 = out.indexOf('<main id="acs-content">'), m1 = out.indexOf('</style>', m0) + 8;
  if (m0 < 0 || m1 < 8 || out.slice(m1, m1 + 4) !== '<svg') bad('draft note: place not found');
  else { out = out.slice(0, m1) + '<p style="max-width:860px;margin:4px auto 12px;padding:10px 14px;background:#FFF8E1;border:1.5px solid #F9A825;border-radius:10px;color:#0B1F3A;font-size:17px;line-height:1.7;text-align:center">🌐 ' + META.draftNote + '</p>' + out.slice(m1); ok('AI draft note'); }
}
if (META.coverNote && !((COUNTS.bank_udyam || {})[code] >= COUNTS.udyam_total)) {   /* 27-Dec-2026: every enterprise has questions in this language = no note */
  const nU = (COUNTS.bank_udyam || {})[code], c0 = out.indexOf(META.coverAfter), c1 = out.indexOf('</p>', c0) + 4;
  if (!(nU > 0) || c0 < 0 || c1 < 4 || count(out, META.coverAfter) !== 1) bad('cover note: number or place not found');
  else { out = out.slice(0, c1) + '<p style="font-size:19px;line-height:1.8;text-align:justify">' + META.coverNote.replace('{q}', myBaked).replace('{n}', nU.toLocaleString('en-IN')) + '</p>' + out.slice(c1); ok('cover note: ' + nU + ' enterprises'); }
}

/* 8) gates */
/* mojibake gate: broken escapes in strings show up as U+FFFD or lone surrogates */
if (out.indexOf('\uFFFD') === -1) ok('no replacement char \uFFFD');
else bad('replacement char \uFFFD found (broken escape in strings?)');
if (!/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(out)) ok('no lone surrogates');
else bad('lone surrogate found (broken emoji escape in strings?)');
const dev = out.match(/[\u0900-\u0963\u0966-\u097F]/g);  /* danda U+0964/65 is pan-Indic (Bengali uses it too) */
if (META.allowDevanagari) ok('Devanagari target language \u2014 leakage gate waived');
else if (!dev) ok('Devanagari left: 0');
else {
  bad('Devanagari left: ' + dev.length);
  (out.match(/.{0,40}[\u0900-\u0963\u0966-\u097F].{0,40}/g) || []).slice(0, 8).forEach(c => console.log('    \u2026' + c.replace(/\n/g, ' ') + '\u2026'));
}
if (META.scriptRe) {
  const n = (out.match(META.scriptRe) || []).length;
  if (n >= META.scriptMin) ok('target-script chars: ' + n + ' \u2265 ' + META.scriptMin);
  else bad('target-script chars ' + n + ' < ' + META.scriptMin);
}
['Adaptive Testing', 'adaptive testing', '950 industries', '950 sectors',
 '100% guarantee', 'certified by RIASEC', 'RIASEC-certified',
 'not proof of ability', 'not a qualification certificate', 'qualification certificate']
 .concat(META.forbidden).forEach(w => {
  /* 10-Dec-2026: page text only; link addresses (href/src/action) are fixed slugs, e.g. /en/industries/ (address rule v1.1) */
  if (out.replace(/\s(?:href|src|action)="[^"]*"/g, '').indexOf(w) === -1) ok('forbidden absent: ' + w);
  else bad('forbidden present: ' + w);
});
['ACS GOLDEN PASS', 'RIASEC', myBaked, 'Golden Pass Included', 'Applied Computer School']
 .map(w => (META.requiredOwn && META.requiredOwn[w]) || w)   /* v1.6: a language that writes the product words in its own script names its own form here */
 .concat(META.required).forEach(w => {
  if (out.indexOf(w) !== -1) ok('required present: ' + w.slice(0, 40));
  else bad('required missing: ' + w.slice(0, 40));
});
if (META.dir === 'rtl') {
  const body = out.slice(out.indexOf('<body'));
  const bare = [];
  const tn = />([^<>]+)</g; let bm;
  while ((bm = tn.exec(body)) !== null) {
    const t = bm[1].replace(/\u2066[^\u2069]*\u2069/g, '');   /* isolated LTR runs are safe */
    if (!/[\u0600-\u06FF]/.test(t)) continue;      /* only mixed Arabic+Latin nodes matter */
    const runs = t.match(/[A-Za-z][A-Za-z0-9]{2,}/g) || [];
    if (runs.length) bare.push(runs.slice(0,3).join(','));
  }
  if (bare.length === 0) ok('RTL gate: no bare Latin runs in mixed nodes');
  else { bad('RTL gate: bare Latin in ' + bare.length + ' mixed nodes'); bare.slice(0,6).forEach(x=>console.log('    ' + x)); }
}
const srcHr = count(hi, 'hreflang="');
const hrRaw = count(out, 'hreflang="');
const hrSet = new Set((out.match(/hreflang="[^"]+"/g) || []));
if (hrRaw === srcHr && hrSet.size === srcHr && count(out, 'hreflang="' + code + '"') === 1)
  ok('hreflang inherited \u00d7' + hrRaw + ' incl. self');
else bad('hreflang raw=' + hrRaw + ' unique=' + hrSet.size + ' src=' + srcHr);

if (fails) { console.log('\n\u26d4 ' + fails + ' FAIL \u2014 nothing written.'); process.exit(1); }

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : null;
fs.writeFileSync(OUT, out);
console.log('\n\ud83c\udfc1 PASS \u2014 ' + code + '/career.html (' + Buffer.byteLength(out) + ' bytes)' + (prev === out ? ' [re-run: zero byte changes]' : ''));
