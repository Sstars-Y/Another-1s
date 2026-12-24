import {toys,plots,toyLabel,spotLabel,simplify,lineLimit,pointLimit} from './layout.js';
import {compress} from './keepsake.js';

const $=id=>document.getElementById(id);
const icons={
 fir:'M12 2l-6 8h3l-5 6h4l-4 4h16l-4-4h4l-5-6h3zM12 20v2',
 snowman:'M7 5h10m-8 0V2h6v3M8 6a4 4 0 1 0 8 0M7 12a6 5 0 1 0 10 0M2 9l5 5m15-5-5 5M12 14v.4m0 3v.4',
 lights:'M2 4q10 11 20 0M5 7v4m7-1v4m7-7v4M5 11a2 2 0 1 1-2 2q0-2 2-2m7 3a2 2 0 1 1-2 2q0-2 2-2m7-3a2 2 0 1 1-2 2q0-2 2-2',
 star:'M12 2l3.1 6.4 6.9 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 6.9-1Z',
 box:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C1 8 8-4 12 8c4-12 11 0 0 0Z',
 remove:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
};
const names={...toyLabel,remove:'移走'};
const photo=state=>state.pins.find(pin=>pin.spot==='tree')?.photo;
const sum=lines=>lines.reduce((n,line)=>n+line.length,0);
const cap=lines=>Math.min(80,pointLimit-sum(lines));

