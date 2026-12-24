import * as T from 'three';
import {box,cyl,ell,mesh,mat,pure,group,shadow,shine,bake,wire,ring,tex,rng,tau,sin,cos} from './craft.js';

const snow=mat(0xf4f8ff),marble=mat(0xffe2b7),brick=mat(0x984238),plaster=mat(0xfff2dc);
const brass=mat(0xebaa43,.64),slate=mat(0x193653),pine=mat(0x185141),ink=mat(0x20242e);
const copper=mat(0x227274,.5),wood=mat(0x69312a),red=mat(0xc62935),glass=pure(0xffdf89),light=pure(0xfff8c6);

// A small station on the inside of the curve. The clock enamel and the
// lettering use a single texture.
export function platform(parent){
 const g=group(parent,-.598,0,1.794);
 g.rotation.y=-.123;
 const plaque=group(g,0,.084,0);
 const trim=mat(0x123e40),hide=mat(0x98421d);
 for(const x of [-.244,.244]){
  cyl(g,trim,x,.348,0,.013,.018,.696,10);
  cyl(g,brass,x,.05,0,.027,.039,.082,12);
  cyl(g,brass,x,.344,0,.023,.022,.021,12);
  ell(plaque,brass,x,.624,0,.022);
  ell(plaque,snow,x,.64,0,.024,.011,.024);
  ell(g,snow,x,.006,0,.068,.021,.069);
 }
 box(plaque,trim,0,.469,0,.59,.178,.046);
 box(plaque,brass,0,.469,.025,.57,.158,.012);
 box(plaque,trim,0,.571,0,.641,.035,.099);
 ell(plaque,snow,0,.59,0,.329,.023,.072);
 for(let i=0;i<11;i++)ell(plaque,light,(i-5)*.056,.561,.049,.007);
 const dial=tex(1024,256,(c,w,h)=>{
  c.fillStyle='#104142';c.fillRect(0,0,w,h);
  c.fillStyle='#ffedc3';c.beginPath();c.arc(136,128,99,0,tau);c.fill();
  c.save();c.translate(136,128);c.fillStyle='#312330';
  for(let i=0;i<12;i++){c.rotate(tau/12);c.fillRect(-4,-91,8,19)}
  c.rotate(-tau/60);c.fillRect(-4,-69,8,73);c.rotate(tau*11/720);c.fillRect(-6,-48,12,56);
  c.restore();
  c.fillStyle='#ffe9bb';c.textAlign='center';c.textBaseline='middle';
  c.font='bold 106px Georgia, serif';c.fillText('N O Ë L',634,97);
  c.font='bold 48px Georgia, serif';c.fillText('P L A T F O R M   ·   2 5',634,190);
  c.fillStyle='#deb262';c.fillRect(274,37,5,182);
 });
 mesh(plaque,new T.PlaneGeometry(.553,.142),new T.MeshBasicMaterial({map:dial}),0,.469,.032);
 for(const [x,z,y,angle,col] of [[-.316,.091,.061,.432,hide],[-.328,.101,.174,.117,red],[.281,.064,.061,-.221,copper]]){
  const luggage=group(g,x,y,z);luggage.rotation.y=angle;
  box(luggage,col,0,0,0,.181,.108,.102);
  box(luggage,wood,0,.025,0,.187,.007,.105);
  for(const d of [-1,1]){
   box(luggage,marble,.056*d,0,0,.012,.112,.106);
   box(luggage,brass,.056*d,.022,.055,.021,.021,.006);
  }
  wire(luggage,wood,[[-.029,.052,0],[-.02,.072,0],[.02,.072,0],[.029,.052,0]],.006,8);
 }
 shadow(g,0,0,1.08,.318);
 return bake(g);
}

