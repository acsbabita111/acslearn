#!/usr/bin/env python3
# build_career_naya.py v1.0 (28-Dec-2026): करियर टेस्ट का नया पन्ना, 53 भाषाओं में (बड़े चित्र, "दुनिया के 10 टेस्ट" की तुलना-पट्टी)।
# स्रोत: generator/data/career_naya/ : template.html (हिंदी मूल), src.json (हिंदी, अंग्रेज़ी), tr/<भाषा>.json (AI-मसौदा, समिति-जाँच बाक़ी),
#   purana/<भाषा>.html (build_career_lang.js का पुराना पन्ना: "और जानना है?" के छह हिस्सों का जाँचा पाठ यहीं से आता है)।
# भाषाओं की गिनती बदले तो: template.html और src.json/tr में अंक, और purana/ के नए पन्ने। पन्ना हाथ से कभी न बदलें।
# चलाना: python3 generator/build_career_naya.py            (साइट के 53 career.html)
#         python3 generator/build_career_naya.py --check    (सिर्फ़ मिलान)
#         python3 generator/build_career_naya.py --ffg DIR  (वही पन्ने ffgpmt.org के लिए: acslearn.com की पूरी कड़ियाँ)
import re,json,os,sys,html as H,subprocess
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';B=ROOT+'generator/data/career_naya/';W=ROOT
CHECK='--check' in sys.argv;FFG=sys.argv[sys.argv.index('--ffg')+1] if '--ffg' in sys.argv else None
OLD=lambda l:B+'purana/'+l+'.html'
S=json.load(open(B+'src.json'))
CAR=open(B+'template.html',encoding='utf-8').read()
LANGS=re.findall(r'<option value="([a-z]{2,3})"',CAR);assert len(LANGS)==53,len(LANGS)
only=LANGS
RTL={'ar','fa','he','ps','sd','ur','ks'}
DEVN={'hi','mr','ne','mai','sa','gom','doi','brx'}
TTS=eval(re.sub(r'(\w+): "',r'"\1": "',re.search(r'var TTS = (\{.*?\})',open(W+'assets/apt-ui.js').read()).group(1)))
LINKS=open(W+'assets/links.js').read()
import subprocess
LK=json.loads(subprocess.run(['node','-e','global.window=global;require(process.argv[1]);console.log(JSON.stringify(window.ACS_LINKS))',W+'assets/links.js'],capture_output=True,text=True,check=True).stdout)
def T(l):
    if l=='hi': return {k:v[0] for k,v in S.items()}
    if l=='en': return {k:v[1] for k,v in S.items()}
    return json.load(open(f'{B}tr/{l}.json'))
def w(p,t):
    global stale
    if FFG: f=FFG+'/'+p
    else:
        f=ROOT+p;t=re.sub(r'(<a\b[^>]*href=")https://acslearn\.com(/[^"]*")',r'\1\2',t)
        l=p.split('/')[0] if '/' in p else 'hi';tag=re.search(r'<script src="/assets/apt-live-count\.js"[^>]*></script>',open(OLD(l),encoding='utf-8').read()).group(0);t=t.replace('</body>',tag+'</body>',1)   # भंडार की live गिनती
    if CHECK:
        if open(f,encoding='utf-8').read()!=t: stale+=1;print('बासी:',p)
        return
    os.makedirs(os.path.dirname(f) or '.',exist_ok=True);open(f,'w',encoding='utf-8',newline='').write(t)
stale=0
VER='20261228'
def texts(t,M,l,skip=()):
    """हर दिखने वाला टुकड़ा तालिका से बदलो; तालिका में न हो तो रुको"""
    miss=[]
    def f(m):
        s=m.group(1);k=s.strip()
        if not k or not re.search(r'[\u0900-\u097f]',k): return m.group(0)
        if k in M: return '>'+s.replace(k,H.escape(M[k],quote=False))+'<'
        miss.append(k);return m.group(0)
    a=re.split(r'(<script.*?</script>|<style.*?</style>|<select.*?</select>|<!--K-->.*?<!--/K-->)',t,flags=re.S)
    a=[x if re.match(r'<script|<style|<select|<!--K',x) else re.sub(r'>([^<>]+)(?=<)<?',lambda m:f(m),x) for x in a]
    return ''.join(a),miss
