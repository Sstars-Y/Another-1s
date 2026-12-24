import * as T from 'three';

// The same winter scene is attached to a temporary stage. No copy of the
// village or its textures is needed, and there is only one WebGL context.
const up = new T.Vector3(0,1,0);
const tau = Math.PI * 2;
const clamp = T.MathUtils.clamp;
const ease = (t,a,b) => T.MathUtils.smoothstep(t,a,b);
const degrees = Math.PI / 180;
const locations = ['相遇处','钟楼前','屋顶之上'];
const titles = {camera:'镜头合影',ar:'桌上小镇',tour:'冬夜漫游',vr:'头显漫游'};
const hints = {
  camera:'拖动移位，双指旋转或缩放',
  ar:'缓慢移动设备，寻找水平面',
  tour:'拖动环视，双指或滚轮缩放',
  vr:'按扳机或捏合切换视点'
};

function ui(mode) {
  const root=document.createElement('div');
  root.id='winter-xr';
  root.dataset.mode=mode;
  root.dataset.state='loading';
  root.setAttribute('role','dialog');
  root.setAttribute('aria-label',titles[mode]);
  root.setAttribute('aria-modal','true');
  const button=(id,label,cls='')=>'<button type="button" id="xr-'+id+'" class="'+cls+'">'+label+'</button>';
  const replay=button('replay','重放');
  const reset=button('reset','复位');
  const tabletop=mode==='camera'||mode==='ar';
  const switches=locations.map((v,i)=>button('view-'+i,v)).join('');
  const main=tabletop?
    '<div class="wx-tools"><label for="xr-scale">大小</label><input id="xr-scale" type="range" min="50" max="180" value="100" step="1" aria-label="八音盒大小"><output for="xr-scale">100%</output>'+button('rotate','旋转')+reset+'</div>'+
    '<div class="wx-tools">'+replay+(mode==='ar'?button('place','放置小镇','wx-gold'):button('photo','拍照保存','wx-gold'))+'</div>':
    '<div class="wx-tools wx-places">'+switches+'</div>'+
    (mode==='tour'?'<div class="wx-tools">'+reset+button('gyro','陀螺仪')+button('stereo','双目分屏')+'</div>':'');
  root.innerHTML='<div id="xr-surface" aria-label="'+titles[mode]+'"></div>'+
    '<div class="wx-top"><div class="wx-mark"><span aria-hidden="true">✧</span>'+titles[mode]+'</div>'+button('exit','退出')+'</div>'+
    '<div class="wx-dock"><p id="xr-hint" role="status">正在准备冬夜小镇…</p>'+main+'</div>';
  document.body.appendChild(root);
  return root;
}

function contactShadow() {
  const mesh=new T.Mesh(new T.PlaneGeometry(7.6,7.6),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:'varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 tex; void main(){float r=length(tex-.5);gl_FragColor=vec4(.013,.029,.068,.52*(1.-smoothstep(.31,.5,r)));}'
  }));
  mesh.rotation.x=-Math.PI/2;
  mesh.position.y=-.968;
  mesh.renderOrder=-4;
  return mesh;
}

function reticle() {
  const mark=new T.Group();
  const mat=new T.MeshBasicMaterial({color:0xffda8c,transparent:true,opacity:.94,side:T.DoubleSide,depthWrite:false});
  for(const [inner,outer] of [[.116,.119],[.127,.128],[0,.004]]) {
    const o=new T.Mesh(new T.RingGeometry(inner,outer,72),mat);
    o.rotation.x=-Math.PI/2;
    mark.add(o);
  }
  mark.visible=false;
  return mark;
}

function skyDome() {
  // The existing cylindrical horizon is open at the top. Continue its
  // colour into a completely closed star field for overhead viewing.
  return new T.Mesh(new T.SphereGeometry(32,48,24),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`
      varying vec3 p;
      float hash(vec2 x){return fract(sin(dot(x,vec2(15.161,77.029)))*34621.43);}
      void main(){
        vec3 d=normalize(p);
        vec3 c=mix(vec3(.18,.31,.50),vec3(.024,.051,.133),smoothstep(-.09,.57,d.y));
        vec2 grid=d.xz/(1.+max(0.,d.y))*95.;
        vec2 key=floor(grid);
        float seed=hash(key);
        vec2 pos=vec2(seed,hash(key.yx+3.))*.68+.16;
        float pin=(1.-smoothstep(.012,.109,length(fract(grid)-pos)))*step(.885,seed);
        c+=smoothstep(.015,.24,d.y)*pin*vec3(.7,.73,.68);
        gl_FragColor=vec4(c,1.);
      }`
  }));
}

