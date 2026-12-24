import {inkGuide,pairedInk} from './frost.js';

const places = [
  ['lamp', '路灯', '还记得那天，我们站在灯下说了多久吗？',
   'M8 6l4-4 4 4M7 6h10l-1 8H8zM12 14v8M9 22h6M4 8H2m20 0h-2M12 9v2'],
  ['tree', '圣诞树', '我把那年没说出口的愿望，挂在了这棵树上。',
   'M12 2L6 10h3l-5 5h4l-5 4h18l-5-4h4l-5-5h3zM12 19v3'],
  ['bench', '长椅', '那张长椅旁，你把围巾分了一半给我。',
   'M5 5h14v7H5zM5 8.5h14M3 15h18v2H3zM6 12v3m12-3v3M6 17l-1 4m13-4 1 4'],
  ['window', '雾窗', '玻璃上写的字早就消失了，我还记得。',
   'M4 21V10a8 8 0 0 1 16 0v11M2 21h20M12 2v19M4 11h16']
];
const has = p => !!(p.text.trim() || p.photo);
const distance = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);

// Uniform arclength keeps the stroke small and its playback speed steady,
// even if a pen device delivers hundreds of intermediate events.
function compact(points) {
  const lengths = [0];
  for (let i=1;i<points.length;i++) lengths.push(lengths[i-1]+distance(points[i],points[i-1]));
  const length = lengths.at(-1);
  const count = Math.min(79,Math.ceil(length/6));
  const result = [];
  for (let i=0,j=1;i<=count;i++) {
    const at = length*i/count;
    while (j<lengths.length-1 && lengths[j]<at) j++;
    const t = (at-lengths[j-1])/(lengths[j]-lengths[j-1]||1);
    result.push(points[j-1].map((v,k)=>Math.round(v+(points[j][k]-v)*t)));
  }
  return result;
}

export async function compress(file) {
  if(!file||file.type==='image/svg+xml')throw Error('Invalid photo');
  const src=URL.createObjectURL(file), image=new Image();
  try {
    image.src=src;
    await image.decode();
    const w=image.naturalWidth,h=image.naturalHeight;
    if(!w||!h)throw Error();
    const canvas=document.createElement('canvas');
    const c=canvas.getContext('2d',{alpha:false});
    for (const edge of [800,660,510,380,260]) {
      const s=Math.min(1,edge/Math.max(w,h));
      canvas.width=Math.max(1,Math.round(w*s));
      canvas.height=Math.max(1,Math.round(h*s));
      c.fillStyle='#fff5df';c.fillRect(0,0,canvas.width,canvas.height);
      c.imageSmoothingQuality='high';
      c.drawImage(image,0,0,canvas.width,canvas.height);
      for (const q of [.83,.73,.62]) {
        const uri=canvas.toDataURL('image/jpeg',q);
        if(uri.startsWith('data:image/jpeg;base64,')&&uri.length<140000)return uri;
      }
    }
    throw Error();
  } finally {
    URL.revokeObjectURL(src);
    image.removeAttribute('src');
  }
}

function drawSheet(ctx, ink, drawing=false) {
  ctx.save();
  ctx.scale(3,3);
  ctx.clearRect(0,0,440,256);
  ctx.lineCap=ctx.lineJoin='round';
  function draw(points, color, width, dash=[]) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
    ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x,y);
    ctx.stroke();
  }
  // A quiet dotted echo shows how the other person will finish the heart.
  const echo=ink.length&&!drawing ? pairedInk(ink).right.map(([x,y])=>[220+116*x,122+116*y])
    : inkGuide.map(([x,y])=>[440-x,y]);
  draw(echo,'#b8dbff72',1.6,[1,6]);
  if(!ink.length)draw(inkGuide,'#ffe4a9',2,[3,6]);
  else {
    draw(ink,'#ffd7932b',10);
    ctx.shadowColor='#ffac45';ctx.shadowBlur=16;
    draw(ink,'#fff0bf',3);
    ctx.shadowBlur=0;
  }
  for (const [x,y] of ink.length?[ink[0],ink.at(-1)]:[inkGuide[0],inkGuide.at(-1)]) {
    const glow=ctx.createRadialGradient(x,y,1,x,y,19);
    glow.addColorStop(0,'#ffce7baf');glow.addColorStop(1,'#ffba4600');
    ctx.fillStyle=glow;ctx.fillRect(x-19,y-19,38,38);
    ctx.fillStyle='#fff3c9';ctx.beginPath();
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4,r=i%2?2:9;
      ctx.lineTo(x+.82*r*Math.cos(a),y+r*Math.sin(a));
    }
    ctx.fill();
  }
  ctx.restore();
}

