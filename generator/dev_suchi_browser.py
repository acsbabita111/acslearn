#!/usr/bin/env python3
# dev_suchi_browser.py v2.1 : 29-Nov-2026 : रजिस्ट्रेशन के चार डिब्बे «सेवा या वस्तु» की असली browser में जाँच (B01-B12)
# चलाना:  python3 generator/dev_suchi_browser.py [chrome का पता]      (repo-root से; अपना छोटा server ख़ुद चलाता है)
# चाहिए: playwright (python) और chromium/chrome। Firebase की जगह नक़ली टुकड़ा (कोई असली बुलावा नहीं)।
# B01 शिक्षक: तीसरे चरण में चार डिब्बे, सूची आई, कोई JS ग़लती नहीं
# B02 खोज से चुनना: छिपा मान "S4.1;ds=U…" बनता है; चिप दिखती है; हटाने पर मान ख़ाली (बेचना ज़रूरी)
# B03 नया नाम: "+नाम" मान में; एक डिब्बे में दूसरा नया नाम रुकता है
# B04 सेक्टर: ऊपर का «सेक्टर» खाना बदलने पर डिब्बों की सूची उसी सेक्टर की
# B05 18 से कम (Learner): ख़रीदने वाले दो डिब्बे नहीं दिखते
# B06 English पैनल: चारों डिब्बों में कोई देवनागरी नहीं (आवेदक का लिखा नाम छोड़कर)
# B07 फ़ोन (360px): कोई अक्षर 16px से छोटा नहीं, पन्ना बग़ल में नहीं खिसकता
# B09 कन्नड़ और बांग्ला पैनल: डिब्बों के वाक्यों में न देवनागरी, न English शब्द
# B08 मान के नियम browser में भी वही (validate)
# B10 दूसरे नाम से खोज: वही पुराना नंबर, साथ में «दूसरा नाम» पंक्ति (हिंदी और English पैनल)
# B11 नया नंबर (952 के बाद, पन्ना बाक़ी) खोज में मिलता है, उस पर परिचय-कड़ी नहीं
# B12 कन्नड़ और बांग्ला पैनल: अपनी लिपि में लिखा नया नाम जुड़ता है (ऑडिट F2)
import sys, os, re, json, asyncio, subprocess, time, socket
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CHROME = sys.argv[1] if len(sys.argv) > 1 else None
OUTDIR = os.environ.get("SUCHI_SHOTS", "")
DEV = re.compile(r"[ऀ-ॿ]")
STUB = ("window.firebase={apps:[1],initializeApp:function(){return {}},app:function(){return {}},"
        "functions:function(){return {httpsCallable:function(){return function(){return Promise.reject(new Error('test'))}}}}};")
res = []
def ck(name, ok, extra=""):
    res.append(ok); print(("✅ " if ok else "❌ ") + name + ("" if ok or not extra else "\n     " + str(extra)[:600]))

def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

async def open_join(b, lang=None, width=360):
    ctx = await b.new_context(viewport={"width": width, "height": 780}, device_scale_factor=2)
    if lang: await ctx.add_init_script("try{localStorage.setItem('acs_dash_lang','%s')}catch(e){}" % lang)
    pg = await ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.route(re.compile(r".*gstatic\.com/firebasejs/.*"), lambda r: r.fulfill(status=200, content_type="application/javascript", body=STUB))
    await pg.route(re.compile(r"^https?://(?!127\.0\.0\.1).*"), lambda r: r.abort())
    await pg.goto(BASE + "/join.html", wait_until="load")
    await pg.wait_for_function("window.ACS_SUCHI4 && window.ACS_ROLES")
    return ctx, pg, errs

