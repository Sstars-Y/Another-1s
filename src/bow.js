import * as T from 'three'

const pi=Math.PI, sin=Math.sin, cos=Math.cos, V=T.Vector3
const smooth=(v,a,b)=>T.MathUtils.smoothstep(v,a,b)

// A strip is specified by its two selvedges and a continuous pleated cross section.
function fabric(group,material,rows,cols,surface,order) {
  const xyz=[],uv=[],idx=[]
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    const t=i/rows, v=j/cols
    const p=surface(t,2*v-1)
    xyz.push(p.x,p.y,p.z)
    uv.push(t,v)
    if(i&&j){
      const k=i*(cols+1)+j
      idx.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const piece=new T.Mesh(geo,material)
  piece.renderOrder=order
  group.add(piece)
  return piece
}

// Satin highlights follow the folds; the piping stays a consistent physical
// width even when it becomes thinner than a pixel in a distant view.
function satin(part) {
  return new T.ShaderMaterial({
    side:T.DoubleSide,transparent:true,depthWrite:true,
    uniforms:{unwind:{value:0},opacity:{value:1},part:{value:part}},
    vertexShader:`
      varying vec3 N, eye;
      varying vec2 st;
      uniform float part, unwind;
      void main(){
        vec3 p=position;
        if(part<.5){
          float crease=smoothstep(-.22,.012,unwind-uv.x);
          float lift=crease*unwind;
          p.xz*=1.+.15*lift;
          p.y+=lift*(.17*sin(uv.x*21.+unwind*9.)-.27);
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        N=normalMatrix*normal;
        eye=-mv.xyz;
        st=uv;
        gl_Position=projectionMatrix*mv;
      }
    `,
    fragmentShader:`
      varying vec3 N,eye;
      varying vec2 st;
      uniform float part,unwind,opacity;
      void main(){
        if(part<.5 && st.x<unwind)discard;
        vec3 e=normalize(eye),n=normalize(N);
        if(dot(n,e)<0.)n=-n;
        vec3 l=normalize(vec3(-.61,.83,.72));
        vec3 k=normalize(vec3(.71,.21,.68));
        float nl=max(0.,dot(n,l));
        float rim=pow(clamp(1.-dot(n,e),0.,1.),2.);
        float shine=pow(max(0.,dot(n,normalize(l+e))),26.);
        float fold=pow(max(0.,dot(n,normalize(k+e))),48.);
        float range=min(st.y,1.-st.y);
        float aa=clamp(.7*fwidth(st.y),.001,.17);
        float width=part<.5?.058:(part<1.5?.045:.052);
        float edge=1.-smoothstep(width-aa,width+aa,range);
        float stitch=1.-smoothstep(.003,.009+aa*.7,abs(range-width*1.62));
        edge=max(edge,.29*stitch);
        float occlusion=1.;
        if(part>.5 && part<1.5)
          occlusion=(.58+.42*smoothstep(0.,.22,st.x))*(1.-.54*smoothstep(.5,.69,st.x));
        if(part>1.5 && part<2.5)occlusion=.59+.41*smoothstep(.10,.38,st.x);
        if(part<.5)occlusion=.66+.34*smoothstep(.05,.13,st.x);
        float pile=.975+.025*sin(337.*st.y+12.*sin(9.*st.x))*(1.-smoothstep(.003,.024,aa));
        vec3 velvet=vec3(.362,.008,.052)+vec3(.566,.047,.083)*nl;
        velvet+=vec3(.31,.075,.068)*rim+vec3(.34,.178,.134)*shine+vec3(.29,.08,.055)*fold;
        vec3 gold=vec3(.72,.397,.129)+vec3(.37,.463,.386)*nl+vec3(.46,.39,.32)*(shine+fold+rim);
        vec3 col=mix(velvet*pile,gold,edge)*occlusion;
        gl_FragColor=vec4(col,opacity);
      }
    `
  })
}

function path(a) {
  const curve=new T.CatmullRomCurve3(a.map(p=>new V(...p)),false,'catmullrom',.47)
  return t=>curve.getPoint(t)
}

export function bow() {
  const root=new T.Group()
  root.name='Velvet bow'
  const materials=[0,1,2,3].map(satin)
  const wings=[]
  const origin=new V(0,.34,3.12)
  for(const side of [-1,1]) {
    // Two half-belts meet at the knot. Follow the latitude of each row
    // separately, so even the lower edge clears the glass sphere.
    fabric(root,materials[0],112,8,(t,v)=>{
      const a=side*pi*t
      const y=.34+.13*v
      const r=Math.sqrt(3.034**2-y*y)+.005*cos(v*pi*1.6)
      return new V(r*sin(a),y,r*cos(a))
    },9)
    const wing=new T.Group()
    wing.position.copy(origin)
    wings.push(wing)
    root.add(wing)
    const high=path([
      [.05,.065,.118],[.28,.166,.206],[.65,.358,.233],[.914,.436,.14],
      [1.018,.375,-.007],[.93,.25,-.08],[.651,.176,-.094],[.286,.104,-.055],[.052,.05,-.013]
    ])
    const low=path([
      [.05,-.073,.098],[.286,-.111,.223],[.665,-.169,.251],[.953,-.183,.186],
      [1.095,-.118,.057],[1.012,-.067,-.062],[.709,-.045,-.071],[.286,-.051,-.032],[.057,-.05,-.009]
    ])
    fabric(wing,materials[1],72,22,(t,v)=>{
      const p=low(t).lerp(high(t),(v+1)*.5)
      const folds=sin(v*pi*1.63+.24+side*.21)*.053*Math.exp(-5*t)
      p.z+=folds+.057*(1-v*v)*cos(pi*t)+.011*cos(2*pi*v+t*3)
      p.x+=.04*(1-v*v)*sin(pi*t)
      p.x*=side
      p.y+=side*.032*sin(pi*t)
      return p
    },11)
    const center=path([
      [.049,-.03,.035],[.191,-.129,.076],[.334,-.324,.05],[.382,-.515,.11],
      [.49,-.683,.234],[.688,-.799,.237],[.829,-.94,.153]
    ])
    fabric(wing,materials[2],56,18,(t,v)=>{
      const cut=t-.109*(1-Math.abs(v))*smooth(t,.72,1)
      const p=center(cut)
      const tilt=.47+.41*sin(cut*8.1+side*.21)
      const twist=.21+.67*sin(8*cut-.74)
      const width=.088+.088*smooth(cut,.026,.59)
      p.x=side*(p.x+v*width*cos(tilt)*cos(twist))
      p.y=p.y*(1+side*.064)+v*width*sin(tilt)
      p.z+=v*width*sin(twist)+.026*cos(pi*v+4*cut)
      return p
    },10)
  }
  const knot=new T.Group()
  knot.position.copy(origin)
  root.add(knot)
  fabric(knot,materials[3],64,20,(t,v)=>{
    const a=t*pi*2
    const bulge=1-.115*v*v+.029*cos(pi*v*2+.45)
    return new V(v*.15+.023*sin(a),.164*bulge*sin(a),.104+.179*bulge*cos(a))
  },12)
  root.userData.loosen=progress=>{
    const p=T.MathUtils.clamp(progress,0,1)
    root.visible=p<1
    const pull=smooth(p,0,.91), part=smooth(p,.36,1)
    materials[0].uniforms.unwind.value=smooth(p,.135,.991)
    materials[0].uniforms.opacity.value=1-smooth(p,.73,1)
    for(const mat of [materials[1],materials[2]])mat.uniforms.opacity.value=1-smooth(p,.62,.96)
    for(let i=0;i<2;i++){
      const side=i*2-1,wing=wings[i]
      wing.position.set(side*(.38*pull+3.13*part),.34+.088*sin(2*pi*pull)-.6*part,.25*pull+3.12)
      wing.rotation.z=side*(-.18*pull-.94*part)
      wing.rotation.y=-side*.48*part
      wing.scale.set(1+.31*pull-.68*part,1-.41*pull,1-.36*pull)
    }
    const release=smooth(p,.17,.57)
    knot.scale.set(1+.68*pull-.89*release,1-.67*release,1-.43*release)
    knot.rotation.z=.99*release
    knot.position.y=.34-.22*release
    materials[3].uniforms.opacity.value=1-release
    knot.visible=release<1
  }
  root.userData.loosen(0)
  return root
}
