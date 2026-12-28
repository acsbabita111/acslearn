# -*- coding: utf-8 -*-
# generator/build_learner_consent_lang.py v3.8 (परत-4)
# v3.8 (24-Dec-2026, चीनी पैनल): zh की तालिका पैनल के शब्दों से; "26 जनवरी 2027 तक मुफ़्त" की पंक्ति का अनुवाद अब तालिका JAN26 में (पहले सिर्फ़ बने पन्नों में था)।
# v3.7 (16-Dec-2026, फ़ीस-नियम v1.1; संस्करण 1.3 ही): नियम 3 और नियम 4 (उद्यमी) से "950" हटा ("उद्यमों की सूची"); नियम 6 में
#   "सिर्फ़ 24-प्रश्न वाली वॉर्म-अप झलक बिना रजिस्ट्रेशन"। अनुवाद consent_learner_strings.py के _MUFT11 में (जोड़े ठीक एक बार मिलें)।
# v3.6 (09-Dec-2026, नेपाली पैनल): ne जुड़ी (font Noto Sans Devanagari)। नेपाली देवनागरी में लिखी जाती है, इसलिए "देवनागरी बची?" की जगह
#   हिंदी-पहचान की जाँच (lib_apt_langs.js की hindiMark, HINDI_MARKS.ne: एक चीज़ = एक जगह); LANGS['ne'] पूरी तालिका (X_HI, X_EG समेत); बाक़ी 20 पन्ने अक्षर-अक्षर वही।
# v3.5 (09-Dec-2026, पंजाबी पैनल): pa जुड़ी (font Noto Sans Gurmukhi; पूर्ण-विराम "।" गुरमुखी का अपना: DANDA में पहले से); LANGS['pa'] पूरी तालिका (X_HI, X_EG समेत); बाक़ी 19 पन्ने अक्षर-अक्षर वही।
# v3.4 (09-Dec-2026, असमिया पैनल): as जुड़ी (font Noto Sans Bengali; पूर्ण-विराम "।" असमिया का अपना: DANDA में पहले से); LANGS['as'] पूरी तालिका (X_HI, X_EG समेत); बाक़ी 18 पन्ने अक्षर-अक्षर वही।
# v3.3 (09-Dec-2026, मलयालम पैनल): ml जुड़ी (font Noto Sans Malayalam; पूर्ण-विराम "."); LANGS['ml'] पूरी तालिका (X_HI, X_EG समेत); बाक़ी 17 पन्ने अक्षर-अक्षर वही।
# v3.2 (09-Dec-2026, तेलुगु पैनल): te की नई पूरी तालिका (consent_learner_strings.py के अंत में LANGS['te']; X_HI, X_EG समेत; "<b>Version: 1.3</b>" हूबहू); बाक़ी 16 पन्ने अक्षर-अक्षर वही।
# v3.1 (09-Dec-2026, मराठी पैनल): mr की नई पूरी तालिका (consent_learner_strings.py के अंत में LANGS['mr']; X_HI, X_EG समेत; "<b>Version: 1.3</b>" हूबहू); बाक़ी 16 पन्ने अक्षर-अक्षर वही।
# v3.0 (09-Dec-2026, तमिल पैनल): ta जुड़ी (font Noto Sans Tamil; पूर्ण-विराम "."); बाक़ी 16 पन्ने अक्षर-अक्षर वही।
# v2.9 (08-Dec-2026, गुजराती पैनल): gu जुड़ी (font Noto Sans Gujarati; पूर्ण-विराम "."); बाक़ी 15 पन्ने अक्षर-अक्षर वही।
# v2.8 (08-Dec-2026): bdi() tag के भीतर नहीं (ऊपर देखें)।
# v2.7 (08-Dec-2026, उर्दू पैनल): उर्दू की नई पूरी तालिका (X_HI, X_EG समेत; पुरानी पंक्ति की जगह)। दाएँ से बाएँ वाली पैनल-भाषा की VER-पंक्ति यंत्र के <bdi> से नहीं गुज़रती:
#   rules-gate.js पन्ने में "<b>Version: 1.3</b>" हूबहू खोजता है; तालिका ख़ुद उसे <bdi dir="ltr"> में रखती है। अरबी (पैनल-भाषा नहीं) अक्षर-अक्षर पहले जैसी।
# v2.6 (07-Dec-2026, ओड़िया): or जुड़ी (font Noto Sans Oriya); "।" ओड़िया का अपना पूर्ण-विराम है, इसलिए देवनागरी-जाँच उसे नहीं गिनती (DANDA)। बाक़ी 14 पन्ने अक्षर-अक्षर वही।
# v2.5 (28-Nov-2026, खेप S-2 "सदस्यता ज़रूरी"): संस्करण 1.3; नियम 6 के तीन लंगर नए (R6A: रजिस्ट्रेशन मुफ़्त, सेवा के लिए ₹300 की सालाना सदस्यता; F_J: नौकरी-इच्छुक की सदस्यता; F_E: उद्यमी की सदस्यता)।
# v2.4 (17-Nov-2026, बांग्ला ब-1): घर की कड़ी उसी भाषा के घर पर और हिंदी मूल की कड़ी का नाम उसी भाषा में अब हर उस भाषा में, जिसकी तालिका में X_HI है (पहले: सिर्फ़ 15 की सूची के बाहर की भाषा)। बांग्ला के वाक्य नए (data में LANGS['bn'])। नया वैकल्पिक खाना X_EG: नाम के खाने का उदाहरण उसी भाषा के शब्द के साथ (बांग्ला और कन्नड़)। बाक़ी 12 पन्ने अक्षर-अक्षर वही।
# v2.3 (16-Nov-2026, कन्नड़ क-2क): kn जुड़ी। जो भाषा 15 की सूची (L15) में नहीं, उसके पन्ने में वही 15 hreflang + उसका अपना (17 पंक्तियाँ); बाक़ी 13 पन्ने अक्षर-अक्षर वही।
# v2.2 (14-Nov-2026, खेप 4 भाग 2): संस्करण 1.2; दो नए लंगर R6X (नियम 6 में फ़ीस के नए वाक्य) और R7X (नियम 7 में वापसी के नए वाक्य)।
# v2.1 (13-Nov-2026): फीस वाली पंक्ति (F_S) का English लंगर नए नियम से मिलाया: Golden Pass में पूरा टेस्ट मुफ़्त, दिन में 2 बार तक।
# en साँचे (en/rules-consent-learner.html) + data/consent_learner_strings.py से
# 13 भाषा-पेज <कोड>/rules-consent-learner.html बनाता है।
# hi = क़ानूनी मूल (हाथ-रखरखाव); en = पुल-साँचा। चलाना:
#   python3 generator/build_learner_consent_lang.py            (repo-रूट से)
#   python3 build_learner_consent_lang.py SRC OUTDIR DATADIR   (वैकल्पिक paths)
import re,sys,os,importlib.util
HERE=os.path.dirname(os.path.abspath(__file__))
SRC   = sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'..','en','rules-consent-learner.html')
OUT   = sys.argv[2] if len(sys.argv)>2 else os.path.join(HERE,'..')
DATA  = sys.argv[3] if len(sys.argv)>3 else os.path.join(HERE,'data','consent_learner_strings.py')
spec=importlib.util.spec_from_file_location('cls',DATA); _m=importlib.util.module_from_spec(spec); spec.loader.exec_module(_m)
LANGS=_m.LANGS
EN=open(SRC,encoding='utf-8').read()
L15=['hi','en','zh','es','ar','fr','bn','pt','ru','id','ur','de','ja','mr','te']
HREF=''.join('<link rel="alternate" hreflang="%s" href="https://acslearn.com/%srules-consent-learner.html"/>'%(c,('' if c=='hi' else c+'/')) for c in L15)+'<link rel="alternate" hreflang="x-default" href="https://acslearn.com/rules-consent-learner.html"/>'
FONT={'zh':("Noto+Sans+SC:wght@400;600;700;800","'Noto Sans SC',sans-serif"),
 'ja':("Noto+Sans+JP:wght@400;600;700;800","'Noto Sans JP',sans-serif"),
 'ar':("Noto+Sans+Arabic:wght@400;600;700;800","'Noto Sans Arabic',sans-serif"),
 'ur':("Noto+Nastaliq+Urdu:wght@400;600;700","'Noto Nastaliq Urdu',serif"),
 'bn':("Noto+Sans+Bengali:wght@400;600;700;800","'Noto Sans Bengali',sans-serif"),
 'te':("Noto+Sans+Telugu:wght@400;600;700;800","'Noto Sans Telugu',sans-serif"),
 'kn':("Noto+Sans+Kannada:wght@400;600;700;800","'Noto Sans Kannada',sans-serif"),
 'or':("Noto+Sans+Oriya:wght@400;600;700;800","'Noto Sans Oriya',sans-serif"),
 'gu':("Noto+Sans+Gujarati:wght@400;600;700;800","'Noto Sans Gujarati',sans-serif"),
 'ta':("Noto+Sans+Tamil:wght@400;600;700;800","'Noto Sans Tamil',sans-serif"),
 'ml':("Noto+Sans+Malayalam:wght@400;600;700;800","'Noto Sans Malayalam',sans-serif"),
 'as':("Noto+Sans+Bengali:wght@400;600;700;800","'Noto Sans Bengali',sans-serif"),
 'pa':("Noto+Sans+Gurmukhi:wght@400;600;700;800","'Noto Sans Gurmukhi',sans-serif"),
 'mr':("Noto+Sans+Devanagari:wght@400;600;700;800","'Noto Sans Devanagari',sans-serif"),
 'ne':("Noto+Sans+Devanagari:wght@400;600;700;800","'Noto Sans Devanagari',sans-serif"),
 'sd':("Noto+Sans+Arabic:wght@400;600;700;800","'Noto Sans Arabic',sans-serif"),
 'fa':("Vazirmatn:wght@400;600;700;800","'Vazirmatn','Noto Sans Arabic',sans-serif"),
 'ps':("Noto+Sans+Arabic:wght@400;600;700;800","'Noto Sans Arabic',sans-serif"),
 'he':("Noto+Sans+Hebrew:wght@400;600;700;800","'Noto Sans Hebrew',sans-serif"),
 'si':("Noto+Sans+Sinhala:wght@400;600;700;800","'Noto Sans Sinhala',sans-serif")}
