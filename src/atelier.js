// The room stays out of focus. Paint once, then update only the foreground scene.
export function paintRoom(canvas,cx,baseY,r) {
  const {width:W,height:H}=canvas
  if (!W || !H || !(r>0)) return
  const c=canvas.getContext('2d')
  const small=cx<W*.585, horizon=baseY-.21*r, u=Math.min(H,W)/810
  let state=161225
  const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
  const mix=(min,max)=>min+rnd()*(max-min)
  const {PI,sin,cos}=Math
  function gradient(g, stops){
    for (let i=0;i<stops.length;i++) {
      const s=stops[i]
      if (Array.isArray(s))g.addColorStop(s[0],s[1])
      else g.addColorStop(i/(stops.length-1),s)
    }
    return g
  }
  function fill(ctx,paint,x=0,y=0,w=W,h=H){
    ctx.fillStyle=paint
    ctx.fillRect(x,y,w,h)
  }
  function fade(ctx,x,y,w,h,stops,horizontal=false){
    fill(ctx,gradient(ctx.createLinearGradient(x,y,x+(horizontal?w:0),y+(horizontal?0:h)),stops),x,y,w,h)
  }
  function pool(ctx,x,y,rx,ry,stops) {
    if(rx<=0 || ry<=0) return
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(rx,ry)
    const g=gradient(ctx.createRadialGradient(0,0,0,0,0,1),stops)
    fill(ctx,g,-1,-1,2,2)
    ctx.restore()
  }
  function line(ctx,x,y,X,Y,w,color) {
    ctx.strokeStyle=color
    ctx.lineWidth=w
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(X,Y)
    ctx.stroke()
  }
  function layer(scale=1) {
    const src=document.createElement('canvas')
    src.width=Math.max(1,Math.round(W*scale))
    src.height=Math.max(1,Math.round(H*scale))
    const ctx=src.getContext('2d')
    ctx.scale(src.width/W,src.height/H)
    return ctx
  }
  function develop(ctx,blur) {
    c.save()
    if(blur>.2)c.filter='blur('+blur+'px)'
    c.drawImage(ctx.canvas,0,0,W,H)
    c.restore()
    ctx.canvas.width=ctx.canvas.height=1
  }
  c.save()
  c.resetTransform()
  c.globalCompositeOperation='source-over'
  c.globalAlpha=1
  c.filter='none'
  fill(c,'#061021')
  const bg=layer(Math.min(1,1040/W))
  fade(bg,0,0,W,H,['#08142c','#25466b','#42618b','#182d4a','#081123'])
  pool(bg,cx-.48*r,baseY-1.29*r,2*r,1.55*r,['#75adcdcf','#568cc088','#27568600'])
  pool(bg,cx+1.34*r,baseY-.81*r,r,r,['#9976978a','#806d8b00'])
  // Low, layered streaks of moonlit cloud.
  for (let j=0;j<5;j++){
    const mid=horizon*(.23+j*.14)
    for (let i=0;i<14;i++) {
      const x=W*rnd()
      const y=mid+sin(4*x/W+j)*.063*H+mix(-.05,.05)*H
      pool(bg,x,y,mix(.17,.41)*r,mix(.044,.15)*r,
        j%2?['#92bbdd19','#acc8df00']:['#08142c21','#08142c00'])
    }
  }
  // Fir silhouettes, seen through a second pane of glass.
  function pine(x,y,h,tint) {
    line(bg,x,y,x,y-h,h*.012,tint)
    for(let i=1;i<=74;i++){
      const p=i/74
      const w=h*p**.84*mix(.11,.238)
      const yy=y-h*(1-p)
      for (const j of [-1,1]){
        const X=x+j*w*mix(.65,1.19)
        bg.fillStyle=tint
        bg.beginPath()
        bg.moveTo(x,yy-h*.055)
        bg.lineTo(X,yy+w*.29)
        bg.lineTo(x,yy+h*.04)
        bg.fill()
        line(bg,x,yy-h*.042,X,yy+w*.25,h*mix(.005,.011),'#a6d6ec22')
      }
    }
  }
  for(let i=0;i<30;i++) pine(rnd()*W,horizon+.07*r,mix(.26,.9)*r,'#244668')
  for(let i=0;i<15;i++) pine(rnd()*W,horizon+.15*r,mix(.5,1.33)*r,'#142c4c')
  for (const [x,h] of [[-.15,1.48],[-1.32,1.18],[-1.87,1.73],[1.09,1.48],[1.5,2.19],[1.87,1.63]])
    pine(cx+x*r,horizon+.25*r,h*r,'#0b1c33')
  const spacing=Math.min(W*.36,1.56*r)
  const right=cx+.93*r
  for(let i=-6;i<=3;i++){
    const x=right+i*spacing
    if(x<-r*.13 || x>W+r*.13)continue
    fade(bg,x-r*.075,0,r*.15,horizon,['#07102300','#071023b0','#07102300'],true)
    fade(bg,x-r*.044,0,r*.088,horizon,['#547798','#132642','#09162e','#030815','#203044','#405f7a'],true)
  }
  const rail=small?horizon*.36:horizon*.45
  fade(bg,0,rail-.028*r,W,.059*r,['#547594','#122138','#081327','#152743'])
  fade(bg,0,horizon-.17*r,W,.18*r,['#16233e00','#264264aa','#091125','#050816'])
  develop(bg,Math.max(2,8*u))

  function bokeh(x,y,radius,alpha=1,warm=true) {
    c.save()
    c.globalCompositeOperation='screen'
    c.globalAlpha=alpha
    const k=radius*(.8+.2*sin(PI*x/W))
    pool(c,x,y,radius*4.7,radius*4.7,warm?
      ['#ffc364b8','#ff702535','#ff551200']:['#a3def850','#6cb2ff16','#96cdfd00'])
    pool(c,x,y,k*1.1,radius*1.1,warm?
      ['#ffe2a3e9',[.58,'#ffd46abd'],[.75,'#ffc361be'],[.89,'#ffb45175'],'#ff822300']:
      ['#e2f5ffe5',[.72,'#cdeaffb7'],'#a1ccff00'])
    c.restore()
  }
  for(let i=0;i<120;i++)bokeh(W*rnd(),horizon*rnd(),mix(.8,5.8)*u,mix(.12,.47),false)
  for(let i=0;i<64;i++) {
    const x=mix(0,W), y=horizon-mix(.15,.73)*r
    bokeh(x,y,mix(3.5,13.2)*u,mix(.26,.85),i%4!==1)
  }
  // A swag of tiny, out-of-focus bulbs above the window.
  for(let i=0;i<51;i++){
    const t=i/50,x=t*W
    const y=-.035*H+.16*H*sin(PI*(t*2.6-.04))+mix(-.009,.009)*H
    bokeh(x,y,mix(5.5,13)*u,mix(.31,.76))
  }
  for(let i=0;i<45;i++){
    const x=W*(1-mix(.002,.119)), y=rnd()*horizon
    bokeh(x,y,mix(6,19.5)*u,mix(.16,.71),i%5!==0)
  }
  if(!small) {
    fade(c,0,0,.62*W,horizon,['#030a18fb',[.39,'#091328f4'],[.57,'#091329e1'],[.82,'#06152a71'],'#06172e00'],true)
    pool(c,.22*W,.46*H,.315*W,.527*H,['#050d1ff2','#081328a9','#07122800'])
  }else{
    fade(c,0,0,W,horizon*.59,['#040a19fa','#081328e6','#0a1c3600'])
  }
  for(let i=0;i<13;i++) {
    const x=mix(-.034,small?.07:.061)*W
    bokeh(x,rnd()*horizon,mix(4,21)*u,mix(.055,.29))
  }
  fade(c,0,0,W,horizon,['#05051253','#05112700','#12142900','#05102277'])

  // Wood fibres and reflected light are drawn in the plane of the tabletop.
  const D=H-horizon
  fade(c,0,horizon,W,D,['#222638','#283147','#172339','#0d1525'])
  fill(c,'#8db3df45',0,horizon,W,u*1.6)
  pool(c,cx,baseY,.52*W,D*1.2,['#f7b05c8a','#b963382e','#78403200'])
  pool(c,cx-1.01*r,baseY-.03*r,1.12*r,D,['#588fbd50','#498ecd00'])
  pool(c,W-.21*r,baseY,.95*r,D*1.2,['#ffa753c2','#c4652c4e','#a73e1600'])
  c.save()
  c.beginPath()
  c.rect(0,horizon,W,D)
  c.clip()
  for(let i=0;i<Math.min(2600,Math.round(D*5));i++) {
    const x=rnd()*W,y=rnd(),span=W*mix(.027,.33)
    const amplitude=(y+.25)*u
    const cold=rnd()<.54
    c.strokeStyle=cold?'#060b18':'#ffdeaf'
    c.globalAlpha=cold ? mix(.04,.25) : mix(.015,.088)
    c.lineWidth=mix(.17,.95)*amplitude
    c.beginPath()
    let dy=0
    for(let j=0;j<=12;j++){
      const xx=x+span*(j/12-.5)
      dy+=mix(-.3,.3)*amplitude
      const yy=horizon+y*D+(xx-x)*.004+dy+amplitude*(sin(xx/r*5+13*y)*2+sin(xx/r*13-y*91))
      if(!j)c.moveTo(xx,yy)
      else c.lineTo(xx,yy)
    }
    c.stroke()
  }
  c.restore()
  for(const p of [.19,.51,.934]){
    const y=horizon+D*p
    line(c,0,y,W,y+W*.005,2.3*u,'#080b1570')
    line(c,0,y+u,W,y+W*.005+u,.75*u,'#d8bfac35')
  }
  fade(c,0,horizon,W,D,['#00081c00','#02091821','#010613ae'])

  // Candle on the right, behind the focal plane. Its flame lights the wax itself.
  if(!small && W-cx>1.24*r) {
    const x=Math.min(W-.106*r, cx+1.38*r), y=baseY-.053*r, a=.146*r
    const top=y-3.5*a
    pool(c,x,y,a*2.7,a*.43,['#0c0a0cf8','#130c0c00'])
    pool(c,x,top-.1*a,a*4.8,a*5,['#ef833695','#be562628','#9c411500'])
    const wax=layer(Math.min(1,1300/W))
    fade(wax,x-a,top,a*2,y-top,['#e39a58','#f7b066','#bc7546','#75382e','#92533a'],true)
    fade(wax,x-a,top,a*2,y-top,['#ffde88f9','#ffab5330','#4e231fa2','#1d141fe6'])
    function rim(y,rx,ry,paint){
      wax.beginPath()
      wax.ellipse(x,y,rx,ry,0,0,PI*2)
      wax.fillStyle=paint
      wax.fill()
    }
    rim(y,1.27*a,.18*a,'#381d1c')
    rim(y-a*.08,1.24*a,.108*a,'#ae6335')
    rim(top,a,.109*a,'#ffe8b0')
    rim(top,.73*a,.076*a,'#ffa448')
    line(wax,x,top,x-a*.026,top-a*.27,2.3*u,'#563126')
    const yF=top-a*.13
    wax.beginPath()
    wax.moveTo(x,yF)
    wax.bezierCurveTo(x-a*.45,yF-.04*a,x+.01*a,yF-a*.64,x+.07*a,yF-.94*a)
    wax.bezierCurveTo(x+a*.22,yF-.4*a,x+a*.33,yF-a*.03,x,yF)
    wax.fillStyle='#fff7c9'
    wax.fill()
    develop(wax,2.65*u)
    c.save()
    c.globalCompositeOperation='screen'
    pool(c,x,top-.53*a,2.78*a,2.78*a,['#ffe6afee','#ff8a2d8b','#ff790000'])
    pool(c,x,y+.38*a,1.75*a,.94*a,['#ff983e4a','#f7892200'])
    c.restore()
  }
  // A close evergreen sprig. Branchlets have dark undersides and small rim lights.
  const near=layer(Math.min(1,1600/W))
  function twig(x,y,dx,dy,side){
    const length=Math.hypot(dx,dy), direction=Math.atan2(dy,dx)
    line(near,x,y,x+dx,y+dy,.025*length,'#282027')
    for(let k=0;k<142;k++){
      const p=rnd(),j=k%2?1:-1,xx=x+p*dx,yy=y+p*dy
      const theta=direction+j*mix(.06,1.1)
      const len=length*(1.18-p*.61)*mix(.1,.235)
      const shine=rnd()
      const col=shine>.92 ? (side?'#9b8358':'#548589'):shine>.67?'#245451':shine>.26?'#103739':'#051822'
      line(near,xx,yy,xx+cos(theta)*len,yy+sin(theta)*len,mix(.004,.022)*length,col)
    }
  }
  for(const side of [0,1]){
    const sign=side?-1:1, x=side?W:0
    const span=Math.min(W*.26,(side ? .91 : 1.21)*r)
    const y=H-.035*D
    for(let i=0;i<9;i++) {
      const t=i/9
      twig(x+sign*span*(t*.75-.14),y-.08*t*D,
        sign*mix(.19,.49)*span,-D*mix(.08,.57)*(1.1-.78*t),side)
    }
    for(let i=0;i<8;i++){
      const xx=x+sign*mix(.12,.45)*span, yy=y-mix(.05,.23)*D
      const radius=mix(.024,.054)*span
      pool(near,xx,yy,radius,radius,['#b31e2d',[.72,'#5b111f'],[.96,'#260f1c'],'#1b131700'])
      pool(near,xx-radius*.25,yy-radius*.42,radius*.3,radius*.22,['#fcae72bc','#d9824f00'])
    }
  }
  develop(near,Math.max(.66,1.76*u))
  pool(c,W*.53,H*.47,W*.765,H*.881,['#02051100',[.49,'#01061506'],[.76,'#03051256'],'#010311da'])

  // Very light film grain keeps dark gradients from banding.
  const grain=layer(Math.min(1,1100/W))
  const gw=grain.canvas.width,gh=grain.canvas.height, noise=grain.createImageData(gw,gh)
  for(let i=0;i<noise.data.length;i+=4){
    const value=rnd()*255
    noise.data[i]=noise.data[i+1]=noise.data[i+2]=value
    noise.data[i+3]=26
  }
  grain.putImageData(noise,0,0)
  c.globalCompositeOperation='soft-light'
  develop(grain,0)
  c.restore()
}
