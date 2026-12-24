import * as T from 'three'

// Each mote follows a single continuous trajectory. All coordinates below are
// in CSS pixels, origin at the meeting point, +Y towards the top of the frame.
const particles = /* glsl */`
uniform vec2 screen;
uniform float now, progress, bloom, radius, treeSize, heartSize, density;
attribute vec4 orbit;
attribute vec4 grain;
varying vec3 tint;
varying float flare;
const float PI=3.14159265;
const float TAU=6.28318531;
mat2 turn(float t){
  vec2 k=vec2(cos(t),sin(t));
  return mat2(k.x,k.y,-k.y,k.x);
}
void main(){
  vec4 a=orbit, b=grain;
  float id=position.x;
  float side=sign(position.y);
  float jitter=a.z+b.y-1.;
  float blue=step(0.,side);
  float spark=step(.993,position.z);
  float haze=1.-step(.048,position.z);
  float twinkle=.5+.5*sin(TAU*b.z+now*(1.4+b.y*4.9));
  float glitter=pow(twinkle,7.);
  float size=2.25+3.1*b.w*b.w+1.1*twinkle;
  float power=.36+.51*a.w+.26*glitter;
  vec3 amber=mix(vec3(1.,.36,.066),vec3(1.,.859,.49),a.w*a.w);
  vec3 frost=mix(vec3(.077,.367,1.),vec3(.62,.926,1.),a.w);
  vec3 color=mix(amber,frost,blue);
  vec2 loc=vec2(0.);
  float gap=screen.x*.25*(1.-progress);
  float gather=smoothstep(.56,1.,progress);
  float arrived=smoothstep(.055+.067*b.z,.26+.065*b.z,bloom);
  if(arrived<1.){
    float distanceFromCore=pow(a.x,.77)*(.71+.37*b.x);
    float arc=floor(a.y*4.)*(PI*.5);
    float scatter=step(.75,id);
    float theta=arc+side*(.4*now+progress*4.1-4.25*log(.155+distanceFromCore))
      +jitter*(.21+.4*distanceFromCore+scatter*2.);
    float depth=sin(theta)*distanceFromCore;
    vec2 spiral=vec2(cos(theta),sin(theta)*(.51+.087*sin(now*.29+side)))*distanceFromCore;
    spiral.y+=(b.z-.5)*(.06+scatter*.27);
    spiral=turn(-side*.56+side*progress*1.93+.1*sin(now*.24))*spiral;
    loc=spiral*radius*(1.-.71*gather)+vec2(side*gap,0.);
    power*=.94+.3*depth-.41*scatter;
    size*=.89+.3*depth+.31*distanceFromCore;
    // Two strands crossing at different depths trace the pull between the stars.
    if(id<.127) {
      float s=a.x;
      float winding=TAU*(1.27*s-.163*now)-progress*2.6+PI*blue;
      float taper=sin(PI*s);
      float depth2=cos(winding);
      vec2 strand=vec2(gap*(2.*s-1.),
        min(.34*gap,.344*radius)*taper*sin(winding)+jitter*radius*(.017+.057*b.z));
      loc=mix(strand,loc,smoothstep(.78,1.,progress));
      size*=.87+.15*depth2;
      power*=(.43+.37*progress+.19*depth2)*(.56+.62*taper);
      color=mix(color,vec3(1.,.85,.7),.38*progress);
    }
    power*=1.-.58*gather;
    size*=1.-.18*gather;
  }
  if(bloom>0.){
    // An outward impulse precedes the two streams meeting at the heart's cleft.
    float wave=smoothstep(0.,.295+.035*b.z,bloom);
    float burst=sin(PI*wave);
    float phase=TAU*b.x+side*wave*.94;
    float beat=1.+.024*sin(6.28*now)*smoothstep(.18,.32,bloom);
    float t=PI*a.y+.211*sin(TAU*a.y);
    float s=sin(t);
    vec2 heart=vec2(side*16.*s*s*s,13.*cos(t)-5.*cos(2.*t)-2.*cos(3.*t)-cos(4.*t)+2.5)/32.;
    float dust=step(.734,id);
    float strand=step(id,.195);
    vec2 fuzz=vec2(a.x+b.z-1.,jitter);
    float tilt=TAU*6.*a.y+side*now*2.07;
    heart+=fuzz*(.011+.031*b.w+.20*dust);
    heart+=.018*vec2(cos(tilt),sin(tilt))*strand;
    heart*=1.+.13*burst+.14*dust*(b.w-.5);
    loc=mix(loc,heart*heartSize*beat,arrived);
    loc+=vec2(cos(phase),sin(phase))*burst*(.04+.52*a.x*a.x)*heartSize;
    vec3 rose=mix(vec3(1.,.325,.125),vec3(1.,.87,.51),a.w);
    vec3 silver=mix(vec3(.19,.51,1.),vec3(.86,1.,1.),a.w);
    float transition=.5+.5*tanh(heart.x*7.5);
    color=mix(color,mix(rose,silver,transition),arrived);
    power=mix(power,(.27+.42*glitter+.18*a.w)*(1.-.33*dust),arrived);
    power+=.38*burst;
    size=mix(size,2.15+3.45*b.w*b.w+.83*glitter,arrived);
  }
  if(bloom>.425){
    // The branches are built upwards. The two coloured tracers become a
    // gilded helical garland, rotating with the rest of the tree in 3D.
    float v=pow(a.x,.635);
    float base=1.-step(.105,id);
    float ribbon=step(.105,id)*(1.-step(.305,id));
    float stray=step(.916,id);
    float start=.43+.188*(1.-max(v,base))+.035*b.z;
    float morph=smoothstep(start,start+.294,bloom);
    float spin=now*.42-3.3*(1.-morph);
    float branch=fract(v*6.6+.38);
    float rad=.209*pow(v,.946)*(.767+.24*branch);
    float theta=TAU*b.x+spin;
    rad*=.68+.42*pow(a.w,.51)+.048*cos(theta*11.-spin*11.+a.x);
    float y=.226-.49*v+.011*jitter;
    if(ribbon>.5) {
      theta=TAU*(5.38*v+.029*jitter)+spin+.42;
      rad=.212*v+.009*jitter;
      y+=.004*(b.z-.5);
    }else if(base>.5){
      rad=.193+.055*floor(3.*b.y)+.007*jitter;
      y=-.268+.006*jitter;
    }else if(stray>.5){
      y=.262-.52*a.y+.026*sin(b.x*TAU+now*.78);
      rad=.079+.21*a.x+.14*a.y;
      theta+=.3*now;
    }
    float z=rad*sin(theta);
    float perspective=1./(1.-z*.41);
    vec2 tree=vec2(cos(theta)*rad,y-z*(.083+.032*base))*perspective;
    float peel=sin(PI*morph);
    loc=mix(turn(.49*side*peel)*loc,tree*treeSize,morph);
    loc+=vec2(cos(theta),sin(theta))*(.039+.092*b.z)*peel*treeSize;
    vec3 gold=mix(vec3(1.,.25,.019),vec3(1.,.848,.401),a.w);
    gold=mix(gold,vec3(1.,.795,.403),.65*ribbon);
    if(id>.77 && id<.806) gold=mix(vec3(.21,.49,1.),vec3(.78,.9,1.),b.y);
    if(id>.806 && id<.839) gold=vec3(1.,.081,.044);
    color=mix(color,gold,morph);
    float facing=.5+.5*sin(theta);
    float light=(.38+.57*facing)*(.49+.26*a.z+.44*glitter+.20*ribbon);
    light*=1.-.27*base-.35*stray;
    light*=.62+.49*v;
    power=mix(power,light,morph)+peel*.14;
    size=mix(size,(2.6+3.97*b.w*b.w+.85*glitter)*perspective,morph);
    size*=1.+.12*peel;
  }
  size=mix(size,size*3.47,haze);
  power=mix(power,power*.069,haze);
  size=mix(size,14.+21.*glitter,spark);
  power=mix(power,.32+1.16*glitter,spark);
  color=mix(color,vec3(1.,.96,.81),(.28+.3*glitter)*spark);
  flare=spark;
  float desired=max(.08,size*density);
  gl_PointSize=max(1.15,desired);
  tint=color*power*min(1.,desired*desired);
  gl_Position=vec4(loc*2./screen+vec2(0.,.1),0.,1.);
}
`

