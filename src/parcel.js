// No network activity on import or parsing. Only an explicit upload or
// receipt contacts the chosen origin. This fragment never goes to fetch().
const limit=780000;
const route='/v1/parcels';
const invalid='临时礼物链接不完整，请重新复制。';
const badResponse='临时服务返回了无效数据。';
const encoder=new TextEncoder();
const decoder=new TextDecoder('utf-8',{fatal:true});

function originOf(value) {
  if (typeof value!=='string'||value.length>300) return null;
  const m=/^(https?):\/\/([a-z0-9.-]+|\[[a-f0-9:.]+\])(?::[1-9]\d{0,4})?\/?$/i.exec(value);
  if (!m) return null;
  try {
    const u=new URL(value);
    if (m[2].toLowerCase()!==u.hostname) return null;
    if (u.protocol==='http:'&&u.hostname!=='localhost'&&u.hostname!=='127.0.0.1') return null;
    return u.origin;
  } catch { return null; }
}

function encode(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function unpack(str) {
  const bytes=Uint8Array.from(atob(str.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  if (encode(bytes)!==str) throw Error(invalid);
  return bytes;
}
export function parseParcel(hash) {
  if (typeof hash!=='string'||hash.length>520) return null;
  const match=/^#parcel=1\.([\w-]{1,400})\.([\w-]{24})\.([\w-]{43})\.([\w-]{16})$/.exec(hash);
  if (!match) return null;
  try {
    const [,address,id,k,v]=match;
    const origin=originOf(decoder.decode(unpack(address)));
    if (!origin||encode(encoder.encode(origin))!==address) return null;
    return {origin,id,key:unpack(k),iv:unpack(v)};
  } catch { return null; }
}

function subtle() {
  if (!globalThis.crypto?.subtle) throw Error('请在支持安全加密的 HTTPS 页面打开。');
  return globalThis.crypto.subtle;
}
function algorithm(origin,iv) {
  return {name:'AES-GCM',iv,tagLength:128,additionalData:encoder.encode('winter-parcel-v1 '+origin)};
}
function valid(raw) {
  return typeof raw==='string'&&raw.length<=limit&&/^[\w-]+$/.test(raw);
}

// Enforce the decoded response size as we read it, including when the server
// omits Content-Length or applies content encoding.
async function request(url,init,cap,signal) {
  const controller=new AbortController();
  const stop=()=>controller.abort();
  if (signal?.aborted) stop();
  signal?.addEventListener('abort',stop,{once:true});
  const timer=setTimeout(stop,30000);
  try {
    const result=await fetch(url,{
      ...init,mode:'cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
      redirect:'error',signal:controller.signal
    });
    if (!result.ok) {
      const reason={
        403:'临时服务没有允许这个网站。',404:'这份礼物已过期或不存在。',
        410:'这份礼物已过期。',413:'礼物太大，请改用互动文件。',
        429:'操作太频繁，请稍后重试。',507:'临时服务已满，请改用互动文件。'
      };
      throw Error(reason[result.status]||'临时服务暂时不可用。');
    }
    if (!result.body||Number(result.headers.get('content-length'))>cap) throw Error(badResponse);
    const reader=result.body.getReader(), bytes=new Uint8Array(cap);
    let size=0;
    for (;;) {
      const {done,value}=await reader.read();
      if (done) break;
      if (size+value.length>cap) throw Error(badResponse);
      bytes.set(value,size);
      size+=value.length;
    }
    return bytes.subarray(0,size);
  } catch (err) {
    if (signal?.aborted) throw new DOMException('操作已取消。','AbortError');
    if (controller.signal.aborted) throw Error('连接超时，请稍后重试。');
    if (err instanceof TypeError) throw Error('无法连接临时服务，请检查地址和网络。');
    throw err;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort',stop);
    controller.abort();
  }
}

export async function uploadParcel(endpoint,raw,signal) {
  const origin=originOf(endpoint);
  if (!origin) throw Error('请填写 HTTPS 服务地址，不含路径、查询参数或账号。');
  if (!valid(raw)) throw Error('礼物内容无效或过大，请重新生成。');
  const api=subtle();
  const key=await api.generateKey({name:'AES-GCM',length:256},true,['encrypt']);
  const iv=globalThis.crypto.getRandomValues(new Uint8Array(12));
  const secret=encode(new Uint8Array(await api.exportKey('raw',key)));
  const body=await api.encrypt(algorithm(origin,iv),key,encoder.encode(raw));
  const id=decoder.decode(await request(origin+route,{
    method:'POST',headers:{'Content-Type':'application/octet-stream'},body
  },24,signal));
  if (!/^[\w-]{24}$/.test(id)) throw Error(badResponse);
  return '#parcel=1.'+encode(encoder.encode(origin))+'.'+id+'.'+secret+'.'+encode(iv);
}

export async function receiveParcel(hash,signal) {
  const parcel=parseParcel(hash);
  if (!parcel) throw Error(invalid);
  const {origin,id,key,iv}=parcel;
  const api=subtle();
  const secret=await api.importKey('raw',key,{name:'AES-GCM'},false,['decrypt']);
  const body=await request(origin+route+'/'+id,{method:'GET'},limit+16,signal);
  try {
    const raw=decoder.decode(await api.decrypt(algorithm(origin,iv),secret,body));
    if (valid(raw)) return raw;
  } catch { /* Report a single readable failure for damaged data or keys. */ }
  throw Error('礼物未通过完整性校验，请向寄信人重新索取链接。');
}
