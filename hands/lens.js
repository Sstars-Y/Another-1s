// Opt-in camera tracking. No camera access or model loading occurs on page load.
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  let active = null;
  let loading = null;
  const clamp = x => Math.max(0, Math.min(1, x));

  const cancelled = () => new DOMException('已停止手势识别', 'AbortError');

  function loadRuntime() {
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('hand-worker-bundle.js', base).href;
      script.onload = () => {
        script.remove();
        const workerBody = window.__chriHandWorker;
        delete window.__chriHandWorker;
        if (typeof workerBody !== 'function') return reject(Error('手势组件加载不完整'));
        resolve(new Blob(['(',workerBody.toString(),')()'], {type:'text/javascript'}));
      };
      script.onerror = () => {
        script.remove();
        reject(Error('无法加载本地手势组件，请检查 hands 目录是否完整'));
      };
      document.head.appendChild(script);
    }).finally(() => { loading = null; });
    return loading;
  }

  function gestures(raw, session) {
    const aspect = session.video.videoWidth / session.video.videoHeight || 4/3;
    const distance = (a,b) => Math.hypot((a.x-b.x)*aspect, a.y-b.y);
    const last = session.last;
    let pts = raw.map(points => points.map(p => ({x:1-p.x,y:p.y})));
    if (last.length && pts.length === 2) {
      const cost = (a,b) => distance(pts[a][0],last[0].wrist)
        + (last[1] ? distance(pts[b][0],last[1].wrist) : 0);
      if (cost(0,1) > cost(1,0)) pts.reverse();
    }
    const list = pts.map((p,i) => {
      let prev = last[i];
      if (last.length===2 && pts.length===1 &&
        distance(p[0], last[1].wrist) < distance(p[0], last[0].wrist)) prev=last[1];
      if (prev && distance(prev.wrist,p[0]) > .30) prev=null;
      const palm = Math.max(.018, (distance(p[5],p[17])+distance(p[0],p[9]))*.5);
      const pinch = distance(p[4],p[8]) < palm*(prev?.pinch ? .49 : .34);
      const straight = [8,12,16,20].filter(t =>
        distance(p[t],p[0]) > distance(p[t-2],p[0])*1.12 &&
        distance(p[t],p[t-3]) > distance(p[t-2],p[t-3])*1.26
      ).length;
      const open = !pinch && straight>=3 && distance(p[8],p[20])>palm*.65;
      const tip = pinch ? { x: (p[8].x+p[4].x)/2, y: (p[8].y+p[4].y)/2 } : p[8];
      const a = Math.atan2((p[9].x-p[0].x)*aspect,p[0].y-p[9].y);
      const delta = prev ? a-prev.angle : 0;
      const alpha = prev ? Math.min(.86, .40+distance(tip,prev)*3) : 1;
      const x = prev ? prev.x+(tip.x-prev.x)*alpha : tip.x;
      const y = prev ? prev.y+(tip.y-prev.y)*alpha : tip.y;
      const smooth = prev ? prev.angle+.54*Math.atan2(Math.sin(delta), Math.cos(delta)) : a;
      const angle = Math.atan2(Math.sin(smooth), Math.cos(smooth));
      return {x:clamp(x),y:clamp(y),pinch,open,angle,palm,wrist:p[0]};
    });
    session.last = list;
    const hands = list.map(({x,y,pinch,open,angle}) => ({x,y,pinch,open,angle}));
    let heart = false;
    if (pts.length===2) {
      const [l,r] = pts[0][0].x < pts[1][0].x ? pts : [pts[1],pts[0]];
      const scale = (list[0].palm+list[1].palm)/2;
      heart = distance(l[8],r[8]) < .73*scale &&
              distance(l[4],r[4]) < .73*scale &&
              l[4].y+r[4].y-l[8].y-r[8].y > 1.1*scale &&
              (r[0].x-l[0].x)*aspect > 1.1*scale &&
              l[8].x>l[5].x && r[8].x<r[5].x;
    }
    const h = hands[0] || {x:.5,y:.5,pinch:false,open:false,angle:0};
    return {...h,present:!!hands.length,heart,hands};
  }

  function stop() {
    const s = active;
    if (!s) return;
    active=null;
    s.cancel(cancelled());
    clearTimeout(s.timeout);
    cancelAnimationFrame(s.raf);
    if (s.worker) s.worker.terminate();
    if (s.url) URL.revokeObjectURL(s.url);
    if (s.stream) s.stream.getTracks().forEach(t => t.stop());
    s.video.pause();
    s.video.srcObject = null;
  }

  function friendly(err) {
    const reasons = {
      NotAllowedError:'相机权限未开启，仍可用鼠标或触屏操作',
      NotFoundError:'未找到相机，仍可用鼠标或触屏操作',
      NotReadableError:'相机暂时不可用，请检查是否被其他程序占用',
      SecurityError:'浏览器限制了相机使用，请在本机或 HTTPS 页面打开'
    };
    return reasons[err?.name] ? new Error(reasons[err.name],{cause:err}) : err;
  }

  async function start(onFrame, onError) {
    stop();
    const video=document.createElement('video');
    video.muted=true;
    video.playsInline=true;
    const s=active={video,last:[],busy:false,sent:0};
    const cancellation = new Promise((_,reject)=>{s.cancel=reject;});
    const check = () => { if(active!==s) throw cancelled(); };
    function fail(err) {
      if (active!==s) return;
      stop();
      if(typeof onError==='function') onError(friendly(err));
    }

    async function loop(now) {
      if(active!==s) return;
      s.raf=requestAnimationFrame(loop);
      if (s.busy || document.hidden || now-s.sent<42 ||
          video.readyState<2 || video.currentTime===s.lastFrame) return;
      s.lastFrame=video.currentTime;
      s.sent=now;
      s.busy=true;
      try {
        const frame=await createImageBitmap(video);
        if (active!==s) return frame.close();
        s.worker.postMessage({frame,timestamp:now},[frame]);
      } catch (err) { fail(err); }
    }

    async function begin() {
      if (!navigator.mediaDevices?.getUserMedia) throw Error('浏览器无法访问相机，请使用本机或 HTTPS 页面');
      if (!window.Worker || !window.OffscreenCanvas || !window.createImageBitmap)
        throw Error('当前浏览器不支持本地手势识别，可改用 Chrome 或 Edge');
      let stream = await navigator.mediaDevices.getUserMedia({
        video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:24}},
        audio:false
      });
      if (active!==s) {stream.getTracks().forEach(t=>t.stop()); throw cancelled();}
      s.stream = stream;
      stream.getVideoTracks()[0]?.addEventListener('ended',()=>fail(Error('相机已断开')),{once:true});
      video.srcObject=stream;
      const [blob] = await Promise.all([loadRuntime(),video.play()]);
      check();
      s.url=URL.createObjectURL(blob);
      s.worker=new Worker(s.url);
      await new Promise((resolve,reject) => {
        let initialized=false;
        s.timeout=setTimeout(()=>reject(Error('本地手势组件启动超时')),20000);
        function workerFailed(reason) {
          console.warn('[HandLens]', reason);
          const err=Error('本地手势识别未能运行，请确认浏览器支持 WebGL 2');
          if (initialized) fail(err); else reject(err);
        }
        s.worker.onerror=event=>workerFailed(event.message);
        s.worker.onmessage=({data})=>{
          if (active!==s) return;
          if (data.error) return workerFailed(data.error);
          if (data.ready) {
            clearTimeout(s.timeout);
            initialized=true;
            resolve();
          } else {
            s.busy=false;
            try { onFrame(gestures(data.landmarks,s)); } catch (err) { fail(err); }
          }
        };
        s.worker.postMessage({init:true});
      });
      check();
      s.raf=requestAnimationFrame(loop);
    }
    try { await Promise.race([cancellation,begin()]); }
    catch(err) { fail(err); throw friendly(err); }
  }

  window.addEventListener('pagehide',stop);
  window.HandLens=Object.freeze({start,stop});
})();
