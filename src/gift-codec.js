import {toys,plots,lineLimit,pointLimit} from './layout.js';
// The v4 IDs are part of the format. Keep these tables in their original order.
const sites = ['town','library','coast'];
const skies = ['winter','aurora','dawn'];
const shots = ['wide','rail','pair','lamp','tree','bench','window'];
const motifs = ['book','umbrella','train','sea','coffee','flower','star'];
const places = new Set(['tree', 'bridge', 'lamp']);
const styles = new Set(['short', 'bob', 'long', 'bun']);
const hats = new Set(['knit', 'beret', 'none']);

function text(value, limit) {
  return typeof value === 'string' && value.length <= limit;
}

function color(value) {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
}

function validLook(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === 5 &&
    color(value.coat) && color(value.scarf) && color(value.hair) &&
    styles.has(value.style) && hats.has(value.hat);
}

// Data crossing a gift boundary is projected onto a fixed, versioned schema.
// Images are carried only by standalone files. Ink is two bytes per sample.
const oneOf = (list, item) => list.includes(item);
const jpeg = /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/;
function validPhoto(photo){
  if (!jpeg.test(photo))return false;
  const base64=photo.slice(photo.indexOf(',')+1);
  if (base64.length<32 || base64.length%4!==0) return false;
  const tail=atob(base64.slice(-8));
  return tail.endsWith('\xff\xd9');
}
function decodeWorld(data) {
  if (!Array.isArray(data) || data.length !== 7) return null;
  const [site,sky,snow,pictures,stroke,thread,invite] = data;
  if (!oneOf(sites,site) || !oneOf(skies,sky) ||
      !oneOf(['light','normal','heavy'],snow) || !oneOf(['heart','hug','wish','question'],invite) ||
      !Array.isArray(pictures) || pictures.length>4 || !Array.isArray(thread) || thread.length>6 ||
      !text(stroke,214)) return null;
  const pins=[], ink=[], history=[];
  for (const row of pictures) {
    if (!Array.isArray(row) || row.length!==3) return null;
    const [spot,body,photo] = row;
    if (!oneOf(['lamp','tree','bench','window'],spot) || pins.some(p=>p.spot===spot) ||
        !text(body,120) || !text(photo,140000) || !(body.trim() || photo) ||
        (photo && !validPhoto(photo))) return null;
    pins.push({spot,text:body,photo});
  }
  if (stroke) {
    const bytes = atob(stroke.replace(/-/g,'+').replace(/_/g,'/'));
    if (bytes.length<4 || bytes.length%2 || bytes.length>160 || base64url(bytes)!==stroke) return null;
    for(let i=0;i<bytes.length;i+=2) ink.push([bytes.charCodeAt(i),bytes.charCodeAt(i+1)]);
  }
  for (const row of thread) {
    if (!Array.isArray(row) || row.length!==2 || !text(row[0],12) || !text(row[1],48) || !row[1].trim()) return null;
    history.push({from:row[0],line:row[1]});
  }
  return {site,sky,snow,pins,ink,history,invite};
}

// Encode four choices as one small integer (3 × 3 × 7 × 7 combinations).
// Validate each index before combining them so a missing choice cannot
// alias a different, valid scene. Only the caption accompanies this ID.
function packChapter(chapter) {
  if (!chapter || typeof chapter!=='object' || Array.isArray(chapter)) throw new TypeError('Invalid chapter');
  const a=sites.indexOf(chapter.site), b=skies.indexOf(chapter.sky);
  const c=shots.indexOf(chapter.shot), d=motifs.indexOf(chapter.motif);
  if (Math.min(a,b,c,d)<0) throw new TypeError('Invalid chapter choices');
  return [((a*skies.length+b)*shots.length+c)*motifs.length+d,chapter.text];
}

