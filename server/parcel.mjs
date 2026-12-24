// Node 24. Opaque, short-lived binary storage. No files, accounts or URL logs.
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';

const root='/v1/parcels';
const item=/^\/v1\/parcels\/([\w-]{24})$/;
const maxItem=780000+16;
const day=86400000;

export function createParcelServer({
  ttlMs=day,maxBytes=64*1024*1024,maxItems=1024,
  origins=['*'],writesPerMinute=12,readsPerMinute=120
}={}) {
  const numbers=[ttlMs,maxBytes,maxItems,writesPerMinute,readsPerMinute];
  if (!numbers.every(n=>Number.isSafeInteger(n)&&n>0)||ttlMs>day) throw Error('Invalid parcel limits');
  const entries=new Map(), rates=new Map(), allowed=new Set(origins);
  let used=0,pending=0,reserved=0;
  function sweep(now) {
    // Entries are inserted in increasing expiry order with one shared TTL.
    for (const [id,entry] of entries) {
      if (entry.until>now) break;
      entries.delete(id);
      used-=entry.bytes.length;
    }
    for (const [ip,bucket] of rates) if (bucket.until<=now) rates.delete(ip);
  }
  function limited(ip,write,now) {
    let bucket=rates.get(ip);
    if (!bucket || now>=bucket.until) {
      if (!bucket&&rates.size>=4096) return true;
      bucket={until:now+60000,reads:0,writes:0};
      rates.set(ip,bucket);
    }
    return write?++bucket.writes>writesPerMinute:++bucket.reads>readsPerMinute;
  }
  const server=createServer({
    requestTimeout:30000,headersTimeout:10000,keepAliveTimeout:5000,maxHeaderSize:8192
  },(req,res)=>{
    const now=Date.now(),origin=req.headers.origin;
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Vary','Origin');
    function send(code,body='') {
      res.statusCode=code;
      res.setHeader('Content-Type',Buffer.isBuffer(body)?'application/octet-stream':'text/plain; charset=utf-8');
      res.setHeader('Content-Length',Buffer.byteLength(body));
      if (!req.complete&&code>=400) res.setHeader('Connection','close');
      res.end(body);
    }
    if (allowed.has('*')) res.setHeader('Access-Control-Allow-Origin','*');
    else if (origin&&allowed.has(origin)) res.setHeader('Access-Control-Allow-Origin',origin);
    else return send(403);

    const write=req.url===root;
    const found=write?null:item.exec(req.url);
    if (limited(req.socket.remoteAddress,write&&req.method==='POST',now)) {
      res.setHeader('Retry-After','60');
      return send(429);
    }
    if (!write&&!found) return send(404);
    const method=write?'POST':'GET';
    res.setHeader('Allow',method+', OPTIONS');
    if (req.method==='OPTIONS') {
      res.setHeader('Access-Control-Allow-Methods',method+', OPTIONS');
      res.setHeader('Access-Control-Allow-Headers','Content-Type');
      res.setHeader('Access-Control-Max-Age','600');
      return send(204);
    }
    if (req.method!==method) return send(405);
    if (!write) {
      const entry=entries.get(found[1]);
      if (!entry||entry.until<=now) return send(404);
      return send(200,entry.bytes);
    }
    if (req.headers['content-type']?.toLowerCase()!=='application/octet-stream'||req.headers['content-encoding'])
      return send(415);
    const length=Number(req.headers['content-length']);
    if (!Number.isSafeInteger(length)) return send(411);
    if (length<17) return send(400);
    if (length>maxItem) return send(413);
    sweep(now);
    if (entries.size+pending>=maxItems||used+reserved+length>maxBytes) return send(507);

    // Reserve before accepting any bytes so parallel uploads share one cap.
    pending++;reserved+=length;
    let released=false;
    function release() {
      if (released) return;
      released=true;pending--;reserved-=length;
    }
    const bytes=Buffer.alloc(length);
    let size=0;
    req.once('close',release);
    req.once('error',release);
    req.on('data',chunk=>{
      if (size+chunk.length<=length) chunk.copy(bytes,size);
      size+=chunk.length;
    });
    req.once('end',()=>{
      if (released) return;
      release();
      if (size!==length||!req.complete) return send(400);
      let id;
      do { id=randomBytes(18).toString('base64url'); } while (entries.has(id));
      entries.set(id,{bytes,until:Date.now()+ttlMs});
      used+=length;
      send(201,id);
    });
  });
  server.maxConnections=128;
  server.setTimeout(30000,socket=>socket.destroy());
  const timer=setInterval(()=>sweep(Date.now()),Math.min(60000,ttlMs));
  timer.unref();
  server.once('close',()=>{clearInterval(timer);entries.clear();rates.clear()});
  return server;
}

if (import.meta.main) {
  const port=Number(process.env.PORT||8787);
  const origins=(process.env.PARCEL_ORIGINS||'*').split(',').map(s=>s.trim()).filter(Boolean);
  const service=createParcelServer({origins});
  service.listen(port,'127.0.0.1',()=>{
    console.log('Parcel service listening on http://127.0.0.1:'+service.address().port);
  });
  for(const event of ['SIGTERM','SIGINT'])process.once(event,()=>service.close());
}
