// Do not reorder. These names map to the numeric IDs in the v6 gift.
export const toys=['fir','snowman','lights','star','box'];
export const toyLabel={fir:'小松树',snowman:'雪人',lights:'灯串',star:'星灯',box:'礼盒'};
export const spotLabel=['西边小径','左侧路灯','左边雪坡','右边雪坡','右侧路灯','东边小径'];
// Independent of the character positions. Keep the six drifts off the railway.
export const plots=[[-1.72,1.16],[-1.27,1.61],[-.755,1.924],[.755,1.924],[1.27,1.61],[1.72,1.16]];
// The lamp meeting sits further west. Follow the curve of the rails so
// the left drift stays beside the couple, even when the camera turns.
const lampPlots=[[-1.78,1.043],[-1.445,1.433],[-1.045,1.75],...plots.slice(3)];
export const plotsFor=place=>place==='lamp'?lampPlots:plots;
export const lineLimit=32,pointLimit=480;

// A pen stroke is sampled by distance. Long strokes and dense touch events
// share the same budget. No timing, pressure or hardware identifiers survive.
export function simplify(path,budget=80){
 if(path.length<2||budget<2)return [];
 const d=[0];
 for(let i=1;i<path.length;i++)d.push(d.at(-1)+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const total=d.at(-1);
 if(total<1.5)return [];
 const n=Math.min(80,budget,Math.max(2,Math.ceil(total/5)+1),path.length),points=[];
 let j=1;
 for(let i=0;i<n;i++){
  const s=i*total/(n-1);
  while(j<path.length-1&&d[j]<s)j++;
  const t=(s-d[j-1])/(d[j]-d[j-1]||1);
  const p=path[j-1].map((x,k)=>Math.max(0,Math.min(255,Math.round(x+t*(path[j][k]-x)))));
  if(!points.length||points.at(-1).some((x,k)=>x!==p[k]))points.push(p);
 }
 return points.length>=2?points:[];
}

export function drawSnow(c,paths,width=c.canvas.width,height=c.canvas.height,light=false){
 c.save();c.lineJoin='round';c.lineCap='round';
 const x=n=>width*(.04+.92*n/255),y=n=>height*(.095+.81*n/255);
 for(const [offset,size,color] of (light?[[0,.042,'#bdf3fc']]:[[.015,.061,'#ffffffd9'],[0,.053,'#61809db3'],[.002,.029,'#32577dd9']])){
  c.save();c.translate(0,offset*height);
  c.lineWidth=Math.max(1,height*size);c.strokeStyle=color;
  for(const path of paths){
   if(!path?.length)continue;
   c.beginPath();c.moveTo(x(path[0][0]),y(path[0][1]));
   for(let i=1;i<path.length-1;i++){
    const [a,b]=path[i],[u,v]=path[i+1];
    c.quadraticCurveTo(x(a),y(b),x((a+u)*.5),y((b+v)*.5));
   }
   c.lineTo(x(path.at(-1)[0]),y(path.at(-1)[1]));c.stroke();
  }
  c.restore();
 }
 c.restore();
}

export const snowBed=place=>({width:1.23,height:.461,z:1.929,y:place==='bridge'?.102:.045,angle:.064});
