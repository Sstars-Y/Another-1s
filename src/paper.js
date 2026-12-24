import {drawSnow,toyLabel,spotLabel} from './layout.js';
import {replyText,drawAnswer} from './answer.js';
import {loadGiftFile} from './delivery.js';
import {pairedInk} from './frost.js';

const places={town:'雪中小镇',library:'图书馆',coast:'海边灯塔'};
const skies={winter:'冬夜',aurora:'极光',dawn:'晨曦'};
const spots={lamp:'路灯下',tree:'圣诞树旁',bench:'长椅上',window:'雾窗前'};
const svgNS='http://www.w3.org/2000/svg';
function add(parent,tag,cls,text){
 const node=document.createElement(tag);
 if(cls)node.className=cls;
 if(text!==undefined)node.textContent=text;
 parent.append(node);
 return node;
}

// The illustration is made entirely of local shapes. Gift data never goes
// through the HTML parser, including the sender's hand-drawn line.
function skyline(parent){
 const illustration=add(parent,'div','paper-sky');
 illustration.setAttribute('aria-hidden','true');
 const pines=[[5,164,1.23],[32,149,.8],[66,156,1],[105,139,.54],[172,154,.84],[210,150,.51],
  [312,139,.49],[367,152,.87],[402,144,.49],[490,149,.58],[527,139,.77],[624,153,.89],[676,149,.63],[711,160,1.24]];
 const houses=[[72,144,.72],[122,151,.95],[232,146,.84],[287,155,.68],[423,153,.81],
  [469,145,.67],[569,146,.91],[657,160,.84]];
 const repeat=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
 illustration.innerHTML=`<svg viewBox="0 0 720 170" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="paper-night" x2="0%" y2="100%">
   <stop stop-color="#0e213c"/><stop offset=".63" stop-color="#406789"/><stop offset="1" stop-color="#f2be92"/>
  </linearGradient>
  <radialGradient id="paper-glow">
   <stop stop-color="#ffdc8d" stop-opacity=".7"/><stop offset="1" stop-color="#ffdea7" stop-opacity="0"/>
  </radialGradient>
  <g id="paper-fir">
   <path fill="#163853" d="M-3 0v-12h-25l17-25-12 3 16-25-9 3L0-94l16 38-9-3 16 25-12-3 17 25H3V0Z"/>
   <path fill="#c6dfed" d="M0-94l11 28-10-9-12 10ZM-7-58l-11 17 21-12-8 1ZM9-51l9 11-12-5ZM-11-37l-11 17 21-13-10 3Z"/>
  </g>
  <g id="paper-house">
   <path fill="#653946" d="M-33 0v-30L-16-53l17 23V0Z"/>
   <path fill="#293c58" d="M1-30h35V0H1Z"/><path fill="#86a0bb" d="M-16-53h36l21 25H2Z"/>
   <path fill="#fff7e8" d="M-39-29l22-29h37l13 13-18-5h-26L7-27H0l-17-22-15 20Z"/>
   <path fill="#283952" d="M13-49v-15h8v24Z"/><rect x="11" y="-66" width="12" height="4" rx="2" fill="#fff7e8"/>
   <circle cx="-17" cy="-31" r="4" fill="#fee2a3"/>
   <path fill="#ffce79" d="M-28-22h7v11h-7zm14 0h8v11h-8zM8-19h6v9H8zm13 0h6v9h-6z"/>
   <circle cx="-15" cy="-21" r="27" fill="url(#paper-glow)" opacity=".58"/>
  </g>
 </defs>
 <rect width="720" height="170" fill="url(#paper-night)"/>
 <circle cx="435" cy="45" r="78" fill="url(#paper-glow)" opacity=".6"/>
 <path d="M437 23a21 21 0 1 0 16 33A23 23 0 0 1 437 23Z" fill="#fff0c8"/>
 <path fill="#91abc2" d="M0 104 72 65l38 19 41-27 95 51 49-14 43 23 40-25 83 9 103-55 38 29 59-19 59 43v71H0Z"/>
 <path fill="#d2deea" d="m108 86 43-29 56 30-45-16 5 7-18-11Zm386-2 70-38 38 29-26-12 7 9-20-14-13 10 2-6Z"/>
 <path fill="#486684" d="M0 72q67 11 136 46 68-29 155-14t139 9q83-34 173-7l117-34v98H0Z"/>
 ${repeat(70,i=>`<use href="#paper-fir" transform="translate(${i*11} ${143+Math.round(6*Math.sin(i*.26))}) scale(.${26+i*13%36})" opacity=".65"/>`)}
 <path fill="#94b8d4" d="M0 123q99-8 259 11t461-21v57H0Z"/>
 <g transform="translate(263 135)">
  <path fill="#653946" d="M-20 0v-77h40V0Z"/><path fill="#222f47" d="M8-77h12V0H8Z"/>
  <path fill="#182e48" d="M-25-77 0-116l25 39Z"/><path fill="#e1eff8" d="M-25-77 0-116l14 27-15-15-17 27Z"/>
  <path stroke="#ffdb84" stroke-width="2" d="M0-120v10"/><circle cy="-121" r="3" fill="#fff2c6"/>
  <path stroke="#fff0d5" stroke-width="4" d="M-23-75h46m-46 32h46"/>
  <circle cy="-59" r="13" fill="#ffdfa1"/><circle cy="-59" r="25" fill="url(#paper-glow)"/>
  <path stroke="#553737" stroke-width="2" d="M0-68v10l-3-6"/>
  <path fill="#ffd38c" d="M-12-34h4v17h-4zm9 0h4v17h-4zm9 0h4v17H6z"/>
 </g>
 ${houses.map(([x,y,s])=>`<use href="#paper-house" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}
 ${pines.map(([x,y,s])=>`<use href="#paper-fir" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}
 <g transform="translate(367 69)">
  <circle r="19" fill="url(#paper-glow)"/>
  <path fill="#ffe098" d="M0-8 2-2 8-2 3 2 5 8 0 4-5 8-3 2-8-2-2-2Z"/>
  ${repeat(3,i=>`<g transform="translate(0 ${26+18*i})">${repeat(4+2*i,j=>`<circle cx="${(j-1.5-i)*5}" cy="${4*Math.sin(j*Math.PI/(3+2*i))}" r="1.3" fill="#ffda89"/>`)}</g>`)}
 </g>
 <path fill="#b9d3e6" d="M0 153q157-23 346-3t374-13v33H0Z"/>
 <path fill="#fff5df" d="M0 136q140 39 330 15t390 1v18H0Z"/>
 ${repeat(142,i=>`<circle cx="${(i*97+i*i*11)%719}" cy="${i*59%155}" r="${i%7?.86:1.63}" opacity=".${5+i%5}" fill="#fffcf0"/>`)}
 </svg>`;
}

function inkHeart(parent,ink){
 const svg=document.createElementNS(svgNS,'svg');
 svg.setAttribute('viewBox','-2 -1.2 4 2.5');
 svg.setAttribute('role','img');
 svg.setAttribute('aria-label','寄信人手绘的半颗心，虚线补上另一半');
 const {left,right}=pairedInk(ink);
 for(const path of [left,right]){
  const line=document.createElementNS(svgNS,'polyline');
  line.setAttribute('points',path.map(([x,y])=>x+','+y).join(' '));
  if(path===right)line.setAttribute('stroke-dasharray','.04 .1');
  svg.append(line);
 }
 parent.append(svg);
}

function read(parent,{info,custom}){
 const {chapters=[],pins=[],history=[],ink=[]}=custom;
 const letter=add(parent,'div','paper-letter');
 add(letter,'h3','paper-to','给 '+(info.to||'你'));
 chapters.forEach(({site,sky,text},index)=>{
  const section=add(letter,'section','paper-chapter');
  add(section,'h4','', ['第一幕','第二幕','第三幕'][index]+'　'+places[site]+' · '+skies[sky]);
  add(section,'p','',text);
 });
 if(custom.pieces?.length||custom.snowInk?.length){
  const site=add(letter,'section','paper-chapter');
  add(site,'h4','','我们的小镇');
  if(custom.pieces?.length)add(site,'p','',custom.pieces.map(p=>spotLabel[p.slot]+'的'+toyLabel[p.kind]).join('、'));
  if(custom.snowInk?.length){
   const c=add(site,'canvas','paper-snow');c.width=768;c.height=288;c.setAttribute('aria-label','雪地上的手写笔迹');
   drawSnow(c.getContext('2d'),custom.snowInk);
  }
 }
 if(custom.response){
  add(letter,'p','paper-echo',replyText(custom.response,info.from));
  if(custom.response.left.length){
   const c=add(letter,'canvas','paper-heart-echo');c.width=530;c.height=460;
   c.setAttribute('aria-label','两人画完的心');drawAnswer(c,custom.response);
  }
 }
 add(letter,'p','paper-line',custom.line||info.note);
 const sign=add(letter,'div','paper-sign');
 if(ink.length>=2)inkHeart(sign,ink);
 if(info.from)add(sign,'span','paper-from','—— '+info.from);
 if(pins.length){
  const memories=add(letter,'section','paper-notes');
  add(memories,'h3','','藏在雪里的回忆');
  for(const {spot,photo,text} of pins){
   const card=add(memories,'figure','paper-pin');
   add(card,'h4','',spot==='tree'&&custom.hanging?'挂在圣诞树上的照片':spots[spot]);
   if(photo&&photo.startsWith('data:image/jpeg;base64,')){
    const picture=add(card,'img');
    picture.alt=spots[spot]+'的照片';
    picture.onerror=()=>{
     picture.remove();
     add(card,'span','paper-broken','这张照片暂时无法显示。');
    };
    picture.src=photo;
   }
   if(text)add(card,'figcaption','',text);
  }
 }
 if(history.length){
  const thread=add(letter,'section','paper-thread');
  add(thread,'h3','','往来信件');
  for(const {line,from} of history){
   const note=add(thread,'div','paper-previous');
   add(note,'h4','',from||'一封信');
   add(note,'p','',line);
  }
 }
}

export function paper(gift,reason){
 const root=document.getElementById('unavailable'),retry=document.getElementById('retry');
 const notice=document.getElementById('reason');
 if(reason)notice.textContent=reason;
 root.classList.add('paper');
 root.setAttribute('role','main');
 root.setAttribute('aria-labelledby','paperTitle');
 root.tabIndex=0;
 root.replaceChildren();
 const wrap=add(root,'div','paper-wrap');
 add(wrap,'h2','','第 61 秒　·　圣诞来信').id='paperTitle';
 const sheet=add(wrap,'article','paper-sheet');
 skyline(sheet);
 if(gift)read(sheet,gift);
 else{
  const intro=add(sheet,'div','paper-intro');
  add(intro,'h3','','雪夜收信处');
  const invalid=document.body.dataset.gift||location.hash.startsWith('#winter=');
  add(intro,'p','',invalid?'这封信没能打开。请试试寄信人发来的完整 HTML 文件。':'选一封《第 61 秒》的 HTML 来信，在这里读完故事、照片和寄语。');
 }
 const actions=add(wrap,'div','paper-actions');
 const file=add(actions,'input');
 file.type='file';file.accept='.html,.htm,text/html';file.hidden=true;file.id='paperFile';
 const open=add(actions,'button','',gift?'打开另一封信':'打开本机来信');
 open.id='paperOpen';open.type='button';
 open.onclick=()=>file.click();
 actions.append(retry);
 const status=add(wrap,'output','paper-status');status.setAttribute('role','status');
 add(wrap,'p','paper-private','只在这台设备上读信，信件和照片不会上传。');
 wrap.append(notice);
 file.onchange=async()=>{
  const selected=file.files[0];file.value='';
  if(!selected)return;
  open.disabled=true;status.textContent='正在拆信…';
  const next=await loadGiftFile(selected).catch(()=>null);
  if(!file.isConnected)return;
  open.disabled=false;
  if(next)paper(next,reason);
  else status.textContent='无法读取这封信，请选择《第 61 秒》导出的完整 HTML 文件。';
 };
 root.scrollTop=0;
 root.focus({preventScroll:true});
}