def texts2(t,M,l):
    if l=='hi': return t,[]
    miss=[];out=[];V=set(M.values())|set(T(l).values())|{x for y in LK['labels'].values() for x in y.values()}
    for x in re.split(r'(<script.*?</script>|<style.*?</style>|<select.*?</select>|<!--K-->.*?<!--/K-->)',t,flags=re.S):
        if re.match(r'<script|<style|<select|<!--K',x): out.append(x);continue
        def f(m):
            s=m.group(1);k=s.strip()
            if not k or not re.search(r'[\u0900-\u0963\u0966-\u097f]',k): return '>'+s
            if k in M: return '>'+s.replace(k,H.escape(M[k],quote=False))
            if H.unescape(k) not in V and not any(T(l)[c] in H.unescape(k) for c in('c51','c52','c68')): miss.append(k)
            return '>'+s
        x=re.sub(r'>([^<>]+)(?=<)',f,x)
        def g(m):
            k=H.unescape(m.group(2))
            if not re.search(r'[\u0900-\u0963\u0966-\u097f]',k): return m.group(0)
            if k in M: return m.group(1)+H.escape(M[k])+'"'
            miss.append('@'+k);return m.group(0)
        out.append(re.sub(r'((?:alt|aria-label)=")([^"]*)"',g,x))
    return ''.join(out),miss
FONT={}
def font(l):
    if l=='hi': return '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800;900&family=Noto+Sans+Devanagari:wght@400;700;800;900&display=swap" rel="stylesheet">','"Noto Sans Devanagari",Inter'
    k=re.search(r'<link href="https://fonts\.googleapis[^>]*>',open(OLD(l)).read()).group(0)
    f=[x.replace('+',' ') for x in re.findall(r'family=([^:&"]+)',k)]
    f=[x for x in f if x!='Inter']+['Inter'];return k,','.join(f'"{x}"' if ' ' in x else x for x in f)
def head(t,l,title,desc,canon,alt):
    k,f=font(l)
    t=re.sub(r'<title>.*?</title>',lambda m:f'<title>{H.escape(title)}</title>',t,count=1)
    t=re.sub(r'<meta name="description"[^>]*>','',t)
    al=''.join(f'<link rel="alternate" hreflang="{x}" href="{alt(x)}">' for x in LANGS)+f'<link rel="alternate" hreflang="x-default" href="{alt("hi")}">'
    t=t.replace('<meta name="robots" content="noindex">',f'<meta name="robots" content="noindex"><meta name="description" content="{H.escape(desc)}"><link rel="canonical" href="{canon}">{al}<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>{k}',1)
    t=t.replace('<html lang="hi">',f'<html lang="{l}"'+(' dir="rtl"' if l in RTL else '')+'>',1)
    t=t.replace('"Noto Sans Devanagari",Inter',f)
    x=''
    if l in RTL: x+='.nm,.nm b,.t{text-align:center}.wl,.rw,.in p,.in td,.in th,.rw .wn{text-align:right!important}.wf{text-align:left!important}ol.r li{text-align:right}.ch svg{transform:scaleX(-1)}.wb i{border-radius:4px 0 0 4px}.more summary{text-align:right}@media(min-width:900px){.nm b,.wf{text-align:right!important}}'
    if l in('ur','ks'): x+='body,.b,.v,h1,h2{line-height:2.05!important}.rw,.rw b,.wt,.nm b,.nara{line-height:1.9!important}'
    if l in('my','km','th','ta','ml','si','kn','te','or','bn','as'): x+='h1,h2,.t h2,.me1 h2{line-height:1.5}'
    if l in('my','km'): x+='h1,h2,.b,.rw b{line-height:1.75!important}'
    if l in RTL:
        x+='.hero figcaption{margin-left:0!important;transform:none!important;width:auto!important}';t=re.sub(r"(>)(Applied Computer School®|GRANDMOM'S®)(<)",r'\1<bdi dir="ltr">\2</bdi>\3',t)
    if l!='hi': x+='@media(max-width:899px){.rw{grid-template-columns:minmax(0,1fr)!important}.wf{order:5;text-align:start!important;max-width:none!important;display:flex;flex-wrap:wrap;gap:0 10px;align-items:baseline}}@media(min-width:900px){.rw .wn b{font-size:17px}}.wf b{white-space:normal}.hero h1{font-size:clamp(28px,9.6vw,60px);line-height:1.3}@media(min-width:900px){.hero h1{font-size:clamp(30px,min(4vw,7.4vh),64px)}nav a{white-space:nowrap}}'
    return t.replace('</head>',f'<style>{x}h1,h2,.b,.t p{{overflow-wrap:break-word}}.t h2,.t h1,.t p{{max-width:100%}}</style></head>',1)
