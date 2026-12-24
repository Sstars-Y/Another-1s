// The illuminated name and particle destinations share a single glyph mask.
// Coordinates in this module are logical pixels, including when compositing.
const {min,max,round,ceil,sin,cos,PI}=Math
const fade=(t,a,b)=>{
  const p=min(1,max(0,(t-a)/(b-a)))
  return p*p*(3-2*p)
}
function surface(w,h,read=false){
  const c=document.createElement('canvas')
  c.width=ceil(w); c.height=ceil(h)
  return c.getContext('2d',{willReadFrequently:read})
}
function sprite(ice,star) {
  const c=surface(64,64)
  const g=c.createRadialGradient(32,32,0,32,32,32)
  g.addColorStop(0,'#ffffff')
  g.addColorStop(.133,ice?'#fbfcff':'#fff6c6')
  g.addColorStop(.245,ice?'#b8eaffca':'#ffcb68cd')
  g.addColorStop(.47,ice?'#7ebdff40':'#ff9c213e')
  g.addColorStop(1,ice?'#5993ff00':'#ff7b0000')
  c.fillStyle=g
  c.fillRect(0,0,64,64)
  if(star){
    c.translate(32,32)
    c.fillStyle=ice?'#eefaff':'#fff6c9'
    for(let i=0;i<4;i++){
      const length=i%2?23:32
      c.beginPath();c.moveTo(-3,0);c.lineTo(0,-length);c.lineTo(3,0)
      c.fill()
      c.rotate(PI/2)
    }
  }
  return c.canvas
}
function prepare(name,w,h,ratio){
  let state=122525
  for(const char of name)state=(state*31+char.codePointAt(0))>>>0
  const rand=()=>((state=(state*1664525+1013904223)>>>0)/4294967296)
  const chars=typeof Intl.Segmenter==='function'
    ? Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(name),s=>s.segment)
    : Array.from(name)
  const phone=w<h*.95
  const font=size=>'600 '+size+'px "Songti SC","STSong","SimSun",Georgia,"Noto Serif CJK SC","PingFang SC","Microsoft YaHei","Apple Color Emoji","Segoe UI Emoji",serif'
  const probe=surface(1,1)
  probe.font=font(100)
  const gap=chars.length<5 ? .126 : chars.length<9 ? .069 : .037
  const factor=chars.reduce((sum,ch)=>sum+probe.measureText(ch).width/100,0)+(chars.length-1)*gap
  const size=min(h*(phone ? .068 : .087),w*(phone ? .141 : .081),w*(phone ? .808 : .605)/max(.1,factor),104)
  const scale=min(max(1.5,ratio),2.25,1660/max(1,size*(factor+2.8)))
  const pad=size*1.14
  const width=size*factor
  const W=ceil((width+2*pad)*scale),H=ceil(size*2.54*scale)
  const layer=surface(W,H,true)
  const widthCSS=W/scale,heightCSS=H/scale
  layer.scale(scale,scale)
  layer.font=font(size)
  layer.textBaseline='alphabetic'
  layer.fillStyle='white'
  const met=layer.measureText(name)
  const baseline=heightCSS*.5+((met.actualBoundingBoxAscent-met.actualBoundingBoxDescent)*.5||size*.35)
  const emojis=[]
  let left=(widthCSS-width)*.5
  for(const ch of chars){
    layer.fillText(ch,left,baseline)
    if(/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(ch))emojis.push([ch,left])
    left+=layer.measureText(ch).width+gap*size
  }
  // Sample without replacing previously selected points, including across
  // joined emoji glyphs. This keeps thin strokes and accents represented.
  const mask=layer.getImageData(0,0,W,H).data
  const candidates=[]
  const stride=max(1,round(scale*.62))
  for(let y=0;y<H;y+=stride)for(let x=0;x<W;x+=stride) {
    if(mask[(y*W+x)*4+3]>74)candidates.push(y*W+x)
  }
  const count=min(candidates.length,phone?710:1090,max(390,round(width*size*.082)))
  const points=[]
  const unit=min(1.57,max(.77,min(h/750,w/790)))
  for(let i=0;i<count;i++){
    const k=i+Math.floor(rand()*(candidates.length-i))
    const spot=candidates[k]
    candidates[k]=candidates[i]
    const x=(spot%W+.5-W/2)/scale,y=(Math.floor(spot/W)+.5-H/2)/scale
    const side=(rand()<.78?x>0:rand()>.5)?1:-1
    const seed=rand(),arc=rand(),twist=rand()
    const wait=rand()*.64
    points.push({x,y,side,arc,twist,seed,
      enter:1.4+wait,travel:.75+rand()*.39,
      release:5.54+rand()*.35,drift:.53+rand()*.47,
      sx:side*(width*.29+w*(.268+.306*rand())),
      sy:(arc-.5)*h*.196+side*.032*h,
      tx:x+side*(.033+.215*rand())*w,
      ty:y-h*(.052+.136*rand()),
      radius:(2.48+rand()**2*3.82)*unit,
      ice:rand()<.327,meteor:i%14===0,flash:i%37===0
    })
  }
  // Apply the same warm silver / old gold finish to font and emoji pixels.
  layer.globalCompositeOperation='source-in'
  const gradient=layer.createLinearGradient(0,heightCSS*.5-size*.54,0,heightCSS*.5+size*.56)
  for(const [stop,col] of [[0,'#e2f1ff'],[.24,'#fffef4'],[.53,'#fff2c1'],[.83,'#ffd88c'],[1,'#ffc267']])
    gradient.addColorStop(stop,col)
  layer.fillStyle=gradient
  layer.fillRect(0,0,widthCSS,heightCSS)
  layer.globalCompositeOperation='source-over'
  // Restore interior colours on faces and other multi-colour glyphs.
  for(const [ch,x] of emojis)layer.fillText(ch,x,baseline)
  const halo=surface(W,H)
  // A feathered shadow is kept close to the lettering so the snow and lights
  // behind it stay visible. The halo is rasterized only when the name changes.
  for(const [blur,color] of [[.39,'#06112bf4'],[.16,'#100e23fb'],[.066,'#150c1bea'],[.023,'#331b12e6']]){
    halo.shadowColor=color
    halo.shadowBlur=size*scale*blur
    halo.shadowOffsetY=blur<.08?scale:0
    halo.drawImage(layer.canvas,0,0)
  }
  halo.shadowColor='#ffbc4985';halo.shadowBlur=.107*size*scale
  halo.shadowOffsetY=0
  halo.drawImage(layer.canvas,0,0)
  const veil=surface(W,H)
  veil.translate(W/2,H/2)
  veil.scale(W/2,H/2)
  const shade=veil.createRadialGradient(0,0,0,0,0,1)
  shade.addColorStop(0,'#080f25bf')
  shade.addColorStop(max(.25,min(.76,width/widthCSS*.92)),'#07112698')
  shade.addColorStop(.84,'#08102430')
  shade.addColorStop(1,'#08102000')
  veil.fillStyle=shade;veil.fillRect(-1,-1,2,2)
  return {points,unit,widthCSS,heightCSS,size,width,halo:halo.canvas,veil:veil.canvas}
}

