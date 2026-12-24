import * as T from 'three';
import {at,group,mat,pure,mesh,ell,box,ring,cyl,star,wire,bake,shadow,shine,tex,rng,cos,sin} from './craft.js';
import {plotsFor,drawSnow,snowBed} from './layout.js';

// A small set of reusable, rigid miniatures. Each model is batched once.
// All copies share their buffers, including across undo, reply and scene changes.
const pine=mat(0x126650),spruce=mat(0x194e4d),ice=mat(0xe5f4fd),cream=mat(0xffedc7);
const red=mat(0xb82b39),wine=mat(0x7e223b),wood=mat(0x693b2a),gold=mat(0xf6bd4e,.65);
const coal=mat(0x22283a),lemon=pure(0xffed9f),teal=mat(0x1b6378);
function miniature(kind){
 const g=new T.Group();
 shadow(g,0,0,.48,.28);
 if(kind==='snowman'){
  ell(g,ice,0,.126,0,.138,.142,.128);ell(g,ice,0,.312,0,.11,.1,.107);
  for(const d of [-1,1]){
   ell(g,coal,d*.04,.33,.1,.011);
   wire(g,wood,[[d*.105,.16,0],[d*.172,.2,.012],[d*.205,.253,0]],.009,8);
   wire(g,wood,[[d*.172,.2,.012],[d*.215,.207,.02]],.008,6);
   ell(g,red,d*.066,.304,.082,.015,.008,.009);
  }
  for(let i=-2;i<=2;i++)ell(g,coal,.014*i,.272+i*i*.003,.094,.0057);
  cyl(g,mat(0xf48c36),.008,.307,.14,.002,.018,.11,12).rotation.x=1.5;
  for(const y of [.12,.174])ell(g,coal,0,y,.126,.012);
  ring(g,red,0,.233,0,.086,.027,24);
  box(g,red,.042,.171,.129,.041,.116,.017).rotation.z=.23;
  const hat=group(g,0,.383,0);hat.rotation.z=-.16;
  cyl(hat,teal,0,.007,0,.109,.114,.033,24);
  cyl(hat,teal,0,.05,0,.05,.091,.071,24);
  ell(hat,cream,0,.093,0,.032);ring(hat,gold,0,.032,0,.085,.005,24);
 }else if(kind==='fir'){
  cyl(g,wood,0,.08,0,.021,.031,.16,12);
  for(let i=0;i<4;i++){
   const r=.179-i*.03,y=.18+i*.095;
   cyl(g,i%2?spruce:pine,0,y,0,.009,r,.208,12);
   cyl(g,ice,0,y+.023,0,.004,r*.89,.197,12).rotation.y=.25;
   for(let j=0;j<5;j++){
    const a=j*.625+.24*i-1.35;
    ell(g,j%2?red:lemon,sin(a)*r*.91,y-.081,cos(a)*r*.91,.013);
   }
  }
  star(g,0,.57,0,.047);
 }else if(kind==='lights'){
  for(const d of [-1,1]){
   cyl(g,wood,.192*d,.17,0,.013,.019,.34,10);
   ell(g,gold,.192*d,.344,0,.024);
   ell(g,ice,.192*d,.36,0,.025,.012,.025);
  }
  const line=[];
  for(let i=-6;i<=6;i++){
   const x=i*.032,y=.246+.077*(i/6)**2;
   line.push([x,y,0]);
   if(i%2){ell(g,i%3?lemon:pure(0xff8062),x,y-.017,0,.018,.023,.018);shine(g,x,y-.019,.022,.133,0xffbf50,.65)}
  }
  wire(g,pine,line,.006,16);
 }else if(kind==='star'){
  cyl(g,teal,0,.156,0,.014,.022,.319,12);cyl(g,gold,0,.029,0,.042,.058,.058,12);
  star(g,0,.365,0,.118);ring(g,gold,0,.364,0,.148,.008,36).rotation.x=0;
  for(const d of [-1,1])ell(g,lemon,.148*d,.364,0,.013);
 }else{
  box(g,wine,0,.1,0,.248,.2,.226);box(g,red,0,.184,0,.263,.055,.24);
  box(g,gold,0,.108,0,.044,.216,.248);box(g,gold,0,.108,0,.272,.216,.041);
  for(const d of [-1,1]){
   const loop=ring(g,gold,d*.042,.244,0,.039,.009,14);
   loop.rotation.set(.2,.4*d,-.38*d);
  }
  ell(g,ice,-.074,.213,.073,.063,.015,.047);ell(g,gold,0,.224,0,.022);
 }
 return bake(g);
}

function ornament(tree){
 const g=group(tree,.245,1.49,.46);g.rotation.z=-.105;
 // A small, matted print on a golden thread. Keep the full original at the tree pin.
 for(const d of [-1,1])wire(g,gold,[[d*.224,.25,0],[d*.1,.47,-.056],[0,.55,-.11]],.007,10);
 box(g,gold,0,0,0,.562,.619,.025);box(g,cream,0,0,.016,.544,.599,.012);
 ell(g,red,0,.275,.043,.036);ell(g,lemon,-.01,.285,.073,.008);
 const map=tex(384,384,c=>{c.fillStyle='#e9e1c9';c.fillRect(0,0,384,384)});
 const picture=mesh(g,new T.PlaneGeometry(.488,.474),new T.MeshBasicMaterial({map}),0,.024,.025);
 const ctx=picture.material.map.image.getContext('2d');
 g.visible=false;
 let current='',generation=0;
 return src=>{
  if(current===src)return;
  current=src;g.visible=false;const request=++generation;
  if(!src)return;
  const image=new Image();image.src=src;
  return image.decode().then(()=>{
   if(request!==generation)return;
   const w=image.naturalWidth,h=image.naturalHeight,edge=Math.min(w,h);
   ctx.drawImage(image,(w-edge)/2,(h-edge)/2,edge,edge,0,0,384,384);
   map.needsUpdate=true;g.visible=true;
  }).catch(()=>{if(request===generation)g.visible=false});
 };
}