def fix_js(t,l,M):
    t=re.sub(r"'🔊 सुनो'",lambda m:json.dumps('🔊 '+M['h14'],ensure_ascii=False),t);t=re.sub(r"'⏹ रोको'",lambda m:json.dumps('⏹ '+M['h15'],ensure_ascii=False),t)
    return t
VOICE='''<script>/* आवाज़: फ़ोन में इस भाषा की आवाज़ हो तभी बोले, वरना साफ़ बताए */
(function(){var L=%s,N=%s,A=%s,Z=%s,y=window.speechSynthesis,q=[];function norm(x){return String(x||'').replace('_','-').toLowerCase()}
function pick(){var v=y?y.getVoices():[],b=norm(L).split('-')[0],s=null;for(var i=0;i<v.length;i++){if(norm(v[i].lang)===norm(L))return v[i];if(!s&&(norm(v[i].lang).split('-')[0]===b||(b==='fil'&&norm(v[i].lang).split('-')[0]==='tl')))s=v[i]}return s}
if(y){y.getVoices();y.onvoiceschanged=function(){}}
function all(t){document.querySelectorAll('.v').forEach(function(x){x.dataset.on='';x.textContent=A})}
function toast(b){var d=document.createElement('p');d.setAttribute('role','status');d.textContent=N;d.style.cssText='position:fixed;left:16px;right:16px;bottom:24px;z-index:99;max-width:520px;margin:auto;background:#0B1F3A;color:#fff;border:2px solid #F9A825;border-radius:16px;padding:14px 18px;font-size:19px;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove()},4200)}
document.querySelectorAll('.v').forEach(function(b){b.onclick=function(){var on=b.dataset.on;if(y)y.cancel();q=[];all();if(on)return;var v=pick();if(!y||(!v&&y.getVoices().length)){toast();return}
var s=b.closest('section'),t=s.dataset.say?s.dataset.say.split('|'):[].map.call(s.querySelectorAll('h1,h2,p,.tag,ol.r span'),function(e){return e.innerText.replace(/\\n/g,' ')});b.dataset.on='1';b.textContent=Z;q=t.slice();
(function next(){if(!b.dataset.on)return;if(!q.length){all();return}var u=new SpeechSynthesisUtterance(q.shift());u.lang=L;if(v)u.voice=v;u.rate=.9;var g=setTimeout(function(){if(b.dataset.on&&!u.ok){all();y.cancel();toast()}},5000);u.onstart=function(){u.ok=1;clearTimeout(g)};u.onend=function(){clearTimeout(g);next()};u.onerror=function(e){clearTimeout(g);if(!/cancel|interrupt/.test(e.error||'')&&b.dataset.on){all();toast()}};y.speak(u)})()}})})()</script>'''
def voice(l,M): return VOICE%(json.dumps(TTS[l]),json.dumps(M['c71'],ensure_ascii=False),json.dumps('🔊 '+M['h14'],ensure_ascii=False),json.dumps('⏹ '+M['h15'],ensure_ascii=False))
def sel(t,l,url):
    t=re.sub(r'<option value="([a-z]+)"(?: selected)?>',lambda m:f'<option value="{m.group(1)}"'+(' selected' if m.group(1)==l else '')+'>',t)
    return t