FONT.update({c:("Noto+Sans:wght@400;600;700;800","'Noto Sans',sans-serif") for c in ('ms','tr','az','kk','uz')})
FONT.update({c:("Noto+Sans:wght@400;600;700;800","'Noto Sans',sans-serif") for c in ('vi','tl','sw','ha','so')})
FONT.update({c:("Noto+Sans:wght@400;600;700;800","'Noto Sans',sans-serif") for c in ('yo','zu')})
FONT.update({'am':("Noto+Sans+Ethiopic:wght@400;600;700;800","'Noto Sans Ethiopic',sans-serif"),'ko':("Noto+Sans+KR:wght@400;600;700;800","'Noto Sans KR',sans-serif"),'th':("Noto+Sans+Thai:wght@400;600;700;800","'Noto Sans Thai',sans-serif")})
FONT.update({'km':("Noto+Sans+Khmer:wght@400;600;700;800","'Noto Sans Khmer',sans-serif"),'my':("Noto+Sans+Myanmar:wght@400;600;700;800","'Noto Sans Myanmar',sans-serif")})
FONT.update({'ks':("Noto+Sans+Arabic:wght@400;600;700;800","'Noto Sans Arabic',sans-serif"),'mni':("Noto+Sans+Bengali:wght@400;600;700;800","'Noto Sans Bengali',sans-serif"),'sat':("Noto+Sans+Ol+Chiki:wght@400;600;700","'Noto Sans Ol Chiki',sans-serif")})
RTL={'ar','ur','sd','fa','he','ps','ks'}
DANDA={'or','as','pa','mni'}
DEVA={'ne','mai','sa','gom','doi','brx'}   # v3.6: देवनागरी में लिखी जाने वाली पैनल-भाषा (L15 के बाहर): "देवनागरी बची?" की जगह हिंदी-पहचान की जाँच (hindiMark)
def hindi_left(code,t):
    import subprocess
    js='const A=require(process.argv[1]);const t=require("fs").readFileSync(0,"utf8");const x=A.hindiMark(process.argv[2],t);process.stdout.write(x?String(x):"")'
    r=subprocess.run(['node','-e',js,os.path.join(HERE,'lib_apt_langs.js'),code],input=t,capture_output=True,text=True)
    assert r.returncode==0, code+' hindiMark यंत्र नहीं चला: '+r.stderr[:200]
    return r.stdout   # v2.6: अपना पूर्ण-विराम "।" (बांग्ला L15 में है, वहाँ यह जाँच लगती ही नहीं)
