// node checks/parcel.js — real loopback HTTP, no persistent store or external URL.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';
import {createParcelServer} from '../server/parcel.mjs';
import {uploadParcel,parseParcel,receiveParcel} from '../src/parcel.js';
import {encodeGift,decodeGift} from '../src/gift-codec.js';

const route='/v1/parcels';
const servers=[];
async function local(server){
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const url='http://127.0.0.1:'+server.address().port;
  servers.push({server,url});
  return url;
}
const post=(origin,body,headers={})=>fetch(origin+route,{
  method:'POST',headers:{'Content-Type':'application/octet-stream',...headers},body
});
const native=globalThis.fetch;
let requests=0;
globalThis.fetch=(url,init={})=>{
  const req=new URL(url);
  assert.ok(servers.some(s=>s.url===req.origin),'Unexpected external request');
  requests++;
  assert.equal(req.hash+req.search,'');
  assert.ok(req.pathname===route||/^\/v1\/parcels\/[\w-]{24}$/.test(req.pathname));
  if(init.mode==='cors'){
    assert.equal(init.credentials,'omit');
    assert.equal(init.redirect,'error');
    assert.equal(init.referrerPolicy,'no-referrer');
    assert.equal(init.cache,'no-store');
  }
  return native(url,init);
};

const look={hat:'knit',hair:'#3b2302',scarf:'#c52134',coat:'#d01423',style:'bob'};
const pixel='/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAABv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AJwBIDv/2Q==';
const photo='data:image/jpeg;base64,'+pixel;
const raw=encodeGift({from:'小屿',to:'阿梨'},{
  line:'船靠岸了，来接我吧。',motif:'sea',scarf:look.scarf,place:'lamp',looks:[look,look],
  pins:[{spot:'lamp',text:'去年的照片',photo}],
  chapters:[{site:'coast',sky:'dawn',shot:'wide',motif:'sea',text:'天亮了。'}]
});
const addr=url=>Buffer.from(url).toString('base64url');
const fake=url=>'#parcel=1.'+addr(url)+'.'+'A'.repeat(24)+'.'+'A'.repeat(43)+'.'+'A'.repeat(16);

