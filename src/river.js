import * as T from 'three'
import {group,mesh,box,cyl,mat,pure,rng,bake,shine} from './craft.js'

const {sin,cos,PI,abs}=Math
const Vec=T.Vector3
const snow=mat(0xc7ddf0),shade=mat(0x89acca), snowcap=mat(0xe3ecf3)
const rail=mat(0x68312a),support=mat(0x492932),copper=mat(0xa9733e)
const stones=[0x70879c,0x8f9fb3,0x9396a4,0x687f99].map(h=>mat(h))
const faces=[0x7e9fc6,0xa1c6d8,0x6c92b3,0x668cb3].map(h=>pure(h))
const evergreen=mat(0x22495c),glow=pure(0xffdb83),lamp=pure(0xfff2bf)

// Each grid is indexed along the bend, then across it. Keep the water's
// baked vertex lighting independent from the materials of the snowy banks.
function strip(g,material,rows,columns,at){
  const pos=[],idx=[],rgb=[]
  for(let i=0;i<=rows;i++)for(let j=0;j<=columns;j++){
    const {x,y,z,color}=at(i,j)
    pos.push(x,y,z)
    if(color)rgb.push(color.r,color.g,color.b)
    if(i && j){
      const k=i*(columns+1)+j,d=k-columns-2
      idx.push(d,k-1,k,d,k,k-columns-1)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  if(rgb.length)geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return mesh(g,geo,material)
}

function timber(g,m,x,y,endX,endY,z,h,d){
  const dx=endX-x,dy=endY-y
  const piece=box(g,m,(x+endX)*.5,(y+endY)*.5,z,Math.hypot(dx,dy)+.007,h,d)
  piece.rotation.z=Math.atan2(dy,dx)
}

function footbridge(root){
  const bridge=group(root,-4.53,0,-2.8)
  bridge.rotation.y=.356
  const deck=x=>.427-.199*x*x
  // Wedge-shaped voussoirs support a continuous cambered deck.
  for(let i=0;i<13;i++){
    const from=PI*(i+.014)/13,to=PI*(i+.986)/13
    const stone=new T.Shape()
    stone.moveTo(.672*cos(from),-.02+.315*sin(from))
    stone.lineTo(.672*cos(to),-.02+.315*sin(to))
    stone.lineTo(.823*cos(to),-.013+.393*sin(to))
    stone.lineTo(.823*cos(from),-.013+.393*sin(from))
    stone.closePath()
    const key=i===6
    mesh(bridge,new T.ExtrudeGeometry(stone,{depth:key ? .53 : .495,bevelEnabled:false}),
      key?stones[1]:stones[(i*3)%4],0,0,key?-.265:-.2475)
  }
  for(const side of [-1,1]){
    for(let j=0;j<3;j++){
      box(bridge,stones[j],side*.851,-.04+.103*j,0,.367-.028*j,.105,.584-.037*j)
    }
    box(bridge,stones[2],side*.849,.206,0,.326,.057,.545)
    // Two snow-capped ramps let the bridge meet the undulating ice banks.
    timber(bridge,support,side*1.001,.192,side*1.205,.025,0,.067,.52)
    timber(bridge,snow,side*1.001,.224,side*1.205,.057,0,.035,.527)
  }
  for(let i=0;i<18;i++){
    const x=i/9-1,X=(i+1)/9-1,h=deck(x),H=deck(X)
    timber(bridge,support,x,h-.036,X,H-.036,0,.082,.528)
    timber(bridge,snow,x,h+.015,X,H+.015,0,.027,.549)
  }
  for(const side of [-1,1]){
    const z=.237*side
    for(let i=0;i<=8;i++){
      const x=(i-4)*.24,y=deck(x)
      const end=i===0||i===8
      const w=end ? .073 : .047
      box(bridge,rail,x,y+.131,z,w,.26,w)
      box(bridge,copper,x,y+.226,z,w+.013,.015,w+.013)
      if(i<8){
        const X=x+.24,H=deck(X)
        timber(bridge,rail,x,y+.254,X,H+.254,z,.037,.054)
        timber(bridge,snowcap,x,y+.279,X,H+.279,z,.022,.062)
        timber(bridge,rail,x,y+.122,X,H+.122,z,.026,.033)
      }
      if(end && side===1){
        box(bridge,support,x,y+.317,z,.104,.071,.097)
        cyl(bridge,copper,x,y+.36,z,.075,.062,.033,6)
        cyl(bridge,lamp,x,y+.44,z,.065,.05,.136,6)
        for(const j of [-1,1])box(bridge,support,x+j*.046,y+.439,z+.033,.009,.143,.01)
        cyl(bridge,support,x,y+.53,z,.019,.099,.067,6)
        cyl(bridge,snowcap,x,y+.551,z,.006,.083,.054,6)
        const light=shine(bridge,x,y+.444,z+.079,.48,0xffaa34,.72)
        light.renderOrder=3
      }else box(bridge,snowcap,x,y+.281,z,w+.026,.039,w+.025)
      if(!end && side===1 && i%2===0)cyl(bridge,glow,x,y+.292,z,.021,.024,.051,7)
    }
  }
  return bridge
}

function spruce(g,x,z,h){
  cyl(g,support,x,.065,z,.028,.046,.29,6)
  for(let j=0;j<4;j++){
    const y=.085+h*j*.183, r=h*(.213-.037*j),height=h*(.403-.018*j)
    const cone=cyl(g,evergreen,x,y+.5*height,z,0,r,height,8)
    cone.rotation.y=j*.36
    const cap=cyl(g,snow,x,y+.592*height,z,0,r*.943,height*.957,8)
    cap.rotation.y=cone.rotation.y
  }
}

export function river(root) {
  const world=group(root)
  world.name='Winter footbridge'
  const rnd=rng(6171)
  // The banks form a single horseshoe beyond the train, leaving the platform
  // entirely free even when the camera pans to an end of its permitted arc.
  const bend=new T.CatmullRomCurve3([
    [-2.1,4.94],[-3.28,2.26],[-3.61,.54],[-4.02,-1.34],[-4.53,-2.8],
    [-5.12,-4.42],[-4.86,-5.96],[-2.46,-7.04],[.15,-7.51],[2.78,-6.89],
    [4.26,-5.05],[4.63,-3.28],[4.34,-1.77],[3.73,.12],[3.29,2.47],[1.89,4.97]
  ].map(([x,z])=>new Vec(x,0,z)))
  function section(t){
    const center=bend.getPoint(t),d=bend.getTangent(t)
    const normal=new Vec(d.z,0,-d.x)
    const width=.78+.07*sin(22*t+.5)+.046*sin(57*t)+.08*sin(PI*t)
    return (v,y)=>{
      const k=v*(width+.064*sin(45*t)+.023*cos(165*t))+.041*sin(61*t)
      return new Vec(center.x+normal.x*k,y,center.z+normal.z*k)
    }
  }
  const rows=156
  const sections=Array.from({length:rows+1},(_,i)=>section(i/rows))
  const dark=new T.Color(0x234461),blue=new T.Color(0x5c92b4),pale=new T.Color(0x8ebdd4)
  const water=new T.MeshBasicMaterial({vertexColors:true})
  strip(world,water,rows,10,(i,j)=>{
    const f=j*.2-1
    const p=sections[i](f,-.065+.0017*sin(i*2+j*.32))
    const a=.34+.31*(1-f*f)+.11*sin(i*.67+j*.13)+.11*rnd()
    const shadow=Math.exp(-((i/rows-4/15)**2)*10900)
    p.color=dark.clone().lerp(blue,a).lerp(pale,.067+.085*sin(j*6.6+i*.36)+.037*rnd())
    p.color.multiplyScalar(1-.53*shadow)
    return p
  })
  for(const side of [-1,1]){
    const profile=[.912,.966,1.019,1.104,1.244,1.409,1.61]
    const levels=[-.072,-.012,.05,.077,.055,.009,-.115]
    strip(world,snow,rows,profile.length-1,(i,k)=>{
      const j=side>0?k:profile.length-1-k
      const wave=.028*sin(i*.52+side)+.017*cos(i*1.316-side)+.017*rnd()
      const v=profile[j]+(j<2?0:wave*.47)
      return sections[i](v*side,levels[j]+(j>0&&j<6?wave:0))
    })
  }
  // Slivers of frost sit just above the ice, with a few small raised floes.
  for(let i=0;i<156;i++){
    const t=.055+.89*rnd(), v=(rnd()-.5)*1.69,p=section(t)(v,-.055)
    const floe=i%9===0
    const ice=floe?cyl(world,shade,p.x,p.y,p.z,.081,.119,.039,6):
      box(world,faces[i%4],p.x,p.y,p.z,.045+rnd()*.226,.003,.009+.018*rnd())
    ice.rotation.y=(rnd()-.5)*.97
    if(floe){
      ice.scale.set(1+rnd()*.6,1,.5+.48*rnd())
      const cap=cyl(world,snowcap,p.x,p.y+.022,p.z,.079,.085,.012,6)
      cap.scale.copy(ice.scale);cap.rotation.y=ice.rotation.y
    }
  }
  const bridge=footbridge(world)
  const glint=pure(0xd9ad73)
  for(const side of [-1,1])for(let i=0;i<9;i++){
    const x=side*(.57+rnd()*.14)
    box(bridge,i%4?glint:glow,x,-.046,.295+i*.088,.017+.106*rnd(),.002,.012+rnd()*.019)
  }
  for(const [x,z,h] of [[-6,-3.49,.81],[-6.37,-3.64,1.27],[-6.22,-4.13,.47],
    [-5.61,-6.58,.96],[-5.1,-7.12,.61],[3.96,-7.49,.81],[4.41,-7.14,.52],
    [5.89,-3.89,1.15],[5.66,-3.34,.71],[5.81,-2.62,1.32],[6.19,-2.67,.88],
    [5.3,-1.19,.53],[4.69,.86,.72],[-4.78,.99,.71]])spruce(world,x,z,h)
  bake(world)
  return world
}
