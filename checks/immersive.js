// Run after building: node checks/immersive.js [index.html]
// All input stays local. Synthetic camera frames and mock XR sessions drive the
// production UI, WebGL renderer, hit testing, PNG exporter and exit handlers.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const target = pathToFileURL(resolve(process.argv[2] || 'index.html')).href;
const browser = await chromium.launch({
  channel: 'chrome', headless: true,
  args: ['--use-fake-device-for-media-stream', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});
const errors = [];

function environment(support) {
  const audit = window.__testDevices = {
    permission: 'denied', requests: [], tracks: [], sessions: [], probes: [], moves: [],
    support, denyXR: false
  };
  addEventListener('pointermove', event => {
    if (event.isTrusted && event.buttons && event.target.closest?.('#winter-xr')) {
      audit.moves.push(event.pointerType);
    }
  }, true);

  // A real MediaStream and MediaStreamTrack, without opening any camera.
  // Keep each track reachable so explicit stop() is distinguishable from GC.
  Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {
    value: async constraints => {
      audit.requests.push(constraints);
      if (audit.permission === 'denied') throw new DOMException('Denied by fixture', 'NotAllowedError');
      if (audit.permission === 'pending') await new Promise(resolve => { audit.grant = resolve; });
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 480;
      const ctx = canvas.getContext('2d');
      const stream = canvas.captureStream(12);
      const track = stream.getVideoTracks()[0];
      audit.tracks.push(track);
      function paint(t) {
        if (track.readyState !== 'live') return;
        ctx.fillStyle = '#14b8a6';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ffd567';
        ctx.fillRect(110 + Math.sin(t / 700) * 8, 225, 410, 30);
        requestAnimationFrame(paint);
      }
      paint(0);
      return stream;
    }
  });

  // Three's WebXRManager uses its XRWebGLLayer path with a real WebGL2
  // context. Only the browser's device boundary is replaced.
  const replace = (obj, key, value) => Object.defineProperty(obj, key, { configurable: true, value });
  replace(window, 'XRWebGLBinding', undefined);
  replace(WebGL2RenderingContext.prototype, 'makeXRCompatible', async () => {});
  replace(window, 'XRWebGLLayer', class {
    constructor(session) {
      this.session = session;
      this.framebuffer = null;
      this.framebufferWidth = session.ar ? 320 : 640;
      this.framebufferHeight = 320;
      this.ignoreDepthValues = false;
      this.fixedFoveation = 0;
    }
    getViewport(view) {
      this.session.eyes.add(view.eye);
      return { x: view.eye === 'right' ? 320 : 0, y: 0, width: 320, height: 320 };
    }
  });
  function transform(x, y, z) {
    return {
      position: { x, y, z, w: 1 }, orientation: { x: 0, y: 0, z: 0, w: 1 },
      matrix: new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1])
    };
  }
  class Session extends EventTarget {
    constructor(mode, options) {
      super();
      this.mode = mode;
      this.ar = mode === 'immersive-ar';
      this.environmentBlendMode = this.ar ? 'alpha-blend' : 'opaque';
      this.visibilityState = 'visible';
      this.enabledFeatures = [...(options.requiredFeatures || []), ...(options.optionalFeatures || [])];
      this.domOverlayState = options.domOverlay ? { type: 'screen' } : null;
      this.renderState = {};
      this.inputSources = [];
      this.spaces = [];
      this.eyes = new Set();
      this.pending = new Set();
      this.frames = this.ends = this.hits = this.cancelled = 0;
      this.ended = false;
      this.frame = {
        session: this,
        getViewerPose: () => ({
          transform: transform(0, 0, 0),
          views: (this.ar ? ['none'] : ['left', 'right']).map(eye => ({
            eye, transform: transform(eye === 'none' ? 0 : eye === 'left' ? -0.032 : 0.032, 0, 0),
            projectionMatrix: new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1.002, -1, 0, 0, -0.02, 0])
          }))
        }),
        getHitTestResults: source => {
          if (source !== this.source || this.cancelled) return [];
          this.hits++;
          return [{ getPose: () => ({ transform: transform(0, -0.42, -1.1) }) }];
        }
      };
    }
    updateRenderState(options) { Object.assign(this.renderState, options); }
    async requestReferenceSpace(type) {
      this.spaces.push(type);
      return { type, getOffsetReferenceSpace() { return this; } };
    }
    async requestHitTestSource({ space }) {
      if (space.type !== 'viewer') throw Error('Expected viewer space for AR');
      this.source = { cancel: () => { this.cancelled++; } };
      return this.source;
    }
    requestAnimationFrame(callback) {
      if (this.ended) return 0;
      const id = requestAnimationFrame(time => {
        this.pending.delete(id);
        if (this.ended) return;
        this.frames++;
        callback(time, this.frame);
      });
      this.pending.add(id);
      return id;
    }
    cancelAnimationFrame(id) {
      this.pending.delete(id);
      cancelAnimationFrame(id);
    }
    select() {
      this.dispatchEvent(Object.assign(new Event('select'), { frame: this.frame, inputSource: {} }));
    }
    finish() {
      if (this.ended) return;
      this.ended = true;
      for (const id of this.pending) this.cancelAnimationFrame(id);
      this.dispatchEvent(new Event('end'));
    }
    async end() {
      this.ends++;
      this.finish();
    }
  }
  replace(navigator, 'xr', {
    async isSessionSupported(mode) {
      audit.probes.push(mode);
      return audit.support.includes(mode);
    },
    async requestSession(mode, options = {}) {
      if (!audit.support.includes(mode)) throw new DOMException('Mode unavailable', 'NotSupportedError');
      if (audit.denyXR) throw new DOMException('Denied by fixture', 'NotAllowedError');
      const session = new Session(mode, options);
      audit.sessions.push(session);
      return session;
    }
  });
}

