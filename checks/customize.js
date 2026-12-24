import {chromium} from 'playwright-core';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFile,unlink} from 'node:fs/promises';
import assert from 'node:assert/strict';
import jsQR from 'jsqr';
import {encodeGift,decodeGift} from '../src/gift-codec.js';

const launch=pathToFileURL(resolve(process.argv[2]||'index.html')).href;
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-fake-device-for-media-stream']});
const issues=[];
const raw=data=>Buffer.from(JSON.stringify(data)).toString('base64url');
const legacy=['远方','我','等下一场雪。','sea','#aabbcc'];
assert.equal(decodeGift(raw(legacy)).custom.scarf,'#aabbcc');
for(const item of [raw([2,...legacy,'moon',[]]),raw(legacy.slice(1)),raw(['x'.repeat(13),...legacy.slice(1)]),'!','a','a'.repeat(3000)])assert.equal(decodeGift(item),null);
const path='checks/';
const site='https://winter.test/';
const note='街角那盏灯亮了，我下来接你。',memory='测试用回忆，不可外传，图书馆的蓝围巾';
async function pageFor(width,height,url=launch,online=false){
 const p=await browser.newPage({viewport:{width,height},acceptDownloads:true,hasTouch:width<500});
 p.on('pageerror',e=>{console.error(e.stack);issues.push(e.message)});
 p.on('console',msg=>{if(msg.type()==='error')issues.push(msg.text())});
 p.setDefaultTimeout(9000);
 if(online)await p.route('**/*',route=>{
   const full=route.request().url(),file=full.startsWith(site)?new URL(full).pathname.slice(1)||'index.html':'';
   if(['index.html','winter.js','style.css','immersive.css','director.css','keepsake.css','story.css','unveil.css','post.css','paper.css','touch.css','garden.css','hands/lens.js'].includes(file))return route.fulfill({path:resolve(file)});
   issues.push(full);return route.abort();
 });
 else await p.context().setOffline(true);
 await p.addInitScript(()=>{
   window.shares=[];
   Object.defineProperties(navigator,{
    share:{value:async payload=>{window.shares.push(payload.url||payload.files[0].name);throw new DOMException('Cancelled','AbortError')}},
    canShare:{value:payload=>!!payload.url||payload.files?.[0].type==='image/png'},
    clipboard:{value:{writeText:async link=>{window.copied=link}}}
   });
 });
 await p.goto(url);
 await p.waitForSelector('#explore');return p;
}
const shot=async(p,name)=>{
 await p.waitForTimeout(350);
 await p.screenshot({path:path+name+'.jpg',quality:95});
};
const choose=(p,key,value)=>p.locator('[data-key="'+key+'"][data-value="'+value+'"]').click();
const flip=(p,part)=>p.locator('[data-part="'+part+'"]').click();
const click=(p,id)=>p.locator('#'+id).click();
const act=async(p)=>{
 await click(p,'customize');
 await p.locator('#portrait #world').waitFor();
 await choose(p,'style','long');await choose(p,'hat','beret');await choose(p,'coat','#177868');
 await flip(p,1);
 await choose(p,'style','bun');await choose(p,'hat','none');await choose(p,'scarf','#be94ff');
 await p.locator('.samples.coat input').fill('#1f4567');
};
async function preset(p){
 await flip(p,2);await choose(p,'place','bridge');await choose(p,'motif','flower');
 await click(p,'applyLook');await p.waitForSelector('#stage #world');
 await click(p,'personal');await p.locator('#from').fill('小雪');await p.locator('#to').fill('阿冬');
 await p.locator('#note').fill(note);await p.locator('#memory').fill(memory);
 await p.locator('#seal').click();await p.waitForSelector('#sharing[open]');await p.locator('#sharing .close').click();
}
function verify(data){
 assert.equal(data.info.note,note);assert.equal(data.info.memory,'');assert.equal(data.custom.motif,'flower');
 assert.equal(data.custom.scarf,'#be94ff');assert.equal(data.custom.place,'bridge');
 const [a,b]=data.custom.looks;
 assert.equal(a.style,'long');assert.equal(a.hat,'beret');assert.equal(a.coat,'#177868');
 assert.equal(b.style,'bun');assert.equal(b.hat,'none');assert.equal(b.coat,'#1f4567');
 assert.equal(b.scarf,'#be94ff');
 assert.deepEqual(decodeGift(encodeGift(data.info,data.custom)),data);
 const wrong=JSON.parse(JSON.stringify(data.custom.looks));wrong[1].style='other';
 assert.equal(decodeGift(raw([2,...legacy,'bridge',wrong])),null);
}
async function onDisk(){
 const p=await pageFor(1280,800);
 await act(p);await shot(p,'wardrobe');await flip(p,2);await choose(p,'motif','coffee');
 for(const where of ['tree','lamp','bridge']){await choose(p,'place',where);await shot(p,'place-'+where)}
 await choose(p,'motif','flower');await click(p,'applyLook');await p.waitForSelector('#stage #world');
 await click(p,'customize');await click(p,'restore');
 assert.equal(await p.locator('.samples.coat [aria-pressed=true]').getAttribute('data-value'),'#d53539');
 await p.keyboard.press('Escape');await p.waitForSelector('#stage #world');
 await click(p,'customize');
 assert.equal(await p.locator('.samples.coat [aria-pressed=true]').getAttribute('data-value'),'#177868');
 await preset(p);await shot(p,'custom-home');
 await click(p,'share');await p.locator('#nativeShare').waitFor();await shot(p,'sharing');
 assert.ok(await p.locator('#qrGift').isHidden());assert.ok(await p.locator('#copyGift').isHidden());
 await click(p,'nativeShare');
 assert.deepEqual(await p.evaluate(()=>window.shares),['第61秒-圣诞纪念卡.png']);
 assert.equal(await p.locator('#parcelStatus').textContent(),'');
 const [dl]=await Promise.all([p.waitForEvent('download'),click(p,'saveGift')]);
 const html=await readFile(await dl.path(),'utf8');assert.ok(!html.includes(memory));
 assert.ok(!html.includes('href="immersive.css"'));
 verify(decodeGift(html.match(/data-gift="([\w-]+)"/)[1]));
 const copy=(await dl.path())+'.html';
 await dl.saveAs(copy);
 const received=await pageFor(390,844,pathToFileURL(copy).href);
 assert.match(await received.textContent('#intro'),/阿冬/);
 await click(received,'explore');await click(received,'tourMode');await received.locator('#winter-xr[data-state=ready]').waitFor();
 await shot(received,'tour-gift');await click(received,'xr-exit');await received.waitForSelector('#stage #world');
 await received.context().close();await unlink(copy);await dl.delete();
 const [card]=await Promise.all([p.waitForEvent('download'),click(p,'saveCard')]);
 await card.saveAs(path+'custom-card.png');await card.delete();
 await p.locator('#sharing .close').click();
 await click(p,'explore');await shot(p,'journeys');await click(p,'tourMode');await p.locator('#winter-xr[data-state=ready]').waitFor();
 for(const i of [0,1,2]){await click(p,'xr-view-'+i);await shot(p,'town-'+i)}
 await click(p,'xr-stereo');await shot(p,'town-split');await click(p,'xr-exit');
 await p.context().close();
 console.log('PASS independent looks, scene, cancel/reset, letter, system share cancellation, file, card, tour');
}
async function onSite(){
 const p=await pageFor(390,844,site,true);
 await act(p);await shot(p,'wardrobe-mobile');await preset(p);
 await click(p,'share');await shot(p,'sharing-mobile');await click(p,'copyGift');
 const url=await p.evaluate(()=>window.copied);
 assert.ok(url.startsWith(site+'#winter='));verify(decodeGift(url.split('=')[1]));
 await click(p,'nativeShare');assert.deepEqual(await p.evaluate(()=>window.shares),[url]);
 await click(p,'qrGift');await shot(p,'scan-mobile');
 const image=await p.locator('#stamp').evaluate(canvas=>{
  const ctx=canvas.getContext('2d'),size=canvas.width;
  const data=ctx.getImageData(0,0,size,size).data;
  // Check the actual modules and quiet zone without passing a URL to any third party.
  let rgba='';
  for(let i=0;i<data.length;i+=16384)rgba+=String.fromCharCode(...data.subarray(i,i+16384));
  return {size,rgba:btoa(rgba)};
 });
 const pixels=new Uint8ClampedArray(Buffer.from(image.rgba,'base64'));
 assert.equal(jsQR(pixels,image.size,image.size)?.data,url);
 const [dl]=await Promise.all([p.waitForEvent('download'),click(p,'saveStamp')]);
 assert.ok((await readFile(await dl.path())).length>1000);await dl.delete();
 await p.goto(url);await p.locator('#intro').filter({hasText:'阿冬'}).waitFor();
 assert.ok(await p.locator('#customize').isHidden());
 await p.goto(site+'#winter='+raw(legacy));await p.locator('#intro').filter({hasText:'远方'}).waitFor();
 await click(p,'editCopy');await p.waitForSelector('#letter[open]');await click(p,'seal');await p.waitForSelector('#printPreview canvas');
 await p.context().close();console.log('PASS mobile, mocked hosted links, QR export, v1 and v2 switching');
}
async function small(){
 const p=await pageFor(320,568);
 await click(p,'customize');await shot(p,'studio-320');
 for(const id of ['studio','sharing','journeys']){
  if(id!=='studio')await click(p,id==='sharing'?'share':'explore');
  assert.ok(await p.locator('#'+id).evaluate(d=>d.scrollWidth<=d.clientWidth+1),id+' overflow');
  if(id==='studio'){
   await p.click('[data-key=hat][data-value=beret]');await p.click('#applyLook');
  }else await p.locator('#'+id+' .close').click();
 }
 await p.context().close();
 console.log('PASS narrow screens');
}
async function rotatedStudio(){
 const p=await pageFor(390,844);
 await click(p,'customize');
 for(const [width,height] of [[320,568],[360,640],[390,844],[568,320],[844,390]]){
  await p.setViewportSize({width,height});
  for(const tab of [0,2,3]){
   await p.click('[data-part="'+tab+'"]');
   const fits=await p.evaluate(()=>{
    const card=document.getElementById('studio'),frame=card.getBoundingClientRect();
    return card.scrollWidth<=card.clientWidth+1&&['portrait','applyLook','parts'].every(id=>{
     const b=document.getElementById(id).getBoundingClientRect();
     return b.top>=frame.top&&b.bottom<=frame.bottom&&b.left>=frame.left&&b.right<=frame.right;
    });
   });
   assert.ok(fits,'Preview and actions must stay visible at '+width+' x '+height+', tab '+tab);
  }
 }
 await p.context().close();
 console.log('PASS studio preview and actions after rotating the viewport');
}
try{await onDisk();await onSite();await small();await rotatedStudio();assert.deepEqual(issues,[])}
finally{if(issues.length)console.log(issues);await browser.close()}
