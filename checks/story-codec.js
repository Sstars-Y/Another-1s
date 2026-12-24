// node checks/story-codec.js
import assert from 'node:assert/strict';
import {encodeGift,decodeGift} from '../src/gift-codec.js';

const info={to:'阿宁',from:'星星',memory:'private-memory',note:'private-draft'};
const base={
  line:'你来时，雪刚好落下。',motif:'book',scarf:'#ffe4b0',place:'lamp',
  looks:[
    {coat:'#bf303b',scarf:'#fee6c1',hair:'#582511',style:'bob',hat:'knit'},
    {coat:'#246886',scarf:'#ffe4b0',hair:'#4a220d',style:'short',hat:'beret'}
  ]
};
const defaults={site:'town',sky:'winter',snow:'normal',pins:[],ink:[],history:[],invite:'heart'};
const chapters=[
  {site:'town',sky:'winter',shot:'wide',motif:'book',text:'雪'},
  {site:'library',sky:'aurora',shot:'lamp',motif:'sea',text:' 读到这一页，正是我们见面的那天。 '},
  {site:'coast',sky:'dawn',shot:'window',motif:'star',text:'🎄'.repeat(24)}
];
const encode=custom=>encodeGift(info,custom);
const wire=raw=>JSON.parse(Buffer.from(raw,'base64url').toString('utf8'));
const pack=array=>Buffer.from(JSON.stringify(array),'utf8').toString('base64url');
const old=wire(encode({...base,...defaults}));
assert.equal(old[0],3);
for(const custom of [base,{...base,...defaults}]){
  assert.equal(encode({...custom,chapters:[]}),encode(custom));
  assert.equal(encode({...custom,chapters:undefined}),encode(custom));
  assert.ok(!Object.hasOwn(decodeGift(encode(custom)).custom,'chapters'));
}
function roundTrip(editor,expected=editor){
  const before=structuredClone(editor), raw=encode(editor);
  const result=decodeGift(raw);
  assert.ok(result,'Decode failed, length '+raw.length);
  assert.deepEqual(editor,before);
  assert.deepEqual(result.custom,expected);
  assert.deepEqual(result.info,{to:info.to,from:info.from,memory:'',note:base.line});
  assert.equal(encodeGift(result.info,result.custom),raw);
  return raw;
}
const extras=chapters.map(c=>({...c,apiKey:'private-key',photo:'private-photo',source:'private-source'}));
const small=roundTrip({...base,chapters:extras},{...base,...defaults,chapters});
const data=wire(small);
assert.doesNotMatch(JSON.stringify(data),/private-/);
assert.deepEqual(data,[4,...old.slice(1),chapters.map(({text},i)=>[220*i,text])]);
assert.ok(small.length+100<=2200);
assert.ok(small.length<pack([4,...old.slice(1),chapters.map(c=>Object.values(c))]).length);
console.log('PASS byte-identical empty chapters, private field projection, compact three-chapter link ('+small.length+' chars)');

// The wire IDs must be unique and stable even when adjacent choices change.
let index=0;
for(const site of ['town','library','coast'])
  for(const sky of ['winter','aurora','dawn'])
    for(const shot of ['wide','rail','pair','lamp','tree','bench','window'])
      for(const motif of ['book','umbrella','train','sea','coffee','flower','star']){
        const chapter={site,sky,shot,motif,text:'晚安 👨‍👩‍👦'};
        const raw=roundTrip({...base,...defaults,chapters:[chapter]});
        assert.deepEqual(wire(raw)[9],[[index++,chapter.text]]);
      }
assert.equal(index,441);
roundTrip({...base,...defaults,chapters:chapters.slice(1)});
console.log('PASS 441 choice combinations, 1–3 chapters, Unicode and 48 UTF-16 unit boundary');

