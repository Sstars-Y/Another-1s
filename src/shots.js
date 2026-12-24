import {sin,cos,clamp,mix} from './craft.js';

// A lens is specified by the minimum height and width of its subject plane.
// Narrow layouts pull back to keep both people (or both buffers) in view.
export function streetShot(cam,town,s,w,h){
 const kind=s.shot;
 const p=1-(1-clamp((s.shotTime||0)/4.6))**2;
 const pan=Math.max(-1,Math.min(1,(s.orbit||0)+.044*(s.look?.x||0)));
 const rise=.024*(s.look?.y||0);
 const {x,y,z,yaw}=town.meeting;
 const setup={shot:kind};
 function frame(px,py,pz,azimuth,pitch,fov,height,width,row=.384){
  const span=Math.max(height,width*h/w)*(1.084-.084*p);
  const d=span/(2*Math.tan(fov*Math.PI/360));
  const a=pitch+rise,dist=d*cos(a);
  cam.fov=fov;
  cam.setViewOffset(w,h,0,h*(.5-row),w,h);
  cam.position.set(px+dist*sin(azimuth),py+d*sin(a),pz+dist*cos(azimuth));
  cam.lookAt(px,py,pz);cam.updateMatrixWorld();
 }
 switch(kind){
  case 'wide':
   frame(0,1.48,0,-.127+.096*p+.73*pan,.064,53,6.16,3.686,.421);
   break;
  case 'rail': {
   const a=mix(-.319,.007,p);
   setup.turn=.58+a;
   frame(2.33*sin(a)+.024*cos(a),.263,2.33*cos(a)-.024*sin(a),
    a+.294+.208*p+.288*pan,.194,37,1.214,1.164,.413);
   break;
  }
  case 'pair':
   setup.arrive=.649+.044*p;
   frame(x,y+.356,z,yaw-.123+.165*p+.37*pan,.115,39,1.404,1.163,.381);
   break;
  case 'lamp': {
   const light=town.posts[0].position;
   const lamp=town.place==='lamp';
   frame(light.x+(lamp?-.176:.157),light.y-(lamp?.249:.152),light.z-.086,
    -.124+.21*p+.251*pan,.051,37,lamp?1.57:1.424,lamp?1.177:1.016,.371);
   break;
  }
  case 'tree': {
   const [tx,ty,tz]=town.landmarks().tree[0],scale=ty/2.24;
   frame(tx,2.026*scale,tz,-.153+.119*p+.447*pan,-.065,43,4.491*scale,2.448*scale,.467);
   break;
  }
  case 'bench':
   setup.arrive=.456;
   frame(x,y+.285,z-(town.place==='tree'?.424:.274),yaw-.071+.089*p+.173*pan,.197,37,1.482,1.794,.365);
   break;
  case 'window':
   if(town.site==='library'){
    frame(1.239,1.13,-.013,.275-.133*p+.218*pan,-.057,37,1.024,.704,.419);
   }else if(town.site==='coast'){
    frame(.335,1.367,-.029,-.371+.169*p+.319*pan,-.085,39,1.231,.806,.401);
   }else{
    frame(1.382,.508,.852,-.035+.051*p+.096*pan,.083,36,.696,.435,.424);
   }
   break;
  default:return null;
 }
 return setup;
}