async def to_step3(pg, role, dob=None):
    await pg.evaluate("""([role,dob])=>{ if(dob){ var d=document.getElementById('dob'); d.value=dob; d.dispatchEvent(new Event('input')); d.dispatchEvent(new Event('change')); }
      var s=document.getElementById('roleSel'); if(![].some.call(s.options,o=>o.value===role)){ var o=document.createElement('option'); o.value=role; s.appendChild(o);} s.value=role;
      document.getElementById('back3Btn').click(); }""", [role, dob])
    await pg.wait_for_selector(".s4-box", timeout=15000)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME) if CHROME else await p.chromium.launch()
        # ---- शिक्षक (बेचना ज़रूरी) ----
        ctx, pg, errs = await open_join(b)
        await to_step3(pg, "teacher")
        n = await pg.eval_on_selector_all(".s4-box", "els=>els.filter(e=>e.offsetParent!==null).length")
        ck("B01 शिक्षक: चार डिब्बे दिखे, सूची आई, कोई JS ग़लती नहीं", n == 4 and not errs, "boxes=%s errs=%s" % (n, errs))
        H = '[data-fid="suchi4"]'
        await pg.fill('.s4-box[data-box="ds"] .s4-q', "मिस्त्री")
        await pg.wait_for_selector('.s4-box[data-box="ds"] .s4-it')
        first = await pg.get_attribute('.s4-box[data-box="ds"] .s4-it', "data-c")
        await pg.click('.s4-box[data-box="ds"] .s4-it')
        v1 = await pg.eval_on_selector(H, "e=>e.value")
        chip = await pg.eval_on_selector('.s4-box[data-box="ds"] .s4-chips', "e=>e.innerText")
        if OUTDIR:
            await pg.fill('.s4-box[data-box="dv"] .s4-q', "बांस")
            await pg.wait_for_selector('.s4-box[data-box="dv"] .s4-it')
            el = await pg.query_selector('#s4Row_suchi4'); await el.scroll_into_view_if_needed()
            await el.screenshot(path=os.path.join(OUTDIR, "suchi4-hi-phone.png"))
            await pg.fill('.s4-box[data-box="dv"] .s4-q', "")
        await pg.click('.s4-box[data-box="ds"] .s4-chips button')
        v2 = await pg.eval_on_selector(H, "e=>e.value")
        ck("B02 खोजकर चुना: मान \"S4.1;ds=" + str(first) + ";…\"; चिप दिखी; हटाने पर मान ख़ाली", bool(re.match(r"^S4\.1;ds=" + re.escape(first or "x") + r";dv=;ls=;lv=$", v1 or "")) and len(chip.strip()) > 0 and v2 == "", "v1=%r chip=%r v2=%r" % (v1, chip, v2))
        await pg.fill('.s4-box[data-box="dv"] .s4-nn', "मोबाइल कवर (Mobile Cover)")
        await pg.click('.s4-box[data-box="dv"] .s4-add')
        v3 = await pg.eval_on_selector(H, "e=>e.value")
        await pg.fill('.s4-box[data-box="dv"] .s4-nn', "दूसरा नाम")
        await pg.click('.s4-box[data-box="dv"] .s4-add')
        v4 = await pg.eval_on_selector(H, "e=>e.value")
        err4 = await pg.eval_on_selector('.s4-box[data-box="dv"] .s4-err', "e=>e.innerText")
        # फ़ॉर्म का पुराना नियम (v1.5): हर text-खाने का Roman हिस्सा CAPITAL; इसलिए तुलना बड़े अक्षरों में
        ck("B03 नया नाम मान में \"+…\"; एक डिब्बे में दूसरा नया नाम रुका", (v3 or "").upper() == "S4.1;DS=;DV=+मोबाइल कवर (MOBILE COVER);LS=;LV=" and v4 == v3 and len(err4) > 0, "v3=%r v4=%r err=%r" % (v3, v4, err4))
        await pg.fill('.s4-box[data-box="ds"] .s4-q', "")   # खोज ख़ाली: अब सूची सिर्फ़ सेक्टर से
        await pg.select_option('[data-fid="sector"]', "8")
        await pg.dispatch_event('[data-fid="sector"]', "change")
        sel = await pg.eval_on_selector('.s4-box[data-box="ds"] .s4-s', "e=>e.value")
        cs = await pg.eval_on_selector_all('.s4-box[data-box="ds"] .s4-it', "els=>els.map(e=>e.getAttribute('data-c'))")
        mg = await pg.evaluate("(cs)=>{ var by={}; ACS_SUCHI.c.forEach(r=>by[r[0]]=r[3]); return cs.map(c=>by[c]); }", cs)
        ck("B04 सेक्टर बदला (परिवहन): सेवा-डिब्बे की सूची उसी सेक्टर की", sel == "8" and len(mg) > 0 and all(m == 8 for m in mg), "sel=%s mg=%s" % (sel, mg[:8]))
        small = await pg.evaluate("""()=>{ var out=[]; document.querySelectorAll('#s4Row_suchi4 *').forEach(e=>{ if(!e.offsetParent) return; var t=[].some.call(e.childNodes,n=>n.nodeType===3&&n.nodeValue.trim()); if(!t && !/^(INPUT|SELECT|BUTTON)$/.test(e.tagName)) return; var f=parseFloat(getComputedStyle(e).fontSize); if(f<16) out.push(e.tagName+':'+f+':'+(e.innerText||e.placeholder||'').slice(0,20)); }); return out; }""")
        over = await pg.evaluate("()=>document.documentElement.scrollWidth - window.innerWidth")
        ck("B07 फ़ोन (360px): कोई अक्षर 16px से छोटा नहीं, पन्ना बग़ल में नहीं खिसकता", not small and over <= 1, "small=%s over=%s" % (small[:6], over))
        vv = await pg.evaluate("""()=>{ var S=ACS_SUCHI4, D=ACS_SUCHI, sv=D.c.find(r=>r[4]==='S')[0], vv=D.c.find(r=>r[4]==='V')[0];
          return [S.validate('S4.1;ds='+sv+';dv=;ls=;lv=',D,{need:true}).ok, S.validate('S4.1;ds='+vv+';dv=;ls=;lv=',D,{}).ok, S.validate('',D,{need:true}).ok, S.validate('S4.1;ds='+sv+';dv=;ls='+sv+';lv=',D,{minor:true}).ok]; }""")
        ck("B08 मान के नियम browser में भी वही", vv == [True, False, False, False], vv)
        await pg.select_option('.s4-box[data-box="dv"] .s4-s', "")   # B04 ने सेक्टर 8 लगाया था: सब सेक्टर
        AL = await pg.evaluate("""()=>{ var D=ACS_SUCHI, t={}; D.c.forEach(r=>t[r[0]]=r[4]); var a=D.a.find(x=>t[x[2]]==='V'||t[x[2]]==='D'); return a; }""")   # data से: पहला दूसरा नाम जिसका नंबर वस्तु-डिब्बे में बैठे
        await pg.fill('.s4-box[data-box="dv"] .s4-q', AL[0])
        await pg.wait_for_selector('.s4-box[data-box="dv"] .s4-it[data-c="%s"]' % AL[2])
        al = await pg.eval_on_selector('.s4-box[data-box="dv"] .s4-it[data-c="%s"]' % AL[2], "e=>e.innerText")
        ck("B10 दूसरे नाम («" + AL[0] + "») से खोजा: वही पुराना नंबर " + AL[2] + " मिला, «दूसरा नाम» पंक्ति के साथ", "दूसरा नाम" in (al or "") and AL[2] in (al or ""), al)
        await pg.fill('.s4-box[data-box="dv"] .s4-q', "लहसुन")
        await pg.wait_for_selector('.s4-box[data-box="dv"] .s4-it[data-c="U0953"]')
        nx = await pg.evaluate("""()=>{ var b=document.querySelector('.s4-box[data-box="dv"] .s4-it[data-c="U0953"]'), n=b.nextElementSibling; return [b.innerText, !!(n && n.querySelector && n.querySelector('a'))]; }""")
        ck("B11 नया नंबर U0953 (पन्ना बाक़ी) खोज में मिला, उस पर परिचय-कड़ी नहीं", "U0953" in nx[0] and not nx[1], nx)
        await ctx.close()
        # ---- 18 से कम (Learner) ----
        ctx, pg, errs = await open_join(b)
        await to_step3(pg, "learner", "2014-05-05")
        vis = await pg.evaluate("()=>['ds','dv','ls','lv'].map(k=>{ var e=document.querySelector('.s4-box[data-box=\"'+k+'\"]'); return !!(e && e.offsetParent!==null); })")
        note = await pg.evaluate("()=>{ var e=document.querySelector('.s4-minor'); return !!(e && e.offsetParent!==null); }")
        ck("B05 18 से कम: ख़रीदने वाले दो डिब्बे नहीं दिखते, सूचना दिखती है", vis == [True, True, False, False] and note and not errs, "vis=%s note=%s errs=%s" % (vis, note, errs))
        await ctx.close()
        # ---- English पैनल ----
        ctx, pg, errs = await open_join(b, "en")
        await to_step3(pg, "teacher")
        await pg.fill('.s4-box[data-box="ds"] .s4-q', "mason")
        await pg.wait_for_selector('.s4-box[data-box="ds"] .s4-it')
        await pg.click('.s4-box[data-box="ds"] .s4-it')
        await pg.wait_for_timeout(600)
        txt = await pg.eval_on_selector("#s4Row_suchi4", "e=>e.innerText")
        ph = await pg.eval_on_selector_all("#s4Row_suchi4 input, #s4Row_suchi4 select option", "els=>els.map(e=>e.placeholder||e.text||'').join(' | ')")
        left = sorted(set(re.findall(r"[ऀ-ॿ][ऀ-ॿ\s]*", txt + " " + ph)))
        if OUTDIR:
            el = await pg.query_selector('#s4Row_suchi4'); await el.scroll_into_view_if_needed()
            await el.screenshot(path=os.path.join(OUTDIR, "suchi4-en-phone.png"))
        ck("B06 English पैनल: चारों डिब्बों में देवनागरी नहीं", not left and not errs, "बचा: %s errs=%s" % (left[:10], errs))
        AL = await pg.evaluate("""()=>{ var D=ACS_SUCHI, t={}; D.c.forEach(r=>t[r[0]]=r[4]); var a=D.a.find(x=>t[x[2]]==='V'||t[x[2]]==='D'); return a; }""")
        await pg.fill('.s4-box[data-box="dv"] .s4-q', AL[1])
        await pg.wait_for_selector('.s4-box[data-box="dv"] .s4-it[data-c="%s"]' % AL[2])
        await pg.wait_for_timeout(600)
        al = await pg.eval_on_selector('.s4-box[data-box="dv"] .s4-it[data-c="%s"]' % AL[2], "e=>e.innerText")
        ck("B10ख English पैनल: दूसरे नाम से खोज में «Other name» पंक्ति, कोई देवनागरी नहीं", "Other name" in (al or "") and not DEV.search(al or ""), al)
        await ctx.close()
        # ---- कन्नड़ और बांग्ला पैनल (डिब्बों के अपने वाक्य; उद्यम के नाम नहीं) ----
        bad = {}; native = {}
        NATIVE = {"kn": "ಮೊಬೈಲ್ ಕವರ್", "bn": "মোবাইল কভার"}
        for L in ("kn", "bn"):
            ctx, pg, errs = await open_join(b, L)
            await to_step3(pg, "teacher")
            await pg.wait_for_timeout(600)
            txt = await pg.eval_on_selector("#s4Row_suchi4", "e=>e.innerText")
            ph = await pg.eval_on_selector_all("#s4Row_suchi4 input, #s4Row_suchi4 select option, #s4Row_suchi4 button", "els=>els.map(e=>e.placeholder||e.text||e.getAttribute('aria-label')||'').join(' | ')")
            # बांग्ला का अपना पूर्ण-विराम "।" भी इसी खंड में है (lib_panel_langs.js का dandaOwn): उसे देवनागरी नहीं गिनते
            dev = r"[\u0900-\u0963\u0966-\u097F]+" if L == "bn" else r"[\u0900-\u097F]+"
            left = sorted(set(re.findall(dev + r"|[A-Za-z]{2,}", txt + " " + ph)))
            if left or errs: bad[L] = (left[:12], errs)
            await pg.fill('.s4-box[data-box="ds"] .s4-nn', NATIVE[L])
            await pg.click('.s4-box[data-box="ds"] .s4-add')
            hv = await pg.eval_on_selector('[data-fid="suchi4"]', "e=>e.value")
            er = await pg.eval_on_selector('.s4-box[data-box="ds"] .s4-err', "e=>e.innerText")
            native[L] = (hv == "S4.1;ds=+" + NATIVE[L] + ";dv=;ls=;lv=" and not er.strip(), hv, er)
            await ctx.close()
        ck("B09 कन्नड़ और बांग्ला पैनल: डिब्बों के वाक्यों में न देवनागरी, न English शब्द", not bad, bad)
        ck("B12 कन्नड़ और बांग्ला पैनल: अपनी लिपि में लिखा नया नाम मान में जुड़ा", all(x[0] for x in native.values()) and len(native) == 2, native)
        await b.close()

PORT = free_port(); BASE = "http://127.0.0.1:%d" % PORT
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try: socket.create_connection(("127.0.0.1", PORT), 0.2).close(); break
        except OSError: time.sleep(0.1)
    asyncio.run(main())
finally:
    srv.terminate()
ok = all(res) and len(res) == 13
print(("🏁" if ok else "⛔") + " dev_suchi_browser v2.1: %d/%d पास" % (sum(res), len(res)))
sys.exit(0 if ok else 1)
