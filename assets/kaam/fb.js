// "काम भेजो, जाँच पाओ" का सर्वर वाला हिस्सा (28-Dec-2026, Founder 17:09: "उस पैनल को भी पुराने के साथ मर्ज कर दो")।
// पैनल (assets/dashboard.js) पहले से login है: वही app और वही login यहाँ भी (एक ही पता, एक ही version = एक ही app)।
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const [A,U,F,S]=await Promise.all(['app','auth','firestore','storage'].map(x=>import(V+'firebase-'+x+'.js')));
const app=A.getApp(),auth=U.getAuth(app),db=F.getFirestore(app),st=S.getStorage(app);
export const kaun=()=>auth.currentUser&&{uid:auth.currentUser.uid,email:auth.currentUser.email};
const d=s=>{const x=s.data();return x?{id:s.id,...x}:null};
export const get=async p=>d(await F.getDoc(F.doc(db,p)));
export const set=(p,v)=>F.setDoc(F.doc(db,p),v);
export const update=(p,v)=>F.updateDoc(F.doc(db,p),v);
export const add=(c,v)=>F.addDoc(F.collection(db,c),v);
export const del=p=>F.deleteDoc(F.doc(db,p));
export const batch=async ops=>{const b=F.writeBatch(db);ops.forEach(([o,p,v])=>o==='set'?b.set(F.doc(db,p),v):b.update(F.doc(db,p),v));await b.commit()};
export const list=(c,w,cb,er)=>F.onSnapshot(F.query(F.collection(db,c),...w.map(x=>F.where(...x))),q=>cb(q.docs.map(d)),er||console.error);
export const upload=(p,b,pr)=>new Promise((ok,no)=>{const t=S.uploadBytesResumable(S.ref(st,p),b,{contentType:b.type.split(';')[0]});t.on('state_changed',s=>pr&&pr(Math.round(s.bytesTransferred/s.totalBytes*100)),no,()=>ok(p))});
export const url=p=>S.getDownloadURL(S.ref(st,p));
