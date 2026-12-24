import * as T from 'three';
import {tex,at,mesh,mat,group,box,ell,ring,cyl,wire,tau,cos,sin,pure,bake,shine} from './craft.js';
const gold=mat(0xd39a45,.63,.31), gilt=mat(0xffcf79,.7,.23), enamel=mat(0x153746,.32), walnut=mat(0x551f1a,.2), ink=mat(0x29130f,.2);
function band(names){
 return tex(4096,176,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);['#071422','#17354a','#0f2435','#08121f'].forEach((v,i)=>g.addColorStop(i/3,v));c.fillStyle=g;c.fillRect(0,0,w,h);
  c.strokeStyle='#efbd72';c.lineWidth=2;c.fillStyle='#ffe3a4';
  for(const y of [10,16,160,166]){c.fillRect(0,y,w,2)}
  function flake(x,y,r){
   c.save();c.translate(x,y);
   for(let i=0;i<6;i++){c.rotate(tau/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-r);c.moveTo(-.21*r,-.68*r);c.lineTo(0,-.5*r);c.lineTo(.21*r,-.68*r);c.stroke()}
   c.restore();
  }
  for(let i=0;i<32;i++){
   const x=i*128;if(Math.abs(x-2048)<300)continue;
   flake(x,88,33);
   for(const sign of [-1,1]){c.beginPath();c.moveTo(x,88+sign*52);c.bezierCurveTo(x+45,88+sign*52,x+43,88,x+64,88);c.bezierCurveTo(x+88,88,x+82,88+sign*52,x+128,88+sign*52);c.stroke()}
   for(let j=0;j<4;j++){c.beginPath();c.arc(x+64,88+[-46,-25,25,46][j],j===1||j===2?4:2,0,tau);c.fill()}
  }
  c.beginPath();c.roundRect(1730,22,636,132,66);c.fillStyle='#112337';c.fill();c.stroke();c.beginPath();c.roundRect(1741,30,614,116,58);c.stroke();
  c.fillStyle='#ffe2a3';c.textAlign='center';c.textBaseline='middle';c.font='italic 76px Georgia, STSong, SimSun, serif';
  const rows=names.split('  &  ');
  if(c.measureText(names).width>590){
   if(rows.length===2){
    c.font='48px Georgia, STSong, SimSun, serif';
    rows.forEach((row,i)=>c.fillText(row,2048,63+53*i,535));
   }else{
    c.font='64px Georgia, STSong, SimSun, serif';c.fillText(names,2048,89,545);
   }
  }else{
   flake(1811,88,32);flake(2285,88,32);c.fillText(names||'Noël',2048,89,380);
  }
 })
}
export function instrument(scene){
 const root=group(scene);
 const base=group(root);
 for(const [y,rt,rb,h,m] of [[-.073,2.69,2.74,.12,gilt],[-.16,2.77,2.69,.10,walnut],[-.23,2.69,2.61,.07,gold],[-.47,2.6,2.62,.49,enamel],[-.74,2.67,2.76,.11,gold],[-.82,2.77,2.82,.09,walnut],[-.91,2.83,2.78,.11,ink]]){
  cyl(base,m,0,y,0,rt,rb,h,128)
 }
 for(const [y,r,d,m] of [[-.02,2.675,.026,gilt],[-.14,2.759,.025,gold],[-.22,2.69,.031,gilt],[-.28,2.627,.029,gold],[-.70,2.646,.029,gilt],[-.79,2.745,.023,gilt],[-.87,2.81,.032,gold],[-.939,2.812,.019,gilt]])ring(base,m,0,y,0,r,d,144);
 for(let i=0;i<150;i++){
  const a=i*tau/150;ell(base,gilt,2.657*sin(a),-.725,2.657*cos(a),.025)
 }
 bake(base);
 const plate=mesh(root,new T.CylinderGeometry(2.624,2.632,.44,144,1,true,-Math.PI),new T.MeshBasicMaterial({map:band('')}),0,-.487,0);
 const pivot=group(root,2.43,-.491,.64);pivot.rotation.y=-.22;
 function axle(x,r,w,m){const a=cyl(pivot,m,x,0,0,r,r,w,24);a.rotation.z=Math.PI/2}
 axle(.24,.079,.57,gilt);axle(.17,.153,.15,gold);axle(.32,.11,.097,gilt);axle(.52,.12,.114,gold);
 // A toothed driving wheel and a smaller counter-rotating pinion under the key.
 function cog(x,y,r,count){
  const rotor=group(pivot,x,y,0);
  const rim=ring(rotor,gilt,0,0,0,r*.81,r*.13,40);rim.rotation.set(0,Math.PI/2,0);
  const hub=cyl(rotor,gold,0,0,0,r*.33,r*.33,.105,16);hub.rotation.z=Math.PI/2;
  for(let i=0;i<count;i++){
   const a=tau*i/count;
   box(rotor,gold,0,r*.96*cos(a),r*.96*sin(a),.074,r*.24,r*2.7/count).rotation.x=a;
  }
  for(let i=0;i<3;i++)box(rotor,gilt,0,0,0,.058,r*1.57,r*.12).rotation.x=i*Math.PI/3;
  return bake(rotor)
 }
 const wheel=cog(.35,0,.166,16),pinion=cog(.35,.265,.103,10);
 const key=group(pivot,.55,0,0);
 for(const sign of [-1,1]){
  let o=ring(key,gilt,.19,.171*sign,0,.161,.047,48);o.rotation.x=0;o.scale.x=1.19
 }
 box(key,gold,.185,0,0,.43,.071,.091);ell(key,gilt,.38,0,0,.075);bake(key);
 const bubble=new T.SphereGeometry(3,128,80,0,tau,0,Math.acos(-1.38/3));
 const front=mesh(root,bubble,new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{fade:{value:1}},
   vertexShader:`varying vec3 n;varying vec3 v;void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;
   }`,
   fragmentShader:`varying vec3 n; varying vec3 v; uniform float fade;
   float rimLight(float x, float y, float w, float h,vec2 uv,float a){
     vec2 p=uv-vec2(x,y);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
     return exp(-pow(length(p/vec2(w,h)),2.));
   }
   void main(){
     vec3 N=normalize(n),V=normalize(v);float f=1.-max(dot(N,V),0.);
     vec2 uv=N.xy;float b=pow(f,3.2);float rim=pow(f,10.);
     float glass=.029+.59*b+.38*rim;
     vec3 col=mix(vec3(.25,.6,.96),vec3(.94,.99,1.),min(1.,b*2.));
     float a=atan(uv.y,uv.x);
     float r=length(uv);
     float strip=exp(-pow(abs(r-.854)/.014,2.))*smoothstep(2.03,2.30,a)*(1.-smoothstep(2.55,2.75,a));
     strip+=.35*exp(-pow(abs(r-.894)/.008,2.))*smoothstep(1.72,2.1,a)*(1.-smoothstep(2.37,2.47,a));
     float gleam=rimLight(-.6,.52,.105,.28,uv,.80)*.44+rimLight(.74,.24,.058,.24,uv,-.34)*.49+
       rimLight(-.79,.10,.025,.19,uv,.13)*.34+rimLight(-.38,.74,.32,.074,uv,1.96)*.14;
     float refr=exp(-pow(abs(f-.615)/.035,2.))*.22;
     float white=gleam+strip*.81+refr;
     float amber=rimLight(.815,-.29,.044,.22,uv,.42)*.63+rimLight(-.776,-.38,.08,.105,uv,-.5)*.32;
     vec3 rgb=col*glass+vec3(.88,.965,1.)*white+vec3(1.,.72,.34)*amber;
     float alpha=glass+white+amber;
     gl_FragColor=vec4(rgb/alpha,min(.97,alpha)*fade);
   }`
 }),0,1.38,0);front.renderOrder=8;
 const sky=mesh(root,bubble,new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,uniforms:{fade:{value:1}},
   vertexShader:`varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying float y;uniform float fade;void main(){gl_FragColor=vec4(mix(vec3(.28,.51,.73),vec3(.029,.106,.225),smoothstep(-1.,2.8,y)),.82*fade);}`
 }),0,1.38,0);sky.renderOrder=-2;
 let label='';
 return {root,drive(angle){
   key.rotation.x=angle;wheel.rotation.x=angle;pinion.rotation.x=Math.PI/10-angle*1.6;
  },rename(name){
   if(label===name)return;
   label=name;plate.material.map.dispose();plate.material.map=band(name)
  },fade(v){root.visible=v>0;sky.material.uniforms.fade.value=front.material.uniforms.fade.value=v}};
}
