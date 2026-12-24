// node checks/story-skills.js
import assert from 'node:assert/strict';
import {composeStory} from '../src/story-skills.js';
import {decodeGift,encodeGift} from '../src/gift-codec.js';
import {blankDesign,styled} from '../src/studio.js';

const empty = {past:'',wish:'',keep:'',like:'',dislike:'',avoid:''};
const longDistance = '我们是异地恋，第一次见面是在南京的一个雨天，她喜欢蓝色，我们一直想一起去看海。已经选好的右边酒红围巾不要动。';
const seaside = '每次都说去图书馆看书，其实我们只在门口见过一次，后来小雨陪我去海边看了日出。下次想一起回图书馆。不要出现雨伞。';
const reunion = '我和室友常在图书馆复习，去年毕业前没赶上末班车。她不喜欢粉色。想约她再喝次热可可，别写成表白。';
const design = {...blankDesign(),looks:[{hat:'beret'},{scarf:'#861c3c'}]};

function exercise(memory,options={}) {
  const before = structuredClone(options);
  const output = composeStory(memory,options);
  assert.deepEqual(options,before);
  assert.deepEqual(output,composeStory(memory,options));
  const {chapters,note,looks,invite} = output;
  assert.deepEqual(Object.keys(output).sort(),['chapters','invite','looks','note']);
  assert.equal(chapters.length,3);
  assert.equal(looks.length,2);
  assert.ok(note && note.length<=48);
  assert.ok(new Set(chapters.map(c=>c.text)).size===3);
  const current = options.design || blankDesign();
  const updated = {...current,looks:looks.map((suggestion,i)=>{
    for (const key of Object.keys(suggestion)) assert.ok(!(key in current.looks[i]),'manual choice overwritten');
    return {...current.looks[i],...suggestion};
  })};
  const gift = {...styled({line:note,motif:'star',scarf:'#ffbf49'},updated),chapters,invite};
  const encoded = encodeGift({to:'你',from:'我',memory},gift);
  const recovered = decodeGift(encoded);
  assert.deepEqual(recovered.custom.chapters,chapters);
  assert.equal(recovered.info.note,note);
  assert.equal(recovered.info.memory,'');
  return output;
}

for (const variant of [0,1]) {
  const a = exercise(longDistance,{design,variant});
  assert.equal(a.invite,'wish');
  assert.equal(a.chapters[0].motif,'umbrella');
  assert.match(a.chapters[0].text,/见.*雨|雨.*见/);
  assert.equal(a.chapters[2].site,'coast');
  assert.match(a.chapters[2].text,/想|等|一起/);
  assert.doesNotMatch(a.chapters.slice(0,2).map(c=>c.text).join(''),/海/);
  assert.equal(a.looks[1].scarf,undefined);
  assert.equal(a.looks[1].coat,'#337fbc');
  assert.doesNotMatch(JSON.stringify(a),/南京|不要动|蓝色/);
  const b = exercise(seaside,{variant});
  assert.deepEqual(b.chapters.map(c=>c.site),['library','coast','library']);
  assert.equal(b.chapters[1].sky,'dawn');
  assert.match(b.chapters[1].text,/日出/);
  assert.match(b.chapters[2].text,/下次/);
  assert.doesNotMatch(JSON.stringify(b),/伞|小雨|umbrella/);
  const c = exercise(reunion,{variant});
  assert.deepEqual(c.chapters.map(c=>c.motif),['book','train','coffee']);
  assert.equal(c.chapters[1].shot,'rail');
  assert.match(c.chapters[1].text,/没赶上/);
  assert.match(c.chapters[2].text,/热可可/);
  assert.equal(c.invite,'question');
  assert.match(c.note,/？/);
  assert.doesNotMatch(JSON.stringify(c),/粉色|表白|恋爱|告白|抱|牵手|#d892ae|#b53163/);
}
console.log('PASS named 小雨, distant partners, negative colour preferences and platonic invitation');

const graduation = '我们在图书馆认识，毕业后分开，下次想一起去看海。';
const good = exercise(graduation);
assert.deepEqual(good.chapters.map(c=>c.site),['library','town','coast']);
assert.equal(good.chapters[1].shot,'rail');
assert.equal(good.chapters[1].motif,'train');
assert.match(good.chapters[1].text,/毕业/);
assert.notDeepEqual(good,exercise(graduation,{variant:1}));
for (const clues of [
  {...empty,past:'下次想一起去看海',wish:'图书馆'},
  {...empty,past:'图书馆',wish:'去了海边'}, {...empty,past:'图书馆',like:'pink'},
  {...empty,like:'图书馆',hat:'none'}, {}, null
]) assert.deepEqual(exercise(graduation,{clues}),good);

// Same source, different emphasis. Resolve an unmarked invitation with a
// model cue while still disallowing an invented destination or colour.
const implicit = '我们一起去过图书馆。也许海边会更好吧。';
const without = exercise(implicit);
const hinted = exercise(implicit,{clues:{...empty,wish:'也许海边会更好吧'}});
assert.notEqual(without.chapters[2].site,'coast');
assert.equal(hinted.chapters[2].site,'coast');
assert.equal(hinted.chapters[0].site,'library');
assert.equal(hinted.invite,'wish');
assert.notDeepEqual(without,hinted);
const blocked = exercise('不想看海，不喜欢粉色。我们是异地恋，不要火车。',{
  clues:{...empty,wish:'看海',like:'喜欢粉色',past:'火车'}
});
assert.doesNotMatch(JSON.stringify(blocked),/coast|train|rail|#d892ae|看海/);
console.log('PASS grounded semantic cues, mislabel rejection and past-to-future ordering');

const wardrobe = exercise('我穿松绿色大衣，她戴酒红色围巾。');
assert.deepEqual(wardrobe.looks,[{coat:'#177868'},{scarf:'#8e243d'}]);
assert.deepEqual(exercise('她戴酒红色围巾，别改围巾。').looks,[{},{}]);
assert.deepEqual(exercise('她喜欢蓝色。',{design:{...design,looks:[{},{coat:'#ffe6bd'}]}}).looks,[{},{}]);
assert.equal(exercise(graduation,{ink:[[0,0],[255,255]]}).invite,'heart');
assert.equal(exercise(graduation,{invite:'hug'}).invite,'hug');
assert.equal(exercise('想问你一个问题。').invite,'question');
assert.equal(exercise('我和朋友最近压力很大。').invite,'question');
for (const theme of ['图书馆','下雨','海边','列车','咖啡','飘雪','到家','散步','异地','校园','朋友','','x'.repeat(350)]) {
  for (const variant of [0,1]) exercise(theme,{variant});
}
console.log('PASS manual choices, colour ownership, ink, invitation priority and v4 round trips');

assert.deepEqual(exercise('我穿蓝色大衣她戴红围巾').looks,[{coat:'#337fbc'},{scarf:'#d53539'}]);
assert.equal(exercise('高三那年，我们约好毕业后去海边。').chapters[2].site,'coast');
assert.match(exercise('她喜欢热可可。').chapters[2].text,/热可可/);
