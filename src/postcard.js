import {drawSnow} from './layout.js';
import {drawAnswer} from './answer.js';
// Render the gift locally. The caller owns the returned canvas and its export.
const ink = '#fff1d4', gold = '#efcc8a';
const roman = 'Georgia, "Times New Roman", serif';
const song = '"Songti SC", "Noto Serif CJK SC", "STSong", "SimSun", "PMingLiU", serif';
const icons = {
  book: 'M0 20 Q-12 10 -33 16 L-33 -18 Q-15 -25 0 -14 Q15 -25 33 -18 L33 16 Q12 10 0 20 V-14 M-25 -10 Q-16 -13 -7 -8 M-25 -2 Q-16 -5 -7 0 M8 -8 Q17 -13 25 -10 M8 0 Q17 -5 25 -2 M13 -19 L13 -4 L19 -10 L24 -6 L24 -20',
  umbrella: 'M-34 1 C-29 -37 29 -37 34 1 Q26 -9 18 1 Q9 -9 0 1 Q-9 -9 -18 1 Q-26 -9 -34 1 Z M0 -30 V-36 M-18 1 Q-16 -20 0 -27 Q16 -20 18 1 M0 1 V23 C0 37 19 36 19 22',
  train: 'M-24 7 V-21 Q-24 -31 -13 -31 H13 Q24 -31 24 -21 V7 Q24 18 15 18 H-15 Q-24 18 -24 7 Z M-24 -19 H24 M-24 -1 H24 M0 -19 V-1 M-7 -25 H7 M-13 18 L-26 32 M13 18 L26 32 M-20 26 H20 M-12 8 m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M12 8 m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  sea: 'M-33 8 Q-25 1 -17 8 T-1 8 T15 8 T31 8 M-27 20 Q-20 14 -13 20 T1 20 T15 20 T29 20 M-15 2 A15 15 0 0 1 15 2 M0 -23 V-31 M-25 -19 L-20 -14 M25 -19 L20 -14 M-33 -3 H-24 M33 -3 H24',
  coffee: 'M-28 -4 H18 V3 Q18 23 -5 23 Q-28 23 -28 3 Z M18 -1 C40 -8 37 17 15 14 M-32 25 Q-4 35 26 25 M-6 -13 C3 -22 -14 -25 -4 -35 M7 -13 C16 -21 1 -23 10 -30 M-19 -13 C-11 -21 -24 -23 -16 -30',
  flower: 'M-3 0 C-22 -1 -25 -21 -21 -29 Q-13 -26 -7 -20 Q0 -34 6 -30 L13 -21 L22 -29 Q26 -3 2 0 M-21 -29 Q-1 -21 7 -3 M22 -29 Q7 -18 1 -10 M0 0 Q-2 13 1 32 M0 22 Q-19 22 -26 4 Q-6 4 0 22 M0 27 Q5 8 26 7 Q21 25 0 27',
  star: 'M0 -34 L8 -10 L33 -9 L13 6 L20 31 L0 16 L-20 31 L-13 6 L-33 -9 L-8 -10 Z M0 -34 V1 L20 31 M-20 31 L0 1 L33 -9 M0 16 V1 L-33 -9'
};

function stroke(c,path,color,width = 2) {
  c.strokeStyle=color;
  c.lineWidth=width;
  c.stroke(new Path2D(path));
}

function spark(c,x,y,r,color) {
  c.save();
  c.translate(x,y);
  c.scale(r,r);
  c.fillStyle=color;
  c.fill(new Path2D('M0 -1 Q.08 -.08 .8 0 Q.08 .08 0 1 Q-.08 .08 -.8 0 Q-.08 -.08 0 -1'));
  c.restore();
}

function circle(c,x,y,r,fill,border,width = 2) {
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  if(fill){ c.fillStyle=fill; c.fill(); }
  if(border){ c.strokeStyle=border; c.lineWidth=width; c.stroke(); }
}