q=lambda l:'' if l=='hi' else '?lang='+l
bad=0
def left(t,l,p):
    global bad
    if l in DEVN: return
    v=re.sub(r'<script.*?</script>|<style.*?</style>|<select.*?</select>|<!--.*?-->','',t,flags=re.S)
    x=re.findall(r'[^<>"]*[\u0900-\u0963\u0966-\u097f][^<>"]*',v)
    x=[y for y in x if y.strip()!='अ']
    if x: bad+=1;print('  बची हिंदी',l,p,x[:4])
EXN=dict(zip(['16पर्सनैलिटीज़','क्लिफ़्टन स्ट्रेंथ्स','मैप (MAPP)','123टेस्ट','ओ-नेट (O*NET)','सेल्फ़ डायरेक्टेड सर्च','एम-बी-टी-आई (MBTI)','यू-साइंस','ट्रूइटी','करियर एक्सप्लोरर','माइंडलर'],['16Personalities','CliftonStrengths','MAPP','123test','O*NET','Self-Directed Search','MBTI','YouScience','Truity','CareerExplorer','Mindler']))
def lcs(a,b):
    best='';n=len(a);p=[0]*(len(b)+1)
    for i in range(n):
        c=[0]*(len(b)+1)
        for j in range(len(b)):
            if a[i]==b[j]:
                c[j+1]=p[j]+1
                if c[j+1]>len(best): best=a[i-c[j+1]+1:i+1]
        p=c
    return best
def secs(l,M):
    m=re.search(r'<main.*?</main>',open(OLD(l)).read(),re.S).group(0)
    css=re.search(r'<style>(.*?)</style>',m,re.S).group(1)
    x=re.findall(r'<section[^>]*><h2[^>]*>(.*?)</h2>(.*?)</section>',m,re.S);assert len(x)==7,(l,len(x))
    b=[y[1] for y in x];minor=re.search(r'<div class="cz-minor".*?</div>',m,re.S).group(0)
    # 24 सवाल पर नतीजा नहीं आता: दोनों कार्ड में साझा वाक्य ढूँढकर पहले कार्ड में सच लिखो
    c=re.findall(r'<div class="cz-fc".*?</p>',b[4],re.S);assert len(c)>=2,(l,len(c))
    p1=re.search(r'<p[^>]*>(.*)</p>',c[0],re.S).group(1);p2=re.search(r'<p[^>]*>(.*)</p>',c[1],re.S).group(1)
    END='᱾।.。။።۔.！!'
    sen=lambda s:[y for y in re.findall(r'[^᱾।.。။።۔៕]+[᱾।.。။។።۔៕]?|.+',re.sub(r'<[^>]+>','',s)) if y.strip()]
    s=lcs(p1,p2).strip().lstrip(END+' ;').strip();st=p1.index(s);e=st+len(s)
    if st>0 and not p1[st-1].isspace() and p1[st-1] not in END+'។።>': st+=re.search(r'\s+',s).end()
    if len(p1[st:])<12 or e<len(p1)-2: print('  warm?',l,repr(p1[st:]),'|',p1)
    FIXED[l]=(p1[:st].strip(),p1[st:])
    n=c[0].replace(p1,(p1[:st].rstrip()+' '+H.escape(M['c69'],quote=False)).strip());b[4]=b[4].replace(c[0],n,1)
    o=[b[0],b[1],b[3],b[4],b[5],minor+b[6]]
    def ln(z):
        def f(k):
            u=k.group(1)
            if re.match(r'/(([a-z]{2,3})/)?aptitude-test\.html',u): return f'href="{u}"'
            if u.startswith('/join.html') or u.startswith('/dashboard/'):
                return f'href="{u.split("?")[0].split("#")[0]}{q(l)}"'
            return f'href="https://acslearn.com{u}"'
        return re.sub(r'href="(/[^"]*)"',f,z)
    return css,[ln(z) for z in o]
