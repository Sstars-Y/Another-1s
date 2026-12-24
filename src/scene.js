import {plotsFor,snowBed} from './layout.js';
import {bow} from './bow.js';
import * as T from 'three';
import {instrument} from './globe.js';
import {village} from './town.js';
import {paintRoom} from './atelier.js';
import {immersive} from './immersive.js';
import {streetShot} from './shots.js';
import {ease,clamp,rng,cos,sin,mix,tau} from './craft.js';
function makeSnow(scene){
 const N=2480,rand=rng(924),pos=[],jitter=[];
 for(let i=0;i<N;i++){let a=rand()*tau,r=2.55*Math.sqrt(rand());pos.push(sin(a)*r,rand(),cos(a)*r);jitter.push(.32+rand()*.8,rand()*10,rand()**3)}
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('jitter',new T.Float32BufferAttribute(jitter,3));
 const uniforms={time:{value:0},pixels:{value:1},wind:{value:0},level:{value:1},finger:{value:new T.Vector3(100,100,0)}};
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,
 vertexShader:`attribute vec3 jitter;uniform float time,pixels,wind,level;uniform vec3 finger;varying float alpha;
 void main(){
 vec3 p=position;
 p.x+=sin(time*.6+jitter.y)*.108;p.z+=cos(time*.36+jitter.y)*.124;
 float h=1.38+sqrt(max(.0,8.68-dot(p.xz,p.xz)));
 float f=fract(position.y-time*.086*jitter.x);p.y=f*h;
 vec3 d=p-finger; p+=d*(wind*exp(-dot(d,d)*1.9));
 vec4 mv=modelViewMatrix*vec4(p,1.);
 alpha=level*(.42+jitter.z*.56)*smoothstep(.0,.17,f)*(1.-smoothstep(.91,1.,f));
 gl_PointSize=clamp(pixels*(.009+.027*jitter.z)/(-mv.z),1.25,19.);
 gl_Position=projectionMatrix*mv;
 }`,
 fragmentShader:`varying float alpha;void main(){float r=length(gl_PointCoord-vec2(.5));gl_FragColor=vec4(.94,.98,1.,alpha*(1.-smoothstep(.13,.5,r)));}`});
 const o=new T.Points(geo,m);o.frustumCulled=false;o.renderOrder=6;scene.add(o);
 geo.setDrawRange(0,1190);
 return {uniforms,quantity(n){geo.setDrawRange(0,n)},get count(){return geo.drawRange.count}}
}
export function winter(world,room){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.15,80);
 const renderer=new T.WebGLRenderer({canvas:world,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
 const town=village(scene),globe=instrument(scene),flakes=makeSnow(scene),snow=flakes.uniforms;
 const silk=bow();scene.add(silk);silk.position.set(0,1.38,0);
 const shade=document.getElementById('cast');
 let w,h,ratio,dpr,cx,cy,r,targetY,dist,small,pitch=.152;
 let lastDraw=null,scale=1,worldDpr=1;
 let weatherTime,trainAngle=0,gustStrength=0;
 const gustOrigin=new T.Vector3();
 function environment(options={}){
  town.environment(options);
  if(['light','normal','heavy'].includes(options.snow))flakes.quantity({light:371,normal:1190,heavy:2480}[options.snow]);
 }
 function resolution(factor){
  if(scale===factor)return;
  scale=factor;renderer.setPixelRatio(worldDpr*scale);
 }
 function resize(W,H,D){
  w=W;h=H;small=w/h<=1.1;ratio=w/h;dpr=D;
  // Oversample small views, where the entire clock can be 24 pixels wide.
  worldDpr=Math.min(Math.max(1.45,dpr),Math.sqrt(2400000/(w*h)));
  renderer.setPixelRatio(worldDpr*scale);renderer.setSize(w,h,false);
  room.width=Math.round(w*dpr);room.height=Math.round(h*dpr);
  r=small?Math.min(h*.206,w*.395):Math.min(h*.349,w*.224);
  cx=small?w*.5:w*.679;cy=small?h*.483:h*.445;
  const focal=h/(2*Math.tan(34*Math.PI/360));
  dist=Math.hypot(focal*3/r,3);
  const baseY=cy+focal*2.34*cos(pitch)/(dist+sin(pitch)*2.34);
  paintRoom(room,cx*dpr,baseY*dpr,r*dpr);
 }
 const ray=new T.Raycaster(),screen=new T.Vector2(),cursor=new T.Vector3(),plane=new T.Plane(new T.Vector3(0,0,1),-1.18);
 const pinOffsets=[[0,0]];
 for(const radius of [1,1.5,2])for(let i=0;i<12;i++){
  pinOffsets.push([cos(i*tau/12)*radius,sin(i*tau/12)*radius]);
 }
 const dial=new T.Vector3();
 function render(s){
  lastDraw=s;
  const {inset,contact,orbit,look,wind,snowTime,turn,arrive,hug,clock,mode,pulse}=s;
  const focus=s.focus||0;
  const x=mix(cx,w*.5,focus),y=mix(mix(cy,h*.468,focus),h*.5,inset);
  const nearZ=small?5.79+Math.min(1.44,Math.max(0,2.99/ratio-5.18))*(1-(s.clockView||0)):4.81;
  const side=look.x*(small?.045:.13);
  const cameraAngle=orbit+.18*sin(inset*Math.PI);
  const closeDist=mix(dist,Math.hypot(h*3/(2*Math.tan(34*Math.PI/360)*Math.min(h*.269,w*.365)),3),focus);
  const focal=h/(2*Math.tan(34*Math.PI/360)),pr=focal*3/Math.sqrt(closeDist**2-9);
  const py=y+focal*2.34*cos(pitch)/(closeDist+sin(pitch)*2.34);
  shade.style.cssText='left:'+x+'px;top:'+(py+.067*pr)+'px;width:'+(pr*2.74)+'px;height:'+(pr*.576)+'px;opacity:'+(1-ease(inset*5));
  const clockView=s.clockView||0,portrait=clamp((.68-ratio)/.26);
  const z=mix(closeDist*cos(pitch),mix(nearZ,small?4.24:3.16,contact),inset)+clockView*portrait*1.8;
  const height=mix(1.38+closeDist*sin(pitch),mix(1.016,.589,contact),inset);
  targetY=mix(1.38,mix(small?1.45:1.44,.46,contact),inset)+clockView*(small?.33:.68);
  const fov=mix(34,mix(53,40,contact),inset);
  cam.fov=fov;
  cam.setViewOffset(w,h,w*.5-x,h*.5-y,w,h);
  // Blend the travelling shot into the local frame of the chosen meeting spot.
  const meet=town.meeting,theta=meet.yaw*contact;
  const ax=z*sin(cameraAngle)+side,az=z*cos(cameraAngle)-1.17*contact;
  cam.position.set(meet.x*contact+ax*cos(theta)+az*sin(theta),height+look.y*.095+meet.y*contact,
   meet.z*contact+az*cos(theta)-ax*sin(theta));
  cam.lookAt(meet.x*contact,targetY+meet.y*contact,contact*meet.z);cam.updateMatrixWorld();
  if(small&&clockView>0){
   // Leave the top of the shot clear for the time and keep the dial in frame.
   const dialX=(1+dial.copy(town.dialCenter).project(cam).x)*w*.5;
   cam.setViewOffset(w,h,w*.5-x+clockView*(dialX-w*(.31+.055*portrait)),h*.5-y,w,h);
  }
  const shot=s.shot&&inset>.99&&contact<.01?streetShot(cam,town,s,w,h):null;
  ray.setFromCamera(screen.set(look.x,-look.y),cam);
  ray.ray.intersectPlane(plane,cursor);
  // Paused story frames can still change camera orientation. Keep the world
  // clock, the train and any displaced snow locked to the last weather sample.
  if(snowTime!==weatherTime){
   trainAngle=turn;weatherTime=snowTime;gustOrigin.copy(cursor);gustStrength=pulse;
  }
  snow.time.value=snowTime;snow.finger.value.copy(gustOrigin);snow.wind.value=gustStrength;
  snow.level.value=s.snowLevel??1;snow.pixels.value=worldDpr*scale*h/(2*Math.tan(cam.fov*Math.PI/360));
  const posed=inset===0&&focus===0&&arrive===1&&hug===1;
  town.update({snowTime,turn:posed?0:trainAngle,wind,arrive,hug,mode,inset,clock,pointer:gustOrigin,dim:s.dim||0,roses:s.roses,...shot});
  silk.userData.loosen(s.bow??1);
  globe.drive(wind*tau*2+(s.keyClick||0)*.32);
  globe.fade(1-ease((inset-.3)/.55));room.style.opacity=1-ease((inset-.15)/.65);
  renderer.render(scene,cam)
 }
 function pins(){
  const targets=town.landmarks(),result={},taken=[];
  const project=new T.Vector3(),margin=Math.min(34,w*.105),gap=Math.min(76,w*.195,h*.18);
  const limit=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  // Select a visible window/lantern as the street turns. At steep angles a
  // label can slide a short distance from its anchor to keep taps separate.
  for(const name of ['tree','bench','lamp','window']){
   let best=Infinity;
   for(const [i,p] of targets[name].entries()){
    project.fromArray(p).project(cam);
    const left=(1+project.x)*w*.5,top=(1-project.y)*h*.5;
    for(const [dx,dy] of pinOffsets){
     const x=limit(left+dx*gap,margin,w-margin),y=limit(top+dy*gap,margin,h-margin);
     let nearest=Infinity;
     for(const [u,v] of taken)nearest=Math.min(nearest,Math.hypot(x-u,y-v));
     const cost=Math.hypot(x-left,y-top)+Math.max(0,gap-nearest)*50+i*10;
     if(cost<best){best=cost;result[name]=[x,y]}
     if(!dx&&!dy&&nearest>=gap&&x===left&&y===top)break;
    }
   }
   taken.push(result[name]);
  }
  return result;
 }
 function square(){
  const old={w,h,dpr,scale}, size=1024;
  scale=1;
  resize(size,size,1);
  r=354;cx=512;cy=427;
  const f=size/(2*Math.tan(34*Math.PI/360));dist=Math.hypot(f*3/r,3);
  paintRoom(room,cx,cy+f*2.34*cos(pitch)/(dist+sin(pitch)*2.34),r);
  const prev=lastDraw;render({...prev,look:{x:0,y:0},orbit:0,turn:0,focus:0,wind:1,inset:0,contact:0,arrive:1,hug:prev.mode==='wait'?0:1});
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;const c=canvas.getContext('2d');c.drawImage(room,0,0);
  c.save();c.translate(cx,cy+f*2.34*cos(pitch)/(dist+sin(pitch)*2.34)+r*.065);c.scale(r*1.33,r*.32);
  const cast=c.createRadialGradient(0,0,0,0,0,1);cast.addColorStop(0,'#000512');cast.addColorStop(.64,'#050510ee');cast.addColorStop(1,'#02061100');c.fillStyle=cast;c.fillRect(-1,-1,2,2);c.restore();
  // The WebGL backing buffer may be supersampled relative to the card.
  c.drawImage(world,0,0,size,size);
  scale=old.scale;resize(old.w,old.h,old.dpr);render(prev);return canvas
 }
 const closeup=new T.PerspectiveCamera(35,1,.04,40);
 function moment(view=0){
  const current=lastDraw,mode=current?.mode||'heart',size=1024;
  const before=renderer.getSize(new T.Vector2()),pixelRatio=renderer.getPixelRatio();
  const photo=document.createElement('canvas');photo.width=photo.height=size;
  const c=photo.getContext('2d'),pose=new T.PerspectiveCamera(35,1,.044,45);
  const {x,y,z,yaw}=town.meeting;
  const framing=Math.max(-.61,Math.min(.61,Math.atan2(3.16*sin(view),3.16*cos(view)-1.17)));
  const angle=yaw+(Math.abs(view)>.01?framing:mode==='hug'?.238:-.082),distance=1.714,aim=y+.391;
  pose.position.set(x+sin(angle)*distance,aim+.21,z+cos(angle)*distance);
  pose.lookAt(x,aim,z);
  const t=current?.snowTime??2;
  try{
   renderer.setDrawingBufferSize(size,size,1.5);
   snow.wind.value=0;snow.time.value=t;snow.level.value=.75;snow.pixels.value=size*1.5*1.54;
   globe.fade(0);silk.userData.loosen(1);
   town.update({snowTime:t,turn:3.3,wind:1,arrive:1,hug:mode==='wait'?0:1,mode,inset:1,clock:1,dim:0,still:true});
   renderer.render(scene,pose);
   c.drawImage(world,0,0,size,size);
   if(mode==='heart'){
    c.save();c.globalCompositeOperation='lighter';c.translate(size*.5,size*.127);
    c.shadowBlur=14;c.shadowColor='#ff8c24';
    for(let i=0;i<64;i++){
     const a=i*tau/64;
     const u=56*sin(a)**3,v=-3.5*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a));
     c.fillStyle=i%3?'#ffc064':'#fffcd6';c.beginPath();c.arc(u,v,i%3?1.8:3,0,tau);c.fill();
    }
    c.restore();
   }
  }finally{
   renderer.setDrawingBufferSize(before.x,before.y,pixelRatio);
   if(current)render(current);
  }
  return photo;
 }
 function villagePrint(){
  // A small second exposure of the actual decorated scene, including the railway.
  const shot=new T.PerspectiveCamera(45,1.12,.055,50);
  shot.position.set(0,3.46,4.89);shot.lookAt(0,.83,.81);
  const before=renderer.getSize(new T.Vector2()),d=renderer.getPixelRatio();
  const restore=town.saveView(),prev=lastDraw;
  const print=document.createElement('canvas');print.width=560;print.height=500;
  try{
   renderer.setDrawingBufferSize(560,500,1);
   snow.level.value=.47;snow.pixels.value=550;snow.wind.value=0;
   globe.fade(0);silk.userData.loosen(1);
   town.update({snowTime:2,turn:3.2,wind:1,arrive:1,hug:prev?.mode==='wait'?0:1,mode:prev?.mode||'heart',inset:1,clock:1,dim:0,still:true});
   renderer.render(scene,shot);print.getContext('2d').drawImage(world,0,0);
  }finally{renderer.setDrawingBufferSize(before.x,before.y,d);restore();if(prev)render(prev)}
  return print;
 }
 let backdrop;
 const chapterLens=new T.PerspectiveCamera(34,1,.15,80);
 function storyFrame(canvas,chapter={},custom={}){
  const W=canvas.width,H=canvas.height,c=canvas.getContext('2d');
  if(!W||!H||!c)return;
  const before=renderer.getSize(new T.Vector2()),D=renderer.getPixelRatio();
  const restore=town.saveView(),glass=globe.root.visible,bowVisible=silk.visible;
  const {time,wind,level,pixels}=snow;
  const flurry=[time.value,wind.value,level.value,pixels.value],count=flakes.count;
  const shot={shot:chapter.shot||'wide',shotTime:2,orbit:0};
  // Use the same lights, color space and multisampling as the live shot. The
  // chapter camera never touches the lens used for memory-pin projection.
  try{
   environment({site:chapter.site||custom.site||'town',sky:chapter.sky||custom.sky||'winter',snow:custom.snow||'normal'});
   town.configure(custom.looks,custom.place);
   town.memento(chapter.motif&&chapter.motif!=='auto'?chapter.motif:custom.motif);
   const setup=streetShot(chapterLens,town,shot,W,H)||
     streetShot(chapterLens,town,{...shot,shot:'wide'},W,H);
   town.update({snowTime:2,turn:1.08,wind:1,arrive:0,hug:0,mode:'heart',inset:1,clock:0,dim:0,still:true,...setup});
   const d=Math.min(1.5,Math.sqrt(2400000/(W*H)));
   time.value=2;wind.value=0;level.value=1;
   pixels.value=H*d/(2*Math.tan(chapterLens.fov*Math.PI/360));
   globe.root.visible=false;silk.visible=false;
   renderer.setDrawingBufferSize(W,H,d);
   renderer.render(scene,chapterLens);
   c.save();
   try{
    c.resetTransform();c.globalAlpha=1;c.globalCompositeOperation='copy';
    c.drawImage(world,0,0,W,H);
   }finally{c.restore()}
  }finally{
   renderer.setDrawingBufferSize(before.x,before.y,D);
   globe.root.visible=glass;silk.visible=bowVisible;
   [time.value,wind.value,level.value,pixels.value]=flurry;flakes.quantity(count);
   restore();
   if(backdrop||lastDraw)renderer.render(scene,backdrop?closeup:cam);
  }
  return canvas;
 }
 // Hit targets and the ink sheet use the same perspective camera as the fitting room.
 function editorMap(W,H,drawing){
  function project(v){
   const p=v.project(closeup);
   return [(1+p.x)*W*.5,(1-p.y)*H*.5];
  }
  const point=a=>project(new T.Vector3(...a));
  const ref=town.landmarks(),tree=ref.tree[0],lamp=ref.lamp[0];
  const actors=town.crew.map(({actor})=>{
   const [x,y]=project(actor.localToWorld(new T.Vector3(0,.51,0)));
   const r=Math.abs(project(actor.localToWorld(new T.Vector3(0,0,0)))[1]-y);
   return {x,y,r:Math.max(18,r)};
  });
  const targets={tree:point(tree),lamp:point(lamp),bridge:point([0,.164,1.74])};
  const ground=plotsFor(town.place).map(([x,z])=>point([x,.12,z]));
  const bed=snowBed(town.place);
  const size=bed.width*H/(2*Math.tan(closeup.fov*Math.PI/360)*closeup.position.distanceTo(new T.Vector3(0,bed.y,bed.z)));
  const field=drawing?{width:size,height:size*bed.height/bed.width}:null;
  function hit(x,y){
   ray.setFromCamera(screen.set(x*2/W-1,1-y*2/H),closeup);
   const roots=town.crew.map(o=>o.actor);
   const found=ray.intersectObjects(roots,true)[0];
   if(found){
    let node=found.object;
    while(node&&!roots.includes(node))node=node.parent;
    if(node)return roots.indexOf(node);
   }
   const nearest=actors.map(a=>Math.hypot((x-a.x)/Math.max(18,a.r*.61),(y-a.y)/a.r));
   return Math.min(...nearest)>1.16?-1:nearest.indexOf(Math.min(...nearest));
  }
  const trunk=point([tree[0],.18,tree[2]]);
  const top=point([tree[0],tree[1]*1.55,tree[2]]);
  function onTree(x,y){
   const t=(y-top[1])/(trunk[1]-top[1]);
   return t>-.05&&t<1.04&&Math.abs(x-mix(top[0],trunk[0],t))<Math.max(23,(trunk[1]-top[1])*(.083+t*.269));
  }
  return {actors,targets,ground,field,hit,onTree};
 }
 function portrait(host,wide,angle,{drawing=false,arranging=false,weather=2}={}){
  if(!host){
   if(backdrop){backdrop.replaceWith(world);backdrop=null}
   return;
  }
  // Take the existing renderer into the fitting room. Keep just a still behind the dialog.
  if(!backdrop){
   backdrop=document.createElement('canvas');
   backdrop.width=world.width;backdrop.height=world.height;
   backdrop.getContext('2d').drawImage(world,0,0);
   world.replaceWith(backdrop);host.append(world);
  }
  const W=host.clientWidth,H=host.clientHeight;
  if(!W||!H)return;
  const D=Math.min(2,Math.sqrt(1200000/(W*H)));
  renderer.setDrawingBufferSize(W,H,D);
  const {x,y,z,yaw}=town.meeting;
  const a=yaw+angle,aspect=W/H;
  closeup.up.set(0,1,0);closeup.aspect=aspect;closeup.fov=drawing?34:wide?49:35;closeup.updateProjectionMatrix();
  const focus=1/(2*Math.tan(closeup.fov*Math.PI/360));
  if(drawing){
   const bed=snowBed(town.place),d=Math.max(bed.width/aspect,bed.height)*focus*1.13;
   closeup.up.set(0,0,-1);
   closeup.position.set(0,bed.y+cos(bed.angle)*d,bed.z+sin(bed.angle)*d);
   closeup.lookAt(0,bed.y,bed.z);
  }else if(arranging){
   const d=Math.max(4.21,3.95/aspect);
   closeup.position.set(sin(angle)*d,2.32+d*.17,cos(angle)*d+.25);
   closeup.lookAt(0,.82,.845);
  }else if(wide){
   // Show the skyline, the full landmark and the chosen meeting place.
   const d=Math.max(5.45,3.84/aspect);
   closeup.position.set(sin(angle)*d,1.86,cos(angle)*d);
   closeup.lookAt(0,1.44,.1);
  }else{
   const d=Math.max(.94,.96/aspect)*focus,aim=y+.342;
   closeup.position.set(x+sin(a)*d,aim+d*.105,z+cos(a)*d);
   closeup.lookAt(x,aim,z);
  }
  snow.time.value=weather;snow.wind.value=0;snow.pixels.value=H*D*focus;snow.level.value=drawing?0:wide?.96:.68;
  globe.fade(0);silk.userData.loosen(1);
  town.update({snowTime:weather,turn:3.3,wind:1,arrive:wide?.469:.827,hug:0,mode:'palm',inset:1,clock:1,dim:0,still:true});
  renderer.render(scene,closeup);
  return editorMap(W,H,drawing);
 }
 const journeys=onExit=>immersive({scene,renderer,town,globe,snow,silk,world,onExit});
 return {resize,resolution,render,square,moment,villagePrint,storyFrame,pins,environment,layout:town.layout,portrait,journeys,configure:town.configure,memento:town.memento,engrave:globe.rename,get lens(){return {cx,cy,r}},get stats(){return renderer.info.render}}
}
