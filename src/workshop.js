import {replyChoices} from './answer.js';
import {drafts} from './drafts.js';
import {storyboard} from './storyboard.js';
import {imagine} from './wish.js';
import {studio,styled} from './studio.js';
import {director} from './director.js';
import {keepsake} from './keepsake.js';

const $=id=>document.getElementById(id);
const fields=['to','from','memory','note'];
const places={town:'小镇',library:'图书馆',coast:'灯塔'};
const skies={winter:'冬夜',aurora:'极光',dawn:'晨曦'};
const labels={heart:'想说的话',hug:'抱住对方时，想说什么？',wish:'想一起实现的愿望',question:'想问对方的话'};
const blankExtras=()=>({pins:[],ink:[],history:[],invite:'heart',chapters:[],touch:null,response:null,pieces:[],snowInk:[],hanging:false});
export function extrasFrom(custom={}){
 const extra=blankExtras();
 for(const key in extra)if(custom[key]!=null)extra[key]=custom[key];
 return extra;
}
export function workshop(scene,{current,commit,restore,preview,contact}){
 const modal=$('letter'),form=$('wishes');
 let source='',writing=false;
 let design,extra,chosen=false,undo=null,reply=false,painting=0,session=0,seed;
 const draft=()=>Object.fromEntries(fields.map(k=>[k,$(k).value.trim()]));
 function draftGift(){
  const info=draft();
  const base=seed&&info.note===seed.line&&!info.memory?seed:imagine(info);
  return {info,custom:{...styled(base,design),...extra}};
 }
 const response=replyChoices(value=>{extra.response=value;refresh()});
 let options;
 const local=drafts(()=>({...draftGift(),values:Object.fromEntries(fields.map(k=>[k,$(k).value])),design,chosen}),saved=>{
  writing=false;design=saved.design;extra=extrasFrom(saved.base);seed=saved.base;chosen=saved.chosen;undo=null;
  for(const k of fields)$(k).value=saved.values[k];
  // A restored draft may refer to a previous visit. Show the very pose,
  // duration and pen marks that would actually be sent.
  const selected=extra.response;
  if(selected)options={
   mode:selected.mode||options?.mode||null,seconds:selected.seconds||options?.seconds||0,
   left:selected.left.length?selected.left:options?.left||[],
   right:selected.right.length?selected.right:options?.right||[]
  };
  response(options,selected);
  refresh();writing=true;
 });
 function clear(){
  $('delivery').textContent='';$('copyField').hidden=true;$('copyField').value='';
 }
 function repaint(){
  if(!modal.open || $('studio').open || $('storyboard').open)return;
  const {custom}=draftGift();
  $('designCaption').textContent=places[custom.site]+' · '+skies[custom.sky]+(custom.pieces.length||custom.snowInk.length?' · 继续布置':'');
  scene.layout(custom);scene.environment(custom);scene.configure(custom.looks,custom.place);scene.memento(custom.motif);
  const canvas=scene.moment();canvas.setAttribute('aria-hidden','true');
  $('scenePreview').querySelector('canvas')?.remove();
  $('scenePreview').prepend(canvas);
 }
 function refresh(){
  if(writing)local.change();
  const prior=extra.history.at(-1);
  $('pastLetter').hidden=!prior;
  $('pastLetter').textContent=prior?(prior.from||'上一封信')+' · '+prior.line:'';
  clear();
  $('arrange').querySelector('span').textContent=extra.chapters.length?'编辑故事 · '+extra.chapters.length+' 幕':'把回忆写成三幕';
  $('undoStory').hidden=!undo;
  for(const b of $('invites').children)b.setAttribute('aria-pressed',b.dataset.invite===extra.invite);
  $('inkEntry').hidden=extra.invite!=='heart'&&!extra.ink.length;
  $('inkEntry').textContent=extra.ink.length?'已画好半颗心 · 重画':'亲手画下左半颗心';
  $('touchEntry').lastElementChild.textContent=extra.touch?'指尖的光 · 调整':'留一点指尖的光';
  $('hideNotes').textContent=extra.pins.length?'回忆 · '+extra.pins.length:'藏回忆';
  $('noteLabel').textContent=labels[extra.invite];
  $('note').placeholder=extra.invite==='question'?'明年圣诞节，一起去看极光吗？':extra.invite==='wish'?'想和你在海边等一次日出。':'有句话，我留到了今天。';
  $('note').required=extra.invite==='question'||extra.invite==='wish';
  $('note').setCustomValidity($('note').required&&!$('note').value.trim()?'请留一句话。':'');
  $('giftLink').disabled=extra.pins.some(p=>p.photo);
  $('giftLink').title=$('giftLink').disabled?'照片请用互动文件分享':'';
  clearTimeout(painting);
  painting=setTimeout(repaint,65);
 }
 function open(back=false){
  const data=current();
  writing=false;
  $('direct').open=$('details').open=false;
  undo=null;chosen=!back&&(data.inbox||data.authored);reply=back||data.replyDraft;seed=data.base;
  design=structuredClone(data.design);
  extra=structuredClone(data.extra);
  const values={...data.info};
  if(back){
   extra.history=[...extra.history,{from:values.from,line:data.line}].slice(-6);
   extra.ink=[];extra.invite='heart';extra.response=null;extra.touch=null;
   [values.to,values.from]=[values.from,values.to];
   values.note='';values.memory='';seed=null;
   // Keep the actual colors and memento when changing the author.
   design.looks=structuredClone(data.custom.looks);design.motif=data.custom.motif;
  }
  $('letterTitle').textContent=reply?'在这场雪里回信':'给谁寄这场雪？';
  $('seal').querySelector('span').textContent=reply?'封好回信':'做好了，去分享';
  for(const k of fields)$(k).value=values[k];
  options=back?data.replyData:data.replyDraft?options:extra.response;
  response(options,extra.response);
  source=data.source||'';
  local.begin(source,reply);
  modal.showModal();modal.scrollTop=0;writing=false;refresh();writing=true;
 }
 const editor=director({
  get:()=>({info:draft(),design,pieces:extra.pieces}),
  apply(patch){
   const merge=(obj,props)=>{for(const [k,v] of Object.entries(props)){if(v===null)delete obj[k];else obj[k]=v}};
   const {looks,note,pieces,...changes}=patch;
   if(pieces){
    const slots=new Map(extra.pieces.map(({slot,kind})=>[slot,kind]));
    for(const [slot,kind] of Object.entries(pieces)){
     if(kind==='empty')slots.delete(+slot);else slots.set(+slot,kind);
    }
    extra.pieces=Array.from(slots,([slot,kind])=>({slot,kind}));
   }
   if(looks)looks.forEach((look,i)=>merge(design.looks[i],look));
   if(note!==undefined)$('note').value=note||'';
   merge(design,changes);refresh();
  }
 });
 $('arrange').onclick=storyboard(scene,editor,{
  get:()=>({...draft(),...extra,chosen,design,custom:draftGift().custom}),
  apply(changes){
   const before={chapters:extra.chapters,note:$('note').value,invite:extra.invite,looks:design.looks};
   extra.chapters=changes.chapters;
   if(changes.note!==undefined)$('note').value=changes.note;
   if(changes.invite)extra.invite=changes.invite;
   if(changes.looks)design.looks=structuredClone(changes.looks);
   // Undo only values that came from the proposal. Keep later manual edits.
   undo=()=>{
    extra.chapters=before.chapters;
    if($('note').value===changes.note)$('note').value=before.note;
    if(!chosen&&extra.invite===changes.invite)extra.invite=before.invite;
    changes.looks?.forEach((look,i)=>{
     for(const [k,v] of Object.entries(look)){
      if(!(k in before.looks[i])&&design.looks[i][k]===v)delete design.looks[i][k];
     }
    });
   };
   refresh();
  },
  restore:refresh
 });
 $('undoStory').onclick=()=>{undo?.();undo=null;refresh()};
 const keeps=keepsake({get:()=>extra,apply:data=>{
  const tree=pins=>pins.find(p=>p.spot==='tree')?.photo;
  if(tree(extra.pins)!==tree(data.pins))extra.hanging=false;
  Object.assign(extra,data);refresh();
 }});
 $('personal').onclick=$('editCopy').onclick=()=>open();
 $('writeBack').onclick=()=>open(current().inbox);
 $('touchEntry').onclick=()=>{
  repaint();
  contact.compose(extra.touch,value=>{extra.touch=value;refresh()});
 };
 $('ask').onclick=()=>editor.open();
 $('hideNotes').onclick=()=>keeps.open();
 $('inkEntry').onclick=()=>{keeps.open();$('ks-ink').click()};
 $('dress').onclick=$('scenePreview').onclick=()=>$('customize').click();
 for(const b of $('invites').children)b.onclick=()=>{chosen=true;extra.invite=b.dataset.invite;refresh()};
 form.addEventListener('input',e=>{
  if(fields.includes(e.target.id))local.change();
  clear();
  if(e.target.id==='note')$('note').setCustomValidity($('note').required&&!$('note').value.trim()?'请留一句话。':'');
  if(e.target.id==='memory'||e.target.id==='note'){clearTimeout(painting);painting=setTimeout(repaint,400)}
 });
 const finish=how=>{
  if(!modal.open||!form.reportValidity()||document.querySelector('dialog[open]:not(#letter)'))return;
  local.flush();
  const data=draftGift();
  commit({...data,design,extra,reply,base:imagine(data.info)});
  modal.close();
  if(how==='test')preview();
  else if(how==='share')$('share').click();
 };
 form.onsubmit=e=>{
  e.preventDefault();
  if(form.classList.contains('sealed'))return;
  const v=session;
  form.classList.add('sealed');
  setTimeout(()=>{if(session===v){form.classList.remove('sealed');finish('share')}},520);
 };
 $('testStory').onclick=()=>finish('test');
 modal.addEventListener('close',()=>{
  writing=false;session++;clearTimeout(painting);form.classList.remove('sealed');
  $('scenePreview').querySelector('canvas')?.remove();
  restore();
 });
 studio(scene,{
  current:()=>modal.open?{design,base:draftGift().custom,extra}:current(),
  commit:(next,layout)=>{
   if(modal.open){design=next;Object.assign(extra,layout)}
   else commit({design:next,layout});
  },
  restore:()=>{restore();if(modal.open)refresh()}
 });
 return {draftGift,open};
}
