import * as fb from './fb.js';
import * as md from './media.js';
// "काम भेजो, जाँच पाओ": स्टूडेंट फ़ोटो या वीडियो भेजता है, उस्ताद जाँचता है, वर्कशॉप प्रगति देखती है।
// (28-Dec-2026, Founder 17:09) पहले यह अलग पैनल था (ffgpmt.org/panel/); अब पुराने पैनल के अंदर एक पैनल है: pnl-kaam।
// रूप अपने डिब्बे (shadow) में रहता है, इसलिए बड़े पैनल का रूप और यह एक दूसरे को नहीं बिगाड़ते।
let R=null,M=null,O=null,HOST=null,GHAR={};const $=s=>R.querySelector(s);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let me=null,U=null,K=null,links=[],wl=[],kaam={},tab='',role='',subs=[],ksub={},page=null,jn='',bhara=false,hs=[],hsOn=false,busy=false;
const RN={prashikshu:['👷','प्रशिक्षु'],ustad:['🔧','उस्ताद'],workshop:['🏠','वर्कशॉप']};
const TB={prashikshu:[['ghar','🏠','मेरा काम'],['path','📚','सब पाठ']],
 ustad:[['jaanch','🔔','जाँच'],['log','👷','प्रशिक्षु'],['jodo','➕','जोड़ो'],['hisab','₹','हिसाब']],
 workshop:[['log','📊','प्रगति'],['ust','🔧','उस्ताद'],['hisab','₹','हिसाब']]};
const ls={g:k=>{try{return localStorage.getItem(k)}catch(x){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(x){}}};
let tt;const toast=s=>{$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('#toast').hidden=true,3800)};
const bolo=s=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='hi-IN';u.rate=.92;speechSynthesis.speak(u)}catch(x){}};
const ER={'auth/invalid-credential':'ईमेल या पासवर्ड ग़लत है।','auth/email-already-in-use':'इस ईमेल का खाता पहले से है। "अंदर आओ" दबाएँ।','auth/weak-password':'पासवर्ड कम से कम 6 अक्षर का रखें।','auth/invalid-email':'ईमेल सही नहीं है।','auth/popup-closed-by-user':'Google की खिड़की बंद हो गई। फिर दबाएँ।','auth/popup-blocked':'फ़ोन ने Google की खिड़की रोक दी। फिर दबाएँ।','auth/network-request-failed':'इंटरनेट नहीं है।','auth/too-many-requests':'बहुत बार कोशिश हुई। थोड़ी देर बाद करें।','permission-denied':'इसकी अनुमति नहीं है।','storage/unauthorized':'फ़ाइल भेजने की अनुमति नहीं मिली।','unavailable':'इंटरनेट नहीं है।'};
const bad=x=>{console.error(x);toast(ER[x&&x.code]||'काम नहीं हुआ। इंटरनेट देखकर फिर करें।')};
const run=async(b,f)=>{if(busy)return;busy=true;if(b)b.disabled=true;try{await f()}catch(x){bad(x)}finally{busy=false;if(b)b.disabled=false}};
const on=(s,f,r=M)=>r.querySelectorAll(s).forEach(b=>b.onclick=ev=>f(b,ev));
const P=id=>K.path.find(p=>p.id===id);
const nd=l=>Object.keys(l.done||{}).length;
const pct=l=>{const n=nd(l),x=n/K.path.length*100;return n&&x<1?'1':String(Math.floor(x))};
const bar=l=>`<div class="bar"><i style="width:${pct(l)}%"></i></div>`;
const tel=(n,t)=>n?`<a class="btn blue" href="tel:${e(n)}">📞 ${t}</a>`:'';
const ph=v=>{v=v.replace(/\D/g,'');if(v.length===12&&v.startsWith('91'))v=v.slice(2);if(v.length===11&&v[0]==='0')v=v.slice(1);return /^[6-9]\d{9}$/.test(v)?'+91'+v:''};
const TG={done:['t-done','✅ पूरा हुआ'],redo:['t-redo','🔁 दोबारा करो'],sent:['t-sent','⏳ उस्ताद देख रहे हैं'],no:['t-no','⬜ बाकी है']};
const stat=(l,id)=>l.done&&l.done[id]?'done':(kaam[l.id]&&kaam[l.id][id]&&kaam[l.id][id].status)||'no';
const tag=s=>`<span class="tag ${TG[s][0]}">${TG[s][1]}</span>`;
const act=()=>links.find(l=>l.traineeUid===me.uid&&l.status==='active');

