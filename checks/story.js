// Offline browser regression for the whole editor, transport and recipient.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {decodeGift} from '../src/gift-codec.js';
const root=await mkdtemp(join(tmpdir(),'snow-test-')),issues=[];
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-fake-device-for-media-stream']});
const memory='我们一起去过图书馆。也许海边会更好吧。她喜欢蓝色，不喜欢粉色，别动围巾。PRIVATE-STORY-1314';
const parchment='只给你的某句话。',newCap='我想把周六的整个下午都留给你。';
const click=(p,id)=>p.locator('#'+id).click();
const snap=async (p,name)=>{
 await p.waitForTimeout(550);
 await p.screenshot({path:'checks/story-'+name+'.jpg',quality:94});
};
async function open(file,width,height){
 const phone=width<600;
 const p=await browser.newPage({viewport:{width,height},acceptDownloads:true,isMobile:phone,hasTouch:phone});
 p.setDefaultTimeout(45000);
 p.on('pageerror',e=>{issues.push(e.message);console.error(e.stack)});
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))issues.push(r.url())});
 await p.context().setOffline(true);
 await p.addInitScript(()=>{
  window.requests=[];
  window.fetch=async(url,init)=>{
   window.requests.push(JSON.parse(init.body));
   if(window.fake==='wait')return new Promise((_,fail)=>init.signal.addEventListener('abort',()=>fail(new DOMException('aborted','AbortError'))));
   if(window.fake==='error')throw new TypeError('offline');
   const reply={past:'一起去过图书馆',wish:window.fake==='fabricate'?'想去冰岛':'也许海边会更好吧',keep:'别动围巾',like:'喜欢蓝色',dislike:'不喜欢粉色',avoid:''};
   return new Response(JSON.stringify({choices:[{message:{content:JSON.stringify(reply)}}]}));
  };
 });
 await p.goto(pathToFileURL(resolve(file)).href);
 await p.waitForSelector('#wind');
 return p;
}
try{
 const path=join(root,'mock.html');
 const p=await open('index.html',1280,800);
 const act=id=>click(p,id);
 const jump=i=>p.locator('#storyTabs button').nth(i).click();
 assert.match(await p.innerText('#landing'),/可以走进去的圣诞礼物/);
 await snap(p,'home');
 await act('personal');
 await p.fill('#to','收信人');await p.fill('#from','署名');await p.fill('#memory',memory);await p.fill('#note',parchment);
 await p.click('#details summary');await act('dress');await p.click('[data-part="1"]');
 await p.locator('.samples.scarf input').fill('#861c3c');
 await act('applyLook');await p.waitForSelector('#stage #world');
 await snap(p,'desk');
 await act('arrange');await snap(p,'desktop');
 assert.equal(await p.isHidden('#storyRead'),true);
 assert.equal(await p.inputValue('#storyNote'),parchment);
 const first=await p.inputValue('#storyText');
 await act('storyAgain');assert.notEqual(await p.inputValue('#storyText'),first);
 await act('storyUndo');assert.equal(await p.inputValue('#storyText'),first);
 await jump(2);assert.notEqual(await p.inputValue('#storySite'),'coast');
 await act('storySettings');
 assert.ok(await p.isHidden('#aiSend'));
 await p.fill('#aiBase','https://model.test/v1');await p.fill('#aiModel','model-small');await p.fill('#aiKey','PRIVATE-key-X');
 await act('aiBack');await p.waitForSelector('#storyRead');
 assert.deepEqual(await p.evaluate(()=>window.requests),[]);
 for(const mode of ['error','fabricate','wait','success']){
  await p.evaluate(x=>window.fake=x,mode);await act('storyRead');
  if(mode==='wait')await act('storyCancel');
  await p.locator('#storyCancel').waitFor({state:'hidden'});
  if(['error','fabricate'].includes(mode))assert.match(await p.textContent('#storyStatus'),/原方案/);
  if(mode==='success')assert.match(await p.textContent('#storyStatus'),/已按原文/);
  await jump(2);
  assert.equal(await p.inputValue('#storySite')==='coast',mode==='success');
 }
 const requests=await p.evaluate(()=>window.requests);
 assert.equal(requests.length,4);
 for(const payload of requests)assert.deepEqual(payload.messages.slice(1),[{role:'user',content:memory}]);
 assert.equal(await p.inputValue('#storyNote'),parchment);
 await p.fill('#storyText',newCap);
 await p.selectOption('#storyShot','bench');
 await p.selectOption('#storySky','aurora');
 await snap(p,'edit');
 await act('storyApply');await p.waitForSelector('#undoStory');
 assert.match(await p.textContent('#arrange'),/3 幕/);
 assert.equal(await p.inputValue('#note'),parchment);
 await act('arrange');await jump(2);assert.equal(await p.inputValue('#storyText'),newCap);
 await act('storyClear');await p.locator('#arrange').filter({hasText:'写成三幕'}).waitFor();
 assert.match(await p.textContent('#arrange'),/写成三幕/);
 await act('undoStory');assert.match(await p.textContent('#arrange'),/3 幕/);
 await p.click('#direct summary');
 const [dl]=await Promise.all([p.waitForEvent('download'),act('giftFile')]);
 await dl.saveAs(path);
 const html=await readFile(path,'utf8'),data=decodeGift(html.match(/data-gift="([\w-]+)"/)[1]);
 assert.doesNotMatch(html,/PRIVATE-key-X|PRIVATE-STORY-1314|model\.test/);
 assert.equal(data.custom.chapters[2].text,newCap);
 assert.equal(data.custom.chapters[2].shot,'bench');
 assert.equal(data.custom.looks[1].scarf,'#861c3c');
 assert.equal(data.custom.looks[1].coat,'#337fbc');
 assert.equal(data.info.memory,'');
 assert.equal(data.info.note,parchment);
 assert.equal(data.custom.invite,'wish');
 await p.context().close();
 console.log('PASS no implicit model request, text-only opt-in, cancellation, rejection, manual edits, undo, standalone export');
 const r=await open(path,390,844);
 await click(r,'wind');
 for(const phase of ['gift','wind','enter']){
  await r.waitForSelector('body[data-phase='+phase+']');await click(r,'advance');
 }
 await r.waitForSelector('#chapterCaption');
 await click(r,'advance');await click(r,'chapterBack');
 assert.equal(await r.innerText('#chapterIndex'),'01 / 03');
 await click(r,'advance');await click(r,'advance');
 assert.equal(await r.textContent('#chapterText'),newCap);
 await snap(r,'received');
 await click(r,'chapterSkip');await r.waitForSelector('body[data-phase=clock]');
 assert.equal(await r.isVisible('#chapterCaption'),false);
 await click(r,'reset');await click(r,'editCopy');await click(r,'arrange');
 assert.equal(await r.locator('#storyTabs button').count(),3);
 assert.equal(await r.isHidden('#storyRead'),true);
 assert.deepEqual(await r.evaluate(()=>window.requests),[]);
 await r.context().close();
 for(const [width,height] of [[390,844],[320,568]]){
  const f=await open('release/第61秒-轻便版.html',width,height);
  await snap(f,'home'+width);
  await click(f,'personal');
  await f.fill('#memory','我们在图书馆认识，毕业后分开，下次想一起去看海。');
  await click(f,'arrange');await f.locator('#storyTabs button').nth(1).click();
  await snap(f,'mobile'+width);
  assert.equal(await f.inputValue('#storyShot'),'rail');
  assert.equal(await f.locator('#storyboard').evaluate(d=>d.scrollWidth<=d.clientWidth+1),true);
  await click(f,'storyApply');await f.waitForSelector('#undoStory');
  assert.equal(await f.getAttribute('[data-invite=wish]','aria-pressed'),'true');
  await click(f,'undoStory');
  assert.equal(await f.inputValue('#note'),'');
  assert.equal(await f.getAttribute('[data-invite=heart]','aria-pressed'),'true');
  assert.deepEqual(await f.evaluate(()=>window.requests),[]);
  await f.context().close();
 }
 assert.deepEqual(issues,[]);
 console.log('PASS offline recipient, previous and skip, reopen, 390 and 320 px, offline authoring and restore');
}finally{await browser.close();await rm(root,{recursive:true,force:true})}
