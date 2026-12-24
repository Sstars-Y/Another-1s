import {chromium} from 'playwright-core';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-fake-device-for-media-stream']});
const tmp=await mkdtemp(resolve('checks','gift-'));
const main=pathToFileURL(resolve(process.argv[2]||'index.html')).href;
const small=pathToFileURL(resolve('release','第61秒-轻便版.html')).href;
const logs=[];
const fields={to:'阿冬✨',from:'小雪',memory:'第一次去海边时那把藏青色的伞',note:'那天你把伞往我这边偏了偏。今晚，换我替你挡雪。'};
async function tab(viewport={width:1152,height:720}){
 const page=await browser.newPage({viewport,acceptDownloads:true});
 await page.context().setOffline(true);
 page.on('pageerror',e=>logs.push(e.stack));
 page.on('request',r=>{if(!/^(data|file|blob):/i.test(r.url()))logs.push(r.url())});
 page.on('requestfailed',r=>logs.push(r.url()));
 page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Error creating WebGL context'))logs.push(m.text())});
 return page;
}
async function gift(page,data,id){
 await page.locator('#personal').click();
 for(const [key,value] of Object.entries(data))await page.locator('#'+key).fill(value);
 await page.click('#direct summary');
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:7500}),page.locator('#giftFile').click()]);
 const path=join(tmp,id+'.html');
 await dl.saveAs(path);
 const source=await readFile(path,'utf8');
 assert.ok(!source.includes(data.memory));
 assert.ok(!source.includes('src="hands/lens.js"'));
 assert.ok(!source.includes('src="winter.js"'));
 assert.ok(source.includes('data-gift='));
 await page.locator('#letter .close').click();
 return pathToFileURL(path).href;
}
async function open(url,data,frame){
 const p=await tab(frame?{width:1152,height:720}:{width:320,height:568});
 await p.addInitScript(()=>{
   const callbacks=[];
   window.requestAnimationFrame=f=>callbacks.push(f);
   let now;
   window.frame=t=>{now??=performance.now();callbacks.splice(0).forEach(f=>f(now+t*1000))};
 });
 await p.goto(url);
 assert.ok(await p.locator('#hands').isHidden());
 assert.ok(await p.locator('#personal').isHidden());
 assert.ok((await p.locator('#intro').textContent()).includes(data.to));
 await p.evaluate(()=>{window.frame(0);document.getElementById('auto').click();window.frame(1);window.frame(73);window.frame(75.1);window.frame(76.2)});
 assert.equal(await p.getAttribute('body','data-phase'),'fire');
 if(frame)await p.screenshot({path:'checks/name.jpg',quality:94});
 await p.evaluate(()=>{window.frame(85);window.frame(90.2)});
 assert.equal(await p.getAttribute('body','data-phase'),'final');
 assert.equal(await p.textContent('#intro'),data.note);
 assert.equal(await p.locator('#intro *').count(),0);
 assert.ok(await p.evaluate(()=>document.getElementById('intro').getBoundingClientRect().bottom<document.getElementById('download').getBoundingClientRect().top));
 await p.context().close();
}
try{
 const p=await tab({width:390,height:844});await p.goto(main);
 await p.locator('#personal').click();await p.screenshot({path:'checks/letter.jpg',quality:92});
 await p.locator('#letter .close').click();
 const url=await gift(p,fields,'gift');await p.context().close();
 await open(url,fields,true);
 const x=await tab();await x.goto(small);
 const tricky={...fields,to:'阿冬<&⚡',note:'</script><b>一路平安</b>⋆ & 圣诞快乐！一路上我们都可以慢一点。'};
 const other=await gift(x,tricky,'other');await x.context().close();
 await open(other,tricky,false);
 // Intercept the whole origin locally. No deployment or external request.
 const hosted=await browser.newPage();
 const origin='https://winter.test/';
 await hosted.route('**/*',route=>{
   const url=route.request().url();
   const name=url.startsWith(origin)?new URL(url).pathname.slice(1)||'index.html':'';
   if(['index.html','winter.js','style.css','immersive.css','director.css','keepsake.css','story.css','unveil.css','post.css','paper.css','touch.css','garden.css','hands/lens.js'].includes(name))
    return route.fulfill({path:resolve(name)});
   logs.push(url);return route.abort();
 });
 hosted.on('pageerror',err=>logs.push(err.message));
 await hosted.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text}}}));
 await hosted.goto(origin);
 await hosted.locator('#personal').click();
 await hosted.click('#direct summary');
 const links=[];
 for(const recipient of ['小冬','小雪']){
   await hosted.locator('#to').fill(recipient);
   await hosted.locator('#giftLink').click();
   const url=await hosted.evaluate(()=>window.copied);
   assert.ok(url.startsWith(origin+'#winter='));
   links.push(url);
 }
 await hosted.goto(links[0]);
 await hosted.locator('#intro').filter({hasText:'小冬'}).waitFor({timeout:9000});
 await hosted.goto(links[1]);
 await hosted.locator('#intro').filter({hasText:'小雪'}).waitFor({timeout:9000});
 await hosted.goBack();
 await hosted.locator('#intro').filter({hasText:'小冬'}).waitFor({timeout:9000});
 await hosted.context().close();
 const missing=await tab();
 await missing.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(mode,...args){return mode.startsWith('webgl')?null:get.call(this,mode,...args)};
 });
 await missing.goto(main);
 assert.ok(await missing.locator('#unavailable').isVisible());
 assert.ok(await missing.locator('#stage').isHidden());
 assert.match(await missing.textContent('#reason'),/WebGL 2/);
 await missing.context().close();
 assert.deepEqual(logs,[]);
 console.log('PASS: offline round trip, standalone gift, long mixed text, name, same-tab gift links and WebGL fallback');
}finally{
 if(logs.length)console.log(logs);
 await browser.close();await rm(tmp,{recursive:true,force:true});
}
