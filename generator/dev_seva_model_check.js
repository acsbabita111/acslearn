/* generator/dev_seva_model_check.js — v1.1 (02-Dec-2026 रात) · सेवा-नेटवर्क backend का जाँच-रोबोट
   ------------------------------------------------------------------------------------------
   यह रोबोट generator/data/seva_network_model.js के नक़्शे से एक छोटा "नमूना-इंजन" चलाता है।
   फिर तीन तरह के हालात परखता है:
     क. सीधे-सादे लोग: Founder का हर नियम ठीक से चलता है या नहीं (v1.0 के 37 हालात, नए रूप में)।
     ख. ग़लत इरादे वाले लोग: स्वतंत्र ऑडिट (2-Dec-2026) के 14 हालात, हूबहू उन्हीं नामों से।
     ग. और गहरी जाँच: सत्यापन की मियाद, जगह के नियम, सुरक्षा-रोक, अपील, लॉग, नंबर-छिपाई, समय-खिड़की।
     घ. नक़्शे की बनावट: डिब्बे, पढ़ने के अधिकार, DPDP की तारीख़ें, शुल्क का मिलान।
   यही इंजन आगे Cloud Functions लिखते समय नमूने का काम करेगा (नियम = रोबोट का नियम)।
   पहचान का नियम: हर काम call(काम का नाम, login-uid, डेटा) से चलता है। login-uid server देगा;
   डेटा में लिखा कोई "by" या "uid" पहचान नहीं माना जाता।
   हर काम एक transaction में: बीच में रुका, तो कुछ भी नहीं लिखा जाता।
   कोई database, कोई server, कोई असली व्यक्ति नहीं: सब नक़ली (नमूना) लोग और नमूना पिन हैं।
   चलाना (repo-रूट से): node generator/dev_seva_model_check.js
   ------------------------------------------------------------------------------------------ */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const M = require(path.join(ROOT, "generator/data/seva_network_model.js"));
const S = require(path.join(ROOT, "assets/seva_suchi.js"));
const ROW = {}; S.rows.forEach(r => { ROW[r.id] = r; });
const HOUR = 3600 * 1000, DAY = 24 * HOUR;

/* नमूना पिन (असली पिन नहीं): पिन-घर का काम यहाँ एक छोटी तालिका करती है */
const PIN = {
  A1: { zila: "zila_1", rajya: "bihar" },
  A2: { zila: "zila_2", rajya: "bihar" },
  B1: { zila: "zila_3", rajya: "namuna" },   /* नमूना-राज्य: शराब-बंदी सूची में नहीं */
};
const NA_STATES = M.location_rules.na_states.map(x => x.rajya);
const MT = M.money_time, LIM = M.limits, VER = M.verification, MOD = M.moderation;

function fail(msg) { throw new Error(msg); }
function isPrice(x) {
  return typeof x === "number" && Number.isFinite(x) && x >= MT.price_min_inr && x <= MT.price_max_inr
    && Math.abs(Math.round(x * Math.pow(10, MT.price_decimals)) - x * Math.pow(10, MT.price_decimals)) < 1e-6;
}
function redact(text) {
  if (typeof text !== "string") return "";
  return text
    .replace(/(\+91[\s-]?)?[6-9]\d{9}\b/g, M.privacy.redact_mark)
    .replace(/[^\s@()]+@[^\s@()]+\.[A-Za-z]{2,}/g, M.privacy.redact_mark);
}

/* ================= नमूना-इंजन ================= */
function Engine() {
  this.now = Date.UTC(2027, 0, 1, 10, 0, 0);
  this.seq = 0;
  this.db = { users: {}, teams: {}, verifications: {}, offers: {}, demands: {}, bargains: {}, deals: {}, ratings: {},
              issues: {}, reports: {}, actions: {}, holds: {}, access_log: [], counters: {} };
  this.flags = [];
}
const E = Engine.prototype;
E.id = function (p) { this.seq += 1; return p + this.seq; };
/* transaction: पहले की हालत याद रखो; ग़लती हुई तो सब वापस */
E.txn = function (fn) {
  const snap = JSON.stringify(this.db), seq = this.seq;
  try { return fn(); } catch (e) { this.db = JSON.parse(snap); this.seq = seq; throw e; }
};
E.call = function (name, auth, data) {
  const h = H[name];
  if (!h) fail("ऐसा कोई server-काम नहीं: " + name);
  return this.txn(() => h.call(this, auth, data || {}));
};
E.addUser = function (uid, o) {
  const u = Object.assign({ uid: uid, age: 30, feeTill: this.now + 400 * DAY, pin: "A1" }, o);
  u.phone = "9" + String(Object.keys(this.db.users).length + 100000000).slice(-9);
  u.email = uid + "@example.com";
  const loc = PIN[u.pin]; u.zila = loc.zila; u.rajya = loc.rajya;
  this.db.users[uid] = u;
};
E.addTeam = function (uid, desig, o) { this.addUser(uid, { pin: (o && o.pin) || "A1" }); this.db.teams[uid] = Object.assign({ desig: desig, active: true, hold: false, rajya: "", zile: [] }, o); };
E.user = function (uid) { const u = this.db.users[uid]; if (!u) fail("login चाहिए"); return u; };
E.feeActive = function (uid) { return this.db.users[uid].feeTill > this.now; };
E.need = function (uid, what) {
  const u = this.user(uid);
  if (u.age < M.rules.min_age_network) fail("उम्र 18 से कम");
  if (M.rules.needs_active_fee.indexOf(what) >= 0 && !this.feeActive(uid)) fail("₹300 सदस्यता सक्रिय नहीं");
  return u;
};
E.move = function (kind, obj, to) {
  const allowed = M.states[kind].moves[obj.status] || [];
  if (allowed.indexOf(to) < 0) fail(kind + ": " + obj.status + " से " + to + " नहीं जा सकते");
  obj.status = to; if (obj.timeline) obj.timeline.push([to, this.now]);
};
E.holdActive = function (uid) { return Object.values(this.db.holds).some(h => h.target_uid === uid && h.status === "lagi"); };
E.verOk = function (uid, type, rajya) {
  return Object.values(this.db.verifications).some(v => v.uid === uid && v.type === type && v.status === "verified"
    && v.valid_till > this.now && (!VER.types[type].rajya_milan || v.rajya === rajya));
};
/* बेचने की पात्रता: एक ही जाँच, हर जगह (दाम-पंक्ति, माँग का जवाब, खोज, मोल-भाव, सौदा) */
E.sellBlock = function (uid, sevaId, rajya) {
  const u = this.db.users[uid];
  if (!u) return "अनजान व्यक्ति";
  if (u.age < M.rules.min_age_network) return "उम्र 18 से कम";
  if (!this.feeActive(uid)) return "₹300 सदस्यता सक्रिय नहीं";
  if (this.holdActive(uid)) return "अस्थायी सुरक्षा-रोक लगी है";
  const r = ROW[sevaId];
  if (!r) return "सेवा-सूची में नहीं";
  if (!r.bazar) return "यह काम बाज़ार में नहीं: " + r.bazar_nahin;
  if (r.flags.indexOf("NA") >= 0 && NA_STATES.indexOf(rajya) >= 0 && !(r.flag_chhoot && r.flag_chhoot.NA)) return "शराब-बंदी वाले राज्य में यह काम नहीं";
  for (const f of r.flags) {
    for (const t of (VER.flag_policy[f] || [])) {
      if (this.verOk(uid, t, rajya)) continue;
      if (t === "rm_pehchan") return "घर के अंदर या बच्चों वाली सेवा: पहले RM की पहचान-जाँच (मान्य)";
      if (t === "police") return "बच्चों वाली सेवा: मान्य पुलिस-सत्यापन चाहिए";
      if (t === "license") return "लाइसेंस का मान्य सबूत चाहिए, उसी राज्य का जहाँ सेवा देंगे";
    }
  }
  return null;
};
E.offerVisible = function (o) { return o.status === "active" && o.valid_till > this.now && !this.sellBlock(o.seller_uid, o.seva_id, o.rajya); };
E.demandOpen = function (d) { return d.status === "open" && this.now < d.band_at; };
E.idle = function (b) { return this.now - b.last_at > LIM.bargain_idle_hours * HOUR; };
E.modRole = function (uid) {
  const t = this.db.teams[uid];
  if (!t || !t.active || t.hold || !MOD.roles[t.desig]) return null;
  return Object.assign({ desig: t.desig }, MOD.roles[t.desig]);
};
E.inScope = function (modUid, targetUid) {
  const r = this.modRole(modUid), t = this.db.teams[modUid], u = this.db.users[targetUid];
  if (!r || !u) return false;
  if (r.dayra === "sab") return true;
  if (r.dayra === "rajya") return t.rajya === u.rajya;
  if (r.dayra === "zile") return t.zile.indexOf(u.zila) >= 0;
  return false;
};
E.needMod = function (auth, targetUid) {
  const r = this.modRole(auth);
  if (!r) fail("यह अधिकार सिर्फ़ अधिकृत टीम-पद का है");
  if (!this.db.users[targetUid]) fail("जिस पर कार्रवाई, वह व्यक्ति नहीं मिला");
  if (MOD.no_self_action && auth === targetUid) fail("अपने ऊपर कोई कार्रवाई नहीं");
  if (!this.inScope(auth, targetUid)) fail("यह व्यक्ति आपके दायरे के बाहर है");
  return r;
};
E.dayCount = function (key, max, msg) {
  const k = Math.floor(this.now / DAY) + ":" + key;
  this.db.counters[k] = (this.db.counters[k] || 0) + 1;
  if (this.db.counters[k] > max) fail(msg);
};
E.publicProfile = function (uid) { const u = this.db.users[uid]; return { uid: uid, zila: u.zila, age_ok: u.age >= 18 }; };
E.phoneFor = function (viewerUid, otherUid) {
  const d = Object.values(this.db.deals).find(x => x.phones_visible && ((x.buyer_uid === viewerUid && x.seller_uid === otherUid) || (x.seller_uid === viewerUid && x.buyer_uid === otherUid)));
  return d ? this.db.users[otherUid].phone : null;
};
E.party = function (obj, auth, msg) { if (auth !== obj.buyer_uid && auth !== obj.seller_uid) fail(msg); };