# RTL-अलगाव नियम (ऑडिट-2, B1): data-* attributes व JS-strings में HTML <bdi> निषिद्ध —
# वहाँ Unicode LRI(U+2066)/PDI(U+2069); <bdi> सिर्फ़ दिखते HTML-body में।
ATTR_KEYS={'A_S','A_J','A_E','B_S','B_J','B_E','F_S','F_J','F_E','RF_S','RF_J','RF_E','RK_S','RK_J','RK_E'}
JS_SKIP={'CNT_JS','FIN_JS'}
UNI_KEYS=ATTR_KEYS|{'ALERT'}
LTOK=re.compile(r'(₹?[0-9][0-9,.%–-]*|ACS|FFGPMTrust|OTP|POCSO|DPDP|UNCITRAL|HQ Legal|ID|Password|L1-L15|Student|Job-seeker|Entrepreneur|Village|Town|Metro|Cloud Function|Brevo|Exam|Result|Certificate|Golden Pass|escrow)')
# v2.8 (08-Dec-2026): <bdi> सिर्फ़ tag के बाहर के पाठ में। पहले tag के भीतर (style="color:#1565C0") भी लग जाता था: अरबी और उर्दू पत्र की
#   "हिंदी मूल" वाली कड़ी टूटती थी (ऑडिट: उर्दू नमूने की तस्वीर)।
def bdi(t):return ''.join(x if x.startswith('<') else LTOK.sub(lambda m:'<bdi dir="ltr">'+m.group(0)+'</bdi>',x) for x in re.split(r'(<[^>]*>)',t))
def uni(t):return LTOK.sub(lambda m:'\u2066'+m.group(0)+'\u2069',t)
K=dict(
 TITLE='<title>Rules &amp; Consent — Learner | ACS</title>',
 DESC='Rules &amp; Consent — Learner — the rules to read and accept before registering on ACS (Applied Computer School).',
 H1='Rules, Rights &amp; Duties — Learner',
 SUB='Original language: Hindi · role: learner (Student · Job-seeker · Entrepreneur)',
 VER='<b>Version: 1.3</b> · Effective date: 28 November 2026',
 R6X='. '+'Final online exam of a course: free for everyone (registration by email is needed); the ₹100 chance has been closed since 16-Dec-2026; at most 2 exams in a day, all exams together. Course certificate: ₹125 after passing the exam, only with an active membership (Golden Pass); its online check runs for 5 years from the issue date, and ₹1000 adds 5 more years (after the valid-till date a late fee is added: ₹500 up to 1 year late, ₹1000 beyond that). The saved career report can be checked online for 5 years',
 R7X='A ₹100 chance bought before 16-Dec-2026 is not refunded, except for a technical fault of ACS. The ₹125 fee (certificate or career report), the certificate validity extension fee and the late fee are not refunded; if a technical error debits the money twice or wrongly, it is corrected after a check (payment correction). The 75% rule for death/disaster covers running services only (training, workshop, course fee, badge); it does not cover old ₹100 chances, the ₹125 fee, the extension fee or the late fee. Full rule: acslearn.com/refund.html',
 TN='🌐 This is an English translation provided for convenience. In case of any difference in meaning, the <a href="/rules-consent-learner.html" style="color:#1565C0;font-weight:700">Hindi original</a> is the legally authoritative text.',
 IDH='👤 Your details', L1='Name — in your own language', P1='e.g. Rajesh Kumar',
 L2='Name — in ROMAN CAPITALS', L3='Who are you?', OPT_S='>Student<', OPT_J='>Job-seeker<', OPT_E='>Entrepreneur<',
 L4='>Age<', P4='Enter your age',
 G1="Guardian's name (required for minors)", GP1="Guardian's full name",
 G2='Relationship to Guardian', GP2='e.g. father, mother, guardian',
 NOTE='🙏 Please read every rule carefully (minors should take their Guardian\'s help). <b>Ticking the green "Accept all at once" bar below accepts all the applicable rules above and the "Final confirmation" together — only then does the "Send OTP" button turn on.</b> If you prefer, you may also read and tick the rules one by one; in that case tick the "Final confirmation" separately at the end.',
 PA="Part A : ACS's core promise", PB='Part B : Age, entry &amp; rights', PC='Part C : Fees, Refunds &amp; risk disclaimer',
 PD='Part D : Safety &amp; conduct', PE='Part E : Joining, Login &amp; Records', PF='Part F : Rule changes, disputes &amp; supremacy',
 R1="ACS's five foundation principles — the basis of every dealing with you — (1) <b>Learner first</b>, (2) <b>Integrity</b>, (3) <b>Privacy protection</b>, (4) <b>Fairness</b>, (5) <b>Non-discrimination</b>. These are based on the ACS Global South Charter (already in force).",
 R2B='Age rule:',
 R3='Even without login you can view, free of charge: all courses, the list of enterprise opportunities, and tools/training information.',
 R4B='Your main benefits:',
 R5='<b>Police verification (mandatory for Job-seekers only):</b> before contacting/applying to an employer for a real job, you must submit police verification. It will be verified by the HQ Legal Head. Until verification is complete, the employer-contact/apply facility will not be available.',
 R6A='Registration and viewing are always free; to buy or sell any service, a yearly membership of ₹300 is required (one rate everywhere; for a Student this is the Golden Pass); all courses and every exam are free (an exam needs registration by email; only the 24-question warm-up needs no registration); the ₹125 certificate or report is given only with an active membership (Golden Pass);', R6Z='. Every fee will be clearly stated in advance.',
 R7B='Refund rules:', R8B='Risk disclaimer (must read):',
 R9='Child protection (POCSO) and protection of your personal data (DPDP) — both laws apply in full.',
 R10='Do not share your ID/Password with anyone; fill in only true and correct information at registration.',
 R11='Do not use the ACS platform for any political campaigning.',
 R12='Always behave respectfully with other Learners and the ACS team.',
 R13='<b>Certificate:</b> issued only through the genuine Exam → Result → Certificate flow — no shortcut will be given, to anyone.',
 R14='How joining works: fill the form → verify your email via OTP → <b>directly active</b> — no pending/waiting; you can start using it immediately.',
 R15='<b>Login rule (special for you):</b> every login needs only ID + Password — no OTP is asked again (this differs from other roles). You will be logged out automatically after 10 minutes of inactivity.',
 R16='For your safety and in case of any dispute, a digital record of logins and activity will be kept.',
 R17='Certificate records are kept permanently; other administrative records for at least 7 years.',
 R18='The Founder has the right to change the rules; you will be notified of changes within 7 days. No change will apply retroactively to fees already paid or services already taken.',
 R19='There will be two equal copies of this consent — one with you (and your Guardian, if applicable), one with ACS (HQ Legal).',
 R20='Any legal dispute shall be subject only to the jurisdiction of the <b>Khagaria (Bihar) court</b> or the competent civil court at Patna. For international matters, the UNCITRAL rules shall apply.',
 R21='<b>Country Annexure:</b> additional rules applicable outside India will be issued through the annexure of the country concerned.',
 R22="Above everything: ACS's most recently recorded rules and the Founder's directions shall be final.",
 R23="<b>ACS's special right:</b> in case of fraud, false information, or serious violation of the rules, your account may be suspended/terminated with immediate effect — digital notice will be given within 12 to 24 hours. Fees paid will be settled as per the Refund rules above (rule 7).",
 BULK='✅ Accept all at once: I have read all the rules above and I accept them all.',
 BULK2='(You may also tick the rules one by one if you prefer.)',
 CNT0='0 / 22 rules accepted (loading...)',
 FINB='<b>Final confirmation:</b> I (and my Guardian, if applicable) have read all the rules above and I accept them all.',
 OTPB='📩 Send OTP',
 FOOT='One copy stays with you, one with ACS. Original language: Hindi. Final legal approval rests with the HQ Legal Head.',
 # script
 A_S='Student — may join from age 10; Guardian consent is mandatory for ages 10-17.',
 A_J='Job-seeker — job preparation from age 16 (Guardian consent for 16-17); real job/apply/joining only at 18+.',
 A_E='Entrepreneur — minimum age 16; for the Industrial Tour, notarized Guardian permission is mandatory for ages 16-17.',
 B_S='After registration — aptitude test, counselling, centre courses, content in your own language, certificate.',
 B_J='View job information/opportunities; at 18+ contact employers directly from the dashboard; the platform fee goes directly to ACS — never separately to any employer/agent.',
 B_E='Bank-finance-ready reports for enterprises, market research, tools lists, courses, the investment ladder (L1-L15), Industrial Tour packages.',
 F_S='money is charged only for these services: the yearly Golden Pass (₹300; date-of-birth discount under 18) · printable interest report or certificate ₹125 (only with an active Golden Pass); the 24-question preview and the full 120-question test are free · offline training · workshop apprenticeship · counsellor advice · foreign-agent connection',
 F_J='Yearly membership ₹300 (one rate everywhere · 365 days; after payment the RM checks, then the membership starts with the verified mark)',
 F_E='Entrepreneur yearly membership ₹300 (one rate everywhere · 365 days; date-of-birth discount under 18; active as soon as it is paid) · Industrial Tour (if you take one)',
 RF_S='Interest test: the 24-question preview and the full test are both free for everyone; the printable report is ₹125 — take it only if you wish (only with an active Golden Pass). Counselling: cancel at least 1 hour before the session = 90% refund (whether the Learner or the Counselor cancels). In case of death/disaster = 75% refund.',
 RF_J='Cancel before badge verification = 90% refund (10% processing); after the badge is issued = (full amount − 30%) × remaining days ÷ 365.',
 RF_E='Industrial Tour money stays in escrow; amounts already spent (visa/tickets/booking) are non-refundable, the rest is refunded.',
 RK_S='No course/training guarantees a job or income; a certificate is proof of ability, not an assurance of employment.',
 RK_J='No guarantee of success in jobs/placement; the final hiring decision rests with the employer; ACS is only an intermediary (platform).',
 RK_E='Risk is always part of enterprise. ACS, FFGPMTrust and Counselors are not liable for any loss/damage; investment and outcomes are entirely your own responsibility.',
 CNT_JS="' rules accepted'",
 FIN_JS="'<b>Final confirmation:</b> I (and my Guardian, if applicable) have read all ' + vb.length + ' rules above and I accept them all.'",
 ALERT='✅ (sample) The real page will send the OTP from here — via Cloud Function + Brevo.',
 EX_H='🏠 Home', EX_G='← Registration Guide',
)