// A red-breasted robin on the illuminated sill gives each close-up a
// small subject in front of the glass, sized for that building's windows.
export function windowRobin(parent,site){
 const [x,y,z,yaw,size]=site==='coast'?[.332,1.187,-.027,-.177,1]
  :site==='library'?[1.275,.897,-.019,-.083,.91]:[1.382,.431,.862,-.38,.597];
 const sill=group(parent,x,y,z);sill.rotation.y=yaw;sill.scale.setScalar(size);
 if(site!=='library'){
  box(sill,wood,0,-.018,0,.381,.026,.131);
  box(sill,brass,0,-.035,0,.362,.009,.119);
  for(const d of [-1,1])box(sill,wood,.107*d,-.052,-.005,.027,.097,.022).rotation.x=.82;
 }
 ell(sill,snow,0,.002,.015,.203,.022,.082);
 const bird=group(sill,.045,.022,.045);bird.rotation.y=-.943;
 const plumage=mat(0x704238),chest=mat(0xdc5622);
 ell(bird,plumage,0,.084,0,.063,.066,.083).rotation.x=-.45;
 ell(bird,marble,0,.067,.015,.058,.047,.072);
 ell(bird,chest,0,.092,.045,.056,.052,.054);
 ell(bird,plumage,0,.132,.036,.054,.054,.059);
 ell(bird,chest,0,.127,.065,.044,.041,.041);
 cyl(bird,brass,0,.134,.115,0,.015,.042,8).rotation.x=tau/4;
 for(const d of [-1,1]){
  ell(bird,wood,d*.058,.085,-.028,.017,.043,.076).rotation.x=-.305;
  ell(bird,ink,d*.04,.144,.074,.009);
  ell(bird,light,d*.044,.147,.08,.003);
  ell(bird,plumage,d*.015,.089,-.104,.02,.01,.062).rotation.x=.354;
  cyl(bird,wood,d*.021,.021,0,.004,.003,.04,6).rotation.x=-.185;
  ell(bird,wood,d*.021,.004,.011,.006,.004,.022);
 }
 return bake(sill);
}

function arch(g,m,x,y,z,w,h){
 const r=w/2,shape=new T.Shape();
 shape.moveTo(-r,0);shape.lineTo(-r,h-r);shape.absarc(0,h-r,r,Math.PI,0,true);
 shape.lineTo(r,0);shape.closePath();
 mesh(g,new T.ExtrudeGeometry(shape,{depth:.019,curveSegments:10,bevelEnabled:false}),m,x,y,z);
}

function wreath(g,x,y,z,r){
 const loop=ring(g,pine,x,y,z,r,r*.24,22);loop.rotation.x=0;
 for(let i=0;i<12;i++)ell(g,i%2?red:brass,x+r*sin(i*tau/12),y+r*cos(i*tau/12),z+r*.19,r*.11);
 for(const d of [-1,1])ell(g,red,x+d*r*.27,y-r*.87,z+r*.24,.34*r,.22*r,.1*r).rotation.z=d*.37;
}