const mote = /* glsl */`
varying vec3 tint;
varying float flare;
void main(){
  vec2 q=abs(gl_PointCoord*2.-1.);
  float r2=dot(q,q);
  if(r2>1.) discard;
  float light=exp2(-13.7*r2)+.162*exp2(-5.1*r2);
  if(flare>.5){
    float k=min(q.x,q.y);
    light=exp2(-110.*r2)+.27*exp2(-10.*r2)
      +.64*exp2(-71.*k-3.1*(q.x+q.y));
  }
  vec3 c=light*tint;
  gl_FragColor=vec4(c,min(1.,max(c.r,c.b)*.82));
}
`

// Large soft glows are quads, not oversized WebGL points. This keeps highlights
// consistent on integrated GPUs where hardware point size may be limited.
const plane = /* glsl */`
uniform vec2 screen;
uniform vec4 frame;
varying vec2 point;
void main() {
  point=position.xy;
  gl_Position=vec4(2.*(frame.xy+position.xy*frame.zw)/screen+vec2(0.,.1),0.,1.);
}
`
const glow = /* glsl */`
uniform vec3 ink;
uniform float shape;
varying vec2 point;
void main(){
  float rr=dot(point,point);
  if(rr>1.) discard;
  float v=exp2(-7.*rr)-.0078;
  if(shape>.5 && shape<1.5){
    vec2 p=abs(point);
    v=.63*v+1.61*exp2(-94.*rr)
      +.77*exp2(-124.*p.y-4.9*p.x)+.37*exp2(-88.*p.x-7.*p.y);
  }else if(shape>1.5 && shape<2.5) {
    float angle=atan(point.x,point.y)+.00001;
    float sector=mod(angle+.62831853,1.25663706)-.62831853;
    float a=abs(sector);
    float edge=.461*.58778525/(.461*sin(.62831853-a)+sin(a));
    float r=length(point);
    float inside=1.-smoothstep(edge-.023,edge+.005,r);
    float facet=.99-.45*step(0.,sector)+.23*cos(2.*angle);
    v=.29*v+inside*(facet+.7*(1.-r)+.43*exp2(-56.*abs(r-edge)));
  }else if(shape>2.5){
    float ring=abs(sqrt(rr)-.864);
    v=exp2(-ring*50.)+.31*exp2(-11.*ring);
  }
  vec3 col=ink*v;
  gl_FragColor=vec4(col,min(1.,max(col.r,col.b)*.8));
}
`

