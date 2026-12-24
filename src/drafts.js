import {encodeGift,decodeGift} from './gift-codec.js';
import {blankDesign} from './studio.js';

const $=id=>document.getElementById(id);
const prefix='another1s.draft.';
const pref='another1s.autosave';
const limits={to:12,from:12,memory:350,note:48};

// One local writing desk plus independent slots for replies and edited copies.
// These counters only distinguish local slots. They never grant access to a gift.
function slot(source,reply){
 if(!source)return prefix+'desk';
 let a=7,b=13;
 for(let i=0;i<source.length;i++){
  const n=source.charCodeAt(i);
  a=Math.imul(a^n,16777619);b=Math.imul(b+n,65599);
 }
 return prefix+(reply?'reply.':'copy.')+[a,b,source.length].join('.');
}
function unpack(record){
 if(!record||record.length>850000)return;
 const {values,payload,locks,auto,chosen}=JSON.parse(record);
 const gift=decodeGift(payload);
 if(!gift||!Array.isArray(locks)||locks.length!==2||!gift.custom.looks)return;
 const input={};
 for(const [k,n] of Object.entries(limits)){
  if(typeof values?.[k]!=='string'||values[k].length>n)return;
  input[k]=values[k];
 }
 const design=blankDesign();
 for(const k of Object.keys(design)){
  if(k!=='looks'&&gift.custom[k]!=null)design[k]=gift.custom[k];
 }
 design.looks=gift.custom.looks.map((look,i)=>Object.fromEntries(Object.entries(look).filter(([k])=>locks[i].includes(k))));
 if(auto)design.motif='auto';
 return {values:input,base:gift.custom,design,chosen:!!chosen};
}
export function drafts(snapshot,restore){
 const toggle=$('autoDraft'),bar=$('resumeBox'),status=$('draftStatus'),clear=$('clearDraft');
 let key='',timer,dirty=false,previous=null,confirm=null,baseline='',conflict=false;
 let activeKey,activeRecord;
 const show=msg=>status.textContent=msg;
 const disarm=()=>{
  clearTimeout(confirm);confirm=null;clear.textContent='清除草稿';$('discardDraft').textContent='清除';
 };
 function wipe(b){
  if(b.textContent!=='确定清除'){
   disarm();b.textContent='确定清除';confirm=setTimeout(disarm,3500);return;
  }
  clearTimeout(timer);dirty=false;
  try{
   if(localStorage.getItem(key)!==baseline){show('另一页已改动，请重新打开');return}
   localStorage.removeItem(key);activeRecord=null;baseline=null;conflict=false;
   clear.hidden=bar.hidden=true;previous=null;disarm();show('已清除本机草稿');
  }catch{show('浏览器不允许清除，请检查存储设置')}
 }
 function open(source,reply){
  disarm();clearTimeout(timer);dirty=conflict=false;key=slot(source,reply);
  bar.hidden=clear.hidden=true;show('');previous=null;
  try{
   toggle.checked=localStorage.getItem(pref)!=='off';
   baseline=localStorage.getItem(key);
   if(baseline){
    previous=unpack(baseline);
    if(previous)bar.hidden=false;
    else{clear.hidden=false;show('旧草稿无法读取')}
   }
  }catch{show('无法读取本机草稿')}
 }
 function save(){
  clearTimeout(timer);
  if(!toggle.checked||!dirty||conflict||!key||!$('letter').open)return;
  try{
   if(localStorage.getItem(key)!==baseline){conflict=true;show('另一页已改动，请先导出');return}
   const {values,info,custom,design,chosen}=snapshot();
   // Only gift fields and the four local inputs are stored, never model settings.
   const data=JSON.stringify({values,payload:encodeGift(info,custom),
    locks:design.looks.map(Object.keys),auto:design.motif==='auto',chosen});
   localStorage.setItem(key,data);baseline=data;activeKey=key;activeRecord=data;dirty=false;
   bar.hidden=true;previous=null;clear.hidden=false;show('已保存');
  }catch{show('暂存失败，请直接导出')}
 }
 function change(){
  if(!$('letter').open||!toggle.checked||conflict)return;
  disarm();dirty=true;clearTimeout(timer);
  if(previous){
   show('');bar.querySelector('span').textContent='保留哪一封？';
   $('discardDraft').textContent='保存新稿';
   return;
  }
  timer=setTimeout(save,280);
 }
 const begin=(source,reply)=>{
  open(source,reply);bar.querySelector('span').textContent='有一封没写完的信';
  $('discardDraft').textContent='清除';
  if(previous&&key===activeKey&&baseline===activeRecord)$('resumeDraft').click();
 };
 $('resumeDraft').onclick=()=>{
  if(!previous)return;
  const saved=previous;previous=null;dirty=false;
  bar.hidden=true;clear.hidden=false;disarm();restore(saved);show('已恢复');
 };
 $('discardDraft').onclick=e=>{
  if(previous&&dirty){previous=null;save();return}
  wipe(e.currentTarget);
 };
 clear.onclick=()=>wipe(clear);
 toggle.onchange=()=>{
  try{localStorage.setItem(pref,toggle.checked?'on':'off')}catch{}
  if(toggle.checked)change();
  else{dirty=false;clearTimeout(timer);show('暂存已关')}
 };
 const flush=()=>{if(!previous)save()};
 window.addEventListener('pagehide',flush);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 $('letter').addEventListener('cancel',flush);
 $('letter').querySelector('.close').addEventListener('click',flush,true);
 return {begin,change,flush};
}
