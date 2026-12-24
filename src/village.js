import * as T from 'three'
import { tex, ease } from './craft.js'

// Miniature buildings share geometry and lacquer colours so identical parts can batch.
const shapes = new Map(), paints = new Map()
const cached = (key, make) => {
  if (!shapes.has(key)) shapes.set(key, make())
  return shapes.get(key)
}
const paint = (hex, glow = false, metal = false) => {
  const id = hex + (glow ? 'lit' : metal ? 'metal' : '')
  if (!paints.has(id)) paints.set(id, glow ? new T.MeshBasicMaterial({ color: hex }) :
    new T.MeshStandardMaterial({ color: hex, metalness: metal ? .32 : 0, roughness: metal ? .34 : .76 }))
  return paints.get(id)
}
const snow = paint(0xf4faff), ice = paint(0xb8cde3), oak = paint(0x532934)
const ebony = paint(0x252334), timber = paint(0x9f5940), fir = paint(0x14625a)
const brass = paint(0xffb456, false, true), cream = paint(0xffd899), scarlet = paint(0xd21d35)
const gold = paint(0xffae44, true), light = paint(0xffe39d, true), lamp = paint(0xfff6c7, true)
const slate = paint(0x28415a)
const unit = new T.BoxGeometry()
const globe = new T.SphereGeometry(1, 8, 5)
const pi = Math.PI

function attach(parent, obj, x, y, z) {
  parent.add(obj)
  obj.position.set(x, y, z)
  if (parent.userData.dynamic) obj.userData.dynamic = true
  return obj
}
function solid(p, geo, mat, x, y, z, w=1, h=1, d=1) {
  const m = attach(p, new T.Mesh(geo, mat), x, y, z)
  m.scale.set(w, h, d)
  return m
}
const box = (p, mat, ...a) => solid(p, unit, mat, ...a)
const bead = (p, mat, x,y,z,w,h=w,d=w) => solid(p, globe, mat, x,y,z,w,h,d)
function coin(p, mat, x, y, z, r, depth, n=24) {
  const geo = cached('coin'+n, () => new T.CylinderGeometry(1,1,1,n))
  const m = solid(p, geo, mat, x,y,z,r,depth,r)
  m.rotation.x = pi/2
  return m
}
function face(p, angle, distance) {
  const f = attach(p, new T.Group(), Math.sin(angle)*distance,0,Math.cos(angle)*distance)
  f.rotation.y = angle
  return f
}
function arch(p, mat, x,y,z, w,h,depth=.012) {
  const s = cached('arch'+[w,h,depth], () => {
    const path = new T.Shape()
    path.moveTo(-w/2,0)
    path.lineTo(-w/2,h-w/2)
    path.absarc(0,h-w/2,w/2,pi,0,true)
    path.lineTo(w/2,0)
    return new T.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:6})
  })
  solid(p,s,mat,x,y,z)
}

function wreath(p, y, z, size) {
  const frame = attach(p, new T.Group(), 0,y,z)
  frame.scale.setScalar(size)
  solid(frame,cached('wreath',()=> new T.TorusGeometry(.8,.25,6,14)),fir,0,0,0)
  for (let i=0; i<6; i++) {
    const a = i*pi/3
    bead(frame,i%2 ? scarlet : brass,.8*Math.cos(a),.8*Math.sin(a),.2,.13)
  }
  for (const j of [-1,1]) {
    bead(frame,scarlet,.28*j,.8,.3,.32,.23,.16).rotation.z = j*.28
    box(frame,scarlet,.21*j,.49,.29,.21,.53,.075).rotation.z = j*.4
  }
}
function door(f) {
  arch(f,cream,0,.046,.001,.267,.43)
  arch(f,oak,0,.046,.013,.226,.406)
  arch(f,timber,0,.046,.025,.192,.389)
  for (const j of [-1,1]) box(f,oak,.046*j,.203,.038,.075,.246,.008)
  arch(f,gold,0,.308,.04,.161,.113)
  box(f,oak,0,.36,.053,.012,.105,.006)
  box(f,oak,0,.343,.054,.161,.011,.006)
  bead(f,brass,.066,.201,.05,.014)
  wreath(f,.24,.054,.063)
  box(f,ice,0,.027,.062,.32,.052,.137)
  box(f,snow,0,.058,.083,.31,.023,.128)
}