function decodeChapters(rows) {
  if (!Array.isArray(rows) || rows.length<1 || rows.length>3) return null;
  const chapters=[];
  for(const row of rows) {
    if (!Array.isArray(row) || row.length!==2) return null;
    let [id,caption]=row;
    if (!Number.isInteger(id) || id<0 || id>=sites.length*skies.length*shots.length*motifs.length ||
        !text(caption,48) || !/[^\s\p{Default_Ignorable_Code_Point}]/u.test(caption) ||
        /[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(caption)) return null;
    const motif=motifs[id%motifs.length];
    id=Math.floor(id/motifs.length);
    const shot=shots[id%shots.length];
    id=Math.floor(id/shots.length);
    chapters.push({site:sites[Math.floor(id/skies.length)],sky:skies[id%skies.length],shot,motif,text:caption});
  }
  return chapters;
}

const modes=[null,'heart','hug','palm','wait'];
function sample(p){
 return Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&n>=0&&n<=255);
}
function packStroke(path){
 if(!Array.isArray(path)||path.length>80||!path.every(sample))throw new TypeError('Invalid stroke');
 return base64url(String.fromCharCode(...path.flat()));
}
function readStroke(raw){
 if(!text(raw,214))return null;
 if(!raw)return [];
 const bytes=atob(raw.replace(/-/g,'+').replace(/_/g,'/'));
 if(bytes.length<4||bytes.length%2||bytes.length>160||base64url(bytes)!==raw)return null;
 return Array.from({length:bytes.length/2},(_,i)=>[bytes.charCodeAt(2*i),bytes.charCodeAt(2*i+1)]);
}
function readResponse(row){
 if(!Array.isArray(row)||row.length!==2)return null;
 const [point,data]=row,extra={};
 if(point!==null){
  if(!sample(point)||Math.hypot(...point.map(n=>n/127.5-1))>.78)return null;
  extra.touch=point;
 }
 if(data!==null){
  if(!Array.isArray(data)||data.length!==4)return null;
  const [id,seconds,l,r]=data;
  if(!Number.isInteger(id)||id<0||id>=modes.length||!Number.isSafeInteger(seconds)||seconds<0||seconds>31536000)return null;
  const left=readStroke(l),right=readStroke(r);
  if(!left||!right||!!left.length!==!!right.length||(!id&&!seconds&&!left.length))return null;
  extra.response={mode:modes[id],seconds,left,right};
 }
 return extra;
}
function readGarden(row,pins){
 if(!Array.isArray(row)||row.length!==3)return null;
 const [items,strokes,photo]=row;
 if(!Array.isArray(items)||items.length>plots.length||!Array.isArray(strokes)||strokes.length>lineLimit||
    ![0,1].includes(photo)||photo&&!pins.some(p=>p.spot==='tree'&&p.photo)||
    !(items.length||strokes.length||photo))return null;
 const pieces=[],snowInk=[];
 for(const id of items){
  if(!Number.isInteger(id)||id<0||id>=plots.length*toys.length)return null;
  const slot=Math.floor(id/toys.length);
  if(pieces.some(p=>p.slot===slot))return null;
  pieces.push({slot,kind:toys[id%toys.length]});
 }
 let n=0;
 for(const raw of strokes){
  const path=readStroke(raw);
  if(!path?.length||(n+=path.length)>pointLimit)return null;
  snowInk.push(path);
 }
 return {pieces,snowInk,hanging:!!photo};
}
function unpack(data) {
  if (!Array.isArray(data)) return null;
  const legacy = data.length === 5;
  const garden=data[0]===6&&data.length===12;
  const rich=garden||data[0]===5&&data.length===11;
  const story = rich || (data[0]===4 && data.length===10);
  const modern = story || (data[0]===3 && data.length===9);
  if (!legacy && !modern && (data.length !== 8 || data[0] !== 2)) return null;

  const [to, from, line, motif, scarf, place, looks] = legacy ? data : data.slice(1);
  if (!text(to, 12) || !text(from, 12) || !text(line, 48) || !line.trim() ||
      !oneOf(motifs,motif) || !color(scarf)) return null;

  const custom = { line, motif, scarf };
  if (!legacy) {
    if (!places.has(place) || !Array.isArray(looks) || looks.length !== 2 ||
        !validLook(looks[0]) || !validLook(looks[1])) return null;
    custom.place = place;
    custom.looks = looks;
  }
  if (modern) {
    const world=decodeWorld(data[8]);
    if (!world) return null;
    Object.assign(custom, world);
  }
  if(rich){
    const more=readResponse(data[10]);
    if(!more||!garden&&!Object.keys(more).length||!Array.isArray(data[9]))return null;
    Object.assign(custom,more);
  }
  if(garden){
    const layout=readGarden(data[11],custom.pins);
    if(!layout)return null;
    Object.assign(custom,layout);
  }
  if (story && (!rich||data[9].length)) {
    const chapters=decodeChapters(data[9]);
    if (!chapters) return null;
    custom.chapters=chapters;
  }
  return { info: { to, from, memory: '', note: line }, custom };
}