function lettering(c,text,x,y,font,color,space=0,max=1100) {
  c.save();
  c.font=font;
  c.fillStyle=color;
  c.textAlign='center';
  c.textBaseline='middle';
  if ('letterSpacing' in c) c.letterSpacing=space+'px';
  // Keep thin Song strokes legible after a phone resizes the print.
  if(font.includes('Songti')){
    c.lineWidth=font.startsWith('3') ? .7 : 1.1;
    c.strokeStyle=color;
    c.strokeText(text,x+space*.5,y,max);
  }
  c.fillText(text,x+space*.5,y,max);
  c.restore();
}

// Balance lines around punctuation. Avoid single dangling ideographs and
// splitting Latin words when a natural break will fit in the same space.
function wrap(c,text,maxWidth) {
  const chars=globalThis.Intl?.Segmenter
    ? Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(text),s=>s.segment)
    : Array.from(text);
  const n=chars.length;
  if(!n) return [];
  const width=c.measureText(text).width;
  if(width<=maxWidth) return [text];
  const minCount=Math.ceil(width/maxWidth);
  for(let count=minCount;count<=Math.max(3,minCount+1);count++) {
    const target=width/count;
    const cache=new Map();
    function place(start,remaining) {
      const key=start+'/'+remaining;
      if(cache.has(key))return cache.get(key);
      let best=null;
      for(let end=remaining===1?n:start+1;end<=n-remaining+1;end++) {
        const row=chars.slice(start,end).join('').trim();
        if(!row)continue;
        const w=c.measureText(row).width;
        if(w>maxWidth) break;
        const tail=remaining===1?{score:0,rows:[]}:place(end,remaining-1);
        if(!tail)continue;
        let score=tail.score+Math.pow((w-target)/48,2);
        if(/^[。，！？、：；…）】》」”’.,!?:)]/u.test(row)||/[（【《「“‘(]$/u.test(row))score+=1000;
        if(end<n && /[a-z0-9]/i.test(chars[end-1]) && /[a-z0-9]/i.test(chars[end]))score+=55;
        if(/^[的了着过地得吗呢吧啊呀]/u.test(row))score+=14;
        if(/[，。！？、；…,.!?]$/u.test(row))score-=76;
        if(w<target*.4)score+=55;
        if(!best||score<best.score)best={rows:[row,...tail.rows],score};
      }
      cache.set(key,best);
      return best;
    }
    const solution=place(0,count);
    if(solution)return solution.rows;
  }
  return [text];
}

function message(c,line,to,from) {
  const paragraphs=line.trim().split(/[\r\n]+/u).map(s=>s.trim()).filter(Boolean);
  let size=55, rows;
  for(const text of [paragraphs, [paragraphs.join(' ')]]) {
    for(size=55;size>=45;size-=2) {
      c.font=size+'px '+song;
      rows=text.flatMap(p=>wrap(c,p,986));
      if(rows.length<=3)break;
    }
    if(rows.length<=3)break;
  }
  const dense=rows.length>=3 && to && from;
  const leading=dense ? 67 : Math.min(81,Math.round(size*1.4));
  const head=to ? (dense?69:79) : 0, foot=from ? (dense?69:78) : 0;
  const height=leading*(rows.length-1)+head+foot;
  let y=1360-height/2;
  function name(label,value,y) {
    c.save();
    c.font='41px '+song;
    const w=Math.min(760,c.measureText(value).width);
    c.font='italic 36px '+roman;
    const w0=c.measureText(label).width;
    lettering(c,label,600-w/2-11,y-2,c.font,gold);
    lettering(c,value,600+w0/2+11,y,'41px '+song,'#f4d49b',0,760);
    c.restore();
  }
  if(to)name('To',to,y);
  y+=head;
  rows.forEach((row,i)=>{
    lettering(c,row,600,y+leading*i,size+'px '+song,ink,0,1000);
  });
  if(from)name('From',from,y+(rows.length-1)*leading+foot);
}