async function aaya(){
  me=fb.kaun();if(!me)return;role=GHAR.role;
  M.innerHTML='<p class="wait">खुल रहा है…</p>';
  try{K=K||await (await fetch(new URL('two-wheeler-hi.json',import.meta.url))).json();U=await fb.get('users/'+me.uid)}catch(x){M.innerHTML='<p class="wait err">जानकारी नहीं खुली। इंटरनेट देखकर यह पैनल दोबारा खोलें।</p>';bad(x);U=null;return}
  // नाम, मोबाइल और भूमिका पुराने पैनल से; दोबारा कुछ नहीं पूछा जाता। जो कमी हो, सिर्फ़ वही पूछी जाती है।
  const n=(U&&U.naam)||String(GHAR.naam||'').trim(),t=(U&&U.phone)||ph(String(GHAR.phone||'')),w=(U&&U.wsNaam)||String(GHAR.ws||'').trim();
  if(!n||!t||(role==='workshop'&&!w))return naya(n,t,w);
  try{await likho(n,t,w)}catch(x){M.innerHTML='<p class="wait err">जानकारी नहीं खुली। इंटरनेट देखकर यह पैनल दोबारा खोलें।</p>';return bad(x)}
  shuru();
}
async function likho(n,t,w){
  if(!U||!U.code){let c;for(let i=0;i<5;i++){c=kod();if(!await fb.get('codes/'+c))break}
    const v={naam:n.slice(0,60),phone:t,code:c,roles:[role],ws:'',wsNaam:w.slice(0,80),banaya:Date.now()};
    await fb.batch([['set','codes/'+c,{uid:me.uid,naam:v.naam}],['set','users/'+me.uid,v]]);U=v}
  else if(!(U.roles||[]).includes(role)||(role==='workshop'&&!U.wsNaam)){const v={roles:[...new Set([...(U.roles||[]),role])]};if(w)v.wsNaam=w.slice(0,80);await fb.update('users/'+me.uid,v);Object.assign(U,v)}
  await apni();
}
const kod=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint32Array(6));return [...r].map(x=>a[x%a.length]).join('')};
function naya(n,t,w){
  M.innerHTML=`<h1>एक बार यह भर दो</h1><form class="card" id="f">${n?'':`<label for="na">पूरा नाम</label><input id="na" maxlength="60" required>`}${t?'':`<label for="ph">मोबाइल नंबर</label><input id="ph" type="tel" inputmode="numeric" maxlength="14" required>`}${role==='workshop'&&!w?`<label for="wn">वर्कशॉप का नाम</label><input id="wn" maxlength="80" required>`:''}<p class="err" id="er"></p><button class="btn">आगे बढ़ो</button></form>`;
  $('#f').onsubmit=ev=>{ev.preventDefault();const n1=n||$('#na').value.trim(),t1=t||ph($('#ph').value),w1=w||($('#wn')?$('#wn').value.trim():'');
    const m=!n1?'पूरा नाम लिखो।':!t1?'10 अंक का मोबाइल नंबर लिखो।':role==='workshop'&&!w1?'वर्कशॉप का नाम लिखो।':'';$('#er').textContent=m;if(m)return;
    run(ev.submitter,async()=>{await likho(n1,t1,w1);shuru()})};
}
async function apni(){ // एक ही आदमी उस्ताद और वर्कशॉप, दोनों हो
  if(U.roles.includes('ustad')&&U.roles.includes('workshop')&&!U.ws){
    const p='wlinks/'+me.uid+'_'+me.uid;
    if(!await fb.get(p))await fb.set(p,{ustadUid:me.uid,ustadNaam:U.naam,ustadPhone:U.phone,workshopUid:me.uid,workshopNaam:U.wsNaam,workshopPhone:U.phone,status:'active'});
    await fb.update('users/'+me.uid,{ws:me.uid});U.ws=me.uid;
  }
}
function shuru(){
  tab=TB[role][0][0];
  const f={},put=(k,a)=>{f[k]=a;links=Object.values(Object.fromEntries(Object.values(f).flat().map(l=>[l.id,l])));kaamSuno();dikhao()};
  if(role==='prashikshu')subs.push(fb.list('links',[['traineeUid','==',me.uid]],a=>{bhara=true;put('t',a)}));
  if(role==='ustad'){subs.push(fb.list('links',[['ustadUid','==',me.uid]],a=>put('u',a)));subs.push(fb.list('wlinks',[['ustadUid','==',me.uid]],a=>{wa.u=a;wsab()}))}
  if(role==='workshop'){subs.push(fb.list('links',[['workshopUid','==',me.uid]],a=>put('w',a)));subs.push(fb.list('wlinks',[['workshopUid','==',me.uid]],a=>{wa.w=a;wsab()}))}
  const p=ls.g('acs-path');if(p&&role==='prashikshu'){const x=K.path.find(z=>z.f===p);if(x)page={id:x.id};ls.s('acs-path','')}
  dikhao();
}
let wa={u:[],w:[]};const wsab=()=>{wl=Object.values(Object.fromEntries([...wa.u,...wa.w].map(l=>[l.id,l])));dikhao()};
function kaamSuno(){links.forEach(l=>{if(l.status==='active'&&!ksub[l.id]){ksub[l.id]=fb.list('links/'+l.id+'/kaam',[],a=>{kaam[l.id]=Object.fromEntries(a.map(x=>[x.id,x]));dikhao()})}})}
const mine=()=>links.filter(l=>l.status==='active'&&(role==='ustad'?l.ustadUid:l.workshopUid)===me.uid);
const queue=()=>links.filter(l=>l.status==='active'&&l.ustadUid===me.uid).flatMap(l=>Object.values(kaam[l.id]||{}).filter(k=>k.status==='sent').map(k=>({l,k}))).sort((a,b)=>a.k.bheja-b.k.bheja);
const go=(t,p=null)=>{if(t)tab=t;page=p;dikhao(true);HOST.scrollIntoView({block:'start'})};
let last='';
function dikhao(f){
  if(!U)return;const n=role==='ustad'?queue().length:0,wn=wl.filter(w=>w.workshopUid===me.uid&&w.status==='pending').length;
  $('#nav').innerHTML=TB[role].map(([k,i,t])=>`<button data-t="${k}" class="${k===tab?'on':''}"><i>${i}</i>${t}${k==='jaanch'&&n?`<em>${n}</em>`:k==='ust'&&wn?`<em>${wn}</em>`:''}</button>`).join('');
  $('#nav').querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.t));
  const a=R.activeElement;if(!f&&a&&M.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return; // लिखते समय पन्ना न बदले
  const h=page?(role==='prashikshu'?vPath():role==='ustad'?vJaanch():vProg()):V[role+'-'+tab]();
  if(!f&&h[0]===last)return;last=h[0];const op=[...M.querySelectorAll('details[open]')].map(d=>d.dataset.k);
  M.innerHTML=h[0];if(!f)M.querySelectorAll('details').forEach(d=>{if(op.includes(d.dataset.k))d.open=true});
  on('[data-bol]',b=>bolo(b.dataset.bol));on('[data-go]',b=>go(null,JSON.parse(b.dataset.go)));on('[data-back]',()=>go(tab));
  M.querySelectorAll('[data-src]').forEach(async m=>{try{m.src=await fb.url(m.dataset.src)}catch(x){m.outerHTML='<p class="err">फ़ाइल नहीं खुली।</p>'}});
  h[1]&&h[1]();
}
const RUKO='<p class="wait">खुल रहा है…</p>';
const BK='<button class="sm" data-back>← वापस</button><div style="height:12px"></div>';
const media=k=>(k.files||[]).map(f=>f.v?`<video controls playsinline preload="metadata" data-src="${e(f.f)}"></video>`:`<img class="pic" alt="प्रशिक्षु की भेजी फ़ोटो" data-src="${e(f.f)}">`).join('');
let gd=[]; // अभी भेजी जाने वाली फ़ाइलें (ज़्यादा से ज़्यादा 4)
const sudhar=k=>(k.note?`<p class="big">${e(k.note)}</p>`:'')+(k.voice?`<p><b>उस्ताद की आवाज़ सुनो:</b></p><audio controls data-src="${e(k.voice)}"></audio>`:'');
const J=o=>e(JSON.stringify(o));
const pathRow=(l,p,x={})=>{const s=stat(l,p.id);return `<button class="row" data-go="${J({id:p.id,...x})}"><span>${TG[s][1].split(' ')[0]}</span><span>${e(p.t)}<small>पाठ ${e(p.p)}</small></span></button>`};
const sab=(l,x)=>K.ch.map((c,i)=>{const a=K.path.filter(p=>p.c===i),d=a.filter(p=>stat(l,p.id)==='done').length;return `<details data-k="c${i}"><summary>${e(c)} · ${d}/${a.length}</summary>${a.map(p=>pathRow(l,p,x)).join('')}</details>`}).join('');
const V={
 'prashikshu-ghar'(){if(!bhara)return [RUKO];
  const nv=links.filter(l=>l.traineeUid===me.uid&&l.status==='pending'),l=act();
  let h=nv.map(n=>`<div class="card"><h2>🔧 उस्ताद ${e(n.ustadNaam)} तुम्हें जोड़ना चाहते हैं</h2>${n.workshopNaam?`<p>वर्कशॉप: ${e(n.workshopNaam)}</p>`:''}<p>"हाँ" दबाने पर तुम्हारा मोबाइल नंबर उस्ताद${n.workshopNaam?' और वर्कशॉप':''} को दिखेगा।</p><button class="btn" data-h="${n.id}">हाँ, मुझे जोड़ो</button><button class="btn line" data-n="${n.id}">नहीं</button></div>`).join('');
  if(!l){h+=`<h1 class="mid">उस्ताद से जुड़ो</h1><div class="card mid"><p class="big">उस्ताद को अपना प्रमाण पत्र और यह कोड दिखाओ।</p><div class="kod">${e(U.code)}</div><button class="sm" data-bol="उस्ताद को अपना प्रमाण पत्र और यह कोड दिखाओ।">🔊 सुनो</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('उस्ताद जी, मेरा ACS कोड: '+U.code+' ('+U.naam+')')}">व्हाट्सऐप पर कोड भेजो</a></div>`}
  else{const p=K.path.find(x=>stat(l,x.id)==='redo')||K.path.find(x=>stat(l,x.id)==='no'),r=p&&stat(l,p.id)==='redo';
   h+=`<div class="card mid"><div class="pc">${pct(l)}%</div>${bar(l)}<p>${nd(l)} पाठ पूरे, कुल ${K.path.length}</p></div>`+(p?`<div class="card"><span class="tag ${r?'t-redo':'t-no'}">${r?'🔁 इसे दोबारा करो':'👉 अब यह पाठ करो'}</span><h1>${e(p.t)}</h1><button class="btn" data-go="${J({id:p.id})}">पाठ का काम खोलो</button></div>`:'<div class="card mid"><h1>🎉 सब पाठ भेज दिए!</h1></div>')+tel(l.ustadPhone,'उस्ताद को फ़ोन करो')}
  return [h,()=>{on('[data-h]',b=>run(b,()=>fb.update('links/'+b.dataset.h,{status:'active',traineePhone:U.phone,traineeNaam:U.naam,haan:Date.now()})));on('[data-n]',b=>run(b,()=>fb.update('links/'+b.dataset.n,{status:'no'})))}]},
 'prashikshu-path'(){const l=act()||{id:'',done:{}};return [`<h1>सब पाठ</h1>${sab(l)}`]},
 'ustad-hisab':vHisab,'workshop-hisab':vHisab,
 'ustad-jaanch'(){const a=queue();return [`<h1>जाँचने वाले काम</h1>`+(a.length?a.map(({l,k})=>`<button class="row" data-go="${J({l:l.id,id:k.id})}"><span>${(k.files||[]).some(f=>f.v)?'🎬':'📷'}</span><span>${e(l.traineeNaam)}<small>${e(P(k.id)?.t)}</small></span></button>`).join(''):`<div class="card mid"><p class="big">अभी कोई नया काम नहीं आया।</p></div>`)]},
 'ustad-log':vLog,'workshop-log':vLog,
 'ustad-jodo'(){
  const w=wl.find(x=>x.ustadUid===me.uid&&x.workshopUid===U.ws),pn=links.filter(l=>l.ustadUid===me.uid&&l.status!=='active');
  return [`<h1>प्रशिक्षु को जोड़ो</h1><form class="card" id="f"><p>पहले उसका प्रमाण पत्र देखो, फिर दोनों नंबर लिखो।</p><label for="kc">प्रशिक्षु का कोड (6 अक्षर)</label><input id="kc" maxlength="6" autocapitalize="characters" autocomplete="off" required><label for="ct">प्रमाण पत्र का नंबर</label><input id="ct" maxlength="20" autocapitalize="characters" autocomplete="off" placeholder="ACS-CC-2026-AB12CD" required><button class="btn blue" type="button" id="vf">🔍 प्रमाण पत्र असली है? जाँचो</button><p class="err" id="er"></p><button class="btn">जोड़ो</button></form>
  ${pn.map(l=>`<div class="row"><span>${l.status==='no'?'❌':'⏳'}</span><span>${e(l.traineeNaam)}<small>${l.status==='no'?'प्रशिक्षु ने मना किया':'प्रशिक्षु की "हाँ" बाकी है'}</small></span></div>`).join('')}
  <div class="card"><h2>🏠 मेरी वर्कशॉप</h2>${w?`<p class="big">${e(w.workshopNaam||'')} ${w.status==='active'?'✅':w.status==='no'?'❌ मना किया':'⏳ वर्कशॉप की "हाँ" बाकी है'}</p>`:''}${w&&w.status!=='no'?'':`<form id="wf"><label for="wc">वर्कशॉप का कोड (6 अक्षर)</label><input id="wc" maxlength="6" autocapitalize="characters" autocomplete="off" required><p class="err" id="we"></p><button class="btn blue">वर्कशॉप से जुड़ो</button></form>`}</div>`,()=>{
   const CN=/^ACS-CC-\d{4}-[A-Z0-9]{6}$/,cn=()=>$('#ct').value.toUpperCase().replace(/\s+/g,'');
   on('#vf',()=>{const c=cn();if(!CN.test(c))return $('#er').textContent='प्रमाण पत्र का नंबर ऐसा होता है: ACS-CC-2026-AB12CD';$('#er').textContent='';jn=c;window.open('https://acslearn.com/verify/?cert='+encodeURIComponent(c),'_blank','noopener')});
   $('#f').onsubmit=ev=>{ev.preventDefault();const c=$('#kc').value.trim().toUpperCase(),ct=cn(),E=s=>$('#er').textContent=s;E('');if(c.length!==6)return E('कोड 6 अक्षर का होता है।');if(!CN.test(ct))return E('प्रमाण पत्र का नंबर ऐसा होता है: ACS-CC-2026-AB12CD');if(jn!==ct)return E('पहले "जाँचो" दबाकर देखो कि प्रमाण पत्र असली है और नाम वही है।');
    run(ev.submitter,async()=>{const x=await fb.get('codes/'+c);if(!x)return E('यह कोड नहीं मिला।');if(x.uid===me.uid)return E('यह तुम्हारा अपना कोड है।');
     const id=x.uid+'_'+me.uid,o=links.find(l=>l.id===id);if(o&&o.status!=='no')return E(o.status==='active'?'यह प्रशिक्षु पहले से जुड़ा है।':'न्योता भेजा जा चुका है।');
     const W=w&&w.status==='active'?w:null;
     if(o)await fb.update('links/'+id,{status:'pending',cert:ct});
     else await fb.set('links/'+id,{traineeUid:x.uid,traineeNaam:x.naam,traineePhone:'',ustadUid:me.uid,ustadNaam:U.naam,ustadPhone:U.phone,workshopUid:W?W.workshopUid:'',workshopNaam:W?W.workshopNaam:'',workshopPhone:W?W.workshopPhone:'',kors:'two-wheeler-hi',cert:ct,status:'pending',done:{},bana:Date.now()});
     (R.activeElement&&R.activeElement.blur());toast(x.naam+' को न्योता भेज दिया। वह अपने फ़ोन में "हाँ" दबाए।');dikhao(true)})};
   const wf=$('#wf');if(wf)wf.onsubmit=ev=>{ev.preventDefault();const c=$('#wc').value.trim().toUpperCase(),E=s=>$('#we').textContent=s;E('');if(c.length!==6)return E('कोड 6 अक्षर का होता है।');
    run(ev.submitter,async()=>{const x=await fb.get('codes/'+c);if(!x)return E('यह कोड नहीं मिला।');const p='wlinks/'+me.uid+'_'+x.uid;if(await fb.get(p))return E('इस वर्कशॉप को न्योता पहले ही जा चुका है।');
     await fb.set(p,{ustadUid:me.uid,ustadNaam:U.naam,ustadPhone:U.phone,workshopUid:x.uid,workshopNaam:x.naam,workshopPhone:'',status:x.uid===me.uid?'active':'pending'});await fb.update('users/'+me.uid,{ws:x.uid});U.ws=x.uid;(R.activeElement&&R.activeElement.blur());toast('वर्कशॉप को न्योता भेज दिया।');dikhao(true)})}}]},
 'workshop-ust'(){const a=wl.filter(x=>x.workshopUid===me.uid);return [`<h1>मेरे उस्ताद</h1><div class="card mid"><p>उस्ताद को यह कोड दो:</p><div class="kod">${e(U.code)}</div></div>`+a.map(w=>`<div class="card"><h2>🔧 ${e(w.ustadNaam)}</h2>${w.status==='pending'?`<p>आपकी वर्कशॉप से जुड़ना चाहते हैं।</p><button class="btn" data-h="${w.id}">हाँ, जोड़ो</button><button class="btn line" data-n="${w.id}">नहीं</button>`:w.status==='active'?(w.ustadUid===me.uid?'<p>यह आप ख़ुद हैं।</p>':tel(w.ustadPhone,'फ़ोन करो')):'<p>मना किया।</p>'}</div>`).join(''),()=>{on('[data-h]',b=>run(b,()=>fb.update('wlinks/'+b.dataset.h,{status:'active',workshopPhone:U.phone,workshopNaam:U.wsNaam||U.naam})));on('[data-n]',b=>run(b,()=>fb.update('wlinks/'+b.dataset.n,{status:'no'})))}]}
};
function vLog(){const a=mine();return [`<h1>${role==='ustad'?'मेरे प्रशिक्षु':'प्रशिक्षुओं की प्रगति'}</h1>`+(a.length?a.map(l=>`<div class="card"><h2>👷 ${e(l.traineeNaam)}</h2><div class="pc">${pct(l)}%</div>${bar(l)}<p>${nd(l)} पाठ पूरे, कुल ${K.path.length}</p><button class="btn" data-go="${J({l:l.id})}">कौन-सा पाठ पूरा, कौन-सा बाकी</button></div>`).join(''):`<div class="card mid"><p class="big">${role==='ustad'?'"जोड़ो" दबाकर पहला प्रशिक्षु जोड़ो।':'जब आपका उस्ताद प्रशिक्षु जोड़ेगा, वह यहाँ दिखेगा।'}</p></div>`)]}
function vProg(){const l=links.find(x=>x.id===page.l);if(!l)return [BK];if(page.id)return vEk(l);
  return [`${BK}<h1>👷 ${e(l.traineeNaam)}: ${pct(l)}%</h1>${bar(l)}<div class="two">${tel(l.traineePhone,'प्रशिक्षु को')}${role==='workshop'&&l.ustadUid!==me.uid?tel(l.ustadPhone,'उस्ताद को'):''}</div><p>प्रमाण पत्र नंबर: ${e(l.cert)}</p><div style="height:8px"></div>${sab(l,{l:l.id})}`]}
