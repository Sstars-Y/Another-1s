// node checks/paper.js [index.html]
// Only synthetic letters and a locally drawn photograph are used.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
import {encodeGift} from '../src/gift-codec.js';

const origin=pathToFileURL(resolve(process.argv[2]||'index.html')).href;
const info={to:'月亮 <b>✨',from:'小贝',memory:'这段草稿只给写信人看'};
const custom={
 line:'等到雪停，我们再沿着海岸散步。',motif:'book',scarf:'#ffe3a4',place:'lamp',
 looks:[
  {coat:'#bf303b',scarf:'#fee6c1',hair:'#582511',style:'bob',hat:'knit'},
  {coat:'#246886',scarf:'#ffe4b0',hair:'#4a220d',style:'short',hat:'beret'}
 ],
 site:'town',sky:'winter',snow:'light',invite:'wish',
 chapters:[
  {site:'library',sky:'winter',shot:'window',motif:'book',text:'初雪那天，你借走了最后一本诗集。'},
  {site:'town',sky:'aurora',shot:'rail',motif:'train',text:'风吹过站台，车票飞进我手里。'},
  {site:'coast',sky:'dawn',shot:'wide',motif:'sea',text:'后来，我们一起等到了日出。'}
 ],
 history:[{from:'海星',line:'今年的冬天，你想去哪里？'},{from:'北斗',line:'就去看海吧。'}],
 ink:[[220,66],[127,35],[112,92],[220,227]],
 pins:[{spot:'lamp',text:'<em>只是一张纸条</em>',photo:''}]
};
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-webgl']});
const errors=[];
try{
 const page=await browser.newPage({viewport:{width:1152,height:760}});
 await page.context().setOffline(true);
 page.setDefaultTimeout(9000);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{
  if(!/^(file|data|blob):/.test(r.url()))errors.push('非本机请求 '+new URL(r.url()).protocol);
 });
 const root=page.locator('#unavailable.paper');
 const letter=root.locator('.paper-letter');
 const open=root.locator('#paperOpen');
 const valid=encodeGift(info,custom);
 await page.goto(origin+'#winter='+valid);
 await letter.waitFor();
 assert.ok(await page.locator('#stage').isHidden());
 assert.ok(await root.locator('#retry').isVisible());
 assert.equal(await page.evaluate(()=>document.createElement('canvas').getContext('webgl2')===null),true);
 assert.equal(await letter.locator('.paper-to').textContent(),'给 '+info.to);
 assert.ok((await letter.locator('.paper-from').textContent()).includes(info.from));
 assert.equal(await letter.locator('.paper-line').textContent(),custom.line);
 assert.deepEqual(await letter.locator('.paper-chapter p').allTextContents(),custom.chapters.map(c=>c.text));
 assert.deepEqual(await letter.locator('.paper-previous p').allTextContents(),custom.history.map(m=>m.line));
 assert.deepEqual(await letter.locator('.paper-previous h4').allTextContents(),custom.history.map(m=>m.from));
 assert.equal(await letter.locator('.paper-sign polyline').count(),2);
 assert.equal(await letter.locator('figcaption').textContent(),custom.pins[0].text);
 assert.equal(await letter.locator('b,em').count(),0);
 assert.ok(!(await letter.textContent()).includes(info.memory));
 await page.keyboard.press('End');
 await page.waitForFunction(()=>document.querySelector('#unavailable').scrollTop>0);
 await page.keyboard.press('Tab');
 assert.ok(await open.evaluate(b=>document.activeElement===b));

 // The same tab can receive a different letter, including older versions.
 const old=Buffer.from(JSON.stringify(['星星','','没有分镜的一封信','flower','#aabbcc'])).toString('base64url');
 await page.goto(origin+'#winter='+old);
 await root.locator('.paper-line').filter({hasText:'没有分镜的一封信'}).waitFor();
 assert.equal(await letter.locator('.paper-chapter,.paper-pin,.paper-thread,.paper-from').count(),0);
 await page.goto(origin);
 await root.locator('.paper-intro').waitFor();
 assert.match(await root.locator('#reason').textContent(),/WebGL 2/);
 await page.setViewportSize({width:320,height:568});
 const photo=await page.evaluate(()=>{
  const c=document.createElement('canvas');c.width=512;c.height=210;
  const ctx=c.getContext('2d');ctx.fillStyle='#233d56';ctx.fillRect(0,0,512,210);
  ctx.fillStyle='#ffcd78';ctx.fillRect(240,91,44,33);
  return c.toDataURL('image/jpeg',.75);
 });
 const pins=[...custom.pins,{spot:'bench',text:'一起看过的灯',photo},
  {spot:'tree',text:'',photo},{spot:'window',text:'雪'.repeat(120),photo:''}];
 const data=encodeGift(info,{...custom,pins});
 async function importFile(content){
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),open.click()]);
  await chooser.setFiles({name:'snow.html',mimeType:'text/html',buffer:Buffer.from(content)});
 }
 await importFile('<body data-gift="'+data+'"><aside>文件以外的内容</aside></body>');
 await letter.waitFor();
 assert.equal(await letter.locator('aside').count(),0);
 assert.equal(await letter.locator('.paper-pin').count(),4);
 assert.deepEqual(await letter.locator('figcaption').allTextContents(),pins.filter(p=>p.text).map(p=>p.text));
 const photos=letter.locator('img');
 assert.equal(await photos.count(),2);
 await photos.evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
 assert.ok(await photos.evaluateAll(images=>images.every(img=>img.naturalWidth===512&&img.getBoundingClientRect().width<=320)));
 assert.ok(await root.evaluate(el=>el.scrollWidth===el.clientWidth&&el.scrollHeight>el.clientHeight));
 assert.equal(page.url(),origin);
 await importFile('<body>普通网页</body>');
 await root.locator('.paper-status').filter({hasText:'无法读取'}).waitFor();
 assert.equal(await letter.locator('.paper-line').textContent(),custom.line);
 assert.equal(await photos.count(),2);
 assert.deepEqual(errors,[]);
 console.log('PASS offline paper reader, chapters, photos, history, keyboard, same-tab links, local HTML and mobile layout');
}finally{
 await browser.close();
}
