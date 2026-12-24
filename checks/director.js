// node checks/director.js
// Isolate the unbundled module so this works even before the next build.
// The browser context is offline. The only transport is a synthetic Response.
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: {width: 390, height: 780} });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('request', request => {
  if (!request.url().startsWith('data:')) errors.push('Unexpected request: ' + request.url());
});

async function fixture(moduleURL) {
  const {director} = await import(moduleURL);
  const initial = {
    info: {to: 'name-to', from: 'name-from', memory: 'secret-memory', note: 'secret-note'},
    design: {
      looks: [{}, {}], place: 'tree', motif: 'auto', sky: 'winter', snow: 'normal', site: 'town',
      pins: [{spot: 'lamp', text: 'private-letter', photo: 'private-photo'}],
      ink: [[0,0],[255,255]], history: [{from: 'other', line: 'private-reply'}]
    }
  };
  const audit = window.audit = {
    initial, data: structuredClone(initial), calls: [], applied: [], aborts: 0, shortTimeout: false
  };
  const nativeTimeout = window.setTimeout;
  window.setTimeout = (fn,ms,...args) => nativeTimeout(fn, audit.shortTimeout && ms === 60000 ? 50 : ms, ...args);
  window.fetch = async (url,init) => {
    audit.calls.push({
      url, auth: init.headers.Authorization, method: init.method, body: JSON.parse(init.body),
      credentials: init.credentials, redirect: init.redirect, referrer: init.referrerPolicy
    });
    // Deliver a late reply even after cancellation. It must never be applied.
    if (audit.pause) await new Promise(resolve => {
      audit.release = resolve;
      init.signal.addEventListener('abort', () => audit.aborts++);
    });
    const body = {choices: [{message: {content: audit.reply}}]};
    return new Response(JSON.stringify(body), {status: audit.code});
  };
  audit.app = director({
    get: () => audit.data,
    apply(patch) {
      audit.applied.push(structuredClone(patch));
      const {info,design} = audit.data;
      for (const [key,value] of Object.entries(patch)) {
        if (key === 'looks') {
          value.forEach((person, i) => {
            for (const [field,item] of Object.entries(person)) {
              if (item === null) delete design.looks[i][field];
              else design.looks[i][field] = item;
            }
          });
        } else if (key === 'note') info.note = value;
        else design[key] = value;
      }
    }
  });
  audit.app.open();
}

const field = name => page.locator('#ai'+name);
const click = name => field(name).click();
const status = () => field('Status').textContent();
const answer = (reply, code = 200, pause = false) => page.evaluate(options => {
  window.audit.release = null;
  Object.assign(window.audit,options);
}, {reply,code,pause});
const idle = () => field('Stop').waitFor({state:'hidden'});
async function send(request,reply,code) {
  await answer(reply,code);
  await field('Prompt').fill(request);
  await click('Send');
  await idle();
}
async function unchanged() {
  const {data,initial} = await page.evaluate(() => ({data:audit.data,initial:audit.initial}));
  assert.deepEqual(data, initial);
}