function readingRoom(g){
 const rand=rng(442);
 const covers=[red,pine,brass,wood,copper,slate];
 // A copper-roofed reading room and two apses with bookcases in the windows.
 box(g,brick,0,.778,0,2.19,1.55,1.012);
 for(const d of [-1,1]){
  for(const side of [false,true]){
   const wall=group(g);
   wall.rotation.y=side?d*tau*.25:d>0?0:Math.PI;
   const z=side?1.096:.512;
   for(const x of side?[-.232,.232]:[-.84,-.426,0,.426,.84]){
    if(!side&&d>0&&Math.abs(x)<.7)continue;
    for(const y of [.182,.9]){
     arch(wall,marble,x,y,z,.348,.51);
     arch(wall,wood,x,y+.022,z+.012,.301,.454);
     arch(wall,glass,x,y+.043,z+.026,.267,.407);
     box(wall,wood,x,y+.29,z+.048,.28,.019,.019);
     box(wall,wood,x,y+.258,z+.05,.012,.389,.019);
     box(wall,snow,x,y,z+.04,.357,.035,.111);
     if(!side&&d>0||side&&d<0)for(let row=0;row<2;row++){
      const sill=y+.046+.122*row;
      box(wall,wood,x,sill,z+.06,.275,.016,.036);
      for(let j=-4;j<=4;j++){
       if(!j||rand()<.105)continue;
       const h=.056+.044*rand();
       const spine=x+j*.027;
       box(wall,covers[Math.floor(rand()*covers.length)],spine,sill+h/2,z+.064,.023,h,.024);
       box(wall,brass,spine,sill+.027,z+.078,.022,.008,.005);
      }
     }
    }
   }
  }
  for(const x of [-1.073,-.621,.621,1.073]){
   box(g,marble,x,.797,d*.502,.076,1.467,.081);
   for(let i=0;i<8;i++)box(g,plaster,x,.19+i*.175,d*.517,.091,.071,.067);
  }
 }
 for(const [y,h,w,d,m] of [[.067,.124,2.282,1.116,marble],[.785,.083,2.246,1.098,marble],
  [.83,.028,2.298,1.131,snow],[1.489,.072,2.304,1.131,marble],[1.556,.078,2.342,1.175,slate],
  [1.594,.032,2.392,1.204,brass],[1.643,.069,2.398,1.22,snow]])box(g,m,0,y,0,w,h,d);
 // Double oak doors below a leaded fanlight.
 arch(g,slate,0,.165,.525,.584,1.012);
 arch(g,glass,0,.18,.541,.537,.956);
 for(let k=1;k<8;k++){
  const a=k*tau/16;
  box(g,wood,.132*cos(a),.868+.132*sin(a),.563,.273,.014,.018).rotation.z=a;
 }
 for(const d of [-1,1]){
  const x=d*.128;
  box(g,wood,x,.515,.564,.248,.684,.046);
  box(g,glass,x,.61,.591,.179,.394,.012);
  for(const y of [.544,.681])box(g,wood,x,y,.6,.19,.019,.023);
  box(g,wood,x,.606,.6,.016,.396,.023);
  box(g,brass,x,.284,.59,.18,.149,.015);
  box(g,brick,x,.284,.599,.161,.128,.013);
  ell(g,brass,d*.045,.387,.615,.022);
 }
 wreath(g,0,.667,.621,.127);
 for(let i=0;i<4;i++){
  box(g,i%2?marble:plaster,0,.024+i*.044,.79-i*.046,1.32-.052*i,.046,.476);
  box(g,snow,0,.046+i*.044,1.014-i*.046,1.319-.052*i,.012,.033);
 }
 for(const x of [-.492,-.33,.33,.492]){
  const z=.744;
  cyl(g,plaster,x,.782,z,.052,.069,1.102,16);
  for(const [y,r,h,m] of [[.213,.086,.079,marble],[.27,.073,.034,brass],[1.252,.068,.032,brass],
   [1.279,.081,.032,marble],[1.315,.094,.039,plaster]])cyl(g,m,x,y,z,r,r,h,16);
 }
 // The sign stays a texture so its serif letters remain crisp in a close shot.
 box(g,marble,0,1.409,.66,1.362,.169,.423);
 box(g,brass,0,1.409,.878,1.258,.141,.027);
 const plaque=tex(1024,128,(c,w,h)=>{
  c.fillStyle='#133e47';c.fillRect(0,0,w,h);c.fillStyle='#ffe599';
  c.font='bold 92px Georgia, serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText('L I B R A R Y',w/2,h*.54,.91*w);
  for(const x of [68,w-68]){
   c.beginPath();c.moveTo(x,36);c.lineTo(x+15,64);c.lineTo(x,92);c.lineTo(x-15,64);c.fill();
  }
 });
 const sign=mesh(g,new T.PlaneGeometry(1.227,.126),new T.MeshBasicMaterial({map:plaque}),0,1.409,.894);
 const triangle=new T.Shape([new T.Vector2(-.672,0),new T.Vector2(0,.367),new T.Vector2(.672,0)]);
 mesh(g,new T.ExtrudeGeometry(triangle,{depth:.432,bevelEnabled:false}),brick,0,1.491,.465);
 for(const d of [-1,1]){
  const slope=-d*.49;
  box(g,marble,d*.344,1.691,.688,.816,.06,.455).rotation.z=slope;
  box(g,snow,d*.344,1.726,.688,.825,.052,.477).rotation.z=slope;
  box(g,marble,d*.076,1.628,.921,.159,.119,.034).rotation.z=d*.235;
  for(let i=0;i<3;i++)box(g,brass,d*.078,1.602+i*.028,.94,.121,.009,.014).rotation.z=d*.235;
 }
 // Patinated dome, individual ribs, a glazed lantern and a gilded spire.
 for(const [m,y,r,h] of [[slate,1.71,.554,.093],[marble,1.894,.481,.31],
  [brass,2.052,.508,.037],[snow,2.083,.517,.047]])cyl(g,m,0,y,-.037,r,r,h,48);
 for(let i=0;i<16;i++){
  const bay=group(g,0,0,-.037);bay.rotation.y=i*tau/16;
  arch(bay,slate,0,1.787,.477,.122,.217);arch(bay,glass,0,1.804,.488,.085,.177);
  box(bay,wood,0,1.896,.51,.008,.166,.006);
  const path=[];
  for(let j=0;j<=8;j++){
   const a=j*tau/32;path.push([0,2.095+.523*sin(a),.486*cos(a)]);
  }
  wire(bay,i%2?brass:snow,path,.012,12);
 }
 mesh(g,new T.SphereGeometry(1,48,20,0,tau,0,tau/4),copper,0,2.094,-.037).scale.set(.479,.517,.479);
 cyl(g,brass,0,2.613,-.037,.115,.138,.071,20);
 cyl(g,light,0,2.73,-.037,.083,.086,.177,12);
 for(let i=0;i<8;i++)cyl(g,slate,.087*sin(i*tau/8),2.73,-.037+.087*cos(i*tau/8),.009,.009,.18,6);
 cyl(g,snow,0,2.86,-.037,.027,.142,.128,16);
 ell(g,brass,0,2.939,-.037,.048);
 cyl(g,brass,0,3.027,-.037,0,.021,.161,10);
 return sign;
}