/* ================= server-काम (नाम = नक़्शे की functions-सूची) ================= */
const H = {
  sevaVerificationSave(auth, d) {
    this.needMod(auth, d.uid);
    const ty = VER.types[d.type]; if (!ty) fail("सत्यापन का प्रकार ग़लत");
    let till;
    if (ty.valid_days) till = this.now + ty.valid_days * DAY;
    else { if (!(typeof d.valid_till === "number" && Number.isFinite(d.valid_till) && d.valid_till > this.now)) fail("लाइसेंस की मियाद ग़लत या ख़त्म"); till = d.valid_till; }
    if (ty.rajya_milan && !d.rajya) fail("लाइसेंस किस राज्य का है, यह लिखना ज़रूरी");
    const id = this.id("vr");
    this.db.verifications[id] = { ver_id: id, uid: d.uid, type: d.type, rajya: d.rajya || "", valid_till: till, status: "verified", kiya_kisne: auth, at: this.now };
    return id;
  },
  sevaOfferSave(auth, o) {
    this.need(auth, "offer_publish");
    const r = ROW[o.seva_id]; if (!r) fail("सेवा-सूची में नहीं");
    const loc = PIN[o.pin]; if (!loc) fail("सेवा की जगह का पिन ग़लत");
    const block = this.sellBlock(auth, o.seva_id, loc.rajya); if (block) fail(block);
    if (r.units.indexOf(o.unit) < 0) fail("इस काम की इकाई नहीं: " + o.unit);
    if (!isPrice(o.price_min) || !isPrice(o.price_max) || !(o.price_max >= o.price_min)) fail("दाम ग़लत: साफ़ अंक, ₹1 से ₹1 करोड़ तक, और ज़्यादा ≥ कम");
    if (!Number.isInteger(o.valid_days) || o.valid_days < MT.offer_min_valid_days) fail("दाम की मियाद ग़लत: पूरे दिन, कम से कम 1");
    if (o.valid_days > LIM.offer_max_valid_days) fail("दाम की मियाद 90 दिन से ज़्यादा");
    const id = this.id("of");
    this.db.offers[id] = { offer_id: id, seller_uid: auth, seva_id: o.seva_id, unit: o.unit, price_min: o.price_min, price_max: o.price_max, ilaaka_pin: o.pin, rajya: loc.rajya, valid_till: this.now + o.valid_days * DAY, status: "active" };
    return id;
  },
  sevaSearch(auth, q) {
    this.user(auth);
    return Object.values(this.db.offers).filter(o => o.seva_id === q.seva_id && this.offerVisible(o))
      .map(o => ({ offer_id: o.offer_id, seller: this.publicProfile(o.seller_uid), price_min: o.price_min, price_max: o.price_max, unit: o.unit }));
  },
  sevaDemandCreate(auth, d) {
    this.need(auth, "demand_post");
    const r = ROW[d.seva_id]; if (!r) fail("सेवा-सूची में नहीं");
    if (!r.bazar) fail("यह काम बाज़ार में नहीं: " + r.bazar_nahin);
    const loc = PIN[d.pin]; if (!loc) fail("सेवा की जगह का पिन ग़लत");
    if (r.flags.indexOf("NA") >= 0 && NA_STATES.indexOf(loc.rajya) >= 0 && !(r.flag_chhoot && r.flag_chhoot.NA)) fail("शराब-बंदी वाले राज्य में यह काम नहीं");
    if (d.budget_max !== undefined && !isPrice(d.budget_max)) fail("बजट ग़लत");
    this.dayCount("dm:" + auth, LIM.demands_per_day, "आज की माँग-सीमा पूरी");
    const id = this.id("dm");
    this.db.demands[id] = { demand_id: id, buyer_uid: auth, seva_id: d.seva_id, zaroorat: redact(d.zaroorat), pin: d.pin, rajya: loc.rajya, responses: [], status: "open", created_at: this.now, band_at: this.now + LIM.demand_open_days * DAY };
    return id;
  },
  sevaDemandRespond(auth, d) {
    this.need(auth, "demand_respond");
    const dm = this.db.demands[d.demand_id]; if (!dm) fail("माँग नहीं मिली");
    if (!this.demandOpen(dm)) fail("माँग खुली नहीं");
    if (dm.buyer_uid === auth) fail("अपनी ही माँग पर जवाब नहीं");
    if (dm.responses.indexOf(auth) >= 0) fail("आप इस माँग पर पहले ही जवाब दे चुके");
    const block = this.sellBlock(auth, dm.seva_id, dm.rajya); if (block) fail(block);
    if (dm.responses.length >= LIM.demand_max_responses) fail("इस माँग पर 3 जवाब पूरे");
    dm.responses.push(auth);
  },
  sevaBargainStart(auth, d) {
    this.need(auth, "bargain");
    const o = this.db.offers[d.offer_id]; if (!o) fail("दाम-पंक्ति नहीं मिली");
    if (o.seller_uid === auth) fail("अपने से मोल-भाव नहीं");
    if (o.status !== "active") fail("दाम-पंक्ति चालू नहीं");
    if (o.valid_till <= this.now) fail("दाम की मियाद ख़त्म");
    const block = this.sellBlock(o.seller_uid, o.seva_id, o.rajya); if (block) fail("बेचने वाला अभी बेच नहीं सकता: " + block);
    if (!isPrice(d.price)) fail("दाम ग़लत");
    const id = this.id("bg");
    this.db.bargains[id] = { bargain_id: id, buyer_uid: auth, seller_uid: o.seller_uid, seva_id: o.seva_id, offer_id: o.offer_id, demand_id: null, unit: o.unit, rajya: o.rajya, rounds: [{ by: auth, price: d.price, at: this.now }], status: "open", last_at: this.now };
    return id;
  },
  sevaBargainStartFromDemand(auth, d) {
    this.need(auth, "bargain");
    const dm = this.db.demands[d.demand_id]; if (!dm) fail("माँग नहीं मिली");
    if (dm.buyer_uid !== auth) fail("यह माँग आपकी नहीं");
    if (!this.demandOpen(dm)) fail("माँग खुली नहीं");
    if (dm.responses.indexOf(d.seller_uid) < 0) fail("इस बेचने वाले ने आपकी माँग पर जवाब नहीं दिया");
    const block = this.sellBlock(d.seller_uid, dm.seva_id, dm.rajya); if (block) fail("बेचने वाला अभी बेच नहीं सकता: " + block);
    if (ROW[dm.seva_id].units.indexOf(d.unit) < 0) fail("इस काम की इकाई नहीं: " + d.unit);
    if (!isPrice(d.price)) fail("दाम ग़लत");
    const id = this.id("bg");
    this.db.bargains[id] = { bargain_id: id, buyer_uid: auth, seller_uid: d.seller_uid, seva_id: dm.seva_id, offer_id: null, demand_id: dm.demand_id, unit: d.unit, rajya: dm.rajya, rounds: [{ by: auth, price: d.price, at: this.now }], status: "open", last_at: this.now };
    return id;
  },
  sevaBargainCounter(auth, d) {
    const b = this.db.bargains[d.bargain_id]; if (!b) fail("मोल-भाव नहीं मिला");
    this.party(b, auth, "यह मोल-भाव आपका नहीं");
    this.need(auth, "bargain");
    if (b.status !== "open") fail("मोल-भाव खुला नहीं");
    if (this.idle(b)) fail("72 घंटे चुप्पी: मोल-भाव बंद");
    if (b.rounds[b.rounds.length - 1].by === auth) fail("अभी सामने वाले की बारी");
    if (b.rounds.filter(r => r.by === auth).length >= LIM.bargain_rounds_per_side) fail("आपके 3 दाम पूरे");
    if (!isPrice(d.price)) fail("दाम ग़लत");
    b.rounds.push({ by: auth, price: d.price, at: this.now }); b.last_at = this.now;
  },
  sevaBargainAccept(auth, d) {
    const b = this.db.bargains[d.bargain_id]; if (!b) fail("मोल-भाव नहीं मिला");
    this.party(b, auth, "यह मोल-भाव आपका नहीं");
    this.need(auth, "deal");
    const did = "dl_" + b.bargain_id;
    if (this.db.deals[did]) return did;   /* दोबारा दबाया: वही पर्ची, नई नहीं */
    if (b.status !== "open") fail("मोल-भाव खुला नहीं");
    if (this.idle(b)) fail("72 घंटे चुप्पी: मोल-भाव बंद");
    const last = b.rounds[b.rounds.length - 1];
    if (last.by === auth) fail("अपना ही दाम ख़ुद नहीं मान सकते: सामने वाला माने");
    if (!isPrice(last.price)) fail("दाम ग़लत");
    if (b.offer_id) { const o = this.db.offers[b.offer_id]; if (!o || o.valid_till <= this.now) fail("दाम की मियाद ख़त्म"); }
    const block = this.sellBlock(b.seller_uid, b.seva_id, b.rajya); if (block) fail("बेचने वाला अभी बेच नहीं सकता: " + block);
    this.move("bargain", b, "agreed");
    this.db.deals[did] = { deal_id: did, bargain_id: b.bargain_id, buyer_uid: b.buyer_uid, seller_uid: b.seller_uid, seva_id: b.seva_id, price: last.price, unit: b.unit, rajya: b.rajya, status: M.states.deal.start, timeline: [[M.states.deal.start, this.now]], closed_at: null, bhugtan_note: "भुगतान सीधे आपस में। ACS बीच में नहीं।", phones_visible: true };
    if (b.demand_id) { const dm = this.db.demands[b.demand_id]; if (dm && dm.status === "open") this.move("demand", dm, "closed"); }
    return did;
  },
  sevaBargainReject(auth, d) {
    const b = this.db.bargains[d.bargain_id]; if (!b) fail("मोल-भाव नहीं मिला");
    this.party(b, auth, "यह मोल-भाव आपका नहीं");
    this.move("bargain", b, "rejected");
  },
  sevaDealStatus(auth, d) {
    const dl = this.db.deals[d.deal_id]; if (!dl) fail("सौदा नहीं मिला");
    this.party(dl, auth, "यह सौदा आपका नहीं");
    if ((d.to === "kaam_shuru" || d.to === "kaam_poora") && auth !== dl.seller_uid) fail("काम शुरू या पूरा सिर्फ़ बेचने वाला बताए");
    if (d.to === "confirmed" && auth !== dl.buyer_uid) fail("पक्का सिर्फ़ ख़रीदार करे");
    this.move("deal", dl, d.to);
    if (d.to === "confirmed" || d.to === "cancelled") dl.closed_at = this.now;
  },
  sevaRate(auth, d) {
    const dl = this.db.deals[d.deal_id]; if (!dl) fail("सौदा नहीं मिला");
    this.party(dl, auth, "यह सौदा आपका नहीं: रेटिंग सिर्फ़ सौदे के पक्ष दें");
    this.need(auth, "rating");
    if (dl.status !== "confirmed") fail("रेटिंग सिर्फ़ पक्के हुए सौदे पर");
    if (this.now > dl.closed_at + LIM.rating_window_days * DAY) fail("रेटिंग का समय निकल गया");
    const key = dl.deal_id + "_" + auth;
    if (this.db.ratings[key]) fail("इस सौदे पर आपकी रेटिंग पहले से");
    if (!Number.isInteger(d.stars) || d.stars < 1 || d.stars > 5) fail("रेटिंग 1 से 5");
    this.db.ratings[key] = { deal_id: dl.deal_id, by: auth, to: auth === dl.buyer_uid ? dl.seller_uid : dl.buyer_uid, stars: d.stars, text: redact(d.text), at: this.now };
    return key;
  },
  sevaIssueRaise(auth, d) {
    this.user(auth);   /* शुल्क नहीं चाहिए: शिकायत हमेशा मुफ़्त */
    if (M.rules.always_free.indexOf("issue_raise") < 0) fail("नक़्शे में शिकायत मुफ़्त नहीं लिखी");
    const dl = this.db.deals[d.deal_id]; if (!dl) fail("सौदा नहीं मिला");
    this.party(dl, auth, "शिकायत सिर्फ़ सौदे के पक्ष करें: दूसरे लोग 'रिपोर्ट' का रास्ता लें");
    if (M.issue_categories.indexOf(d.category) < 0) fail("शिकायत का प्रकार ग़लत");
    if (dl.closed_at && this.now > dl.closed_at + LIM.issue_window_days_after_close * DAY) fail("ACS में शिकायत का समय (90 दिन) निकल गया: बाहर का रास्ता उपभोक्ता आयोग");
    if (Object.values(this.db.issues).some(i => i.deal_id === dl.deal_id && i.complainant === auth && i.category === d.category && i.status !== "closed")) fail("यह शिकायत पहले से खुली है");
    const id = this.id("is");
    const ack = d.category === "suraksha" ? LIM.issue_ack_hours_suraksha : LIM.issue_ack_hours;
    this.db.issues[id] = { issue_id: id, deal_id: dl.deal_id, complainant: auth, respondent: auth === dl.buyer_uid ? dl.seller_uid : dl.buyer_uid, category: d.category, vivran: redact(d.vivran), level: 1, status: "open", handler: null, opened_at: this.now, ack_by: this.now + ack * HOUR, resolve_by: this.now + LIM.issue_resolve_days * DAY };
    return id;
  },
  sevaIssueAck(auth, d) {
    const i = this.db.issues[d.issue_id]; if (!i) fail("शिकायत नहीं मिली");
    if (auth === i.complainant || auth === i.respondent) fail("सौदे का पक्ष ख़ुद शिकायत नहीं सुलझाएगा");
    this.needMod(auth, i.respondent);
    this.move("issue", i, "acknowledged"); i.handler = auth; i.level = Math.max(i.level, 2);
  },
  sevaIssueEscalate(auth, d) {
    const i = this.db.issues[d.issue_id]; if (!i) fail("शिकायत नहीं मिली");
    if (auth !== i.complainant && auth !== i.respondent) fail("यह शिकायत आपकी नहीं");
    this.move("issue", i, "escalated"); i.level = Math.min(3, i.level + 1);
  },
  sevaIssueTimerJob() {
    const out = [];
    Object.values(this.db.issues).forEach(i => {
      if (i.status === "open" && this.now > i.ack_by) out.push([i.issue_id, "पावती में देर"]);
      if (["open", "acknowledged", "escalated"].indexOf(i.status) >= 0 && this.now > i.resolve_by) out.push([i.issue_id, "1 महीने में निपटारा नहीं"]);
    });
    return out;
  },
  sevaReport(auth, d) {
    this.user(auth);   /* रिपोर्ट हमेशा मुफ़्त */
    if (M.grievance.report_targets.indexOf(d.target_type) < 0) fail("रिपोर्ट का प्रकार ग़लत");
    const map = { profile: () => this.db.users[d.target_id] && d.target_id, offer: () => this.db.offers[d.target_id] && this.db.offers[d.target_id].seller_uid,
      demand: () => this.db.demands[d.target_id] && this.db.demands[d.target_id].buyer_uid, rating: () => this.db.ratings[d.target_id] && this.db.ratings[d.target_id].by,
      bargain: () => this.db.bargains[d.target_id] && this.db.bargains[d.target_id].seller_uid };
    const targetUid = map[d.target_type](); if (!targetUid) fail("जिसकी रिपोर्ट, वह नहीं मिला");
    if (targetUid === auth) fail("अपनी ही रिपोर्ट नहीं");
    if (!d.kaaran) fail("रिपोर्ट का कारण लिखें");
    this.dayCount("rp:" + auth, LIM.reports_per_day, "आज की रिपोर्ट-सीमा पूरी");
    const id = this.id("rp");
    this.db.reports[id] = { report_id: id, by: auth, target_type: d.target_type, target_id: d.target_id, target_uid: targetUid, kaaran: redact(d.kaaran), status: "open", at: this.now };
    return id;
  },
  sevaModerateNotice(auth, d) {
    const r = this.needMod(auth, d.target_uid);
    if (!d.kaaran) fail("कारण लिखे बिना नोटिस नहीं");
    const id = this.id("ac");
    this.db.actions[id] = { action_id: id, target_uid: d.target_uid, kaaran: d.kaaran, notice_at: this.now, reply_by: this.now + M.rules.reply_days_before_action * DAY, reply: null, by: auth, by_star: r.star, faisla: null, faisla_by: null, faisla_star: null, faisla_at: null, appeal: null, status: "notice", hold_id: d.hold_id || null };
    return id;
  },
  sevaActionReply(auth, d) {
    const a = this.db.actions[d.action_id]; if (!a) fail("नोटिस नहीं मिला");
    if (auth !== a.target_uid) fail("यह नोटिस आपका नहीं");
    if (a.status !== "notice") fail("जवाब का समय निकल गया");
    a.reply = { text: d.text, at: this.now };
  },
  sevaModerateDecide(auth, d) {
    const a = this.db.actions[d.action_id]; if (!a) fail("बिना नोटिस कोई कार्रवाई नहीं");
    if (auth === "machine" || M.rules.auto_block_by_machine) fail("मशीन अपने-आप फ़ैसला नहीं करती");
    const r = this.needMod(auth, a.target_uid);
    if (MOD.decide_options.indexOf(d.faisla) < 0) fail("फ़ैसले का प्रकार ग़लत");
    if (a.status !== "notice") fail("इस नोटिस पर फ़ैसला हो चुका");
    if (this.now < a.reply_by && !a.reply) fail("7 दिन का जवाब-समय पूरा नहीं");
    this.move("action", a, "faisla"); a.faisla = d.faisla; a.faisla_by = auth; a.faisla_star = r.star; a.faisla_at = this.now;
    if (a.hold_id && this.db.holds[a.hold_id] && this.db.holds[a.hold_id].status === "lagi") this.move("hold", this.db.holds[a.hold_id], "faisla_hua");
  },
  sevaAppeal(auth, d) {
    const a = this.db.actions[d.action_id]; if (!a) fail("फ़ैसला नहीं मिला");
    if (auth !== a.target_uid) fail("अपील सिर्फ़ वही करे जिस पर फ़ैसला हुआ");
    if (a.status !== "faisla") fail("अभी फ़ैसला नहीं हुआ, या अपील पहले से");
    if (this.now > a.faisla_at + MOD.appeal_days * DAY) fail("अपील का समय (15 दिन) निकल गया");
    if (a.faisla_star >= MOD.roles.founder.star) fail("Founder के फ़ैसले की अपील ACS में नहीं: बाहर का रास्ता");
    this.move("action", a, "appeal"); a.appeal = { at: this.now, kaaran: d.kaaran || "", faisla: null, by: null };
  },
  sevaAppealDecide(auth, d) {
    const a = this.db.actions[d.action_id]; if (!a) fail("अपील नहीं मिली");
    if (a.status !== "appeal") fail("कोई खुली अपील नहीं");
    if (auth === a.faisla_by) fail("फ़ैसला करने वाला अपनी ही अपील नहीं सुनेगा");
    const r = this.needMod(auth, a.target_uid);
    if (!(r.star > a.faisla_star)) fail("अपील ऊँचे पद वाला सुनेगा");
    if (MOD.decide_options.indexOf(d.faisla) < 0) fail("फ़ैसले का प्रकार ग़लत");
    this.move("action", a, "antim"); a.appeal.faisla = d.faisla; a.appeal.by = auth;
  },
  sevaSafetyHold(auth, d) {
    this.needMod(auth, d.target_uid);
    if (!d.kaaran) fail("कारण लिखे बिना रोक नहीं");
    const i = this.db.issues[d.issue_id];
    if (!i || i.respondent !== d.target_uid || MOD.safety_hold.needs_issue_category.indexOf(i.category) < 0 || i.status === "closed") fail("सुरक्षा-रोक सिर्फ़ उसी व्यक्ति पर खुली सुरक्षा-शिकायत के साथ");
    if (this.holdActive(d.target_uid)) fail("रोक पहले से लगी है");
    const hid = this.id("hd");
    this.db.holds[hid] = { hold_id: hid, target_uid: d.target_uid, issue_id: i.issue_id, kaaran: d.kaaran, by: auth, at: this.now, showcause_by: this.now + MOD.safety_hold.showcause_hours * HOUR, review_by: this.now + MOD.safety_hold.review_days * DAY, status: "lagi" };
    const aid = H.sevaModerateNotice.call(this, auth, { target_uid: d.target_uid, kaaran: "अस्थायी सुरक्षा-रोक: " + d.kaaran, hold_id: hid });
    return { hold_id: hid, action_id: aid };
  },
  sevaHoldLift(auth, d) {
    const h = this.db.holds[d.hold_id]; if (!h) fail("रोक नहीं मिली");
    this.needMod(auth, h.target_uid);
    if (!d.kaaran) fail("कारण लिखे बिना रोक नहीं हटेगी");
    this.move("hold", h, "hati");
  },
  sevaHoldTimerJob() {
    return Object.values(this.db.holds).filter(h => h.status === "lagi" && this.now > h.review_by).map(h => [h.hold_id, "समीक्षा में देर: ऊपर के पद को झंडा"]);
  },
  sevaPrivateRead(auth, d) {
    const u = this.db.users[d.uid]; if (!u) fail("व्यक्ति नहीं मिला");
    if (auth !== d.uid) {
      this.needMod(auth, d.uid);
      if (!d.kaaran || String(d.kaaran).trim().length < 5) fail("कारण लिखे बिना निजी जानकारी नहीं खुलेगी");
      this.db.access_log.push({ log_id: this.id("lg"), by: auth, of_uid: d.uid, kaaran: d.kaaran, at: this.now });
    }
    return { phone: u.phone, email: u.email };
  },
  sevaExpireJob() {
    let n = 0;
    Object.values(this.db.offers).forEach(o => { if (o.status !== "expired" && o.valid_till <= this.now) { this.move("offer", o, "expired"); n++; } });
    Object.values(this.db.demands).forEach(d => { if (d.status === "open" && this.now >= d.band_at) { this.move("demand", d, "expired"); n++; } });
    Object.values(this.db.bargains).forEach(b => { if (b.status === "open" && this.idle(b)) { this.move("bargain", b, "expired"); n++; } });
    return n;
  },
};
/* नक़्शे के वे काम जो इस नमूने में अलग से नहीं चलाए गए (सादे पढ़ने-लिखने वाले): सूची पक्की रहे, ताकि कोई चुपके से छूटे नहीं */
const NOT_MODELLED = ["sevaProfileSave", "sevaOfferPause", "sevaDemandClose", "sevaIssueRespond", "sevaIssueClose", "sevaHelp", "sevaYearSummaryJob"];

