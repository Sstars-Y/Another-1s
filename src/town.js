import {garden,footprints} from './garden.js';
import * as T from 'three';
import {cottage} from './village.js';
import {memento} from './memento.js';
import {panorama,firmament} from './horizon.js';
import {campus,headland,platform,windowRobin} from './landmarks.js';
import {river} from './river.js';
import {train} from './train.js';
import {lantern} from './lantern.js';
import {person,embrace} from './people.js';
import {at,mat,pure,ell,group,ring,wire,box,mesh,cyl,shadow,star,shine,bake,tau,cos,sin,mix,clamp,ease,rng} from './craft.js';

const ice=mat(0xdbecff),white=mat(0xf7faff),wood=mat(0x64312b),brass=mat(0xe99d35,.65),fir=[mat(0x095746),mat(0x0f413b),mat(0x136756)],cherry=mat(0xbf0d27,.47),lemon=pure(0xfff1ae);
function evergreen(p,h,festive,random,glows){
 const g=group(p);g.scale.setScalar(h);
 cyl(g,wood,0,.09,0,.036,.045,.18,9);
 const n=festive?8:5;
 // Each bough has its own scalloped silhouette and an overhanging cap of snow.
 for(let k=0;k<n;k++){
  const step=k/n, height=.1+.795*step, width=(festive?.316:.25)*(1-step*.82);
  const tall=(1.67-step*.34)*.8/n;
  const offset=random()*tau, teeth=festive?17:9, N=teeth*4;
  const skirt=(snow)=>{
   const verts=[],indices=[];
   for(let j=0;j<5;j++)for(let i=0;i<=N;i++){
    const a=i/N*tau+offset, extra=cos(a*teeth+offset*.357);
    const f=.05*sin(5*a+offset)+.054*extra+.032*cos(9*a);
    const radius=width*([.18,.91,1,.7,.01][j]+(j>0&&j<4?f:0))*(snow?(festive?.866:1.018):1);
    const dip=.012*sin(a*4+offset)+.008*extra;
    const layer=[.02,0,.13,.38,1][j];
    const y=height+layer*tall+(j<4?dip:0)+(snow?(.014+(festive?.018:0)+.005*sin(a*6)):0);
    verts.push(sin(a)*radius,y,cos(a)*radius);
    if(j>0&&i>0){const b=j*(N+1)+i;indices.push(b-N-2,b-N-1,b,b-N-2,b,b-1)}
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();mesh(g,geo,snow?white:fir[k%3]);
  }
  skirt(false);skirt(true);
  if(!festive)continue;
  const bulbs=Math.round(width*117)+5;
  const pos=a=>{const r=width*1.012;return [sin(a)*r,height+.025+.022*cos(4*a+.6*k),cos(a)*r]};
  const path=[];for(let i=0;i<=60;i++)path.push(pos(i*tau/60));wire(g,brass,path,.0025,75);
  for(let j=0;j<bulbs;j++){
   const a=j*tau/bulbs+k*.28,[x,y,z]=pos(a);
   ell(g,lemon,x,y,z,.0054+random()*.002);
   if(z>-.01){
    const flare=shine(g,x,y,z+.005,.054+random()*.026,j%4?0xffaf37:0xffd98c,.98);glows.push(flare);
   }
   if(j%3===0){
    const r=.012+.006*random(), color=(k+j)%4===0?brass:cherry;
    ell(g,color,x,y-.018,z,r,r*1.08,r);
    if(z>0)ell(g,pure(0xffead1),x-r*.36,y-.014,z+r*.86,.0025)
   }
  }
 }
 if(festive){star(g,0,1.037,0,.073);glows.push(g.children.at(-1),shine(g,0,1.036,.12,.36,0xffb536,.74))}
 return g;
}
function present(g,x,z,h,color){
 const b=group(g,x,0,z);b.rotation.y=x*.79;
 box(b,color,0,h*.5,0,h*1.13,h,h);box(b,color,0,h*.91,0,h*1.21,h*.24,h*1.085);
 for(const k of [-1,1]){let a=ring(b,brass,k*h*.117,h*1.14,0,h*.114,h*.023,12);a.rotation.x=.37;a.rotation.z=.45*k}
 box(b,brass,0,h*.52,0,h*.16,h*1.05,h*1.105);box(b,brass,0,h*.52,0,h*1.225,h*1.05,h*.16);
}

const meetings={
 tree:{x:0,y:0,z:1.17,yaw:0},
 bridge:{x:0,y:.205,z:1.47,yaw:0},
 lamp:{x:-.48,y:0,z:1.47,yaw:-.22}
};
const deck=x=>-.193*ease((Math.abs(x)-.21)/.71);
const grade=x=>Math.atan2(deck(x+.002)-deck(x-.002),.004);

// Heights are local to the crest of the bridge. A level middle gives both
// pairs of boots a common footing for the hand-holding and hugging poses.
function footbridge(parent){
 const g=group(parent),oak=mat(0x93543a),red=mat(0x952e29),dark=mat(0x502332);
 const random=rng(164),water=mat(0x639eba,.26,.28),frost=mat(0xa3d4eb,.1);
 const level=-meetings.bridge.y;
 ell(g,water,0,level+.001,.067,.503,.011,.622);
 ell(g,frost,-.021,level+.001,.1,.466,.012,.535);
 for(let j=0;j<20;j++){
  const x=(random()-.5)*.62,z=.27+random()*.27;
  ell(g,j%3?ice:water,x,level+.012,z,.024+random()*.046,.002,.005+random()*.004);
 }
 for(const d of [-1,1]){
  for(let j=0;j<8;j++){
   const x=d*(.46-.04*j+.024*random()),z=.28+.052*j;
   ell(g,j%2?white:ice,x,level+.012,z,.11,.025+.032*random(),.071);
  }
  for(let j=0;j<3;j++){
   box(g,j===1?mat(0x65778a):mat(0x8392a5),d*.54,level+.016+.034*j,0,
    .19-.017*j,.033,.493-.023*j);
  }
 }
 for(let j=-15;j<=15;j++){
  const x=j*.059,y=deck(x),angle=grade(x);
  box(g,j%3?oak:wood,x,y-.022,0,.064,.031,.467).rotation.z=angle;
 }
 // A continuous snow layer avoids seams between the inclined boards.
 const snowCap=new T.BufferGeometry(),surface=[],indices=[];
 for(let i=0;i<=60;i++){
  const x=(i-30)*.0304,n=i*2;
  surface.push(x,deck(x),-.22,x,deck(x),.22);
  if(i<60)indices.push(n,n+1,n+2,n+2,n+1,n+3);
 }
 snowCap.setAttribute('position',new T.Float32BufferAttribute(surface,3));
 snowCap.setIndex(indices);snowCap.computeVertexNormals();mesh(g,snowCap,ice);
 for(const d of [-1,1]){
  // The low front fascia frames the couple without a rail across their legs.
  const z=d*.224;
  const arc=(material,dy,r,offset=0)=>{
   const path=Array.from({length:29},(_,i)=>{
    const x=(i-14)*.063;
    return [x,deck(x)+dy,z+d*offset]
   });
   wire(g,material,path,r,44);
  };
  arc(red,-.049,.034);
  arc(brass,-.043,.006,.033);
  arc(white,-.01,.016,.013);
  for(const side of [-1,1]){
   const first=d>0?.43:.23;
   const line=(material,dy,r,bulbs=false)=>{
    const path=[];
    for(let j=0;j<=16;j++){
     const x=side*mix(first,.84,j/16);
     const y=deck(x)+dy-(bulbs?.038*Math.abs(sin(j*tau/16)):0);
     path.push([x,y,z]);
     if(bulbs&&j%2)ell(g,lemon,x,y-.009,z+.01,.011);
    }
    wire(g,material,path,r,24);
   };
   const h=d>0?.113:.169;
   line(red,h,.016);line(white,h+.013,.01);
   line(brass,h-.021,.004,true);
   for(let i=0;i<=4;i++){
    const x=side*mix(first,.84,i/4),y=deck(x);
    const r=i%2?.009:.018;
    box(g,i%2?wood:red,x,y+h*.5,z,r*2,h+.024,r*2);
    if(i%2)continue;
    cyl(g,brass,x,y+h+.018,z,.028,.026,.013,10);
    ell(g,white,x,y+h+.026,z,.029,.014,.029);
    if(i===0&&d>0){
     cyl(g,lemon,x,y+h+.067,z,.031,.025,.078,8);
     cyl(g,brass,x,y+h+.108,z,.038,.041,.011,8);
     cyl(g,white,x,y+h+.129,z,.006,.044,.034,8);
     ell(g,brass,x,y+h+.148,z,.008);
     shine(g,x,y+h+.064,z+.035,.241,0xffb030,.8);
    }
   }
  }
 }
 // A shallow shelf between the rear posts holds the keepsake.
 for(const x of [-.15,.15])box(g,dark,x,.035,-.24,.035,.105,.056);
 box(g,red,0,.082,-.298,.47,.043,.235);
 box(g,brass,0,.1,-.298,.47,.009,.237);
 box(g,white,0,.111,-.298,.468,.014,.232);
 return bake(g);
}

function parkBench(parent){
 const g=group(parent),iron=mat(0x203c3b,.48),oak=mat(0x995338);
 // Brass scrollwork, stained slats and a shallow drift on the back rail.
 for(const d of [-1,1]){
  const x=d*.325;
  wire(g,iron,[[x,0,-.145],[x,.093,-.216],[x,.097,-.338],[x,0,-.394]],.017,14);
  wire(g,iron,[[x,.107,-.348],[x,.135,-.202],[x,.186,-.193],[x,.2,-.305],
   [x,.19,-.369],[x,.319,-.413]],.011,18);
  ell(g,brass,x,.316,-.413,.018);
  ell(g,white,x,.327,-.413,.016,.009,.016);
  for(let i=0;i<4;i++)ell(g,brass,x,.163+i*.041,-.344-i*.013,.009);
  ell(g,ice,x,.004,-.33,.126,.035,.147);
 }
 for(let i=0;i<4;i++){
  box(g,oak,0,.112,-.195-.048*i,.774,.027,.045);
  box(g,i%2?oak:wood,0,.163+.041*i,-.367-.013*i,.744,.037,.022).rotation.x=-.305;
 }
 box(g,wood,0,.309,-.411,.79,.031,.049);
 ell(g,white,.004,.33,-.414,.407,.023,.043);
 ell(g,white,.269,.124,-.283,.127,.02,.106);
 const garland=[];
 for(let i=0;i<=20;i++){
  const x=(i-10)*.036,y=.307-.048*Math.abs(sin(i*tau/20));
  garland.push([x,y,-.373]);
  if(i%2)ell(g,lemon,x,y-.008,-.364,.01);
 }
 wire(g,fir[0],garland,.011,30);
 shadow(g,0,-.275,1.14,.586);
 return bake(g);
}

export function village(scene){
 const root=group(scene), buildings=group(root),forest=group(root),decoration=group(root),terrain=group(root),random=rng(1225),glows=[];
 const cottages=group(root),treeBase=group(root);
 const disk=cyl(terrain,ice,0,-.08,0,2.675,2.59,.16,128);
 ring(terrain,white,0,-.05,0,2.613,.073,120);
 for(let i=0;i<68;i++){
  const a=random()*tau,r=2.46+random()*.14;
  ell(terrain,ice,sin(a)*r,-.011,cos(a)*r,.112,.021+random()*.036,.113)
 }
 const tower=at(buildings,cottage('tower'),-1.39,0,-.77);tower.rotation.y=.27;tower.scale.setScalar(1.105);
 const dialCenter=tower.localToWorld(new T.Vector3(0,1.324,.41));
 const homes=[[-1.75,.16,.69,.35],[-1.78,-1.08,.51,.68],[-.42,-1.7,.87,-.13],[1.21,-1.24,.95,-.41],[1.75,-.32,.87,-.24],[1.51,.54,.70,-.38],[-1.29,.8,.52,.37]];
 for(const [i,[x,z,h,a]] of homes.entries()){
  const hse=at(cottages,cottage(['cranberry','ginger','teal'][i%3],i+2),x,0,z);hse.rotation.y=a;hse.scale.setScalar(h);
  shadow(cottages,x,z,1.8*h,1.42*h);
  glows.push(shine(cottages,x+.52*h*sin(a),.49*h,z+.52*h*cos(a),.94*h,0xff9a30,.46))
 }
 for(const [x,z,h] of [[-2.13,-.34,1.22],[-2,.63,.94],[-.9,-1.3,1.85],[.61,-1.69,1.73],[1.56,-1.25,2.08],[2.03,-.82,1.23],[1.91,.34,.99],[1.78,.58,.59],[-1.74,1,.63],[1.54,1.11,.67],[2.08,-.01,1.58],[-2.04,-.81,1.14],[.91,-.19,1.2]]){
  const pine=evergreen(forest,h,false,random,glows);pine.position.set(x,0,z);shadow(forest,x,z,h*.72,h*.69);
 }
 const firstTreeLight=glows.length;
 const tree=evergreen(decoration,3.3,true,random,glows);tree.position.set(.02,0,-.373);
 const afterTree=glows.length;
 shadow(treeBase,0,-.34,2.8,2.4);
 for(let i=0;i<13;i++){
  const a=random()*tau,r=1+random()*.14;
  present(decoration,r*sin(a),-.37+cos(a)*r,random()*.16+.12,[cherry,brass,mat(0x2b5671),mat(0xb12322)][i%4])
 }
 const posts=[];
 let streetLamp,streetShadow;
 for(const [x,z,s] of [[-1.14,1.36,.84],[1.17,1.36,.84],[-1,.18,.64],[1.22,-.07,.67]]){
  const movable=!posts.length;
  const fixed=posts.length>1?cottages:buildings;
  const model=at(movable?root:fixed,lantern(),x,0,z);model.scale.setScalar(s);
  const glow=shine(movable?root:fixed,x,.783*s,z+.08,.74*s,0xffa927,.99);
  glows.push(glow);posts.push(glow);
  const shade=shadow(movable?root:fixed,x,z,s*.48,s*.43);
  if(movable){streetLamp=bake(model);streetShadow=shade}
 }
 const lampGlass=streetLamp.children.find(m=>m.userData.paint==='glow').material;
 const streetSeat=parkBench(root);
 streetSeat.position.set(.032,0,1.003);streetSeat.rotation.y=-.117;
 let bridgeBay;
 const road=group(root);
 for(let i=0;i<90;i++){
  const a=tau*i/90;box(road,wood,2.333*sin(a),.011,2.333*cos(a),.056,.021,.235).rotation.y=a
 }
 for(const r of [2.26,2.4])ring(road,brass,0,.029,0,r,.015,160);
 const patch=garden(root,treeBase);
 const engine=bake(train());at(root,engine,0,0,0);engine.scale.setScalar(.76);
 shine(engine,.475,.325,0,.5,0xffc24b,.95);
 let place='tree';
 const stage=group(root,0,0,meetings.tree.z);
 const crew=[-1,1].map((side,i)=>{
  const actor=at(stage,person(side),0,0,0);actor.scale.setScalar([.654,.697][i]);
  const shadowObj=shadow(stage,0,0,.47,.28);
  return {actor,shadowObj,side,lookKey:''}
 });
 const railLight=at(stage,new T.PointLight(0xff9932,1,2.8,2),0,1.33,.18);
 const sun=at(root,new T.PointLight(0xffc16c,2.4,4.5,2),.5,2.5,1.24);
 const blue=new T.HemisphereLight(0xcde6ff,0x839bc3,.94);root.add(blue);
 const key=at(root,new T.DirectionalLight(0xffdfb1,1.24),-3,6,5);
 const rim=at(root,new T.DirectionalLight(0x94caff,2.6),2,4,-3);
 at(root,new T.DirectionalLight(0xffb653,.77),4,1,3);
 for(const g of [terrain,buildings,cottages,forest,decoration,road])bake(g);
 treeBase.add(decoration);
 const glazing=buildings.children.find(m=>m.userData.paint==='glow').material;
 const cottageGlass=cottages.children.find(m=>m.userData.paint==='glow').material;
 const morning={value:1};
 // The cottages share one draw call. Wake their windows from west to east.
 glazing.onBeforeCompile=shader=>{
  shader.uniforms.wake=morning;
  shader.vertexShader='uniform float wake;\n'+shader.vertexShader.replace('#include <color_vertex>',
    '#include <color_vertex>\n vColor.rgb *= .09+.91*smoothstep(0.,.28,wake-.72*clamp((position.x+2.)*.25,0.,1.));');
 };
 cottageGlass.onBeforeCompile=glazing.onBeforeCompile;
 const lights=decoration.children.find(m=>m.userData.paint==='glow').material;
 const ground=mesh(root,new T.CircleGeometry(12,72),mat(0x81a4bf),0,-.091,0);ground.rotation.x=-tau/4;
 ground.material.transparent=true;ground.renderOrder=-3;
 const distance=panorama(root),banks=river(root),atmosphere=firmament(root);
 let site='town',sky='winter',landmark;
 const sites=new Map();
 function environment(options={}){
  const target=['library','coast','town'].includes(options.site)?options.site:site;
  if(site!==target){
   site=target;
   const town=site==='town';
   cottages.visible=town;forest.visible=town;
   treeBase.scale.setScalar(town?1:site==='coast'?.578:.536);
   if(town)treeBase.position.set(0,0,0);
   else treeBase.position.set(-.727,0,.456);
   if(landmark)landmark.g.visible=false;
   if(!town&&!sites.has(site))sites.set(site,site==='library'?campus(root):headland(root));
   landmark=sites.get(site);
   if(landmark)landmark.g.visible=true;
  }
  if(['winter','aurora','dawn'].includes(options.sky))sky=options.sky;
  const dawn=sky==='dawn',aurora=sky==='aurora';
  blue.color.set(dawn?0xffe6cc:aurora?0xa5f4e6:0xcde6ff);
  blue.groundColor.set(dawn?0xc88eaa:aurora?0x857dd1:0x839bc3);
  key.color.set(dawn?0xffb47a:aurora?0xc6d8fc:0xffdfb1);
  key.intensity=dawn?1.61:1.24;
  rim.color.set(dawn?0xff9766:aurora?0x4cfabd:0x94caff);
  rim.intensity=dawn?3.47:aurora?3.1:2.6;
  ground.material.color.set(dawn?0xe3bed2:aurora?0x7caccb:0x81a4bf);
  distance.material.color.set(dawn?0xffcbcf:aurora?0x9fffe0:0xffffff);
 }
 function landmarks(){
  const a=treeBase.scale.x;
  return {
   tree:[[treeBase.position.x+.02*a,2.24*a,treeBase.position.z+.234*a]],
   bench:[place==='lamp'?[-.409,.267,1.165]:[streetSeat.position.x+.052,.239,streetSeat.position.z-.272]],
   lamp:posts.slice(0,site==='town'?4:2).map(o=>o.position.toArray()),
   window:landmark?landmark.windows:[[1.187,.296,.815],[-1.27,.299,1.055],[-1.132,.523,-.432],[1.73,.438,.093]]
  };
 }
 const steam=[];
 for(let i=0;i<9;i++)steam.push(shine(root,0,0,0,.2,0xcadfff,.28));
 const sprouts=[];
 function blossoms(age){
  if(age>=0&&!sprouts.length){
   const flower=bake(memento('flower'));
   for(let i=-3;i<=3;i++){
    const x=i*.215,rose=at(stage,flower.clone(),x,0,0);
    rose.rotation.z=-x*.43;sprouts.push(rose)
   }
  }
  for(const [i,rose] of sprouts.entries()){
   const f=ease((age-Math.abs(i-3)*.17)/.77)*(1-ease((age-5.5)/1.2));
   rose.visible=f>0;
   if(rose.visible){
    const x=rose.position.x;
    rose.position.z=place==='bridge'?.235:.62-.28*Math.abs(x);
    rose.position.y=place==='bridge'?deck(x)+.003:.012;
    rose.scale.setScalar(f*(.21+.07*(i%2)));rose.rotation.y=.35*sin(i+age*1.85)
   }
  }
 }
 const vow=group(stage,0,.355,.106);
 const ribbon=Array.from({length:65},(_,i)=>{
  const a=tau*i/64;
  return [.074*sin(a)**3,.0046*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)),0];
 });
 wire(vow,pure(0xffdd95),ribbon,.004,94);
 for(let i=0;i<64;i+=4)shine(vow,...ribbon[i],.038,0xff7845,.78);
 shine(vow,0,0,0,.247,0xff6b4d,.55);
 const soles=footprints(stage,deck,grade);
 let arrived=0,held=0,gesture='heart';
 function posePair(arrive,hug,mode,shot,t=0){
  arrived=arrive;held=hug;gesture=mode;
  const k=ease(arrive),wrap=mode==='hug'?hug:0,together=mix(.167,.129,wrap);
  const spacing=patch.front?.552:.805;
  soles(shot?0:k,place,spacing);
  vow.visible=mode==='heart'&&hug>.15;
  if(vow.visible)vow.scale.setScalar(ease((hug-.15)/.72));
  const bridge=place==='bridge';
  const closeSeat=shot==='bench';
  const seatScale=closeSeat?.943:(bridge?.736:.943)*(1-ease(arrive/.315));
  streetSeat.visible=place!=='lamp'&&seatScale>.001;
  streetSeat.scale.setScalar(seatScale);
  if(bridge&&closeSeat){
   // Extend the deck behind the rail to support all four feet on this shot.
   if(!bridgeBay){
    bridgeBay=group(root,0,meetings.bridge.y,meetings.bridge.z);
    box(bridgeBay,wood,0,-.025,-.25,.793,.048,.417);
    box(bridgeBay,ice,0,.002,-.25,.802,.012,.427);
    for(const x of [-.303,.303])box(bridgeBay,wood,x,-.083,-.337,.054,.163,.055).rotation.x=-.46;
    bake(bridgeBay);
   }
   streetSeat.position.set(0,.213,1.504);
  }else{
   streetSeat.position.set(bridge?.55:.032,0,bridge?1.11:1.003);
  }
  if(bridgeBay)bridgeBay.visible=bridge&&closeSeat;
  if(place==='tree')keepsake.position.y=.127*seatScale;
  else if(bridge)keepsake.position.y=closeSeat?.13:.118;
  for(const {actor,shadowObj,side} of crew){
   // The station sign sits directly in front of the left figure on the rail close-up.
   actor.visible=shadowObj.visible=shot!=='rail';
   const x=side*mix(spacing,together,k),z=(place==='tree'?-.07:place==='lamp'?.06:0)*(1-k);
   const y=bridge?deck(x):0;
   actor.position.set(x,y+.007+sin(arrive*31)**2*.021*(1-k),z);
   shadowObj.position.set(x,y+.011,z);
   shadowObj.rotation.set(-tau/4,0,bridge?grade(x):0,'ZXY');
   actor.rotation.y=-side*mix(.48,mix(.16,1.,wrap),k);embrace(actor,hug,mode,t,arrive);
  }
  railLight.intensity=(place==='lamp'?.16:.28)+.34*k;
 }
 let station,lastFrame;
 const robins=new Map();
 function update(frame){
  lastFrame=frame;
  const {snowTime:t,wind,arrive,inset,turn,hug,mode,clock,pointer,dim,roses=-1,shot}=frame;
  blossoms(roses);
  atmosphere(sky,t,inset);
  const thaw=ease((inset-.45)/.38);
  ground.visible=thaw>0;ground.material.opacity=thaw;ground.material.depthWrite=thaw>.99;
  ground.position.y=-.091-.89*(1-thaw);
  banks.visible=site!=='coast'&&inset>.62;banks.position.y=-1.68*(1-ease((inset-.62)/.31));
  distance.visible=site!=='coast'&&inset>.43;distance.material.opacity=ease((inset-.43)/.44);
  const awake=.74+.26*ease(wind*1.7)-dim*.65;
  const treeLevel=wind>0?.048+.952*ease((wind-.79)/.21):.67-.622*dim;
  morning.value=wind>0?ease((wind-.14)/.5):1-dim;
  glazing.color.setScalar(.76+.24*wind);lights.color.setScalar(treeLevel);
  cottageGlass.color.copy(glazing.color);
  if(landmark)landmark.update(t,glazing.color.r*ease((morning.value-.214)/.51),inset,sky==='dawn');
  tower.userData.setLight(morning.value,glazing.color.r);
  for(let i=0;i<glows.length;i++){
   const branch=i>=firstTreeLight&&i<afterTree;
   const level=branch?treeLevel:awake*ease((morning.value-.72*clamp((glows[i].position.x+2)*.25))/.28);
   glows[i].material.opacity=level*(.83+.15*sin(t*3+i*3.7));
  }
  lampGlass.color.setScalar(glazing.color.r*(.09+.91*ease((morning.value-.72*clamp((streetLamp.position.x+2)*.25))/.28)));
  for(const a of posts)if(pointer?.distanceTo(a.position)<.6)a.scale.setScalar(1.09);else a.scale.setScalar(.64);
  // On the intimacy shot the engine passes behind the village, never in front of the couple.
  const a=-.58+turn;
  if(shot==='rail'&&!station)station=platform(root);
  if(station)station.visible=shot==='rail';
  if(shot==='window'&&!robins.has(site))robins.set(site,windowRobin(root,site));
  for(const [id,robin] of robins)robin.visible=shot==='window'&&id===site;
  engine.visible=shot==='rail'||!(inset>.83&&(arrive>.005||shot&&shot!=='wide')&&cos(a)>.48);
  engine.position.set(2.33*sin(a),.043,2.33*cos(a));engine.rotation.y=a;
  engine.userData.glow(t,awake*ease(morning.value));
  for(let i=0;i<steam.length;i++){
   steam[i].visible=engine.visible;let f=(i/steam.length+t*.66)%1;
   steam[i].position.copy(engine.position);steam[i].position.x+=cos(a)*(.221-.35*f);steam[i].position.z+=-sin(a)*(.221-.35*f);
   steam[i].position.y=.47+.6*f;steam[i].scale.setScalar(.15+.56*f);steam[i].material.opacity=.21*(1-f);
  }
  posePair(arrive,hug,mode,shot,(clock>0&&clock<1)||frame.still?0:t);
  tower.userData.setTime(clock);
  sun.intensity=.8+.66*wind;
 }
 const ornaments=new Map();
 const keepsake=group(stage,0,0,-.43);
 keepsake.visible=false;
 shadow(keepsake,0,0,.37,.17).position.y=.003;
 let motif;
 function changeMotif(kind){
  motif=kind;
  keepsake.visible=!!kind;
  for(const obj of ornaments.values())obj.visible=false;
  if(!kind)return;
  if(!ornaments.has(kind)){
   const o=at(keepsake,bake(memento(kind)),0,0,0);
   o.scale.setScalar(.285);o.rotation.y=.16;ornaments.set(kind,o);
  }
  ornaments.get(kind).visible=true;
 }
 let bridge,bench;
 function configure(looks,nextPlace='tree'){
  if(!Object.hasOwn(meetings,nextPlace))nextPlace='tree';
  if(place!==nextPlace){
   place=nextPlace;
   const {x,y,z,yaw}=meetings[place],lamp=place==='lamp';
   stage.position.set(x,y,z);stage.rotation.y=yaw;
   if(lamp&&!bench)bench=parkBench(stage);
   if(place==='bridge'&&!bridge)bridge=footbridge(stage);
   if(bridge)bridge.visible=place==='bridge';
   if(bench)bench.visible=lamp;
   if(lamp)keepsake.position.set(0,.126,-.259);
   else if(place==='bridge')keepsake.position.set(0,.118,-.295);
   else keepsake.position.set(0,0,-.43);
   // The nearest street lamp moves with its existing light and pointer target.
   const s=lamp?1.02:.84;
   if(lamp)streetLamp.position.set(x-.5*cos(yaw)-.31*sin(yaw),0,z+.5*sin(yaw)-.31*cos(yaw));
   else streetLamp.position.set(-1.14,0,1.36);
   streetLamp.rotation.y=yaw;streetLamp.scale.setScalar(s);
   streetShadow.position.copy(streetLamp.position);streetShadow.position.y=.009;
   posts[0].position.copy(streetLamp.position);posts[0].position.y=.783*s;posts[0].position.z+=.08;
   if(lamp)railLight.position.set(-.365,.94,.043);
   else railLight.position.set(0,1.33,.18);
  }
  patch.surface(place);
  for(const [i,member] of crew.entries()){
   const look=looks?.[i];
   const key=look?[look.coat,look.scarf,look.hair,look.style,look.hat].join('|'):'';
   if(key===member.lookKey)continue;
   const {actor,side}=member,next=person(side,look);
   const materials=new Set();
   for(const part of actor.children){part.geometry.dispose();materials.add(part.material)}
   for(const material of materials)material.dispose();
   actor.clear();actor.add(...next.children);
   member.lookKey=key;member.look=look&&{...look};
  }
  posePair(arrived,held,gesture);
 }
 // Capture the actual displayed pose, including a fitting-room or postcard pose
 // which need not be the one described by the playback controller.
 function saveView(){
  const layout={site,sky},spot=place,prop=motif,frame=lastFrame;
  const looks=crew.map(o=>o.look);
  return ()=>{
   environment(layout);configure(looks,spot);changeMotif(prop);
   update(frame||{snowTime:2,turn:0,wind:0,arrive:0,hug:0,mode:'heart',inset:0,clock:0,dim:0});
  };
 }
 return {root,update,posts,crew,dialCenter,layout:(options,drawing)=>{const pending=patch.apply(options,drawing);patch.surface(place);return pending},memento:changeMotif,configure,environment,landmarks,saveView,
  get meeting(){return {...meetings[place]}},get site(){return site},get place(){return place}};
}
