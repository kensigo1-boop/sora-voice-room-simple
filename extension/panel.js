'use strict';
const $=id=>document.getElementById(id);
const sides=['left','right'];
function labels(){
  sides.forEach((k,i)=>{$('side').options[i].textContent=(i?'② 右　':'① 左　')+$(k).value.trim()});
}
for(const k of sides){
  $(k).value=localStorage.getItem(k)||$(k).value;
  $(k).oninput=()=>{localStorage.setItem(k,$(k).value);labels()};
}
labels();
$('mixer').onclick=()=>chrome.tabs.create({url:chrome.runtime.getURL('mixer.html')});
$('start').onclick=async()=>{
  $('start').disabled=true;
  try{
    const side=$('side').value,name=$(side).value.trim(),peer=$(side==='left'?'right':'left').value.trim();
    if(!name||!peer||name===peer)throw Error('左右に異なる名前を入力してください。');
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
    if(!tab?.url?.startsWith('https://'))throw Error('HTTPSの通話タブで開いてください。');
    const target={tabId:tab.id};
    const [injected]=await chrome.scripting.executeScript({target,world:'MAIN',files:['bridge.js']});
    if(!injected?.result)throw Error('すでに設定中です。変更するには一度「解除」してください。');
    const [started]=await chrome.scripting.executeScript({
      target:{tabId:tab.id,documentIds:[injected.documentId]},world:'MAIN',
      func:(n,p)=>window.__soraRoom?.start(n,p),args:[name,peer]
    });
    if(!started?.result)throw Error('中継を開始できません。タブを再読み込みしてください。');
    window.close();
  }catch(e){$('msg').textContent=e.message}
  finally{$('start').disabled=false}
};
