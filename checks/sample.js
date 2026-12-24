// From the project root, run node checks/sample.js after building index.html.
// Author the sample through the same controls used to create a personal gift.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { decodeGift } from '../src/gift-codec.js';
import { inkGuide } from '../src/frost.js';

const letter = {
  to:'阿梨',from:'小屿',
  memory:'那年平安夜，我们坐在海边分一袋糖炒栗子，数灯塔的光。',
  note:'桥头卖栗子的阿婆又出摊了。明晚六点，还是我去排队，你来找我？'
};
const notes = {
  lamp:'你说，等灯塔再亮一次就回去。我数到第十七次，你还牵着我的手。',
  bench:'那袋栗子里有一颗双胞胎。你掰开，挑了胖的那半颗给我。',
  window:'还记得末班车上那扇起雾的窗吗？上次是你先画的。这回换我。'
};
const choices = {site:'coast',sky:'aurora',snow:'light',place:'bridge',motif:'sea'};
const output = resolve('release','第61秒-示例来信.html');
const failures = [];
const browser = await chromium.launch({
  channel:'chrome',headless:true,
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream']
});

async function open(file,phone) {
  const page = await browser.newPage({
    viewport:phone ? {width:390,height:844} : {width:1180,height:780},
    deviceScaleFactor:1,isMobile:phone,hasTouch:phone,acceptDownloads:true
  });
  page.setDefaultTimeout(42000);
  page.on('pageerror',error => failures.push(error.message));
  page.on('console',message => { if (message.type() === 'error') failures.push(message.text()); });
  page.on('request',request => {
    if (!/^(file|data|blob):/.test(request.url())) failures.push(request.url());
  });
  await page.context().setOffline(true);
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.locator('#wind').waitFor();
  return page;
}

async function write() {
  const page = await open('index.html',false);
  const click = selector => page.locator(selector).click();
  await click('#personal');
  for (const [id,value] of Object.entries(letter)) await page.locator('#'+id).fill(value);
  await click('#dress');
  await click('[data-key=style][data-value=long]');
  await click('[data-key=hat][data-value=beret]');
  await click('[data-part="1"]');
  await click('[data-key=scarf][data-value="#ffbf49"]');
  await click('[data-part="2"]');
  for (const [key,value] of Object.entries(choices)) await click('[data-key='+key+'][data-value='+value+']');
  await click('#applyLook');
  await page.locator('#stage #world').waitFor();
  await click('#hideNotes');
  for (const [spot,text] of Object.entries(notes)) {
    await click('[data-spot='+spot+']');
    await page.locator('#ks-text').fill(text);
  }
  await click('#ks-ink');
  const sheet = await page.locator('#ks-sheet').boundingBox();
  // One continuous pointer stroke, gently offset from the printed guide.
  for (let i=0; i<inkGuide.length; i+=4) {
    const [x,y] = inkGuide[i];
    const t = i/(inkGuide.length-1);
    const dx = Math.sin(t*Math.PI)*(4.4*Math.sin(t*12)-3);
    const dy = Math.sin(t*Math.PI)*(2.7*Math.cos(t*15)-2);
    await page.mouse.move(sheet.x+sheet.width*(x+dx)/440,sheet.y+sheet.height*(y+dy)/256);
    if (!i) await page.mouse.down();
  }
  await page.mouse.up();
  await page.locator('#ks-status').filter({hasText:'已画半颗心'}).waitFor();
  await click('#ks-save');
  await click('#seal');
  await page.locator('#sharing[open]').waitFor();
  const [file] = await Promise.all([page.waitForEvent('download'),click('#saveGift')]);
  const html = await readFile(await file.path(),'utf8');
  assert.ok(!html.includes(letter.memory));
  const gift = decodeGift(html.match(/data-gift="([\w-]+)"/)?.[1]);
  assert.ok(gift);
  assert.deepEqual(gift.info,{to:letter.to,from:letter.from,memory:'',note:letter.note});
  for (const [key,value] of Object.entries(choices)) assert.equal(gift.custom[key],value);
  assert.equal(gift.custom.invite,'heart');
  assert.ok(gift.custom.ink.length>35);
  assert.deepEqual(gift.custom.pins,Object.entries(notes).map(([spot,text]) => ({spot,text,photo:''})));
  await file.saveAs(output);
  await page.context().close();
  console.log('PASS exported the sample through the editor, ink points',gift.custom.ink.length);
}

async function receive() {
  const page = await open(output,true);
  const tap = selector => page.locator(selector).tap();
  const phase = name => page.locator('body[data-phase='+name+']').waitFor();
  const capture = async name => {
    await page.waitForTimeout(700);
    await page.screenshot({path:'checks/sample-'+name+'.jpg',quality:96});
  };
  const intro = await page.locator('#intro').textContent();
  assert.ok(intro.includes(letter.to) && intro.includes(letter.from));
  await capture('home');
  await tap('#wind');
  for (const name of ['gift','wind','enter']) {
    await phase(name);
    await tap('#advance');
  }
  await phase('street');
  await page.locator('[data-pin=window]').waitFor();
  await capture('street');
  for (const [spot,text] of Object.entries(notes)) {
    await tap('[data-pin='+spot+']');
    await page.locator('#unveil[open]').waitFor();
    if (await page.locator('#unveilNow').isVisible()) await tap('#unveilNow');
    assert.equal(await page.locator('#unveil p').textContent(),text);
    await tap('#unveil .close');
  }
  await tap('#advance');
  await phase('frost');
  assert.match(await page.locator('#guide').textContent(),/右边/);
  if(process.argv.includes('--preview')){
    await tap('#advance');await phase('reply');await page.waitForTimeout(1350);
    await capture('reply');await phase('meet');await page.waitForTimeout(2900);
    await tap('[data-kind=heart]');await phase('stay');await page.waitForTimeout(2440);
    await capture('stay');await tap('#thaw');await phase('fire');await capture('midnight');
    await phase('final');await capture('final');
  }
  assert.deepEqual(failures,[]);
  console.log('PASS offline recipient, 3 notes, matching heart prompt and 390x844 screenshots');
}

try {
  await write();
  await receive();
} finally { await browser.close(); }