export function campus(parent){
 const g=group(parent),hall=group(g,.486,0,-.678);hall.rotation.y=-.083;
 const sign=readingRoom(hall);shadow(g,.478,-.63,3.19,2.42);
 const flares=[shine(hall,0,2.74,.073,.744,0xffb344,.62)];
 for(const x of [-.836,.836])flares.push(shine(hall,x,1.147,.611,.533,0xffb24c,.34));
 const paths=[[-.127,.21,.15],[.878,.3,.155],[1.148,.427,.18],[1.414,.574,.16],[1.649,.716,.141]];
 for(const [x,z,s] of paths){
  const step=cyl(g,mat(0x8a8996),x,.006,z,s,s,.012,7);
  step.scale.z=.54;step.rotation.y=-.44;
 }
 // Winter courtyard planting and a pair of stone urns at the entrance.
 for(const [x,z,h] of [[-1.808,.205,1.21],[-1.576,.382,.758],[1.898,-.268,1.212],[1.789,.142,.871]]){
  cyl(g,wood,x,.086,z,.036,.049,.171,8);
  for(let i=0;i<6;i++){
   const y=.137+h*i*.125,r=h*(.224-.028*i),a=i*.738;
   cyl(g,pine,x,y,z,0,r,h*.3,10).rotation.y=a;
   cyl(g,snow,x,y+h*.043,z,0,r*.944,h*.275,10).rotation.y=a;
  }
  shadow(g,x,z,.689,.493);
 }
 for(const d of [-1,1]){
  const pot=group(hall,.776*d,0,.789);
  for(const [m,y,top,bottom,h] of [[marble,.033,.093,.125,.066],[marble,.106,.118,.063,.086],
   [brick,.159,.127,.113,.041],[marble,.197,.136,.128,.043]])cyl(pot,m,0,y,0,top,bottom,h,16);
  ell(pot,pine,0,.257,0,.137,.129,.14);ell(pot,snow,0,.333,0,.124,.074,.121);
  for(let j=0;j<9;j++)ell(pot,red,.139*cos(j*tau/9),.259+.019*sin(3*j),.135*sin(j*tau/9),.017);
 }
 bake(g);
 const paint=g.children.find(o=>o.userData.paint==='glow').material;
 return {g,windows:[[1.28,1.139,.008],[.44,.91,-.07],[.49,1.923,-.205],[-.392,1.173,-.136]],
  update(t,level){
   paint.color.setScalar(.08+.92*level);
   sign.material.color.setScalar(.18+.82*level);
   for(const [i,o] of flares.entries())o.material.opacity=level*(i?.29:.67);
  }};
}

