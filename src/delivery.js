import {sendBox} from './post-office.js';
import qrcode from 'qrcode-generator';
import {encodeGift,decodeGift} from './gift-codec.js';

const $=id=>document.getElementById(id);
const giftName='第61秒-一封圣诞来信.html',cardName='第61秒-圣诞纪念卡.png';
const hosted=/^https?:$/.test(location.protocol)&&!/(^localhost$|^127\.|^0\.0\.0\.0$|^\[::1\]$|\.localhost$)/i.test(location.hostname)&&!document.body.dataset.gift;
export function readGift(){
 return decodeGift(document.body.dataset.gift||location.hash.match(/^#winter=([\w-]{1,12000})$/)?.[1]);
}
// Read only the gift payload. Never insert or run markup from a dropped file.
export async function loadGiftFile(file){
 if(!file||file.size>4000000)return null;
 const page=await file.text();
 const match=page.match(/<body\s+data-gift="([\w-]{1,780000})"/);
 return match?decodeGift(match[1]):null;
}
export function download(blob,filename){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function giftFile(info,custom){
 const page=__GIFT_PAGE__.replace('<body ',()=>'<body data-gift="'+encodeGift(info,custom)+'" ')
  .replace('<!--STORY-->',()=>'<script>('+runWinterStory.toString()+')();</script>');
 return new File([page],giftName,{type:'text/html'});
}
function linkGift(info,custom){
 if(custom.pins?.some(p=>p.photo))return null;
 const url=new URL(location.href);
 url.search='';url.hash='winter='+encodeGift(info,custom);
 return url.href.length<=12000?url.href:null;
}
function png(canvas){
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('PNG')),'image/png'));
}
async function copy(url,status,field){
 try{await navigator.clipboard.writeText(url);status.textContent='链接已复制。'}
 catch{
  field.hidden=false;field.value=url;field.select();
  status.textContent='请复制下方的完整链接。';
 }
}
function showQR(url){
 const qr=qrcode(0,'M');
 qr.addData(url,'Byte');qr.make();
 const canvas=$('stamp'),n=qr.getModuleCount(),scale=8;
 canvas.width=canvas.height=(n+8)*scale;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#091627';
 for(let row=0;row<n;row++)for(let col=0;col<n;col++){
  if(qr.isDark(row,col))ctx.fillRect((col+4)*scale,(row+4)*scale,scale,scale);
 }
 $('scan').showModal();
}

export function delivery({draftGift,present,makeCard,tip}){
 const status=$('parcelStatus'),dialog=$('sharing'),native=$('nativeShare');
 const warn=()=>status.textContent='没有生成文件，请再试一次。';
 const clear=()=>{status.textContent='';$('parcelLink').hidden=true;$('parcelLink').value=''};
 $('giftLink').hidden=$('copyGift').hidden=$('qrGift').hidden=!hosted;
 $('parcelNote').textContent=hosted?'礼物含姓名、寄语和场景，不含回忆原文。':'把 HTML 文件发给对方，用浏览器打开。回忆原文不会寄出。';
 for(const id of ['giftLink','giftFile'])$(id).onclick=()=>{
  if(!$('wishes').reportValidity())return;
  const {info,custom}=draftGift();
  $('delivery').textContent='';$('copyField').hidden=true;
  try{
   if(id==='giftLink'){
    const url=linkGift(info,custom);
    if(url)return copy(url,$('delivery'),$('copyField'));
    $('delivery').textContent='有照片或内容较长，请下载互动礼物。';return;
   }
   download(giftFile(info,custom),giftName);
  }catch{$('delivery').textContent='礼物未能生成，请重试。'}
 };
 $('download').onclick=async()=>{
  try{download(await png(makeCard(present(),true)),cardName)}
  catch{tip('图片未生成，请重试。')}
 };
 $('saveStamp').onclick=async()=>{
  try{download(await png($('stamp')),'第61秒-礼物二维码.png')}
  catch{$('scan').close();warn()}
 };
 const post=sendBox(showQR,copy);
 let ready;
 function offer(data,label){
  try{
   if(!navigator.share||(!navigator.canShare&&data.files)||(navigator.canShare&&!navigator.canShare(data)))return false;
  }catch{return false}
  native.hidden=false;
  native.querySelector('span').textContent=label;
  native.onclick=async()=>{
   clear();
   try{await navigator.share(data)}
   catch(error){if(error.name!=='AbortError')status.textContent='系统分享不可用，可以先下载。'}
  };
  return true;
 }
 dialog.addEventListener('close',()=>{
  ready=null;native.onclick=null;
  for(const id of ['temporary','copyGift','saveGift','saveCard','qrGift'])$(id).onclick=null;
  $('printPreview').replaceChildren();clear();
 });
 $('share').onclick=()=>{
  clear();native.hidden=true;
  const gift=present(),{info,custom}=gift;
  const title='第 61 秒',url=hosted?linkGift(info,custom):null;
  const file=giftFile(info,custom);
  $('copyGift').hidden=!url;
  $('qrGift').hidden=!url || url.length>2200;
  const hasPhoto=gift.custom.pins?.some(p=>p.photo);
  $('parcelNote').textContent=hasPhoto?'照片会装进 HTML 文件。请只发给想给的人。':
    url?(url.length>2200?'内容较长，请复制链接或下载文件。':'拥有链接的人都可以查看和修改自己的副本。'):
    '把 HTML 文件发给对方，用浏览器打开。';
  const offered=url?offer({title,url},'分享礼物链接'):offer({title,files:[file]},'分享互动礼物');
  $('temporary').hidden=!hosted;
  $('temporary').onclick=()=>post(gift);
  const preferred=offered?native:$(url?'copyGift':'saveGift');
  for(const item of dialog.querySelectorAll('.rows button'))item.classList.toggle('preferred',item===preferred);
  $('saveGift').onclick=()=>{clear();download(file,giftName)};
  $('copyGift').onclick=()=>{clear();copy(url,status,$('parcelLink'))};
  $('qrGift').onclick=()=>{
   clear();
   try{showQR(url)}catch{status.textContent='链接太长，请直接复制。'}
  };
  dialog.showModal();
  try{
   const card=makeCard(gift);
   // Downsample before displaying the print to preserve fine lines and lettering.
   const small=document.createElement('canvas');
   small.width=400;small.height=550;small.setAttribute('aria-label','纪念卡预览');
   const ctx=small.getContext('2d');ctx.imageSmoothingQuality='high';
   ctx.drawImage(card,0,0,400,550);$('printPreview').replaceChildren(small);
   const image=ready=png(card);
   image.then(blob=>{
    if(!offered&&ready===image&&dialog.open)offer({title,files:[new File([blob],cardName,{type:'image/png'})]},'分享纪念卡');
   },()=>{if(ready===image)warn()});
   $('saveCard').onclick=async()=>{
    clear();
    try{download(await image,cardName)}catch{warn()}
   };
  }catch{warn()}
 };
}
