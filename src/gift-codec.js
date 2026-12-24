const motifs = new Set(['book', 'umbrella', 'train', 'sea', 'coffee', 'flower', 'star']);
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
  if (!oneOf(['town','library','coast'],site) || !oneOf(['winter','aurora','dawn'],sky) ||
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

function unpack(data) {
  if (!Array.isArray(data)) return null;
  const legacy = data.length === 5;
  const modern = data[0]===3 && data.length===9;
  if (!legacy && !modern && (data.length !== 8 || data[0] !== 2)) return null;

  const [to, from, line, motif, scarf, place, looks] = legacy ? data : data.slice(1);
  if (!text(to, 12) || !text(from, 12) || !text(line, 48) || !line.trim() ||
      !motifs.has(motif) || !color(scarf)) return null;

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
  return { info: { to, from, memory: '', note: line }, custom };
}

function base64url(binary) {
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function encodeGift(info, custom) {
  const { line, motif, scarf, place, looks } = custom;
  if (!Array.isArray(looks) || looks.length !== 2) throw new TypeError('Invalid gift looks');
  const data = [2, info.to, info.from, line, motif, scarf, place,
    looks.map(({ coat, scarf, hair, style, hat }) => ({ coat, scarf, hair, style, hat }))];
  if (custom.site || custom.ink || custom.pins || custom.history || custom.invite || custom.sky || custom.snow) {
    const {site='town',sky='winter',snow='normal',pins=[],ink=[],history=[],invite='heart'}=custom;
    if (ink.length>80 || !ink.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isInteger(v)&&v>=0&&v<=255)))
      throw new TypeError('Invalid ink');
    data[0]=3;
    data.push([site,sky,snow,pins.map(p=>[p.spot,p.text,p.photo]),
      base64url(String.fromCharCode(...ink.flat())),history.map(m=>[m.from,m.line]),invite]);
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
