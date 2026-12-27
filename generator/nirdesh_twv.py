#!/usr/bin/env python3
# twv 466 पाठों में उस्ताद / वर्कशॉप / प्रशिक्षु के निर्देश जोड़ता है। दोबारा चलाने पर पुराना खंड बदलता है, दोहराता नहीं।
# चलाना: python3 generator/nirdesh_twv.py [पाठ-फ़ोल्डर]
import json,os,re,sys,html
G=os.path.dirname(os.path.abspath(__file__))
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(G,'..','courses','hi','two-wheeler')
N=json.load(open(os.path.join(G,'data','twv_nirdesh.json'),encoding='utf-8'))
CSS='<link rel="stylesheet" href="/assets/course-lesson.css">'
A,B='<!-- NIRDESH-START -->','<!-- NIRDESH-END -->'
GO='<a class="nrd-go" href="#nirdesh">📋 इस पाठ का काम देखो ↓</a>\n'
for f,d in N.items():
    p=os.path.join(D,f)
    t=open(p,encoding='utf-8',newline='').read()
    t=re.sub(A+'.*?'+B+r'\n*','',t,flags=re.S).replace(GO,'').replace(CSS+'\n<link rel="stylesheet" href="/assets/twv-nirdesh.css">',CSS)
    assert t.count(CSS)==1 and t.count('<nav class="lsn-nav"')==1 and t.count('</header>\n')>=1,f
    e=lambda k:html.escape(d[k],quote=False)
    S=(A+'\n<section class="lsn-sec nrd" id="nirdesh">\n<h2>इस पाठ का काम</h2>\n'
     '<div class="nrd-c nrd-u"><h3>🔧 उस्ताद के लिए निर्देश</h3>\n<p>'+e('ustad')+'</p></div>\n'
     '<div class="nrd-c nrd-w"><h3>🏠 वर्कशॉप के लिए निर्देश</h3>\n<p>'+e('workshop')+'</p></div>\n'
     '<div class="nrd-c nrd-p"><h3>👷 प्रशिक्षु के लिए निर्देश</h3>\n<p>'+e('prashikshu')+'</p>\n'
     '<a class="nrd-go nrd-up" href="/naya-panel.html?p='+f[:-5]+'" rel="nofollow">📷 फ़ोटो / वीडियो अपलोड करो</a>\n<p class="nrd-n">वीडियो 10-15 सेकंड का रखो।</p></div>\n</section>\n'+B+'\n')
    t=t.replace(CSS,CSS+'\n<link rel="stylesheet" href="/assets/twv-nirdesh.css">')
    i=t.index('</header>',t.index('<header class="lsn-head">')); t=t[:i]+GO+t[i:]
    t=t.replace('<nav class="lsn-nav"',S+'<nav class="lsn-nav"')
    open(p,'w',encoding='utf-8',newline='').write(t)
print(len(N),'OK')