FIXED={}
def career(l):
    M=T(l);D={v[0]:M[k] for k,v in S.items() if k[0]=='c'};t=CAR;hi=l=='hi'
    D.update({'🔊 सुनो':'🔊 '+M['h14'],'मेन्यू':M['c73'],'भाषा / Language':'Language','गाँव से ग्लोबल साउथ तक':M['h01'],'लॉगिन':M['h04'],'1172':'1172'})
    if not hi:
        D.update(EXN);D['अ']='अ';t=t.replace('</a>।</p>','</a></p>')
        for a in re.findall(r'alt="([^"]*)"',t): D.setdefault(a,'')
        D['53 भाषाओं के अक्षर ACS टेस्ट के चारों ओर घूम रहे हैं']='53 '+M['c24']
    css,o=secs(l,M);heads=[f'c6{k}' for k in range(2,8)]
    acc=''.join(f'<details><summary>{H.escape(M[h],quote=False)}</summary><div class="in">{z}</div></details>' for h,z in zip(heads,o))
    i=t.index('<details>',t.index('id="jankari"'));j=t.index('</div>\n<footer>');t=t[:i]+'<!--K-->'+acc+'<!--/K-->'+t[j:]
    t=re.sub(r'<style>.*?</style>',lambda m:'<style>'+css+'</style>',t,count=1,flags=re.S)
    if hi: t=t.replace('</div></div></details></div></section>','</div></div></details></div></section>')
    # दुनिया के टेस्ट: दाम और नाम
    if not hi:
        t=t.replace('करियर रिपोर्ट €29 (लगभग ₹3,000)',M['c51']+': €29 (≈ ₹3,000)').replace('लगभग ₹2,200 से ₹5,300','≈ ₹2,200–5,300').replace('$25 से $60','$25–$60').replace('लगभग ₹8,000 · झलक मुफ़्त','≈ ₹8,000 · '+M['c52']);t=re.sub(r'लगभग ₹([\d,]+)',r'≈ ₹\1',t)
        t=re.sub(r'<p>भारत का एक और जाना-माना टेस्ट: ',lambda m:'<p>'+M['c60']+' ',t)
    else:
        D['भारत का एक और जाना-माना टेस्ट:']='भारत का एक और जाना-माना टेस्ट:'
        for x in ('करियर रिपोर्ट €29 (लगभग ₹3,000)','लगभग ₹2,200 से ₹5,300','$25 से $60','लगभग ₹8,000 · झलक मुफ़्त','लगभग ₹1,700','लगभग ₹5,300','लगभग ₹4,300'): D[x]=x
        for x in EXN: D[x]=x
    for a,b in {'हर टेस्ट की अपनी वेबसाइट से':'c57','ये सब टेस्ट एक ही चीज़ नहीं नापते':'c58','ACS का टेस्ट रुचि-विज्ञान':'c59'}.items():
        t=re.sub(r'<p>'+a+r'[^<]*</p>',lambda m:'<p>'+H.escape(M[b],quote=False)+'</p>',t,count=1)
    t=t.replace('प्रमाण पत्र देने वाली संस्था: <a',H.escape(M['c68'],quote=False)+': <a')
    L=LK['labels'].get(l,{})
    for a,b in (('रिफंड','refund'),('निजता','privacy'),('नियम व शर्तें','terms')): D[a]=a if hi else {'refund':'Refund','privacy':'Privacy','terms':'Terms'}[b] if l=='en' else L[b]
    nv=''.join(f'<a href="{"" if x["key"]=="register" else "https://acslearn.com"}{(x["href"] if hi else ("/"+l+"/" if x["key"]=="home" else x["href_en"]))}{q(l) if x["key"]=="register" else ""}">{x["label"] if hi else x["label_en"] if l=="en" else L[x["key"]]}</a>' for x in LK['menu'])
    t=re.sub(r'<nav>.*?</nav>',lambda m:'<nav>'+nv+'</nav>',t,count=1,flags=re.S)
    ap='/aptitude-test.html' if hi else f'/{l}/aptitude-test.html'
    a,z=t.split('<!--K-->');k,z=z.split('<!--/K-->')
    def outer(x):
        x=x.replace('https://acslearn.com/aptitude-test.html',ap).replace('https://acslearn.com/join.html','/join.html'+q(l)).replace('href="https://acslearn.com/dashboard/"',f'href="/dashboard/{q(l)}"')
        if not hi:
            for p in('refund','privacy','terms'): x=x.replace(f'https://acslearn.com/{p}.html',f'https://acslearn.com/en/{p}.html')
            x=x.replace('मूल भाषा: हिंदी',H.escape(M['c70'],quote=False))
        return x
    # बोलने का पाठ
    W10=re.findall(r'<li class="rw">.*?</li>',a,re.S)
    a=outer(a);z=outer(z)
    a,m1=texts2(a,D,l);z,m2=texts2(z,D,l)
    if l in RTL: a=re.sub(r'(≈ ₹[\d,]+(?:–[\d,]+)?|€29|\$[\d.]+(?:–\$\d+)?|30\+)(?=[^<>]*</)',r'<bdi dir="ltr">\1</bdi>',a)
    rows=re.findall(r'<li class="rw[^"]*">.*?</li>',a,re.S);assert len(rows)==11
    say=[M['c23']]
    for r in rows:
        x=re.search(r'<div><b>(.*?)</b><span>(.*?)</span></div></div><div class="wt">(.*?)</div><div class="wb"><i[^>]*></i><b>(.*?)</b></div><div class="wf[^"]*"><b>(.*?)</b>',r,re.S).groups()
        x=[re.sub(r'<[^>]+>','',y) for y in x];say.append(f'{x[0]}, {x[1]}, {x[2]}, {M["c30"]}: {x[3].replace("+","")}, {M["c31"]}: {x[4]}')
    a=re.sub(r'data-say="[^"]*"',lambda m:'data-say="'+H.escape(H.unescape('|'.join(say)))+'"',a,count=1)
    t=a+'<!--K-->'+k+'<!--/K-->'+z
    # code: भाषा और आवाज़
    i=t.index("var S=document.getElementById('bh')");j=t.index('})();</script>',i)
    t=t[:i]+"var S=document.getElementById('bh');S.onchange=function(){location.href=(S.value==='hi'?'':'/'+S.value)+'/career.html'};addEventListener('pageshow',function(){S.value=document.documentElement.lang});"+t[j:]
    t=t.replace('</body>',voice(l,M)+'</body>');t=sel(t,l,None)
    t=head(t,l,M['c01'],M['c02'],f'https://acslearn.com/{"" if hi else l+"/"}career.html',lambda x:f'https://acslearn.com/{"" if x=="hi" else x+"/"}career.html')
    if m1+m2: print('career',l,'MISS',(m1+m2)[:6]);globals()['bad']+=1
    left(t,l,'career');w('career.html' if hi else f'{l}/career.html',t)

