// फ़ोटो, 15 सेकंड का वीडियो और आवाज़: सब फ़ोन में ही छोटे होते हैं, तब भेजे जाते हैं।
export const HAD=15;
const pick=l=>l.find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||'';
const vt=()=>pick(['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']);
const at=()=>pick(['audio/mp4','audio/webm;codecs=opus','audio/webm']);
export function rec(stream,video,sec,onSec,onEnd){
  const t=video?vt():at(),r=new MediaRecorder(stream,Object.assign({audioBitsPerSecond:48000},t?{mimeType:t}:{},video?{videoBitsPerSecond:700000}:{})),c=[];let n=0,iv;
  r.ondataavailable=e=>e.data.size&&c.push(e.data);
  r.onstop=()=>{clearInterval(iv);onEnd(new Blob(c,{type:(r.mimeType||t||(video?'video/webm':'audio/webm')).split(';')[0]}))};
  r.start(500);onSec(0);iv=setInterval(()=>{n++;onSec(n);if(n>=sec&&r.state!=='inactive')r.stop()},1000);
  return ()=>r.state!=='inactive'&&r.stop();
}
export async function photo(src){ // src: File या <video>
  let w,h,i=src;
  if(src instanceof Blob){i=await createImageBitmap(src,{imageOrientation:'from-image'}).catch(()=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=()=>no(new Error('photo'));m.src=URL.createObjectURL(src)}));w=i.width;h=i.height}
  else{w=src.videoWidth;h=src.videoHeight}
  const k=Math.min(1,1024/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
  c.getContext('2d').drawImage(i,0,0,c.width,c.height);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('photo')),'image/jpeg',.72));
}
export async function chhotaVideo(file,onSec){ // दुकान के फ़ोन का बड़ा वीडियो छोटा करना
  const v=document.createElement('video');v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(file);
  await new Promise((ok,no)=>{v.onloadedmetadata=ok;v.onerror=()=>no(new Error('kholo'))});
  let L=v.duration;
  if(!isFinite(L)){v.currentTime=1e7;await new Promise(r=>{v.ondurationchange=r;setTimeout(r,2500)});L=v.duration;v.currentTime=0;await new Promise(r=>{v.onseeked=r;setTimeout(r,800)})}
  if(isFinite(L)&&L>HAD+1)throw new Error('lamba');
  if(file.size<3e6)return new Blob([file],{type:file.type||'video/mp4'});
  try{
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw 0;
    const k=Math.min(1,640/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*k/2)*2;c.height=Math.round(v.videoHeight*k/2)*2;
    const x=c.getContext('2d'),s=c.captureStream(24);
    const ac=new (window.AudioContext||window.webkitAudioContext)();await ac.resume();const o=ac.createMediaStreamDestination();ac.createMediaElementSource(v).connect(o);
    o.stream.getAudioTracks().forEach(t=>s.addTrack(t));
    let on=true;const dr=()=>{if(on){x.drawImage(v,0,0,c.width,c.height);requestAnimationFrame(dr)}};
    await v.play();dr();
    const b=await new Promise(ok=>{const stop=rec(s,true,HAD+1,onSec,ok);v.onended=stop});
    on=false;ac.close();
    if(b.size>2e4&&b.size<file.size)return b;
  }catch(e){}
  if(file.size>24e6)throw new Error('bada');
  return new Blob([file],{type:file.type||'video/mp4'});
}
