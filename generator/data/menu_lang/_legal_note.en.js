/* ============================================================
   menu_lang/_legal_note.en.js v1.0 (परत-3, 16-Dec-2026) : Refund, Privacy, Terms के English पन्नों की साझा सूचना
   Founder (16-Dec-2026): हिंदी के अलावा कोई भाषा का पन्ना हिंदी पर आए, तो English पर डायवर्ट।
   ChatGPT ऑडिट (16-Dec-2026): कानूनी अर्थ की जाँच के बिना मशीन-अनुवाद को अंतिम नीति घोषित न करें।
   इसलिए हर English नीति-पन्ने के शीर्षक के ठीक नीचे साफ़ सूचना: यह हिंदी मूल का अनुवाद है (AI की मदद से,
   टीम की जाँच बाक़ी); दोनों में फ़र्क़ हो तो हिंदी मूल मान्य; हिंदी मूल की कड़ी।
   यंत्र: generator/build_menu_lang.js (अनुवाद-फ़ाइल का INJECT)। इस सूचना में देवनागरी नहीं (यंत्र की जाँच)।
   ============================================================ */
"use strict";
module.exports = function legalNote(hiHref, firstLead) {
  return function () {
    return {
      at: '<p class="lg-lead">' + firstLead + "</p>",
      html: '<div class="lg-warn" role="note" data-acs-legal-note="1">' +
        "<p>This page is an English translation of the Hindi original.</p>" +
        "<p>The translation was made with AI help. Our team has not yet checked it.</p>" +
        "<p>If the English and Hindi texts differ, the Hindi original applies.</p>" +
        '<p><a href="' + hiHref + '" hreflang="hi">Read the Hindi original</a></p>' +
        "</div>"
    };
  };
};