SEO='<meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:url" content="%s"><meta property="og:type" content="website"><meta property="og:image" content="https://acslearn.com/logo.png">'
_w=w
def w(p,t):
    t=t.replace('<meta name="robots" content="noindex">','<meta name="robots" content="index, follow">',1)
    ti=re.search(r'<title>(.*?)</title>',t).group(1);de=re.search(r'<meta name="description" content="(.*?)">',t).group(1)
    _w(p,t.replace('</head>',SEO%(ti,de,'https://acslearn.com/'+p)+'</head>',1))

# ---- (28-Dec-2026, Founder 16:55: "दोनों में से 1 ही पेज को रहना है"; 17:17: "पता career.html ही रहने देना, गूगल सर्च में ट्रेंड कर रहा है")
# career.html = वही एक पन्ना (दीदी की बातचीत + नीचे का यह हिस्सा)। यह यंत्र अब सिर्फ़ नीचे का टुकड़ा ("10 टेस्ट की तुलना" और "और जानना है?")
# generator/data/apt_baat/cr/<भाषा>.html में लिखता है; पूरा पन्ना generator/lib_apt_ek.js जोड़ता है। aptitude-test.html career.html पर ले जाती पर्ची है।
def _split(css):
    o=[];i=0
    while i<len(css):
        j=css.find('{',i)
        if j<0: break
        d=1;k=j+1
        while d: d+={'{':1,'}':-1}.get(css[k],0);k+=1
        o.append((css[i:j].strip(),css[j+1:k-1]));i=k
    return o
