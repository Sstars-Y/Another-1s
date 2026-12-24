// Local browser trip through the actual 3D studio, offline mail and a shared town.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {decodeGift} from '../src/gift-codec.js';
const dir=await mkdtemp(resolve('checks','garden-'));
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const errors=[];
let p;
const click=s=>p.locator(s).click(),phase=name=>p.waitForSelector('body[data-phase="'+name+'"]',{timeout:75000});
const shot=async n=>{await p.waitForTimeout(350);await p.screenshot({path:'checks/garden-'+n+'.jpg',quality:94})};
async function open(file,width=390,height=844,paper=false){
 if(p)await p.context().close();
 p=await browser.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600,acceptDownloads:true});
 p.setDefaultTimeout(42000);
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)});
 p.on('console',m=>{if(m.type()==='error'&&!(paper&&m.text()==='THREE.WebGLRenderer: Error creating WebGL context.'))errors.push(m.text())});
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())});
 await p.context().setOffline(true);
 await p.addInitScript(flat=>{
  if(flat){
   const original=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(t,...args){return t.startsWith('webgl')?null:original.call(this,t,...args)};
  }
  window.permits=0;window.grant=false;
  Object.defineProperty(window,'DeviceMotionEvent',{configurable:true,value:{requestPermission:async()=>{window.permits++;return window.grant?'granted':'denied'}}});
  window.motion=x=>window.dispatchEvent(Object.assign(new Event('devicemotion'),{accelerationIncludingGravity:{x,y:0,z:9.8}}));
 },paper);
 await p.goto(pathToFileURL(resolve(file)).href);
 await p.waitForSelector(paper?'.paper-sheet':'#wind');
}
async function save(name){
 const [file]=await Promise.all([p.waitForEvent('download'),click('#saveGift')]);
 const path=join(dir,name+'.html');await file.saveAs(path);
 const source=await readFile(path,'utf8'),gift=decodeGift(source.match(/data-gift="([\w-]+)"/)[1]);
 assert.ok(gift);return {path,...gift};
}
async function add(kind,slot){
 await click('[data-toy='+kind+']');await click('[data-slot="'+slot+'"]');
}
async function draw(path){
 const b=await p.locator('#snowBoundary').boundingBox();
 for(const [i,[x,y]] of path.entries()){
  await p.mouse.move(b.x+x*b.width,b.y+y*b.height,{steps:i?3:1});
  if(!i)await p.mouse.down();
 }
 await p.mouse.up();
}
const six=[[.43,.19],[.39,.2],[.34,.31],[.31,.46],[.30,.65],[.33,.77],[.39,.8],[.44,.73],[.45,.57],[.42,.48],[.36,.47],[.31,.55]];
const one=[[.54,.32],[.61,.2],[.61,.81]];
try{
 await open(process.argv[2]||'index.html',1230,775);
 await click('#personal');await p.fill('#to','阿梨');await p.fill('#from','小屿');await p.fill('#note','你写了六，我来添一。');
 await click('#details summary');await click('[data-invite=hug]');await click('#dress');
 await p.waitForSelector('#portrait canvas');
 let b=await p.locator('#portrait').boundingBox();
 await p.mouse.click(b.x+b.width*.72,b.y+b.height*.45);
 assert.equal(await p.getAttribute('#parts [aria-pressed=true]','data-part'),'1');
 await click('[data-key=coat][data-value="#177868"]');
 await p.mouse.move(b.x+b.width*.28,b.y+b.height*.49);await p.mouse.down();
 await p.mouse.move(b.x+b.width*.16,b.y+b.height*.45,{steps:4});
 const bridge=p.locator('[data-meet=bridge]');await bridge.waitFor();
 const dest=await bridge.boundingBox();
 await p.mouse.move(dest.x+dest.width*.5,dest.y+dest.height*.5,{steps:3});await shot('drag');await p.mouse.up();
 assert.equal(await p.getAttribute('[data-key=place][aria-pressed=true]','data-value'),'bridge');
 await p.waitForTimeout(330);b=await p.locator('#portrait').boundingBox();
 await p.mouse.click(b.x+b.width*.12,b.y+b.height*.1);
 assert.equal(await p.getAttribute('[data-key=sky][aria-pressed=true]','data-value'),'aurora');
 await p.mouse.click(b.x+b.width*.12,b.y+b.height*.1,{delay:590});
 assert.equal(await p.getAttribute('[data-key=snow][aria-pressed=true]','data-value'),'heavy');
 console.log('PASS actual 3D avatar picking, drag-to-bridge, sky tap and long press');
 await click('[data-part="3"]');await p.waitForTimeout(600);
 // A locally generated image of the two figures, sent through the native drop path.
 await p.locator('#portrait').evaluate(host=>{
  const data=new DataTransfer(),canvas=document.createElement('canvas');canvas.width=canvas.height=660;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#457499';ctx.fillRect(0,0,660,660);
  ctx.drawImage(document.querySelector('#portrait canvas'),0,0,660,660);
  const raw=atob(canvas.toDataURL().split(',')[1]);
  data.items.add(new File([Uint8Array.from(raw,c=>c.charCodeAt(0))],'sample.png',{type:'image/png'}));
  const b=host.getBoundingClientRect();
  for(const type of ['dragover','drop'])host.dispatchEvent(new DragEvent(type,{bubbles:true,cancelable:true,dataTransfer:data,clientX:b.x+b.width*.5,clientY:b.y+b.height*.36}));
 });
 await p.waitForSelector('#unhang');
 for(const [i,kind] of ['star','lights','snowman','box','fir'].entries())await add(kind,i);
 await add('remove',1);await click('#layoutUndo');await click('#layoutRedo');await click('#layoutUndo');
 await click('#layoutRevert');assert.equal(await p.isHidden('#unhang'),true);await click('#layoutUndo');
 await click('#writeSnow');await p.waitForSelector('#snowBoundary');await draw(six);
 await shot('six');await click('#returnSnow');await shot('placed');
 await click('#applyLook');await p.waitForSelector('#stage canvas#world');
 await click('#seal');await p.waitForSelector('#sharing[open]');await shot('share');
 const out=await save('sent');
 assert.equal(out.custom.place,'bridge');assert.equal(out.custom.sky,'aurora');assert.equal(out.custom.snow,'heavy');
 assert.equal(out.custom.looks[1].coat,'#177868');
 assert.equal(out.custom.hanging,true);assert.match(out.custom.pins[0].photo,/^data:image\/jpeg;base64,/);
 assert.equal(out.custom.pieces.length,5);assert.equal(out.custom.snowInk.length,1);
 console.log('PASS tree photo, five miniatures, undo/redo, reset and handwriting in a standalone file');
 await open(out.path);
 assert.equal(await p.evaluate(()=>window.permits),0);
 await shot('home');await click('#wind');await click('#quickOpen');await phase('street');await shot('street');
 await click('#readSnow');await shot('read');await click('#snowLetter .close');
 const motion=p.locator('#allowShake');
 assert.ok(await motion.isVisible());await motion.tap();assert.equal(await motion.getAttribute('aria-pressed'),'false');
 await p.tap('#snowFall');await p.waitForSelector('#snowFall.blowing');
 await p.evaluate(()=>{window.grant=true;document.getElementById('snowFall').classList.remove('blowing')});
 await motion.tap();assert.equal(await motion.getAttribute('aria-pressed'),'true');
 await p.evaluate(()=>{window.motion(0);window.motion(21)});
 await p.waitForSelector('#snowFall.blowing');
 await click('[data-pin=tree]');await p.waitForSelector('#unveil[open]');
 await click('#unveilNow');await p.waitForFunction(()=>document.querySelector('#unveil img')?.naturalWidth===660);
 await click('#unveil .close');await click('#advance');await phase('clock');
 assert.equal(await motion.getAttribute('aria-pressed'),'false');
 await phase('meet');await click('[data-kind=palm]');await phase('stay');await p.waitForTimeout(2100);
 await p.mouse.move(100,415);await p.mouse.down();await p.mouse.move(222,414,{steps:8});await p.mouse.up();
 await shot('stay');await click('#thaw');await phase('final');
 const [card]=await Promise.all([p.waitForEvent('download'),click('#download')]);
 await card.saveAs('checks/garden-card.png');
 console.log('PASS opt-in motion, denied permission and tap fallback, snow + tree note, angle and postcard');
 await click('#writeBack');await p.fill('#note','写好了。');await click('#scenePreview');await click('[data-part="3"]');
 await click('#unhang');await click('#studio .close');await p.waitForSelector('#stage canvas#world');
 await click('#scenePreview');await click('[data-part="3"]');assert.ok(await p.isVisible('#unhang'));
 await add('fir',5);await click('#writeSnow');await p.waitForSelector('#snowBoundary');await draw(one);await shot('together');
 await click('#returnSnow');await shot('built');await click('#applyLook');await click('#seal');
 const reply=await save('reply');
 assert.equal(reply.info.to,out.info.from);assert.equal(reply.custom.pieces.length,6);
 assert.deepEqual(reply.custom.pieces.slice(0,5),out.custom.pieces);assert.deepEqual(reply.custom.pins,out.custom.pins);
 assert.equal(reply.custom.hanging,true);assert.equal(reply.custom.snowInk.length,2);
 assert.deepEqual(reply.custom.snowInk[0],out.custom.snowInk[0]);assert.equal(reply.custom.response,undefined);
 await open(reply.path,320,568);
 await click('#wind');await click('#quickOpen');await phase('street');await shot('tiny');
 await click('#readSnow');await shot('61');await click('#snowLetter .close');
 await click('#previous');assert.match(await p.innerText('#letters'),/你写了六/);
 await open(reply.path,390,844,true);
 assert.ok(await p.isVisible('.paper-snow'));assert.match(await p.innerText('.paper-sheet'),/雪人/);
 assert.deepEqual(errors,[]);
 console.log('PASS second sender, kept original writing, extra artwork, small screen and illustrated fallback');
 await open('index.html',320,568);
 await click('#customize');await click('[data-part="3"]');await add('lights',1);
 await click('#hangPhoto');
 const image=await p.locator('#portrait #world').screenshot();
 await p.locator('#hangFile').setInputFiles({name:'snow.png',mimeType:'image/png',buffer:image});
 await p.waitForSelector('#unhang');await click('#applyLook');
 await p.waitForSelector('#stage #world');await click('#share');
 const desk=await save('studio');
 assert.equal(desk.custom.pins.length,1);assert.equal(desk.custom.pins[0].spot,'tree');
 assert.equal(desk.custom.hanging,true);assert.equal(desk.custom.pieces[0].kind,'lights');
 assert.equal(desk.custom.chapters,undefined);assert.doesNotMatch(desk.info.note,/九点五十九/);
 await click('#sharing .close');await click('#personal');await click('#details summary');await click('#hideNotes');
 await click('[data-spot=tree]');await click('#ks-remove');await click('#ks-save');
 await click('#seal');
 const removed=await save('no-photo');assert.equal(removed.custom.hanging,false);assert.deepEqual(removed.custom.pins,[]);
 assert.deepEqual(errors,[]);
 console.log('PASS 320px direct studio, tap to attach, user-only contents and complete photo removal');
}catch(e){if(p&&!p.isClosed())await shot('error');throw e}
finally{await browser.close();await rm(dir,{recursive:true,force:true})}
