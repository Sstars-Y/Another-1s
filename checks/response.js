// End-to-end, offline. Each hop opens the exported HTML in a clean browser context.
import {chromium} from 'playwright-core';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {decodeGift} from '../src/gift-codec.js';
import {inkGuide,pairedInk} from '../src/frost.js';
const dir=await mkdtemp(resolve('checks','response-'));
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const errors=[];
let p;
async function open(file,width=390,height=844,flat=false){
 if(p)await p.context().close();
 p=await browser.newPage({viewport:{width,height},hasTouch:width<640,isMobile:width<640,acceptDownloads:true});
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())});
 p.setDefaultTimeout(35000);
 await p.context().setOffline(true);
 await p.addInitScript(flat=>{
  const raf=requestAnimationFrame;
  let dt=0;
  window.requestAnimationFrame=cb=>raf(t=>cb(t+dt));
  window.addTime=n=>dt+=n;
  if(flat){
   const context=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(t,...a){return t.startsWith('webgl')?null:context.call(this,t,...a)};
  }
 },flat);
 await p.goto(pathToFileURL(resolve(file)).href);
 await p.waitForSelector(flat?'.paper-sheet':'#wind');
}
const click=s=>p.locator(s).click();
const phase=name=>p.waitForSelector('body[data-phase='+name+']',{timeout:65000});
const shot=label=>p.screenshot({path:'checks/response-'+label+'.jpg',quality:93});
async function save(label,selector='#saveGift'){
 const [file]=await Promise.all([p.waitForEvent('download'),click(selector)]);
 const path=join(dir,label+'.html');
 await file.saveAs(path);
 const html=await readFile(path,'utf8');
 const gift=decodeGift(html.match(/data-gift="([\w-]+)"/)[1]);
 assert.ok(gift);
 return {...gift,path};
}
async function stroke(points){
 for(let i=0;i<points.length;i+=4){
  await p.mouse.move(...points[i]);
  if(i===0)await p.mouse.down();
 }
 await p.mouse.up();
}
try{
 await open(process.argv[2]||'index.html',1180,780);
 await click('#personal');
 for(const [k,v] of Object.entries({to:'小梨',from:'小屿',note:'你还记得那扇窗吗？'}))await p.fill('#'+k,v);
 await click('#touchEntry');
 await p.locator('#touch-glass').press('Home');await p.locator('#touch-glass').press('Shift+ArrowRight');
 await p.locator('#touch-glass').press('Shift+ArrowUp');await shot('compose');await click('#touch-save');
 await click('#touchEntry');await click('#touch-clear');await click('#touch-cancel');
 await click('#details summary');await click('#inkEntry');
 const box=await p.locator('#ks-sheet').boundingBox();
 await stroke(inkGuide.map(([x,y],i)=>[box.x+box.width*(x+Math.sin(i*.09)*5)/440,box.y+box.height*y/256]));
 await click('#ks-save');await click('#seal');
 const sent=await save('gift');
 assert.deepEqual(sent.custom.touch,[147,109]);assert.ok(sent.custom.ink.length>35);
 assert.equal(sent.custom.response,undefined);
 console.log('PASS authored a real left stroke, keyboard marker and cancel');
 await open(sent.path,320,568);
 const mark=p.locator('#touch-target');
 await mark.waitFor();await mark.tap();await phase('home');await shot('small');
 await p.setViewportSize({width:390,height:844});await p.waitForTimeout(450);
 const b=await mark.boundingBox();
 await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
 await p.waitForTimeout(1150);await p.mouse.up();
 await phase('street');await click('#advance');await phase('frost');await p.waitForTimeout(1100);
 const r=Math.min(.27*390,.214*844);
 await stroke(pairedInk(sent.custom.ink).right.map(([x,y],i)=>[195+(x+.042*Math.sin(i/12))*r,844*.44+y*r]));
 await phase('reply');await phase('meet');await click('[data-kind=hug]');await phase('stay');
 await p.evaluate(()=>addTime(64000));await p.locator('#elapsed').filter({hasText:'1 分'}).waitFor();
 await click('#thaw');await phase('final');await click('#writeBack');
 for(const kind of ['Action','Time','Heart']){
  assert.ok(await p.isVisible('#include'+kind));assert.ok(!await p.isChecked('#include'+kind));
 }
 await p.fill('#note','明天，还是这里。');
 await click('#direct summary');
 const blank=await save('blank','#giftFile');
 for(const key of ['response','touch'])assert.equal(blank.custom[key],undefined);
 assert.deepEqual(blank.custom.ink,[]);
 await click('#includeTime');const timeOnly=await save('time','#giftFile');
 assert.equal(timeOnly.custom.response.mode,null);assert.deepEqual(timeOnly.custom.response.right,[]);
 assert.ok(timeOnly.custom.response.seconds>=64);
 await click('#includeHeart');await click('#includeAction');
 await click('#details summary');await click('[data-invite=hug]');
 await click('#direct summary');await p.locator('#includeAction').scrollIntoViewIfNeeded();await shot('options');
 await click('#testStory');await phase('gift');await click('#reset');await phase('home');await click('#personal');
 assert.equal(await p.inputValue('#to'),'小屿');assert.equal(await p.inputValue('#note'),'明天，还是这里。');
 assert.ok(await p.isChecked('#includeTime'));assert.ok(await p.isChecked('#includeAction'));
 assert.equal(await p.locator('#pastLetter').textContent(),'小屿 · 你还记得那扇窗吗？');
 await click('#seal');const answer=await save('reply');
 assert.equal(answer.info.to,'小屿');assert.equal(answer.info.from,'小梨');
 assert.equal(answer.custom.response.mode,'hug');assert.equal(answer.custom.response.seconds,timeOnly.custom.response.seconds);
 assert.deepEqual(answer.custom.response.left,sent.custom.ink);assert.equal(answer.custom.response.right.length,61);
 assert.equal(answer.custom.touch,undefined);assert.deepEqual(answer.custom.ink,[]);
 console.log('PASS long press, real right stroke, no data by default, duration-only and full opt-in');
 for(const mobile of [true,false]){
  await open(answer.path,mobile?390:1200,mobile?844:770);
  await click('#wind');await click('#quickOpen');await phase('street');await click('#advance');
  await phase('echo');await p.waitForTimeout(3500);
  const caption=await p.innerText('#echoCaption');
  assert.match(caption,/小梨.*抱/);assert.match(caption,/1 分/);
  assert.ok(await p.locator('#echoInk').evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x>200)));
  await shot(mobile?'phone':'desktop');
  await click('#echoAgain');await phase('echo');await click('#advance');await phase('meet');
 }
 await open(answer.path,390,844,true);
 assert.match(await p.textContent('.paper-echo'),/小梨.*抱/);assert.ok(await p.isVisible('.paper-heart-echo'));
 assert.deepEqual(errors,[]);
 console.log('PASS reply playback, replay and continuation in both layouts, no-WebGL letter');
}catch(err){if(p&&!p.isClosed())await shot('error');throw err}
finally{await browser.close();await rm(dir,{recursive:true,force:true})}
