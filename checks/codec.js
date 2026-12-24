// node checks/codec.js
// Exercise the public codec independently of the editor, renderer and browser.
import assert from 'node:assert/strict';
import {encodeGift,decodeGift} from '../src/gift-codec.js';

const info = {
  to:'星'.repeat(12), from:'🎄'.repeat(6), memory:'private-memory', note:'private-draft', key:'private-key'
};
const base = {
  line:'❄️🎄'.repeat(12), motif:'book', scarf:'#FFB249', place:'lamp',
  looks:[
    {coat:'#d53539',scarf:'#ffefcb',hair:'#753921',style:'bob',hat:'knit'},
    {coat:'#216794',scarf:'#FFB249',hair:'#42252a',style:'long',hat:'beret'}
  ]
};
const defaults = {site:'town',sky:'winter',snow:'normal',pins:[],ink:[],history:[],invite:'heart'};
const expectedInfo = {to:info.to,from:info.from,memory:'',note:base.line};
const toRaw = data => Buffer.from(JSON.stringify(data),'utf8').toString('base64url');
const fromRaw = raw => JSON.parse(Buffer.from(raw,'base64url').toString('utf8'));
const binary = values => Buffer.from(values).toString('base64url');
const version2 = [2,info.to,info.from,base.line,base.motif,base.scarf,base.place,base.looks];
const legacy = version2.slice(1,6);
assert.deepEqual(decodeGift(toRaw(legacy)),{
  info:expectedInfo,custom:{line:base.line,motif:base.motif,scarf:base.scarf}
});
assert.deepEqual(decodeGift(toRaw(version2)),{info:expectedInfo,custom:base});

function roundTrip(input,expected = input) {
  const before = structuredClone(input);
  const raw = encodeGift(info,input);
  assert.match(raw,/^[A-Za-z0-9_-]+$/);
  assert.doesNotMatch(Buffer.from(raw,'base64url').toString('utf8'),/private-/);
  const result = decodeGift(raw);
  assert.ok(result,'Gift failed to decode, encoded length ' + raw.length);
  assert.deepEqual(result,{info:expectedInfo,custom:expected});
  assert.equal(encodeGift(result.info,result.custom),raw);
  assert.deepEqual(input,before,'Encoder must not mutate editor data');
  return raw;
}
assert.equal(roundTrip(base),toRaw(version2));
const modern = roundTrip({...base,site:'town'},{...base,...defaults});
assert.deepEqual(fromRaw(modern),[3,...version2.slice(1),['town','winter','normal',[],'',[],'heart']]);
console.log('PASS legacy gift, v2, v3 defaults, Unicode limits and canonical URL encoding');

const spots = ['lamp','tree','bench','window'];
const lightweight = {
  ...base,site:'library',sky:'aurora',snow:'heavy',invite:'question',
  ink:Array.from({length:80},(_,i) => [(i*37)%256,255-i]),
  pins:spots.map(spot => ({spot,text:'雪'.repeat(120),photo:''})),
  history:Array.from({length:6},(_,i) => ({from:String(i).repeat(12),line:'夜'.repeat(48)}))
};
const compact = roundTrip({
  ...lightweight,secret:'private-token',
  looks:base.looks.map(x => ({...x,other:'private-appearance'})),
  pins:lightweight.pins.map(x => ({...x,other:'private-photo-source'})),
  history:lightweight.history.map(x => ({...x,other:'private-person'}))
},lightweight);
assert.ok(compact.length <= 12000,'Text-only gift must fit readGift hash limit');
const packed = fromRaw(compact);
assert.equal(packed[8][4].length,214);
assert.equal(packed[8][4],binary(lightweight.ink.flat()));
for (const invite of ['heart','hug','wish','question']) {
  roundTrip({...base,...defaults,invite,site:'coast',sky:'dawn',snow:'light',ink:[[255,0],[0,255]]});
}
console.log('PASS text gift, 4 pins, 80 ink points, 6 replies and privacy projection (' + compact.length + ' chars)');

