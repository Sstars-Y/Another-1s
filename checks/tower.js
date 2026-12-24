// Sample the assembled work, including its CSS, at two portrait widths.
import {chromium} from 'playwright-core';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const url=pathToFileURL(resolve(process.argv[2]||'index.html')).href;
try{
 for(const [width,height] of [[390,844],[465,657]]){
  const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.context().setOffline(true);
  await p.addInitScript(()=>{
   let base,queue=[];
   window.requestAnimationFrame=fn=>queue.push(fn);
   window.frame=t=>{
    base??=performance.now();
    queue.splice(0).forEach(fn=>fn(base+1000*t));
   };
  });
  const frame=t=>p.evaluate(v=>window.frame(v),t);
  const shot=id=>p.screenshot({path:'checks/tower-'+width+'-'+id+'.png'});
  await p.goto(url);await frame(0);
  await shot('home');
  const original=await p.locator('#world').evaluate(c=>c.width);
  await p.locator('#auto').tap();
  await frame(3);
  await p.waitForFunction(()=>getComputedStyle(document.getElementById('reel')).opacity==='0',null,{polling:50,timeout:3000});
  await p.touchscreen.tap(width/2,height/2);
  await p.locator('#pause').tap();
  const paused=await p.textContent('#reelTime');
  await frame(7);
  assert.equal(await p.textContent('#reelTime'),paused);
  assert.equal(await p.textContent('#pause'),'继续');
  await p.locator('#pause').tap();
  await frame(15);await frame(24);
  await p.waitForTimeout(420);
  await frame(33.75);await frame(34.38);
  assert.equal(await p.textContent('#snowclock'),'23:59:60');
  assert.ok(await p.locator('#controls').isHidden());
  await shot('midnight');
  await p.touchscreen.tap(width/2,height/2);
  await p.locator('#exit').tap();
  await frame(35);
  assert.equal(await p.getAttribute('body','data-phase'),'home');
  assert.equal(await p.locator('#world').evaluate(c=>c.width),original);
  assert.deepEqual(errors,[]);
  await p.context().close();
  console.log('PASS',width,height,'offline clock, hidden player, tap, pause, resume and exit');
 }
}finally{await browser.close()}