export function skyName(){
  let cache,key
  const sprites=[sprite(false,false),sprite(true,false),sprite(false,true),sprite(true,true)]
  return function draw(ctx,name,w,h,age){
    if(age<=1.4 || age>=6.9 || !(w>0 && h>0))return
    const label=String(name??'').trim()
    if(!label)return
    const ratio=min(2.25,max(1,ctx.canvas.width/w))
    const current=[w,h,ratio,label].join('/')
    if(current!==key){
      cache=prepare(label,w,h,ratio)
      key=current
    }
    const {points,unit,widthCSS:W,heightCSS:H,size,width,halo,veil}=cache
    ctx.save()
    ctx.translate(w*.5,h*.31)
    ctx.globalCompositeOperation='source-over'
    const opacity=ctx.globalAlpha
    const emerge=fade(age,2.43,3.19)*(1-fade(age,5.61,6.22))
    const sweep=(age-3.11)*.655
    ctx.globalAlpha=opacity*.95*fade(age,1.83,2.9)*(1-fade(age,5.7,6.6))
    ctx.drawImage(veil,-W/2,-H/2,W,H)
    if(emerge>0){
      ctx.globalAlpha=emerge*opacity
      ctx.drawImage(halo,-W/2,-H/2,W,H)
    }
    ctx.globalCompositeOperation='lighter'
    ctx.lineCap='round'
    if(emerge>0){
      // A few grains continue drifting just outside the illuminated strokes.
      const reach=width*.5+size*.67
      for(let i=0;i<42;i++){
        const pos=i/41, side=i%2 ? 1 : -1
        const a=age*(1.4+cos(i*21)*.5)+i*54.2
        const x=(pos*2-1)*reach+cos(a)*size*.064
        const y=side*(.36+.26*sin(pos*PI)+.109*sin(i*12.4+a))*size
        const intensity=(.5+.5*sin(a*2.1))**3
        const r=(2.8+intensity*(i%6===0 ? 8 : 3))*unit
        ctx.globalAlpha=opacity*emerge*(.09+.71*intensity)
        ctx.drawImage(sprites[i%6===0?2:i%2],x-r*.5,y-r*.5,r,r)
      }
      for(const side of [-1,1]){
        const k=.5+.5*cos(4.6*age+side*1.19)
        const x=side*(width*.5+size*.387),y=-side*size*.035
        const r=size*(.317+.126*k)
        ctx.globalAlpha=opacity*emerge*(.57+.4*k)
        ctx.drawImage(sprites[2],x-r*.5,y-r*.5,r,r)
      }
    }
    for(const p of points){
      if(age<=p.enter || age>=p.release+p.drift)continue
      const u=min(1,(age-p.enter)/p.travel)
      const v=max(0,(age-p.release)/p.drift)
      const t=1-u,approach=t*t*(1+u),away=v*v
      const phase=(age*2.12+p.twist*6.283)
      const swish=sin(u*PI)
      const stream=sin(PI*u*1.86+p.side*.72)
      const spin=sin(p.arc*PI*2+u*5.6)*size*.29
      const wave=sin(v*5.1+phase)
      const x=p.x+(p.sx-p.x)*approach+(p.tx-p.x)*away+
        p.side*swish*size*.46*cos(u*5.1+p.twist)+(1-v)*v*wave*size*1.28
      const y=p.y+(p.sy-p.y)*approach+(p.ty-p.y)*v+
        swish*(p.side*stream*h*.042+spin)+v*wave*size*.23
      const flicker=(.5+.5*cos(phase*(1.82+p.seed)))**5
      const shimmer=max(0,1-Math.abs((p.x/max(width,1)+.5)-sweep)*7)
      const life=fade(u,0,.22)*(1-fade(v,.43,1))
      const loose=1-emerge
      const strength=loose*(.32+.43*p.seed+.23*flicker)+emerge*(.075+.34*flicker+.39*shimmer)
      const glimmer=p.flash && flicker>.22
      if(!glimmer && strength<.095)continue
      if(p.meteor && (u<.93 || v>.14)){
        const dx=(p.sx-p.x)*t*(1+3*u)-(p.tx-p.x)*2*v
        const dy=(p.sy-p.y)*t*(1+3*u)-(p.ty-p.y)*(v>0?1:0)
          -h*.042*p.side*(cos(PI*u)*PI*stream+swish*PI*1.86*cos(PI*u*1.86+p.side*.72))
        const tail=.029*(.85+p.seed)
        ctx.globalAlpha=opacity*life*strength*.43
        ctx.strokeStyle=p.ice?'#afdbff':'#ffce82'
        ctx.lineWidth=.76*unit
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx*tail,y+dy*tail);ctx.stroke()
      }
      const radius=glimmer?(7+flicker*11)*unit:p.radius*(.86+.24*flicker)
      ctx.globalAlpha=min(1,opacity*life*(glimmer?strength+.32:strength))
      ctx.drawImage(sprites[(glimmer?2:0)+(p.ice?1:0)],x-radius*.5,y-radius*.5,radius,radius)
    }
    ctx.restore()
  }
}