function vEk(l){const p=P(page.id),k=(kaam[l.id]||{})[p.id];return [`<button class="sm" id="bk">← वापस</button><div style="height:12px"></div>${tag(stat(l,p.id))}<h1>${e(p.t)}</h1>${k?media(k)+sudhar(k):'<div class="card"><p class="big">अभी कुछ नहीं भेजा गया।</p></div>'}<div class="nd"><b>${role==='ustad'?'उस्ताद':'वर्कशॉप'} के लिए निर्देश:</b><br>${e(role==='ustad'?p.u:p.w)}</div>`,()=>on('#bk',()=>go(null,{l:l.id}))]}
function vJaanch(){const l=links.find(x=>x.id===page.l);if(!l)return [BK];if(!page.id)return vProg();const p=P(page.id),k=(kaam[l.id]||{})[p.id];if(!k||k.status!=='sent')return vEk(l);
  return [`${BK}<h2>👷 ${e(l.traineeNaam)}</h2><h1>${e(p.t)}</h1>${media(k)}<div class="nd"><b>काम यह था:</b><br>${e(p.k)}</div><button class="btn" id="ok">✅ सही है, पाठ पूरा</button><button class="btn red" id="no">🔁 दोबारा करो</button>`,()=>{
   on('#ok',b=>run(b,async()=>{await fb.batch([['update','links/'+l.id+'/kaam/'+p.id,{status:'done',dekha:Date.now()}],['update','links/'+l.id,{['done.'+p.id]:Date.now(),last:Date.now()}]]);toast('पाठ पूरा हुआ ✅');go('jaanch')}));
   on('#no',()=>sudharSheet(l,p))}]}