let rejected=0;
function badEditor(value){
  assert.throws(()=>encode({...base,chapters:value}),TypeError);
  rejected++;
}
function badWire(array){
  assert.equal(decodeGift(pack(array)),null);
  rejected++;
}
const story=rows=>[...data.slice(0,9),rows];
for(const value of [null,'',{},3,false,[...chapters,chapters[0]],Array(1)])badEditor(value);
for(const row of [null,[],'chapter',1,{},Object.values(chapters[0])])badEditor([row]);
for(const [key,value] of Object.entries({site:'lamp',sky:'summer',shot:'book',motif:'auto'})){
  for(const candidate of [value,undefined,null,0,false,'',{},[]]){
    badEditor([{...chapters[1],[key]:candidate}]);
  }
}
for(const caption of [
  '',null,undefined,42,false,[],{},' \t','　 ','\u200b\ufeff','雪'.repeat(49),'🎄'.repeat(24)+'雪',
  ...[0,8,9,10,11,12,13,20,31,127,128,159,0x61c,0x200e,0x200f,0x2028,0x2029,
    0x202a,0x202b,0x202c,0x202d,0x202e,0x2066,0x2067,0x2068,0x2069].map(n=>'雪'+String.fromCodePoint(n)+'花')
]){
  badEditor([{...chapters[0],text:caption}]);
  badWire(story([[0,caption]]));
}
for(const rows of [
  null,{},'abc',[],[null],[{}],[chapters[0]],[[0]],[[0,'a','extra']],
  [[0,'a'],[0,'b'],[0,'c'],[0,'d']],
  ...[-1,441,1.25,1e10,'220',null,false,[],{}].map(id=>[[id,'雪']])
])badWire(story(rows));
for(const malformed of [
  data.slice(0,9),[...data,'extra'],[3,...data.slice(1)],[5,...data.slice(1)],
  [...data.slice(0,8),null,data[9]],[...data.slice(0,8),[...data[8],'extra'],data[9]]
])badWire(malformed);
console.log('PASS invalid chapters, controls, bidi overrides, version and tuple lengths ('+rejected+' cases)');

// Exercise the attachment cap with a local 1×1 JPEG padded by two JPEG
// comment segments. No file access or camera permissions are involved.
const pixel=Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAABv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AJwBIDv/2Q==','base64');
const prefix='data:image/jpeg;base64,';
const cap=3*Math.floor((140000-prefix.length)/4);
function photo(size){
  const pad=size-pixel.length;
  const comment=n=>Buffer.concat([Buffer.from([255,254,(n-2)>>8,(n-2)&255]),Buffer.alloc(n-4,65)]);
  return prefix+Buffer.concat([pixel.subarray(0,2),comment(Math.floor(pad/2)),comment(Math.ceil(pad/2)),pixel.subarray(2)]).toString('base64');
}
const maximal={
  ...base,...defaults,
  ink:Array.from({length:80},(_,i)=>[i,255-i]),
  pins:['lamp','tree','bench','window'].map(spot=>({spot,text:'雪'.repeat(120),photo:''})),
  history:Array.from({length:6},()=>({from:'月'.repeat(12),line:'风'.repeat(48)})),
  chapters:chapters.map(item=>({...item,text:'夜'.repeat(48)}))
};
const link=roundTrip(maximal);
assert.ok(link.length+100<=12000);
const large=photo(cap),oversize=photo(cap+1);
assert.equal(large.length,139999);
assert.ok(oversize.length>140000);
const full=roundTrip({...maximal,pins:maximal.pins.map(p=>({...p,photo:large}))});
assert.ok(full.length>740000&&full.length<=780000);
const corrupted=wire(full);
corrupted[8][3][3][2]=oversize;
badWire(corrupted);
assert.throws(()=>encode({...maximal,pins:[{spot:'tree',text:'',photo:oversize}]}),TypeError);
console.log('PASS 4 pins, 80 ink points, 6 replies, 3 chapters. Text '+link.length+' chars, four large photos '+full.length+' chars');

