// Optional local smoke test. Pass the name of a model already served on loopback.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {preview} from '../preview.mjs';
const model=process.argv[2];
if(!model)throw Error('Pass a local model name');
const base='http://127.0.0.1:11434/v1';
const cases=[
 ['我们是异地恋，第一次见面是在南京的一个雨天，她喜欢蓝色，我们一直想一起去看海。已经选好的右边酒红围巾不要动。',['umbrella','train','sea']],
 ['每次都说去图书馆看书，其实我们只在门口见过一次，后来小雨陪我去海边看了日出。下次想一起回图书馆。不要出现雨伞。',['book','sea','book']],
 ['我和室友常在图书馆复习，去年毕业前没赶上末班车。她不喜欢粉色。想约她再喝次热可可，别写成表白。',['book','train','coffee']]
];
const {url,server}=await preview();
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}}),requests=[],errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(r.method()==='POST')requests.push(r.postDataJSON())});
 await p.route('**/*',r=>r.request().url().startsWith(url)||r.request().url()===base+'/chat/completions'?r.continue():r.abort());
 await p.goto(url);
 await p.click('#personal');
 await p.fill('#to','未附带姓名');await p.fill('#note','未附带寄语');
 for(const [i,[memory,motifs]] of cases.entries()){
  await p.fill('#memory',memory);await p.click('#arrange');
  if(!i){
   await p.click('#storySettings');await p.fill('#aiBase',base);await p.fill('#aiModel',model);
   assert.ok(await p.isHidden('#aiSend'));
   await p.click('#aiBack');
  }
  const start=Date.now();
  await p.click('#storyRead');
  await p.locator('#storyCancel').waitFor({state:'hidden',timeout:65000});
  console.log(i+1,await p.textContent('#storyStatus'),Date.now()-start,'ms');
  assert.match(await p.textContent('#storyStatus'),/已按原文/);
  assert.equal(requests.length,i+1);assert.deepEqual(requests[i].messages.slice(1),[{role:'user',content:memory}]);
  assert.equal(await p.inputValue('#storyNote'),'未附带寄语');
  for(const [j,motif] of motifs.entries()){
   await p.locator('#storyTabs button').nth(j).click();
   assert.equal(await p.inputValue('#storyMotif'),motif);
   console.log(motif,await p.inputValue('#storyText'));
  }
  await p.click('#storyboard .close');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();server.close()}