function band(){O.hidden=true;O.innerHTML=''}
function sudharSheet(l,p){let vb=null,stop=null,st=null;O.hidden=false;O.innerHTML=`<div class="sheet"><button class="x">✕</button><h2>क्या सुधारना है?</h2><button class="btn blue" id="mic">🎙️ बोलकर बताओ</button><div id="vp"></div><label for="nt">या लिखो</label><textarea id="nt" rows="2" maxlength="300"></textarea><button class="btn" id="bh">प्रशिक्षु को भेजो</button></div>`;
  const off=()=>{st&&st.getTracks().forEach(t=>t.stop());st=null};
  on('.x',()=>{stop&&stop();off();band()},O);
  on('#mic',async b=>{if(stop){stop();return}try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(x){return toast('माइक की अनुमति दें।')}
    stop=md.rec(st,false,45,s=>b.textContent='⏹ रुको ('+s+' सेकंड)',bl=>{stop=null;off();vb=bl;b.textContent='🎙️ फिर से बोलो';const v=O.querySelector('#vp');if(v)v.innerHTML=`<audio controls src="${URL.createObjectURL(bl)}"></audio>`})},O);
  on('#bh',b=>{const n=O.querySelector('#nt').value.trim();if(stop)return toast('पहले रिकॉर्डिंग रोकें।');if(!n&&!vb)return toast('बोलकर या लिखकर सुधार बताओ।');
    run(b,async()=>{let f='';if(vb){f=`awaz/${l.traineeUid}/${me.uid}/${p.id}/${Date.now()}.${/mp4/.test(vb.type)?'m4a':'webm'}`;await fb.upload(f,vb)}
     await fb.update('links/'+l.id+'/kaam/'+p.id,{status:'redo',note:n,voice:f,dekha:Date.now()});band();toast('सुधार भेज दिया।');go('jaanch')})},O)}
