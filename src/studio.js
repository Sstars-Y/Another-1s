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
 let draft,wish,tab,drag,angle,queued=false;
 function set(key,value){
  if(scenery.includes(key))draft[key]=value;
  else draft.looks[tab][key]=value;
  refresh();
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
  scene.portrait(view,tab===2,angle);
 }
 function redraw(){if(!queued){queued=true;requestAnimationFrame(preview)}}
 function refresh(){
  $('outfit').hidden=tab===2;$('setting').hidden=tab!==2;
  for(const b of $('parts').children)b.setAttribute('aria-pressed',+b.dataset.part===tab);
  const value=tab===2?draft:styled(wish,draft).looks[tab];
  for(const b of buttons)b.setAttribute('aria-pressed',value[b.dataset.key]===b.dataset.value);
  if(tab!==2)for(const [key,picker] of Object.entries(groups)){
   picker.value=value[key];const custom=!Object.hasOwn(choices[key][1],value[key]);
   picker.classList.toggle('tinted',custom);picker.style.setProperty('--sample',value[key]);
  }
  redraw();
 }
 for(const b of $('parts').children)b.onclick=()=>{tab=+b.dataset.part;angle=0;refresh()};
 view.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  view.setPointerCapture(e.pointerId);drag={x:e.clientX,angle};
 };
 view.onpointermove=e=>{
  if(!drag||!view.hasPointerCapture(e.pointerId))return;
  angle=Math.max(-.69,Math.min(.69,drag.angle+(drag.x-e.clientX)/view.clientWidth*1.7));redraw();
 };
 view.onlostpointercapture=()=>drag=null;
 new ResizeObserver(()=>{if(modal.open)redraw()}).observe(view);
 $('customize').onclick=()=>{
  const {design,base}=current();
  draft={...design,looks:design.looks.map(x=>({...x}))};wish=base;
  tab=0;angle=0;modal.showModal();refresh();
 };
 $('restore').onclick=()=>{draft=blankDesign();angle=0;refresh()};
 $('applyLook').onclick=()=>{commit(draft);modal.close()};
 modal.addEventListener('close',()=>{scene.portrait(null);restore()});
}
