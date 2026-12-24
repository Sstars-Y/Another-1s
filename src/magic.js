import {frozenFireworks} from './midnight.js';
import {sin,cos,clamp,ease,mix,tau,rng} from './craft.js';
import {skyName} from './stardust.js';
export function magic(canvas){
 const ctx=canvas.getContext('2d'),rand=rng(1225061);
 const paintName=skyName();
 let mist=null;
 let w,h,d,seedTime=0,traces=[],makers=[],squall=0,touch=null;
 const flurries=Array.from({length:300},(_,i)=>({x:rand(),y:rand(),a:rand()*6.283,s:.4+rand()**3*2,b:.24+rand()*.72}));
 function resize(W,H,D){w=W;h=H;d=D;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0)}
 function diamond(x,y,r,color,alpha=1){
  ctx.globalAlpha=clamp(alpha);ctx.fillStyle=color;
  ctx.beginPath();ctx.moveTo(x-r,y);ctx.quadraticCurveTo(x-.11*r,y-r*.1,x,y-r*1.42);
  ctx.quadraticCurveTo(x+r*.11,y-r*.1,x+r,y);ctx.quadraticCurveTo(x+r*.11,y+r*.1,x,y+r*1.42);
  ctx.quadraticCurveTo(x-.11*r,y+r*.1,x-r,y);ctx.fill();
 }
 function orb(x,y,r,col,a){ctx.globalAlpha=clamp(a);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
 function halo(x,y,r,color,a){
  const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,color);gr.addColorStop(1,'transparent');ctx.globalAlpha=clamp(a);ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 function trail(x,y,camera=false,pinched=false){
  touch={x,y,camera,pinched,start:seedTime};
  for(let i=0;i<3;i++)traces.push({x:x*w,y:y*h,dx:(rand()-.5)*38,dy:rand()*35,start:seedTime,r:rand()*3+1});
  if(traces.length>185)traces.splice(0,traces.length-185);
 }
 function warm(x,y){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  mist={x,y,start:seedTime};burst(x,y,'heart');
 }
 function burst(x,y,kind='star',delay=0){
   const n=kind==='heart'?165:98,size=Math.min(w,h)*(.133+rand()*.082);
   const col=kind==='heart'?'#ff99a2':['#ffe3a7','#bdeaff','#ffad60','#ffc6ab'][Math.floor(rand()*4)];
   for(let i=0;i<n;i++){
    const a=i*tau/n;let dx=cos(a),dy=sin(a),v=rand()*.94+.08;
    if(kind==='heart'){
       dx=Math.pow(sin(a),3);dy=-(13*cos(a)-5*cos(a*2)-2*cos(a*3)-cos(a*4))/16;v=.91+rand()*.14
    }
    makers.push({x:x*w,y:y*h,dx:dx*v*size,dy:dy*v*size,size:rand()*1.6+.6,start:seedTime+delay+rand()*.07,col});
   }
 }
 function stars(){for(let i=0;i<12;i++){let x=(.1+.95*rand())*w,y=rand()*h*.42;makers.push({x,y,dx:-w*.47,dy:h*.37,size:2,start:seedTime+rand()*1.4,col:'#fff8d5',shoot:true})}}
 function crystal(x,y,t){
  const radius=Math.min(w,h)*.067*ease((t-.26)/.48);
  if(radius<1)return;
  y-=radius*.82;
  halo(x,y,radius*1.55,'#95cfff',.29);
  ctx.save();ctx.translate(x,y);ctx.rotate(t*.28);
  ctx.globalAlpha=.95;ctx.strokeStyle='#c3edff';ctx.lineWidth=Math.min(2,radius*.042);
  for(let i=0;i<6;i++){
    ctx.rotate(tau/6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-radius);
    for(const [length,span] of [[.19,.19],[.45,.26],[.68,.17]]){
     const a=length*radius,b=span*radius;
     ctx.moveTo(-b,-a-b*.8);ctx.lineTo(0,-a);ctx.lineTo(b,-a-b*.8)
    }
    ctx.stroke();diamond(0,-radius,2+sin(4*t+i),'#ffebbc',.9)
  }
  ctx.restore();diamond(x,y,radius*.16,'#fff5de')
 }
 function draw({time,weather,phase,wind,inset,galaxy,screenHands,age,recipient,mode,hold,gripTime,snow,burstTime=0,frozen=false}){
  seedTime=time;ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
  for(let i=0;i<flurries.length;i++){
   const p=flurries[i],distance=galaxy>0?.07:.2, q=sin(p.a+weather*.34),v=sin(weather*1.3+p.a*7);
   let x=(p.x+q*.017+distance*squall*cos(p.a)+1)%1*w;
   let y=((p.y+weather*p.s*.012+1)%1)*h;
   if(!galaxy&&i>86&&inset<.2)continue;
   if(!galaxy&&i>(snow==='heavy'?270:snow==='light'?50:155)+145*squall&&inset>=.2)continue;
   if(hold){
    const dx=hold.x*w-x,dy=hold.y*h-y;
    const pull=(.63+.22*sin(time*2+i))*ease(gripTime/.75)*Math.exp(-(dx*dx+dy*dy)/(w*h*.04));
    x+=dx*pull;y+=dy*pull;
   }
   const intensity=galaxy?.81:inset>.3?.54:.25;
   const size=p.s*(galaxy?.64:1);
   if(i%11===0){diamond(x,y,size*2.21,'#ffdf94',p.b*(.53+.35*v));halo(x,y,size*6,'#ffc171',.14)}
   else orb(x,y,size,'#eaf5ff',p.b*(.95+.2*v)*intensity);
  }
  if(mist){
   const t=(time-mist.start)/1.2;
   if(t>=1)mist=null;
   else{
    const r=Math.min(w,h)*(.13+t*.17);
    const x=mist.x*w,y=mist.y*h-r*t*.24;
    halo(x,y,r,'#c4f4ff',.4*(1-t));
    for(let i=0;i<3;i++)halo(x+sin(i*5+t)*r*.23,y+cos(i*4+t)*r*.14,r*.7,'#ffe5b4',.19*(1-t));
   }
  }
  if(hold)crystal(hold.x*w,hold.y*h,gripTime);
  if(!frozen)squall*=.959;
  if(burstTime>0&&burstTime<3){ctx.globalAlpha=1;frozenFireworks(ctx,w,h,burstTime)}
  if(phase==='enter'){
   for(let i=0;i<3;i++){
    const p=clamp((inset-i*.08)/.82);
    if(p<=0||p>=1)continue;
    ctx.globalAlpha=(1-p)*ease(p/.23)*.4;ctx.lineWidth=1.25;ctx.strokeStyle=i===2?'#ffdfaf':'#b2daff';
    ctx.beginPath();ctx.arc(w*.5,h*.47,Math.min(w,h)*(.08+p*.64),0,tau);ctx.stroke()
   }
  }
  if(phase==='wind'||phase==='enter'){
   for(let i=0;i<wind*90;i++){const f=i/90,a=f*tau+time*.35;diamond(w*.5+sin(a)*Math.min(h*.32,w*.431),h*.47+cos(a)*Math.min(h*.32,w*.431),1.2+sin(a*4+time)*1.1,'#ffdb90',.55+.38*cos(a+time))}
  }
  traces=traces.filter(t=>time-t.start<.7);
  for(const t of traces){
   const v=(time-t.start)/.7;diamond(t.x+t.dx*v,t.y+t.dy*v,t.r*(1-v),'#ffdc8b',.85*(1-v))
  }
  if(touch&&time-touch.start<.22){
   const x=touch.x*w,y=touch.y*h;
   halo(x,y,32,'#ffca69',.34);diamond(x,y,6,'#fff5d2')
  }
  if(screenHands?.length===2){
   const [a,b]=screenHands;
   for(let i=1;i<=26;i++){
    const t=i/27,q=sin(t*Math.PI),pulse=sin(4*time-10*t);
    diamond(mix(a.x,b.x,t)*w,mix(a.y,b.y,t)*h+q*pulse*9,1.3+q,t<.5?'#ffca77':'#a5d9ff',.44+.28*pulse)
   }
  }
  if(screenHands)for(const p of screenHands){
   ctx.strokeStyle=p.pinch?'#ffbd4c':'#ffe9be';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x*w,p.y*h,p.pinch?7:17,0,tau);ctx.globalAlpha=.92;ctx.stroke();
   diamond(p.x*w,p.y*h,4,'#ffe6c0')
  }
  makers=makers.filter(t=>time-t.start<2.12);
  for(const m of makers){
   const t=(time-m.start)/2.12;if(t<0)continue;
   const f=m.shoot?t:1-(1-t)**4,x=m.x+f*m.dx,y=m.y+f*m.dy+(m.shoot?0:t*t*h*.1),a=1-ease((t-.4)/.6);
   orb(x,y,m.size,m.col,a);
   ctx.strokeStyle=m.col;ctx.globalAlpha=a*.52;ctx.lineWidth=m.size*.71;ctx.beginPath();ctx.moveTo(x,y);
   const k=m.shoot?.13:.058*(1-t)**3;ctx.lineTo(x-m.dx*k,y-m.dy*k-(m.shoot?0:t*4));ctx.stroke();
   if(m.size>1.89)halo(x,y,8,m.col,a*.43)
  }
  if(phase==='fire'&&mode==='hug'){
   const R=Math.min(w*.36,h*.265);
   for(let i=0;i<100;i++){
    const t=i/100,a=age*3-t*10,r=R*(.8+.2*cos(age*3+t*2));
    const x=.5*w+r*sin(a),y=h*(.67-.22*t)+.14*r*cos(a);
    diamond(x,y,(1.+2.5*sin(7*i+age)**4),i%3?'#ffcd61':'#fff1c4',(.35+.3*cos(a))*ease(age/1.8)*(1-ease((age-5)/2)));
   }
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(phase==='fire')paintName(ctx,recipient,w,h,age)
 }
 return {resize,trail,draw,burst,warm,stars,wind(){squall=Math.min(.96,squall+.28)},clear(){makers=[];traces=[];squall=0;mist=null}}
}