async function pageFor(mobile, support) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 780 } : { width: 872, height: 560 },
    deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, acceptDownloads: true
  });
  page.setDefaultTimeout(15000);
  await page.context().setOffline(true);
  page.on('request', r => { if (!/^(file|blob|data):/.test(r.url())) errors.push(r.url()); });
  page.on('requestfailed', r => errors.push('Missing resource ' + r.url()));
  page.on('pageerror', e => errors.push(e.stack));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(environment, support);
  await page.goto(target);
  await page.locator('#explore').waitFor();
  return page;
}

async function menu(page, ar, vr) {
  await page.locator('#explore').click();
  await page.locator('#journeys[open]').waitFor();
  for (const id of ['cameraMode', 'tourMode']) await page.locator('#' + id).waitFor();
  await page.waitForFunction(() => ['immersive-ar', 'immersive-vr'].every(
    mode => window.__testDevices.probes.includes(mode)
  ));
  for (const [id, visible] of [['arMode', ar], ['vrMode', vr]]) {
    await page.locator('#' + id).waitFor({ state: visible ? 'visible' : 'hidden' });
  }
}

async function home(page) {
  await page.locator('#winter-xr').waitFor({ state: 'detached' });
  await page.locator('#journeys[open]').waitFor({ state: 'detached' });
  await page.locator('body[data-phase=home] #explore').waitFor();
  await page.locator('#stage #world').waitFor();
  assert.deepEqual(errors, []);
}

// Read the displayed WebGL image. Controls alone could look operational
// while the canvas stays blank, including after an XR session has ended.
async function rendered(page, binocular = false) {
  await page.waitForFunction(stereo => {
    const world = document.querySelector('#world');
    // At an AR viewing distance of 1.1 m, the miniature spans only about
    // 12% of the image. Sample the whole 320 px simulated viewport.
    const side = document.querySelector('[data-mode=ar]') ? 160 : 40;
    const c = new OffscreenCanvas(side * 2, side).getContext('2d');
    c.drawImage(world, 0, 0, side * 2, side);
    const eye = x => c.getImageData(x, 0, side, side).data;
    const l = eye(0), r = eye(side);
    const varied = rgba => {
      const colors = new Set();
      for (let i = 0; i < rgba.length; i += 4) {
        if (rgba[i+3] > 80) colors.add((rgba[i] << 16) | (rgba[i+1] << 8) | rgba[i+2]);
      }
      return colors.size > 60;
    };
    return stereo ? varied(l) && varied(r) && l.some((v, i) => Math.abs(v-r[i]) > 8) : varied(l) || varied(r);
  }, binocular);
}

async function drag(page, touch) {
  const root = page.locator('#winter-xr');
  const before = await root.getAttribute('data-pose');
  const box = await page.locator('#xr-surface').boundingBox();
  assert.ok(box?.width && box.height, 'No interactive surface');
  const cdp = touch ? await page.context().newCDPSession(page) : null;
  for (let i = 0; i <= 8; i++) {
    const x = Math.round(box.x + box.width * (0.42 + 0.022 * i));
    const y = Math.round(box.y + box.height * (0.45 + 0.009 * i));
    if (cdp) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x, y, id: 1 }]
      });
    } else {
      await page.mouse.move(x, y);
      if (!i) await page.mouse.down();
    }
  }
  if (cdp) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await cdp.detach();
  } else await page.mouse.up();
  await page.waitForFunction(prev => {
    const current = document.querySelector('#winter-xr')?.dataset.pose;
    return current && current !== prev && current.split(',').every(x => Number.isFinite(+x));
  }, before);
  assert.ok(await page.evaluate(kind => window.__testDevices.moves.includes(kind), touch ? 'touch' : 'mouse'));
}