function drift(parent){
 const paper=tex(768,288,()=>{}),c=paper.image.getContext('2d');
 const bed=snowBed('tree'),g=group(parent,0,bed.y,bed.z);
 const plate=mesh(g,new T.PlaneGeometry(bed.width,bed.height),new T.MeshBasicMaterial({map:paper,transparent:true,depthWrite:false}));
 plate.rotation.x=-Math.PI/2+bed.angle;
 const bank=ell(g,ice,0,-.061,0,.703,.061,.293);
 bank.rotation.x=bed.angle;
 g.visible=false;
 let previous='';
 const ground=tex(768,288,(c,w,h)=>{
  const r=rng(197);
  c.clearRect(0,0,w,h);
  c.save();c.fillStyle='#dbeaf8';c.fillRect(0,0,w,h);
  for(let i=0;i<9300;i++){c.fillStyle=r()>.33?'#ffffff5c':'#8495c42c';c.fillRect(r()*w,r()*h,r()*2+1,2)}
  c.globalCompositeOperation='destination-in';
  for(const [x,y] of [[w,0],[0,h]]){
   const gradient=c.createLinearGradient(0,0,x,y);
   for(const [at,col] of [[0,'#fff0'],[.06,'#fff'],[.94,'#fff'],[1,'#fff0']])gradient.addColorStop(at,col);
   c.fillStyle=gradient;c.fillRect(0,0,w,h);
  }
  c.restore();
 });
 return {g,write(paths,active){
  const key=JSON.stringify(paths);
  g.visible=!!paths.length||active;
  if(key===previous||!g.visible)return;
  previous=key;c.clearRect(0,0,768,288);c.drawImage(ground.image,0,0);drawSnow(c,paths);paper.needsUpdate=true;
 }};
}
export function garden(parent,tree){
 const cache=new Map(),items=new Map();
 let hanging,snow;
 function apply({pieces=[],snowInk=[],hanging:show=false,pins=[]}={},active=false){
  for(const [slot,obj] of items)if(!pieces.some(p=>p.slot===slot&&p.kind===obj.name)){
   obj.removeFromParent();items.delete(slot);
  }
  for(const {kind,slot} of pieces){
   if(items.has(slot))continue;
   if(!cache.has(kind))cache.set(kind,miniature(kind));
   const obj=at(parent,cache.get(kind).clone(),0,.004,0);
   obj.name=kind;
   items.set(slot,obj);
  }
  if((snowInk.length||active)&&!snow)snow=drift(parent);
  snow?.write(snowInk,active);
  const src=show&&pins.find(p=>p.spot==='tree')?.photo||'';
  if(src&&!hanging)hanging=ornament(tree);
  return hanging?.(src);
 }
 function surface(place){
  if(snow)snow.g.position.y=snowBed(place).y;
  const layout=plotsFor(place);
  for(const [slot,obj] of items){
   const [x,z]=layout[slot];
   obj.position.set(x,.004,z);obj.rotation.y=-x*.18;
   obj.scale.setScalar((obj.name==='lights'?.93:1)*(place==='lamp'&&slot<3?.84:1));
  }
 }
 return {apply,surface,get front(){return items.has(2)||items.has(3)}};
}

// Pressed soles are tied to distance along each actor's real walking path.
// The same projection follows the grade of the snow bridge.
export function footprints(stage,deck,grade){
 const prints=[];
 const map=tex(80,136,c=>{
  for(const [dy,color] of [[5,'#e5f8ff'],[0,'#6f85a5'],[-2,'#92acc7']]){
   c.save();c.translate(40,dy);c.fillStyle=color;
   c.beginPath();c.ellipse(0,43,28,39,0,0,Math.PI*2);c.fill();
   c.beginPath();c.ellipse(0,100,21,19,0,0,Math.PI*2);c.fill();c.restore();
  }
 });
 const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.74});
 const sole=new T.PlaneGeometry(.079,.124);
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const shoe=mesh(stage,sole,material);
  prints.push({shoe,side,i});
 }
 return (k,place,spacing)=>{
  for(const {shoe,side,i} of prints){
   shoe.visible=k>(i+.72)/5.5;
   if(!shoe.visible)continue;
   const x=side*(spacing-i*(spacing-.211)/5),bridge=place==='bridge';
   const z=(place==='tree'?-.07:place==='lamp'?.06:0)*(1-.19*i)+(i%2?-.046:.046);
   shoe.position.set(x,(bridge?deck(x):0)+.006,z);
   shoe.rotation.set(-Math.PI/2,0,bridge?grade(x):0,'ZXY');
   shoe.rotateZ(side*1.54+(i%2?-.16:.16));
  }
 };
}
