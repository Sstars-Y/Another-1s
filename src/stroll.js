import {unveil} from './unveil.js';

const names={lamp:'路灯',bench:'长椅',tree:'圣诞树',window:'雾窗'};
// These scenes belong only to the example. The writing desk starts empty.
export const sampleChapters=[
 {site:'library',sky:'winter',shot:'wide',motif:'book',text:'那时候，图书馆晚上十点关门。'},
 {site:'library',sky:'winter',shot:'lamp',motif:'book',text:'你总在九点五十九分来等我。'},
 {site:'library',sky:'winter',shot:'window',motif:'book',text:'后来，图书馆改成了通宵开放。'}
];
export const samplePins=[
 {spot:'lamp',text:'我从二楼就看得到你。你朝窗户挥手，影子也跟着挥手。',photo:''},
 {spot:'bench',text:'坐在这里的时候，你把围巾分了我一半。我一直记得。',photo:''},
 {spot:'window',text:'你在窗上写了个“明天见”。后来我每天都想见你。',photo:''}
];
export function stroll(host,historyButton){
 const history=document.getElementById('correspondence');
 let buttons=[],aim=null,held=0;
 function display(pins,letters){
  aim=null;held=0;host.replaceChildren();
  historyButton.hidden=!letters.length;
  historyButton.onclick=()=>{
   document.getElementById('letters').replaceChildren(...letters.map(({from,line})=>{
    const block=document.createElement('p'),by=document.createElement('small');
    by.textContent=from||'一封信';block.append(by,document.createTextNode(line));return block;
   }));
   history.showModal();
  };
  buttons=pins.map(p=>{
   const b=document.createElement('button');
   b.type='button';b.className='pin';b.dataset.pin=p.spot;
   b.innerHTML='<svg aria-hidden="true"><use href="#envelope"/></svg><span></span>';
   b.lastChild.textContent=names[p.spot];b.setAttribute('aria-label','打开'+names[p.spot]+'的回忆');
   b.onclick=()=>{b.classList.add('read');unveil(p)};
   host.append(b);return b;
  });
 }
 function render(points){
  for(const b of buttons){
   const [x,y]=points[b.dataset.pin];
   b.style.left=x+'px';b.style.top=y+'px';
  }
 }
 function hover(x,y,pinch,dt){
  const near=pinch&&buttons.find(b=>Math.hypot(b.offsetLeft-x,b.offsetTop-y)<42);
  if(near!==aim){aim?.classList?.remove('aim');aim=near||null;held=0}
  if(!aim)return false;
  aim.classList.add('aim');
  if((held+=dt)>.58){aim.click();aim.classList.remove('aim');held=0;aim=null}
  return true;
 }
 return {display,render,hover};
}
