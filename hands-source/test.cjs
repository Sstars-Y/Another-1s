const {chromium} = require('playwright-core');
const {pathToFileURL} = require('node:url');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome', headless: true,
    args: ['--enable-unsafe-swiftshader','--use-fake-device-for-media-stream']
  });
  try {
    const page = await browser.newPage();
    const issues = [];
    page.on('pageerror',e=>issues.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&!/hand_landmarker|feedback|gl_context/.test(m.text()))console.log('Page warning',m.text())});
    page.on('request',r=>{if(/^https?:/.test(r.url())) issues.push('unexpected network: '+r.url());});
    await page.context().setOffline(true);
    await page.goto(pathToFileURL(path.join(__dirname,'test.html')).href);
    const fixture = path.join(__dirname,'sample.jpg');
    const sample = fs.existsSync(fixture) ? 'data:image/jpeg;base64,'+fs.readFileSync(fixture).toString('base64') : null;
    const result = await page.evaluate(async (sample) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width=640;
      canvas.height=480;
      const photo=new Image();
      if (sample) {photo.src=sample;await photo.decode();}
      function paint() {
        ctx.fillStyle='#445'; ctx.fillRect(0,0,640,480);
        if (sample) ctx.drawImage(photo,0,0,640,480);
      }
      const timer = setInterval(paint, 65);
      const streams=[], frames=[], errors=[];
      navigator.mediaDevices.getUserMedia = async options => {
        if (options.audio) throw Error('Unexpected mic request');
        const stream=canvas.captureStream(16);
        streams.push(stream);
        return stream;
      };
      for (let round=0;round<2;round++) {
        const initial=frames.length;
        await HandLens.start(f=>frames.push(f),e=>errors.push(e.message));
        const start = performance.now();
        while(frames.length<initial+3 && performance.now()-start<5000) await new Promise(r=>setTimeout(r,80));
        HandLens.stop();
      }
      const promise=HandLens.start(()=>{}).catch(e=>e.name);
      HandLens.stop();
      const cancel=await promise;
      navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('mock denial','NotAllowedError'));
      const denied=await HandLens.start(()=>{},e=>errors.push(e.message)).catch(e=>e.message);
      clearInterval(timer);
      return {frames,errors,denied,cancel,stopped:streams.every(s=>s.getTracks().every(t=>t.readyState==='ended'))};
    },sample);
    console.log('First frame:',result.frames[0]);
    console.log('Count:',result.frames.length, 'Stopped:',result.stopped, 'Cancelled:',result.cancel, 'Denied:',result.denied);
    assert.equal(result.stopped,true);
    assert.equal(result.cancel,'AbortError');
    assert.equal(result.errors.length,1);
    assert.equal(result.denied,result.errors[0]);
    assert.ok(result.frames.length>=6);
    assert.equal(result.frames[0].present,!!sample);
    if (sample) {
      assert.ok(result.frames.some(f=>f.hands.length===2&&f.hands.every(h=>h.open)));
      assert.ok(result.frames.every(f=>!f.heart));
    }
    assert.deepStrictEqual(issues,[]);
  } finally {await browser.close();}
})();