function lighthouse(g){
 const radius=y=>.489-y*.093;
 const rand=rng(991);
 const rocks=[0x415263,0x5b6d75,0x7e8b95,0x303d50].map(c=>mat(c));
 for(let i=0;i<18;i++){
  const a=i*tau/18,r=.504+rand()*.118,h=.074+.099*rand();
  const rock=mesh(g,new T.DodecahedronGeometry(.213,0),rocks[i%4],r*sin(a),.013,r*cos(a));
  rock.rotation.set(-.17,rand()*tau,.2);rock.scale.set(1,h*5,.82);
  ell(g,snow,r*sin(a),h*.89,r*cos(a),.158,.033,.125);
 }
 for(const [m,y,r1,r2,h] of [[slate,.126,.56,.608,.226],[plaster,.254,.571,.573,.065],
  [brass,.307,.482,.511,.051],[slate,2.454,.445,.271,.13],[brass,2.526,.452,.463,.048],
  [snow,2.563,.451,.461,.039],[red,2.677,.292,.304,.193],[brass,2.794,.321,.324,.045],
  [light,2.987,.279,.273,.361],[slate,3.184,.356,.32,.057],[red,3.298,.112,.37,.191],
  [snow,3.348,.091,.327,.158],[brass,3.443,.068,.123,.046]])cyl(g,m,0,y,0,r1,r2,h,48);
 for(let i=0;i<5;i++){
  const y=.33+i*.415;
  cyl(g,i%2?red:plaster,0,y+.2075,0,radius(y+.415),radius(y),.415,48);
 }
 // Balcony railing, Fresnel lens ribs and the snowy roof of the lantern room.
 for(let i=0;i<20;i++){
  const a=i*tau/20;
  cyl(g,ink,.43*sin(a),2.672,.43*cos(a),.011,.013,.208,8);
  if(i%2)continue;
  cyl(g,ink,.28*sin(a),2.986,.28*cos(a),.018,.018,.375,8);
 }
 for(const y of [2.627,2.772])ring(g,ink,0,y,0,.43,.013,48);
 ring(g,snow,0,2.785,0,.43,.011,48);
 ring(g,brass,0,3.024,0,.279,.009,36);
 ell(g,brass,0,3.495,0,.056);
 cyl(g,brass,0,3.612,0,.004,.019,.211,8);
 for(let i=0;i<4;i++){
  const wall=group(g);wall.rotation.y=i*tau/4;
  const port=group(wall,0,1.365,radius(1.365));port.rotation.x=-.091;
  for(const [m,z,r] of [[ink,0,.158],[brass,.023,.133],[glass,.041,.101]]){
   cyl(port,m,0,0,z,r,r,.032,32).rotation.x=tau/4;
  }
  for(const a of [0,tau/4])box(port,ink,0,0,.063,.209,.017,.015).rotation.z=a;
  const upper=group(wall,0,2.04,radius(2.04));upper.rotation.x=-.091;
  arch(upper,slate,0,-.126,-.009,.152,.276);arch(upper,glass,0,-.102,.006,.11,.231);
  box(upper,ink,0,.013,.03,.013,.22,.018);
  box(upper,snow,0,-.103,.026,.176,.032,.057);
 }
 const entry=group(g,0,.131,.459);entry.rotation.x=-.089;
 arch(entry,slate,0,0,0,.449,.691);
 arch(entry,wood,0,.01,.021,.357,.641);
 arch(entry,glass,0,.18,.032,.274,.416);
 box(entry,wood,0,.399,.058,.027,.431,.016);
 box(entry,wood,0,.454,.059,.28,.018,.018);
 wreath(entry,0,.357,.091,.103);
 for(let i=0;i<3;i++)box(g,i===2?snow:slate,0,.037+i*.048,.714-i*.075,.438,.055,.246);
}

