/* ============================================================
   build_jagah_bhasha.js v1.0 (परत-4, 10-Dec-2026, पैनल-ऑडिट v1.1)
   Founder का आदेश (10-Dec-2026): "जिस भाषा बोलने वाले का भौगोलिक क्षेत्र / राज्य हो, वहाँ का भाषा या इंग्लिश,
   उपभोक्ता के मोबाईल में जो डिफ़ॉल्ट भाषा हो, अगर अपने साइट में वो भाषा है तो उसी भाषा में खुले या फिर इंग्लिश में
   खुले। ये व्यवस्था जरूर कर दो।" + फ़ैसला: English मोबाइल वाले भारतीय से जगह पूछकर राज्य की भाषा; यूजर जो भाषा चुने वही रहे।

   यह यंत्र राज्यों की सीमा (बहुत हल्की) + हर राज्य की भाषा assets/geo/in_state_lang.js में लिखता है।
   फ़ोन की जगह (अक्षांश/देशांतर) फ़ोन में ही इससे मिलाई जाती है : जगह कहीं भेजी नहीं जाती (assets/acs-universal.js v3.0)।
   स्रोत: Natural Earth 1:10m admin-1 (public domain), datamaps npm 0.5.10 (MIT) की ind.topo.json :
   generator/data/geo_src/ne_india_admin1.topo.json। पुराना नक़्शा: तेलंगाना आंध्र प्रदेश में, लद्दाख जम्मू-कश्मीर में
   (भाषा-चुनाव पर असर नहीं: तेलंगाना भी तेलुगु)। यह नक़्शा कहीं दिखाया नहीं जाता, सिर्फ़ भाषा चुनने के लिए।
   राज्य → भाषा: साइट पर उस राज्य की भाषा हो तो वही, वरना English (Founder का नियम)। नई भाषा साइट पर आए, तो यहाँ बदलें।
   चलाएँ: node generator/build_jagah_bhasha.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const CHECK = process.argv.includes("--check");
const OUT = path.join(ROOT, "assets/geo/in_state_lang.js");
const T = JSON.parse(fs.readFileSync(path.join(__dirname, "data/geo_src/ne_india_admin1.topo.json"), "utf8"));
/* राज्य (Natural Earth का नाम) → साइट की भाषा */
const LANG = {
  "Chandigarh": "hi", "Delhi": "hi", "Himachal Pradesh": "hi", "Haryana": "hi", "Jammu and Kashmir": "ur",
  "Andhra Pradesh": "te", "Kerala": "ml", "Lakshadweep": "ml", "Orissa": "or", "Dadra and Nagar Haveli": "gu",
  "Karnataka": "kn", "Maharashtra": "mr", "Andaman and Nicobar": "hi", "Assam": "as", "Manipur": "en",
  "Nagaland": "en", "Meghalaya": "en", "Punjab": "pa", "Rajasthan": "hi", "Uttar Pradesh": "hi", "Uttaranchal": "hi",
  "Jharkhand": "hi", "West Bengal": "bn", "Bihar": "hi", "Sikkim": "ne", "Chhattisgarh": "hi", "Madhya Pradesh": "hi",
  "Puducherry": "ta", "Tamil Nadu": "ta", "Gujarat": "gu", "Goa": "en", "Arunachal Pradesh": "en", "Mizoram": "en",
  "Tripura": "bn", "Daman and Diu": "gu"
};
const sc = T.transform.scale, tr = T.transform.translate;
const arcs = T.arcs.map(a => { let x = 0, y = 0; return a.map(p => { x += p[0]; y += p[1]; return [x * sc[0] + tr[0], y * sc[1] + tr[1]]; }); });
function ring(ids) { let out = []; ids.forEach((i, k) => { let a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; out = out.concat(k ? a.slice(1) : a); }); return out; }
function dp(pts, tol) {
  if (pts.length < 4) return pts;
  const keep = new Array(pts.length).fill(false); keep[0] = keep[pts.length - 1] = true;
  const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let m = -1, md = 0; const [x1, y1] = pts[a], [x2, y2] = pts[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1e-12;
    for (let i = a + 1; i < b; i++) { const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / L; if (d > md) { md = d; m = i; } }
    if (md > tol && m > 0) { keep[m] = true; st.push([a, m], [m, b]); } }
  return pts.filter((p, i) => keep[i]);
}
/* बंद घेरा (पहला = आख़िरी बिंदु): सबसे दूर के बिंदु पर दो हिस्से, फिर दोनों को अलग-अलग हल्का करें */
function dpRing(R, tol) {
  let far = 0, fd = -1; for (let i = 1; i < R.length - 1; i++) { const d = Math.hypot(R[i][0] - R[0][0], R[i][1] - R[0][1]); if (d > fd) { fd = d; far = i; } }
  if (far < 1) return R;
  return dp(R.slice(0, far + 1), tol).concat(dp(R.slice(far), tol).slice(1));
}
const r2 = v => Math.round(v * 100) / 100;
const states = [], seen = {};
let fails = 0;
for (const g of T.objects.ind.geometries) {
  const n = g.properties && g.properties.name; if (!n) continue;
  if (!LANG[n]) { console.log("⛔ राज्य की भाषा तय नहीं: " + n); fails++; continue; }
  seen[n] = 1;
  const polys = g.type === "Polygon" ? [g.arcs] : g.arcs;
  const P = [];
  for (const poly of polys) { const R = ring(poly[0]); let s = dpRing(R, 0.02).map(p => [r2(p[0]), r2(p[1])]); s = s.filter((p, i) => !i || p[0] !== s[i - 1][0] || p[1] !== s[i - 1][1]); if (s.length >= 4) P.push(s); }
  if (!P.length) { console.log("⛔ " + n + ": सीमा ख़ाली"); fails++; continue; }
  states.push({ n, l: LANG[n], p: P });
}
Object.keys(LANG).forEach(n => { if (!seen[n]) { console.log("⛔ नक़्शे में नहीं: " + n); fails++; } });
if (fails) { console.log("⛔ कुछ नहीं लिखा"); process.exit(1); }
const body = "/* assets/geo/in_state_lang.js : generator/build_jagah_bhasha.js से बना, हाथ से न बदलें। राज्य की हल्की सीमा + साइट की भाषा।\n" +
  "   स्रोत: Natural Earth admin-1 (public domain), datamaps 0.5.10 (MIT)। फ़ोन की जगह इससे फ़ोन में ही मिलती है, कहीं भेजी नहीं जाती। */\n" +
  "window.ACS_STATE_LANG=" + JSON.stringify({ v: 1, s: states }) + ";\n";
const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : null;
if (CHECK) { if (old !== body) { console.log("⛔ --check: assets/geo/in_state_lang.js बासी"); process.exit(1); } console.log("🏁 --check पास"); process.exit(0); }
fs.writeFileSync(OUT, body);
console.log("🏁 लिखा: assets/geo/in_state_lang.js · राज्य " + states.length + " · बिंदु " + states.reduce((a, s) => a + s.p.reduce((b, r) => b + r.length, 0), 0) + " · " + Buffer.byteLength(body) + " बाइट");