function medallion(c,motif,scarf,y,autograph) {
  c.save();
  c.translate(600,y);
  const accent=/^#[\da-f]{6}$/i.test(scarf)?scarf:'#efaf61';
  for(const sign of [-1,1]){
    c.save();
    c.scale(sign,1);
    // Etched laurel stems follow the rim of the enamel pendant.
    stroke(c,'M67 18 Q119 -8 191 0',gold,1.65);
    for(let i=0;i<5;i++){
      const x=82+i*18;
      const sy=12-i*3.3+i*i*.12;
      for(const dir of [-1,1]){
        c.save(); c.translate(x,sy); c.rotate(dir*.56-.14);
        c.fillStyle=i%2?'#dcad66':'#f7d79f';
        c.fill(new Path2D('M0 0 Q10 -7 24 0 Q10 6 0 0'));
        c.restore();
      }
    }
    circle(c,92,-11,4,accent,gold,1.2);
    circle(c,139,14,3.5,accent,gold,1.1);
    spark(c,205,0,12,gold);
    c.restore();
  }
  c.save();
  c.shadowColor='#020917ac'; c.shadowBlur=26; c.shadowOffsetY=9;
  circle(c,0,0,69,'#07182d');
  c.restore();
  const rim=c.createLinearGradient(-50,-50,49,51);
  ['#c39045','#ffe7bb','#bf8a44','#ffecc4','#b78243'].forEach((color,i)=>rim.addColorStop(i/4,color));
  circle(c,0,0,68,'#0b182b',rim,3);
  const enamel=c.createRadialGradient(-19,-24,1,0,0,60);
  enamel.addColorStop(0,accent+'66');
  enamel.addColorStop(1,accent+'0d');
  circle(c,0,0,59,enamel,rim,1.8);
  for(let i=0;i<36;i++){
    const a=i*Math.PI/18;
    circle(c,Math.sin(a)*63.5,Math.cos(a)*63.5,1.1,gold);
  }
  c.save();
  if(autograph?.left?.length){
    const seal=document.createElement('canvas');seal.width=420;seal.height=365;
    drawAnswer(seal,autograph);
    c.drawImage(seal,-53,-46,106,92);
  }else{
    if(motif==='umbrella')c.rotate(-.22);
    c.scale(1.13,1.13);
    stroke(c,Object.prototype.hasOwnProperty.call(icons,motif)?icons[motif]:icons.star,'#ffdea0',2.6);
  }
  c.restore();
  c.restore();
}

function frame(c) {
  // Fine double border, clipped ornaments and pinpricks of foil.
  const foil=c.createLinearGradient(0,0,1200,1650);
  ['#b8854c','#fae1b0','#b98749','#fee7b4','#a67946'].forEach((v,i)=>foil.addColorStop(i/4,v));
  c.strokeStyle=foil;
  c.lineWidth=2.6;
  c.strokeRect(28,28,1144,1594);
  stroke(c,'M88 44 H1112 Q1112 88 1156 88 V1562 Q1112 1562 1112 1606 H88 Q88 1562 44 1562 V88 Q88 88 88 44 Z',foil,1.4);
  for(const x of [0,1200])for(const y of [0,1650]){
    c.save(); c.translate(x,y); c.scale(x?-1:1,y?-1:1);
    spark(c,58,58,20,foil);
    circle(c,82,82,3,foil);
    stroke(c,'M44 117 V97 Q97 97 97 44 H117',foil,1.3);
    c.restore();
  }
}

function timedLabel(c,text,y,size,family,color,space,maxWidth) {
  c.save();
  if (!('letterSpacing' in c)) space=0;
  function measure() {
    c.font=size+'px '+family;
    if ('letterSpacing' in c) c.letterSpacing=space+'px';
    return c.measureText(text).width;
  }
  let width=measure();
  while(width>maxWidth && space>0) {
    space=Math.max(0,space-1);
    width=measure();
  }
  if(width>maxWidth) {
    size=Math.max(24,Math.floor(size*maxWidth/width));
    width=measure();
  }
  lettering(c,text,600,y,c.font,color,space,maxWidth);
  c.restore();
  return Math.ceil((Math.min(width,maxWidth)+space)/2);
}

