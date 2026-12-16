/* ============================================================
   /assets/badge-popup.js — v1.0 (16-Dec-2026)
   गोल्डन बैज का भुगतान-पन्ना (पॉप-अप) — विद्यार्थी, नौकरी-इच्छुक और उद्यमी (तीनों सीखने वाली भूमिकाएँ)।
   Founder के नियम (16-Dec-2026):
   - ऊपर सीधा रास्ता: "मेरी उम्र 18 साल हो गई है" (फ़ीस ₹300)।
   - नीचे: "18 साल से कम" — छूट ₹36 से ₹288 तक: जन्मतिथि (तीन खाने), नाम, पिता/अभिभावक का नाम, मोबाइल, पता,
     सहमति का टिक, और दो अलग कैमरे (अभिभावक के साथ सेल्फ़ी; जन्म का प्रमाण)।
   - फ़ोटो सीधे कैमरे से ही। गैलरी या डेमो-फ़ोटो नहीं (कैमरा न खुले तो साफ़ संदेश)।
   - कागज़ छापना ज़रूरी नहीं। भरा हुआ घोषणा-पत्र चाहें तो अभिभावक डाउनलोड/प्रिंट कर सकते हैं।
   - रक़म हमेशा server तय करता है; यहाँ दिखी रक़म सिर्फ़ जानकारी है।
   उपयोग: ACS_BADGE_POPUP.open({ submit: function(data){ return Promise } }) → Promise:
     null (बंद किया) | { adult:true } | { adult:false, age, fee }
   ============================================================ */
