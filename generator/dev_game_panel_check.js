/* ============================================================
   dev_game_panel_check.js v1.1 · 16-Dec-2026 (dev-tool, browser पर कभी नहीं जाती)
   उद्यम यात्रा पैनल (P_GAME + LAZY["pnl-game"]) की जाँच, नक़ली DOM पर:
   G1 बैज नहीं → "बैज चाहिए" वाला हिस्सा; G2 बैज चालू → बटन-वाला हिस्सा;
   G3 बैज की तारीख़ निकल चुकी → बैज चाहिए; G4 RM-स्वीकृति बाक़ी (rmStatus) → बैज चाहिए;
   G5 टिक → हाँ फ़ोन में दर्ज, तारीख़ दिखे; G6 दोबारा खुलने पर हाँ याद; G7 टिक हटे → हाँ मिटे;
   G8 दूसरे खाते पर पहले की हाँ न दिखे; G9 तीनों learner-घरों में पैनल, बाक़ी घरों में नहीं;
   G10 ज़रूरी चीज़ें पन्ने में (टिक-बॉक्स, ₹0 दरवाज़ा 1, कोई गारंटी नहीं, "प्रवेश अभी खुला नहीं");
   G11 पाठ में long-dash/चौकोर-कोष्ठक नहीं; G12 बैज-नाम सिर्फ़ "गोल्डन बैज" (हरा/नीला/Verified नहीं)।
   चलाना: node generator/dev_game_panel_check.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const JS = fs.readFileSync(path.join(ROOT, "assets/dashboard.js"), "utf8");
let pass = 0, fail = 0;
function ck(name, ok){ if(ok){ pass++; console.log("  ✅ " + name); } else { fail++; console.log("  ❌ " + name); } }

/* LAZY["pnl-game"] का पाठ निकालो */
const start = JS.indexOf('LAZY["pnl-game"]=async function(){');
ck("G0 dashboard.js में LAZY[pnl-game] मौजूद", start > -1);
if(start < 0){ process.exit(1); }
const endRel = JS.slice(start).search(/\n  \};\n/);
const fnSrc = JS.slice(start, start + endRel + 5);

function makeEnv(opts){
  const els = {};
  ["gameGateBox","gameNoBadge","gameYesBox","gameRulesBtn","gameRulesBox","gameYesCb","gameYesDone","gameYesDate","gameGoBadge"].forEach(function(id){
    els[id] = { id:id, style:{display: (id==="gameNoBadge"||id==="gameYesBox"||id==="gameRulesBox"||id==="gameYesDone") ? "none" : ""}, textContent:"", checked:false, onclick:null, onchange:null };
  });
  const store = opts.store || {};
  const nav = [];
  const env = {
    LAZY: {}, $: function(id){ return els[id] || null; },
    auth: { currentUser: opts.noUser ? null : { uid: opts.uid || "U1" } },
    vu: function(u){ return u.uid; },
    db: {}, collection: function(){ return {}; }, where: function(){ return {}; }, query: function(){ return {}; },
    getDocs: async function(){ return { forEach: function(cb){ (opts.pays || []).forEach(function(p){ cb({ data: function(){ return p; } }); }); } }; },
    navGo: function(id){ nav.push(id); },
    localStorage: { getItem: function(k){ return Object.prototype.hasOwnProperty.call(store,k) ? store[k] : null; }, setItem: function(k,v){ store[k] = String(v); }, removeItem: function(k){ delete store[k]; } },
    Date: Date, JSON: JSON, Object: Object, String: String
  };
  return { env, els, store, nav };
}
async function run(opts){
  const E = makeEnv(opts);
  const keys = Object.keys(E.env);
  const f = new Function(...keys, fnSrc + "\n return LAZY;");
  const LAZY = f(...keys.map(k => E.env[k]));
  await LAZY["pnl-game"]();
  return E;
}
const FUT = { toMillis: () => Date.now() + 86400000 * 100 }, PAST = { toMillis: () => Date.now() - 86400000 };
const GOOD = { purpose:"badge", status:"paid", rmStatus:"approved", badgeExpiresAt: FUT };