function vPath(){if(!bhara)return [RUKO];const l=act(),p=P(page.id);if(!l)return [`${BK}<h1>${e(p.t)}</h1><div class="nd big">${e(p.k)}</div><div class="card"><p class="big">पहले उस्ताद से जुड़ो, फिर फ़ोटो या वीडियो भेज पाओगे।</p><button class="btn" id="jd">उस्ताद से जुड़ो</button></div>`,()=>on('#jd',()=>go('ghar'))];
  const s=stat(l,p.id),k=(kaam[l.id]||{})[p.id];
  return [`${BK}${tag(s)}<h1>${e(p.t)}</h1><div class="nd big">${e(p.k)}<br><button class="sm" data-bol="${e(p.k)}">🔊 सुनो</button></div>${s==='redo'?`<div class="card"><h2>🔧 उस्ताद ने कहा:</h2>${sudhar(k)}</div>`:''}${s!=='done'?`<button class="btn" id="up">📷 फ़ोटो / वीडियो ${s==='no'?'अपलोड करो':'दोबारा भेजो'}</button>`:''}${k?media(k):''}<a class="btn line" href="https://acslearn.com/courses/hi/two-wheeler/${e(p.f)}.html" target="_blank" rel="noopener">📖 पाठ पढ़ो</a>`,()=>on('#up',()=>{gd=[];chuno(l,p)})]}
