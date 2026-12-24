// Replay each customised gift at the instant the two characters meet.
import {chromium} from 'playwright-core';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {encodeGift} from '../src/gift-codec.js';
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const url=pathToFileURL(resolve(process.argv[2]||'index.html')).href,errors=[];
const looks=[
 {coat:'#b22c35',scarf:'#ffefcb',hair:'#753921',hat:'beret',style:'long'},
 {coat:'#165648',scarf:'#ffbf49',hair:'#41282a',hat:'knit',style:'short'}
];
const line='街角那盏灯亮了，我下来接你。';
try{
 for(const [width,height] of [[1200,750],[390,844]]){
  const p=await browser.newPage({viewport:{width,height}});
  p.on('pageerror',err=>errors.push(err.message));
  p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  await p.context().setOffline(true);
  await p.addInitScript(()=>{
   let t,queue=[];
   window.requestAnimationFrame=cb=>queue.push(cb);
   window.showTime=sec=>{t??=performance.now();queue.splice(0).forEach(cb=>cb(t+sec*1000))};
  });
  for(const place of ['lamp','bridge','tree']){
   const data=encodeGift({to:'阿冬',from:'小雪'},{line,scarf:looks[1].scarf,motif:'flower',looks,place});
   await p.goto(url+'?place='+place+'#winter='+data);
   await p.evaluate(()=>{
    window.showTime(0);document.getElementById('auto').click();
    for(const t of [1,10,19,34,45,56,61,65,66,68,69.5,70.5])window.showTime(t);
   });
   await p.waitForTimeout(380);
   assert.equal(await p.getAttribute('body','data-phase'),'meet');
   await p.screenshot({path:'checks/reunion-'+place+'-'+width+'.jpg',quality:96});
   await p.evaluate(()=>{for(const t of [72.2,73.6,74.5,75.2,76])window.showTime(t)});
   assert.equal(await p.getAttribute('body','data-phase'),'fire');
   await p.screenshot({path:'checks/lights-'+place+'-'+width+'.jpg',quality:93});
   await p.evaluate(()=>{for(const t of [79.8,82,88,90.1])window.showTime(t)});
   assert.equal(await p.getAttribute('body','data-phase'),'final');
   assert.equal(await p.textContent('#intro'),line);
   assert.ok(await p.locator('#explore').isVisible());
   assert.ok(await p.locator('#share').isVisible());
   await p.evaluate(()=>document.getElementById('share').click());
   assert.ok(await p.locator('#printPreview canvas').isVisible());
   assert.deepEqual(errors,[]);
  }
  await p.context().close();
  console.log('PASS',width,'three personalised meeting places, final message and card preview');
 }
} finally { await browser.close() }
