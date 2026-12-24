import {encodeGift,decodeGift} from './gift-codec.js';
import {parseParcel,receiveParcel,uploadParcel} from './parcel.js';

const $=id=>document.getElementById(id);
export function sendBox(showQR,copy){
 const box=$('postOffice'),send=$('postUpload'),message=$('postMessage');
 let controller;
 const cancel=()=>{
  controller?.abort();controller=null;send.disabled=false;
  send.onclick=$('postCopy').onclick=$('postQr').onclick=null;
  $('postUrl').value='';message.textContent='';
 };
 box.addEventListener('close',cancel);
 return ({info,custom})=>{
  cancel();
  $('postDone').hidden=true;$('postConfig').hidden=false;
  send.onclick=async()=>{
   const task=controller=new AbortController();send.disabled=true;
   message.textContent='正在加密并寄存…';
   try{
    const hash=await uploadParcel($('postEndpoint').value.trim(),encodeGift(info,custom),task.signal);
    if(controller!==task||!box.open)return;
    const url=new URL(location.href);url.search='';url.hash=hash;
    $('postUrl').value=url.href;
    $('postDone').hidden=false;$('postConfig').hidden=true;
    $('postCopy').onclick=()=>copy(url.href,message,$('postUrl'));
    $('postQr').onclick=()=>showQR(url.href);
    message.textContent='请私下分享完整链接，过期后需要重新寄出。';
   }catch(e){
    if(controller===task)message.textContent=e.message;
   }finally{if(controller===task)send.disabled=false}
  };
  box.showModal();
 };
}
export function receiveBox(open){
 const hash=location.hash;
 if(document.body.dataset.gift||!hash.startsWith('#parcel='))return;
 const details=parseParcel(hash),box=$('pickUp'),button=$('retrieve'),status=$('pickError');
 let task;
 box.querySelector('.close').onclick=()=>box.close();
 $('pickFrom').textContent=details?'寄信人将礼物放在 '+details.origin:'这封信的链接不完整，请重新复制。';
 $('pickInfo').hidden=button.hidden=!details;
 box.addEventListener('close',()=>{task?.abort();task=null});
 button.onclick=async()=>{
  button.disabled=true;status.textContent='正在取信…';
  const local=task=new AbortController();
  try{
   const gift=decodeGift(await receiveParcel(hash,local.signal));
   if(!gift)throw Error('无法读懂这封信，请索取互动文件。');
   if(local!==task||!box.open||location.hash!==hash)return;
   box.close();open(gift);
  }catch(e){if(local===task)status.textContent=e.message}
  finally{button.disabled=false}
 };
 box.showModal();
}