function chuno(l,p){O.hidden=false;O.innerHTML=`<div class="sheet"><button class="x">✕</button><h2>कहाँ से भेजना है?</h2><button class="btn" id="c">📷 कैमरा चालू करो</button><button class="btn blue" id="s">🖼️ मोबाइल में रखी फ़ाइल</button><input type="file" id="fi" accept="image/*,video/*" hidden><p>वीडियो 15 सेकंड तक का ही जाएगा।</p></div>`;
  on('.x',()=>gd.length?dikhaGd(l,p):band(),O);on('#c',()=>camera(l,p),O);on('#s',()=>O.querySelector('#fi').click(),O);
  O.querySelector('#fi').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;const sh=O.querySelector('.sheet');sh.innerHTML='<h2 id="ch">तैयार हो रहा है…</h2>';
    try{const v=f.type.startsWith('video/'),b=v?await md.chhotaVideo(f,s=>{const c=O.querySelector('#ch');if(c)c.textContent='वीडियो छोटा हो रहा है… '+s+' सेकंड'}):await md.photo(f);dekho(l,p,b,v)}
    catch(x){const m=x.message;sh.innerHTML=`<h2>${m==='lamba'?'यह वीडियो 15 सेकंड से लंबा है।':m==='bada'?'यह वीडियो बहुत बड़ा है।':'यह फ़ाइल नहीं खुली।'}</h2><p class="big">${m==='lamba'||m==='bada'?'कैमरा बटन से छोटा वीडियो बनाओ।':'दूसरी फ़ोटो या वीडियो चुनो।'}</p><button class="btn" id="ag">ठीक है</button>`;on('#ag',()=>chuno(l,p),O)}}}
