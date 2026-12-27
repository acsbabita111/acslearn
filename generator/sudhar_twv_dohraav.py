# sudhar_twv_dohraav.py: purane 466 paath: chhooti baat jodna (data/twv_yaad_rakho.json) aur bhare hue dohraav ki safai.
# Chalao: repo-root se  python generator/sudhar_twv_dohraav.py   (naye regen ke baad; do baar chalana surakshit)
import re,os,json,collections,sys
D='courses/hi/two-wheeler/';add=json.load(open('generator/data/twv_yaad_rakho.json',encoding='utf8'))
CNT=collections.Counter();LOG=[]
CH=r'अध्याय-[०-९0-9]+[कख]?'
END=r'(?:है|हैं|था|थी|थे|होगा|होगी|करो|करें|रखो|रखें|चाहिए|दो|लो|जाए|हो|सके|सकें|सकता|सकती)'
ADJ='मूल्यवान व्यावहारिक आधुनिक उपयोगी सरल असरदार विशेष महत्वपूर्ण भरोसेमंद व्यावसायिक सटीक ज़रूरी अच्छा अच्छी अच्छे सुरक्षित ज़िम्मेदार सकारात्मक रोमांचक ईमानदार परिपक्व समझदार स्पष्ट सुंदर ख़ास पेशेवर संक्षिप्त मज़बूत संतुलित सुविधाजनक लोकप्रिय दूरदर्शी सम्मानजनक प्रभावशाली उन्नत'.split()
def clean(s,f):
    b=s
    def c(p,r,s,n):
        s2,k=re.subn(p,r,s);CNT[n]+=k;return s2
    # 1 "yah gahrai se samajhna bahut zaroori hai"
    s=c(r'(?:,| —|—) यह गहराई से समझना बहुत ज़रूरी है, क्योंकि ',' — यह ज़रूरी है, क्योंकि ',s,'gahrai-kyonki')
    s=c(r'(?:,| —|—) यह गहराई से समझना बहुत ज़रूरी है(?=[।]|$|\s*—|,)','',s,'gahrai')
    # 2 "…paath mein seekhi X ke baad, ab,"
    s=c(r', '+CH+r' (?:के|की|में)[^।—]{0,110}? (?:सीखे|सीखी|सीखा|सीखीं)[^।—]{0,70}? के बाद, अब,? ',', ',s,'ke-baad-ab')
    # 3 vakya ke ant ka hawala
    s=c(r'((?<![\u0900-\u097F])'+END+r')(?:,| —) यह(?:,)? '+CH+r'[^।—]{0,190}?(?:विस्तार|उदाहरण|इस्तेमाल|रूप|हिस्सा|झलक|नतीजा|अमल|नमूना) है(?=[।]|$)',r'\1',s,'hawala')
    s=c(r'((?<![\u0900-\u097F])'+END+r')(?:,| —) यह(?:,)? '+CH+r'[^।—]{0,160}? से(?:,)? (?:सीधे |सीधा |गहराई से )?(?:,)?(?:भी )?(?:जुड़ता|जुड़ती|जुड़ी|जुड़ा|मेल खाता|मेल खाती)(?: हुई| हुआ)? है(?=[।]|$)',r'\1',s,'hawala2')
    # 4 bekaar "bahut"
    s=c(r'बहुत ('+'|'.join(ADJ)+r')(?![\u0900-\u097F])(?! नहीं)',r'\1',s,'bahut')
    for w in('बहुत','सबसे'):
        s=c(r'('+w+r' (?!कम|ज़्यादा|बड़|छोट|पहल)[^\s,।—]+), '+w+r' (?!कम|ज़्यादा|बड़|छोट|पहल|आगे|ऊ|नी)(?=\S)',r'\1, ',s,'do-'+w)
    if s!=b:LOG.append((f,b,s))
    return s
def proc(f,t):
    i=t.index('<article');j=t.rindex('</article>');a=t[i:j]
    parts=re.split(r'(<(?:script|style|svg|nav)\b.*?</(?:script|style|svg|nav)>|<[^>]+>)',a,flags=re.S)
    a=''.join(p if p.startswith('<') else clean(p,f) for p in parts)
    if f in add and '📌 याद रखने की बात' not in a:
        sec='<section class="lsn-sec">\n<h2>📌 याद रखने की बात</h2>\n'+('<p>'+add[f][0]+'</p>' if len(add[f])==1 else '<ul>\n'+'\n'.join('<li>'+x+'</li>' for x in add[f])+'\n</ul>')+'\n</section>\n\n'
        k=a.index('<section class="lsn-sec lsn-video">');a=a[:k]+sec+a[k:]
    return t[:i]+a+t[j:]
n=0
for f in sorted(os.listdir(D)):
    if not f.startswith('twv-'):continue
    t=open(D+f,encoding='utf8',newline='').read();r=proc(f,t)
    if r!=t:n+=1;open(D+f,'w',encoding='utf8',newline='').write(r)
print(n,'files',dict(CNT))
