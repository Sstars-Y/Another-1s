const actions={hug:'抱了抱你',palm:'牵起了你的手',wait:'和你并肩站了一会儿',heart:'和你比了一颗心'};
const labels={hug:'拥抱',palm:'牵手',wait:'并肩',heart:'比心'};
const $=id=>document.getElementById(id);
const time=s=>(s>=60?Math.floor(s/60)+' 分 ':'')+s%60+' 秒';
export function replyText(answer,from){
 const {seconds,mode,left}=answer;
 const body=mode?actions[mode]:left.length?'补上了另一半心':'在这一秒停了 '+time(seconds);
 return (from||'对方')+' '+body+(seconds&&(mode||left.length)?'。\n这一秒，停了 '+time(seconds):'。');
}
export function replyChoices(change){
 let available;
 const fields=['includeAction','includeTime','includeHeart'];
 function setup(value,selected){
  available=value;
  $('responseRow').hidden=!value;
  if(!value)return;
  $('actionName').textContent=labels[value.mode]||'动作';
  $('durationName').textContent=time(value.seconds);
  const choices=e=>[e?.mode,e?.seconds,e?.left?.length];
  fields.forEach((id,i)=>{
   const box=$(id);
   box.checked=!!choices(selected)[i];box.parentElement.hidden=!choices(value)[i];
  });
 }
 function select(){
  const [pose,stamp,heart]=fields.map(id=>$(id).checked&&!$(id).parentElement.hidden);
  if(!available||!(pose||stamp||heart))return change(null);
  const {mode,seconds,left,right}=available;
  change({mode:pose?mode:null,seconds:stamp?seconds:0,left:heart?left:[],right:heart?right:[]});
 }
 for(const id of fields)$(id).onchange=select;
 return setup;
}

// Coordinates from the sender's 440×256 sheet and recipient's normalized
// contour share the same anchor. Draw the halves in succession.
export function drawAnswer(canvas,answer,progress=1){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 c.clearRect(0,0,w,h);
 if(!answer?.left.length)return;
 const r=Math.min(w*.42,h*.46);
 const left=answer.left.map(([x,y])=>[(x-220)/116,(y-122)/116]);
 const right=answer.right.map(p=>p.map(n=>(n/255-.5)*5));
 right[0]=left[0];right[right.length-1]=left.at(-1);
 c.save();c.translate(w/2,h*.49);c.lineCap='round';c.lineJoin='round';
 for(const [i,path] of [left,right].entries()){
  const count=Math.floor(Math.min(1,progress*2-i)*path.length);
  if(count<1)continue;
  const color=i?'#81ddff':'#ffd688';
  c.shadowBlur=r*.13;c.shadowColor=color;c.strokeStyle=color;c.lineWidth=.048*r;
  c.beginPath();
  for(let j=0;j<count;j++)c.lineTo(path[j][0]*r,path[j][1]*r);
  c.stroke();c.strokeStyle='#fff7dc';c.lineWidth=.015*r;c.stroke();
 }
 c.restore();
}
