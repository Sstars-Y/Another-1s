// node checks/clues.js. No build, network, backend or model is needed.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {localClues,readClues} from '../src/clues.js';

const blank = {past:'',wish:'',keep:'',like:'',dislike:'',avoid:''};
const memory = '去年一起在图书馆看雪。小雨喜欢蓝色，也喜欢咖啡，但不喜欢大雪，讨厌粉色。下次想去看海，不要改围巾，别放玫瑰。';
const result = {
  past:'去年一起在图书馆看雪',wish:'下次想去看海',keep:'不要改围巾',
  like:'喜欢蓝色；也喜欢咖啡',dislike:'不喜欢大雪；讨厌粉色',avoid:'别放玫瑰'
};
assert.deepEqual(localClues('  '),blank);
assert.deepEqual(localClues(memory),result);
assert.deepEqual(localClues('小雨，想看海，不要改围巾'),{...blank,wish:'想看海',keep:'不要改围巾'});
assert.deepEqual(localClues('那天在下小雨，后来不想看海了'),{...blank,past:'那天在下小雨',avoid:'后来不想看海了'});
assert.equal(localClues('不太喜欢蓝色也不喜欢紫色').like,'');
assert.equal(localClues('围巾不要换，但不要出现雪人').keep,'围巾不要换');
assert.deepEqual(localClues('小雨特别喜欢蓝色不喜欢大雪想看海不要改围巾'),{
  ...blank,like:'特别喜欢蓝色',dislike:'不喜欢大雪',wish:'想看海',keep:'不要改围巾'
});
assert.deepEqual(localClues('上次想去海边，最后在车站告别'),{...blank,past:'上次想去海边；最后在车站告别'});
const reply = JSON.stringify({...blank,past:result.past,wish:result.wish,like:'喜欢蓝色'});
assert.deepEqual(readClues(reply,memory),result);
assert.deepEqual(readClues(JSON.stringify({...blank,like:'喜欢大雪',wish:'看海'}),'不喜欢大雪，不想看海'),
  {...blank,dislike:'不喜欢大雪',avoid:'不想看海'});
for (const wrong of [
  'not json','{}','[]',JSON.stringify({...blank,avoid:[]}),JSON.stringify({...blank,secret:'x'}),
  JSON.stringify({...blank,wish:'我们计划明年旅行'}),JSON.stringify({...blank,past:'去年看雪'})
]) assert.equal(readClues(wrong,memory),null);
console.log('PASS offline clues, original text, mixed preferences, names, negation and malformed output');

const browser = await chromium.launch({channel:'chrome',headless:true});
try {
  const page = await browser.newPage();
  await page.context().setOffline(true);
  const errors = [];
  page.on('request',r=>{if(!r.url().startsWith('data:'))errors.push(r.url());});
  page.on('pageerror',e=>errors.push(e.message));
  // Data URLs let the real modules run without giving the fixture a server.
  const moduleText = name => readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
  const dataURL = text => 'data:text/javascript;base64,'+Buffer.from(text).toString('base64');
  const source = moduleText('director.js').replace("'./layout.js'",JSON.stringify(dataURL(moduleText('layout.js')))).replace("'./clues.js'",JSON.stringify(dataURL(moduleText('clues.js'))));
  await page.evaluate(async ({module,memory,reply})=>{
    const {director} = await import(module);
    const audit = window.audit = {calls:[],edits:0,reply,memory,aborts:0};
    window.fetch = async (url,options)=>{
      audit.calls.push({url,body:JSON.parse(options.body),auth:options.headers.Authorization});
      if (audit.hold) await new Promise(resolve=>{
        audit.release = resolve;
        options.signal.addEventListener('abort',()=>audit.aborts++);
      });
      if (audit.fail) throw Error('private-api-detail');
      return new Response(JSON.stringify({choices:[{message:{content:audit.reply}}]}));
    };
    audit.editor = director({
      get:()=>{throw Error('Extraction read the editor draft');},
      apply:()=>audit.edits++
    });
    audit.run = async signal=>{
      try { return await audit.editor.extract(audit.memory,signal); }
      catch (error) { return {name:error.name,message:error.message}; }
    };
    const timeout = window.setTimeout;
    window.setTimeout = (f,ms,...args)=>timeout(f,audit.quick && ms===55000 ? 25 : ms,...args);
  },{module:dataURL(source),memory,reply});
  const host = () => page.evaluate(()=>audit.editor.configured());
  const set = (key,value)=>page.evaluate(([key,value])=>{document.getElementById('ai'+key).value=value;},[key,value]);
  assert.equal(await host(),'');
  await set('Model','qwen3:4b');
  await set('Base','http://unsafe.invalid/v1');
  assert.equal(await host(),'');
  await set('Base','http://127.0.0.1:11434/v1');
  await set('Key','private-api-key');
  await set('Prompt','private-conversation');
  assert.equal(await host(),'127.0.0.1:11434');
  assert.equal(await page.evaluate(()=>audit.calls.length),0);
  assert.deepEqual(await page.evaluate(()=>audit.run()),result);
  const [call] = await page.evaluate(()=>audit.calls);
  assert.equal(call.url,'http://127.0.0.1:11434/v1/chat/completions');
  assert.equal(call.auth,'Bearer private-api-key');
  assert.equal(call.body.reasoning_effort,'none');
  assert.deepEqual(call.body.response_format.json_schema.schema.required,Object.keys(blank));
  assert.equal(call.body.messages.length,2);
  assert.equal(call.body.messages[1].content,memory);
  assert.doesNotMatch(JSON.stringify(call.body),/private-/);
  await set('Base','https://model.invalid/v1');
  await set('Model','compat');
  await set('Key','');
  assert.deepEqual(await page.evaluate(()=>audit.run()),result);
  assert.equal(await page.evaluate(()=>audit.calls[1].body.reasoning_effort),undefined);
  assert.equal(await page.evaluate(()=>audit.calls.length),2);
  console.log('PASS one request per extraction, local Qwen schema and remote-compatible prompt');

  const failures = await page.evaluate(async ()=>{
    audit.reply = 'private-model-detail';
    const malformed = await audit.run();
    audit.fail = true;
    const network = await audit.run();
    audit.fail = false;
    const first = new AbortController();
    first.abort('private-cancel-detail');
    const pre = await audit.run(first.signal);
    audit.hold = true;
    const second = new AbortController();
    const waiting = audit.run(second.signal);
    while (!audit.release) await new Promise(resolve=>setTimeout(resolve,5));
    second.abort('private-cancel-detail');
    const aborted = await waiting;
    audit.release();
    audit.quick = true;
    const timeout = await audit.run();
    audit.release();
    return {malformed,network,pre,aborted,timeout};
  });
  assert.doesNotMatch(JSON.stringify(failures),/private-/);
  assert.match(failures.malformed.message,/摘录/);
  assert.match(failures.network.message,/网络/);
  assert.equal(failures.pre.name,'AbortError');
  assert.equal(failures.aborted.name,'AbortError');
  assert.equal(failures.timeout.name,'TimeoutError');
  assert.deepEqual(await page.evaluate(()=>[audit.calls.length,audit.aborts,audit.edits,document.querySelector('#aiHistory').childElementCount]),[6,2,0,0]);
  assert.deepEqual(errors,[]);
  console.log('PASS cancellation, timeout, no draft access, no dialogue history and sanitized errors');
} finally {await browser.close();}
