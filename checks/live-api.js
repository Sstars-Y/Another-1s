// Opt-in manual smoke test with an existing, explicitly named loopback model.
// No provider, credentials, private user data or network fallback.
import {chromium} from 'playwright-core';
import {preview} from '../preview.mjs';
import assert from 'node:assert/strict';
if(!process.argv[2])throw Error('Pass a model name from the local service on port 11434');
const {url,server}=await preview();
const base='http://127.0.0.1:11434/v1';
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
 const p=await browser.newPage({viewport:{width:1200,height:760}});
 p.on('response',async r=>{if(r.url()===base+'/chat/completions'&&r.request().method()==='POST'){
  const reply=(await r.json()).choices?.[0]?.message?.content;
  console.log('Patch',reply?.slice(0,320));
 }});
 p.on('pageerror',e=>console.log(e.message));
 await p.route('**/*',r=>r.request().url().startsWith(url)||r.request().url()===base+'/chat/completions'?r.continue():r.abort());
 await p.goto(url);
 await p.click('#personal');await p.click('#details summary');await p.click('#ask');await p.fill('#aiBase',base);await p.fill('#aiModel',process.argv[2]);
 for(const prompt of ['把地点改为图书馆，晨曦，大雪，右侧人物围巾改成酒红色。','只把雪改成小雪，其他不动。']){
  await p.fill('#aiPrompt',prompt);const t=Date.now();await p.click('#aiSend');
  await p.locator('#aiStop').waitFor({state:'hidden',timeout:65000});const status=await p.textContent('#aiStatus');
  console.log(status,Date.now()-t,await p.textContent('#aiHistory'));assert.match(status,/已应用/);
 }
 await p.click('#aiBack');await p.click('#dress');await p.click('[data-part="2"]');await p.waitForTimeout(500);
 await p.screenshot({path:'checks/local-model.jpg'});
 for(const value of ['library','light','dawn'])assert.equal(await p.getAttribute('[data-value="'+value+'"]','aria-pressed'),'true');
}finally{await browser.close();server.close()}