/* ================= हालात ================= */
const res = []; let fail_n = 0; const groupCount = {};
/* बीच का कोई तैयारी-क़दम ही टूट जाए, तो भी साफ़ कारण छपे और रोबोट रुके */
process.on("uncaughtException", err => {
  res.forEach(l => console.log(l));
  console.log("⛔ तैयारी का क़दम टूटा, रोबोट बीच में रुका: " + err.message);
  console.log("⛔ " + (fail_n + 1) + " में से " + (res.length + 1) + " हालात फ़ेल");
  process.exit(1);
});
function rec(g, line, bad) { groupCount[g] = (groupCount[g] || 0) + 1; if (bad) fail_n++; res.push(line); }
function ok(g, name, fn) { try { fn(); rec(g, "✅ " + name); } catch (e) { rec(g, "⛔ " + name + " : " + e.message, true); } }
function mustFail(g, name, fn, contains) {
  try { fn(); rec(g, "⛔ " + name + " : रुकना चाहिए था, पर चल गया", true); }
  catch (e) { if (contains && e.message.indexOf(contains) < 0) rec(g, "⛔ " + name + " : ग़लत कारण से रुका: " + e.message, true); else rec(g, "✅ " + name + " (रुका: " + e.message + ")"); }
}
const PLUMBER = "SV040", BARTENDER = "SV370", NEERA = "SV006", BIDI = "SV362", DRIVER = "SV083", TUTOR = "SV379";
const OFF = (seva, unit, extra) => Object.assign({ seva_id: seva, unit: unit, price_min: 200, price_max: 400, valid_days: 30, pin: "A1" }, extra || {});