async function camera(l,p,face='environment'){let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:640},height:{ideal:480}},audio:true})}
  catch(x){try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:face}})}catch(y){return toast('कैमरे की अनुमति दें, या मोबाइल में रखी फ़ाइल चुनें।')}}
  O.innerHTML=`<div class="cam"><video autoplay playsinline muted></video><div class="sec" hidden></div><div class="ctl"><div class="two"><button class="btn blue" id="fo">📷 फ़ोटो</button><button class="btn red" id="vi">🎬 वीडियो</button></div><button class="btn line" id="bn">✕ बंद करो</button></div></div>`;
  const v=O.querySelector('video'),sc=O.querySelector('.sec');v.srcObject=st;let stop=null,chh=false;const off=()=>st.getTracks().forEach(t=>t.stop());
  on('#bn',()=>{chh=true;stop&&stop();off();gd.length?dikhaGd(l,p):band()},O);
  on('#fo',async()=>{if(stop||!v.videoWidth)return;const b=await md.photo(v);off();dekho(l,p,b,false)},O);
  on('#vi',b=>{if(stop)return stop();O.querySelector('#fo').disabled=true;sc.hidden=false;b.textContent='⏹ रोको';stop=md.rec(st,true,md.HAD,s=>sc.textContent=s+' / '+md.HAD,bl=>{off();if(!chh)dekho(l,p,bl,true)})},O)}
function dekho(l,p,b,v){gd.push({b,v});dikhaGd(l,p)}
function dikhaGd(l,p){O.innerHTML=`<div class="sheet"><h2>ठीक आया? देख लो।</h2>${gd.map((g,i)=>`<div class="fx">${g.v?`<video controls playsinline src="${URL.createObjectURL(g.b)}"></video>`:`<img class="pic" alt="" src="${URL.createObjectURL(g.b)}">`}<button class="sm" data-d="${i}">🗑️ हटाओ</button></div>`).join('')}<button class="btn" id="bh">✅ उस्ताद को भेजो</button>${gd.length<4?'<button class="btn line" id="fr">➕ एक और फ़ोटो / वीडियो</button>':''}<button class="sm" id="cn">बंद करो</button></div>`;
  on('#fr',()=>chuno(l,p),O);on('#cn',band,O);on('[data-d]',b=>{gd.splice(+b.dataset.d,1);gd.length?dikhaGd(l,p):chuno(l,p)},O);
  on('#bh',b0=>run(b0,async()=>{const fs=[];for(let i=0;i<gd.length;i++){const g=gd[i],x=g.v?(/mp4|quicktime/.test(g.b.type)?'mp4':'webm'):'jpg',f=`saboot/${me.uid}/${l.ustadUid}/${l.workshopUid||'-'}/${p.id}/${Date.now()}-${i}.${x}`;
      await fb.upload(f,g.b,n=>b0.textContent=`जा रहा है… ${i+1}/${gd.length} (${n}%)`);fs.push({f,v:g.v})}
    const o=(kaam[l.id]||{})[p.id],d={status:'sent',files:fs,bheja:Date.now(),baar:(o?.baar||0)+1,note:'',voice:''};
    await (o?fb.update:fb.set)('links/'+l.id+'/kaam/'+p.id,d);gd=[];band();toast('उस्ताद को भेज दिया ✅');go('ghar')}).then(()=>{if(b0.isConnected)b0.textContent='✅ उस्ताद को भेजो'}),O)}
