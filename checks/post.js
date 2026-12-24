// Exercise the real encrypted transport via a private, ephemeral loopback server.
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {chromium} from 'playwright-core';
import {resolve} from 'node:path';
import {createParcelServer} from '../server/parcel.mjs';
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const server=createParcelServer();
server.listen(0,'127.0.0.1');await once(server,'listening');
const home='https://winter.test/',office='https://post.test',issues=[],sent=[];
async function open(url,noGL=false){
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 p.setDefaultTimeout(26000);
 p.on('pageerror',e=>issues.push(e.message));
 if(noGL)await p.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(t,...a){return t.startsWith('webgl')?null:get.call(this,t,...a)};
 });
 await p.route('**/*',async route=>{
  const req=route.request(),u=new URL(req.url());
  if(u.origin===office){
   sent.push(req.method());
   const response=await route.fetch({url:'http://127.0.0.1:'+server.address().port+u.pathname});
   return route.fulfill({response,headers:{...response.headers(),'access-control-allow-origin':'*'}});
  }
  if(u.origin+'/'===home&&/^\/(?:index\.html|[a-z-]+\.css|winter\.js|hands\/lens\.js)?$/.test(u.pathname))return route.fulfill({path:resolve(u.pathname.slice(1)||'index.html')});
  issues.push('unexpected request');await route.abort();
 });
 await p.goto(url);
 return p;
}
try{
 const page=await open(home);
 const tap=sel=>page.tap(sel);
 const letter={to:'糖糖',from:'星星',memory:'在图书馆遇见，想一起去海边。',note:'这周六，海边见。'};
 await tap('#personal');
 for(const [key,v] of Object.entries(letter))await page.fill('#'+key,v);
 await tap('#arrange');await tap('#storyApply');
 await tap('#details summary');await tap('#hideNotes');
 await page.fill('#ks-text','那阵海风。');
 const photo=await page.locator('#scenePreview canvas').screenshot();
 await page.locator('#ks-photo').setInputFiles({name:'snow.png',mimeType:'image/png',buffer:photo});
 await page.waitForSelector('#ks-image:not([hidden])');await tap('#ks-save');
 await tap('#ask');await page.fill('#aiBase','https://no-save.test');await page.fill('#aiKey','SECRET-MOCK');await tap('#aiBack');
 await page.waitForTimeout(450);
 const saved=await page.evaluate(()=>JSON.stringify(localStorage));
 assert.doesNotMatch(saved,/SECRET-MOCK|no-save/);assert.match(saved,/在图书馆/);
 await page.reload();await tap('#personal');assert.equal(await page.inputValue('#memory'),'');
 await tap('#resumeDraft');
 for(const [key,v] of Object.entries(letter))assert.equal(await page.inputValue('#'+key),v);
 assert.match(await page.innerText('#arrange'),/3 幕/);
 await tap('#details summary');assert.match(await page.innerText('#hideNotes'),/1/);await tap('#details summary');
 await page.waitForSelector('#scenePreview canvas');
 await page.screenshot({path:'checks/post-restored.jpg'});
 await tap('#seal');await page.waitForSelector('#sharing[open]');
 assert.equal(await page.isHidden('#copyGift'),true);
 assert.ok(await page.isVisible('#sharing .preferred'));
 await tap('#temporary');await page.fill('#postEndpoint',office);assert.equal(sent.length,0);
 await tap('#postUpload');await page.waitForSelector('#postUrl');
 const url=await page.inputValue('#postUrl');
 assert.ok(url.startsWith(home+'#parcel='));
 await tap('#postQr');await page.waitForSelector('#stamp');
 assert.deepEqual(sent,['POST']);
 console.log('PASS opt-in encrypted upload, photo draft recovery, excluded model credentials, QR');
 const r=await open(url);
 await r.waitForSelector('#retrieve');assert.match(await r.innerText('#pickFrom'),/post\.test/);
 assert.deepEqual(sent,['POST']);await r.tap('#retrieve');
 await r.locator('#intro').filter({hasText:letter.to}).waitFor();
 await r.tap('#wind');await r.tap('#quickOpen');
 await r.waitForSelector('#chapterCaption');await r.tap('#chapterSkip');
 await r.tap('[data-pin]');await r.waitForSelector('#unveil[open]');
 assert.match(await r.textContent('#unveil p'),/海风/);await r.context().close();
 const f=await open(url,true);await f.tap('#retrieve');
 await f.locator('.paper-sheet').filter({hasText:letter.note}).waitFor();
 assert.equal(await f.locator('.paper-sheet img').count(),1);
 await f.context().close();
 assert.deepEqual(sent,['POST','GET','GET']);
 await page.goto(home+'?reload');await tap('#personal');await tap('#resumeDraft');
 await tap('#clearDraft');await tap('#clearDraft');await tap('#autoDraft');
 await page.fill('#to','一次性');await page.reload();await tap('#personal');
 assert.equal(await page.isHidden('#resumeBox'),true);
 assert.equal(await page.isChecked('#autoDraft'),false);
 assert.doesNotMatch(await page.evaluate(()=>JSON.stringify(localStorage)),/一次性|在图书馆/);
 assert.deepEqual(issues,[]);
 console.log('PASS deliberate receipt only, 3D, 2D, direct entry and local deletion');
}finally{server.closeAllConnections();server.close();await browser.close()}