(function () {
  "use strict";
  if (window.ACS_BADGE_POPUP) return;
  var EN_MAP = {"गोल्डन बैज लें": "Take the Golden Badge", "एक साल के लिए · पूरी साइट पर सिर्फ़ एक बैज · ₹300": "For one year · only one badge on the whole site · ₹300", "पहले बताइए, आपकी उम्र क्या है?": "First tell us, what is your age?", "मेरी उम्र 18 साल हो गई है": "I am 18 years old or more", "पूरी फ़ीस ₹300": "Full fee ₹300", "मेरी उम्र 18 साल से कम है": "I am under 18 years old", "मुझे फ़ीस में 36 रुपये से 288 रुपये तक छूट प्राप्त करना है।": "I want a discount of ₹36 to ₹288 on the fee.", "पूरी फ़ीस ₹300, एक साल के लिए": "Full fee ₹300, for one year", "मैं घोषणा करता/करती हूँ कि मेरी उम्र 18 साल या उससे अधिक है।": "I declare that my age is 18 years or more.", "जन्म की तारीख़": "Day of birth", "महीना": "Month", "साल": "Year", "तीनों बॉक्स भरते ही उम्र और फ़ीस यहीं दिख जाएगी।": "As soon as you fill all three boxes, your age and fee will show here.", "विद्यार्थी का नाम": "Student's name", "पिता या अभिभावक का नाम": "Father's or guardian's name", "मोबाइल नंबर": "Mobile number", "पूरा पता": "Full address", "सहमति पढ़िए": "Read the consent", "मैंने सब पढ़ लिया और मैं सहमत हूँ।": "I have read everything and I agree.", "भरा हुआ घोषणा-पत्र:": "Filled declaration form:", "अभिभावक चाहें तो डाउनलोड या प्रिंट कर सकते हैं; ज़रूरी नहीं।": "The guardian may download or print it if they wish; it is not required.", "जन्म का कागज़ नहीं है?": "No birth document?", "इसी पर दोनों के हस्ताक्षर करके दूसरे कैमरे से दिखाइए।": "Sign this by both and show it with the other camera.", "📥 डाउनलोड": "📥 Download", "🖨️ प्रिंट": "🖨️ Print", "📷 फ़ोटो का कैमरा": "📷 Photo camera", "अभिभावक के साथ सेल्फ़ी": "Selfie with the guardian", "📄 दस्तावेज़ का कैमरा": "📄 Document camera", "जन्म का प्रमाण या घोषणा-पत्र": "Proof of birth or the declaration form", "पहले जन्मतिथि भरिए और सहमति पर टिक लगाइए।": "First fill the date of birth and tick the consent.", "📸 खींचो": "📸 Take photo", "बंद करो": "Close", "भुगतान की रक़म": "Amount to pay", "भुगतान करें": "Pay", "बंद करें": "Close", "यह तारीख़ सही नहीं है। फिर से जाँचिए।": "This date is not correct. Please check again.", "जन्मतिथि आने वाले दिन की नहीं हो सकती।": "The date of birth cannot be a future date.", "विद्यार्थी की न्यूनतम उम्र 10 साल है।": "The minimum age of a student is 10 years.", "आपकी उम्र ": "Your age is ", " साल है। छूट 18 से कम उम्र पर मिलती है। ऊपर पहला रास्ता चुनिए, फ़ीस ₹300।": " years. The discount is for under 18. Choose the first option above; fee ₹300.", "<div class=\"big\">आपकी उम्र ": "<div class=\"big\">Your age is ", " साल है</div><div class=\"row\"><span>आपकी फ़ीस: <b>₹": " years</div><div class=\"row\"><span>Your fee: <b>₹", "</b></span><span>छूट: <b>₹": "</b></span><span>Discount: <b>₹", " साल</div><div class=\"g\">छूट ₹": " years</div><div class=\"g\">Discount ₹", "</div><div class=\"f\">फ़ीस ₹": "</div><div class=\"f\">Fee ₹", "आपकी उम्र जितनी कम, उतनी ज़्यादा छूट। 18 साल की उम्र से पूरी फ़ीस ₹300।": "The younger you are, the bigger the discount. From age 18 the fee is the full ₹300.", "उम्र के हिसाब से आपकी छूट": "Your discount by age", "विद्यार्थी का नाम भरिए।": "Fill the student's name.", "पिता या अभिभावक का नाम भरिए।": "Fill the father's or guardian's name.", "10 अंकों का सही मोबाइल नंबर भरिए।": "Fill a correct 10-digit mobile number.", "पूरा पता भरिए।": "Fill the full address.", "भुगतान करें ₹": "Pay ₹", "फ़ोटो 1: अभिभावक के साथ सेल्फ़ी। दोनों के चेहरे पीले चौखटे के भीतर रखिए।": "Photo 1: selfie with the guardian. Keep both faces inside the yellow frame.", "फ़ोटो 2: जन्म का प्रमाण (या हस्ताक्षर वाला घोषणा-पत्र)। कागज़ को सीधा पकड़िए, अक्षर साफ़ दिखें।": "Photo 2: proof of birth (or the signed declaration form). Hold the paper straight so the letters are clear.", "इस ब्राउज़र में कैमरा नहीं खुल सकता। Chrome में खोलिए।": "The camera cannot open in this browser. Open it in Chrome.", "कैमरा नहीं खुला। ब्राउज़र में कैमरे की अनुमति दीजिए, फिर दोबारा दबाइए।": "The camera did not open. Allow the camera in the browser, then press again.", "कैमरे की तस्वीर अभी तैयार नहीं है। एक सेकंड रुककर फिर दबाइए।": "The camera picture is not ready yet. Wait a second and press again.", "दोनों फ़ोटो आ गईं। अब भुगतान करें।": "Both photos are done. Now pay.", "दस्तावेज़ की फ़ोटो आ गई।": "The document photo is done.", "सेल्फ़ी आ गई।": "The selfie is done.", "घोषणा-पत्र उतर गया। चाहें तो खोलकर प्रिंट कीजिए।": "The declaration form has been downloaded. Open it and print it if you wish.", "प्रिंट की खिड़की नहीं खुली। पॉप-अप की अनुमति दीजिए।": "The print window did not open. Allow pop-ups.", "सेवा अभी तैयार नहीं है।": "The service is not ready yet.", "फ़ोटो भेजी जा रही हैं…": "Sending the photos…", "नहीं हो पाया। फिर कोशिश कीजिए।": "It did not work. Please try again.", "फ़ोटो जमा नहीं हो सकीं। ऊपर का संदेश देखिए।": "The photos could not be submitted. See the message above.", "18 साल से कम": "Under 18", "मेरी उम्र 18 साल से कम है और मुझे फ़ीस में छूट चाहिए। इसके लिए मेरे पास जन्म का प्रमाण है और मेरे अभिभावक की सहमति भी है। मैं अभी अभिभावक के साथ सेल्फ़ी खींचने को तैयार हूँ, और मैं मोबाइल या लैपटॉप का कैमरा इस्तेमाल करने की सहमति देता/देती हूँ।": "I am under 18 years old and I want a discount on the fee. For this I have a proof of birth and my guardian's consent. I am ready to take a selfie with my guardian now, and I allow the use of the mobile or laptop camera.", "मेरे दोनों साक्ष्य तब तक रखे जाएँ, जब तक मैं इस पोर्टल का उपयोग करूँगा/करूँगी। जब मैं इन्हें मिटाने को कहूँगा/कहूँगी, तब मेरे साक्ष्य मिटाए जाएँगे। इसके लिए मैं ACS को WhatsApp (+91-9431210092) या acs.chautham@gmail.com पर लिखूँगा/लिखूँगी। खाता मिटाने पर अपने-आप मिटने की सुविधा अभी नहीं बनी है। किसी विशेष परिस्थिति में ACS के अधिकारी (RM, ZM, HQ) इन फ़ोटो को सिर्फ़ तय अनुमति के रास्ते से देख सकते हैं, और हर बार देखने का रिकॉर्ड रहेगा।": "Both my proofs may be kept as long as I use this portal. When I ask for them to be deleted, my proofs will be deleted. For this I will write to ACS on WhatsApp (+91-9431210092) or at acs.chautham@gmail.com. Automatic deletion when an account is closed is not built yet. In a special situation, authorised ACS officers (RM, ZM, HQ) may see these photos only through the fixed permission process, and a record is kept every time they are viewed."};
  function isEn() { try { var I = window.ACS_PANEL_I18N; return !!(I && I.lang && I.lang() === "en"); } catch (e) { return false; } }
  var EN_ON = isEn();
  function T(s) { return (EN_ON && Object.prototype.hasOwnProperty.call(EN_MAP, s)) ? EN_MAP[s] : s; }
  function trDom(node) {
    if (!EN_ON) return;
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null, false), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) { var k = t.nodeValue.trim(); if (k && Object.prototype.hasOwnProperty.call(EN_MAP, k)) t.nodeValue = t.nodeValue.replace(k, EN_MAP[k]); });
    Array.prototype.forEach.call(node.querySelectorAll("[aria-label]"), function (e) { var k = e.getAttribute("aria-label"); if (EN_MAP[k]) e.setAttribute("aria-label", EN_MAP[k]); });
  }
  var CSS = "#acsBp{--navy:#0B1F3A;--blue:#1565C0;--gold:#F9A825;--green:#2E7D32;--bg:#F5F7FA;--ink:#14213d;--mut:#51607a;--line:#d9e1ec;--red:#b3261e}\n#acsBp .wrap{width:min(91.765rem,98vw);height:calc(100vh - 0.941rem);margin:0.471rem auto;background:var(--bg);border-radius:1.176rem;box-shadow:0 1.176rem 2.941rem rgba(0,0,0,.45);display:flex;flex-direction:column;overflow:hidden}\n#acsBp .head{background:linear-gradient(120deg,var(--navy),var(--blue));color:#fff;padding:0.471rem 1.176rem;display:flex;align-items:center;justify-content:center;gap:0.824rem;position:relative;flex:0 0 auto}\n#acsBp .head::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,var(--gold),#ffd76a,var(--gold))}\n#acsBp .head .ic{width:2.471rem;height:2.471rem;border-radius:0.706rem;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:1.412rem}\n#acsBp .head h1{margin:0;font-size:1.294rem;line-height:1.25}\n#acsBp .head p{margin:0;font-size:0.941rem;color:#d6e6fb}\n#acsBp .main{flex:1;min-height:0;overflow:auto;padding:0.471rem 1.059rem;display:flex;flex-direction:column;gap:0.471rem}\n#acsBp .main.idle{justify-content:center}\n#acsBp .q{font-weight:700;font-size:1.294rem;margin:0;color:var(--navy)}\n#acsBp .main:not(.idle) .q{display:none}\n#acsBp .ages{display:grid;grid-template-columns:1fr 1fr;gap:0.824rem;width:100%}\n#acsBp .opt{position:relative;font:inherit;color:inherit;text-align:center;background:#fff;border:2px solid var(--line);border-radius:0.941rem;padding:0.412rem 0.941rem;cursor:pointer;transition:.15s}\n#acsBp .opt:hover{border-color:var(--blue)}\n#acsBp .opt b{display:block;font-size:1.176rem;line-height:1.35}\n#acsBp .opt span{display:block;font-size:0.941rem;color:var(--mut);line-height:1.45}\n#acsBp .opt .chk{display:none;position:absolute;top:0.471rem;right:0.588rem;width:1.529rem;height:1.529rem;border-radius:50%;background:var(--blue);color:#fff;font-style:normal;font-weight:800;align-items:center;justify-content:center}\n#acsBp .opt.on{border-color:var(--blue);background:#eef5ff;box-shadow:0 0.353rem 1.059rem rgba(21,101,192,.18)}\n#acsBp .opt.on .chk{display:flex}\n#acsBp .main.idle .opt{padding:2.118rem 1.176rem}\n#acsBp .main.idle .opt b{font-size:1.529rem}\n#acsBp .main.idle .opt span{font-size:1.059rem;margin-top:0.353rem}\n#acsBp .panel{display:none}\n#acsBp .panel.show{display:block}\n#acsBp .grid3{display:none;grid-template-columns:1.2fr 1.3fr 1fr;gap:0.706rem;flex:1;min-height:0}\n#acsBp .grid3.show{display:grid}\n#acsBp .col{background:#fff;border:1px solid var(--line);border-radius:0.941rem;padding:0.588rem 0.824rem;display:flex;flex-direction:column;align-items:stretch;justify-content:space-evenly;gap:0.471rem;min-height:0;overflow:auto}\n#acsBp .col h3{margin:0;font-size:1.176rem;color:var(--navy)}\n#acsBp .dob{display:grid;grid-template-columns:1fr 1fr 1.5fr;gap:0.588rem}\n#acsBp .dob label{display:block;font-size:0.941rem;color:var(--mut);margin-bottom:2px}\n#acsBp .dob input{width:100%;font:inherit;font-size:1.412rem;font-weight:700;text-align:center;padding:0.471rem 4px;border:2px solid var(--line);border-radius:0.824rem;background:#fbfcfe;color:var(--navy);outline:none}\n#acsBp .dob input:focus{border-color:var(--blue);box-shadow:0 0 0 4px rgba(21,101,192,.15)}\n#acsBp .res{border-radius:0.824rem;padding:0.588rem 0.706rem;font-size:1rem;display:none}\n#acsBp .res.ok{display:block;background:#e9f6ec;border:1px solid #b9dfc0}\n#acsBp .res.bad{display:block;background:#fdecea;border:1px solid #f3b8b3;color:var(--red)}\n#acsBp .res .big{font-size:1.412rem;font-weight:800;color:var(--green)}\n#acsBp .res .row{display:flex;justify-content:space-around;gap:0.588rem;flex-wrap:wrap}\n#acsBp .hint{font-size:0.941rem;color:var(--mut)}\n#acsBp .consent p{margin:0;font-size:1rem;line-height:1.6;background:#fffdf5;border:1px solid #f0dca4;border-radius:0.706rem;padding:0.529rem 0.706rem}\n#acsBp .tick{display:flex;gap:0.706rem;align-items:center;justify-content:center;font-size:1.059rem;cursor:pointer;margin:0;text-align:center}\n#acsBp .tick input{width:1.647rem;height:1.647rem;flex:0 0 1.647rem;accent-color:var(--blue)}\n#acsBp .btn{font:inherit;font-weight:700;font-size:1.118rem;border:0;border-radius:0.824rem;padding:0.647rem 1.059rem;cursor:pointer;transition:.15s}\n#acsBp .btn:disabled{opacity:.45;cursor:not-allowed}\n#acsBp .b-blue{background:var(--blue);color:#fff;box-shadow:0 0.353rem 0.941rem rgba(21,101,192,.3)}\n#acsBp .b-gold{background:var(--gold);color:#3a2a00;box-shadow:0 0.353rem 0.941rem rgba(249,168,37,.35)}\n#acsBp .b-green{background:var(--green);color:#fff;box-shadow:0 0.353rem 0.941rem rgba(46,125,50,.3)}\n#acsBp .b-line{background:#fff;color:var(--navy);border:2px solid var(--line)}\n#acsBp .b-line:hover:not(:disabled){border-color:var(--blue)}\n#acsBp .steps{display:grid;gap:0.471rem}\n#acsBp .step{display:flex;gap:0.588rem;align-items:center;justify-content:center;text-align:center;background:var(--bg);border:1px solid var(--line);border-radius:0.706rem;padding:0.471rem 0.588rem}\n#acsBp .step .n{flex:0 0 1.882rem;height:1.882rem;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}\n#acsBp .step.done .n{background:var(--green)}\n#acsBp .step b{font-size:1.059rem;display:block;line-height:1.3}\n#acsBp .step small{display:block;font-size:0.941rem;color:var(--mut);line-height:1.35}\n#acsBp .step img{width:3.294rem;height:2.471rem;object-fit:cover;border-radius:0.471rem;display:none;border:2px solid var(--green)}\n#acsBp .step.done img{display:block}\n#acsBp .cam{display:none;background:#0b1220;border-radius:0.824rem;padding:0.471rem;color:#fff}\n#acsBp .camopen .cam{display:block}\n#acsBp .camopen .steps,#acsBp .camopen .paper,#acsBp .camopen #openCam,#acsBp .camopen #bpWhyOff,#acsBp .camopen .h3s{display:none}\n#acsBp .chips{display:flex;gap:0.471rem;justify-content:center;margin-bottom:0.353rem}\n#acsBp .chip{font-size:0.941rem;padding:1px 0.706rem;border-radius:1.176rem;background:#22324d}\n#acsBp .chip.on{background:var(--gold);color:#3a2a00;font-weight:700}\n#acsBp .chip.done{background:var(--green)}\n#acsBp .cam .frame{position:relative;border-radius:0.588rem;overflow:hidden;background:#111b2e;aspect-ratio:16/10;max-height:36vh;margin:0 auto}\n#acsBp .cam video,#acsBp .cam canvas{width:100%;height:100%;object-fit:cover;display:block}\n#acsBp .cam .guide{position:absolute;inset:10%;border:3px dashed rgba(249,168,37,.9);border-radius:0.706rem;pointer-events:none}\n#acsBp .cam .ts{position:absolute;left:0.353rem;bottom:0.353rem;font-size:0.941rem;background:rgba(0,0,0,.6);padding:0 0.471rem;border-radius:0.471rem}\n#acsBp .cam .tip{font-size:0.941rem;margin:2px 0 0.353rem}\n#acsBp .cam .row{display:flex;gap:0.471rem;margin-top:0.471rem}\n#acsBp .paper{background:#eef5ff;border:1px dashed #8fb4e6;border-radius:0.706rem;padding:0.471rem 0.588rem;font-size:0.941rem;line-height:1.45}\n#acsBp .paper .row{display:flex;gap:0.588rem;justify-content:center;margin-top:0.353rem}\n#acsBp .paper .btn{padding:0.412rem 0.824rem;font-size:1.059rem}\n#acsBp .foot{flex:0 0 auto;background:#fff;border-top:1px solid var(--line);padding:0.588rem 1.176rem;display:flex;gap:1.059rem;align-items:center;justify-content:center;flex-wrap:wrap}\n#acsBp .foot .sum{font-size:1rem;color:var(--mut);display:flex;align-items:baseline;gap:0.588rem}\n#acsBp .foot .sum b{font-size:1.647rem;color:var(--navy)}\n#acsBp .foot .btn{min-width:15.294rem}\n#acsBp .c18{width:min(44.706rem,100%);margin:0 auto;background:#fff;border:1px solid var(--line);border-radius:0.941rem;padding:1.059rem 1.176rem;display:flex;flex-direction:column;gap:0.706rem;align-items:center}\n#acsBp .c18 .big{font-size:1.412rem;font-weight:800;color:var(--navy)}\n#acsBp .toast{position:fixed;left:50%;bottom:1.176rem;transform:translateX(-50%);background:var(--navy);color:#fff;padding:0.588rem 1.059rem;border-radius:0.824rem;font-size:1rem;max-width:90%;display:none;z-index:20}\n@media (max-width:1000px){#acsBp .wrap{height:auto;min-height:calc(100vh - 0.941rem)}\n#acsBp .main{overflow:visible}\n#acsBp .ages{grid-template-columns:1fr}\n#acsBp .grid3.show{display:flex;flex-direction:column}\n#acsBp .col{overflow:visible}\n#acsBp .main.idle .opt{padding:1.294rem 0.941rem}\n#acsBp .cam .frame{max-height:none}}\n#acsBp .chartwrap h4{margin:0 0 .35rem;font-size:1.1rem;color:var(--navy)}\n#acsBp .chartwrap .cg{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem}\n#acsBp .cp{white-space:nowrap;border:2px solid var(--line);border-radius:12px;padding:.2rem .1rem;background:#fff;line-height:1.3}\n#acsBp .cp .a{font-size:1rem;color:var(--mut)}\n#acsBp .cp .g{font-size:1.15rem;font-weight:800;color:var(--green)}\n#acsBp .cp .f{font-size:1rem;color:var(--ink)}\n#acsBp .cp.sel{border-color:var(--gold);background:#fff8e1;box-shadow:0 4px 12px rgba(249,168,37,.35)}\n#acsBp #bpChartIdle{display:none;width:100%}\n#acsBp .main.idle #bpChartIdle{display:block}\n#acsBp #bpChartIdle .cg{grid-template-columns:repeat(8,1fr);gap:.6rem}\n#acsBp #bpChartIdle .cp{padding:.45rem .2rem}\n#acsBp #bpChartIdle .cp .g{font-size:1.4rem}\n#acsBp #bpChartIdle h4{font-size:1.3rem;margin-bottom:.5rem}\n#acsBp .camb{display:flex;align-items:center;justify-content:center;gap:.6rem;font:inherit;text-align:center;border:2px solid var(--gold);background:#fff8e1;border-radius:14px;padding:.4rem .7rem;cursor:pointer;color:var(--ink);transition:.15s}\n#acsBp .camb b{display:block;font-size:1.1rem;line-height:1.3}\n#acsBp .camb small{display:block;font-size:1rem;color:var(--mut);line-height:1.3}\n#acsBp .camb .n{flex:0 0 2rem;height:2rem;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}\n#acsBp .camb:disabled{opacity:.45;cursor:not-allowed}\n#acsBp .camb.done{border-color:var(--green);background:#e9f6ec}\n#acsBp .camb.done .n{background:var(--green)}\n#acsBp .camb img{display:none;width:3.2rem;height:2.4rem;object-fit:cover;border-radius:8px;border:2px solid var(--green)}\n#acsBp .camb.done img{display:block}\n#acsBp .camopen .camb,#acsBp .camopen .paper,#acsBp .camopen #bpWhyOff{display:none}\n#acsBp #bpChartIdle .cg{grid-template-columns:repeat(4,1fr)}\n#acsBp .res{padding:.35rem .6rem!important}\n#acsBp .res .big{font-size:1.35rem!important}\n#acsBp .chartwrap h4{margin-bottom:.25rem}\n#acsBp .col{gap:.3rem!important;padding-top:.45rem!important;padding-bottom:.45rem!important}\n#acsBp .consent p{padding:.4rem .65rem!important;line-height:1.5!important}\n#acsBp{position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#0B1F3A 0%,#16396b 60%,#1565C0 100%);font-family:\"Noto Sans Devanagari\",\"Nirmala UI\",\"Mangal\",system-ui,sans-serif;line-height:1.55;color:var(--ink);font-size:clamp(17px,min(1.25vw,2.6vh),26px);overflow:auto}\n#acsBp *{box-sizing:border-box}\n#acsBp .xbtn{position:absolute;right:.8rem;top:.5rem;z-index:3;background:rgba(255,255,255,.18);color:#fff;border:0;border-radius:50%;width:2.2rem;height:2.2rem;font-size:1.2rem;cursor:pointer}\n#acsBp .fld{display:grid;grid-template-columns:1fr 1fr;gap:.45rem}\n#acsBp .fld label{display:block;font-size:.9rem;color:var(--mut);margin-bottom:1px}\n#acsBp .fld input,#acsBp .fld textarea{width:100%;font:inherit;font-size:1.05rem;padding:.3rem .5rem;border:2px solid var(--line);border-radius:.6rem;background:#fbfcfe;color:var(--navy);outline:none}\n#acsBp .fld textarea{resize:none;height:2.6rem}\n#acsBp .fld input:focus,#acsBp .fld textarea:focus{border-color:var(--blue)}\n#acsBp .errl{color:var(--red);font-size:.95rem;text-align:center;min-height:1.2rem}\n#acsBp .col.consent{justify-content:flex-start!important;gap:.3rem!important}\n#acsBp .consent p{font-size:.9rem!important;line-height:1.4!important;padding:.3rem .55rem!important}\n#acsBp .consent h3{font-size:1.05rem!important}\n#acsBp .fld label{font-size:.8rem}\n#acsBp .fld input,#acsBp .fld textarea{font-size:1rem;padding:.22rem .45rem}\n#acsBp .fld textarea{height:2.3rem}\n@media (max-width:1000px){#acsBp .wrap{margin:0 auto;border-radius:0}#acsBp .fld{grid-template-columns:1fr}}\n";
  var HTML = "<div class=\"wrap\" id=\"bpModal\">\n  <div class=\"head\"><button class=\"xbtn\" id=\"bpX\" type=\"button\" aria-label=\"बंद करें\">✕</button>\n    <div class=\"ic\">🏅</div>\n    <div><h1>गोल्डन बैज लें</h1><p>एक साल के लिए · पूरी साइट पर सिर्फ़ एक बैज · ₹300</p></div>\n  </div>\n\n  <div class=\"main idle\" id=\"bpMain\">\n    <p class=\"q\">पहले बताइए, आपकी उम्र क्या है?</p>\n    <div class=\"ages\">\n      <button class=\"opt\" id=\"bpO18\" type=\"button\"><i class=\"chk\">✓</i><b>मेरी उम्र 18 साल हो गई है</b><span>पूरी फ़ीस ₹300</span></button>\n      <button class=\"opt\" id=\"bpOU\" type=\"button\"><i class=\"chk\">✓</i><b>मेरी उम्र 18 साल से कम है</b><span>मुझे फ़ीस में 36 रुपये से 288 रुपये तक छूट प्राप्त करना है।</span></button>\n    </div>\n\n    <div class=\"chartwrap\" id=\"bpChartIdle\"></div>\n\n    <div class=\"panel\" id=\"bpP18\">\n      <div class=\"c18\">\n        <div class=\"big\">पूरी फ़ीस ₹300, एक साल के लिए</div>\n        <label class=\"tick\"><input type=\"checkbox\" id=\"bpT18\"><span>मैं घोषणा करता/करती हूँ कि मेरी उम्र 18 साल या उससे अधिक है।</span></label>\n      </div>\n    </div>\n\n    <div class=\"grid3\" id=\"bpPU\">\n      <div class=\"col\">\n        <div class=\"dob\">\n          <div><label for=\"bpDd\">जन्म की तारीख़</label><input id=\"bpDd\" inputmode=\"numeric\" maxlength=\"2\" placeholder=\"07\"></div>\n          <div><label for=\"bpMm\">महीना</label><input id=\"bpMm\" inputmode=\"numeric\" maxlength=\"2\" placeholder=\"03\"></div>\n          <div><label for=\"bpYy\">साल</label><input id=\"bpYy\" inputmode=\"numeric\" maxlength=\"4\" placeholder=\"2012\"></div>\n        </div>\n        <div class=\"res\" id=\"bpRes\"></div>\n        <div class=\"hint\" id=\"bpDobHint\">तीनों बॉक्स भरते ही उम्र और फ़ीस यहीं दिख जाएगी।</div>\n        <div class=\"chartwrap\" id=\"bpChartCol\"></div>\n      </div>\n\n      <div class=\"col consent\">\n        <div class=\"fld\">\n          <div><label for=\"bpNm\">विद्यार्थी का नाम</label><input id=\"bpNm\" autocomplete=\"off\" maxlength=\"80\"></div>\n          <div><label for=\"bpFa\">पिता या अभिभावक का नाम</label><input id=\"bpFa\" autocomplete=\"off\" maxlength=\"80\"></div>\n          <div><label for=\"bpMo\">मोबाइल नंबर</label><input id=\"bpMo\" inputmode=\"numeric\" maxlength=\"10\" autocomplete=\"off\"></div>\n          <div><label for=\"bpAd\">पूरा पता</label><textarea id=\"bpAd\" maxlength=\"200\"></textarea></div>\n        </div>\n        <h3>सहमति पढ़िए</h3>\n        <p>मेरी उम्र 18 साल से कम है और मुझे फ़ीस में छूट चाहिए। इसके लिए मेरे पास जन्म का प्रमाण है और मेरे अभिभावक की सहमति भी है। मैं अभी अभिभावक के साथ सेल्फ़ी खींचने को तैयार हूँ, और मैं मोबाइल या लैपटॉप का कैमरा इस्तेमाल करने की सहमति देता/देती हूँ।</p>\n        <p>मेरे दोनों साक्ष्य तब तक रखे जाएँ, जब तक मैं इस पोर्टल का उपयोग करूँगा/करूँगी। जब मैं इन्हें मिटाने को कहूँगा/कहूँगी, तब मेरे साक्ष्य मिटाए जाएँगे। इसके लिए मैं ACS को WhatsApp (+91-9431210092) या acs.chautham@gmail.com पर लिखूँगा/लिखूँगी। खाता मिटाने पर अपने-आप मिटने की सुविधा अभी नहीं बनी है। किसी विशेष परिस्थिति में ACS के अधिकारी (RM, ZM, HQ) इन फ़ोटो को सिर्फ़ तय अनुमति के रास्ते से देख सकते हैं, और हर बार देखने का रिकॉर्ड रहेगा।</p>\n        <label class=\"tick\"><input type=\"checkbox\" id=\"bpTU\"><span>मैंने सब पढ़ लिया और मैं सहमत हूँ।</span></label>\n      </div>\n\n      <div class=\"col\" id=\"bpCol3\">\n        <div class=\"paper\">\n          <b>भरा हुआ घोषणा-पत्र:</b> अभिभावक चाहें तो डाउनलोड या प्रिंट कर सकते हैं; ज़रूरी नहीं। <b>जन्म का कागज़ नहीं है?</b> इसी पर दोनों के हस्ताक्षर करके दूसरे कैमरे से दिखाइए।\n          <div class=\"row\">\n            <button class=\"btn b-line\" id=\"bpDl\" type=\"button\">📥 डाउनलोड</button>\n            <button class=\"btn b-line\" id=\"bpPr\" type=\"button\">🖨️ प्रिंट</button>\n          </div>\n        </div>\n\n        <button class=\"camb\" id=\"bpCamSelfie\" type=\"button\" disabled><span class=\"n\">1</span><span class=\"t\"><b>📷 फ़ोटो का कैमरा</b><small>अभिभावक के साथ सेल्फ़ी</small></span><img id=\"bpI1\" alt=\"\"></button>\n        <button class=\"camb\" id=\"bpCamDoc\" type=\"button\" disabled><span class=\"n\">2</span><span class=\"t\"><b>📄 दस्तावेज़ का कैमरा</b><small>जन्म का प्रमाण या घोषणा-पत्र</small></span><img id=\"bpI2\" alt=\"\"></button>\n        <div class=\"errl\" id=\"bpErr\"></div><div class=\"hint\" id=\"bpWhyOff\">पहले जन्मतिथि भरिए और सहमति पर टिक लगाइए।</div>\n\n        <div class=\"cam\" id=\"bpCam\">\n          <div class=\"tip\" id=\"bpCamTip\"></div>\n          <div class=\"frame\"><video id=\"bpVid\" autoplay playsinline muted></video><canvas id=\"bpCv\" style=\"display:none\"></canvas><div class=\"guide\"></div><div class=\"ts\" id=\"bpTs\"></div></div>\n          <div class=\"row\">\n            <button class=\"btn b-green\" id=\"bpSnap\" type=\"button\" style=\"flex:1\">📸 खींचो</button>\n            <button class=\"btn b-line\" id=\"bpCloseCam\" type=\"button\">बंद करो</button>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"foot\">\n    <div class=\"sum\">भुगतान की रक़म <b id=\"bpAmt\">₹0</b></div>\n    <button class=\"btn b-blue\" id=\"bpPay\" type=\"button\" disabled>भुगतान करें</button>\n  </div>\n</div>\n\n";

  function open(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var root = document.createElement("div");
      root.id = "acsBp";
      root.setAttribute("data-i18n-skip", "1");   /* पैनल का भाषा-इंजन इस पन्ने को आधा-अनूदित न करे: यह पन्ना अभी सिर्फ़ हिंदी में है */
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-modal", "true");
      root.innerHTML = '<style>' + CSS + '</style>' + HTML + '<div class="toast" id="bpToast"></div>';
      document.body.appendChild(root);
      trDom(root);
      var prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      var $ = function (id) { return root.querySelector("#" + id); };
      var mode = "", age = null, fee = 300, shots = [null, null], stream = null, step = 0, busy = false, tsTimer = null;

      function finish(v) {
        stopCam();
        if (tsTimer) clearInterval(tsTimer);
        document.body.style.overflow = prevOverflow;
        if (root.parentNode) root.parentNode.removeChild(root);
        resolve(v);
      }
      function toast(t) { var e = $("bpToast"); e.textContent = t; e.style.display = "block"; clearTimeout(toast.h); toast.h = setTimeout(function () { e.style.display = "none"; }, 3600); }

      function pick(m) {
        mode = m;
        $("bpMain").classList.remove("idle");
        $("bpO18").classList.toggle("on", m === "18"); $("bpOU").classList.toggle("on", m === "U");
        $("bpP18").classList.toggle("show", m === "18"); $("bpPU").classList.toggle("show", m === "U");
        refresh();
      }
      $("bpO18").onclick = function () { pick("18"); };
      $("bpOU").onclick = function () { pick("U"); };
      $("bpX").onclick = function () { if (!busy) finish(null); };

      function ageOf(d, m, y) {
        var t = new Date(y, m - 1, d);
        if (t.getFullYear() !== y || t.getMonth() !== m - 1 || t.getDate() !== d) return { err: T("यह तारीख़ सही नहीं है। फिर से जाँचिए।") };
        var n = new Date(); if (t > n) return { err: T("जन्मतिथि आने वाले दिन की नहीं हो सकती।") };
        var a = n.getFullYear() - y; if (n.getMonth() < m - 1 || (n.getMonth() === m - 1 && n.getDate() < d)) a--;
        return { age: a };
      }
      function calc() {
        var d = parseInt($("bpDd").value, 10), m = parseInt($("bpMm").value, 10), y = parseInt($("bpYy").value, 10), r = $("bpRes");
        age = null; fee = 300; r.className = "res"; r.innerHTML = ""; $("bpDobHint").style.display = "block";
        if (!(d > 0 && m > 0 && String($("bpYy").value).length === 4 && y > 1900)) return;
        $("bpDobHint").style.display = "none";
        var o = ageOf(d, m, y);
        if (o.err) { r.className = "res bad"; r.textContent = o.err; return; }
        age = o.age;
        if (age < 10) { r.className = "res bad"; r.textContent = T("विद्यार्थी की न्यूनतम उम्र 10 साल है।"); age = null; return; }
        if (age >= 18) { r.className = "res bad"; r.textContent = T("आपकी उम्र ") + age + T(" साल है। छूट 18 से कम उम्र पर मिलती है। ऊपर पहला रास्ता चुनिए, फ़ीस ₹300।"); age = null; return; }
        var cut = 36 * (18 - age); fee = 300 - cut;
        r.className = "res ok";
        r.innerHTML = T('<div class="big">आपकी उम्र ') + age + T(' साल है</div><div class="row"><span>आपकी फ़ीस: <b>₹') + fee + T('</b></span><span>छूट: <b>₹') + cut + '</b></span></div>';
      }
      ["bpDd", "bpMm", "bpYy"].forEach(function (id, i, a) {
        $(id).addEventListener("input", function () {
          this.value = this.value.replace(/[^0-9]/g, "");
          if (this.value.length === this.maxLength && a[i + 1]) $(a[i + 1]).focus();
          calc(); refresh();
        });
      });
      ["bpNm", "bpFa", "bpMo", "bpAd"].forEach(function (id) { $(id).addEventListener("input", function () { if (id === "bpMo") this.value = this.value.replace(/[^0-9]/g, ""); refresh(); }); });
      $("bpT18").onchange = refresh; $("bpTU").onchange = refresh;

      function chartHTML(title) {
        var h = '<h4>' + title + '</h4><div class="cg">';
        for (var a = 10; a <= 17; a++) { var f = 300 - 36 * (18 - a), c = 300 - f; h += '<div class="cp' + (age === a ? ' sel' : '') + '"><div class="a">' + a + T(' साल</div><div class="g">छूट ₹') + c + T('</div><div class="f">फ़ीस ₹') + f + '</div></div>'; }
        return h + '</div>';
      }
      function renderChart() {
        $("bpChartIdle").innerHTML = chartHTML(T("आपकी उम्र जितनी कम, उतनी ज़्यादा छूट। 18 साल की उम्र से पूरी फ़ीस ₹300।"));
        $("bpChartCol").innerHTML = chartHTML(T("उम्र के हिसाब से आपकी छूट"));
      }
      function details() {
        return {
          studentName: $("bpNm").value.trim(), fatherName: $("bpFa").value.trim(),
          mobile: $("bpMo").value.replace(/\D/g, ""), address: $("bpAd").value.trim()
        };
      }
      function detailsOk() {
        var x = details();
        return x.studentName.length >= 2 && x.fatherName.length >= 2 && /^[6-9]\d{9}$/.test(x.mobile) && x.address.length >= 8;
      }
      function detailsMsg() {
        var x = details();
        if (x.studentName.length < 2) return T("विद्यार्थी का नाम भरिए।");
        if (x.fatherName.length < 2) return T("पिता या अभिभावक का नाम भरिए।");
        if (!/^[6-9]\d{9}$/.test(x.mobile)) return T("10 अंकों का सही मोबाइल नंबर भरिए।");
        if (x.address.length < 8) return T("पूरा पता भरिए।");
        return "";
      }
      function refresh() {
        var base = (age !== null) && $("bpTU").checked && detailsOk();
        $("bpCamSelfie").disabled = !base; $("bpCamDoc").disabled = !base;
        $("bpDl").disabled = !(age !== null && detailsOk()); $("bpPr").disabled = $("bpDl").disabled;
        renderChart();
        $("bpWhyOff").style.display = (mode === "U" && !base) ? "block" : "none";
        $("bpErr").textContent = (mode === "U" && age !== null && !detailsOk()) ? detailsMsg() : "";
        var amt = 0, can = false;
        if (mode === "18") { amt = 300; can = $("bpT18").checked; }
        else if (mode === "U") { amt = (age !== null) ? fee : 0; can = base && !!shots[0] && !!shots[1]; }
        $("bpAmt").textContent = "₹" + amt;
        $("bpPay").disabled = !can || busy;
        $("bpPay").textContent = amt ? (T("भुगतान करें ₹") + amt) : T("भुगतान करें");
      }

      var tips = [T("फ़ोटो 1: अभिभावक के साथ सेल्फ़ी। दोनों के चेहरे पीले चौखटे के भीतर रखिए।"), T("फ़ोटो 2: जन्म का प्रमाण (या हस्ताक्षर वाला घोषणा-पत्र)। कागज़ को सीधा पकड़िए, अक्षर साफ़ दिखें।")];
      function stamp() { $("bpTs").textContent = new Date().toLocaleString("hi-IN"); }
      tsTimer = setInterval(function () { if ($("bpCol3").classList.contains("camopen")) stamp(); }, 1000);
      function showStep() {
        $("bpCamTip").textContent = tips[step];
        $("bpCamSelfie").classList.toggle("done", !!shots[0]); $("bpCamDoc").classList.toggle("done", !!shots[1]);
      }
      function stopCam() { if (stream) { try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} stream = null; } var c3 = root.querySelector("#bpCol3"); if (c3) c3.classList.remove("camopen"); }
      function openCamFor(n) {
        step = n;
        if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { toast(T("इस ब्राउज़र में कैमरा नहीं खुल सकता। Chrome में खोलिए।")); return; }
        navigator.mediaDevices.getUserMedia({ video: { facingMode: n === 0 ? "user" : "environment", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }).then(function (s) {
          stream = s; $("bpVid").srcObject = s;
          $("bpCol3").classList.add("camopen"); showStep(); stamp();
        }).catch(function () { toast(T("कैमरा नहीं खुला। ब्राउज़र में कैमरे की अनुमति दीजिए, फिर दोबारा दबाइए।")); });
      }
      $("bpCamSelfie").onclick = function () { openCamFor(0); };
      $("bpCamDoc").onclick = function () { openCamFor(1); };
      $("bpCloseCam").onclick = stopCam;
      $("bpSnap").onclick = function () {
        var v = $("bpVid"), cv = $("bpCv");
        if (!stream || !v.videoWidth || v.videoWidth < 320 || v.videoHeight < 240) { toast(T("कैमरे की तस्वीर अभी तैयार नहीं है। एक सेकंड रुककर फिर दबाइए।")); return; }
        var w = Math.min(960, v.videoWidth), h = Math.round(w * v.videoHeight / v.videoWidth);
        cv.width = w; cv.height = h; var c = cv.getContext("2d"); c.drawImage(v, 0, 0, w, h);
        c.fillStyle = "rgba(0,0,0,.6)"; c.fillRect(0, h - 34, w, 34); c.fillStyle = "#fff"; c.font = "20px sans-serif"; c.fillText(new Date().toLocaleString("hi-IN"), 10, h - 10);
        var q = 0.8, url = cv.toDataURL("image/jpeg", q);
        while (url.length > 820000 && q > 0.35) { q -= 0.1; url = cv.toDataURL("image/jpeg", q); }
        shots[step] = url; $(step ? "bpI2" : "bpI1").src = url;
        stopCam(); showStep(); refresh();
        toast(shots[0] && shots[1] ? T("दोनों फ़ोटो आ गईं। अब भुगतान करें।") : (step ? T("दस्तावेज़ की फ़ोटो आ गई।") : T("सेल्फ़ी आ गई।")));
      };

      /* ---- भरा हुआ घोषणा-पत्र (ऐच्छिक डाउनलोड/प्रिंट) ---- */
      var DC_CSS = '.dc{text-align:center;font-family:"Noto Sans Devanagari","Nirmala UI","Mangal",sans-serif;color:#000;font-size:14.5pt;line-height:1.75}'
        + '.dc-h1{font-size:19pt;font-weight:800;line-height:1.5}.dc-h2{font-size:14pt;line-height:1.5}'
        + '.dc-h3{font-size:25pt;font-weight:800;color:#0B1F3A;line-height:1.5}.dc-h4{font-size:15pt;font-weight:700;line-height:1.6;margin-top:4pt}'
        + '.dc-t{font-size:23pt;font-weight:800;margin-top:8pt;line-height:1.5}.dc-rule{border-top:4px double #000;margin:8pt 0 16pt}'
        + '.dc p{margin:0 0 9pt}.dc .ln{border-bottom:1.5px solid #000;display:inline-block;min-width:210px;padding:0 6px}'
        + '.dc-sig{display:flex;gap:44pt;margin-top:40pt;align-items:flex-start}.dc-sig>div{flex:1;border-top:1.5px solid #000;padding-top:5pt;font-weight:700}'
        + '.dc-f{display:flex;align-items:flex-end;gap:10pt;margin:0 0 6pt;text-align:left}.dc-fl{white-space:nowrap;font-weight:700;min-width:134pt}.dc-fv{flex:1;border-bottom:1.5px solid #000;display:inline-block;min-height:26pt;padding:0 6px}'
        + '.dc-mob{display:flex;align-items:flex-end;gap:6pt;font-weight:700;margin-top:14pt;white-space:nowrap}.dc-mob .dc-fv{flex:1}';
      function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
      function sheetHTML() {
        var x = details(), dob = $("bpDd").value + "/" + $("bpMm").value + "/" + $("bpYy").value;
        return '<div class="dc">'
          + '<div class="dc-h1">फ़्रीडम फाइटर गंगाधर प्रसाद मेमोरियल ट्रस्ट</div><div class="dc-h2">के द्वारा संचालित</div>'
          + '<div class="dc-h3">Applied Computer School®</div>'
          + '<div class="dc-h4">ACSLearn.com पोर्टल पर उम्र के अनुसार फ़ीस में छूट प्राप्त करने हेतु</div>'
          + '<div class="dc-t">अभिभावक का स्व-घोषणा पत्र</div><div class="dc-rule"></div>'
          + '<div class="dc-f"><span class="dc-fl">अभिभावक का नाम:</span><span class="dc-fv">' + esc(x.fatherName) + '</span></div>'
          + '<div class="dc-f"><span class="dc-fl">विद्यार्थी का नाम:</span><span class="dc-fv">' + esc(x.studentName) + '</span></div>'
          + '<div class="dc-f"><span class="dc-fl">पूरा पता:</span><span class="dc-fv">' + esc(x.address) + '</span></div>'
          + '<p style="margin-top:10pt">मैं विद्यार्थी का अभिभावक हूँ।</p>'
          + '<p>मैं घोषणा करता/करती हूँ कि विद्यार्थी की जन्मतिथि <b>' + esc(dob) + '</b> है और आज उसकी उम्र <b>' + esc(age) + '</b> साल है।</p>'
          + '<p>मैं ACSLearn.com पोर्टल पर गोल्डन बैज की फ़ीस में उम्र के अनुसार छूट के लिए अपनी सहमति देता/देती हूँ, और भुगतान के समय विद्यार्थी के साथ कैमरे में आने की भी।</p>'
          + '<p>मैं जानता/जानती हूँ कि ग़लत जानकारी मिलने पर छूट रद्द हो सकती है।</p>'
          + '<p>मैं मानता/मानती हूँ कि यह ब्योरा और दोनों फ़ोटो सुरक्षित रखे जाएँगे। इन्हें सिर्फ़ ज़रूरत पड़ने पर, अनुमति की तय प्रक्रिया से, ACS के अधिकृत अधिकारी देख सकेंगे। खाता मिटाने पर ये मिटा दिए जाएँगे।</p>'
          + '<p style="margin-top:12pt">तारीख़: <span class="ln" style="min-width:150px"></span> &nbsp;&nbsp; जगह: <span class="ln" style="min-width:190px"></span></p>'
          + '<div class="dc-sig"><div>अभिभावक के हस्ताक्षर<span class="dc-mob">मोबाइल नंबर: <span class="dc-fv" style="min-width:120px">' + esc(x.mobile) + '</span></span></div><div>विद्यार्थी के हस्ताक्षर</div></div>'
          + '</div>';
      }
      function pageHTML(auto) {
        return '<!DOCTYPE html><html lang="hi"><head><meta charset="utf-8"><title>आयु की घोषणा</title><style>body{margin:0;padding:14mm}' + DC_CSS + '@page{size:A4;margin:0}</style></head><body>' + sheetHTML() + (auto ? '<script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script>' : '') + '</body></html>';
      }
      $("bpDl").onclick = function () {
        var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([pageHTML(false)], { type: "text/html" }));
        a.download = "ACS-aayu-ghoshna.html"; document.body.appendChild(a); a.click(); a.remove();
        toast(T("घोषणा-पत्र उतर गया। चाहें तो खोलकर प्रिंट कीजिए।"));
      };
      $("bpPr").onclick = function () {
        var w = window.open("", "_blank"); if (!w) { toast(T("प्रिंट की खिड़की नहीं खुली। पॉप-अप की अनुमति दीजिए।")); return; }
        w.document.open(); w.document.write(pageHTML(true)); w.document.close();
      };

      /* ---- भुगतान दबाया ---- */
      $("bpPay").onclick = function () {
        if (mode === "18") { finish({ adult: true }); return; }
        if (mode !== "U" || !shots[0] || !shots[1] || age === null) return;
        if (!opts.submit) { toast(T("सेवा अभी तैयार नहीं है।")); return; }
        busy = true; refresh(); $("bpPay").textContent = T("फ़ोटो भेजी जा रही हैं…");
        var x = details(), p = ageOf(parseInt($("bpDd").value, 10), parseInt($("bpMm").value, 10), parseInt($("bpYy").value, 10));
        Promise.resolve(opts.submit({
          d: parseInt($("bpDd").value, 10), m: parseInt($("bpMm").value, 10), y: parseInt($("bpYy").value, 10),
          consent: true, studentName: x.studentName, fatherName: x.fatherName, mobile: x.mobile, address: x.address,
          selfie: shots[0], doc: shots[1]
        })).then(function () { busy = false; finish({ adult: false, age: p.age, fee: fee }); })
          .catch(function (e) {
            busy = false; refresh();
            $("bpErr").textContent = (e && e.message) ? String(e.message) : T("नहीं हो पाया। फिर कोशिश कीजिए।");
            toast(T("फ़ोटो जमा नहीं हो सकीं। ऊपर का संदेश देखिए।"));
          });
      };
      renderChart(); refresh();
    });
  }
  window.ACS_BADGE_POPUP = { open: open, version: "1.0" };
})();