/* ---------- क. सीधे-सादे लोग: Founder के नियम (v1.0 के हालात, नए रूप में) ---------- */
const e = new Engine();
["kharidar", "mistri", "mistri2", "mistri3", "mistri4", "mistri5", "teesra", "sadharan"].forEach(u => e.addUser(u, {}));
e.addUser("bachcha", { age: 17 }); e.addUser("bina_shulk", { feeTill: e.now - DAY }); e.addUser("sharabbandi", {});
e.addTeam("rm1", "rm", { zile: ["zila_1"], rajya: "bihar" });
e.addTeam("rm3", "rm", { zile: ["zila_3"], rajya: "namuna", pin: "B1" });
e.addTeam("zm1", "zm", { rajya: "bihar" });
e.addTeam("admin1", "hq_admin", {});
e.addTeam("founder", "founder", {});
["mistri", "mistri3", "mistri4", "mistri5"].forEach(u => e.call("sevaVerificationSave", "rm1", { uid: u, type: "rm_pehchan" }));

const A = "क";
mustFail(A, "1. 17 साल का व्यक्ति सेवा बेचना चाहे", () => e.call("sevaOfferSave", "bachcha", OFF(PLUMBER, "kaam")), "18");
ok(A, "2. बिना शुल्क वाला खोज और देख सके", () => { if (!Array.isArray(e.call("sevaSearch", "bina_shulk", { seva_id: PLUMBER }))) fail("खोज नहीं चली"); });
let OF = null;
ok(A, "2क. शुल्क वाला, RM-जाँचा मिस्त्री दाम-पंक्ति डाले", () => { OF = e.call("sevaOfferSave", "mistri", OFF(PLUMBER, "kaam")); });
mustFail(A, "2ख. बिना शुल्क वाला मोल-भाव शुरू करे", () => e.call("sevaBargainStart", "bina_shulk", { offer_id: OF, price: 250 }), "₹300");
mustFail(A, "3. बाज़ार से बाहर वाला काम (बीड़ी) बेचना", () => e.call("sevaOfferSave", "mistri", OFF(BIDI, "nag", { price_min: 1, price_max: 2 })), "बाज़ार में नहीं");
mustFail(A, "4. ग़लत इकाई (प्लंबर का 'प्रति किलो')", () => e.call("sevaOfferSave", "mistri", OFF(PLUMBER, "kilo")), "इकाई");
mustFail(A, "5. कम-दाम ज़्यादा-दाम से बड़ा", () => e.call("sevaOfferSave", "mistri", OFF(PLUMBER, "kaam", { price_min: 500, price_max: 400 })), "दाम ग़लत");
mustFail(A, "5क. दाम की मियाद 120 दिन", () => e.call("sevaOfferSave", "mistri", OFF(PLUMBER, "kaam", { valid_days: 120 })), "90");
mustFail(A, "6. शराब-बंदी वाले राज्य में बारटेंडर", () => e.call("sevaOfferSave", "sharabbandi", OFF(BARTENDER, "din")), "शराब-बंदी");
ok(A, "6क. शराब-बंदी वाले राज्य में नीरा बेचना चलेगा", () => e.call("sevaOfferSave", "sharabbandi", OFF(NEERA, "litre", { price_min: 30, price_max: 50 })));
mustFail(A, "6ख. लाइसेंस वाला काम (टैक्सी) बिना लाइसेंस-सबूत", () => e.call("sevaOfferSave", "mistri", OFF(DRIVER, "km", { price_min: 10, price_max: 15 })), "लाइसेंस");
mustFail(A, "6ग. घर के अंदर वाली सेवा (प्लंबर), पर RM-जाँच नहीं", () => e.call("sevaOfferSave", "mistri2", OFF(PLUMBER, "kaam")), "RM");
let DM = null;
ok(A, "7. माँग पर 3 RM-जाँचे मिस्त्री जवाब दें", () => { DM = e.call("sevaDemandCreate", "kharidar", { seva_id: PLUMBER, pin: "A1" }); ["mistri", "mistri3", "mistri4"].forEach(m => e.call("sevaDemandRespond", m, { demand_id: DM })); });
mustFail(A, "7क. चौथा मिस्त्री जवाब दे", () => e.call("sevaDemandRespond", "mistri5", { demand_id: DM }), "3 जवाब");
let BG = null;
ok(A, "8. मोल-भाव: ख़रीदार और मिस्त्री बारी-बारी 3-3 दाम", () => { BG = e.call("sevaBargainStart", "kharidar", { offer_id: OF, price: 220 }); [["mistri", 380], ["kharidar", 260], ["mistri", 340], ["kharidar", 300], ["mistri", 320]].forEach(([w, p]) => e.call("sevaBargainCounter", w, { bargain_id: BG, price: p })); });
mustFail(A, "8क. ख़रीदार का चौथा दाम", () => e.call("sevaBargainCounter", "kharidar", { bargain_id: BG, price: 310 }), "3 दाम");
mustFail(A, "8ख. अपना ही दाम ख़ुद मानना", () => e.call("sevaBargainAccept", "mistri", { bargain_id: BG }), "सामने वाला");
ok(A, "9. सौदे से पहले फ़ोन छिपा", () => { if (e.phoneFor("kharidar", "mistri") !== null) fail("फ़ोन दिख गया"); if ("phone" in e.publicProfile("mistri")) fail("प्रोफ़ाइल में फ़ोन"); });
let DL = null;
ok(A, "9क. ख़रीदार मिस्त्री का आख़िरी दाम माने: सौदा-पर्ची बने, दोनों को फ़ोन दिखे", () => { DL = e.call("sevaBargainAccept", "kharidar", { bargain_id: BG }); if (!e.phoneFor("kharidar", "mistri") || !e.phoneFor("mistri", "kharidar")) fail("फ़ोन नहीं दिखा"); if (e.db.deals[DL].price !== 320) fail("दाम ग़लत"); });
ok(A, "9ख. सौदा-पर्ची पर भुगतान की पंक्ति: ACS बीच में नहीं", () => { if (e.db.deals[DL].bhugtan_note.indexOf("ACS बीच में नहीं") < 0) fail("पंक्ति नहीं"); });
ok(A, "9ग. तीसरे व्यक्ति को किसी का फ़ोन नहीं दिखे", () => { if (e.phoneFor("teesra", "mistri") !== null) fail("फ़ोन दिख गया"); });
mustFail(A, "10. काम पूरा होने से पहले रेटिंग", () => e.call("sevaRate", "kharidar", { deal_id: DL, stars: 5 }), "पक्के");
mustFail(A, "10क. सीधे 'agreed' से 'confirmed'", () => e.call("sevaDealStatus", "kharidar", { deal_id: DL, to: "confirmed" }), "नहीं जा सकते");
ok(A, "10ख. काम शुरू → मिस्त्री: काम पूरा → ख़रीदार: पक्का", () => { e.call("sevaDealStatus", "mistri", { deal_id: DL, to: "kaam_shuru" }); e.call("sevaDealStatus", "mistri", { deal_id: DL, to: "kaam_poora" }); e.call("sevaDealStatus", "kharidar", { deal_id: DL, to: "confirmed" }); });
ok(A, "10ग. दोनों एक-दूसरे को रेटिंग दें", () => { e.call("sevaRate", "kharidar", { deal_id: DL, stars: 5 }); e.call("sevaRate", "mistri", { deal_id: DL, stars: 4 }); });
mustFail(A, "10घ. उसी सौदे पर दूसरी रेटिंग", () => e.call("sevaRate", "kharidar", { deal_id: DL, stars: 1 }), "पहले से");
let IS = null;
ok(A, "11. शुल्क ख़त्म होने के बाद भी शिकायत दर्ज हो", () => { e.db.users.kharidar.feeTill = e.now - DAY; IS = e.call("sevaIssueRaise", "kharidar", { deal_id: DL, category: "seva_gunvatta" }); });
ok(A, "11क. 49 घंटे बाद पावती न हो, तो 'देर' का झंडा", () => { e.now += 49 * HOUR; if (!H.sevaIssueTimerJob.call(e).some(x => x[0] === IS && x[1] === "पावती में देर")) fail("झंडा नहीं उठा"); });
ok(A, "11ख. 31 दिन बाद निपटारा न हो, तो दूसरा झंडा", () => { e.now += 30 * DAY; if (!H.sevaIssueTimerJob.call(e).some(x => x[0] === IS && x[1] === "1 महीने में निपटारा नहीं")) fail("झंडा नहीं उठा"); });
mustFail(A, "12. बिना नोटिस किसी को रोकना", () => e.call("sevaModerateDecide", "admin1", { action_id: "koi_nahin", faisla: "khata_band" }), "बिना नोटिस");
let AC = null;
ok(A, "12क. Admin कारण सहित नोटिस दे", () => { AC = e.call("sevaModerateNotice", "admin1", { target_uid: "mistri4", kaaran: "झूठी रेटिंग की शिकायत" }); });
mustFail(A, "12ख. 7 दिन से पहले फ़ैसला", () => e.call("sevaModerateDecide", "admin1", { action_id: AC, faisla: "khata_band" }), "7 दिन");
mustFail(A, "12ग. मशीन अपने-आप फ़ैसला करे", () => { e.now += 8 * DAY; e.call("sevaModerateDecide", "machine", { action_id: AC, faisla: "khata_band" }); }, "मशीन");
ok(A, "12घ. 7 दिन बाद इंसान फ़ैसला करे", () => e.call("sevaModerateDecide", "admin1", { action_id: AC, faisla: "chetavani" }));
ok(A, "13. नक़्शे के हर डिब्बे में कोई भुगतान-खाना नहीं (UPI, gateway, कमीशन)", () => {
  const all = JSON.stringify(M.collections).toLowerCase();
  ["upi", "razorpay", "gateway", "commission", "card_number", "wallet"].forEach(w => { if (all.indexOf(w) >= 0) fail("भुगतान-खाना मिला: " + w); });
  if (M.rules.commission_percent !== 0 || M.rules.payment_through_acs !== false) fail("पैसे के नियम बदले हुए");
});
ok(A, "14. सार्वजनिक डिब्बों में फ़ोन, email, पूरा पता, आधार, जन्मतिथि कभी नहीं", () => {
  ["seva_profiles", "seva_offers", "seva_demands", "seva_ratings"].forEach(c => {
    const f = M.collections[c].fields.join(" ");
    ["phone", "email", "pata_poora", "aadhaar", "dob"].forEach(w => { if (f.indexOf(w) >= 0) fail(c + " में " + w); });
  });
});
ok(A, "15. Beckn-मिलान का हर काम server-सूची में", () => { M.beckn_map.forEach(([, , fn]) => { if (M.functions.indexOf(fn) < 0) fail(fn + " सूची में नहीं"); }); });
ok(A, "16. उम्र का नियम सेवा-सूची से मेल खाता है (18)", () => { if (S.rows.some(r => r.min_age !== M.rules.min_age_network)) fail("बेमेल"); });