def clean_head(s):
    # 11-Nov-2026 (SEO): <title> और <meta> पंक्तियों में HTML tag निषिद्ध. <bdi> सिर्फ़ दिखते body में.
    # (ar/ur में <bdi dir="ltr"> description-attribute को तोड़ रहा था.) यही काम build_seo_meta.js का fixConsentHead करता है.
    i=s.find('</head>')
    if i<0:return s
    return '\n'.join(re.sub(r'</?bdi[^>]*>','',l) if re.match(r'\s*<(title>|meta )',l) else l for l in s[:i].split('\n'))+s[i:]

def build(code,D,outdir):
    s=EN
    s=s.replace('<html lang="en">','<html lang="%s"%s>'%(code,' dir="rtl"' if code in RTL else ''))
    s=s.replace('https://acslearn.com/en/rules-consent-learner.html','https://acslearn.com/%s/rules-consent-learner.html'%code)
    m=re.search(r'(<link rel="alternate"[\s\S]*?x-default[^>]*/>)',s)
    own='' if code in L15 else '<link rel="alternate" hreflang="%s" href="https://acslearn.com/%s/rules-consent-learner.html"/>'%(code,code)
    s=s.replace(m.group(1),HREF.replace('<link rel="alternate" hreflang="x-default"',own+'<link rel="alternate" hreflang="x-default"') if own else HREF)
    if code in FONT:
        s=s.replace("family=Inter:wght@400;600;700;800","family="+FONT[code][0]+"&family=Inter:wght@400;600;700")
        s=s.replace("font-family:'Inter',sans-serif;","font-family:%s;letter-spacing:0;"%FONT[code][1])
    if code=='ur': s=s.replace('line-height:1.8;','line-height:2.1;')
    if code in RTL: s=s.replace('body{font-family','body{direction:rtl;font-family')
    assert "'" not in D['ALERT'], code+" ALERT में ASCII-apostrophe (JS टूटेगी) — ’ उपयोग करें"
    assert code in L15 or D.get('X_HI'), code+' X_HI'
    # v2.8 (10-Dec-2026, पैनल-ऑडिट v1.1): en साँचे में घर की कड़ी अब /en/ (English होम) और हिंदी मूल की कड़ी का नाम "Hindi"।
    # हर भाषा में घर की कड़ी उसी भाषा के होम पर (पहले X_HI वाली भाषाओं को छोड़ बाक़ी में हिंदी होम "/" पर जाती थी);
    # हिंदी मूल की कड़ी का नाम: X_HI हो तो वही, वरना पहले जैसा "हिंदी" (उन पन्नों का पाठ अक्षरशः वही)।
    a='<a href="/en/" style="color:#1565C0;font-weight:700;text-decoration:none">'+K['EX_H']; assert s.count(a)==2, code+' घर की कड़ी'
    s=s.replace(a,a.replace('href="/en/"','href="/%s/"'%code))
    h='🇮🇳 Hindi</a>'; assert s.count(h)==2, code+' हिंदी कड़ी का नाम'
    s=s.replace(h,'🇮🇳 '+(D.get('X_HI') or 'हिंदी')+'</a>')
    if D.get('X_EG'):   # v2.4: नाम के खाने का उदाहरण ("e.g. RAJESH KUMAR") उसी भाषा के शब्द के साथ; नाम रोमन बड़े अक्षरों में ही (खाना वही माँगता है)
        e='placeholder="e.g. RAJESH KUMAR"'; assert s.count(e)==1, code+' नाम का उदाहरण'
        s=s.replace(e,'placeholder="'+D['X_EG']+'"')
    j=_m.JAN26_EN; assert s.count(j)==1 and _m.JAN26.get(code), code+' JAN26'   # v3.8: "26 जनवरी 2027 तक मुफ़्त" की पंक्ति
    s=s.replace(j,_m.JAN26[code])
    for kname,v in D.items():
        if kname.startswith('X_'): continue
        k=K[kname]
        n=s.count(k); assert n>=1, code+" MISSING: "+kname+" :: "+k[:60]
        if code in RTL and kname not in JS_SKIP and not (kname=='VER' and D.get('X_HI')):   # v2.7: पैनल वाली दाएँ-से-बाएँ भाषा (उर्दू) की VER-पंक्ति लेखक के <bdi> के साथ हूबहू (rules-gate.js "<b>Version: 1.3</b>" खोजता है)
            v = uni(v) if kname in UNI_KEYS else bdi(v)
        s=s.replace(k,v)
    if D.get('X_DRAFT'):   # v3.9 (25-Dec-2026, ChatGPT ऑडिट ZH-05): "AI-मसौदा, भाषा समिति की जाँच बाक़ी" की पंक्ति अनुवाद-सूचना के डिब्बे में; सिर्फ़ जिस भाषा में लिखी हो
        t0=s.index('<div class="transnote">'); t1=s.index('</div>',t0); s=s[:t1]+'<br><b>'+D['X_DRAFT']+'</b>'+s[t1:]
    os.makedirs(outdir,exist_ok=True)
    s=clean_head(s)
    open(os.path.join(outdir,'rules-consent-learner.html'),'w',encoding='utf-8').write(s)
    return s