async function pinchAndRotate(page) {
  const client = await page.context().newCDPSession(page);
  const { width, height } = page.viewportSize();
  const send = (type, touchPoints) => client.send('Input.dispatchTouchEvent', {type, touchPoints});
  try {
    for (let i = 0; i <= 5; i++) {
      await send(i ? 'touchMove' : 'touchStart', [-1, 1].map(sign => ({
        id: sign === -1 ? 1 : 2,
        x: Math.round(width * 0.5 + sign * (55 + i * 5)),
        y: Math.round(height * 0.42 + sign * i * 5)
      })));
    }
    await send('touchEnd', []);
    const pose = (await page.locator('#winter-xr').getAttribute('data-pose')).split(',').map(Number);
    assert.ok(Math.abs(pose[2]) > 0.15 && pose[3] > 1.25, 'Pinch and turn failed, pose ' + pose);
  } finally { await client.detach(); }
}

async function photo(page) {
  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('#xr-photo').click()
  ]);
  assert.match(download.suggestedFilename(), /\.png$/i);
  const chunks = [];
  for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  const png = Buffer.concat(chunks);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const width = png.readUInt32BE(16), height = png.readUInt32BE(20);
  const v = page.viewportSize();
  assert.ok(Math.abs(width / height - v.width / v.height) < 0.005, 'Incorrect photo aspect');
  assert.ok(Math.max(width, height) >= 1024 && Math.max(width, height) <= 2048);
  // Check decoded content as well as the PNG header. A camera-only frame and
  // an opaque 3D frame both fail this composition check.
  const { teal, other } = await page.evaluate(async encoded => {
    const bytes = Uint8Array.from(atob(encoded), ch => ch.charCodeAt(0));
    const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const c = new OffscreenCanvas(48, 96).getContext('2d');
    c.drawImage(bitmap, 0, 0, 48, 96);
    bitmap.close();
    const rgba = c.getImageData(0, 0, 48, 96).data;
    let teal = 0, other = 0;
    for (let i = 0; i < rgba.length; i += 4) {
      const [r, g, b, a] = rgba.subarray(i, i + 4);
      if (a < 220) continue;
      if (r < 55 && g > 130 && b > 115) teal++;
      else if (g < 128 || b > 205) other++;
    }
    return { teal, other };
  }, png.toString('base64'));
  assert.ok(teal > 350 && other > 75, 'Missing camera backdrop or model ' + JSON.stringify({ teal, other }));
  await download.delete();
}

async function camera() {
  const page = await pageFor(true, []);
  try {
    await menu(page, false, false);
    assert.equal(await page.evaluate(() => window.__testDevices.requests.length), 0);
    await page.locator('#cameraMode').tap();
    await page.locator('#journeys[open] #journeyError').filter({ hasText: /权限|相机|摄像头/ }).waitFor();
    await page.locator('#winter-xr').waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => window.__testDevices.requests.length), 1);
    await page.evaluate(() => { window.__testDevices.permission = 'pending'; });
    await page.locator('#cameraMode').tap();
    await page.waitForFunction(() => !!window.__testDevices.grant);
    await page.locator('#xr-exit').tap();
    await home(page);
    await page.evaluate(() => window.__testDevices.grant());
    await page.waitForFunction(() => window.__testDevices.tracks[0]?.readyState === 'ended');
    await home(page);

    await page.evaluate(() => { window.__testDevices.permission = 'granted'; });
    await menu(page, false, false);
    await page.locator('#cameraMode').tap();
    await page.locator('#winter-xr[data-mode=camera][data-state=ready]').waitFor();
    assert.equal(await page.evaluate(() => window.__testDevices.tracks.at(-1).readyState), 'live');
    const root = page.locator('#winter-xr');
    const initialPose = await root.getAttribute('data-pose');
    await drag(page, true);
    const scale = page.locator('#xr-scale');
    const initial = await scale.inputValue();
    await scale.press('ArrowRight');
    assert.notEqual(await scale.inputValue(), initial);
    await page.locator('#xr-rotate').tap();
    assert.ok(Math.abs(Number((await root.getAttribute('data-pose')).split(',')[2])) > 0.1);
    await page.locator('#xr-reset').tap();
    assert.equal(await scale.inputValue(), initial);
    assert.equal(await root.getAttribute('data-pose'), initialPose);
    await pinchAndRotate(page);
    await page.locator('#xr-reset').tap();
    assert.equal(await root.getAttribute('data-pose'), initialPose);
    await photo(page);
    await page.locator('#xr-exit').tap();
    await home(page);
    const audit = await page.evaluate(() => ({
      videoOnly: window.__testDevices.requests.every(c => !!c.video && !c.audio),
      tracks: window.__testDevices.tracks.map(t => t.readyState)
    }));
    assert.deepEqual(audit, { videoOnly: true, tracks: ['ended', 'ended'] });
    console.log('PASS camera denial, late permission, touch drag, pinch, rotation, scale, composite PNG, track cleanup');
  } finally { await page.context().close(); }
}