// Local 1x1 JPEG. Add two legal JPEG comment segments for an image within
// one base64 quantum of the cap. No external file or personal photo is used.
const pixel = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAABv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AJwBIDv/2Q==','base64');
const prefix = 'data:image/jpeg;base64,';
function photo(bytes) {
  const a = Math.floor((bytes-pixel.length)/2);
  const comment = size => Buffer.concat([Buffer.from([255,254,(size-2)>>8,(size-2)&255]),Buffer.alloc(size-4,65)]);
  const jpeg = Buffer.concat([pixel.subarray(0,2),comment(a),comment(bytes-pixel.length-a),pixel.subarray(2)]);
  return prefix + jpeg.toString('base64');
}
const maxBytes = Math.floor((140000-prefix.length)/4)*3;
const large = photo(maxBytes);
const attachment = {
  ...lightweight,
  pins:lightweight.pins.map((pin,i) => ({...pin,text:i ? pin.text : '',photo:large}))
};
const full = roundTrip(attachment);
assert.ok(full.length>700000 && full.length<=780000);
const mixed = roundTrip({...lightweight,pins:[
  {spot:'window',text:'',photo:prefix + pixel.toString('base64')},
  {spot:'lamp',text:'平安夜🎄\n小灯还亮着。',photo:''}
]});
assert.ok(decodeGift(mixed).custom.pins[0].photo.startsWith(prefix));
console.log('PASS standalone gift with image-only and mixed pins, 4 large JPEGs (' + full.length + ' chars)');

let rejected = 0;
function reject(raw) {
  assert.equal(decodeGift(raw),null,'Malformed gift accepted: ' + String(raw).slice(0,70));
  rejected++;
}
for (const value of [
  null,0,{},[],true,'','-','%%%','AA==','AB','a'.repeat(780001),compact+'=',compact.slice(1),
  binary([0xff,0xfd]),binary([123,34]),toRaw({}),toRaw(null),toRaw([4,...packed.slice(1)]),
  toRaw([2,...packed.slice(1)]),toRaw([3,...version2.slice(1)]),toRaw([...legacy,'unsupported'])
]) reject(value);

// Mutate the serialized representation directly. Decoder checks must not
// depend on the in-page editor or on encodeGift having validated input.
function corrupt(path,variants) {
  for (const value of variants) {
    const copy = structuredClone(packed);
    const node = path.slice(0,-1).reduce((obj,key) => obj[key],copy);
    node[path.at(-1)] = value;
    reject(toRaw(copy));
  }
}
corrupt([1],[null,13,'星'.repeat(13)]);
corrupt([2],[false,'🎄'.repeat(7)]);
corrupt([3],['',' \n','字'.repeat(49),{}]);
corrupt([4],['auto','other',null]);
corrupt([5],['#fff','#12345678','123456','#zzzzzz']);
corrupt([6],['coast',null]);
corrupt([7],[null,[],[base.looks[0]],[...base.looks,base.looks[0]]]);
corrupt([7,0],[null,[],{...base.looks[0],extra:true}]);
corrupt([7,1,'coat'],['red',null]);
corrupt([7,0,'hat'],['helmet',false]);
corrupt([7,1,'style'],['bald','']);
corrupt([8],[null,{},[],packed[8].slice(1)]);
corrupt([8,0],['lamp',true]);
corrupt([8,1],['sun',null]);
corrupt([8,2],['rain',false]);
corrupt([8,3],[{},[null],[['lamp','missing photo']],Array(5).fill(['lamp','a',''])]);
corrupt([8,3,0],[['lamp','  ',''],['tree','duplicated',''],['unknown','x',''],['lamp','a'.repeat(121),'']]);
corrupt([8,3,0,2],[false,photo(maxBytes+1),'https://invalid.example/a.jpg','data:image/png;base64,AAAA',prefix+'AAAA',prefix+'/9j/',prefix+'/9j/AAAA'+('A'.repeat(96))]);
corrupt([8,4],[0,null,'invalid!',binary([0,1]),binary([0,1,2,3,4]),binary(new Uint8Array(162)),'AAAAAB','AAAAAA==']);
corrupt([8,5],[null,{},[null],[['incomplete']],Array(7).fill(['x','y'])]);
corrupt([8,5,0],[['','   '],['a'.repeat(13),'x'],['x','字'.repeat(49)],['x',42]]);
corrupt([8,6],['palm','',null]);

for (const changes of [
  {ink:[[0,1]]},{ink:[[1,2],[256,1]]},{ink:[[-1,2],[1,2]]},{ink:[[1.5,0],[1,2]]},
  {ink:[[1,2,3],[0,1]]},{ink:Array(81).fill([0,0])},{ink:[null,[0,0]]},
  {looks:[]},{line:'   '},{pins:[{spot:'lamp',text:'',photo:''}]},{history:[{from:'x',line:''}]}
]) {
  assert.throws(() => encodeGift(info,{...lightweight,...changes}),TypeError);
  rejected++;
}
console.log('PASS malformed and oversized input rejection (' + rejected + ' cases)');