const svg = path => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';

export function keepsake({get,apply}) {
  const modal=document.createElement('dialog');
  modal.id='keepsake';
  modal.setAttribute('aria-labelledby','ks-title');
  modal.innerHTML=`
    <button type="button" class="close" id="ks-close" aria-label="关闭，不保存">${svg('M5 5l14 14M5 19L19 5')}</button>
    <h2 id="ks-title">藏进冬夜的回忆</h2>
    <div class="segment" role="group" aria-label="选择编辑内容">
      <button id="ks-pins" aria-controls="ks-notes" autofocus>小镇留言</button>
      <button id="ks-ink" aria-controls="ks-drawing">半颗心</button>
    </div>
    <section id="ks-notes">
      <div id="ks-spots" role="group" aria-label="选择留言地点">
        ${places.map(([key,name,,icon])=>'<button data-spot="'+key+'">'+svg(icon)+name+'</button>').join('')}
      </div>
      <label id="ks-caption" for="ks-text"><span></span><small id="ks-limit"></small></label>
      <textarea id="ks-text" rows="3" maxlength="120"></textarea>
      <input hidden id="ks-photo" type="file" accept="image/*" aria-label="选择照片">
      <div id="ks-frame">
        <button id="ks-choose">
          <img id="ks-image" alt="" hidden>
          <span>${svg('M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h.1')}<b>添加照片</b></span>
        </button>
        <button id="ks-remove" aria-label="移除照片" hidden>${svg('M6 6l12 12M6 18L18 6')}</button>
      </div>
      <div class="ks-actions">
        <small>照片在本机压缩，随礼物送出</small>
        <button id="ks-delete">清空此处</button>
      </div>
    </section>
    <section id="ks-drawing" hidden>
      <p id="ks-instruction">从上方星点沿左侧画到下方，另一半留给对方。</p>
      <canvas id="ks-sheet" width="1320" height="768" aria-label="左半颗心画板" aria-describedby="ks-instruction"></canvas>
      <div class="ks-actions">
        <button id="ks-sample">使用示例</button>
        <button id="ks-clear">清空重画</button>
      </div>
    </section>
    <div class="finish">
      <span id="ks-status" role="status"></span>
      <button class="primary" id="ks-save">保存</button>
    </div>`;
  document.body.append(modal);
  const $=id=>modal.querySelector('#ks-'+id);
  const spotButtons=[...$('spots').children], text=$('text'), image=$('image');
  const sheet=$('sheet'), ctx=sheet.getContext('2d');
  let pins,ink,index,pen,busy,revision=0;

  function summary(message='') {
    const count=pins.filter(has).length;
    const parts=[count?count+' 处留言':'',ink.length?'已画半颗心':''].filter(Boolean);
    $('status').textContent=message || parts.join(' · ') || '留言和笔迹都可选';
    $('status').classList.toggle('ks-warning',!!message);
  }
  function refresh(message) {
    for(const [i,b] of spotButtons.entries()){
      b.setAttribute('aria-pressed',String(i===index));
      b.classList.toggle('ks-filled',has(pins[i]));
      b.setAttribute('aria-label',places[i][1]+(has(pins[i])?'，已留回忆':''));
      b.disabled=busy;
    }
    const pin=pins[index];
    $('limit').textContent=pin.text.length+' / 120';
    $('delete').disabled=busy||!has(pin);
    $('clear').disabled=!ink.length;
    $('save').disabled=busy||!!pen;
    $('choose').disabled=$('remove').disabled=busy;
    $('choose').querySelector('b').textContent=busy?'正在压缩…':pin.photo?'更换照片':'添加照片';
    if(pin.photo) {
      if(image.getAttribute('src')!==pin.photo)image.src=pin.photo;
    } else image.removeAttribute('src');
    image.hidden=$('remove').hidden=!pin.photo;
    summary(message);
  }
  function selectSpot(i) {
    index=i;
    $('caption').firstElementChild.textContent='留在'+['路灯下','圣诞树下','长椅上','雾窗前'][i]+'的话';
    text.placeholder=places[i][2];
    text.value=pins[i].text;
    refresh();
  }
  function switchTo(drawing) {
    pen=null;
    $('pins').setAttribute('aria-pressed',String(!drawing));
    $('ink').setAttribute('aria-pressed',String(drawing));
    $('notes').hidden=drawing;$('drawing').hidden=!drawing;
    if(drawing)drawSheet(ctx,ink);
    refresh();
  }
  function open() {
    if(modal.open)return;
    revision++;busy=false;pen=null;
    const state=get();
    pins=places.map(([spot])=>{
      const pin=state?.pins?.find(p=>p.spot===spot);
      return {spot,text:pin?.text||'',photo:pin?.photo||''};
    });
    ink=state?.ink?.map(p=>p.slice())||[];
    selectSpot(Math.max(0,pins.findIndex(has)));
    switchTo(false);
    modal.showModal();
    modal.scrollTop=0;
  }
  $('close').onclick=()=>modal.close();
  modal.onclose=()=>{
    if(modal.open)return;
    revision++;
    image.removeAttribute('src');
    text.value='';
    pins=ink=pen=null;
    ctx.clearRect(0,0,sheet.width,sheet.height);
  };
  $('pins').onclick=()=>switchTo(false);
  $('ink').onclick=()=>switchTo(true);
  spotButtons.forEach((b,i)=>b.onclick=()=>selectSpot(i));
  text.oninput=()=>{pins[index].text=text.value;refresh()};
  $('delete').onclick=()=>{
    pins[index].text=pins[index].photo='';
    selectSpot(index);
  };
  $('choose').onclick=()=>$('photo').click();
  $('remove').onclick=()=>{pins[index].photo='';refresh()};
  $('photo').onchange=async e=>{
    const file=e.target.files?.[0];e.target.value='';
    if(!file||busy)return;
    const token=revision, pin=pins[index];
    busy=true;refresh();
    let message;
    try {
      if(file.type==='image/svg+xml')throw Error();
      const uri=await compress(file);
      if(token===revision&&modal.open)pin.photo=uri;
    } catch {
      message='无法读取照片，请换一张';
    } finally {
      if(token===revision&&modal.open){busy=false;refresh(message)}
    }
  };

  function setLine(next,message) {
    pen=null;ink=next;
    drawSheet(ctx,ink);
    refresh(message);
  }
  $('sample').onclick=()=>setLine(compact(inkGuide));
  $('clear').onclick=()=>setLine([]);
  function point(e) {
    const b=sheet.getBoundingClientRect();
    return [Math.max(0,Math.min(248,440*(e.clientX-b.left)/b.width)),
            Math.max(0,Math.min(255,256*(e.clientY-b.top)/b.height))];
  }
  sheet.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||pen)return;
    sheet.setPointerCapture(e.pointerId);
    pen={id:e.pointerId,points:[point(e)]};
    $('save').disabled=true;
    drawSheet(ctx,[]);
    summary();
  };
  function append(e) {
    const p=point(e);
    if(distance(p,pen.points.at(-1))>=.9)pen.points.push(p);
  }
  sheet.onpointermove=e=>{
    if(pen?.id!==e.pointerId)return;
    append(e);
    drawSheet(ctx,pen.points,true);
  };
  sheet.onpointerup=e=>{
    if(pen?.id!==e.pointerId)return;
    append(e);
    const p=pen.points;
    if(p[0][1]>p.at(-1)[1])p.reverse();
    if(distance(p[0],inkGuide[0])>50 || distance(p.at(-1),inkGuide.at(-1))>50 ||
       !p.some(v=>v[0]<162)) {
      setLine(ink,'请沿左侧连起两颗星');
      return;
    }
    setLine(compact(p));
  };
  sheet.onpointercancel=sheet.onlostpointercapture=e=>{
    if(pen?.id===e.pointerId)setLine(ink);
  };
  $('save').onclick=()=>{
    if(busy||pen)return;
    apply({pins:pins.filter(has).map(p=>({...p,text:p.text.trim()})),ink});
    modal.close();
  };
  return {open};
}