try {
  const bad=['','https://','http://example.org','http://127.1','http://127.0.0.2',
    'http://127.0.0.1.evil.invalid','http://localhost.','http://[::1]','file:///gift',
    'https://user:pw@example.org','https://example.org/a','https://example.org/.',
    'https://example.org/%2e','https://example.org?secret','https://example.org#',
    'https://example.org:70000','https://example.org:0','https://@example.org',
    'https://example.org\\',' https://example.org','https://example.org\n'];
  for(const url of bad){
    assert.equal(parseParcel(fake(url)),null);
    await assert.rejects(receiveParcel(fake(url)),/链接不完整/);
    await assert.rejects(uploadParcel(url,raw),/HTTPS/);
  }
  for(const h of ['',null,'#parcel=','#winter='+raw,fake('https://example.org')+'x',
      fake('https://example.org').replace('=1.','=2.'),fake('https://example.org').slice(0,-1)]){
    assert.equal(parseParcel(h),null);
  }
  for(const origin of ['https://example.org','https://example.org:8443','http://localhost:8787','http://127.0.0.1']){
    assert.equal(parseParcel(fake(origin)).origin,origin);
  }
  assert.equal(requests,0);
  console.log('PASS parse without fetching and reject invalid endpoints before I/O');

  const service=createParcelServer(), origin=await local(service);
  const seen=[];
  service.on('request',req=>seen.push({url:req.url,headers:req.headers}));
  const hash=await uploadParcel(origin+'/',raw);
  const {id,key,iv}=parseParcel(hash);
  assert.equal(key.length,32);assert.equal(iv.length,12);
  assert.equal(parseParcel(hash).origin,origin);
  assert.ok(hash.length<150);
  assert.equal(requests,1);
  const received=await receiveParcel(hash);
  assert.equal(raw,received);
  assert.equal(decodeGift(received).custom.pins[0].photo,photo);
  assert.equal(await receiveParcel(hash),raw);
  const other=parseParcel(await uploadParcel(origin,raw));
  assert.notEqual(other.id,id);assert.notDeepEqual(other.key,key);assert.notDeepEqual(other.iv,iv);
  assert.equal(seen[0].url,route);
  assert.equal(seen[1].url,route+'/'+id);
  for(const req of seen){
    assert.ok(!req.headers.cookie&&!req.headers.authorization&&!req.headers.referer);
    assert.ok(!JSON.stringify(req).includes(Buffer.from(key).toString('base64url')));
  }
  const stored=await fetch(origin+route+'/'+id);
  assert.equal(stored.headers.get('cache-control'),'no-store');
  const bytes=Buffer.from(await stored.arrayBuffer());
  assert.equal(bytes.length,raw.length+16);
  assert.ok(!bytes.includes(raw)&&!bytes.includes(pixel)&&!bytes.includes(key));
  const changed=Buffer.from(bytes);changed[0]^=1;
  const changedId=await (await post(origin,changed)).text();
  await assert.rejects(receiveParcel(hash.replace(id,changedId)),/完整性校验/);
  const wrong=hash.replace(Buffer.from(key).toString('base64url'),Buffer.from(other.key).toString('base64url'));
  await assert.rejects(receiveParcel(wrong),/完整性校验/);
  const abort=new AbortController();abort.abort();
  await assert.rejects(receiveParcel(hash,abort.signal),{name:'AbortError'});
  await assert.rejects(uploadParcel(origin,raw,abort.signal),{name:'AbortError'});
  console.log('PASS offline sample photo gift round-trip, unique keys, tamper rejection and cancellation');

  const tiny=await local(createParcelServer({ttlMs:110,maxBytes:bytes.length}));
  const expires=await uploadParcel(tiny,raw);
  await assert.rejects(uploadParcel(tiny,raw),/已满/);
  assert.equal(await receiveParcel(expires),raw);
  await wait(190);
  await assert.rejects(receiveParcel(expires),/过期/);
  assert.equal(await receiveParcel(await uploadParcel(tiny,raw)),raw);
  const limited=await local(createParcelServer({writesPerMinute:1,readsPerMinute:1}));
  const single=await uploadParcel(limited,raw);
  await assert.rejects(uploadParcel(limited,raw),/频繁/);
  assert.equal(await receiveParcel(single),raw);
  await assert.rejects(receiveParcel(single),/频繁/);
  const largest='a'.repeat(780000);
  assert.equal(await receiveParcel(await uploadParcel(origin,largest)),largest);
  await assert.rejects(uploadParcel(origin,largest+'a'),/过大/);
  assert.equal((await post(origin,Buffer.alloc(780017))).status,413);
  assert.equal((await post(origin,Buffer.alloc(16))).status,400);
  assert.equal((await post(origin,bytes,{'Content-Type':'text/plain'})).status,415);
  console.log('PASS TTL, capacity reclamation, upload/read rate limits and item caps');

  const allowed='https://winter.example.org';
  const cors=await local(createParcelServer({origins:[allowed]}));
  const ok=await fetch(cors+route,{method:'OPTIONS',headers:{Origin:allowed,'Access-Control-Request-Method':'POST'}});
  assert.equal(ok.status,204);
  assert.equal(ok.headers.get('access-control-allow-origin'),allowed);
  assert.ok(!ok.headers.has('access-control-allow-credentials'));
  assert.equal((await post(cors,bytes,{Origin:allowed})).status,201);
  assert.equal((await post(cors,bytes,{Origin:'https://elsewhere.example.org'})).status,403);
  const redirect=await local(createServer((req,res)=>{
    req.resume();res.writeHead(307,{Location:origin+route});res.end();
  }));
  const before=seen.length;
  await assert.rejects(uploadParcel(redirect,raw),/无法连接/);
  await assert.rejects(receiveParcel(fake(redirect)),/无法连接/);
  assert.equal(seen.length,before);
  console.log('PASS origin allowlist, preflight and redirect refusal');
} finally {
  globalThis.fetch=native;
  await Promise.all(servers.map(({server})=>new Promise(resolve=>{
    server.close(resolve);server.closeAllConnections();
  })));
  assert.ok(servers.every(({server})=>!server.listening));
}
