// Deterministic frames of the real film, with a controlled rendering clock.
import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
const w=Number(process.argv[2])||1200,h=Number(process.argv[3])||750;
const page=await browser.newPage({viewport:{width:w,height:h}});
const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.addInitScript(()=>{
 const listeners=[];window.requestAnimationFrame=fn=>listeners.push(fn);
 window.go=t=>{let n=listeners.length;while(n-->0)listeners.shift()(t)}
});
try{
 await page.goto(pathToFileURL(process.cwd()+'/'+(process.argv[4]||'index.html')).href);
 await page.evaluate(()=>{window.stamp=performance.now();go(stamp);document.getElementById('auto').click()});
 let last=0;
 for(const [name,duration] of Object.entries({ribbon:2,wind:8.8,entry:14.7,right:19.3,street:22,left:24.8,clock:30.4,frost:46.6,star:51,heart:61,tree:64.45,meet:70,happy:76,last:90.1})){
  await page.evaluate(([v,last])=>{for(let t=Math.max(last+.2,v-1.7);t<v;t+=.26)go(stamp+t*1000);go(stamp+v*1000)},[duration,last]);
  await page.screenshot({path:'checks/frame-'+name+'.jpg',quality:91});last=duration;
 }
 assert.deepEqual(errors,[]);console.log('PASS')
}finally{console.log(errors.slice(0,3));await browser.close()}
