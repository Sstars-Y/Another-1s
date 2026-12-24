// Coordinates are relative to the glass, in screen axes (+y points down).
// scene.square() renders the globe at (512,427) with radius 354 on 1024².
const snapshot={x:512,y:427,r:354,size:1024};
const radius=.78;
const offset=v=>v/127.5-1;
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isInteger)&&
  Math.hypot(offset(p[0]),offset(p[1]))<=radius;
function pack(x,y) {
  const scale=radius/Math.max(radius,Math.hypot(x,y));
  const point=[x,y].map(n=>Math.round(127.5*(1+n*scale)));
  // Rounding at a diagonal can put a sample just outside the allowed disc.
  if (!valid(point)) {
    const k=Math.abs(x)>=Math.abs(y)?0:1;
    point[k]-=Math.sign(point[k]-127.5);
  }
  return point;
}

// A fixed illustration for everyone. No finger geometry, pressure or trace.
const spark='<path d="M0 -7Q.5 -.6 5.5 0Q.5 .6 0 7Q-.5 .6 -5.5 0Q-.5 -.6 0 -7Z"/>';
const art=`
  <span class="tt-amber"></span>
  <svg class="tt-etch" viewBox="-50 -50 100 100" aria-hidden="true">
    <circle class="tt-rim" r="38"/>
    <circle class="tt-count" r="38" pathLength="1" transform="rotate(-90)"/>
    <g class="tt-ridges" transform="rotate(17)">
      <path d="M-22 3C-25-13-15-27 0-27C12-27 21-19 22-8M22-2Q24 9 20 17"/>
      <path d="M-20 13Q-16 4-18-6C-18-17-9-22 0-22C12-22 18-14 18-4Q20 12 14 22"/>
      <path d="M-14 21Q-10 11-13-5Q-14-12-8-15M-3-17C7-19 14-12 13-3Q16 12 8 26"/>
      <path d="M-8 24Q-6 17-7 8M-1 27Q1 20 0 12M5 18Q8 10 7 6"/>
      <path class="tt-heart" transform="rotate(-17)" d="M0 7C-4 3-10 0-9-6C-8-11-2-11 0-7C2-11 8-11 9-6C10 0 4 3 0 7Z"/>
    </g>
    <g class="tt-stars"><g transform="translate(-29 -25)">${spark}</g><g transform="translate(26 28) scale(.7)">${spark}</g></g>
  </svg>`;

