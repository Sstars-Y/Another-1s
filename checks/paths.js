// End-to-end input regression. Run "node checks/paths.js [index.html]" from
// the project root. Drives Chromium's actual pointer events on the built page.
// No production state is accessed or changed by the test clock.
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const target = pathToFileURL(resolve(process.argv[2] || 'index.html')).href;
const browser = await chromium.launch({
  channel:'chrome', headless:true,
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream']
});
const issues=[];
const line = (a,b,n) => Array.from({length:n+1},(_,i)=>a.map((x,k)=>x+(b[k]-x)*i/n));

// Draw by hand in the left lobe of the window, independently of the app's
// guide code. The slight offsets from the dashed outline are intentional.
function heartPath(w,h) {
  const r=Math.min(.27*w,.214*h);
  const path=[[0,-.46],[-.14,-.65],[-.32,-.76],[-.52,-.81],[-.7,-.78],[-.87,-.67],[-.98,-.49],
    [-1,-.31],[-.97,-.13],[-.9,.03],[-.78,.19],[-.61,.34],[-.45,.47],[-.27,.62],[-.13,.76],[0,.91]];
  return path.map(([x,y])=>[.5+x*r/w,.44+y*r/h]);
}

async function exercise(mode) {
  const touch=mode==='touch', hand=mode==='hand';
  const width=touch?390:960, height=touch?756:600;
  const page=await browser.newPage({
    viewport:{width,height}, hasTouch:touch, isMobile:touch, deviceScaleFactor:.7
  });
  const ctx=page.context();
  await ctx.setOffline(true);
  const session=touch?await ctx.newCDPSession(page):null;
  page.on('request',r=>{if(!/^(data|blob|file):/.test(r.url()))issues.push('Network: '+r.url())});
  page.on('requestfailed',r=>issues.push('Missing asset: '+r.url()));
  page.on('pageerror',err=>issues.push(err.stack));
  page.on('console',msg=>{if(msg.type()==='error')issues.push(msg.text())});
  await page.addInitScript(()=>{
    let now=0, id=0, pending=new Map();
    const nativeFrame=window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame=fn=>{pending.set(++id,fn);return id};
    window.cancelAnimationFrame=key=>pending.delete(key);
    window.__step=(ms=155)=>{
      now=(now||performance.now())+ms;
      const callbacks=[...pending.values()];
      pending.clear();
      for(const cb of callbacks)cb(now);
      return document.body.dataset.phase;
    };
    window.__inputAudit={advance:[],moves:[],camera:0,choices:[]};
    // Keep the real compositor clock separate from our frozen story clock.
    window.__choicePaint=()=>new Promise(resolve=>{
      nativeFrame(()=>nativeFrame(()=>resolve()));
    });
    // Chromium is also launched with fake devices. No real camera or
    // microphone can be requested, even if the test unexpectedly changes.
    Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
      window.__inputAudit.camera++;
      throw new DOMException('Camera denied by input test','NotAllowedError');
    }});
    document.addEventListener('click',e=>{
      if(e.target.closest('#advance'))window.__inputAudit.advance.push(document.body.dataset.phase);
      const b=e.target.closest('#choices [data-kind]');
      if(b)window.__inputAudit.choices.push({
        kind:b.dataset.kind,phase:document.body.dataset.phase,trusted:e.isTrusted
      });
    },true);
    document.addEventListener('pointermove',e=>{
      if(e.buttons && e.isTrusted)window.__inputAudit.moves.push([document.body.dataset.phase,e.pointerType]);
    },true);
  });
  const phase=()=>page.evaluate(()=>document.body.dataset.phase);
  const step=(n=1,ms=155)=>page.evaluate(([n,ms])=>{
    while(n-->0)window.__step(ms);
    return document.body.dataset.phase;
  },[n,ms]);
  async function check(expected){
    const state=await page.evaluate(()=>[document.body.dataset.phase,document.querySelector('#track div').style.width]);
    assert.equal(state[0],expected,mode+' expected '+expected+', got '+state.join(' '));
    assert.deepEqual(issues,[]);
    process.stdout.write(' '+expected);
  }
  async function waitFor(next,maxFrames) {
    const found=await page.evaluate(([next,n])=>{
      while(n-- > 0 && document.body.dataset.phase!==next)window.__step();
      return document.body.dataset.phase;
    },[next,maxFrames]);
    assert.equal(found,next,mode+' timed out at '+found+', expected '+next);
    await check(next);
  }
  async function button(selector) {
    const box=await page.locator(selector).boundingBox();
    assert.ok(box && box.width>0 && box.height>0,'Missing button '+selector);
    const x=box.x+box.width/2,y=box.y+box.height/2;
    if(touch)await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
  }
  async function drag(points) {
    for (let i=0; i<points.length; i++) {
      const [a,b]=points[i], x=Math.round(a*width), y=Math.round(b*height);
      if(touch) {
        await session.send('Input.dispatchTouchEvent',{
          type:i?'touchMove':'touchStart', touchPoints:[{x,y,id:1}]
        });
      } else {
        await page.mouse.move(x,y);
        if(!i)await page.mouse.down();
      }
      if(i%3===1)await step(1,28);
    }
    if(touch)await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    else await page.mouse.up();
    await step();
  }
  try {
    process.stdout.write('\n'+mode);
    await page.goto(target);
    await step();
    await check('home');
    if(hand) {
      // Inject only the public camera adapter. Gesture interpretation and
      // lifecycle handling stay in the application under test.
      await page.evaluate(()=>{
        window.HandLens={
          async start(cb){window.__deliver=cb},
          stop(){window.__deliver=null}
        };
      });
      await button('#hands'); await button('#enable');
      assert.equal(await page.locator('#hands').getAttribute('aria-pressed'),'true');
      const motions=frames=>page.evaluate(frames=>{
        for (const frame of frames){
          const [x,y,angle=0,pose='pinch',second]=frame;
          const hand={x,y,angle,pinch:pose==='pinch',open:pose==='open'};
          const hands=pose==='lost'?[]:second==null?[hand]:[hand,{...hand,x:second}];
          window.__deliver({...hand,hands,present:hands.length>0,heart:false});
          window.__step(121);
        }
      },frames);
      await motions(Array(6).fill([.5,.5]));
      await check('gift');
      await motions([[.54,.5],[.72,.5]]);
      await check('wind');
      await motions([[.72,.5,.01],[.72,.5,.22],[.72,.5,0,'lost']]);
      const before=await page.locator('#track div').evaluate(el=>el.style.width);
      await motions(Array(6).fill([.72,.5,0,'lost']));
      assert.equal(await page.locator('#track div').evaluate(el=>el.style.width),before,'A missing hand kept winding');
      await motions([[.72,.5,.22],[.72,.5,1.2],[.72,.5,2.2],[.72,.5,3.1]]);
      await check('enter');
      await motions(Array(7).fill([.66,.5,0,'open']));
      await check('street');
      for(const expected of ['01 / 03','02 / 03','03 / 03']){
        assert.equal(await page.textContent('#chapterIndex'),expected);
        await motions(Array(12).fill([.23,.44,0,'open',.77]));
        await check('street');
        await motions([[.48,.44,0,'open']]);
      }
      assert.equal(await page.isVisible('#chapterCaption'),false);
      await motions(Array(9).fill([.23,.44,0,'open',.77]));
      await check('clock');
      await button('#hands');
      assert.equal(await page.locator('#hands').getAttribute('aria-pressed'),'false');
      assert.equal(await page.evaluate(()=>window.__deliver),null);
      await button('#reset');
      await check('home');
    } else {
      if(touch) {
        await button('#hands'); await button('#enable');
        assert.equal(await page.locator('#hands').getAttribute('aria-pressed'),'false','Camera permission fallback');
        assert.match(await page.locator('#tip').textContent(),/相机|摄像头/);
      }
      await button('#wind'); await step(5); await check('gift');
      await drag(line([.5,.44],[.77,.44],9)); await check('wind');
      const radius=Math.min(width,height)*.166;
      await drag(Array.from({length:25},(_,i)=>[
        .61+radius*Math.cos(i*Math.PI/12)/width,.48+radius*Math.sin(i*Math.PI/12)/height
      ]));
      await check('enter');
      await drag(line([.5,.64],[.5,.26],10)); await check('street');
      await drag(line([.33,.46],[.67,.45],10)); await check('street');
      assert.equal(await page.isVisible('#chapterCaption'),true);
      await button('#chapterSkip');await step();
      assert.equal(await page.isVisible('#chapterCaption'),false);
      assert.equal(await page.locator('[data-pin]').count(),3);
      if(!touch){
        await drag(Array.from({length:33},(_,i)=>{
          const a=i*Math.PI/16;
          return [.5+.14*Math.sin(a)**3,.62-.009*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))];
        }));
        await step(9);
        await page.screenshot({path:'checks/roses.jpg',quality:90,scale:'css'});
      }
      if(!touch||process.argv.includes('--full-touch')) {
        await button('#advance'); await check('clock');
        await step(19); assert.equal(await page.locator('#snowclock').textContent(),'23:59:60');
        await waitFor('frost',25); await step(6);
        await drag(line([.22,.62],[.21,.65],3)); await check('frost');
        await drag(heartPath(width,height)); await check('reply');
        await waitFor('stars',32); await step(3);
        await drag([[.5,.46],[.5,.47]]); await check('stars');
        await drag(line([.25,.45],[.5,.45],14)); await check('bloom');
        await waitFor('meet',51); await step(3);
        const choice=touch?'palm':'hug';
        // Chromium can enqueue a compatibility click *after* touchEnd. Give
        // the newly visible controls one real paint, then wait for that one
        // trusted click without advancing the story or allowing auto-selection.
        if(touch)await page.evaluate(()=>window.__choicePaint());
        const pick='[data-kind='+choice+']';
        const hit=await page.locator(pick).evaluate(el=>{
          const b=el.getBoundingClientRect();
          return document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.closest('[data-kind]')?.dataset.kind;
        });
        assert.equal(hit,choice,'Choice is obstructed');
        await button(pick);
        const immediate=await phase();
        await page.waitForFunction(()=>window.__inputAudit.choices.length>0,null,{polling:20,timeout:3000});
        assert.deepEqual(await page.evaluate(()=>window.__inputAudit.choices),[
          {kind:choice,phase:'meet',trusted:true}
        ]);
        process.stdout.write(' '+choice+'(immediate='+immediate+')');
        await check('stay');await step(18);await page.screenshot({path:'checks/stay-'+mode+'.jpg',quality:95});await button('#thaw');await check('fire');
        await step(10);
        assert.ok(await page.locator('#controls').isHidden(),'Controls cover the reunion');
        if(mode==='mouse'){
          await step(10,145); // 10 * 155 + 10 * 145 = 3000 ms after the choice
          await page.screenshot({path:'checks/hug.jpg',type:'jpeg',quality:94,scale:'css'});
        }
        await waitFor('return',46); await waitFor('final',45);
        assert.equal(await page.textContent('#intro'),touch?'再走一圈吧。手别松。':'等一下，再抱一会儿。');
        await button('#again'); await check('home');
      } else {
        await button('#reset'); await check('home');
      }
    }
    const {moves,advance,camera}=await page.evaluate(()=>window.__inputAudit);
    process.stdout.write(' ['+moves.length+' trusted moves, '+advance.length+' street wait, '+camera+' mock camera request]');
    assert.equal(camera,touch?1:0);
    const full=!hand && (!touch||process.argv.includes('--full-touch'));
    assert.deepEqual(advance,full?['street']:[],'Unexpected use of assist button');
    if(!hand)for(const name of ['gift','wind','enter','street',...(full?['frost','stars']:[])]) {
      assert.ok(moves.filter(([state,type])=>state===name&&type===mode).length>=3,'Missing trusted '+mode+' events at '+name);
    }
    assert.deepEqual(issues,[]);
  } finally {
    await ctx.close();
  }
}

try {
  await exercise('mouse');
  await exercise('touch');
  await exercise('hand');
  console.log('\nPASS. Offline mouse, touch, camera denial and simulated hand paths.');
} finally {
  if(issues.length)console.error(issues);
  await browser.close();
}
