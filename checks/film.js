import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
let errors=[];
page.on('pageerror',e=>{errors.push(e.stack);console.error(e.stack)});
page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text())}});
const shot=id=>page.screenshot({path:'checks/phone-'+id+'.jpg',quality:90});
try{
 await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
 await page.locator('#personal').tap();
 await page.locator('#memory').fill('我们一起听着小雨声');
 await page.locator('#seal').tap();await page.locator('#sharing .close').tap();
 await shot('home');
 const start=Date.now();await page.locator('#auto').tap();
 for(const phase of ['gift','wind','enter','street','clock','frost','reply','stars','bloom','meet','fire','return','final']){
  await page.locator('body[data-phase="'+phase+'"]').waitFor({timeout:15500});
  console.log(phase,Math.round((Date.now()-start)/1000));
  if(phase!=='final')await page.waitForTimeout(({clock:3690,reply:3100,bloom:5300,meet:3550,fire:3600,enter:3370,return:7350})[phase]||1880);
  await shot(phase);
 }
 assert.ok(Math.abs(Date.now()-start-90000)<5500);
 assert.deepEqual(errors,[]);console.log('PASS')
}finally{await browser.close()}