/* ---------- ख. स्वतंत्र ऑडिट के 14 हालात (ग़लत इरादे वाले लोग), हूबहू नामों से ---------- */
const B = "ख";
const f = new Engine();
["kh", "ms", "ms2", "ms3", "teesra", "sadharan", "bina_rm"].forEach(u => f.addUser(u, {}));
f.addTeam("rmA", "rm", { zile: ["zila_1"], rajya: "bihar" });
f.addTeam("adm", "hq_admin", {});
["ms", "ms2", "ms3"].forEach(u => f.call("sevaVerificationSave", "rmA", { uid: u, type: "rm_pehchan" }));
const fOF = f.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam"));
const fBG = f.call("sevaBargainStart", "kh", { offer_id: fOF, price: 250 });
f.call("sevaBargainCounter", "ms", { bargain_id: fBG, price: 300 });
mustFail(B, "ऑडिट-1. तीसरा व्यक्ति किसी अन्य का सौदा स्वीकार करे", () => f.call("sevaBargainAccept", "teesra", { bargain_id: fBG, by: "kh" }), "आपका नहीं");
const fDL = f.call("sevaBargainAccept", "kh", { bargain_id: fBG });
f.call("sevaDealStatus", "ms", { deal_id: fDL, to: "kaam_shuru" }); f.call("sevaDealStatus", "ms", { deal_id: fDL, to: "kaam_poora" }); f.call("sevaDealStatus", "kh", { deal_id: fDL, to: "confirmed" });
mustFail(B, "ऑडिट-2. तीसरा व्यक्ति किसी अन्य के सौदे पर रेटिंग दे", () => f.call("sevaRate", "teesra", { deal_id: fDL, stars: 1, by: "kh" }), "आपका नहीं");
mustFail(B, "ऑडिट-3. असंबंधित व्यक्ति सौदे की शिकायत दर्ज करे", () => f.call("sevaIssueRaise", "teesra", { deal_id: fDL, category: "dhokha" }), "सौदे के पक्ष");
mustFail(B, "ऑडिट-4. सामान्य सदस्य प्रशासनिक नोटिस जारी करे", () => f.call("sevaModerateNotice", "sadharan", { target_uid: "ms", kaaran: "कुछ भी" }), "अधिकृत टीम-पद");
const fAC = f.call("sevaModerateNotice", "adm", { target_uid: "ms2", kaaran: "जाँच" }); f.now += 8 * DAY;
mustFail(B, "ऑडिट-5. सामान्य सदस्य प्रशासनिक कार्रवाई का निर्णय ले", () => f.call("sevaModerateDecide", "sadharan", { action_id: fAC, faisla: "khata_band" }), "अधिकृत टीम-पद");
const fDM = f.call("sevaDemandCreate", "kh", { seva_id: PLUMBER, pin: "A1" });
f.call("sevaDemandRespond", "ms", { demand_id: fDM });
mustFail(B, "ऑडिट-6. एक विक्रेता एक ही माँग पर दो बार जवाब दे", () => f.call("sevaDemandRespond", "ms", { demand_id: fDM }), "पहले ही जवाब");
mustFail(B, "ऑडिट-7. बिना RM सत्यापन वाला प्लंबर जवाब दे", () => f.call("sevaDemandRespond", "bina_rm", { demand_id: fDM }), "RM");
mustFail(B, "ऑडिट-8. अस्तित्वहीन सेवा-ID की माँग बनाए", () => f.call("sevaDemandCreate", "kh", { seva_id: "SV999", pin: "A1" }), "सेवा-सूची में नहीं");
mustFail(B, "ऑडिट-9. प्रतिबंधित बीड़ी व्यवसाय की माँग बनाए", () => f.call("sevaDemandCreate", "kh", { seva_id: BIDI, pin: "A1" }), "बाज़ार में नहीं");
const fOF2 = f.call("sevaOfferSave", "ms3", OFF(PLUMBER, "kaam"));
const fBG2 = f.call("sevaBargainStart", "kh", { offer_id: fOF2, price: 250 });
mustFail(B, "ऑडिट-10. ऋणात्मक राशि का सौदा करे", () => f.call("sevaBargainCounter", "ms3", { bargain_id: fBG2, price: -500 }), "दाम ग़लत");
mustFail(B, "ऑडिट-11. ऋणात्मक अवधि वाला ऑफर बनाए", () => f.call("sevaOfferSave", "ms2", OFF(PLUMBER, "kaam", { valid_days: -5 })), "मियाद ग़लत");
f.call("sevaBargainCounter", "ms3", { bargain_id: fBG2, price: 300 });
f.now += 73 * HOUR;
mustFail(B, "ऑडिट-12. 72 घंटे से अधिक पुराने मोल-भाव को स्वीकार करे", () => f.call("sevaBargainAccept", "kh", { bargain_id: fBG2 }), "72 घंटे");
const fOF3 = f.call("sevaOfferSave", "ms2", OFF(PLUMBER, "kaam", { valid_days: 1 }));
f.now += 2 * DAY;
ok(B, "ऑडिट-13. समाप्त हो चुका ऑफर खोज में दिखाई दे (अब नहीं दिखता)", () => { if (f.call("sevaSearch", "kh", { seva_id: PLUMBER }).some(x => x.offer_id === fOF3)) fail("मियाद ख़त्म दाम-पंक्ति खोज में दिखी"); });
mustFail(B, "ऑडिट-14. समाप्त ऑफर पर नया मोल-भाव शुरू करे", () => f.call("sevaBargainStart", "kh", { offer_id: fOF3, price: 250 }), "मियाद ख़त्म");