export function galaxy(canvas) {
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:false,premultipliedAlpha:true})
  renderer.setClearColor(0,0)
  const scene=new T.Scene(), camera=new T.Camera()
  const blend={transparent:true,depthWrite:false,depthTest:false,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor}
  const value=x=>({value:x})
  const screen=value(new T.Vector2(1,1))
  const uniforms={screen,now:value(0),progress:value(0),bloom:value(0),radius:value(1),
    heartSize:value(1),treeSize:value(1),density:value(1)}
  const geo=new T.BufferGeometry(), count=24800
  let seed=122461
  function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0; return (seed+.5)/4294967296}
  for(const [name,n] of [['position',3],['orbit',4],['grain',4]]){
    const arr=new Float32Array(count*n)
    for(let i=0;i<arr.length;i++)arr[i]=random()
    if(name==='position')for(let i=0;i<count;i++)arr[i*3+1]=(i&1)?-1:1
    geo.setAttribute(name,new T.BufferAttribute(arr,n))
  }
  const cloud=new T.Points(geo,new T.ShaderMaterial({uniforms,vertexShader:particles,fragmentShader:mote,...blend}))
  cloud.frustumCulled=false
  cloud.renderOrder=1
  scene.add(cloud)
  const quad=new T.PlaneGeometry(2,2), lamps=[]
  let index=0
  function shine(x,y,w,h,r,g,b,level,shape=0){
    if(level<.001)return
    let obj=lamps[index]
    if(!obj){
      const u={screen,ink:value(new T.Vector3()),shape:value(0),frame:value(new T.Vector4())}
      obj=new T.Mesh(quad,new T.ShaderMaterial({uniforms:u,vertexShader:plane,fragmentShader:glow,...blend}))
      obj.frustumCulled=false
      lamps[index]=obj
      scene.add(obj)
    }
    obj.visible=true
    const u=obj.material.uniforms
    u.frame.value.set(x,y,w,h)
    u.ink.value.set(r*level,g*level,b*level)
    u.shape.value=shape
    index++
  }
  const clamp=x=>Math.max(0,Math.min(1,x))
  const ease=(x,a,b)=>{const f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
  let orbitPixels=1,heartPixels=1,treePixels=1
  const resize=(w,h,dpr=1)=>{
    w=Math.max(1,w);h=Math.max(1,h)
    const ratio=Math.max(.5,Math.min(2,dpr,Math.sqrt(3850000/(w*h))))
    renderer.setPixelRatio(ratio)
    renderer.setSize(w,h,false)
    screen.value.set(w,h)
    uniforms.radius.value=Math.min(w*.205,h*.227)
    uniforms.treeSize.value=Math.min(h,w*1.55)
    uniforms.heartSize.value=Math.min(h*.531,w*.745)
    // Keep surface brightness constant as two compact galaxies expand to fill
    // a portrait screen. The outer rings fit within the narrowest dimension.
    const pixelScale=t=>ratio*Math.min(1.95,Math.max(.315,t))
    orbitPixels=pixelScale(Math.min(h/768,w/934))
    heartPixels=pixelScale(uniforms.heartSize.value/408)
    treePixels=pixelScale(uniforms.treeSize.value/768)
  }
  function draw(now=0,progress=0,bloom=0){
    const b=clamp(bloom), p=b>0?1:clamp(progress)
    uniforms.now.value=now
    uniforms.progress.value=p
    uniforms.bloom.value=b
    uniforms.density.value=orbitPixels+(heartPixels-orbitPixels)*ease(b,.08,.275)
      +(treePixels-heartPixels)*ease(b,.47,.83)
    index=0
    const R=uniforms.radius.value, S=uniforms.treeSize.value, H=uniforms.heartSize.value
    const reveal=ease(b,.038,.222), pulse=1+.073*Math.cos(now*3.81)
    const split=screen.value.x*.25*(1-p), together=ease(p,.58,1)
    for(const side of [-1,1]){
      const x=split*side, [red,green,blue]=side<0?[1,.425,.108]:[.115,.49,1]
      const light=(1-reveal)*pulse
      shine(x,0,1.49*R,1.14*R,red,green,blue,light*.24)
      shine(x,0,.67*R,.63*R,red,green,blue,light*.53)
      shine(x,0,.63*R,.48*R,red,green,blue,light*.87,1)
      shine(x,0,.19*R,.19*R,1,.94,.81,light*.91)
      shine(x,0,.98*R,.017*R,red,green,blue,light*.39)
    }
    shine(0,0,R*1.9,R*.6,1,.8,.61,together*(1-reveal)*.19)
    const explosion=Math.sin(Math.PI*ease(b,0,.268))
    shine(0,0,H*1.52,H*.83,1,.69,.36,explosion*.48,1)
    shine(0,0,H*.79,H*.79,1,.91,.74,explosion*.31)
    const wave=H*(.056+.72*ease(b,0,.255))
    shine(0,0,wave,wave,.85,.851,1,explosion*.15,3)
    const love=ease(b,.16,.3)*(1-ease(b,.46,.682))
    shine(-.211*H,.11*H,.542*H,.557*H,1,.29,.104,.204*love*pulse)
    shine(.211*H,.11*H,.542*H,.557*H,.131,.463,1,.233*love*pulse)
    shine(0,-.28*H,.411*H,.352*H,1,.595,.421,.214*love)
    const tree=ease(b,.537,.892)
    shine(0,-.094*S,.36*S,.423*S,1,.406,.042,.182*tree)
    shine(0,-.265*S,.43*S,.084*S,1,.433,.062,.39*tree)
    const star=ease(b,.804,.93), top=.245*S
    const flash=Math.sin(star*Math.PI)
    const radius=S*(.04+.012*flash)
    shine(0,top,.221*S,.199*S,1,.491,.059,star*.487*pulse+flash*.28)
    shine(0,top,.255*S,.159*S,1,.703,.184,star*.49+flash*.55,1)
    shine(0,top,radius,radius,1,.78,.3,star,2)
    shine(0,top,S*.41,S*.025,1,.88,.521,.35*flash)
    for(let i=index;i<lamps.length;i++)lamps[i].visible=false
    renderer.render(scene,camera)
  }
  function dispose(){
    for(const l of lamps)l.material.dispose()
    quad.dispose()
    cloud.material.dispose()
    geo.dispose()
    renderer.dispose()
  }
  return {resize,draw,dispose}
}
