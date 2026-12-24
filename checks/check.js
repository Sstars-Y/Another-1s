import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
const issues=[];
const page=await browser.newPage({viewport:{width:1152,height:720},acceptDownloads:true});
page.on('pageerror',e=>{issues.push(e.stack);console.error(e.stack)});
page.on('console',m=>{if(m.type()==='error'){issues.push(m.text());console.log(m.text())}});
page.on('request',r=>{if(!/^(file|blob|data):/.test(r.url()))issues.push(r.url())});
const shot=async tag=>page.screenshot({path:'checks/'+tag+'.jpg',quality:88});
async function wait(stage){await page.waitForSelector('body[data-phase="'+stage+'"]',{timeout:24000});console.log(stage)}
const click=async id=>page.locator('#'+id).click({timeout:6000});
try{
 await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
 await wait('home');await click('personal');
 for(const [key,content] of Object.entries({to:'阿冬',from:'小雪',memory:'大学时，我们喜欢在图书馆前等彼此。蓝色围巾。',note:'后来，图书馆门口下了一场很大的雪。这一次，你我都没有迟到。'}))await page.locator('#'+key).fill(content);
 await page.click('#details summary');await click('inkEntry');await click('ks-sample');await click('ks-save');await page.locator('[data-invite=wish]').click();await click('testStory');
 await wait('gift');await page.waitForTimeout(1300);await shot('gift');
 await page.mouse.move(530,330);await page.mouse.down();await page.mouse.move(820,330,{steps:7});await page.mouse.up();
 await wait('wind');await click('advance');await wait('enter');await shot('entry');await click('advance');
 await wait('street');await page.waitForTimeout(1000);await shot('street');await click('advance');
 await wait('clock');await page.waitForTimeout(3430);await shot('clock');
 await wait('frost');await page.waitForTimeout(1350);await shot('frost');await click('advance');
 await wait('reply');await page.waitForTimeout(2710);await shot('heart');
 await wait('stars');await page.waitForTimeout(1300);await shot('stars');await click('advance');
 await wait('bloom');await page.waitForTimeout(1980);await shot('heart2');await page.waitForTimeout(3460);await shot('tree');
 await wait('meet');await page.waitForTimeout(3360);await shot('meet');
 await page.locator('[data-kind=heart]').click();await wait('stay');await page.waitForTimeout(2500);await shot('stay');await click('thaw');await wait('fire');await page.waitForTimeout(2900);await shot('fire');
 await wait('final');await page.waitForTimeout(440);await shot('final');
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),click('download')]);await dl.saveAs('checks/card.png');
 await click('again');await wait('home');
 await click('hands');await page.locator('#gesture .close').click();await click('auto');await wait('gift');await click('pause');
 const first=await page.locator('#reelTime').textContent();await page.waitForTimeout(1150);
 assert.equal(await page.locator('#reelTime').textContent(),first);await click('exit');await wait('home');
 assert.deepEqual(issues,[]);console.log('PASS');
}finally{await browser.close()}