async function tourAndXR() {
  const page = await pageFor(false, ['immersive-ar']);
  try {
    await menu(page, true, false);
    await page.evaluate(() => { window.__testDevices.denyXR = true; });
    await page.locator('#arMode').click();
    await page.locator('#journeys[open] #journeyError').filter({hasText:/设备|权限|沉浸/}).waitFor();
    await page.locator('#winter-xr').waitFor({state:'detached'});
    await page.locator('#journeys .close').click();
    await home(page);
    await page.evaluate(() => {
      window.__testDevices.denyXR = false;
      window.__testDevices.support = ['immersive-vr'];
    });
    await menu(page, false, true);
    await page.locator('#journeys .close').click();
    await home(page);
    await page.evaluate(() => window.__testDevices.support.push('immersive-ar'));
    console.log('PASS AR-only and VR-only discovery, XR denial and recovery');
    await menu(page, true, true);
    await page.locator('#tourMode').click();
    await page.locator('#winter-xr[data-mode=tour][data-state=ready]').waitFor();
    await drag(page, false);
    for (const view of [1, 2, 0]) {
      await page.locator('#xr-view-' + view).click();
      await page.locator('#winter-xr[data-view="' + view + '"]').waitFor();
    }
    await page.locator('#xr-stereo').click();
    await page.locator('#winter-xr[data-stereo=true]').waitFor();
    await rendered(page, true);
    await page.locator('#xr-stereo').click();
    await page.locator('#winter-xr[data-stereo=false]').waitFor();
    await page.locator('#xr-exit').click();
    await home(page);
    console.log('PASS desktop orbit, viewpoint changes and stereo return');

    await menu(page, true, true);
    await page.locator('#arMode').click();
    await page.locator('#winter-xr[data-mode=ar][data-state=searching]').waitFor();
    await page.waitForFunction(() => window.__testDevices.sessions[0]?.hits > 1);
    await page.locator('#xr-place').click();
    await page.locator('#winter-xr[data-state=placed]').waitFor();
    await rendered(page);
    await page.locator('#xr-place').click();
    await page.locator('#winter-xr[data-state=searching]').waitFor();
    await page.locator('#xr-exit').click();
    await home(page);
    await page.waitForFunction(() => window.__testDevices.sessions[0].ended);

    await menu(page, true, true);
    await page.locator('#vrMode').click();
    await page.locator('#winter-xr[data-mode=vr][data-state=ready]').waitFor();
    await page.waitForFunction(() => window.__testDevices.sessions[1]?.eyes.size === 2);
    await rendered(page, true);
    const current = await page.locator('#winter-xr').getAttribute('data-view');
    await page.evaluate(() => window.__testDevices.sessions[1].select());
    await page.waitForFunction(prev => document.querySelector('#winter-xr').dataset.view !== prev, current);
    // Simulate leaving the session with the headset's system control.
    await page.evaluate(() => window.__testDevices.sessions[1].finish());
    await home(page);
    await rendered(page);
    const { requests, sessions } = await page.evaluate(() => ({
      requests: window.__testDevices.requests.length,
      sessions: window.__testDevices.sessions.map(s => ({
        mode: s.mode, spaces: s.spaces, eyes: [...s.eyes], ended: s.ended, ends: s.ends,
        cancelled: s.cancelled, pending: s.pending.size, frames: s.frames
      }))
    }));
    assert.equal(requests, 0, 'Tour and WebXR should not request the webcam');
    assert.deepEqual(sessions.map(s => s.mode), ['immersive-ar', 'immersive-vr']);
    assert.ok(sessions.every(s => s.ended && !s.pending && s.frames && s.spaces.includes('local')));
    assert.ok(sessions[0].spaces.includes('viewer'));
    assert.equal(sessions[0].ends, 1);
    assert.equal(sessions[0].cancelled, 1);
    assert.deepEqual(sessions[0].eyes, ['none']);
    assert.deepEqual(sessions[1].eyes, ['left', 'right']);
    console.log('PASS mock AR hit test, placement and exit, mock binocular VR select and system exit');
  } finally { await page.context().close(); }
}

try {
  await camera();
  await tourAndXR();
  assert.deepEqual(errors, []);
} finally {
  if (errors.length) console.error(errors);
  await browser.close();
}