const rs=n=>'₹'+Number(n).toLocaleString('en-IN');
function vHisab(){if(!hsOn){hsOn=true;subs.push(fb.list('hisab/'+me.uid+'/entries',[],a=>{hs=a.sort((x,y)=>y.din-x.din);dikhao()}))}
  const t=k=>hs.filter(x=>x.kya===k).reduce((s,x)=>s+x.rs,0),nm={};hs.forEach(x=>{if(x.kya!=='diya'){nm[x.naam]=(nm[x.naam]||0)+(x.kya==='lena'?x.rs:-x.rs)}});const bk=Object.entries(nm).filter(x=>x[1]>0);
  return [`<h1>₹ पैसे का हिसाब</h1><div class="sum"><div>मिला<b>${rs(t('mila'))}</b></div><div>ख़र्च<b>${rs(t('diya'))}</b></div><div>बचा<b>${rs(t('mila')-t('diya'))}</b></div></div>${bk.length?`<div class="card"><h2>जिनसे लेना बाकी है</h2>${bk.map(x=>`<p>${e(x[0])}: <b>${rs(x[1])}</b></p>`).join('')}</div>`:''}
  <form class="card" id="f"><h2>नया हिसाब लिखो</h2><label for="ky">क्या हुआ</label><select id="ky"><option value="mila">पैसा मिला</option><option value="lena">पैसा लेना है</option><option value="diya">ख़र्च किया</option></select><label for="nm">किसका</label><input id="nm" list="nl" maxlength="60" required><datalist id="nl">${[...new Set(mine().map(l=>l.traineeNaam).concat(hs.map(x=>x.naam)))].map(x=>`<option>${e(x)}</option>`).join('')}</datalist><label for="ru">कितने रुपये</label><input id="ru" type="number" inputmode="numeric" min="1" max="10000000" step="1" required><button class="btn">लिख दो</button></form>
  ${hs.slice(0,50).map(x=>`<div class="row"><span>${x.kya==='mila'?'🟢':x.kya==='lena'?'🟡':'🔴'}</span><span>${e(x.naam)}: <b>${rs(x.rs)}</b><small>${{mila:'मिला',lena:'लेना है',diya:'ख़र्च'}[x.kya]} · ${new Date(x.din).toLocaleDateString('hi-IN')}</small></span><button class="sm" data-x="${x.id}">मिटाओ</button></div>`).join('')}`,()=>{
   $('#f').onsubmit=ev=>{ev.preventDefault();run(ev.submitter,async()=>{await fb.add('hisab/'+me.uid+'/entries',{kya:$('#ky').value,naam:$('#nm').value.trim(),rs:Math.round(+$('#ru').value),din:Date.now()});(R.activeElement&&R.activeElement.blur());toast('लिख दिया ✅');dikhao(true)})};
   on('[data-x]',b=>{if(b.dataset.s){run(b,()=>fb.del('hisab/'+me.uid+'/entries/'+b.dataset.x))}else{b.dataset.s=1;b.textContent='पक्का?'}})}]}

const NAAM={prashikshu:'📷 काम भेजो, जाँच पाओ',ustad:'📷 प्रशिक्षु का काम जाँचो',workshop:'📷 प्रशिक्षु की प्रगति'};
const LEARN=['student','jobseeker','entrepreneur'];
/* बड़े पैनल (assets/dashboard.js) का बुलावा: g = {home:'/dashboard/student/', naam, phone, ws, navGo, recount, lang} */
export function boot(g){
  const h=(g.home||'').split('/').filter(Boolean)[1],r=LEARN.includes(h)?'prashikshu':h==='ustad'||h==='workshop'?h:'';
  const box=document.querySelector('.panel');if(!r||!box||document.getElementById('pnl-kaam'))return false;
  GHAR=Object.assign({},g,{role:r});
  const p=document.createElement('div');p.className='pcard panel';p.id='pnl-kaam';p.setAttribute('data-nav',NAAM[r]);p.setAttribute('data-i18n-skip','');p.style.gridColumn='1/-1';p.style.scrollMarginTop='90px';
  p.innerHTML='<div class="ph">'+NAAM[r]+'</div><div class="kaam-ghar"></div>';
  const jagah=document.querySelector('.pnl .panel')||box;jagah.parentNode.insertBefore(p,jagah);
  HOST=p;const s=p.querySelector('.kaam-ghar').attachShadow({mode:'open'});R=s;
  s.innerHTML='<link rel="stylesheet" href="'+new URL('app.css',import.meta.url).href+'"><div id="body"><nav id="nav"></nav><div id="m"></div></div><div id="over" hidden></div><div id="toast" role="status" hidden></div>';
  M=$('#m');O=$('#over');
  // काम-सूची में बटन: "हाथ से सीखना" समूह में सबसे ऊपर; वह समूह न हो तो "मेरा काम" में, वरना "मेरा खाता" में
  const b=document.createElement('button');b.className='si';b.textContent=NAAM[r];b.setAttribute('data-go','pnl-kaam');b.setAttribute('data-i18n-skip','');b.onclick=()=>g.navGo('pnl-kaam');
  const G=k=>document.querySelector('#sideNav .nxg[data-g="'+k+'"] .nxgb'),n=G('hand')||G('work')||G('acc')||document.getElementById('sideNav');n.insertBefore(b,n.firstChild);
  const bhasha=()=>{const hi=g.lang()==='hi';b.style.display=hi?'':'none';b.classList.toggle('rhide',!hi);g.recount()};   // यह काम अभी हिंदी कोर्स का है: दूसरी भाषा के पैनल में हिंदी न दिखे
  document.addEventListener('acs-panel-lang',bhasha);bhasha();
  if(r==='prashikshu')ls.s('acs-kaam-ghar',g.home);   // naya-panel.html अगली बार सीधे इसी घर में लाए
  if(ls.g('acs-path')&&r==='prashikshu'&&g.lang()==='hi')g.navGo('pnl-kaam');   // पाठ के "फ़ोटो / वीडियो अपलोड करो" बटन से आया
  return true;
}
let khula=false;
export function kholo(){if(khula&&U){dikhao();return}khula=true;aaya()}
