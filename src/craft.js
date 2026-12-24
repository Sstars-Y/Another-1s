import * as T from 'three';
export const tau=Math.PI*2, sin=Math.sin, cos=Math.cos, mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.min(1,Math.max(0,t)), ease=t=>(t=clamp(t),t*t*(3-2*t));
export function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
export function at(g,m,x=0,y=0,z=0){g.add(m);m.position.set(x,y,z);return m}
export const group=(g,x,y,z)=>at(g,new T.Group(),x,y,z), mat=(color,metalness=0,roughness=.55)=>new T.MeshStandardMaterial({color,metalness,roughness}), pure=color=>new T.MeshBasicMaterial({color});
export const mesh=(g,s,m,...pos)=>at(g,new T.Mesh(s,m),...pos);
const ball=new T.SphereGeometry(1,10,7), cube=new T.BoxGeometry();
export function ell(g,m,x,y,z,a,b=a,c=a){let o=mesh(g,ball,m,x,y,z);o.scale.set(a,b,c);return o}
export function box(g,m,x,y,z,a,b,c){let o=mesh(g,cube,m,x,y,z);o.scale.set(a,b,c);return o}
export function cyl(g,m,x,y,z,a,b,h,n=32){return mesh(g,new T.CylinderGeometry(a,b,h,n),m,x,y,z)}
export function ring(g,m,x,y,z,r,d,n=96){let o=mesh(g,new T.TorusGeometry(r,d,8,n),m,x,y,z);o.rotation.x=Math.PI/2;return o}
export function wire(g,m,path,r=.01,n=50){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v))),n,r,6,false),m)}
export function tex(w,h,paint){const cvs=document.createElement('canvas');cvs.width=w;cvs.height=h;paint(cvs.getContext('2d'),w,h);const t=new T.CanvasTexture(cvs);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
// Combine rigid pieces by material properties; keep clock hands and transparent subjects independent.
export function bake(root){
 root.updateWorldMatrix(true,true);
 const base=root.matrixWorld.clone().invert(), batches=new Map(), old=[];
 root.traverse(o=>{
  if(!o.isMesh||o.userData.dynamic||o.material.transparent||o.material.map||!o.material.color||o.material.vertexColors||o.material.isShaderMaterial)return;
  const m=o.material, a=o.geometry.attributes;
  const basic=!!m.isMeshBasicMaterial||m.emissiveIntensity>1.1;
  const key=basic?'glow':m.metalness>.4?'metal':'matter';
  if(!batches.has(key))batches.set(key,{pos:[],col:[],norm:[],ind:[]});
  const b=batches.get(key), off=b.pos.length/3, matrix=new T.Matrix4().multiplyMatrices(base,o.matrixWorld),normal=new T.Matrix3().getNormalMatrix(matrix),v=new T.Vector3();
  for(let i=0;i<a.position.count;i++){
   v.fromBufferAttribute(a.position,i).applyMatrix4(matrix);b.pos.push(v.x,v.y,v.z);
   v.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal);b.norm.push(v.x,v.y,v.z);b.col.push(m.color.r,m.color.g,m.color.b);
  }
  const idx=o.geometry.index;
  if(idx){for(const k of idx.array)b.ind.push(k+off)}else for(let k=0;k<a.position.count;k++)b.ind.push(k+off);
  old.push(o)
 });
 old.forEach(o=>o.removeFromParent());
 for(const [key,b] of batches){
  const geo=new T.BufferGeometry();
  for(const [name,values] of [['position',b.pos],['color',b.col],['normal',b.norm]])geo.setAttribute(name,new T.Float32BufferAttribute(values,3));
  geo.setIndex(b.ind);
  const m=key==='glow'?pure(0xffffff):key==='metal'?mat(0xffffff,.53,.28):mat(0xffffff,.02,.76);
  m.vertexColors=true;
  const obj=mesh(root,geo,m);obj.userData.paint=key;
 }
 return root;
}
const radial=tex(128,128,(c,w,h)=>{
 let g=c.createRadialGradient(64,64,0,64,64,64);for(const [p,a] of [[0,1],[.08,.85],[.2,.55],[.46,.19],[.75,.045],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+a+')');c.fillStyle=g;c.fillRect(0,0,w,h);
});
export function shine(g,x,y,z,s,tint=0xffaf36,opacity=.75){
 const m=new T.SpriteMaterial({map:radial,color:tint,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending});
 const a=at(g,new T.Sprite(m),x,y,z);a.scale.set(s,s,1);a.renderOrder=4;return a
}
const shadeMap=tex(128,128,(c,w,h)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.45,'#ffffffba');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,w,h)});
const sm=new T.MeshBasicMaterial({map:shadeMap,transparent:true,color:0x172745,opacity:.46,depthWrite:false});
export function shadow(g,x,z,w,d){const a=mesh(g,new T.PlaneGeometry(w,d),sm,x,.009,z);a.rotation.x=-Math.PI*.5;return a}
export function star(g,x,y,z,r){
 const s=new T.Shape();
 for(let i=0;i<10;i++){const a=i*tau/10,k=r*(i%2?.47:1);s[i?'lineTo':'moveTo'](k*sin(a),k*cos(a))}
 s.closePath();
 const a=mesh(g,new T.ExtrudeGeometry(s,{depth:.04,bevelThickness:.018,bevelSize:.012,bevelSegments:2}),pure(0xffe8a0),x,y,z);
 shine(g,x,y,z+.09,r*5,0xffb036,.87);return a
}