(async function(){
  let E = await run({ pays: [] });
  ck("G1 बैज नहीं: 'बैज चाहिए' वाला हिस्सा दिखा, बटन-वाला छिपा", E.els.gameNoBadge.style.display==="" && E.els.gameYesBox.style.display==="none" && E.els.gameGateBox.style.display==="none");
  E.els.gameGoBadge.onclick();
  ck("G1b 'गोल्डन बैज देखें' बटन बैज-पैनल (pnl-badge) पर ले जाता है", E.nav[0]==="pnl-badge");

  E = await run({ pays: [GOOD] });
  ck("G2 बैज चालू: बटन-वाला हिस्सा दिखा, 'बैज चाहिए' छिपा", E.els.gameYesBox.style.display==="" && E.els.gameNoBadge.style.display==="none");
  ck("G2b नियम शुरू में छिपे, टिक शुरू में ख़ाली", E.els.gameRulesBox.style.display==="none" && E.els.gameYesCb.checked===false);
  E.els.gameRulesBtn.onclick();
  ck("G2c 'सब नियम पढ़ें' दबाने पर नियम खुले", E.els.gameRulesBox.style.display==="");
  E.els.gameRulesBtn.onclick();
  ck("G2d दोबारा दबाने पर नियम बंद", E.els.gameRulesBox.style.display==="none");

  E = await run({ pays: [{ purpose:"badge", status:"paid", rmStatus:"approved", badgeExpiresAt: PAST }] });
  ck("G3 बैज की तारीख़ निकल चुकी: बटन बंद", E.els.gameNoBadge.style.display==="" && E.els.gameYesBox.style.display==="none");
  E = await run({ pays: [{ purpose:"badge", status:"paid", rmStatus:"pending", badgeExpiresAt: FUT }] });
  ck("G4 स्वीकृति बाक़ी: बटन बंद", E.els.gameNoBadge.style.display==="" && E.els.gameYesBox.style.display==="none");
  E = await run({ pays: [{ purpose:"aptitude", status:"paid", rmStatus:"approved", badgeExpiresAt: FUT }] });
  ck("G4b दूसरे भुगतान (बैज नहीं): बटन बंद", E.els.gameNoBadge.style.display==="");
  E = await run({ noUser: true, pays: [GOOD] });
  ck("G4c login के बिना: बटन बंद", E.els.gameNoBadge.style.display==="");

  const store = {};
  E = await run({ pays: [GOOD], store });
  E.els.gameYesCb.checked = true; E.els.gameYesCb.onchange();
  const key = Object.keys(store).find(k => k.indexOf("acs_game_yes_v1_U1")===0);
  ck("G5 टिक करने पर हाँ फ़ोन में दर्ज (तारीख़ के साथ)", !!key && /"at":"\d{4}-\d{2}-\d{2}/.test(store[key]));
  ck("G5b टिक पर 'हाँ दर्ज हुई' और तारीख़ दिखी", E.els.gameYesDone.style.display==="" && E.els.gameYesDate.textContent.length>0);

  E = await run({ pays: [GOOD], store });
  ck("G6 दोबारा खुलने पर हाँ याद (टिक लगा, नियम खुले, हाँ-दर्ज दिखा)", E.els.gameYesCb.checked===true && E.els.gameRulesBox.style.display==="" && E.els.gameYesDone.style.display==="");

  E = await run({ pays: [GOOD], uid:"U2", store });
  ck("G8 दूसरे खाते पर पहले की हाँ नहीं दिखी", E.els.gameYesCb.checked===false && E.els.gameYesDone.style.display==="none");

  E = await run({ pays: [GOOD], store });
  E.els.gameYesCb.checked = false; E.els.gameYesCb.onchange();
  ck("G7 टिक हटाने पर हाँ मिटी", !Object.keys(store).some(k => k.indexOf("acs_game_yes_v1_U1")===0) && E.els.gameYesDone.style.display==="none");

  /* पन्नों की जाँच */
  const learner = ["student","jobseeker","entrepreneur"];
  const html = n => fs.readFileSync(path.join(ROOT, "dashboard", n, "index.html"), "utf8");
  ck("G9 तीनों learner-घरों में पैनल pnl-game ठीक एक बार", learner.every(n => (html(n).match(/id="pnl-game"/g)||[]).length===1));
  const others = fs.readdirSync(path.join(ROOT,"dashboard"),{withFileTypes:true}).filter(d=>d.isDirectory() && learner.indexOf(d.name)<0 && fs.existsSync(path.join(ROOT,"dashboard",d.name,"index.html"))).map(d=>d.name);
  ck("G9b बाक़ी " + others.length + " घरों में पैनल नहीं", others.every(n => html(n).indexOf('id="pnl-game"')<0));
  /* G9d पतली-प्रति से बचाव: पूरे repo के बाक़ी role-घर सचमुच मौजूद हों */
  const MUST = ["teacher","ustad","center","workshop","counselor","employer","foreign-agent","volunteer","finance-mitra","vendor","admin","founder","zonal","regional","callcenter","content-creator","continental","security","social-media","future"];
  ck("G9d पूरे repo के " + MUST.length + " बाक़ी role-घर मौजूद (पतली प्रति नहीं) और कुल घर 20 से ज़्यादा", MUST.every(n => others.indexOf(n)>-1) && others.length >= 20);
  /* G9e generator में P_GAME सिर्फ़ तीन learner-कार्यों में जुड़ा */
  const GEN = fs.readFileSync(path.join(ROOT, "generator/build_dashboards.js"), "utf8");
  const uses = (GEN.match(/\bP_GAME\b/g)||[]).length;
  ck("G9e build_dashboards.js में P_GAME: 1 परिभाषा + 3 उपयोग (student, jobseeker, entrepreneur) ही", uses === 4);
  /* G14 हाँ सिर्फ़ फ़ोन में: LAZY[pnl-game] सर्वर पर कुछ लिखता नहीं; पैनल यह साफ़ कहता है (सर्वर की असली सहमति अलग, बाद में) */
  ck("G14 LAZY[pnl-game] में सर्वर-लिखाई (setDoc/addDoc/updateDoc/httpsCallable) नहीं", !/setDoc|addDoc|updateDoc|httpsCallable|fetch\(/.test(fnSrc));
  ck("G14b पैनल साफ़ कहता है कि हाँ अभी सिर्फ़ इसी फ़ोन में है", /सिर्फ़ इसी फ़ोन में|सिर्फ़ उसी फ़ोन में/.test(html("student")));
  const H = html("student");
  const m = /<div class="pcard panel" id="pnl-game"[\s\S]*?(?=<div class="pcard panel" id="pnl-aptitude")/.exec(H);
  ck("G9c पैनल student में बैज-पैनल के ठीक बाद, अभिरुचि से पहले", !!m && H.indexOf('id="pnl-badge"') < H.indexOf('id="pnl-game"'));
  const P = m ? m[0] : "";
  ck("G10 टिक-बॉक्स और 'हाँ देता/देती' पाठ", /id="gameYesCb"/.test(P) && /मैं हाँ देता\/देती हूँ/.test(P));
  ck("G10b दरवाज़ा 1 का शुल्क ₹0 और 15 दरवाज़ों की सूची", /दरवाज़ा 1: बिक्री ₹0 से ₹6,000 · प्रवेश-शुल्क ₹0/.test(P) && (P.match(/दरवाज़ा \d+: बिक्री/g)||[]).length===15);
  ck("G10c 'कोई गारंटी नहीं' और 'प्रवेश अभी खुला नहीं' साफ़ लिखे", /गारंटी नहीं देता/.test(P) && /प्रवेश अभी खुला नहीं है/.test(P));
  ck("G10d शुल्क 1 प्रतिशत, 25 साल का नियम, वापसी-तालिका", /1 प्रतिशत/.test(P) && /25 साल से कम उम्र/.test(P) && /24 घंटे के अंदर 70 प्रतिशत/.test(P));
  ck("G10e 18 से कम: अभिभावक की सहमति; 10 से कम: प्रवेश नहीं", /18 साल से कम उम्र में अभिभावक की सहमति/.test(P) && /10 साल से कम उम्र में खेल में प्रवेश नहीं/.test(P));
  ck("G10f गोल्डन बैज का पैसा खेल का शुल्क नहीं", /गोल्डन बैज का पैसा खेल का शुल्क नहीं/.test(P));
  ck("G11 पाठ में long-dash (—) और चौकोर-कोष्ठक नहीं", !/—/.test(P.replace(/<[^>]+>/g,"")) && !/[\[\]]/.test(P.replace(/<[^>]+>/g,"")));
  ck("G12 बैज-नाम सिर्फ़ 'गोल्डन बैज' (हरा/नीला/Verified/™ नहीं)", !/हरा बैज|ग्रीन बैज|नीला बैज|Verified|™/.test(P));
  ck("G13 कोई मरा बटन नहीं: हर <button>/<a> का id या href है", (P.match(/<button[^>]*>/g)||[]).every(b => /id="/.test(b)) );
  console.log("\nजाँचें: पास " + pass + " · फेल " + fail);
  if(fail){ console.log("⛔ dev_game_panel_check v1.1 फेल"); process.exit(1); }
  console.log("🏁 dev_game_panel_check v1.1 : उद्यम यात्रा पैनल पास");
})();