export function touch(scene) {
  const dialog=document.createElement('dialog');
  dialog.id='touch-compose';
  dialog.setAttribute('aria-labelledby','touch-heading');
  dialog.innerHTML=`
    <button type="button" id="touch-cancel" aria-label="取消，保留原来的位置">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg>
    </button>
    <h2 id="touch-heading">隔着时间触碰</h2>
    <p id="touch-hint">在玻璃球上按住，留下一点光。<br>等对方也按在这里，两束光就会相遇。</p>
    <button type="button" id="touch-glass" autofocus aria-label="选择玻璃球上的位置"
      aria-describedby="touch-hint touch-keys touch-location">
      <span class="tt-preview" aria-hidden="true" hidden>${art}</span>
    </button>
    <p id="touch-keys">方向键移动，回车键选中，删除键清除</p>
    <div id="touch-location" role="status"><span></span><span id="touch-offset"></span></div>
    <div class="tt-actions">
      <button type="button" id="touch-clear">清除</button>
      <button type="button" id="touch-save">留在这里</button>
    </div>
    <small>只记录选中的位置，不采集指纹</small>`;
  const target=document.createElement('button');
  target.id='touch-target';target.type='button';target.hidden=true;
  target.setAttribute('aria-label','按住这点光，和对方的指尖相遇');
  target.setAttribute('aria-describedby','touch-instructions');
  target.innerHTML=art+`
    <span class="tt-blue" aria-hidden="true"><svg viewBox="-8 -8 16 16">${spark}</svg></span>
    <span class="tt-halo" aria-hidden="true"></span>
    <span id="touch-instructions">按住约一秒，也可以按住空格或回车键</span>
    <span class="tt-tip" aria-hidden="true" hidden>再按久一点</span>`;
  document.getElementById('stage').append(target);
  document.body.append(dialog);
  const el=id=>dialog.querySelector('#touch-'+id);
  const glass=el('glass'),preview=glass.querySelector('.tt-preview');
  const tip=target.querySelector('.tt-tip');
  const locationLabel=el('location').firstElementChild;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let draft=null,apply=null,drag=null;
  let point=null,active=null,hold=null,frame=0,completed=false,notice=0;

  function updateDraft(announce=true) {
    preview.hidden=!draft;
    el('clear').disabled=!draft;
    el('save').textContent=draft?'留在这里':'不留印记';
    if(draft){
      const {x,y,r,size}=snapshot;
      preview.style.left=(x+r*offset(draft[0]))*100/size+'%';
      preview.style.top=(y+r*offset(draft[1]))*100/size+'%';
    }
    if(!announce)return;
    let location='按住球面，滑动手指可调整位置',precision='';
    if(draft){
      const [x,y]=draft.map(offset);
      const axis=(v,low,high)=>Math.abs(v)<.05?'':v<0?low:high;
      const direction=axis(x,'左','右')+axis(y,'上','下');
      location='光停在了'+(direction?direction+'方':'球心');
      const distance=(v,low,high)=>Math.abs(v)<.01?'':'，向'+(v<0?low:high)+Math.round(Math.abs(v)*100)+'%';
      precision=distance(x,'左','右')+distance(y,'上','下');
    }
    locationLabel.textContent=location;
    el('offset').textContent=precision;
  }
  function compose(previous,callback) {
    cancelHold();cancelDrag();
    const canvas=scene.square();
    canvas.setAttribute('aria-hidden','true');
    glass.querySelector('canvas')?.remove();
    glass.prepend(canvas);
    drag=null;draft=valid(previous)?[...previous]:null;apply=callback;
    updateDraft();
    if(!dialog.open)dialog.showModal();
    glass.focus({preventScroll:true});dialog.scrollTop=0;
  }
  function cleanupDialog(){
    if(dialog.open)return;
    cancelDrag();
    apply=draft=drag=null;
    glass.querySelector('canvas')?.remove();
  }
  dialog.addEventListener('close',cleanupDialog);
  el('cancel').onclick=()=>dialog.close();
  el('clear').onclick=()=>{draft=null;updateDraft();glass.focus({preventScroll:true})};
  el('save').onclick=()=>{
    if(!dialog.open||!apply)return;
    const fn=apply,result=draft&&[...draft];
    apply=null;dialog.close();fn(result);
  };
  function pick(e,first=false) {
    const box=glass.getBoundingClientRect();
    const x=((e.clientX-box.left)*snapshot.size/box.width-snapshot.x)/snapshot.r;
    const y=((e.clientY-box.top)*snapshot.size/box.height-snapshot.y)/snapshot.r;
    if(first&&Math.hypot(x,y)>1.03)return false;
    draft=pack(x,y);updateDraft(false);return true;
  }
  glass.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary||drag)return;
    const previous=draft;
    if(!pick(e,true))return;
    glass.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,previous};
    glass.classList.add('tt-drag');
    locationLabel.textContent='滑动调整，松手选中';
    el('offset').textContent='';
  };
  glass.onpointermove=e=>{if(drag?.id===e.pointerId)pick(e)};
  function cancelDrag(){
    if(!drag)return;
    draft=drag.previous;drag=null;
    glass.classList.remove('tt-drag');updateDraft();
  }
  glass.onpointercancel=glass.onlostpointercapture=e=>{if(drag?.id===e.pointerId)cancelDrag()};
  glass.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    pick(e);drag=null;
    glass.classList.remove('tt-drag');updateDraft();
  };
  glass.onkeydown=e=>{
    const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if(!dir&&!['Home','Delete','Backspace','Enter',' '].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    if(drag)return;
    if(dir){
      const step=e.shiftKey ? .15 : .04;
      const [x,y]=draft?draft.map(offset):[0,0];
      draft=pack(x+step*dir[0],y+step*dir[1]);
    }else if(e.key==='Delete'||e.key==='Backspace')draft=null;
    else if(e.key==='Home'||!draft)draft=pack(0,0);
    updateDraft();
  };
  glass.onclick=e=>{
    if(e.detail===0&&!draft){draft=pack(0,0);updateDraft()}
  };
  glass.oncontextmenu=e=>e.preventDefault();

  function showTip(){
    clearTimeout(notice);tip.hidden=false;
    notice=setTimeout(()=>{tip.hidden=true},1600);
  }
  function paint(p) {
    const t=p*p*(3-2*p);
    target.style.setProperty('--tt-p',String(p));
    target.style.setProperty('--tt-join',String(reduced.matches?+(p===1):t));
  }
  function cancelHold() {
    if(!hold)return;
    const {id}=hold;
    hold=null;
    cancelAnimationFrame(frame);frame=0;
    if(typeof id==='number'&&target.hasPointerCapture(id))target.releasePointerCapture(id);
    target.classList.remove('tt-held');
    paint(0);
  }
  function tick(now) {
    if(!hold||!active)return;
    if(document.hidden||document.querySelector('dialog[open]')){cancelHold();return}
    const p=Math.min(1,Math.max(0,(now-hold.start)/950));
    paint(p);
    if(p<1){frame=requestAnimationFrame(tick);return}
    completed=true;hold=null;frame=0;
    target.classList.remove('tt-held');
    target.classList.add('tt-met');
    target.setAttribute('aria-disabled','true');
    active();
  }
  function begin(id) {
    if(!active||completed||hold||target.hidden)return;
    hold={id,start:performance.now()};
    tip.hidden=true;
    target.classList.add('tt-held');
    frame=requestAnimationFrame(tick);
  }
  function end(id) {
    if(hold?.id!==id)return;
    // A slow frame should not turn a full hold into a missed touch.
    if(performance.now()-hold.start>=950){
      cancelAnimationFrame(frame);tick(performance.now());return;
    }
    cancelHold();showTip();
  }
  target.onpointerdown=e=>{
    e.stopPropagation();
    if(e.button!==0||!e.isPrimary||hold||completed)return;
    target.setPointerCapture(e.pointerId);begin(e.pointerId);
  };
  target.onpointermove=e=>{
    e.stopPropagation();
    if(hold?.id!==e.pointerId)return;
    const b=target.getBoundingClientRect();
    if(Math.hypot(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)>b.width*.69)cancelHold();
  };
  target.onpointerup=e=>{e.stopPropagation();end(e.pointerId)};
  target.onpointercancel=target.onlostpointercapture=e=>{
    e.stopPropagation();if(hold?.id===e.pointerId)cancelHold();
  };
  target.onkeydown=e=>{
    if(e.key!=='Enter'&&e.key!==' ')return;
    e.stopPropagation();e.preventDefault();
    if(!e.repeat)begin(e.key);
  };
  target.onkeyup=e=>{
    if(e.key!=='Enter'&&e.key!==' ')return;
    e.preventDefault();e.stopPropagation();end(e.key);
  };
  target.onclick=e=>{
    e.stopPropagation();e.preventDefault();
    // Assistive technologies may activate a button without pointer/key events.
    if(e.detail===0)begin('assistive');
  };
  target.oncontextmenu=e=>e.preventDefault();
  target.onblur=cancelHold;
  function interrupt(){cancelHold();cancelDrag()}
  window.addEventListener('blur',interrupt);
  window.addEventListener('pagehide',interrupt);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});

  function resize(){
    if(!point)return;
    const {cx,cy,r}=scene.lens;
    if(!Number.isFinite(cx+cy+r)||r<=0){target.hidden=true;cancelHold();return}
    target.style.left=cx+r*offset(point[0])+'px';
    target.style.top=cy+r*offset(point[1])+'px';
    target.style.setProperty('--tt-size',Math.max(60,Math.min(98,r*.36))+'px');
    target.hidden=false;
  }
  function hide(){
    cancelHold();clearTimeout(notice);
    target.hidden=tip.hidden=true;
    target.classList.remove('tt-met');
    target.removeAttribute('aria-disabled');
    completed=false;point=active=null;paint(0);
  }
  function sync(next,callback){
    if(typeof callback!=='function'||!valid(next)){hide();return}
    if(!point||next[0]!==point[0]||next[1]!==point[1]){
      hide();point=[...next];
    }
    active=callback;resize();
  }
  function stop(){
    hide();cancelDrag();
    if(dialog.open)dialog.close();
  }
  return {compose,sync,resize,stop};
}
