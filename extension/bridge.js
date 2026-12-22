// Chrome copies this entire function into the selected tab in one call.
function installVoiceRoom(name,peer){
 const key='__soraRoom072';
 if(window[key])return 'already';
 if(window.__soraRoom)return 'legacy';
 if(!navigator.mediaDevices?.getUserMedia||!navigator.mediaDevices?.getDisplayMedia)return 'unsupported';
 const md=navigator.mediaDevices,original=md.getUserMedia;
 const host=document.createElement('div'),root=host.attachShadow({mode:'closed'});
 host.style.cssText='all:initial;position:fixed;left:12px;top:12px;z-index:2147483647';

 const style=document.createElement('style');
 style.textContent='section{background:#101729;color:white;padding:12px;border:1px solid #485777;border-radius:15px;font:14px/1.6 sans-serif;box-shadow:0 5px 20px #0004}button{font:inherit;color:white;background:#2e405f;border:none;border-radius:8px;padding:6px 10px;margin:6px 4px 0 0;cursor:pointer}button:disabled{opacity:.48}button.on{background:#a93351}b{color:#86ead9}meter{width:70px;margin-left:8px}p{margin:3px 0;font-size:12px;max-width:290px}';
 root.append(style);
 const box=document.createElement('section');root.append(box);
 function add(tag,s){const el=document.createElement(tag);el.textContent=s;box.append(el);return el}
 add('b',peer+' → '+name);const meter=add('meter','');meter.max=1;
 const label=add('p','相手の通話タブだけを音声付きで選択');
 const share=add('button',peer+'を接続'),mic=add('button','自分のマイク OFF'),end=add('button','解除');
 mic.disabled=true;
 add('p','共有したタブの全音声がこの通話に届きます。終了時は両方のタブで解除。');
 let ctx,cap,src,micStream,micSrc,analyser,timer,closed=false,armed=false;
 const streams=new Set(),stop=s=>s?.getTracks().forEach(t=>t.stop());
 function micOff(){
  micSrc?.disconnect();stop(micStream);micStream=micSrc=null;mic.textContent='自分のマイク OFF';mic.className='';
 }
 function close(){
  if(closed)return;closed=true;clearInterval(timer);
  if(md.getUserMedia===mix)md.getUserMedia=original;
  micOff();stop(cap);streams.forEach(d=>stop(d.stream));ctx?.close();host.remove();delete window[key];
  removeEventListener('pagehide',close);
 }
 end.onclick=close;
 async function mix(options){
  if(!options?.audio)return original.call(md,options);
  if(!armed||closed)throw new DOMException('接続が未完了です','NotAllowedError');
  // Respect the site's normal microphone permission. Discard its real audio track.
  const real=await original.call(md,options);
  real.getAudioTracks().forEach(t=>{t.stop();real.removeTrack(t)});
  if(closed){stop(real);throw new DOMException('解除済み','AbortError')}
  const dest=ctx.createMediaStreamDestination();
  streams.add(dest);src.connect(dest);micSrc?.connect(dest);
  real.addTrack(dest.stream.getAudioTracks()[0]);label.textContent='中継中 ・ 相手のタブの全音声を入力';
  return real
 }
 mic.onclick=async event=>{
  if(!event.isTrusted||closed||!armed)return;
  if(micStream){micOff();return}
  mic.disabled=true;
  try{
   const s=await original.call(md,{audio:{echoCancellation:true,noiseSuppression:true}});
   if(closed){stop(s);return}
   micStream=s;micSrc=ctx.createMediaStreamSource(s);streams.forEach(d=>micSrc.connect(d));
   s.getAudioTracks()[0].onended=()=>{if(micStream===s)micOff()};mic.textContent='自分のマイク ON';mic.className='on';
  }catch{micOff();label.textContent='マイクの許可を確認してください'}finally{mic.disabled=false}
 };
 share.onclick=async event=>{
  if(!event.isTrusted||closed||armed)return;
  share.disabled=true;
  try{
   ctx=new AudioContext();const resumed=ctx.resume();
   const s=await md.getDisplayMedia({video:{displaySurface:'browser'},audio:{suppressLocalAudioPlayback:false},selfBrowserSurface:'exclude',systemAudio:'exclude',surfaceSwitching:'exclude'});
   if(closed){stop(s);return}
   cap=s;const v=s.getVideoTracks()[0],a=s.getAudioTracks()[0];
   if(v?.getSettings().displaySurface!=='browser'||!a)throw Error();
   v.stop();a.onended=close;await resumed;if(closed)return;
   if(a.readyState==='ended')throw Error();
   src=ctx.createMediaStreamSource(new MediaStream([a]));analyser=ctx.createAnalyser();src.connect(analyser);
   const buf=new Float32Array(analyser.fftSize);
   timer=setInterval(()=>{
    if(a.readyState==='ended'){close();return}
    analyser.getFloatTimeDomainData(buf);meter.value=Math.min(1,Math.max(...buf.map(Math.abs))*3);
    for(const d of streams)if(d.stream.getAudioTracks()[0].readyState==='ended'){
     src.disconnect(d);micSrc?.disconnect(d);streams.delete(d)
    }
    if(!streams.size)label.textContent='接続済み ・ このタブで音声通話を開始';
   },150);
   md.getUserMedia=mix;if(md.getUserMedia!==mix)throw Error();
   armed=true;share.remove();mic.disabled=false;label.textContent='接続済み ・ このタブで音声通話を開始';
  }catch{
   if(closed)return;
   clearInterval(timer);stop(cap);ctx?.close();ctx=null;share.disabled=false;label.textContent='共有できません。タブと音声共有を確認';
  }
 };
 try{
  document.documentElement.append(host);
  if(!host.isConnected || !box.getClientRects().length){
   host.remove();return 'hidden'
  }
  addEventListener('pagehide',close);
  window[key]=true;
  return 'ready'
 }catch{
  close();return 'failed'
 }
}
