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
const code=fs.readFileSync(__dirname+'/../extension/bridge.js','utf8');
(async()=>{
 for(const [me,peer] of [['A','B'],['B','A']]){
  els.length=0;sources=[];
  assert.equal(vm.runInThisContext(code),true);
  assert(window.__soraRoom.start(me,peer));
  assert.equal(vm.runInThisContext(code),false);
  assert.equal(window.__soraRoom.start(me,peer),false);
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
