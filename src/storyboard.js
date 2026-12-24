import {voices} from './ending.js';
import {composeStory} from './story-skills.js';
import {storyIcon} from './story-icons.js';

const $=id=>document.getElementById(id);
const controls={
 site:['storySite',{town:'小镇',library:'图书馆',coast:'海边灯塔'}],
 sky:['storySky',{winter:'冬夜',aurora:'极光',dawn:'晨曦'}],
 shot:['storyShot',{wide:'全景',rail:'列车',pair:'两个人',lamp:'路灯',tree:'圣诞树',bench:'长椅',window:'窗边'}],
 motif:['storyMotif',{book:'书本',umbrella:'雨伞',train:'车票',sea:'帆船',coffee:'热饮',flower:'玫瑰',star:'礼盒'}]
};
const names={heart:'半颗心',hug:'拥抱',wish:'愿望',question:'问题'};
const outfits={scarf:'围巾',coat:'大衣',hair:'发色',style:'发型',hat:'帽子'};
const cap=$('storyText'),note=$('storyNote'),tabs=$('storyTabs'),modal=$('storyboard');
const look=$('storyLook'),invite=$('storyInvite');
const status=s=>$('storyStatus').textContent=s;
const selected=(data,patch)=>data.map((v,i)=>({...patch[i],...v}));