const touch=[128,180];
const response={mode:'palm',seconds:31536000,left:maximal.ink,right:maximal.ink.slice(0,61)};
const attachment={...maximal,touch,response};
const combined=roundTrip({...attachment,response:{...response,apiKey:'private-key',pressure:'private-pen'},debug:'private-address'},attachment);
assert.doesNotMatch(JSON.stringify(wire(combined)),/private-/);
assert.equal(encode({...maximal,touch:null,response:null}),link);
assert.equal(wire(combined)[0],5);
const v5=wire(combined);
const pair=v5[10];
assert.deepEqual(pair[0],touch);
assert.ok(combined.length+100<12000);
for(const mode of [null,'hug','heart','palm','wait']){
 for(const keepInk of [true,false]){
  const tiny={mode,seconds:mode?0:1,left:keepInk?response.left:[],right:keepInk?response.right:[]};
  roundTrip({...base,...defaults,response:tiny});
 }
}
roundTrip({...base,...defaults,touch});
for(const point of [null,[255,255],[0,0],[255,128],[125,-1],[120.1,129],['120',90],[],[100,100,0],{}]){
 if(point!==null)assert.throws(()=>encode({...base,touch:point}),TypeError);
 badWire([...v5.slice(0,10),[point,null]]);
}
for(const change of [{seconds:-1},{seconds:31536001},{seconds:3.5},{seconds:'1'},{mode:'other'},{mode:null,seconds:0,left:[],right:[]},{left:[]},{right:[]},{left:[[12,43]]},{left:[[1,2],[256,4]]},{right:[...maximal.ink,[1,2]]}]){
 assert.throws(()=>encode({...base,response:{...response,...change}}),TypeError);
}
for(const item of [null,[],[null],[null,null],[touch,[]],[null,[1,4,'!!!','']],[null,[11,5,'','']],[null,[0,0,'','']],[null,[1,5,pair[1][2],'']],[touch,null,'extra']]){
 badWire([...v5.slice(0,10),item]);
}
badWire([...v5.slice(0,9),null,pair]);badWire([4,...v5.slice(1)]);badWire([...v5,0]);
const v5large=roundTrip({...attachment,pins:maximal.pins.map(p=>({...p,photo:large}))});
assert.ok(v5large.length<=780000);
console.log('PASS opt-in touch and response projection, malformed rows, legacy formats and attachment maximum ('+v5large.length+' chars)');

const emptyPlot={pieces:[],snowInk:[],hanging:false};
const plot={pieces:['star','fir','lights','box','snowman','fir'].map((kind,slot)=>({slot,kind})),
 snowInk:Array.from({length:6},()=>maximal.ink),hanging:false};
const smallPlot=roundTrip({...base,...defaults,...emptyPlot,pieces:plot.pieces});
assert.equal(wire(smallPlot)[0],6);
assert.deepEqual(wire(smallPlot)[10],[null,null]);
assert.equal(encode({...attachment,...emptyPlot}),combined);
const garden=roundTrip({...attachment,...plot});
const expanded=wire(garden);
assert.deepEqual(expanded[11][0],[3,5,12,19,21,25]);
assert.ok(garden.length+100<12000);
const artwork={...attachment,...plot,hanging:true,pins:maximal.pins.map(p=>({...p,photo:large}))};
const biggest=roundTrip({...artwork,pieces:plot.pieces.map(p=>({...p,debug:'private-path'}))},artwork);
assert.ok(biggest.length<=780000);
const badLayout=data=>assert.throws(()=>encode({...attachment,...data}),TypeError);
for(const pieces of [null,'fir',{},[{}],[{slot:6,kind:'box'}],[{slot:-1,kind:'lights'}],[{slot:2,kind:'lamp'}],[{slot:0,kind:'box'},{slot:0,kind:'fir'}],Array(2),[...plot.pieces,plot.pieces[0]]])badLayout({pieces});
for(const snowInk of [null,{},[[]],[[[1,2]]],[[[45,34],[72,-1]]],[...plot.snowInk,[[4,2],[55,225]]],Array(33).fill([[0,0],[1,1]])])badLayout({snowInk});
badLayout({hanging:true});badLayout({hanging:1,pieces:plot.pieces});
for(const bad of [[[],[],0],[[0],[],1],[[0,1],[],0],[[30],[],0],[[-1],[],0],[[3.1],[],0],['234',[],0],[[],['AA'],0],[[],['!!'],1],null,[],[null,null,null],[[],[],true]]){
 badWire([...expanded.slice(0,11),bad]);
}
badWire([5,...expanded.slice(1)]);badWire(expanded.slice(0,11));badWire([...expanded,0]);
console.log('PASS v6 miniature locations, opt-in tree photo, 480 snow points and all attachments ('+biggest.length+' chars)');
