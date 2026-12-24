import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']});
try{
 const page=await browser.newPage({viewport:{width:Number(process.argv[2])||1440,height:Number(process.argv[3])||900}});
 page.on('console',m=>console.log(m.text()));page.on('pageerror',e=>console.log(e.stack));
 await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
 await page.waitForTimeout(1000);
 await page.screenshot({path:'checks/desktop.jpg',quality:92});
 if(!process.argv[2]){
 await page.setViewportSize({width:390,height:844});await page.reload();await page.waitForTimeout(550);
 await page.screenshot({path:'checks/mobile.jpg',quality:93});
 }
}finally{await browser.close()}