function base64url(binary) {
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function encodeGift(info, custom) {
  const { line, motif, scarf, place, looks, chapters=[] } = custom;
  if (!Array.isArray(looks) || looks.length !== 2) throw new TypeError('Invalid gift looks');
  if (!Array.isArray(chapters) || chapters.length>3) throw new TypeError('Invalid gift chapters');
  const data = [2, info.to, info.from, line, motif, scarf, place,
    looks.map(({ coat, scarf, hair, style, hat }) => ({ coat, scarf, hair, style, hat }))];
  const {pieces=[],snowInk=[],hanging=false}=custom;
  if(!Array.isArray(pieces)||pieces.length>plots.length||!Array.isArray(snowInk)||snowInk.length>lineLimit||typeof hanging!=='boolean')throw new TypeError('Invalid layout');
  const garden=!!(pieces.length||snowInk.length||hanging);
  const rich=garden||custom.touch!=null||custom.response!=null;
  if (rich || chapters.length || custom.site || custom.ink || custom.pins || custom.history || custom.invite || custom.sky || custom.snow) {
    const {site='town',sky='winter',snow='normal',pins=[],ink=[],history=[],invite='heart'}=custom;
    if (ink.length>80 || !ink.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isInteger(v)&&v>=0&&v<=255)))
      throw new TypeError('Invalid ink');
    data[0]=3;
    data.push([site,sky,snow,pins.map(p=>[p.spot,p.text,p.photo]),
      base64url(String.fromCharCode(...ink.flat())),history.map(m=>[m.from,m.line]),invite]);
  }
  if (chapters.length||rich) {
    data[0]=rich?5:4;
    data.push(Array.from(chapters,packChapter));
  }
  if(rich){
    const e=custom.response;
    data.push([custom.touch??null,e==null?null:[modes.indexOf(e.mode),e.seconds,packStroke(e.left),packStroke(e.right)]]);
  }
  if(garden){
    const items=Array.from(pieces,({slot,kind})=>{
      const index=toys.indexOf(kind);
      if(!Number.isInteger(slot)||slot<0||slot>=plots.length||index<0)throw new TypeError('Invalid miniature');
      return slot*toys.length+index;
    });
    data[0]=6;data.push([items,Array.from(snowInk,packStroke),Number(hanging)]);
  }
  if (!unpack(data)) throw new TypeError('Invalid gift');
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let binary='';
  for (let i=0;i<bytes.length;i+=16384) binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return base64url(binary);
}

export function decodeGift(raw) {
  if (typeof raw !== 'string' || raw.length > 780000 || raw.length % 4 === 1 ||
      !/^[A-Za-z0-9_-]+$/.test(raw)) return null;
  try {
    const binary = atob(raw.replace(/-/g, '+').replace(/_/g, '/'));
    if (base64url(binary) !== raw) return null;
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    const json = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return unpack(JSON.parse(json));
  } catch {
    return null;
  }
}