function pier(g){
 const rope=mat(0xb0885c);
 for(let i=0;i<13;i++){
  const z=-.801+i*.13;
  box(g,i%2?wood:mat(0x915442),1.358,.064,z,.618,.087,.129);
  if(i%3===0)ell(g,snow,1.21,.111,z,.142,.016,.063);
 }
 for(const d of [-1,1]){
  const x=1.358+.253*d;
  for(let i=0;i<=4;i++){
   const z=-.83+i*.408;
   cyl(g,wood,x,.188,z,.045,.048,.373,10);
   cyl(g,brass,x,.319,z,.052,.052,.027,12);
   ell(g,snow,x,.38,z,.06,.027,.065);
   if(i>0)wire(g,rope,[[x,.289,z],[x,.214,z-.196],[x,.289,z-.408]],.016,9);
  }
 }
 const buoy=ring(g,red,1.352,.28,.823,.159,.048,36);buoy.rotation.x=0;
 for(let i=0;i<4;i++){
  const a=i*tau/4;
  mesh(g,new T.TorusGeometry(.159,.05,8,8,.442),snow,1.352,.28,.823).rotation.z=a-.221;
 }
}

function inlet(parent){
 const g=group(parent,.113,0,-.059);
 const water=mat(0x347790),rim=mat(0x8ab7ce),rock=mat(0x617691);
 const rand=rng(388);
 ell(g,water,1.239,.003,-.063,.784,.012,1.204);
 ell(g,rim,1.239,.002,-.063,.819,.01,1.222);
 for(let i=0;i<32;i++){
  const a=i*tau/32,x=1.239+.783*cos(a),z=-.063+1.141*sin(a);
  if(i%3===1)ell(g,rock,x,.013,z,.103,.069,.12);
  ell(g,snow,x,.02+(i%3===1?.041:0),z,.128,.018+.022*rand(),.151);
 }
 for(let i=0;i<61;i++){
  const a=rand()*tau,r=Math.sqrt(rand()),x=1.239+.727*cos(a)*r,z=-.063+1.111*sin(a)*r;
  ell(g,i%5?rim:snow,x,.017,z,.022+rand()*.058,.002,.004+.007*rand());
 }
 pier(g);
}

