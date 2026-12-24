// node hands-source/scenarios.cjs
// Download only the public fixture into memory. The browser then runs offline
// against the shipped classic script, worker, WebAssembly and model.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

async function run() {
  const fixture = execFileSync(process.platform==='win32'?'curl.exe':'curl', [
    '-fsS','--max-time','20',
    'https://storage.googleapis.com/mediapipe-assets/right_hands.jpg'
  ], {windowsHide:true});
  assert.equal(createHash('sha256').update(fixture).digest('hex'),
    '4b5134daa4cb60465535239535f9f74c2842aba3aa5fd30bf04ef5678f93d87f',
    'Use the same 720 x 382 public two-hand test image as the original run');
  const browser = await chromium.launch({
    channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--use-fake-device-for-media-stream']
  });
  const issues=[];
  try {
    const page=await browser.newPage();
    const ctx=page.context();
    await ctx.setOffline(true);
    ctx.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))issues.push('Unexpected external request');});
    ctx.on('requestfailed',()=>issues.push('Resource failure'));
    page.on('pageerror',e=>issues.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&!/TensorFlow Lite|feedback_manager|gl_context|landmark_projection_calculator/.test(m.text()))issues.push(m.text().slice(0,150));});
    await page.goto(pathToFileURL(path.join(__dirname,'test.html')).href);
    const data=await page.evaluate(async encoded=>{
      const img = new Image();
      img.src=encoded;
      await img.decode();
      if(img.naturalWidth!==720||img.naturalHeight!==382)throw Error('unexpected fixture');
      const canvas=document.createElement('canvas');
      canvas.width=640;canvas.height=480;
      const c=canvas.getContext('2d',{alpha:false});
      const plans=[
        {id:'single',expected:1,n:24},
        {id:'double',expected:2,n:24},
        {id:'low_18pct',expected:2,n:24,light:.18},
        {id:'leaving',expected:null,n:8},
        {id:'absent',expected:0,n:24},
        {id:'return',expected:2,n:24},
        {id:'dark_3pct',expected:2,n:24,light:.03}
      ];
      const inputs=plans.flatMap(p=>Array.from({length:p.n},(_,i)=>({...p,i})));
      const frames=[];
      // A manual frame pump prevents the browser from coalescing several test
      // poses into one inference. Submit the next image only after the previous
      // bitmap has been processed by the unmodified HandLens worker.
      function draw({id,i,n,light=1}){
        c.save();
        c.fillStyle='white'; c.fillRect(0,0,640,480);
        const t=2*Math.PI*i/n;
        const offset=id==='absent'?800:id==='leaving'?(i+1)*84:0;
        c.translate(320+17*Math.sin(t)+offset,240+13*Math.cos(t));
        c.rotate(.09*Math.sin(2*t));
        const scale=.95+.045*Math.cos(t);
        c.scale(scale,scale);
        if(id==='single')c.drawImage(img,360,0,360,382,-189,-201,378,402);
        else c.drawImage(img,-302,-160,604,320);
        c.restore();
        c.fillStyle='rgba(0,0,0,'+(1-light)+')';
        c.fillRect(0,0,640,480);
      }
      draw(inputs[0]);
      let calls=0, track=null, timer;
      Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async options=>{
        if(options.audio || !options.video || ++calls!==1)throw Error('Unexpected media request');
        const stream=canvas.captureStream(0);
        track=stream.getVideoTracks()[0];
        draw(inputs[0]);
        track.requestFrame();
        return stream;
      }});
      const start=performance.now();
      try {
        await new Promise((resolve,reject)=>{
          timer=setTimeout(()=>reject(Error('Frame pump stalled after '+frames.length)),45000);
          window.HandLens.start(frame=>{
            const {id,i}=inputs[frames.length];
            if(frame.present!==!!frame.hands.length)throw Error('Invalid presence flag');
            if(frame.hands.some(h=>h.x<0||h.x>1||h.y<0||h.y>1||!Number.isFinite(h.angle)))throw Error('Bad landmark coordinates');
            frames.push({
              id,i,count:frame.hands.length,
              open:frame.hands.filter(h=>h.open).length,
              pinch:frame.hands.some(h=>h.pinch),heart:frame.heart
            });
            if(frames.length===inputs.length){resolve();return;}
            draw(inputs[frames.length]);
            track.requestFrame();
          },reject).catch(reject);
        });
      } finally {
        clearTimeout(timer); HandLens.stop();
        img.src=''; canvas.width=1;
      }
      const rows=plans.map(({id,expected,n})=>{
        const samples=frames.filter(r=>r.id===id);
        const exact=samples.filter(r=>r.count===expected).length;
        const open=samples.filter(r=>r.count===expected&&r.open===expected).length;
        return {
          scenario:id,expected,frames:samples.length,
          exact:expected===null?null:exact,
          pct:expected===null?null:Math.round(1000*exact/n)/10,
          allOpen:expected?open:null,
          unexpectedPinch:samples.filter(r=>r.pinch).length,
          unexpectedHeart:samples.filter(r=>r.heart).length,
          counts:samples.map(r=>r.count).join('')
        };
      });
      return {rows,calls,stopped:track.readyState==='ended',duration:Math.round(performance.now()-start)};
    },'data:image/jpeg;base64,'+fixture.toString('base64'));
    console.table(data.rows);
    console.log('elapsed ms',data.duration,'mock stream count',data.calls,'stopped',data.stopped,'browser issues',issues);
    assert.equal(data.calls,1);
    assert.equal(data.stopped,true);
    assert.deepEqual(issues,[]);
    for(const r of data.rows) {
      assert.equal(r.frames,r.scenario==='leaving'?8:24);
      if(['single','double','return'].includes(r.scenario))assert.ok(r.exact>=20,'Basic hand recognition failed: '+r.scenario);
      if(r.scenario==='absent')assert.equal(r.exact,24,'False positive on empty frame');
    }
  } finally {
    fixture.fill(0);
    await browser.close();
  }
}
run().catch(err=>{console.error(err.message);process.exitCode=1;});