try {
  await page.context().setOffline(true);
  page.setDefaultTimeout(5000);
  await page.setContent('<!doctype html><meta name="viewport" content="width=device-width"><style>' +
    read('style.css') + read('director.css') + '</style>');
  const layout='data:text/javascript;base64,'+read('src/layout.js').toString('base64');
  const source=read('src/director.js').toString().replace("'./layout.js'",JSON.stringify(layout));
  await page.evaluate(fixture, 'data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  for (const [width,height] of [[320,564],[390,780],[1200,760]]) {
    await page.setViewportSize({width,height});
    const overflow = await page.locator('#director').evaluate(d => d.scrollWidth - d.clientWidth);
    assert.ok(overflow <= 1, 'Horizontal overflow at ' + width);
  }
  await answer('OK');
  await field('Model').fill('mock-model');
  for (const url of ['http://forbidden.invalid/v1','https://user:pw@host.invalid/v1','https://host.invalid/v1?token=a']) {
    await field('Base').fill(url);
    await click('Test');
    assert.ok(await status());
  }
  await field('Base').fill('http://127.0.0.1:1337/v1/');
  await field('Key').fill('mock-local-test');
  await page.locator('#aiIdeas button').first().click();
  assert.equal(await page.evaluate(() => audit.calls.length),0);
  await click('Test');
  await idle();
  assert.match(await status(), /连接成功/);
  await unchanged();
  console.log('PASS responsive dialog, opt-in only, endpoint validation and connection test');

  await send('海边极光，暖色大衣','{"site":"coast","sky":"aurora","place":"tree","looks":[{"coat":"#ED4B4D"},{}]}');
  await send('右边也换一下，写一句寄语','{"patch":{"looks":[{},{"scarf":"#ff0011"}],"note":"冬日快乐"}}');
  const {calls,applied} = await page.evaluate(() => ({calls:audit.calls,applied:audit.applied}));
  assert.deepEqual(applied,[
    {site:'coast',sky:'aurora',looks:[{coat:'#ed4b4d'},{}]},
    {looks:[{},{scarf:'#ff0011'}],note:'冬日快乐'}
  ]);
  assert.equal(calls.length,3);
  assert.ok(calls.every(c => c.url === 'http://127.0.0.1:1337/v1/chat/completions' && c.auth === 'Bearer mock-local-test' &&
    c.credentials === 'omit' && c.redirect === 'error' && c.referrer === 'no-referrer' &&
    c.method === 'POST' && c.body.model === 'mock-model' && c.body.stream === false));
  assert.equal(calls[0].body.messages.length,1);
  assert.deepEqual(calls[2].body.messages.map(m => m.role),['system','user','assistant','user']);
  assert.deepEqual(JSON.parse(calls[2].body.messages[2].content),applied[0]);
  assert.doesNotMatch(JSON.stringify(calls.map(c => c.body)), /secret-|private-|name-to|name-from|mock-local-test/);
  await click('Back');
  await page.evaluate(() => audit.app.open());
  await click('Undo');
  await click('Undo');
  await unchanged();
  assert.ok(await field('Undo').isDisabled());
  console.log('PASS multi-turn partial updates, private field isolation, undo after reopening');

  await click('Include');
  await send('附信设计','{"note":"<img>","site":"coast"}');
  assert.match(await status(), /寄语/);
  const shared = await page.evaluate(() => JSON.stringify(audit.calls.at(-1).body));
  assert.match(shared,/secret-memory/);
  assert.match(shared,/secret-note/);
  assert.doesNotMatch(shared,/private-|name-to|name-from|mock-local-test/);
  for (const reply of [
    '{"sky":"aurora","__proto__":{"name":2}}','{"snow":"none"}','{"looks":[{},{"hair":"red"}]}',
    '{"pieces":{"6":"fir"}}','{"pieces":{"0":"image"}}','{"pieces":{"0":"box","__proto__":"fir"}}','{"snowInk":[]}',
    '{"note":"mock-local-test"}',JSON.stringify({note:'雪'.repeat(49)}),'bad JSON','x'.repeat(262145)
  ]) {
    await send('拒绝非法修改',reply);
    assert.ok(await field('Status').evaluate(e => e.classList.contains('error')));
    assert.doesNotMatch(await status(),/mock-local-test/);
    await unchanged();
  }
  for (const code of [401,404,429,503]) {
    await send('错误响应','mock-local-test',code);
    assert.match(await status(),new RegExp(String(code)));
    assert.doesNotMatch(await status(),/mock-local-test/);
  }
  assert.equal(await page.evaluate(() => audit.applied.length),4);
  console.log('PASS optional letter context, atomic validation, response limits and HTTP error redaction');

  await page.locator('#aiSettings summary').click();
  await field('Base').fill('https://example.invalid/v1/chat/completions');
  assert.equal(await field('Key').inputValue(),'');
  assert.ok(!await field('Include').isChecked());
  for (const mode of ['stop','escape','timeout']) {
    await answer('{"sky":"aurora"}',200,true);
    await page.evaluate(short => { audit.shortTimeout = short; }, mode === 'timeout');
    await click('Send');
    await page.waitForFunction(() => !!audit.release);
    if (mode === 'stop') await click('Stop');
    if (mode === 'escape') await page.keyboard.press('Escape');
    await idle();
    if (mode === 'timeout') assert.match(await status(), /超时/);
    await page.evaluate(() => { audit.release(); });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve())));
    await unchanged();
    if (mode === 'escape') await page.evaluate(() => audit.app.open());
  }
  assert.equal(await page.evaluate(() => audit.aborts),3);
  await page.evaluate(() => { audit.shortTimeout = false; });
  await send('大雪','```json\n{"snow":"heavy"}\n```');
  assert.equal(await page.evaluate(() => audit.data.design.snow),'heavy');
  const last = await page.evaluate(() => audit.calls.at(-1));
  assert.equal(last.url,'https://example.invalid/v1/chat/completions');
  assert.equal(last.auth,undefined);
  assert.doesNotMatch(JSON.stringify(last.body),/secret-|private-|name-to|name-from|mock-local-test/);
  await click('Undo');
  await unchanged();
  assert.deepEqual(errors,[]);
  console.log('PASS endpoint switch, cancellation, Escape, timeout, late replies and recovery');
} finally {
  await browser.close();
}