function windowPane(f, x,y,w,h, shade, shutters) {
  box(f,oak,x,y,.012,w+.052,h+.054,.03)
  box(f,cream,x,y,.029,w+.027,h+.025,.016)
  box(f,shade,x,y,.04,w,h,.009)
  box(f,gold,x,y-h*.34,.045,w,h*.32,.003)
  box(f,oak,x,y,.05,.013,h,.011)
  box(f,oak,x,y+h*.11,.05,w,.014,.011)
  box(f,timber,x,y-h*.5-.022,.041,w+.079,.039,.098)
  box(f,snow,x,y-h*.5,.073,w+.059,.02,.044)
  if (shutters) for (const j of [-1,1]) {
    const cx = x+j*(w/2+.049)
    box(f,fir,cx,y,.018,.046,h+.018,.02)
    for (const k of [-1,1]) box(f,brass,cx,y+k*h*.34,.031,.044,.013,.012)
  }
}

// A continuous snow cap with soft rolled eaves and a scalloped, overhanging lip.
function icing(phase) {
  const pos=[], indices=[], uv=[]
  const side=[[0,1.25],[.028,1.246],[.056,1.228],[.14,1.13],[.23,1.02],
    [.32,.912],[.41,.806],[.5,.7],[.58,.601],[.616,.552],[.619,.518],[.599,.49],[.568,.486]]
  const ridge=[...side.slice(1).reverse().map(([x,y])=>[-x,y]),...side]
  const rows=[[.456,-.098],[.502,-.077],[.524,-.049],[.53,-.02],[.51,0],[.38,.003],[.22,.006]]
  const cuts=[...rows.map(([z,y])=>[-z,y]),[0,.001],...rows.slice().reverse()]
  const w=ridge.length
  cuts.forEach(([z,dy],j) => {
    ridge.forEach(([x,y],i) => {
      const a=x*24+z*11+phase
      const scallop=Math.pow(.5+.5*Math.cos(a),2)
      const edge=Math.max(0,Math.abs(x)-.48)*6
      const roll=Math.max(0,Math.abs(z)-.4)*7
      pos.push(x, y+dy+Math.cos(13*x+4*z)*.005-(.006+.024*roll+.024*edge)*scallop, z+.007*Math.sin(a)*roll)
      uv.push(i/(w-1),j/(cuts.length-1))
      const k=i+w*j
      if (i && j) indices.push(k-w-1,k-1,k,k-w-1,k,k-w)
    })
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}
function house(p,kind,seed) {
  const wall=paint(({cranberry:0xb93743,teal:0x1e797d,ginger:0xe79850})[kind]||0xa34b3d)
  const beams=kind==='ginger' ? oak : cream
  const gable=cached('gable',()=>{
    const outline=new T.Shape([[-.5,0],[.5,0],[.5,.548],[0,1.15],[-.5,.548]].map(([x,y])=>new T.Vector2(x,y)))
    return new T.ExtrudeGeometry(outline,{depth:.78,bevelEnabled:false})
  })
  solid(p,gable,wall,0,0,-.39)
  box(p,oak,0,.057,0,1.04,.1,.81)
  box(p,beams,0,.526,0,1.034,.043,.818)
  for (const j of [-1,1]) {
    const f=face(p,j===1?0:pi,.39)
    for (const k of [-1,1]) {
      box(f,beams,k*.47,.303,0,.055,.48,.056)
      box(f,beams,k*.209,.798,.014,.036,.631,.04).rotation.z=k*.693
      box(f,beams,k*.236,.636,.014,.022,.19,.029)
      windowPane(f,k*.303,.31,.147,.212,(seed+j*k)%3===0 ? lamp : light,true)
    }
    if (j===1) door(f)
    else windowPane(f,0,.31,.14,.212,light,false)
    box(f,beams,0,.823,.013,.033,.54,.038)
    coin(f,oak,0,.77,.037,.15,.034)
    coin(f,brass,0,.77,.059,.131,.022)
    coin(f,lamp,0,.77,.072,.11,.01)
    for (const r of [0,pi/2]) box(f,oak,0,.77,.081,.015,.22,.012).rotation.z=r
    const flank=face(p,j*pi/2,.5)
    for (const s of [-1,1]) windowPane(flank,s*.179,.307,.192,.223,light,false)
    box(p,oak,j*.298,.813,0,.95,.073,.987).rotation.z=-j*.871
    box(p,timber,j*.298,.817,.488,.953,.075,.025).rotation.z=-j*.871
    for(let i=0;i<7;i++){
      const x=.063+.079*i
      bead(f,i%2===0?gold:lamp,j*x,1.107-1.19*x,.118,.017)
    }
  }
  solid(p,cached('icing'+seed%7,()=>icing(seed)),snow,0,0,0)
  const chimneyX=(seed%2===0?1:-1)*.309
  box(p,oak,chimneyX,1.01,-.222,.145,.413,.147)
  box(p,timber,chimneyX,1.182,-.222,.184,.069,.183)
  bead(p,snow,chimneyX,1.22,-.222,.113,.043,.103)
  box(p,ebony,chimneyX,1.256,-.222,.075,.01,.076)
}

// One mipmapped enamel dial for all three faces. Even in a 24 px view,
// the hour marks are filtered together instead of flickering individually.
function enamel() {
  const map=tex(512,512,c=>{
    c.translate(256,256)
    const glow=c.createRadialGradient(0,-28,0,0,0,256)
    glow.addColorStop(0,'#fffce1')
    glow.addColorStop(.78,'#ffedb9')
    glow.addColorStop(1,'#edb565')
    c.fillStyle=glow
    c.fillRect(-256,-256,512,512)
    c.strokeStyle='#a6632e'
    c.lineWidth=4
    c.beginPath()
    c.arc(0,0,241,0,2*pi)
    c.stroke()
    c.fillStyle='#512b22'
    for(let i=0;i<12;i++){
      if(i%3===0){
        c.beginPath()
        c.moveTo(0,-231);c.lineTo(15,-201);c.lineTo(0,-166);c.lineTo(-15,-201)
        c.fill()
      }else c.fillRect(-9,-223,18,38)
      c.rotate(pi/6)
    }
  })
  return new T.MeshBasicMaterial({map})
}

function clock(f, hands, dial) {
  const h=1.324
  coin(f,oak,0,h,.012,.304,.038,64)
  coin(f,brass,0,h,.038,.285,.024,64)
  coin(f,ebony,0,h,.053,.261,.019,64)
  solid(f,cached('dial',()=>new T.CircleGeometry(.244,64)),dial,0,h,.069)
  const pair=[]
  for(let i=0; i<2; i++){
    const needle=attach(f,new T.Group(),0,h,.082+i*.016)
    needle.userData.dynamic=true
    const len=i ? .162 : .11, w=i ? .021 : .033
    box(needle,ebony,0,len*.4,0,w,len*1.18,.009)
    box(needle,ebony,0,len*.87,0,w*1.12,w*1.12,.01).rotation.z=pi/4
    pair.push(needle)
  }
  hands.push(pair)
  coin(f,oak,0,h,.105,.031,.012,24)
  coin(f,brass,0,h,.114,.017,.009,24)
}

// Adjacent materials meet at a common perimeter. There is no second roof
// behind the snow that could cut through the slope at the finial.
function spire(p) {
  const corners=[[-.89,1],[.89,1],[.97,.97],[1,.89],[1,-.89],[.97,-.97],
    [.89,-1],[-.89,-1],[-.97,-.97],[-1,-.89],[-1,.89],[-.97,.97]]
  const n=corners.length
  function shell(mat,rows){
    const pos=[],idx=[]
    rows.forEach(([y,width],row)=>{
      corners.forEach(([x,z],i)=>{
        pos.push(x*width*.5,y,z*width*.4585)
        if(!row)return
        const a=(row-1)*n+i,b=(row-1)*n+(i+1)%n
        idx.push(a,b,b+n,a,b+n,a+n)
      })
    })
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setIndex(idx)
    geo.computeVertexNormals()
    solid(p,geo,mat,0,0,0)
  }
  const lower=[1.791,1.017], ridge=[1.946,.658], collar=[1.982,.686], peak=[2.502,.102]
  shell(slate,[[1.767,.89],lower])
  shell(snow,[lower,[1.807,1.042],[1.833,1.038],[1.851,1.007],[1.908,.784],ridge])
  shell(brass,[ridge,[1.959,.697],collar])
  shell(snow,[collar,[2.006,.697],[2.032,.669],[2.137,.509],[2.355,.235],peak])
  shell(brass,[peak,[2.532,.085]])
  solid(p,new T.SphereGeometry(.064,24,16),brass,0,2.559,0)
  solid(p,new T.ConeGeometry(.022,.099,16),brass,0,2.639,0)
}

function tower(p) {
  const stone=paint(0xe38b53),brick=paint(0xa5323d)
  box(p,brick,0,.487,0,.699,.943,.624)
  box(p,stone,0,1.324,0,.753,.67,.682)
  for (const [mat,y,w,h] of [[oak,.045,.782,.09],[cream,.109,.748,.052],[oak,.848,.739,.056],
    [timber,.893,.79,.049],[brass,.924,.829,.035],[snow,.96,.859,.041],[slate,.997,.806,.037],
    [oak,1.656,.794,.073],[brass,1.709,.872,.04],[slate,1.76,.937,.065]]) {
    box(p,mat,0,y,0,w,h,w-.072)
  }
  const hands=[],dial=enamel()
  p.userData.setLight=(wake,level)=>{
    const offset=.72*T.MathUtils.clamp((p.position.x+2)*.25,0,1)
    dial.color.setScalar(level*(.09+.91*ease((wake-offset)/.28)))
  }
  for(const j of [-1,1]) for(const k of [-1,1]){
    box(p,cream,j*.329,.493,k*.293,.077,.688,.08)
    for(let i=0;i<5;i++) box(p,stone,j*.323,.19+i*.14,k*.286,.104,.07,.11)
    box(p,oak,j*.357,1.337,k*.32,.082,.654,.09)
  }
  for(let i=0;i<4;i++){
    const f=face(p,i*pi/2,i%2 ? .35 : .312)
    if(!i) door(f)
    for(const j of [-1,1]){
      const x=(!i ? .216 : .124)*j
      const y=!i ? .32 : .203
      arch(f,oak,x,y,.003,.149,.735-y)
      arch(f,cream,x,y+.025,.016,.122,.684-y)
      arch(f,light,x,y+.04,.029,.095,.65-y)
      box(f,oak,x,(y+.72)*.5,.043,.012,.64-y,.007)
      for(const yy of [.46,.579]) box(f,oak,x,yy,.043,.097,.015,.007)
      box(f,snow,x,y+.019,.038,.166,.036,.085)
      box(f,oak,.244*j,.84,.044,.061,.124,.059).rotation.x=.57
    }
    if(!i) {
      coin(f,oak,0,.637,.012,.086,.031)
      coin(f,gold,0,.637,.034,.063,.016)
    }
    const upper=face(p,i*pi/2,i%2 ? .377 : .341)
    if(i!==2) clock(upper,hands,dial)
    else for(const j of [-1,0,1]) {
      arch(upper,oak,j*.177,1.108,.004,.133,.45)
      arch(upper,light,j*.177,1.126,.018,.092,.408)
    }
  }
  p.userData.setTime=fraction=>{
    const delta=(1-T.MathUtils.clamp(fraction,0,1))*pi/30
    for(const [hour,minute] of hands){
      hour.rotation.z=delta/12
      minute.rotation.z=delta
    }
  }
  p.userData.setTime(0)
  spire(p)
}

export function cottage(kind, seed=1) {
  const p=new T.Group()
  p.name='winter-'+kind
  if(kind==='tower') tower(p)
  else house(p,kind,seed)
  return p
}
