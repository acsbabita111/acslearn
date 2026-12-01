#!/usr/bin/env node
/* ============================================================================
   sudhar_dmt_pramanpatra_note.js v1.0 · 01-Dec-2026
   Founder: "सब बीमारी को खतम करना है"।
   होल: डिजिटल मित्र के कोर्स-घर पर प्रमाणपत्र के नमूने में पंक्ति थी
        "नोट: इन्होंने अभी तक प्रैक्टिकल (practical) नहीं किया है। यह online पढ़ाई का प्रमाणपत्र है।"
        Founder का 17-Nov नियम: यह पंक्ति किसी भी प्रमाणपत्र पर नहीं।
   यह script live कोर्स-घर (courses/hi/digital-mitra-basic/index.html) में सिर्फ़ यही एक पंक्ति बदलता है,
   ठीक वैसे जैसे generator v2.4.2-dmt बनाता है:
     "नोट: यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।"
   क्यों script, पूरा release-build क्यों नहीं: release-build के लिए Founder की मुहर चाहिए (sudhar_dmt_ek_rasta.js
   वाला ही रास्ता)। सबूत: preview-build और यह पन्ना, robots वाली एक पंक्ति छोड़कर, बाइट-बराबर।
   चलाना (repo-रूट से):  node generator/sudhar_dmt_pramanpatra_note.js          (सिर्फ़ गिनती, कुछ नहीं बदलता)
                         node generator/sudhar_dmt_pramanpatra_note.js --write  (बदलता है)
   दोबारा चलाने पर: "पहले से ठीक"।
   ============================================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const FILE = path.join(__dirname, "..", "courses", "hi", "digital-mitra-basic", "index.html");
const WRITE = process.argv.includes("--write");
const OLD = "नोट: इन्होंने अभी तक प्रैक्टिकल (practical) नहीं किया है। यह online पढ़ाई का प्रमाणपत्र है।";
const NEW = "नोट: यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।";
let s = fs.readFileSync(FILE, "utf8");
const nOld = s.split(OLD).length - 1, nNew = s.split(NEW).length - 1;
if (nOld === 0 && nNew === 1 && s.indexOf("अभी तक प्रैक्टिकल") < 0) { console.log("✅ पहले से ठीक: बदली फ़ाइलें 0"); process.exit(0); }
if (!(nOld === 1 && nNew === 0)) { console.error("❌ अनपेक्षित हालत (पुरानी पंक्ति " + nOld + " · नई " + nNew + "); कुछ नहीं बदला"); process.exit(1); }
s = s.replace(OLD, NEW);
if (s.indexOf("अभी तक प्रैक्टिकल") >= 0) { console.error("❌ बदलने के बाद भी पुरानी बात बची; कुछ नहीं बदला"); process.exit(1); }
if (WRITE) { fs.writeFileSync(FILE, s); console.log("✅ बदली फ़ाइलें: 1 (courses/hi/digital-mitra-basic/index.html)"); }
else console.log("ℹ️ बदलनी है: 1 फ़ाइल (चलाओ --write के साथ)");