function disposeObject(o) {
  const materials=new Set();
  o.traverse(node=>{node.geometry?.dispose();if(node.material)materials.add(node.material)});
  for(const m of materials)m.dispose();
}

function photo(video,world,w,h) {
  const canvas=document.createElement('canvas');
  const long=clamp(Math.max(video.videoWidth,video.videoHeight),1024,2048);
  const scale=long/Math.max(w,h);
  canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
  const c=canvas.getContext('2d',{alpha:false});
  // Identical crop to object-fit:cover. The delivery contains only the
  // camera and the WebGL scene. No controls and no information overlays.
  const cover=Math.max(canvas.width/video.videoWidth,canvas.height/video.videoHeight);
  const vw=video.videoWidth*cover, vh=video.videoHeight*cover;
  c.drawImage(video,(canvas.width-vw)/2,(canvas.height-vh)/2,vw,vh);
  c.drawImage(world,0,0,canvas.width,canvas.height);
  return new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>{
      if(!blob){reject(Error('图片生成失败，请重试'));return}
      resolve(blob);
    },'image/png');
  });
}

export function immersive({scene,renderer,town,globe,snow,silk,world,onExit}) {
  let active=null;
  async function start(mode,pose='hug') {
    if(active)return;
    if(!Object.hasOwn(titles,mode)){onExit('暂时无法开启这个模式。');return}
    const ar=mode==='ar', vr=mode==='vr', camera=mode==='camera';
    const xr=ar||vr, tabletop=camera||ar;
    const context=active={};
    const root=ui(mode), surface=root.querySelector('#xr-surface');
    const $=id=>root.querySelector('#xr-'+id);
    const hint=$('hint'), previousFocus=document.activeElement;
    const oldParent=world.parentNode, oldNext=world.nextSibling;
    const saved={
      viewport:renderer.getViewport(new T.Vector4()),scissor:renderer.getScissor(new T.Vector4()),
      scissorTest:renderer.getScissorTest(), alpha:renderer.getClearAlpha(),
      color:renderer.getClearColor(new T.Color()),dpr:renderer.getPixelRatio(),size:renderer.getSize(new T.Vector2()),
      autoClear:renderer.autoClear, xr:renderer.xr.enabled,
      worldStyle:world.getAttribute('style'), sceneParent:scene.parent,
      silk:silk.visible, snowTime:snow.time.value
    };
    const controller=new AbortController();
    const listen=(el,type,fn,options={})=>el.addEventListener(type,fn,{...options,signal:controller.signal});
    const click=(id,fn)=>{if($(id))listen($(id),'click',fn)};
    const live=()=>active===context&&!ending;
    let ending=false,ended=false,restored=false,exitMessage;
    let session=null,source=null,video=null,stream=null,gyroWait=0,timer=0,spinning=false;
    let previous=0,time=0,w=1,h=1,ready=false;
    const outer=new T.Scene(), model=new T.Group(), player=new T.Group();
    const cam=new T.PerspectiveCamera(62,1,.018,120);
    const stereo=new T.StereoCamera();
    stereo.aspect=.5;stereo.eyeSep=.029;
    const farPointer=new T.Vector3(100,100,100);
    const disposable=[];
    const own=(group,obj)=>{group.add(obj);disposable.push(obj);return obj};
    outer.add(model,player);player.add(cam);model.add(scene);
    const marker=ar?own(outer,reticle()):null;
    if(tabletop)own(model,contactShadow());
    else own(model,skyDome());
    const lights=[],targets=[],hemis=[];
    scene.traverse(o=>{
      if(o.isPointLight)lights.push([o,o.intensity,o.distance]);
      if(o.isDirectionalLight&&!o.target.parent)targets.push(o.target);
      if(o.isHemisphereLight)hemis.push([o,o.position.clone()]);
    });
    for(const t of targets)model.add(t);
    // Directional targets follow the same transform as the scene. A
    // hemisphere light, in contrast, is oriented from the world origin.
    function scaleIllumination(scale) {
      for(const [o,,d] of lights){
        o.distance=d*scale;
        o.intensity*=Math.pow(scale,o.decay);
      }
      if(ar)for(const [o,p] of hemis)o.parent.worldToLocal(o.position.copy(p));
    }
    function restoreLights() {
      for(const [o,v,d] of lights){o.intensity=v;o.distance=d}
      for(const [o,p] of hemis)o.position.copy(p);
    }
    const cursors=new Map();
    let view=0,split=false,gyro=false,reference=null,orientating=false,zoom=1,rotation=0,px=.5,py=.466;
    let yaw=0,pitch=0,fov=65,defaultYaw=0;
    let anchored=false,recenter=true,holdStart=0;
    const head=new T.Vector3(),normal=new T.Vector3(),hitPoint=new T.Vector3();
    const baseRotation=new T.Quaternion(),twist=new T.Quaternion();
    const attitude=new T.Quaternion(),correction=new T.Quaternion();
    const screenZ=new T.Vector3(0,0,1);
    const correctionX=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2);
    const geoEuler=new T.Euler(0,0,0,'YXZ');
    function note(str) {if(hint.textContent!==str)hint.textContent=str}
    let lastHelp='';
    function notify(str,sticky=false) {
      clearTimeout(timer);note(str);
      if(str&&!sticky)timer=setTimeout(()=>note(''),2800);
    }
    function updateHelp() {
      const help=!ready?'正在准备…':ar?(anchored?'拖动旋转，双指缩放':marker.visible?'轻点圆环放置小镇':hints.ar):
        split?'':gyro?'转动设备环视，点复位校准':hints[mode];
      // Pointer and orientation events must never restart a fading hint.
      if(help===lastHelp)return;
      lastHelp=help;
      notify(help,!ready||(ar&&!anchored));
    }
    function sync() {
      root.dataset.state=!ready?'loading':ar?anchored?'placed':'searching':'ready';
      root.dataset.view=String(view);root.dataset.stereo=String(split);
      if(tabletop){
        $('scale').value=String(Math.round(zoom*100));
        root.querySelector('output').value=Math.round(zoom*100)+'%';
        const unplaced=!ready||(ar&&!anchored);
        for(const id of ['replay','reset','scale','rotate'])$(id).disabled=unplaced;
        if(ar){
          $('place').disabled=!ready||(!anchored&&!marker.visible);
          $('place').textContent=anchored?'重新放置':'放置小镇';
        }else $('photo').disabled=!ready||spinning;
      }else{
        locations.forEach((_,i)=>$('view-'+i).setAttribute('aria-pressed',String(i===view)));
        if(!vr){
          $('stereo').setAttribute('aria-pressed',String(split));
          $('stereo').textContent=split?'退出分屏':'双目分屏';
          $('gyro').setAttribute('aria-pressed',String(gyro));
          $('gyro').textContent=gyro?'关闭陀螺仪':'陀螺仪';
        }
      }
      updateHelp();
      root.dataset.pose=(tabletop?[px,py,rotation,zoom]:[yaw,pitch,fov]).map(x=>x.toFixed(4)).join(',');
    }
    function restore() {
      if(restored)return;
      restored=true; ending=true;
      renderer.setAnimationLoop(null);
      clearTimeout(timer);clearTimeout(gyroWait);
      controller.abort();
      try{source?.cancel?.()}catch{} // Already invalidated by session.end().
      stream?.getTracks().forEach(track=>track.stop());
      if(video){video.pause();video.srcObject=null}
      for(const obj of disposable)disposeObject(obj);
      restoreLights();
      for(const t of targets)model.remove(t);
      model.remove(scene);
      saved.sceneParent?.add(scene);
      silk.visible=saved.silk;
      snow.time.value=saved.snowTime;
      renderer.xr.enabled=saved.xr;
      if(xr&&!renderer.xr.isPresenting)renderer.xr.setReferenceSpaceType('local-floor');
      renderer.autoClear=saved.autoClear;
      renderer.setClearColor(saved.color,saved.alpha);
      renderer.setPixelRatio(saved.dpr);
      renderer.setSize(saved.size.x,saved.size.y,false);
      renderer.setViewport(saved.viewport);renderer.setScissor(saved.scissor);
      renderer.setScissorTest(saved.scissorTest);
      if(saved.worldStyle==null)world.removeAttribute('style');else world.setAttribute('style',saved.worldStyle);
      oldParent.insertBefore(world,oldNext?.parentNode===oldParent?oldNext:null);
      root.remove();
      active=null;
      previousFocus?.focus?.({preventScroll:true});
      onExit(exitMessage);
    }
    async function close(message) {
      if(ending)return;
      ending=true; exitMessage=message;
      if(session&&!ended) {
        try{await session.end()}catch{}
      }
      restore();
    }
    context.stop=()=>close();
    function failure(error) {
      if(!live())return;
      const reason=error?.name;
      if(reason==='NotAllowedError'||reason==='SecurityError')return close(camera?'相机权限未开启，可以继续漫游小镇。':'设备没有允许沉浸模式。');
      if(camera&&reason==='NotFoundError')return close('没有找到相机，仍可使用冬夜漫游。');
      if(camera)return close('相机暂时不可用，请检查权限或相机占用情况。');
      return close(xr?'无法启动头显或空间追踪，请试试屏幕模式。':'漫游暂时不可用，请重试。');
    }
    function resize() {
      if(xr||!live())return;
      w=Math.max(1,root.clientWidth);h=Math.max(1,root.clientHeight);
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(2300000/(w*h))));
      renderer.setSize(w,h,false);
      renderer.setViewport(0,0,w,h);renderer.setScissorTest(false);
      cursors.clear();
      if(gyro)reference=null;
    }
    function setView(i) {
      view=i;recenter=true;reference=null;
      const pos=town.meeting||{x:0,y:0,z:1.17,yaw:0};
      const a=pos.yaw||0;
      const station=[
        [[pos.x+1.33*Math.sin(a),pos.y+.65,pos.z+1.33*Math.cos(a)],[pos.x,pos.y+.35,pos.z],1.36,63],
        [[-.86,1.18,1.44],town.dialCenter.toArray(),1.84,66],
        [[2.15,2.6,4.55],[-.37,1.15,0],5.4,64]
      ][view];
      cam.position.fromArray(station[0]);
      const target=new T.Vector3().fromArray(station[1]).sub(cam.position);
      defaultYaw=yaw=Math.atan2(-target.x,-target.z);
      pitch=Math.atan2(target.y,Math.hypot(target.x,target.z));
      fov=station[3];cam.focus=station[2];
      viewPoint.copy(cam.position);
      sync();
    }
    const viewPoint=new T.Vector3();
    function reset() {
      if(!tabletop){setView(view);return}
      px=.5;py=.466;rotation=0;zoom=1;
      sync();
    }
    function centreVR(pose) {
      const p=pose.transform.position, q=pose.transform.orientation;
      const front=new T.Vector3(0,0,-1).applyQuaternion(q);
      player.rotation.y=defaultYaw-Math.atan2(-front.x,-front.z);
      head.set(p.x,p.y,p.z).applyQuaternion(player.quaternion);
      player.position.copy(viewPoint).multiplyScalar(2.35).sub(head);
      player.updateMatrixWorld(true);
      recenter=false;
    }
    function place() {
      if(!ready||!marker.visible)return;
      hitPoint.copy(marker.position);
      normal.set(0,1,0).applyQuaternion(marker.quaternion);
      const delta=head.clone().sub(hitPoint);
      baseRotation.copy(marker.quaternion).multiply(twist.setFromAxisAngle(up,Math.atan2(delta.x,delta.z)));
      anchored=true;marker.visible=false;model.visible=true;
      time=0;rotation=0;
      sync();
    }
    function relocate() {
      anchored=false;model.visible=false;marker.visible=false;cursors.clear();sync();
    }
    function hitTest(frame) {
      if(!source||anchored)return;
      const was=marker.visible;
      marker.visible=false;
      const space=renderer.xr.getReferenceSpace();
      const viewer=frame.getViewerPose(space);
      if(viewer) {
        const p=viewer.transform.position;
        head.set(p.x,p.y,p.z);
        for(const hit of frame.getHitTestResults(source)){
          const pose=hit.getPose(space);
          if(!pose)continue;
          const m=new T.Matrix4().fromArray(pose.transform.matrix);
          normal.setFromMatrixColumn(m,1).normalize();
          if(normal.y<.87)continue;
          marker.position.setFromMatrixPosition(m);
          marker.quaternion.setFromUnitVectors(up,normal);
          marker.visible=true;
          break;
        }
      }
      if(was!==marker.visible)sync();
    }
    function draw(timestamp,frame) {
      if(!live()||!ready||(xr&&!frame))return;
      try {
        const dt=previous?Math.min(.09,Math.max(0,(timestamp-previous)/1000)):0;
        previous=timestamp;
        if(ar)hitTest(frame);
        if(vr&&recenter){
          const pose=frame.getViewerPose(renderer.xr.getReferenceSpace());
          if(!pose)return;
          centreVR(pose);
        }
        if(!ar||anchored)time+=dt;
        const t=saved.snowTime+time;
        const scale=ar?.043*zoom:vr?2.35:1;
        model.scale.setScalar(scale);
        if(ar&&anchored) {
          model.position.copy(hitPoint).addScaledVector(normal,.969*scale);
          model.quaternion.copy(baseRotation).multiply(twist.setFromAxisAngle(up,rotation));
        }
        if(camera){
          const r=Math.min(w*.355,h*.288)*zoom;
          const distance=12, tilt=.178;
          const focal=r*Math.sqrt(distance*distance-9)/3;
          cam.fov=2*Math.atan(h/(2*focal))/degrees;
          cam.setViewOffset(w,h,w*(.5-px),h*(.5-py),w,h);
          cam.position.set(0,1.38+distance*Math.sin(tilt),distance*Math.cos(tilt));
          cam.lookAt(0,1.38,0);
          model.rotation.y=rotation;
        }else if(!xr){
          cam.aspect=w/h;cam.fov=fov;
          cam.rotation.set(pitch,yaw,0,'YXZ');
          cam.updateProjectionMatrix();
        }
        restoreLights();
        const awake=tabletop?ease(time,0,1.8):1;
        const arrive=tabletop?ease(time,1.55,4.8):1;
        const hug=tabletop?ease(time,4.65,5.9):1;
        town.update({snowTime:t,wind:awake,arrive,hug:pose==='wait'?0:hug,mode:pose,inset:tabletop?0:1,
          clock:awake,dim:tabletop?1-awake:0,turn:time*.33,pointer:farPointer,
          roses:tabletop?time-5:-1});
        scaleIllumination(scale);
        globe.drive(awake*tau);
        snow.time.value=t;
        snow.level.value=tabletop?.95:.76;
        snow.wind.value=0;snow.finger.value.copy(farPointer);
        const eye=xr?renderer.xr.getCamera().cameras[0]:cam;
        const vpHeight=eye?.viewport?.w||world.height;
        snow.pixels.value=scale*vpHeight*Math.abs(eye?.projectionMatrix.elements[5]||1)*.5;
        if(split){
          cam.updateMatrixWorld();stereo.update(cam);
          const half=Math.floor(w/2);
          renderer.setScissorTest(true);
          for(const [eye,x,size] of [[stereo.cameraL,0,half],[stereo.cameraR,half,w-half]]){
            renderer.setScissor(x,0,size,h);renderer.setViewport(x,0,size,h);
            renderer.render(outer,eye);
          }
          renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);
        }else renderer.render(outer,cam);
      } catch(err){failure(err)}
    }
    function onOrientation(e) {
      if(!gyro||e.alpha==null||e.beta==null||e.gamma==null)return;
      clearTimeout(gyroWait);
      const spin=(screen.orientation?.angle??window.orientation??0)*degrees;
      attitude.setFromEuler(geoEuler.set(e.beta*degrees,e.alpha*degrees,-e.gamma*degrees,'YXZ'));
      attitude.multiply(correctionX).multiply(twist.setFromAxisAngle(screenZ,-spin));
      if(!reference){
        correction.setFromEuler(geoEuler.set(pitch,yaw,0,'YXZ'));
        reference=correction.clone().multiply(attitude.clone().invert());
      }
      geoEuler.setFromQuaternion(attitude.premultiply(reference),'YXZ');
      yaw=geoEuler.y;pitch=clamp(geoEuler.x,-1.48,1.48);
      sync();
    }
    function stopGyro() {
      clearTimeout(gyroWait);
      window.removeEventListener('deviceorientation',onOrientation);
      gyro=false;reference=null;sync();
    }
    async function toggleGyro() {
      if(orientating)return;
      if(gyro){stopGyro();return}
      const API=window.DeviceOrientationEvent;
      if(!API){notify('此设备不支持陀螺仪，可拖动画面环视。');return}
      orientating=true;
      try {
        if(typeof API.requestPermission==='function'&&await API.requestPermission()!=='granted')throw Error();
        if(!live())return;
        reference=null;gyro=true;sync();
        listen(window,'deviceorientation',onOrientation);
        gyroWait=setTimeout(()=>{
          if(!gyro||reference)return;
          stopGyro();notify('暂未获取方向数据，可以拖动环视。');
        },3100);
      }catch{if(live())notify('未获得方向权限，可以拖动环视。')}
      finally{orientating=false}
    }
    function zoomBy(factor){
      if(tabletop)zoom=clamp(zoom*factor,.5,1.8);
      else fov=clamp(fov/factor,38,90);
    }
    function pointers() {
      listen(surface,'pointerdown',e=>{
        if(!ready||e.button!==0||cursors.size>=2)return;
        surface.setPointerCapture(e.pointerId);
        cursors.set(e.pointerId,{x:e.clientX,y:e.clientY,place:ar&&!anchored});
      });
      listen(surface,'pointermove',e=>{
        const current=cursors.get(e.pointerId);
        if(!current||current.place)return;
        const dx=e.clientX-current.x,dy=e.clientY-current.y;
        const other=[...cursors.values()].find(p=>p!==current);
        if(other){
          const oldX=current.x-other.x,oldY=current.y-other.y;
          const newX=e.clientX-other.x,newY=e.clientY-other.y;
          const before=Math.hypot(oldX,oldY),after=Math.hypot(newX,newY);
          if(before>8&&after>8) {
            zoomBy(after/before);
            if(tabletop)rotation+=Math.atan2(oldX*newY-oldY*newX,oldX*newX+oldY*newY);
          }
        }else if(camera){
          px=clamp(px+dx/w,.06,.94);
          py=clamp(py+dy/h,.06,.94);
        }else if(ar)rotation+=dx/innerWidth*tau;
        else{
          yaw+=dx*2.28/Math.min(w,h);
          pitch=clamp(pitch+dy*2.28/Math.min(w,h),-1.48,1.48);
          if(gyro)reference=null;
        }
        current.x=e.clientX;current.y=e.clientY;sync();
      });
      listen(surface,'pointerup',e=>{
        const item=cursors.get(e.pointerId);
        cursors.delete(e.pointerId);
        if(item?.place&&Math.hypot(item.x-e.clientX,item.y-e.clientY)<16)place();
      });
      for(const type of ['pointercancel','lostpointercapture'])listen(surface,type,e=>cursors.delete(e.pointerId));
      listen(surface,'wheel',e=>{
        if(!ready||(ar&&!anchored))return;
        e.preventDefault();
        zoomBy(Math.exp(-e.deltaY*.00125));sync();
      },{passive:false});
    }
    async function capture() {
      if(!live()||!ready||spinning||video.readyState<2)return;
      spinning=true;sync();
      try{
        // Force an up-to-date transparent render even on a just-resized screen.
        draw(performance.now());
        const blob=await photo(video,world,w,h);
        if(!live())return;
        const url=URL.createObjectURL(blob);
        const a=document.createElement('a');
        a.download='第61秒-小镇合影.png';a.href=url;
        a.click(); setTimeout(()=>URL.revokeObjectURL(url),30000);
      }catch{if(live())notify('未能生成照片，请再试一次。')}
      finally{spinning=false;if(live())sync()}
    }
    async function startCamera() {
      if(!navigator.mediaDevices?.getUserMedia){
        await close('此浏览器不允许访问相机，请在安全连接或本机地址打开。');return;
      }
      const incoming=await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false
      });
      if(!live()){incoming.getTracks().forEach(t=>t.stop());return}
      stream=incoming;
      for(const track of stream.getVideoTracks())listen(track,'ended',()=>close('相机已断开。'));
      video=document.createElement('video');
      video.muted=true;video.playsInline=true;video.srcObject=stream;
      root.prepend(video);
      await video.play();
    }
    async function startSession() {
      const request=ar?{
        requiredFeatures:['hit-test'],optionalFeatures:['dom-overlay'],domOverlay:{root}
      }:{optionalFeatures:['local-floor']};
      const incoming=await navigator.xr.requestSession(ar?'immersive-ar':'immersive-vr',request);
      if(!live()){await incoming.end();return}
      session=incoming;
      // Three restores the XR framebuffer synchronously in its own end
      // handler. Defer normal sizing until all the handlers have finished.
      listen(session,'end',()=>{ended=true;ending=true;queueMicrotask(restore)});
      listen(root,'beforexrselect',e=>e.preventDefault());
      listen(session,'selectstart',()=>{holdStart=performance.now()});
      listen(session,'select',()=>{
        if(!live()||!ready)return;
        if(vr)setView((view+1)%3);
        else if(!anchored)place();
        else if(holdStart&&performance.now()-holdStart>750)relocate();
        else{rotation+=Math.PI/6;sync()}
      });
      listen(session,'squeeze',()=>{
        if(!live()||!ready)return;
        if(vr)setView((view+2)%3);
        else if(anchored){zoom=zoom>=1.6?.6:zoom+.2;sync()}
      });
      renderer.xr.enabled=true;
      renderer.xr.setReferenceSpaceType('local');
      if(ar){
        const space=await session.requestReferenceSpace('viewer');
        if(!live())return;
        const hits=await session.requestHitTestSource({space});
        if(!live()){hits?.cancel();return}
        if(!hits)throw Error('No hit testing');
        source=hits;
      }
      // Register first. WebGLRenderer stops its window-based loop when the
      // device begins delivering XR frames, and starts it again at session end.
      renderer.setAnimationLoop(draw);
      await renderer.xr.setSession(session);
    }

    try{
      root.prepend(world);
      world.style.cssText='filter:none;opacity:1';
      silk.visible=false;
      globe.fade(tabletop?1:0);
      model.visible=!ar;
      renderer.autoClear=true;
      renderer.setClearColor(0x07162a,tabletop?0:1);
      renderer.setScissorTest(false);
      listen(window,'pagehide',()=>close());
      if(camera)listen(document,'visibilitychange',()=>{if(document.hidden)close()});
      listen(window,'keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();close();return}
        if(e.key==='Tab'){
          const all=[...root.querySelectorAll('button:not(:disabled),input:not(:disabled)')].filter(el=>el.getClientRects().length);
          if(e.shiftKey&&document.activeElement===all[0]){e.preventDefault();all.at(-1)?.focus()}
          else if(!e.shiftKey&&document.activeElement===all.at(-1)){e.preventDefault();all[0]?.focus()}
        }
      });
      click('exit',()=>close());
      click('reset',reset);
      click('rotate',()=>{rotation+=Math.PI/6;sync()});
      click('place',()=>anchored?relocate():place());
      click('replay',()=>{time=0});
      click('photo',capture);
      click('stereo',()=>{split=!split;sync()});
      click('gyro',toggleGyro);
      if(tabletop)listen($('scale'),'input',e=>{zoom=Number(e.target.value)/100;sync()});
      else{
        for(let i=0;i<3;i++)click('view-'+i,()=>setView(i));
        setView(0);
      }
      if(!vr)pointers();
      if(!xr)listen(window,'resize',resize);
      $('exit').focus({preventScroll:true});
      sync();
      if(xr)await startSession();
      else{
        resize();
        if(camera)await startCamera();
      }
      if(!live())return;
      ready=true;sync();
      if(!xr){
        resize();draw(performance.now());
        if(live())renderer.setAnimationLoop(draw);
      }
    }catch(err){await failure(err)}
  }
  return {start,stop:()=>active?.stop()};
}