// A dialog is a transaction. Changes to the tree, snow and pins commit together.
export function decorate(refresh){
 let state,previous,next,start,pen,token=0,choice='',writing=false,busy=false,notice='';
 const items=$('toyChoices'),plotsBox=$('plots');
 const entries=[...toys,'remove'].map(kind=>{
  const b=document.createElement('button');b.dataset.toy=kind;
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[kind]+'"/></svg>'+names[kind];
  b.onclick=()=>{choice=choice===kind?'':kind;notice='';refresh()};
  items.append(b);return b;
 });
 function change(data,message=''){
  if(busy)return;
  if(data){
   previous.push(state);if(previous.length>44)previous.shift();
   next.length=0;state=data;
  }
  notice=message;refresh();
 }
 function enter(info){
  token++;busy=writing=false;choice=notice='';pen=null;previous=[];next=[];
  const {pieces=[],snowInk=[],pins=[],hanging=false}=info||{};
  start=state={pieces,snowInk,pins,hanging};
 }
 function leave(){token++;pen=null;notice=choice='';state=start=previous=next=null;busy=writing=false}
 function cancel(){pen=null;writing=false;choice=notice=''}
 function place(slot){
  const old=state.pieces.find(p=>p.slot===slot),remaining=state.pieces.filter(p=>p.slot!==slot);
  if(!choice)return change(null,spotLabel[slot]+(old?'有一件'+names[old.kind]:'还空着'));
  if(choice==='remove'&&!old)return change(null,'这里还没有摆件');
  if(choice!=='remove')remaining.push({slot,kind:choice});
  const msg=choice==='remove'?'收起了'+names[old.kind]:names[choice]+'放在了'+spotLabel[slot];
  choice='';change({...state,pieces:remaining},msg);
 }
 const dots=plots.map((_,index)=>{
  const b=document.createElement('button');b.dataset.slot=String(index);
  b.onclick=()=>place(index);plotsBox.append(b);return b;
 });
 function draw(){
  items.hidden=$('decorateTools').hidden=writing;
  $('penTools').hidden=!writing;
  $('layoutUndo').disabled=busy||!previous.length;
  $('layoutRedo').disabled=busy||!next.length;
  $('layoutRevert').disabled=busy||state===start;
  $('clearSnow').disabled=!state.snowInk.length;
  $('applyLook').disabled=$('hangPhoto').disabled=$('unhang').disabled=busy;
  $('hangPhoto').textContent=busy?'正在处理照片…':state.hanging?'更换树上照片':photo(state)?'挂起树下的照片':'在树上挂照片';
  $('unhang').hidden=!state.hanging;
  $('writeSnow').textContent=state.snowInk.length?'接着写雪地上的字':'在雪地写字';
  for(const b of entries){
   b.setAttribute('aria-pressed',b.dataset.toy===choice);
   b.disabled=busy||b.dataset.toy==='remove'&&!state.pieces.length;
  }
  for(const [slot,b] of dots.entries()){
   const here=state.pieces.find(p=>p.slot===slot);
   const name=spotLabel[slot]+' · '+(here?names[here.kind]:'空位');
   b.setAttribute('aria-label',name);b.title=name;
   b.disabled=!choice||busy;
   b.textContent=here?(choice==='remove'?'−':'↺'):'+';
   b.classList.toggle('occupied',!!here);b.hidden=choice==='remove'&&!here;
  }
  return busy?'正在把照片挂到树上':notice||(writing?'在雪上写字，写完点「写好了」':choice?
   choice==='remove'?'点要收起的摆件':'点雪地上的标记，放下'+names[choice]:'选一件摆饰，或把照片拖到圣诞树上');
 }
 function position(map,show){
  plotsBox.hidden=!show||!choice||writing;
  if(!plotsBox.hidden)for(const [i,[x,y]] of map.ground.entries()){
   const w=plotsBox.clientWidth,h=plotsBox.clientHeight;
   const inner=i<3?map.ground[2][0]:w-map.ground[3][0];
   const spacing=Math.min(39,(inner-19)/2);
   const mark=i<3?inner-(2-i)*spacing:w-inner+(i-3)*spacing;
   const left=w<=365?mark:Math.min(w-18,Math.max(18,x));
   const b=dots[i];b.style.setProperty('--shift',(x-left)+'px');
   b.style.left=left+'px';b.style.top=Math.min(h-17,y)+'px';
  }
  const area=$('snowBoundary');
  area.hidden=!show||!map.field;
  if(map.field){area.style.width=map.field.width+'px';area.style.height=map.field.height+'px'}
 }
 function ink(e,view,field,begin=false){
  if(!field)return;
  const b=view.getBoundingClientRect();
  const x=(.5+(e.clientX-b.x-b.width/2)/field.width-.04)/.92;
  const y=(.5+(e.clientY-b.y-b.height/2)/field.height-.095)/.81;
  if(begin){
   if(x<-.05||x>1.05||y<-.12||y>1.12)return;
   if(state.snowInk.length>=lineLimit||cap(state.snowInk)<2){change(null,'这块雪地写满了，可以撤销一笔');return}
   pen=[];notice='';
  }
  if(!pen)return;
  const p=[x,y].map(v=>Math.max(0,Math.min(255,255*v)));
  if(!pen.length||Math.hypot(p[0]-pen.at(-1)[0],p[1]-pen.at(-1)[1])>.95){
   if(pen.length<1800)pen.push(p);
  }
 }
 function lift(save){
  if(!pen)return;
  const stroke=save?simplify(pen,cap(state.snowInk)):[];
  pen=null;
  if(stroke.length)change({...state,snowInk:[...state.snowInk,stroke]});else refresh();
 }
 function history(back){
  const from=back?previous:next,to=back?next:previous;
  if(!from.length||busy)return;
  to.push(state);state=from.pop();choice='';pen=null;notice=back?'已撤销':'已重做';refresh();
 }
 $('layoutUndo').onclick=()=>history(true);
 $('layoutRedo').onclick=()=>history(false);
 $('layoutRevert').onclick=()=>{choice='';change(start,'恢复了打开时的布置')};
 $('clearSnow').onclick=()=>change({...state,snowInk:[]},'雪地抹平了，可以重新写');
 $('writeSnow').onclick=()=>{choice=notice='';writing=true;refresh()};
 $('returnSnow').onclick=()=>{writing=false;change(null,state.snowInk.length?'笔迹会留在雪地里':'')};
 $('unhang').onclick=()=>change({...state,hanging:false},'已取下，照片仍收在树下的回忆里');
 function choose(){
  if(busy)return;
  if(!state.hanging&&photo(state))change({...state,hanging:true},'树下的照片已挂在枝头');
  else $('hangFile').click();
 }
 $('hangPhoto').onclick=choose;
 $('hangFile').onchange=e=>{
  const input=e.target,file=input.files[0];input.value='';
  if(file)hang(file);
 };
 async function hang(file){
  if(!file||!state||busy)return;
  const request=++token;busy=true;notice=choice='';refresh();
  try{
   const url=await compress(file);
   if(request!==token)return;
   const before=state.pins.find(p=>p.spot==='tree');
   const pin={spot:'tree',text:before?.text||'',photo:url};
   const pins=before?state.pins.map(p=>p===before?pin:p):[...state.pins,pin];
   busy=false;change({...state,pins,hanging:true},'照片挂好了，点树下的信封能看大图');
  }catch{if(request===token){busy=false;change(null,'无法读取这张照片，请换一张')}}
 }
 function snapshot(){
  return pen?.length?{...state,snowInk:[...state.snowInk,pen]}:state;
 }
 return {enter,leave,cancel,draw,snapshot,position,choose,hang,ink,lift,
  get value(){return state},get writing(){return writing},get choice(){return choice},get busy(){return busy}};
}
