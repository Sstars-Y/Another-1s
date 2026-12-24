import * as T from 'three';
import {mesh,tex,rng,sin,tau} from './craft.js';

// Both the inner wall of the globe and the sky beyond the street use
// the same sky coordinates. The shell fades with the glass on the way in.
export function firmament(root){
 const shared={time:{value:0},sky:{value:0}};
 const shell=(radius,order,globe)=>{
  const m=new T.ShaderMaterial({
   transparent:true,side:T.BackSide,depthWrite:false,
   uniforms:{...shared,fade:{value:0},globe:{value:globe?1:0}},
   vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`
    uniform float sky,time,fade,globe;
    varying vec3 dir;
    float hash(vec2 p){
     vec3 n=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
     n+=dot(n,n.yzx+33.33);return fract((n.x+n.y)*n.z);
    }
    float veil(float lon,float y,float drift,float offset){
     float x=lon+drift;
     float fold=sin(x*7.+offset)+.39*sin(x*17.-offset)+.134*sin(x*39.+offset);
     float base=.298+.069*fold+offset*.058;
     float ray=.64+.178*sin(146.*x+.56*fold)+.149*sin(346.*x+13.*fold)+.074*sin(786.*x+drift*41.);
     float dy=y-base;
     return smoothstep(-.061,.008,dy)*exp(-7.9*max(dy,0.))*ray*(.72+.28*cos(11.*x+offset));
    }
    void main(){
     vec3 d=normalize(dir);
     float x=atan(d.x,-d.z);
     float y=d.y*mix(1.,.67,globe);
     float k=smoothstep(.005,.647,y);
     vec3 col=mix(vec3(.23,.354,.53),vec3(.016,.044,.118),k);
     if(sky>.5 && sky<1.5){
      float f=veil(x,y,time*.012,0.);
      float g=veil(x,y,-time*.008,1.87);
      col=mix(vec3(.127,.273,.387),vec3(.012,.032,.144),k);
      col+=mix(vec3(.138,.91,.654),vec3(.29,.38,.89),smoothstep(.31,.56,y))*f;
      col+=vec3(.397,.175,.611)*g;
      col+=vec3(.014,.123,.195)*exp(-9.*abs(y-.37));
     }else if(sky>1.5){
      float ripples=.009*sin(17.*x)+.006*sin(28.*x)+.003*sin(97.*x);
      float altitude=y+ripples;
      col=mix(vec3(1.,.82,.601),vec3(.97,.496,.396),smoothstep(.06,.337,altitude));
      col=mix(col,vec3(.203,.278,.544),smoothstep(.264,.579,altitude));
      col=mix(col,vec3(.045,.072,.172),smoothstep(.512,.909,y));
      float clouds=sin(y*87.+sin(8.*x)*1.24+1.24*sin(22.*x+y*34.))*.5+.5;
      col+=vec3(.11,.105,.105)*smoothstep(.507,1.,clouds)*exp(-17.*abs(y-.31));
      vec3 aim=normalize(vec3(.356,.245,-1.));
      float r=length(d-aim);
      col+=vec3(.194,.207,.254)*exp(-6.3*r)+vec3(.41,.39,.366)*(1.-smoothstep(.036,.042,r));
     }
     vec2 field=d.xz/(1.+max(d.y,0.))*141.;
     vec2 key=floor(field);
     float seed=hash(key);
     vec2 delta=fract(field)-vec2(.155)-.69*vec2(hash(key+4.8),hash(key+3.71));
     float pin=1.-smoothstep(.014,.057+.067*pow(seed,64.),length(delta));
     float stars=pin*step(.918,seed)*smoothstep(.013,sky>1.5?.713:.34,y);
     col+=vec3(.83,.91,1.)*stars*(.79+.21*sin(time*1.14+seed*65.));
     gl_FragColor=vec4(col,fade);
    }`
  });
  const geo=new T.SphereGeometry(radius,72,36,0,tau,0,globe?Math.acos(-1.38/radius):Math.PI);
  const o=mesh(root,geo,m,0,1.38,0);o.renderOrder=order;o.visible=false;
  return o;
 };
 const near=shell(2.989,-1,true),far=shell(22,-5,false);
 return (sky,t,inset)=>{
  shared.sky.value=sky==='aurora'?1:sky==='dawn'?2:0;shared.time.value=t;
  const fade=T.MathUtils.smoothstep;
  const field=fade(inset,.29,.68),glass=(1-fade(inset,.29,.55))*.899;
  near.visible=sky!=='winter'&&glass>0;near.material.uniforms.fade.value=glass;
  far.visible=field>0;far.material.uniforms.fade.value=field;
 };
}
// One continuous, tiling panoramic snow line beyond the houses in the close shot.
export function panorama(root){
 const r=rng(2425),map=tex(4096,512,(c,w,h)=>{
  function ridge(y,depth,paint,period){
   c.beginPath();c.moveTo(0,h);
   for(let x=0;x<=w;x+=4){
    const t=x/w*tau;const k=sin(period*t)+sin(2*period*t+.7)*.39+sin(period*t*4+1.83)*.21;
    c.lineTo(x,y+depth*k+r()*4);
   }
   c.lineTo(w,h);c.closePath();c.fillStyle=paint;c.fill();
  }
  ridge(272,33,'#8097bf55',11);ridge(305,29,'#8ba1c6aa',9);
  function pine(x,y,s,color){
   c.fillStyle=color;c.beginPath();c.moveTo(x,y-s);
   for(let j=0;j<=4;j++){
    const f=(j+1)/5;
    c.lineTo(x+s*f*.22,y-s*(1-f));c.lineTo(x+s*f*.11,y-s*(1-f+.05))
   }
   for(let j=4;j>=0;j--){
    const f=(j+1)/5;
    c.lineTo(x-s*f*.11,y-s*(1-f+.05));c.lineTo(x-s*f*.22,y-s*(1-f))
   }
   c.closePath();c.fill()
  }
  for(let i=0;i<900;i++){
   const x=r()*w;pine(x,365+23*sin(11*tau*x/w),r()*71+25,'#374f7aea')
  }
  ridge(351,12,'#395176',11);
  for(let i=0;i<340;i++){
   const x=r()*w;pine(x,401+17*sin(9*tau*x/w),34+99*r(),'#192e50')
  }
  ridge(393,9,'#253856',12);
  for(let i=0;i<260;i++){
   const x=r()*w,y=391+r()*28;
   c.fillStyle=i%3?'#fff2c8':'#ffb55d';c.fillRect(x,y,2,1.5);
   const bloom=c.createRadialGradient(x,y,0,x,y,7);bloom.addColorStop(0,'#ffbf83a0');bloom.addColorStop(1,'#ffba5700');c.fillStyle=bloom;c.fillRect(x-7,y-7,14,14)
  }
  ridge(420,10,'#768ca9',10);ridge(441,7,'#87a6cb',9);
  const g=c.createLinearGradient(0,443,0,h);g.addColorStop(0,'#93b5da00');g.addColorStop(.84,'#93b5da');g.addColorStop(1,'#93b5da');c.fillStyle=g;c.fillRect(0,443,w,h-443);
 });
 map.wrapS=T.RepeatWrapping;
 const m=new T.MeshBasicMaterial({map,side:T.BackSide,depthWrite:false,transparent:true});
 const p=mesh(root,new T.CylinderGeometry(10,10,7.88,100,1,true),m,0,3.67,0);p.renderOrder=-4;return p
}
