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
 let source,story,index,previous,request,frame,clues,variant;
 for(const [key,[id,values]] of Object.entries(controls)){
  for(const [value,label] of Object.entries(values))$(id).add(new Option(label,value));
  $(id).onchange=()=>{story.chapters[index][key]=$(id).value;paint()};
 }
 function draw(){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   if(!modal.open)return;
   const custom={...source.custom};
   if(look.checked)custom.looks=custom.looks.map((v,i)=>({...v,...story.looks[i]}));
   scene.storyFrame($('storyStill'),story.chapters[index],custom);
  });
 }
 function caption(){
  const raw=cap.value.replace(/[\p{Cc}\p{Bidi_Control}\u2028\u2029]+/gu,' ').trim();
  story.chapters[index].text=raw;
  $('storySubtitle').textContent=raw;
  cap.setCustomValidity(/[^\s\p{Default_Ignorable_Code_Point}]/u.test(raw)?'':'给这一幕留一句话吧。');
 }
 cap.oninput=caption;
 note.oninput=()=>{
  story.note=note.value.trim();
  note.setCustomValidity(story.note?'':'请留一句话。');
 };
 look.onchange=draw;
 function paint(){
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
  const next=composeStory(memory,{design,invite,ink,variant,clues});
  if(source.note)next.note=source.note;
  if(source.chosen)next.invite=source.invite;
  return next;
 }
 function snapshot(){
  return {story,index,clues,variant,acceptLook:look.checked,acceptInvite:invite.checked};
 }
 function replace(nextClues,version){
  previous=snapshot();
  clues=nextClues;variant=version;
  const next=compose();
  if(story.edited)next.note=story.note;
  next.edited=story.edited;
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
  ({story,index,clues,variant}=state);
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
  cancelAnimationFrame(frame);cancel();
  previous=story=source=clues=null;
  restore();
 });
 return ()=>{
  source=get();previous=clues=null;variant=index=0;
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
