const assert=require('node:assert');
const els=[];global.window=global;global.addEventListener=global.removeEventListener=()=>{};
class E{constructor(){els.push(this);this.style={}} append(){}remove(){}attachShadow(){return this}}
global.document={createElement:()=>new E,documentElement:new E};
class T{stop(){this.readyState='ended'}getSettings(){return {displaySurface:surface}}}
class S{constructor(a=[new T]){this.a=a;this.v=new T}getAudioTracks(){return this.a}getVideoTracks(){return [this.v]}getTracks(){return [...this.a,this.v]}removeTrack(t){this.a=this.a.filter(x=>x!==t)}addTrack(t){this.a.push(t)}}
global.MediaStream=S;let surface='monitor',cap,real;
const md=navigator.mediaDevices={getDisplayMedia:async()=>cap=new S(),getUserMedia:async()=>real=new S()};
const raw=md.getUserMedia;let sources=[];
global.AudioContext=class{resume(){}close(){}createMediaStreamSource(s){let links=new Set();sources.push(links);return {connect:d=>links.add(d),disconnect:()=>links.clear()}}createAnalyser(){return {}}createMediaStreamDestination(){return {stream:new S()}}};
const vm=require('node:vm'),fs=require('node:fs');
const read=file=>fs.readFileSync(__dirname+'/../extension/'+file,'utf8');
const html=read('panel.html');
const controls=Object.fromEntries(Array.from(html.matchAll(/id="(.*?)"/g),m=>[m[1],{}]));
controls.side.options=[{},{}];
for(const [,key,value] of html.matchAll(/<input id="(.*?)" value="(.*?)"/g))controls[key].value=value;
let visible=true,closed=false,calls=0;
E.prototype.append=function(el){el.isConnected=true};
E.prototype.getClientRects=()=>visible?[{}]:[];
const popup=vm.createContext({
 document:{getElementById:id=>controls[id]},window:{close(){closed=true}},
 localStorage:{getItem(){return null}},
 chrome:{tabs:{query:async()=>[{id:12,url:'https://example.org/'}]},scripting:{
  async executeScript({target,func,args,world}){
   calls++;assert.equal(world,'MAIN');assert.equal(target.tabId,12);
   const install=vm.runInThisContext('('+func.toString()+')');
   return [{result:install(...args)}]
  }
 }}
});
for(const [,name] of html.matchAll(/<script src="(.*?)"/g))vm.runInContext(read(name),popup);
(async()=>{
 controls.left.value='A';controls.right.value='B';
 for(const side of ['left','right']){
  assert.equal(typeof controls.mixer.onclick,"function");assert.equal(typeof controls.start.onclick,"function");
  controls.side.value=side;closed=false;
  global.__soraRoom={};await controls.start.onclick();assert.match(controls.msg.textContent,/旧版/);delete global.__soraRoom;
  visible=false;await controls.start.onclick();assert.match(controls.msg.textContent,/非表示/);assert(!closed);
  visible=true;els.length=0;sources=[];calls=0;
  await controls.start.onclick();assert(closed,controls.msg.textContent);assert.equal(calls,1);
  const peer=side==='left'?'B':'A',me=side==='left'?'A':'B';
  assert(els.some(e=>e.textContent===peer+' → '+me));
  await controls.start.onclick();assert.match(controls.msg.textContent,/パネルがあります/);
  assert.equal(els.filter(e=>e.onclick).length,3);
  const [share,mic,end]=els.filter(e=>e.onclick),click={isTrusted:true};
  await share.onclick({isTrusted:false});assert.equal(md.getUserMedia,raw);
  surface='monitor';await share.onclick(click);assert.equal(cap.a[0].readyState,'ended');
  surface='browser';await share.onclick(click);assert.equal(cap.v.readyState,'ended');
  const s=await md.getUserMedia({audio:true});assert.equal(sources[0].size,2);assert.equal(s.a.length,1);
  await mic.onclick(click);assert.equal(sources[1].size,1);
  await mic.onclick(click);assert.equal(sources[1].size,0);
  end.onclick();assert.equal(md.getUserMedia,raw);assert.equal(s.a[0].readyState,'ended');
  assert.equal(cap.a[0].readyState,'ended');
  console.log(peer+' -> '+me+' OK')
 }
})().catch(e=>{console.error(e);process.exit(1)})
