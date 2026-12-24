// Browser integration of the creator, standalone gift and the reply.
import {chromium} from 'playwright-core';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {decodeGift} from '../src/gift-codec.js';
import {inkGuide} from '../src/frost.js';
const dir=await mkdtemp(resolve('checks','exchange-'));
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const failures=[];
let p;
async function open(name,phone=false){
 if(p)await p.close();
 p=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1280,height:800},acceptDownloads:true});
 p.setDefaultTimeout(12000);
 p.on('pageerror',e=>{console.error(e);failures.push(e.message)});
 p.on('request',r=>{if(!/^(blob:|file:|data:)/.test(r.url()))failures.push(r.url())});
 await p.context().setOffline(true);
 await p.addInitScript(()=>{
  window.fetch=async(url,init)=>{
   if(String(url)!=='https://model.test/v1/chat/completions')throw Error('URL');
   if(init.body.includes('PRIVATE'))throw Error('privacy');
   const patch={site:'coast',pieces:{2:'snowman',4:'lights'},snow:'light',sky:'aurora',looks:[{style:'long'},{scarf:'#409876'}]};
   return new Response(JSON.stringify({choices:[{message:{content:JSON.stringify(patch)}}]}));
  };
  const frame=window.requestAnimationFrame.bind(window);
  let offset=0;
  window.requestAnimationFrame=callback=>frame(t=>callback(t+offset));
  window.addTime=ms=>offset+=ms;
 });
 await p.goto(pathToFileURL(resolve(name)).href);
 await p.waitForSelector('#wind');
}
const shot=async tag=>{await p.waitForTimeout(260);await p.screenshot({path:'checks/ex-'+tag+'.jpg',quality:92})};
const click=selector=>p.locator(selector).click();
const fill=(id,text)=>p.fill('#'+id,text);
const phase=key=>p.locator('body[data-phase="'+key+'"]').waitFor({timeout:35000});
async function exportFile(name){
 const [file]=await Promise.all([p.waitForEvent('download'),click('#saveGift')]);
 const path=join(dir,name+'.html');
 await file.saveAs(path);
 const html=await readFile(path,'utf8');
 assert.ok(!html.includes('PRIVATE'));
 const data=decodeGift(html.match(/data-gift="([\w-]+)"/)[1]);
 assert.ok(data);
 return {path,...data};
}
async function travel(){
 await click('#wind');
 for(const key of ['gift','wind','enter']){await phase(key);await click('#advance')}
 await phase('street');await p.waitForTimeout(650);
}
try{
 await open(process.argv[2]||'index.html');
 await shot('home');await click('#personal');
 await fill('to','冬冬');await fill('from','小雪');
 await fill('memory','PRIVATE-memory');await fill('note','约定好了，明年一起看海。');
 await click('#details summary');await click('#ask');
 await fill('aiBase','https://model.test/v1');await fill('aiModel','sample');
 await fill('aiKey','PRIVATE-key');await fill('aiPrompt','灯塔前看极光');
 await click('#aiSend');await p.locator('#aiStatus').filter({hasText:'已应用'}).waitFor();
 assert.match(await p.innerText('#aiHistory'),/左边雪坡.*雪人/);
 await click('#aiUndo');await p.fill('#aiPrompt','海边的左边雪坡堆雪人，右边路灯旁挂灯串');
 await click('#aiSend');await p.locator('#aiStatus').filter({hasText:'已应用'}).waitFor();
 await click('#aiBack');await click('#dress');await click('[data-part="2"]');
 await click('[data-key=place][data-value=bridge]');await p.waitForTimeout(500);await shot('coast');
 await click('#applyLook');await p.waitForSelector('#stage #world');await click('#hideNotes');
 await fill('ks-text','那一天你回了两次头。');
 await click('[data-spot=bench]');await fill('ks-text','我们坐在这里。');
 const dataURL=await p.evaluate(()=>{
   const c=document.createElement('canvas');c.width=1200;c.height=930;
   const ctx=c.getContext('2d');ctx.fillStyle='#304578';ctx.fillRect(0,0,c.width,c.height);
   ctx.drawImage(document.querySelector('#scenePreview canvas'),120,0,930,930);return c.toDataURL();
 });
 await p.locator('#ks-photo').setInputFiles({name:'photo.png',mimeType:'image/png',buffer:Buffer.from(dataURL.split(',')[1],'base64')});
 await p.waitForSelector('#ks-image:not([hidden])');
 await shot('picture');await click('#ks-ink');
 const rect=await p.locator('#ks-sheet').boundingBox();
 for(const [i,[x,y]] of inkGuide.entries())if(i%4===0){
  await p.mouse.move(rect.x+rect.width*(x+Math.sin(i*.15)*4)/440,rect.y+rect.height*y/256);
  if(!i)await p.mouse.down();
 }
 await p.mouse.up();await shot('ink');await click('#ks-save');await shot('editor');
 await click('#seal');await p.waitForSelector('#sharing[open]');await shot('send');
 const gift=await exportFile('outgoing');
 assert.ok(gift.custom.ink.length>35);
 assert.deepEqual(gift.custom.pieces,[{slot:2,kind:'snowman'},{slot:4,kind:'lights'}]);
 assert.equal(gift.custom.site,'coast');assert.equal(gift.custom.sky,'aurora');
 assert.equal(gift.custom.looks[1].scarf,'#409876');assert.equal(gift.custom.place,'bridge');
 assert.equal(gift.custom.pins.length,2);
 assert.ok(gift.custom.pins[1].photo.startsWith('data:image/jpeg;base64,'));
 console.log('PASS AI patch, manual setting, real JPEG, left stroke and standalone export');
 await open(gift.path,true);await shot('received');
 await click('#editCopy');await fill('to','改名');await p.keyboard.press('Escape');assert.match(await p.textContent('#intro'),/冬冬/);
 await travel();await shot('street');await click('[data-pin=bench]');
 await shot('hidden');await click('#unveilNow');await shot('revealed');
 assert.ok(await p.locator('#unveil img').evaluate(i=>i.naturalWidth===800));
 await click('#unveil .close');await click('[data-pin=lamp]');
 assert.match(await p.textContent('#unveil p'),/两次/);await click('#unveil .close');
 await click('#advance');await phase('frost');await p.waitForTimeout(2200);await shot('half');
 const r=Math.min(.27*390,.214*844);
 for(const [i,[x,y]] of inkGuide.entries())if(i%4===0){
  await p.mouse.move(195+(220-x)*r/116,844*.44+(y-122)*r/116);if(!i)await p.mouse.down();
 }
 await p.mouse.up();await phase('reply');await p.waitForTimeout(1800);await shot('reply');
 await phase('meet');await p.waitForTimeout(3400);await shot('meet');await click('[data-kind=hug]');
 await phase('stay');await p.waitForTimeout(2150);await p.evaluate(()=>window.addTime(182000));await p.waitForTimeout(360);
 await shot('stay');assert.match(await p.textContent('#elapsed'),/3 分/);
 const b=await p.locator('#holdSecond').boundingBox();await p.mouse.move(b.x+10,b.y+15);
 await p.mouse.down();await p.waitForTimeout(530);await p.mouse.up();await phase('fire');await phase('final');
 await shot('end');assert.match(await p.textContent('.hero .kicker'),/3 分/);
 const [card]=await Promise.all([p.waitForEvent('download'),click('#download')]);
 await card.saveAs('checks/ex-card.png');
 await click('#linger');await phase('street');await click('#advance');await phase('final');
 await click('#writeBack');
 assert.equal(await p.inputValue('#to'),'小雪');assert.equal(await p.inputValue('#from'),'冬冬');
 assert.equal(await p.inputValue('#note'),'');
 await fill('note','说好了，海边见。');await click('#details summary');await click('[data-invite=hug]');
 await shot('reply-editor');await click('#seal');await p.waitForSelector('#sharing[open]');
 const answer=await exportFile('answer');
 assert.deepEqual(answer.custom.history,[{from:'小雪',line:gift.custom.line}]);assert.equal(answer.custom.invite,'hug');
 assert.equal(answer.custom.line,'说好了，海边见。');assert.equal(answer.custom.response,undefined);assert.equal(answer.custom.touch,undefined);assert.deepEqual(answer.custom.pieces,gift.custom.pieces);assert.deepEqual(answer.custom.pins,gift.custom.pins);
 assert.equal(answer.info.from,'冬冬');assert.equal(answer.info.to,'小雪');
 console.log('PASS recipient, merged ink, freeze, hold and release, timer, card and reply');
 await open('index.html');
 await p.locator('#importFile').setInputFiles({name:'invalid.html',mimeType:'text/html',buffer:Buffer.from('<body data-gift="broken"><script>throw Error("invalid")</script>')});
 await p.locator('#tip').filter({hasText:'请选择'}).waitFor();
 assert.ok(await p.locator('#importGift').isVisible());
 await p.locator('#importFile').setInputFiles(gift.path);
 await p.locator('#intro').filter({hasText:'冬冬'}).waitFor();
 assert.ok(await p.locator('#hands').isVisible());
 await click('#editCopy');await fill('note','约定好了，明年一起看海。');await click('#testStory');
 await phase('gift');await click('#reset');await phase('home');
 assert.ok(await p.locator('#editCopy').isVisible());
 assert.equal(await p.textContent('#writeBack'),'写一封回信');
 console.log('PASS safe import, hands available and recipient retained after preview of edits');
 await open(answer.path);
 await travel();await click('#previous');assert.match(await p.textContent('#letters'),/一起看海/);
 await click('#correspondence .close');await click('#advance');await phase('meet');
 await click('[data-kind=wait]');await phase('stay');await p.waitForTimeout(2300);await shot('second');
 assert.deepEqual(failures,[]);
 console.log('PASS second standalone file, shared world, thread, hug invitation and quiet option');
} catch(err){if(p&&!p.isClosed())await shot('error');throw err}
finally{await browser.close();await rm(dir,{recursive:true,force:true})}
