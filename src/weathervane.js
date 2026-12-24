import {drawSnow} from './layout.js';
const $=id=>document.getElementById(id);

// The optional motion listener only exists during a stroll. It compares
// adjacent readings on this device and drops them on exit or tab changes.
export function streetWeather({snow,tip,enabled}){
 const motion=window.DeviceMotionEvent;
 const toggle=$('allowShake'),fall=$('snowFall'),read=$('readSnow');
 let ticket=0,tracking=false,previous=null,until=0,observed=false,timer;
 function flakes(){
  if(!enabled())return;
  snow();
  fall.classList.remove('blowing');void fall.offsetWidth;fall.classList.add('blowing');
 }
 function sample(e){
  if(!tracking||!enabled()||document.hidden)return;
  const a=e.accelerationIncludingGravity??e.acceleration;
  if(!a||![a.x,a.y,a.z].every(Number.isFinite))return;
  observed=true;
  const time=performance.now();
  if(previous&&time-previous.time<310&&time>=until&&Math.hypot(a.x-previous.x,a.y-previous.y,a.z-previous.z)>13){
   flakes();until=time+1300;
  }
  previous={x:a.x,y:a.y,z:a.z,time};
 }
 function stop(){
  ticket++;tracking=false;previous=null;until=0;
  window.removeEventListener('devicemotion',sample);
  clearTimeout(timer);
  toggle.disabled=false;toggle.setAttribute('aria-pressed','false');toggle.textContent='摇一摇';
 }
 function denied(){
  stop();tip('点雪花，也能让雪重新落下来。');
 }
 toggle.onclick=async()=>{
  if(tracking){stop();return}
  if(!enabled())return;
  const id=++ticket;toggle.disabled=true;
  try{
   const granted=motion?.requestPermission?await motion.requestPermission()==='granted':!!motion;
   if(id!==ticket||!enabled()){if(id===ticket)stop();return}
   if(!granted){denied();return}
   toggle.disabled=false;tracking=true;observed=false;toggle.textContent='关闭摇动';toggle.setAttribute('aria-pressed','true');
   window.addEventListener('devicemotion',sample);
   timer=setTimeout(()=>{if(id===ticket&&!observed)denied()},3500);
   tip('轻摇手机，再下一场雪。');
  }catch{if(id===ticket)denied()}
 };
 fall.onclick=flakes;
 window.addEventListener('pagehide',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 function sync(active,paths){
  $('streetTools').hidden=!active;
  toggle.hidden=!(motion&&window.isSecureContext&&matchMedia('(pointer: coarse)').matches);
  if(!active)stop();
  read.hidden=!paths?.length;
  read.onclick=()=>{
   const c=$('readSnowSheet').getContext('2d');
   c.clearRect(0,0,c.canvas.width,c.canvas.height);drawSnow(c,paths);
   $('snowLetter').showModal();
  };
 }
 return {sync,stop};
}