if __name__=='__main__':
    for code,D in LANGS.items():
        out=build(code,D,os.path.join(OUT,code))
        for probe in ('rules accepted','Final confirmation','Accept all at once','Guardian consent is mandatory','Send OTP','Your details','printable interest report'):
            assert probe not in out, code+' EN-LEAK: '+probe
        assert out.count('hreflang=')==(16 if code in L15 else 17), code+' hreflang'
        assert out.count('Version: 1.0')==0 and re.search(r'1\.[12](</bdi>)?</b>',out) is None and re.search(r'1\.3(</bdi>)?</b>',out), code+' version'
        if code in RTL:
            for mm in re.finditer(r'data-[sje]="([^"]*)"',out):
                assert '<' not in mm.group(1), code+' attr में HTML: '+mm.group(1)[:50]
        if code not in L15:
            vis=re.sub(r'<!--[\s\S]*?-->|/\*[\s\S]*?\*/','',out)
            # v2.6 (07-Dec-2026, ओड़िया): जिन लिपियों का अपना पूर्ण-विराम "।" "॥" है (ओड़िया, असमिया, पंजाबी), उनमें वे दो चिह्न देवनागरी नहीं गिने जाते
            if code in DEVA:
                vt=re.sub(r'<style[\s\S]*?</style>|<[^>]+>',' ',vis); h=hindi_left(code,vt); assert not h, code+' में हिंदी बची: '+h
            else:
                assert not re.search(r'[\u0900-\u0963\u0966-\u097F]' if code in DANDA else r'[\u0900-\u097F]',vis), code+' में देवनागरी बची'
        print(code,'OK',len(out))
    print('BUILD %d/%d OK'%(len(LANGS),len(LANGS)))