// This dialog edits an isolated proposal. Neither model results nor preview
// frames can mutate the letter, its pins, or the clothes in the fitting room.
export function storyboard(scene,editor,{get,apply,restore}){
 let source,story,index,previous,request,frame,clues,variant,voice,peeking=false,timer;
 const tone=$('storyVoice'),peek=$('peekEnding'),stamp=$('peekTime'),subtitle=$('storySubtitle');
 for(const [v,label] of Object.entries(voices))tone.add(new Option(label,v));
 tone.onchange=()=>{
  if(request||!cap.reportValidity()||!note.reportValidity()){tone.value=voice;return}
  replace(clues,0,tone.value);
  status('');
 };
 function resetPeek(){
  clearTimeout(timer);peeking=false;stamp.hidden=true;
  peek.setAttribute('aria-pressed','false');peek.textContent='试看第 61 秒';
  stamp.parentElement.classList.remove('ending');
 }
 peek.onclick=()=>{
  if(peeking){paint();return}
  if(!note.reportValidity())return;
  peeking=true;peek.textContent='回到分镜';peek.setAttribute('aria-pressed','true');
  draw();stamp.hidden=false;stamp.textContent='23:59:59';subtitle.textContent='';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  timer=setTimeout(()=>{
   stamp.textContent='23:59:60';subtitle.textContent=story.note;
   stamp.parentElement.classList.add('ending');
  },reduced?0:950);
 };

 for(const [key,[id,values]] of Object.entries(controls)){
  for(const [value,label] of Object.entries(values))$(id).add(new Option(label,value));
  $(id).onchange=()=>{story.chapters[index][key]=$(id).value;lock(key);paint()};
 }
 function draw(){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   if(!modal.open)return;
   const custom={...source.custom};
   if(look.checked)custom.looks=custom.looks.map((v,i)=>({...v,...story.looks[i]}));
   const canvas=$('storyStill');
   if(peeking){
    scene.environment(custom);scene.configure(custom.looks,custom.place);scene.memento(custom.motif);
    const photo=scene.moment(),crop=photo.width*canvas.height/canvas.width;
    canvas.getContext('2d').drawImage(photo,0,(photo.height-crop)*.32,photo.width,crop,0,0,canvas.width,canvas.height);
   }else scene.storyFrame(canvas,story.chapters[index],custom);
  });
 }
 function caption(){
  const raw=cap.value.replace(/[\p{Cc}\p{Bidi_Control}\u2028\u2029]+/gu,' ').trim();
  story.chapters[index].text=raw;
  $('storySubtitle').textContent=raw;
  cap.setCustomValidity(/[^\s\p{Default_Ignorable_Code_Point}]/u.test(raw)?'':'给这一幕留一句话吧。');
 }
 function lock(key){
  story.locks??={};story.locks[index]??={};story.locks[index][key]=true;
 }
 cap.oninput=()=>{
  if(peeking){resetPeek();draw()}
  caption();lock('text');
 };
 note.oninput=()=>{
  story.note=note.value.trim();
  if(peeking&&stamp.textContent==='23:59:60')subtitle.textContent=story.note;
  note.setCustomValidity(story.note?'':'请留一句话。');
 };
 look.onchange=draw;
 function paint(){
  resetPeek();tone.value=voice;
  const chapter=story.chapters[index];
  for(const [key,[id]] of Object.entries(controls))$(id).value=chapter[key];
  cap.value=chapter.text;caption();
  const items=story.chapters.map(({shot,site},i)=>{
   const b=document.createElement('button');
   b.setAttribute('aria-pressed',i===index);
   b.innerHTML=storyIcon(shot);
   const title=document.createElement('span');
   title.textContent='0'+(i+1)+' · '+(site==='coast'?'海边':controls.site[1][site]);
   b.append(title);
   b.onclick=()=>{
    if(!cap.reportValidity())return;
    index=i;paint();tabs.children[index].focus({preventScroll:true});
   };
   return b;
  });
  tabs.replaceChildren(...items);
  draw();
 }
 function option(box,label,on){
  box.checked=!!label&&on;
  box.parentElement.hidden=!label;
  box.nextElementSibling.textContent=label;
 }
 function display({acceptLook=true,acceptInvite=true}={}){
  const labels=[];
  story.looks.forEach((suggestion,i)=>{
   for(const k of Object.keys(suggestion))labels.push((i?'右边的':'左边的')+outfits[k]);
  });
  option(look,labels.length?'调整'+labels.join('、'):'',acceptLook);
  option(invite,story.invite===source.invite?'':'把邀约换成「'+names[story.invite]+'」',acceptInvite);
  note.value=story.note;note.oninput();
  $('storyUndo').hidden=!previous;
  $('storyClear').hidden=!source.chapters.length;
  $('storyAgain').textContent=source.chapters.length&&!previous?'重新编排':'换一版';
  paint();
 }
 function compose(){
  const {memory,design,invite,ink}=source;
  const next=composeStory(memory,{design,invite,ink,variant,clues,voice});
  if(source.note)next.note=source.note;
  if(source.chosen)next.invite=source.invite;
  return next;
 }
 function snapshot(){
  return {story,index,clues,variant,voice,acceptLook:look.checked,acceptInvite:invite.checked};
 }
 function replace(nextClues,version,nextVoice=voice){
  previous=snapshot();
  clues=nextClues;variant=version;voice=nextVoice;
  const next=compose();
  if(story.edited)next.note=story.note;
  next.edited=story.edited;
  next.locks=structuredClone(story.locks||{});
  for(const [i,fields] of Object.entries(next.locks)){
   for(const k of Object.keys(fields))next.chapters[i][k]=story.chapters[i][k];
  }
  story=next;index=0;
  display({acceptLook:look.parentElement.hidden||look.checked,acceptInvite:invite.parentElement.hidden||invite.checked});
 }
 note.addEventListener('input',()=>{story.edited=true});
 function connection(){
  const host=editor.configured();
  $('storyRead').textContent='把回忆发给 '+host+' 编排';
  $('storyRead').hidden=!!request||!host;
  $('storySettings').disabled=!!request;
  $('storyCancel').hidden=!request;
  modal.querySelector('.story-grid').inert=!!request;
  modal.querySelector('.story-finish').inert=!!request;
 }
 function cancel(){
  request?.abort();request=null;
  connection();status('');
 }
 $('storySettings').onclick=()=>editor.open(true);
 $('director').addEventListener('close',()=>{if(modal.open)connection()});
 $('storyCancel').onclick=cancel;
 $('storyRead').onclick=async()=>{
  if(request)return;
  if(!source.memory){status('请先回到信里写下回忆。');return}
  const pending=request=new AbortController();
  connection();status('正在读这段回忆…');
  try{
   const result=await editor.extract(source.memory,pending.signal);
   if(request!==pending||!modal.open)return;
   replace(result,0);
   status('已按原文重新编排。');
  }catch(error){
   if(request===pending&&modal.open)status((error.name==='TimeoutError'?'等待超时。':'没有读到可用的线索。')+'原方案还在。');
  }finally{
   if(request===pending){request=null;connection()}
  }
 };
 $('storyAgain').onclick=()=>{replace(clues,variant+1);status('')};
 $('storyUndo').onclick=()=>{
  const state=previous;
  if(!state)return;
  previous=snapshot();
  ({story,index,clues,variant,voice}=state);
  display(state);status('');
 };
 $('storyClear').onclick=()=>{apply({chapters:[]});modal.close()};
 $('storyApply').onclick=()=>{
  if(request||!cap.reportValidity()||!note.reportValidity())return;
  const changes={chapters:story.chapters,note:story.note};
  if(invite.checked)changes.invite=story.invite;
  if(look.checked)changes.looks=selected(source.design.looks,story.looks);
  apply(changes);modal.close();
 };
 modal.addEventListener('cancel',cancel);
 modal.addEventListener('close',()=>{
  if(modal.open)return;
  cancelAnimationFrame(frame);resetPeek();cancel();
  previous=story=source=clues=null;
  restore();
 });
 return ()=>{
  source=get();voice='auto';previous=clues=null;variant=index=0;
  story=compose();
  if(source.chapters.length){
   story.chapters=structuredClone(source.chapters);
   story.invite=source.invite;story.looks=[{},{}];
  }
  $('storyTitle').textContent=story.chapters.length===3?'我们的三幕':'我们的故事';
  modal.showModal();modal.scrollTop=0;
  connection();display();
 };
}
