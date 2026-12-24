import {decorate} from './decorate.js';
const $=id=>document.getElementById(id);
const initial=[
 {coat:'#d53539',scarf:'#ffefcb',hair:'#753921',style:'bob',hat:'knit'},
 {coat:'#216794',scarf:'#ffbf49',hair:'#42252a',style:'short',hat:'knit'}
];
const choices={
 style:['发型',{short:'短发',bob:'齐耳',long:'长发',bun:'丸子头'}],
 hat:['帽子',{knit:'毛线帽',beret:'贝雷帽',none:'不戴帽'}],
 hair:['发色',{'#241c27':'黑茶','#42252a':'深棕','#753921':'栗子','#af6440':'红茶','#ebbc78':'浅金','#c9c4d1':'银灰'}],
 coat:['大衣',{'#d53539':'冬青红','#216794':'海蓝','#177868':'松绿','#e69e38':'琥珀','#c887b4':'豆沙粉','#ffe6bd':'奶油白'}],
 scarf:['围巾',{'#ffefcb':'象牙白','#ffbf49':'蜂蜜金','#ed4b4d':'莓红','#76caff':'冰蓝','#50cf94':'薄荷','#be94ff':'淡紫'}],
 site:['风景',{town:'小镇',library:'图书馆',coast:'海边灯塔'}],
 sky:['天色',{winter:'冬夜',aurora:'极光',dawn:'晨曦'}],
 snow:['落雪',{light:'小雪',normal:'中雪',heavy:'大雪'}],
 place:['在哪里见面',{tree:'圣诞树下',bridge:'雪桥上',lamp:'路灯旁'}],
 motif:['纪念物',{auto:'随回忆',book:'书本',umbrella:'雨伞',train:'车票',sea:'帆船',coffee:'咖啡',flower:'玫瑰',star:'礼盒'}]
};
const scenery=['site','sky','snow','place','motif'];
const colors=['hair','coat','scarf'];
export const blankDesign=()=>({looks:[{},{}],place:'tree',motif:'auto',site:'town',sky:'winter',snow:'normal'});
// Only deliberate edits override a scarf or keepsake suggested by the letter.
export function styled(wish,design){
 const looks=initial.map((base,i)=>({...base,...(i?{scarf:wish.scarf}:{}),...design.looks[i]}));
 return {...wish,looks,site:design.site,sky:design.sky,snow:design.snow,place:design.place,scarf:looks[1].scarf,motif:design.motif==='auto'?wish.motif:design.motif};
}
export function studio(scene,{current,commit,restore}){
 const modal=$('studio'),view=$('portrait'),groups={},buttons=[];
 const tools=decorate(refresh),hint=$('studioHint'),locations=$('locations');
 const targets=Array.from(locations.children),ghost=$('dragDoll'),drop=$('dropTree');
 let draft,wish,tab,drag,angle,queued=false,map,frame=0,weather=2,snowUntil=0;
 function runSnow(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  snowUntil=performance.now()+1040;redraw();
 }
 function set(key,value){
  if(scenery.includes(key))draft[key]=value;
  else draft.looks[tab][key]=value;
  refresh();if(key==='snow'||key==='sky')runSnow();
 }
 for(const [key,[label,values]] of Object.entries(choices)){
  const field=document.createElement('div'),options=document.createElement('div');
  field.className='field';field.textContent=label;
  options.className='samples '+key;options.setAttribute('role','group');options.setAttribute('aria-label',label);
  const color=colors.includes(key);
  for(const [value,name] of Object.entries(values)){
   const b=document.createElement('button');
   b.dataset.key=key;b.dataset.value=value;b.setAttribute('aria-label',name);
   if(color){b.className='swatch';b.style.setProperty('--sample',value);b.title=name}
   else b.textContent=name;
   b.onclick=()=>set(key,value);
   buttons.push(b);options.append(b);
  }
  if(color){
   const picker=document.createElement('input');
   picker.type='color';picker.setAttribute('aria-label','自选'+label);picker.title='自选'+label;
   picker.oninput=()=>set(key,picker.value);
   groups[key]=picker;options.append(picker);
  }
  field.append(options);
  $(scenery.includes(key)?'setting':'outfit').append(field);
 }
 function preview(){
  queued=false;if(!modal.open)return;
  const selected=styled(wish,draft);
  scene.environment(selected);scene.configure(selected.looks,selected.place);scene.memento(selected.motif);
  const moving=drag?.mode==='move',writing=tools.writing;
  const loading=scene.layout(tools.snapshot(),writing);
  loading?.then(()=>{if(modal.open)redraw()});
  const now=performance.now();
  if(now<snowUntil&&!writing){
   weather+=Math.min(.15,(now-frame)/1000);redraw();
  }
  frame=now;
  map=scene.portrait(view,tab>=2||moving,tools.choice?0:angle,{drawing:writing,arranging:tab===3&&!moving,weather});
  if(!map)return;
  tools.position(map,tab===3&&!moving);
  locations.hidden=ghost.hidden=!moving;
  if(moving){
   for(const b of targets){
    let [x,y]=map.targets[b.dataset.meet];
    const clamp=(v,max)=>Math.max(25,Math.min(max-25,v));
    x=clamp(x,view.clientWidth);y=clamp(y,view.clientHeight);
    b.style.left=x+'px';b.style.top=y+'px';
   }
   destination(drag.x,drag.y);
  }
  const [x,y]=map.targets.tree;
  drop.style.left=x+'px';drop.style.top=y+'px';
 }
 function redraw(){if(!queued){queued=true;requestAnimationFrame(preview)}}
 function refresh(){
  $('outfit').hidden=tab>=2;$('setting').hidden=tab!==2;$('garden').hidden=tab!==3;
  const note=tools.draw();
  modal.dataset.section=String(tab);view.classList.toggle('writing',tools.writing);
  hint.textContent=tab===3?note:tab===2?'点天空换天色，按住换雪量':'点人偶换装，拖动人偶选见面地点';
  $('restore').hidden=tab===3;
  for(const b of $('parts').children)b.disabled=tools.busy;
  for(const b of $('parts').children)b.setAttribute('aria-pressed',+b.dataset.part===tab);
  const value=tab>=2?draft:styled(wish,draft).looks[tab];
  for(const b of buttons)b.setAttribute('aria-pressed',value[b.dataset.key]===b.dataset.value);
  if(tab<2)for(const [key,picker] of Object.entries(groups)){
   picker.value=value[key];const custom=!Object.hasOwn(choices[key][1],value[key]);
   picker.classList.toggle('tinted',custom);picker.style.setProperty('--sample',value[key]);
  }
  redraw();
 }
 function select(n){
  if(tools.busy)return;
  tools.cancel();tab=n;angle=0;refresh();
 }
 for(const b of $('parts').children)b.onclick=()=>select(+b.dataset.part);
 function coords(e){const b=view.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
 function destination(x,y){
  if(!drag||drag.mode!=='move')return;
  ghost.style.left=x+'px';ghost.style.top=y+'px';
  let nearest=56,hit=null;
  for(const b of targets){
   const distance=Math.hypot(b.offsetLeft-x,b.offsetTop-y);
   if(distance<nearest){hit=b;nearest=distance}
  }
  for(const b of targets)b.classList.toggle('over',b===hit);
  drag.target=hit?.dataset.meet;
 }
 view.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag||!map||tools.busy||e.target.closest('button'))return;
  const [x,y]=coords(e),ink=tools.writing;
  view.setPointerCapture(e.pointerId);
  const actor=ink?-1:map.hit(x,y);
  drag={id:e.pointerId,sx:x,sy:y,x,y,angle,time:performance.now(),actor,mode:ink?'ink':'tap'};
  if(ink){tools.ink(e,view,map.field,true);redraw()}
 };
 view.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||!view.hasPointerCapture(e.pointerId))return;
  const [x,y]=coords(e);drag.x=x;drag.y=y;
  if(drag.mode==='ink'){tools.ink(e,view,map.field);redraw();return}
  if(drag.mode==='tap'&&Math.hypot(x-drag.sx,y-drag.sy)>8){
   drag.mode=drag.actor>=0?'move':'rotate';
   if(drag.mode==='move'){
    angle=0;hint.textContent='拖到树下、路灯或雪桥';
    const a=map.actors[drag.actor],photo=document.createElement('canvas'),world=$('world');
    photo.width=photo.height=92;const scale=world.width/view.clientWidth,edge=1.21*a.r;
    photo.getContext('2d').drawImage(world,(a.x-edge*.5)*scale,(a.y-a.r*1.02)*scale,edge*scale,edge*scale,0,0,92,92);
    ghost.replaceChildren(photo);
    ghost.style.setProperty('--coat',styled(wish,draft).looks[drag.actor].coat);
    redraw();
   }
  }
  if(drag.mode==='move')destination(x,y);
  if(drag.mode==='rotate'&&!tools.choice){
   angle=Math.max(-.69,Math.min(.69,drag.angle+(drag.sx-x)/view.clientWidth*1.7));redraw();
  }
 };
 function release(e,done){
  if(!drag||drag.id!==e.pointerId)return;
  const [x,y]=coords(e),d=drag;
  if(d.mode==='move'&&done)destination(x,y);
  drag=null;locations.hidden=ghost.hidden=true;ghost.replaceChildren();
  if(d.mode==='ink'){if(done)tools.ink(e,view,map.field);tools.lift(done);return}
  if(!done){angle=d.angle;refresh();return}
  if(d.mode==='move'){
   if(d.target){draft.place=d.target;select(2);hint.textContent='约在'+choices.place[1][d.target]+'见面'}
   else{angle=d.angle;refresh()}
   return;
  }
  if(d.mode!=='tap')return;
  if(d.actor>=0){select(d.actor);return}
  if(tab>=2&&!tools.choice&&map.onTree(x,y)){
   if(tab!==3)select(3);
   tools.choose();return;
  }
  if(tab>=2&&!tools.choice&&y<view.clientHeight*.48){
   const key=performance.now()-d.time>450?'snow':'sky',opts=Object.keys(choices[key][1]);
   set(key,opts[(opts.indexOf(draft[key])+1)%opts.length]);
   hint.textContent=choices.sky[1][draft.sky]+' · '+choices.snow[1][draft.snow];
  }
 }
 view.onpointerup=e=>release(e,true);
 view.onlostpointercapture=view.onpointercancel=e=>release(e,false);
 view.oncontextmenu=e=>e.preventDefault();
 view.ondragover=e=>{
  e.preventDefault();if(!map||tools.writing||tools.busy)return;
  if(tab<2)select(3);
  drop.hidden=false;
  const over=map.onTree(...coords(e));
  drop.classList.toggle('over',over);e.dataTransfer.dropEffect=over?'copy':'none';
 };
 view.ondragleave=e=>{if(!view.contains(e.relatedTarget))drop.hidden=true};
 view.ondrop=e=>{
  e.preventDefault();drop.hidden=true;
  if(!map||tools.writing||tools.busy||!map.onTree(...coords(e)))return;
  const file=e.dataTransfer.files[0];if(!file)return;
  if(tab!==3)select(3);
  tools.hang(file);
 };
 new ResizeObserver(()=>{if(modal.open)redraw()}).observe(view);
 $('customize').onclick=()=>{
  const {design,base,extra}=current();
  map=drag=null;weather=2;snowUntil=0;drop.hidden=true;tools.enter(extra);
  draft={...design,looks:design.looks.map(x=>({...x}))};wish=base;
  tab=0;angle=0;modal.showModal();modal.scrollTop=0;refresh();
 };
 $('restore').onclick=()=>{draft=blankDesign();angle=0;refresh()};
 $('applyLook').onclick=()=>{if(!tools.busy){commit(draft,tools.value);modal.close()}};
 modal.addEventListener('close',()=>{if(modal.open)return;tools.leave();drag=map=null;scene.portrait(null);restore()});
}
