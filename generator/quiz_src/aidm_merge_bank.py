# -*- coding: utf-8 -*-
"""aidm_merge_bank.py v1.0 (02-Dec-2026) — 150 aidm MD → functions/aidm_bank.js (server-निजी, wld/dmt जैसा रूप)
   स्रोत: generator/data/aidm_lessons_md/aidm-001.md … aidm-150.md का "## छोटा टेस्ट: 5 प्रश्न" खंड
          + generator/data/aidm_path_suchi.js (पाठ का खंड = ch)।
   चलाना: python3 -I generator/quiz_src/aidm_merge_bank.py <repo-root> <output-path>
   ⚠️ output GitHub पर कभी नहीं — office-laptop functions/ में; deploy से पहले।
   जाँच (कुछ भी गड़बड़ = रुके, कुछ नहीं लिखे): 150 पाठ × ठीक 5 प्रश्न = 750 · हर प्रश्न में (क)(ख)(ग)(घ) क्रम से ठीक 4 विकल्प,
   कोई ख़ाली नहीं, दोहराव नहीं · उत्तर-पंक्ति "**उत्तर: (X)।**" · id अनोखा · अकेला-सबसे-लंबा-सही ≤ 40% (लंबाई-पक्षपात पहरा)।"""
import json, os, re, subprocess, sys

root = sys.argv[1] if len(sys.argv) > 1 else "."
out = sys.argv[2] if len(sys.argv) > 2 else "aidm_bank.js"
L = "कखगघ"

def stop(m):
    print("[STOP] " + m); sys.exit(1)

# पाठ → खंड (aidm_path_suchi.js एकमात्र घर)
js = subprocess.run(["node", "-e", "const P=require(process.argv[1]);console.log(JSON.stringify(P.LESSONS.map(l=>[l.n,l.k])))",
                     os.path.join(root, "generator", "data", "aidm_path_suchi.js")], capture_output=True, text=True)
if js.returncode != 0: stop("aidm_path_suchi.js पढ़ी नहीं गई: " + js.stderr.strip())
KH = {n: k for n, k in json.loads(js.stdout)}
if len(KH) != 150: stop("पाठ-सूची में 150 पाठ चाहिए, मिले %d" % len(KH))

md_dir = os.path.join(root, "generator", "data", "aidm_lessons_md")
bank, seen, EMPH = [], set(), []
qid_of = lambda n, num: "aidm-%03d-%s" % (n, num)
for n in range(1, 151):
    p = os.path.join(md_dir, "aidm-%03d.md" % n)
    if not os.path.exists(p): stop("नहीं मिला: " + p)
    t = open(p, encoding="utf-8").read().replace("\r\n", "\n")
    i = t.find("\n## छोटा टेस्ट: 5 प्रश्न\n")
    if i < 0: stop("aidm-%03d: \"## छोटा टेस्ट: 5 प्रश्न\" खंड नहीं" % n)
    sec = t[i:]
    j = sec.find("\n## ", 5)
    if j > 0: sec = sec[:j]
    qs = re.findall(r"\*\*प्र-(\d)\.\*\* (.+)\n(.+)\n\*\*उत्तर: \(([कखगघ])\)।\*\*", sec)
    if [int(q[0]) for q in qs] != [1, 2, 3, 4, 5]: stop("aidm-%03d: प्रश्न 1-5 क्रम से नहीं मिले (%d)" % (n, len(qs)))
    for num, qt, ol, ans in qs:
        parts = re.split(r"\(([कखगघ])\) ", ol.strip())
        if parts[0].strip() != "" or len(parts) != 9 or [parts[k] for k in (1, 3, 5, 7)] != list(L):
            stop("aidm-%03d प्र-%s: विकल्प (क)(ख)(ग)(घ) क्रम से ठीक 4 नहीं" % (n, num))
        opts = [parts[k].strip() for k in (2, 4, 6, 8)]
        if any(not o for o in opts) or len(set(opts)) != 4: stop("aidm-%03d प्र-%s: ख़ाली या दोहरा विकल्प" % (n, num))
        qt = qt.strip()
        # पाठ-पन्ने पर **शब्द** मोटा छपता है (ज़ोर); परीक्षा सादा पाठ दिखाती है, इसलिए ज़ोर ‘शब्द’ के रूप में (095 प्र-4, 130 प्र-1)
        qt, k = re.subn(r"\*\*([^*]+)\*\*", "\u2018\\1\u2019", qt); EMPH.append(qid_of(n, num)) if k else None
        if not qt or "**" in qt or any("**" in o for o in opts): stop("aidm-%03d प्र-%s: प्रश्न ख़ाली या बचा markdown" % (n, num))
        qid = "aidm-%03d-%s" % (n, num)
        if qid in seen: stop("दोहरा id " + qid)
        seen.add(qid)
        bank.append({"id": qid, "ch": KH[n], "t": qt, "o": opts, "a": L.index(ans)})

if len(bank) != 750: stop("750 प्रश्न चाहिए, बने %d" % len(bank))
longest = sum(1 for q in bank if sorted(range(4), key=lambda k: -len(q["o"][k]))[0] == q["a"]
              and len(q["o"][q["a"]]) > max(len(q["o"][k]) for k in range(4) if k != q["a"]))
pct = 100.0 * longest / len(bank)
dist = [sum(1 for q in bank if q["a"] == k) for k in range(4)]
if pct > 40: stop("लंबाई-पक्षपात: अकेला-सबसे-लंबा सही %.1f%% (40%% से ज़्यादा)" % pct)

hdr = ("/* aidm_bank.js — ACS एआई डिजिटल मास्टर (PJ017) server-निजी प्रश्न-बैंक · v1.0 · 02-Dec-2026\n"
       "   %d प्रश्न = 150 पाठ × 5 · ch = खंड (1-13) · मशीन-निकासी generator/data/aidm_lessons_md से\n"
       "   रूप: [{id, ch, t, o:[4], a:0-3}] — dmt/wld/msh जैसा · GitHub पर कभी नहीं (office-निजी)\n"
       "   हाथ से सुधार नहीं — स्रोत MD सुधारो, फिर generator/quiz_src/aidm_merge_bank.py चलाओ\n"
       "   परीक्षा: startCourseExam हर बार इस बैंक से 120 बेतरतीब चुने (pass 60%%, 10 चांस) */\n\"use strict\";\n") % len(bank)
body = "const AIDM_BANK = " + json.dumps(bank, ensure_ascii=False) + ";\n" \
       "/* export = सीधा array (index.js का BANKS_BY_COURSE bankArr.map चलाता है) + .BANK/.AIDM_BANK props */\n" \
       "module.exports = AIDM_BANK; module.exports.BANK = AIDM_BANK; module.exports.AIDM_BANK = AIDM_BANK;\n"
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
open(out, "w", encoding="utf-8", newline="\n").write(hdr + body)
print("ज़ोर-शब्द (**…** → ‘…’): " + (", ".join(EMPH) or "कोई नहीं"))
print("aidm_bank.js: %d प्रश्न, 150 पाठ, उत्तर-बँटवारा क%d/ख%d/ग%d/घ%d, अकेला-सबसे-लंबा-सही %.1f%%, %d KB → %s"
      % (len(bank), dist[0], dist[1], dist[2], dist[3], pct, len(hdr + body) // 1024, out))