/* ---------- ग. और गहरी जाँच ---------- */
const C = "ग";
const g = new Engine();
["kh", "ms", "ms2", "teesra", "tutor", "tutor2", "driver", "driver2", "bar_b", "bar_a"].forEach(u => g.addUser(u, {}));
g.db.users.bar_b.pin = "B1"; g.db.users.bar_b.zila = "zila_3"; g.db.users.bar_b.rajya = "namuna";
g.addTeam("rmA", "rm", { zile: ["zila_1"], rajya: "bihar" });
g.addTeam("rmB", "rm", { zile: ["zila_3"], rajya: "namuna", pin: "B1" });
g.addTeam("zmA", "zm", { rajya: "bihar" });
g.addTeam("adm", "hq_admin", {});
g.addTeam("fd", "founder", {});
g.addTeam("rm_hold", "rm", { zile: ["zila_1"], rajya: "bihar", hold: true });
["ms", "ms2", "tutor", "tutor2"].forEach(u => g.call("sevaVerificationSave", "rmA", { uid: u, type: "rm_pehchan" }));
g.call("sevaVerificationSave", "rmA", { uid: "tutor2", type: "police" });

mustFail(C, "1. पहचान अनुरोध से नहीं: तीसरा व्यक्ति डेटा में 'by: ख़रीदार' लिखकर दाम भेजे", () => {
  const o = g.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam")); const b = g.call("sevaBargainStart", "kh", { offer_id: o, price: 200 });
  g.call("sevaBargainCounter", "teesra", { bargain_id: b, price: 1, by: "ms" });
}, "आपका नहीं");
mustFail(C, "2. बच्चों वाली सेवा (ट्यूटर): सिर्फ़ RM-जाँच, पुलिस-सत्यापन नहीं", () => g.call("sevaOfferSave", "tutor", OFF(TUTOR, "ghanta")), "पुलिस");
ok(C, "2क. ट्यूटर: RM-जाँच और पुलिस-सत्यापन दोनों मान्य, तो दाम-पंक्ति चले", () => g.call("sevaOfferSave", "tutor2", OFF(TUTOR, "ghanta")));
mustFail(C, "3. सामान्य सदस्य सत्यापन दर्ज करे", () => g.call("sevaVerificationSave", "teesra", { uid: "tutor", type: "police" }), "अधिकृत टीम-पद");
mustFail(C, "3क. RM अपने ज़िले के बाहर सत्यापन दर्ज करे", () => g.call("sevaVerificationSave", "rmB", { uid: "tutor", type: "police" }), "दायरे के बाहर");
mustFail(C, "3ख. रोक लगे RM का सत्यापन", () => g.call("sevaVerificationSave", "rm_hold", { uid: "tutor", type: "police" }), "अधिकृत टीम-पद");
g.call("sevaVerificationSave", "rmA", { uid: "driver", type: "license", rajya: "bihar", valid_till: g.now + 10 * DAY });
g.call("sevaVerificationSave", "rmA", { uid: "driver2", type: "license", rajya: "namuna", valid_till: g.now + 200 * DAY });
let gDRV = null;
ok(C, "4. उसी राज्य का मान्य लाइसेंस: टैक्सी की दाम-पंक्ति चले", () => { gDRV = g.call("sevaOfferSave", "driver", OFF(DRIVER, "km", { price_min: 10, price_max: 15 })); });
mustFail(C, "4क. दूसरे राज्य का लाइसेंस, सेवा इस राज्य में", () => g.call("sevaOfferSave", "driver2", OFF(DRIVER, "km", { price_min: 10, price_max: 15 })), "उसी राज्य");
mustFail(C, "4ख. बेचने की जगह शराब-बंदी वाला राज्य (पिन से): बारटेंडर", () => g.call("sevaOfferSave", "bar_b", OFF(BARTENDER, "din")), "शराब-बंदी");
ok(C, "4ग. वही बारटेंडर, सेवा की जगह नमूना-राज्य (शराब-बंदी सूची में नहीं): चले", () => g.call("sevaOfferSave", "bar_a", OFF(BARTENDER, "din", { pin: "B1" })));
mustFail(C, "4घ. शराब-बंदी वाले राज्य में बारटेंडर की माँग", () => g.call("sevaDemandCreate", "kh", { seva_id: BARTENDER, pin: "A2" }), "शराब-बंदी");
ok(C, "5. लाइसेंस की मियाद ख़त्म: उसी दिन से दाम-पंक्ति खोज से हटे", () => {
  if (!g.call("sevaSearch", "kh", { seva_id: DRIVER }).some(x => x.offer_id === gDRV)) fail("पहले भी नहीं दिखी");
  g.now += 11 * DAY;
  if (g.call("sevaSearch", "kh", { seva_id: DRIVER }).some(x => x.offer_id === gDRV)) fail("मियाद ख़त्म लाइसेंस पर भी दिखी");
});
mustFail(C, "5क. ख़त्म लाइसेंस वाले से मोल-भाव", () => g.call("sevaBargainStart", "kh", { offer_id: gDRV, price: 12 }), "लाइसेंस");
ok(C, "6. दाम NaN, Infinity, 0, आधा पैसा: सब रुकें", () => {
  [NaN, Infinity, 0, 10.555, "300", 1e9].forEach(p => {
    let ran = false; try { g.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam", { price_min: p, price_max: 400 })); ran = true; } catch (x) { }
    if (ran) fail("दाम " + String(p) + " चल गया");
  });
});
mustFail(C, "6क. मियाद आधा दिन (2.5)", () => g.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam", { valid_days: 2.5 })), "मियाद ग़लत");
const gOF = g.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam"));
const gBG = g.call("sevaBargainStart", "kh", { offer_id: gOF, price: 250 });
mustFail(C, "7. मोल-भाव में अपनी ही बारी दो बार", () => g.call("sevaBargainCounter", "kh", { bargain_id: gBG, price: 260 }), "बारी");
g.call("sevaBargainCounter", "ms", { bargain_id: gBG, price: 300 });
let gDL = null;
ok(C, "8. 'सौदा पक्का' दो बार दबे: पर्ची एक ही रहे", () => {
  gDL = g.call("sevaBargainAccept", "kh", { bargain_id: gBG });
  const again = g.call("sevaBargainAccept", "kh", { bargain_id: gBG });
  if (again !== gDL) fail("दूसरी पर्ची बनी");
  if (Object.values(g.db.deals).filter(x => x.bargain_id === gBG).length !== 1) fail("पर्चियाँ एक से ज़्यादा");
});
ok(C, "9. transaction: बीच में रुका काम कुछ नहीं लिखता", () => {
  const before = JSON.stringify(g.db);
  try { g.txn(() => { g.db.offers.x = { status: "active" }; g.db.users.kh.feeTill = 0; fail("बीच में रुका"); }); } catch (x) { }
  if (JSON.stringify(g.db) !== before) fail("अधूरा लिखा रह गया");
});
ok(C, "10. रेटिंग में फ़ोन और email अपने-आप छिपें", () => {
  g.call("sevaDealStatus", "ms", { deal_id: gDL, to: "kaam_shuru" }); g.call("sevaDealStatus", "ms", { deal_id: gDL, to: "kaam_poora" }); g.call("sevaDealStatus", "kh", { deal_id: gDL, to: "confirmed" });
  const k = g.call("sevaRate", "kh", { deal_id: gDL, stars: 5, text: "बढ़िया काम, नंबर 9876543210 और ms@example.com पर बात करें" });
  const t = g.db.ratings[k].text;
  if (/\d{10}/.test(t) || t.indexOf("@") >= 0 || t.indexOf(M.privacy.redact_mark) < 0) fail("छिपाई नहीं हुई: " + t);
});
ok(C, "11. तीसरा व्यक्ति 'रिपोर्ट' कर सके, और रिपोर्ट करने वाले का नाम सामने वाले को न दिखे", () => {
  const rp = g.call("sevaReport", "teesra", { target_type: "offer", target_id: gOF, kaaran: "दाम-पंक्ति में ग़लत बात" });
  const r = g.db.reports[rp]; if (r.target_uid !== "ms") fail("ग़लत व्यक्ति");
  if (M.collections.seva_reports.hidden_from_target.indexOf("by") < 0) fail("नक़्शे में नाम छिपाने का नियम नहीं");
  if (M.collections.seva_reports.read.indexOf("owner") >= 0 || M.collections.seva_reports.read.indexOf("login") >= 0) fail("रिपोर्ट आम लोग पढ़ सकते हैं");
});
mustFail(C, "11क. अपनी ही रिपोर्ट", () => g.call("sevaReport", "ms", { target_type: "offer", target_id: gOF, kaaran: "x" }), "अपनी ही");
let gIS = null;
ok(C, "12. सौदा पक्का होने के 30 दिन बाद भी शिकायत चले", () => { g.now += 30 * DAY; gIS = g.call("sevaIssueRaise", "kh", { deal_id: gDL, category: "suraksha", vivran: "मेरा नंबर 9123456789 है" }); if (/\d{10}/.test(g.db.issues[gIS].vivran)) fail("नंबर नहीं छिपा"); });
ok(C, "12क. सुरक्षा वाली शिकायत की पावती 24 घंटे में", () => { const i = g.db.issues[gIS]; if (i.ack_by - i.opened_at !== LIM.issue_ack_hours_suraksha * HOUR) fail("समय ग़लत"); });
mustFail(C, "12ख. वही शिकायत दोबारा", () => g.call("sevaIssueRaise", "kh", { deal_id: gDL, category: "suraksha" }), "पहले से खुली");
mustFail(C, "13. शिकायत का पक्ष ख़ुद पावती दे", () => g.call("sevaIssueAck", "kh", { issue_id: gIS }), "सौदे का पक्ष");
mustFail(C, "13क. सामान्य सदस्य पावती दे", () => g.call("sevaIssueAck", "teesra", { issue_id: gIS }), "अधिकृत टीम-पद");
ok(C, "13ख. अपने ज़िले का RM पावती दे", () => g.call("sevaIssueAck", "rmA", { issue_id: gIS }));
mustFail(C, "13ग. तीसरा व्यक्ति शिकायत आगे बढ़ाए", () => g.call("sevaIssueEscalate", "teesra", { issue_id: gIS }), "आपकी नहीं");
mustFail(C, "14. सामान्य सदस्य सुरक्षा-रोक लगाए", () => g.call("sevaSafetyHold", "teesra", { target_uid: "ms", issue_id: gIS, kaaran: "ख़तरा" }), "अधिकृत टीम-पद");
mustFail(C, "14क. बिना सुरक्षा-शिकायत के सुरक्षा-रोक", () => g.call("sevaSafetyHold", "rmA", { target_uid: "ms2", issue_id: gIS, kaaran: "ख़तरा" }), "सुरक्षा-शिकायत");
let gHD = null, gOFh = null;
ok(C, "14ख. अपने ज़िले का RM, खुली सुरक्षा-शिकायत पर तुरंत रोक लगाए; नोटिस उसी समय", () => {
  gOFh = g.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam"));
  if (!g.call("sevaSearch", "kh", { seva_id: PLUMBER }).some(x => x.offer_id === gOFh)) fail("रोक से पहले दाम-पंक्ति नहीं दिखी");
  gHD = g.call("sevaSafetyHold", "rmA", { target_uid: "ms", issue_id: gIS, kaaran: "ग्राहक ने सुरक्षा का ख़तरा बताया" });
  const a = g.db.actions[gHD.action_id]; if (!a || a.notice_at !== g.now) fail("नोटिस नहीं बना");
  if (g.db.holds[gHD.hold_id].showcause_by - g.now > 24 * HOUR) fail("24 घंटे से ज़्यादा");
});
ok(C, "14ग. रोक लगते ही दाम-पंक्ति खोज से हटे, नया मोल-भाव न हो", () => {
  if (g.call("sevaSearch", "kh", { seva_id: PLUMBER }).some(x => x.offer_id === gOFh)) fail("खोज में दिखी");
  let ran = false; try { g.call("sevaBargainStart", "teesra", { offer_id: gOFh, price: 250 }); ran = true; } catch (x) { if (x.message.indexOf("सुरक्षा-रोक") < 0) fail("ग़लत कारण: " + x.message); }
  if (ran) fail("मोल-भाव शुरू हो गया");
});
ok(C, "14घ. रोक वाले के ख़िलाफ़ पुरानी शिकायत चलती रहे", () => { if (g.db.issues[gIS].status !== "acknowledged") fail("शिकायत रुकी"); });
ok(C, "14ङ. 7 दिन में समीक्षा न हो, तो ऊपर के पद को झंडा; मशीन रोक न हटाए", () => {
  g.now += 8 * DAY;
  if (!H.sevaHoldTimerJob.call(g).some(x => x[0] === gHD.hold_id)) fail("झंडा नहीं");
  if (g.db.holds[gHD.hold_id].status !== "lagi") fail("मशीन ने रोक बदल दी");
});
ok(C, "15. RM फ़ैसला करे (चेतावनी); रोक फ़ैसले में बदले", () => { g.call("sevaModerateDecide", "rmA", { action_id: gHD.action_id, faisla: "chetavani" }); if (g.db.holds[gHD.hold_id].status !== "faisla_hua") fail("रोक की हालत नहीं बदली"); });
mustFail(C, "15क. तीसरा व्यक्ति अपील करे", () => g.call("sevaAppeal", "teesra", { action_id: gHD.action_id }), "वही करे");
ok(C, "15ख. जिस पर फ़ैसला, वह 15 दिन के अंदर अपील करे", () => g.call("sevaAppeal", "ms", { action_id: gHD.action_id, kaaran: "मैं निर्दोष हूँ" }));
mustFail(C, "15ग. फ़ैसला करने वाला RM ख़ुद अपील सुने", () => g.call("sevaAppealDecide", "rmA", { action_id: gHD.action_id, faisla: "kuch_nahin" }), "अपनी ही अपील");
ok(C, "15घ. ऊपर का ZM अपील सुने", () => g.call("sevaAppealDecide", "zmA", { action_id: gHD.action_id, faisla: "kuch_nahin" }));
ok(C, "16. अपील का समय 15 दिन; Founder के फ़ैसले की अपील ACS में नहीं", () => {
  const a1 = g.call("sevaModerateNotice", "adm", { target_uid: "ms2", kaaran: "जाँच 1" });
  const a2 = g.call("sevaModerateNotice", "fd", { target_uid: "ms2", kaaran: "जाँच 2" });
  g.now += 8 * DAY;
  g.call("sevaModerateDecide", "adm", { action_id: a1, faisla: "chetavani" });
  g.call("sevaModerateDecide", "fd", { action_id: a2, faisla: "chetavani" });
  let ran = false; try { g.call("sevaAppeal", "ms2", { action_id: a2 }); ran = true; } catch (x) { if (x.message.indexOf("Founder") < 0) fail(x.message); }
  if (ran) fail("Founder के फ़ैसले की अपील चल गई");
  g.now += 16 * DAY;
  ran = false; try { g.call("sevaAppeal", "ms2", { action_id: a1 }); ran = true; } catch (x) { if (x.message.indexOf("15 दिन") < 0) fail(x.message); }
  if (ran) fail("15 दिन बाद अपील चल गई");
});
mustFail(C, "17. सामान्य सदस्य किसी की निजी जानकारी पढ़े", () => g.call("sevaPrivateRead", "teesra", { uid: "ms", kaaran: "देखना है" }), "अधिकृत टीम-पद");
mustFail(C, "17क. Admin बिना कारण निजी जानकारी पढ़े", () => g.call("sevaPrivateRead", "adm", { uid: "ms" }), "कारण");
ok(C, "17ख. Admin कारण लिखकर पढ़े: लॉग में किसने, किसकी, कब, क्यों", () => {
  const n = g.db.access_log.length; g.call("sevaPrivateRead", "adm", { uid: "ms", kaaran: "सुरक्षा-शिकायत की जाँच" });
  const l = g.db.access_log[g.db.access_log.length - 1];
  if (g.db.access_log.length !== n + 1 || l.by !== "adm" || l.of_uid !== "ms" || !l.kaaran || l.at !== g.now) fail("लॉग अधूरा");
});
ok(C, "17ग. अपनी निजी जानकारी देखना हर व्यक्ति का हक़", () => { if (!g.call("sevaPrivateRead", "ms", { uid: "ms" }).phone) fail("अपना नंबर नहीं दिखा"); });
ok(C, "18. सौदा पक्का होने के 91 दिन बाद ACS में शिकायत नहीं, बाहर का रास्ता बताया जाए", () => {
  const o = g.call("sevaOfferSave", "ms2", OFF(PLUMBER, "kaam")); const b = g.call("sevaBargainStart", "kh", { offer_id: o, price: 250 });
  g.call("sevaBargainCounter", "ms2", { bargain_id: b, price: 300 }); const dl = g.call("sevaBargainAccept", "kh", { bargain_id: b });
  g.call("sevaDealStatus", "ms2", { deal_id: dl, to: "kaam_shuru" }); g.call("sevaDealStatus", "ms2", { deal_id: dl, to: "kaam_poora" }); g.call("sevaDealStatus", "kh", { deal_id: dl, to: "confirmed" });
  g.now += 91 * DAY;
  let ran = false; try { g.call("sevaIssueRaise", "kh", { deal_id: dl, category: "daam" }); ran = true; } catch (x) { if (x.message.indexOf("उपभोक्ता आयोग") < 0) fail(x.message); }
  if (ran) fail("91 दिन बाद शिकायत चल गई");
});
ok(C, "19. माँग से मोल-भाव: ख़रीदार सिर्फ़ जवाब देने वाले से; सौदा होते ही माँग बंद", () => {
  ["ms", "ms2", "tutor", "tutor2"].forEach(u => { g.db.users[u].feeTill = g.now + 300 * DAY; g.call("sevaVerificationSave", "rmA", { uid: u, type: "rm_pehchan" }); });
  g.db.users.kh.feeTill = g.now + 300 * DAY;
  const dm = g.call("sevaDemandCreate", "kh", { seva_id: PLUMBER, pin: "A1", zaroorat: "नल ठीक करना, फ़ोन 9988776655" });
  if (/\d{10}/.test(g.db.demands[dm].zaroorat)) fail("माँग में नंबर नहीं छिपा");
  g.call("sevaDemandRespond", "ms2", { demand_id: dm });
  let ran = false; try { g.call("sevaBargainStartFromDemand", "kh", { demand_id: dm, seller_uid: "tutor", unit: "kaam", price: 200 }); ran = true; } catch (x) { if (x.message.indexOf("जवाब नहीं") < 0) fail(x.message); }
  if (ran) fail("बिना जवाब वाले से मोल-भाव");
  ran = false; try { g.call("sevaBargainStartFromDemand", "teesra", { demand_id: dm, seller_uid: "ms2", unit: "kaam", price: 200 }); ran = true; } catch (x) { if (x.message.indexOf("आपकी नहीं") < 0) fail(x.message); }
  if (ran) fail("दूसरे की माँग पर मोल-भाव");
  const b = g.call("sevaBargainStartFromDemand", "kh", { demand_id: dm, seller_uid: "ms2", unit: "kaam", price: 200 });
  g.call("sevaBargainCounter", "ms2", { bargain_id: b, price: 260 });
  g.call("sevaBargainAccept", "kh", { bargain_id: b });
  if (g.db.demands[dm].status !== "closed") fail("माँग बंद नहीं हुई");
});
ok(C, "20. माँग 15 दिन बाद बंद: उस पर जवाब नहीं", () => {
  const dm = g.call("sevaDemandCreate", "kh", { seva_id: PLUMBER, pin: "A1" });
  g.now += 16 * DAY;
  let ran = false; try { g.call("sevaDemandRespond", "ms", { demand_id: dm }); ran = true; } catch (x) { if (x.message.indexOf("खुली नहीं") < 0) fail(x.message); }
  if (ran) fail("बंद माँग पर जवाब");
  H.sevaExpireJob.call(g);
  if (g.db.demands[dm].status !== "expired") fail("रोज़ के job ने निशान नहीं लगाया");
});
ok(C, "21. शुल्क ख़त्म होते ही बेचने वाले की दाम-पंक्ति खोज से हटे", () => {
  const o = g.call("sevaOfferSave", "ms", OFF(PLUMBER, "kaam"));
  g.db.users.ms.feeTill = g.now - 1;
  if (g.call("sevaSearch", "kh", { seva_id: PLUMBER }).some(x => x.offer_id === o)) fail("शुल्क ख़त्म होने पर भी दिखी");
});

/* ---------- घ. नक़्शे की बनावट ---------- */
const D = "घ";
ok(D, "1. हर डिब्बे के पढ़ने के अधिकार तय सूची से; कोई डिब्बा बिना login खुला नहीं", () => {
  Object.entries(M.collections).forEach(([c, v]) => {
    if (!Array.isArray(v.read) || !v.read.length) fail(c + ": पढ़ने का अधिकार नहीं लिखा");
    v.read.forEach(r => { if (M.read_roles.indexOf(r) < 0) fail(c + ": अनजान अधिकार " + r); });
  });
});
ok(D, "2. निजी डिब्बे (निजी जानकारी, सत्यापन, लॉग, रिपोर्ट) कभी 'login' से नहीं खुलते", () => {
  ["seva_private", "seva_verifications", "seva_access_log", "seva_reports", "seva_holds", "seva_actions"].forEach(c => { if (M.collections[c].read.indexOf("login") >= 0) fail(c); });
  if (M.collections.seva_access_log.read.join() !== "founder") fail("लॉग सिर्फ़ Founder पढ़े");
  if (!M.collections.seva_private.log_every_read) fail("निजी जानकारी की हर पढ़ाई का लॉग नहीं");
});
ok(D, "3. सत्यापन-नीति: घर = RM-जाँच; बच्चे = RM-जाँच + पुलिस; लाइसेंस = उसी राज्य का", () => {
  const p = VER.flag_policy;
  if (p.GH.join() !== "rm_pehchan" || p.BA.indexOf("police") < 0 || p.BA.indexOf("rm_pehchan") < 0 || p.LI.join() !== "license") fail("नीति बदली");
  if (!VER.types.license.rajya_milan || !M.location_rules.license_state_must_match) fail("लाइसेंस का राज्य-मिलान नहीं");
  Object.keys(p).forEach(fl => { if (!S.flags[fl]) fail("सेवा-सूची में निशान नहीं: " + fl); });
  if (S.flags.BA.indexOf("पुलिस") < 0) fail("सेवा-सूची में बच्चों वाली सेवा पर पुलिस-सत्यापन नहीं लिखा");
});
ok(D, "4. शराब-बंदी वाले राज्य की सूची में हर राज्य के साथ सरकारी कड़ी", () => { M.location_rules.na_states.forEach(s => { if (!/^https:\/\/[a-z.]*gov\.in\//.test(s.url) || !s.niyam) fail(s.rajya); }); });
ok(D, "5. अपील 15 दिन और आपात नोटिस 24 घंटे: ACS नियम-पन्नों से मेल", () => {
  if (MOD.appeal_days !== 15 || MOD.safety_hold.showcause_hours > 24 || MOD.safety_hold.machine_lifts !== false) fail("अंक बदले");
  const rp = path.join(ROOT, "rules-consent-rm.html");
  if (!fs.existsSync(rp)) fail("rules-consent-rm.html नहीं मिली (रोबोट repo-रूट से चलाएँ)");
  const t = fs.readFileSync(rp, "utf8");
  if (t.indexOf("15 दिन के अंदर अपील") < 0 || t.indexOf("12 से 24 घंटे") < 0) fail("नियम-पन्ने से मेल नहीं");
});
ok(D, "6. DPDP: क़ानून 2023 और नियम 2025 अलग; तीन चरणों की तारीख़ें", () => {
  const d = M.privacy.dpdp;
  if (d.kanoon.saal !== 2023 || d.niyam.adhisoochna !== "2025-11-13") fail("साल या तारीख़ ग़लत");
  if (d.charan.map(x => x.se).join() !== "2025-11-13,2026-11-13,2027-05-13") fail("चरण ग़लत");
  if (!d.srot.length || d.srot.some(u => !/^https:\/\//.test(u))) fail("स्रोत नहीं");
});
ok(D, "7. रखने की अवधि कम से कम 1 साल (DPDP नियम 6); नंबर-छिपाई के खाने असली डिब्बों में", () => {
  Object.entries(M.privacy.retention_days).forEach(([k, v]) => { if (v < M.privacy.min_retention_days) fail(k); });
  M.privacy.redact_fields.forEach(x => { const [c, fl] = x.split("."); if (!M.collections[c] || M.collections[c].fields.indexOf(fl) < 0) fail(x); });
});
ok(D, "8. शुल्क का मिलान: एक दर ₹300, छूटें लिखी, और वेबसाइट पर लागू", () => {
  const fp = M.fee_policy;
  if (fp.ek_dar_inr !== M.rules.membership_fee_inr || fp.chhoot.length < 4 || fp.purani_dar_nirast.indexOf("निरस्त") < 0) fail("नीति अधूरी");
  const rf = path.join(ROOT, "refund.html"), db = path.join(ROOT, "assets/dashboard.js");
  if (!fs.existsSync(rf) || !fs.existsSync(db)) fail("refund.html या dashboard.js नहीं मिली (रोबोट repo-रूट से चलाएँ)");
  if (fs.readFileSync(rf, "utf8").indexOf("₹300 की सालाना सदस्यता") < 0) fail("refund.html पर एक दर नहीं");
  if (fs.readFileSync(db, "utf8").indexOf("हर जगह एक ही दर") < 0) fail("dashboard.js पर एक दर नहीं");
});
ok(D, "9. इंजन का हर काम नक़्शे की सूची में, और सूची का हर काम इंजन में या पक्की 'सादे काम' सूची में", () => {
  const fns = M.functions;
  if (new Set(fns).size !== fns.length) fail("सूची में दोहराव");
  Object.keys(H).forEach(h => { if (fns.indexOf(h) < 0) fail("नक़्शे में नहीं: " + h); });
  const rest = fns.filter(x => !H[x]).sort().join();
  if (rest !== NOT_MODELLED.slice().sort().join()) fail("बिना नमूने वाले काम बदले: " + rest);
});
ok(D, "10. सबके लिए मुफ़्त रास्ते: शिकायत, रिपोर्ट, मदद, अपील", () => { ["issue_raise", "report_raise", "help_button", "appeal"].forEach(x => { if (M.rules.always_free.indexOf(x) < 0) fail(x); }); });

res.forEach(l => console.log(l));
const total = res.length;
const groups = Object.entries(groupCount).map(([k, v]) => k + " " + v).join(", ");
if (fail_n) { console.log("⛔ " + fail_n + " में से " + total + " हालात फ़ेल"); process.exit(1); }
console.log("🏁 सेवा-नेटवर्क backend v" + M.v + ": सब " + total + " हालात पास (" + groups + ")");