function ocean(parent){
 const sea=group(parent),random=rng(5743);
 const seaMat=new T.ShaderMaterial({
  uniforms:{t:{value:0},dawn:{value:0}},
  vertexShader:`varying vec2 p;
   void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform float t,dawn;
   void main(){
    float a=sin(p.y*14.+sin(p.x*1.8+t*.33)+t*1.5);
    float b=sin(p.y*37.+sin(p.x*2.7+t*.4)-t*1.9);
    float c=sin(p.x*4.3+p.y*49.+sin(p.x*7.-p.y*4.+t*1.2));
    float glitter=smoothstep(.57,1.,a*.31+b*.41+c*.28);
    float shore=1.-smoothstep(2.6,3.,length(p));
    vec3 col=mix(vec3(.105,.28,.38),vec3(.324,.567,.674),smoothstep(2.,11.,length(p)));
    col+=vec3(.04,.05,.07)*(a+b*.51)+shore*.18;
    col+=mix(vec3(.52,.68,.74),vec3(1.,.66,.39),dawn)*glitter*.63;
    col+=vec3(.27,.06,.12)*dawn;
    gl_FragColor=vec4(col,1.);
   }`
 });
 mesh(sea,new T.CircleGeometry(10.14,96),seaMat,0,-.059,0).rotation.x=-tau/4;
 const stones=[mat(0x57748b),mat(0x475b71),mat(0x6c8da4)];
 for(let i=0;i<54;i++){
  const a=i*tau/54,r=2.636+random()*.108;
  const x=sin(a)*r,z=cos(a)*r;
  const h=.082+.097*random();
  const rock=mesh(sea,new T.DodecahedronGeometry(.229,0),stones[i%3],x,-.085,z);
  rock.scale.y=h*4;rock.rotation.y=a;
  ell(sea,snow,x,h*.71-.073,z,.186,.029,.19);
 }
 for(let i=0;i<42;i++){
  const a=i*2.364,r=3.42+random()*6.413;
  const x=r*sin(a),z=r*cos(a);
  const floe=cyl(sea,snow,x,-.044,z,.125,.187,.042,6);
  floe.scale.set(.75+random()*2.1,1,.396+random()*.56);floe.rotation.y=a;
 }
 for(const [x,z,s] of [[-4.37,-2.8,.87],[5.25,-4.6,1.27],[4.11,1.05,.65],[-6.24,-5.73,.56]]){
  const hull=group(sea,x,-.064,z);hull.scale.setScalar(s);hull.rotation.y=x>0?-.37:.39;
  const boat=cyl(hull,red,0,.105,0,.475,.347,.195,10);boat.scale.z=.441;
  cyl(hull,wood,0,.603,0,.016,.021,1.11,9);
  for(const d of [-1,1]){
   const sail=new T.Shape([new T.Vector2(.034*d,.26),new T.Vector2(.446*d,.26),new T.Vector2(.034*d,d>0?.894:1.112)]);
   mesh(hull,new T.ExtrudeGeometry(sail,{depth:.019,bevelEnabled:false}),d>0?snow:marble);
  }
  ell(hull,light,0,1.144,0,.038);
 }
 bake(sea);
 return {sea,seaMat};
}

export function headland(parent){
 const g=group(parent),beacon=group(g,.418,0,-.48);beacon.rotation.y=-.177;
 lighthouse(beacon);inlet(g);shadow(g,.425,-.48,2.028,1.975);
 const flare=shine(g,.414,2.987,-.158,1.59,0xffb752,.88);
 const window=shine(g,.344,1.365,-.032,.476,0xffb535,.52);
 bake(g);
 const beam=group(g,.418,2.987,-.48);
 const paint=g.children.find(o=>o.userData.paint==='glow').material;
 const lens=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{level:{value:1}},
  vertexShader:`varying vec2 at;
   void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 at;uniform float level;
   void main(){
    float k=1.-smoothstep(.025,.056+.42*at.x,abs(at.y-.5));
    gl_FragColor=vec4(1.,.784,.35,level*k*(1.-at.x)*(1.-at.x)*.35);
   }`
 });
 const ray=mesh(beam,new T.PlaneGeometry(1.47,1.18),lens,.846,0,0);
 ray.rotation.z=-.046;ray.renderOrder=3;
 const {sea,seaMat}=ocean(g);
 return {g,windows:[[.337,1.365,-.044],[.364,2.07,-.136],[.39,2.991,-.25]],
  update(t,level,inset,dawn){
   const a=t*.815;
   beam.rotation.y=a;beam.scale.x=1+inset*.89;
   flare.material.opacity=level*(.63+.35*Math.max(0,-sin(a))**9);
   window.material.opacity=level*.45;
   lens.uniforms.level.value=level;
   paint.color.setScalar(.08+.92*level);
   sea.visible=inset>.65;sea.position.y=-1.3*(1-T.MathUtils.smoothstep(inset,.65,.945));
   seaMat.uniforms.t.value=t;seaMat.uniforms.dawn.value=dawn?1:0;
  }};
}