_DROP=re.compile(r'^(html|header|nav\b|footer|\.nm|\.mb|\.lg|\.l$|\.tri|\.hero|\.ph|ol\.r|\.card|\.ch\b|\.f$|\.f\b|\.an\b|\.nara|\.udy-float|\.acs-)')
def _one(s):
    s=s.strip()
    if _DROP.match(s) or not s: return None
    if s in(':root','body'): return '#cr'
    return '#cr '+s
def _parts(s):  # कॉमा: कोष्ठक के बाहर
    o=[];d=0;c=''
    for x in s:
        if x=='(':d+=1
        if x==')':d-=1
        if x==',' and d==0:o.append(c);c=''
        else:c+=x
    return o+[c]
def scope(css):
    r=''
    for s,b in _split(css):
        if s.startswith('@keyframes'): r+=s+'{'+b+'}';continue
        if s.startswith('@media print'): continue
        if s.startswith('@'):
            x=scope(b)
            if x: r+=s+'{'+x+'}'
            continue
        q=[y for y in (_one(z) for z in _parts(s)) if y]
        if q: r+=','.join(q)+'{'+b+'}'
    return r

CRD='generator/data/apt_baat/cr/'
def _out(p,t):
    global stale
    f=ROOT+p
    if CHECK:
        if not os.path.exists(f) or open(f,encoding='utf-8').read()!=t: stale+=1;print('बासी:',p)
        return
    os.makedirs(os.path.dirname(f) or '.',exist_ok=True);open(f,'w',encoding='utf-8',newline='').write(t)
_CSS={}
def ek(p,t):
    l=p.split('/')[0] if '/' in p else 'hi'
    t=re.sub(r'(<a\b[^>]*href=")https://acslearn\.com(/[^"]*")',r'\1\2',t)
    t=re.sub(r'href="(?:/[a-z]{2,3})?/aptitude-test\.html(#[a-z-]+)?"',lambda m:'href="'+(m.group(1) or '#apt-start')+'"',t)
    st=[re.sub(r'/\*.*?\*/','',x,flags=re.S) for x in re.findall(r'<style>(.*?)</style>',t,re.S)];assert len(st)==3,(l,len(st))
    F=font(l)[1];V='var(--crf)'
    base=scope(st[0])+scope(st[1]).replace('font-family:Inter,system-ui','font-family:@@').replace(F,V).replace('font-family:@@','font-family:Inter,system-ui');_CSS[l]=base
    i=t.find('<section class="s n tul"');j=t.find('</section>',i)+10;a=t.find('<div class="more" id="jankari">');b=re.search(r'</div>\s*<footer',t[a:]).start()+a+6;assert 0<i<j<a<b
    ob=lambda x:x.replace('<div class="me1">','<div class="me1">',1)
    tag=re.search(r'<script src="/assets/apt-live-count\.js"[^>]*></script>',open(OLD(l),encoding='utf-8').read()).group(0)
    _out(CRD+l+'.html','<!--META '+json.dumps({'title':T(l)['c01'],'desc':T(l)['c02']},ensure_ascii=False)+'-->\n<style>#cr{--crf:'+F+'}'+scope(st[2])+'</style>\n<div id="cr">'+t[i:j]+t[a:b]+'</div>\n'+tag+'\n')
if not FFG: _w=ek
for l in only: career(l)
if not FFG:
    d=set(_CSS.values());import collections as _c
    if len(d)>1:
        A=sorted(d,key=len);n=next(i for i in range(len(A[0])) if A[0][i]!=A[1][i]);print([x[n-80:n+120] for x in A],[ [l for l in _CSS if _CSS[l]==x][:60] for x in A])
    assert len(d)==1,('सब भाषाओं का ढाँचा एक नहीं',len(d))
    _out('assets/apt-cr.css','/* /assets/apt-cr.css : करियर टेस्ट के पन्ने पर "दुनिया के 10 टेस्ट" और "और जानना है?" का रूप। build_career_naya.py बनाता है; हाथ से न बदलें। */\n'+d.pop()+'\n')
print('🏁 build_career_naya v1.0 :',len(only),'भाषाएँ','' if not bad and not stale else '❌ कमी %d, बासी %d'%(bad,stale));sys.exit(1 if bad or stale else 0)