function mementos(c,village,paths){
  if(village){
    c.save();c.translate(977,980);c.rotate(.067);
    c.shadowColor='#0112219e';c.shadowBlur=17;c.shadowOffsetY=7;
    c.fillStyle='#fcebc7';c.fillRect(-136,-125,272,260);
    c.shadowColor='transparent';c.drawImage(village,-125,-115,250,222);
    stroke(c,'M-115 120H-19 M19 120H115','#b88a54',1.4);
    spark(c,0,120,8,'#b88a54');c.restore();
  }
  if(paths?.length){
    c.save();c.translate(224,1032);c.rotate(-.052);
    c.shadowColor='#0112218f';c.shadowBlur=15;
    c.fillStyle='#0c2842ed';c.fillRect(-145,-59,290,118);
    c.shadowColor='transparent';c.lineWidth=2;c.strokeStyle='#f4ce8f';c.strokeRect(-139,-53,278,106);
    c.translate(-135,-50);drawSnow(c,paths,270,100,true);
    c.restore();
  }
}
export function postcard({to='',from='',note='',line='',motif='star',scarf,scene,duration='',snowInk,autograph,village}={}) {
  const elapsed=String(duration||'').trim();
  const canvas=document.createElement('canvas');
  canvas.width=1200; canvas.height=1650;
  const c=canvas.getContext('2d',{alpha:false});
  c.imageSmoothingEnabled=true;
  c.imageSmoothingQuality='high';
  c.lineCap='round'; c.lineJoin='round';
  c.fillStyle='#091930';
  c.fillRect(0,0,1200,1650);
  if(scene?.width&&scene?.height)c.drawImage(scene,0,0,1200,1200);
  const veil=c.createLinearGradient(0,0,0,1200);
  [[0,'#061321ed'],[.08,'#061321a0'],[.18,'#06132100'],[.80,'#09193000'],[.89,'#09193028'],[.95,'#091930eb'],[1,'#091930']].forEach(([at,col])=>veil.addColorStop(at,col));
  c.fillStyle=veil;
  c.fillRect(0,0,1200,1200);
  const panel=c.createRadialGradient(600,1190,0,600,1190,705);
  panel.addColorStop(0,'#1a354f');panel.addColorStop(.67,'#0c203a');panel.addColorStop(1,'#07152a');
  c.fillStyle=panel;
  c.fillRect(0,1112,1200,538);
  stroke(c,'M45 1112 H371 M829 1112 H1155','#e6bd7b',2);
  stroke(c,'M45 1121 H333 M867 1121 H1155','#bb8f56',1);
  mementos(c,village,snowInk);
  medallion(c,motif,scarf,1112,autograph);
  frame(c);

  c.save();
  c.shadowColor='#020615';c.shadowBlur=12;
  let topStar=238;
  if(elapsed) {
    topStar=timedLabel(c,'DEC. 24 · 23:59:60',99,31,roman,'#ffdfa8',7.5,740)+36;
  } else {
    lettering(c,'THE 61ST SECOND',600,99,'31px '+roman,'#ffdfa8',7.5);
  }
  for(const side of [-1,1]) {
    spark(c,600+side*topStar,99,12,gold);
    stroke(c,'M'+(600+side*(topStar+22))+' 99h'+side*72,gold,1.6);
  }
  c.restore();
  const text=String(note||'').trim()||String(line||'').trim()||'下次下雪，我们还在这里见。';
  message(c,text,String(to||'').trim(),String(from||'').trim());

  let bottomStar=150;
  if(elapsed) {
    bottomStar=timedLabel(c,'这一秒，我们过了 '+elapsed,1564,33,song,gold,3,800)+32;
  } else {
    lettering(c,'冬夜第 61 秒',600,1564,'33px '+song,gold,5);
  }
  const lineStart=bottomStar+22;
  const lineEnd=Math.max(356,lineStart+48);
  for(const sign of [-1,1]) {
    c.save();c.translate(600,1562);c.scale(sign,1);
    spark(c,bottomStar,0,10,gold);
    stroke(c,`M${lineStart} 0 H${lineEnd}`,'#be945b',1.4);
    circle(c,lineEnd+9,0,2.4,gold);
    c.restore();
  }
  return canvas;
}
