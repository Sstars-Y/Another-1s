const tau = Math.PI * 2;
const clamp = x => Math.max(0, Math.min(1, x));

function randomStream(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function layer(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c.getContext('2d');
}

function dot(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}

function halo(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,170,46,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// The cloud field only needs low frequencies. Keep the ice needles and beads
// on the full-resolution sheet so they stay sharp over the soft mist.
function mist(ctx, w, h, rng) {
  const scale = Math.min(1, 600 / Math.max(w, h));
  const nx = Math.max(1, Math.round(w * scale)), ny = Math.max(1, Math.round(h * scale));
  const low = layer(nx, ny);
  const pixels = low.createImageData(nx, ny);
  const table = Float32Array.from({ length: 65536 }, () => rng() - 0.5);
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), k = ix + 256 * iy;
    const u = x - ix, v = y - iy;
    const a = table[k & 65535] * (1 - u) + table[(k + 1) & 65535] * u;
    const b = table[(k + 256) & 65535] * (1 - u) + table[(k + 257) & 65535] * u;
    return a + (b - a) * v;
  }
  const size = Math.min(nx, ny);
  for (let j = 0, i = 0; j < ny; j++) {
    const y = j / size, dy = 2 * j / ny - 1;
    for (let k = 0; k < nx; k++) {
      const x = k / size, dx = 2 * k / nx - 1;
      const grain = noise(x * 64, y * 64) + 0.6 * (rng() - 0.5);
      const cloud = noise(x * 4, y * 4) + 0.53 * noise(x * 16, y * 16) + 0.3 * grain;
      const edge = clamp(dx ** 4 + dy ** 4 + cloud * 0.21);
      const light = 24 * cloud + 67 * edge + 7 * grain;
      pixels.data[i++] = 112 + light;
      pixels.data[i++] = 153 + 0.9 * light;
      pixels.data[i++] = 182 + 0.73 * light;
      pixels.data[i++] = 96 + 91 * edge + 32 * cloud + 12 * grain;
    }
  }
  low.putImageData(pixels, 0, 0);
  ctx.drawImage(low.canvas, 0, 0, w, h);
}

function droplet(ctx, x, y, r) {
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.85, r * 1.15, 0, 0, tau);
  ctx.fillStyle = 'rgba(18,48,77,.16)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y + 0.29 * r, r * 0.7, 0.4, 2.6);
  ctx.strokeStyle = 'rgba(206,239,255,.58)';
  ctx.lineWidth = r * 0.25;
  ctx.stroke();
  dot(ctx, x - r * 0.29, y - r * 0.54, r * 0.24, 'rgba(255,255,255,.88)');
}

// Each fern starts on the frame. Its paired spines grow at roughly sixty
// degrees to the stem and end in finer, slightly offset crystalline fans.
function ice(ctx, w, h) {
  const rng = randomStream(610524);
  const u = Math.min(w, h);
  mist(ctx, w, h, rng);
  function needle(x, y, a, len, width, depth) {
    const vx = Math.cos(a), vy = Math.sin(a);
    ctx.moveTo(x - vy * width, y + vx * width);
    ctx.lineTo(x + vx * len, y + vy * len);
    ctx.lineTo(x + vy * width, y - vx * width);
    ctx.closePath();
    if (!depth) return;
    const count = depth === 2 ? 9 : 5;
    for (let i = 1; i <= count; i++) {
      const t = (i + rng() * 0.4) / (count + 1);
      const d = len * t, span = 0.33 * len * (1 - t ** 1.65);
      for (const sign of [-1, 1]) {
        needle(x + vx * d, y + vy * d, a + sign * (0.83 + rng() * 0.25),
          span * (0.45 + rng() * 0.73), width * 0.48, depth - 1);
      }
    }
  }
  const frames = [[0, 0, w, 0, 1.57], [0, h, w, 0, -1.57], [0, 0, 0, h, 0], [w, 0, 0, h, Math.PI]];
  for (const [x, y, dx, dy, angle] of frames) {
    const n = Math.ceil(34 * (dx + dy) / u);
    for (let i = 0; i < n; i++) {
      const t = (i + rng()) / n;
      const corner = Math.abs(2 * t - 1) ** 3;
      const len = u * (0.028 + (0.096 + 0.15 * corner) * rng() ** 1.55);
      ctx.beginPath();
      needle(x + t * dx, y + t * dy, angle + (rng() - 0.5) * 1.95,
        len, 0.52 + 0.011 * len, len > 0.077 * u ? 2 : 1);
      ctx.fillStyle = 'rgba(225,249,255,' + (0.15 + 0.37 * rng()) + ')';
      ctx.fill();
    }
  }
  for (let i = 0; i < w * h / 104; i++) {
    const x = rng() * w, y = rng() * h;
    const edge = Math.max(Math.abs(x / w * 2 - 1), Math.abs(y / h * 2 - 1));
    const radius = (0.34 + rng() ** 4 * 0.96) * Math.max(0.7, u / 880);
    ctx.fillStyle = rng() < 0.73 ? 'rgba(229,248,255,.24)' : 'rgba(28,54,79,.21)';
    ctx.fillRect(x, y, radius, radius * (1 + 0.95 * edge));
  }
  for (let i = 0; i < 470 * w * h / (u * u); i++) {
    const x = rng() * w, y = rng() * h;
    const edge = Math.max(Math.abs(x / w * 2 - 1), Math.abs(y / h * 2 - 1));
    if (rng() > 0.07 + edge ** 4) continue;
    const r = u * (0.001 + 0.0053 * rng() ** 3);
    if (r > 1.1) droplet(ctx, x, y, r);
    else dot(ctx, x, y, r, 'rgba(224,247,255,.54)');
  }
}

// Sample the left lobe from cleft to tip, then mirror it in reverse.
function heart(w, h, r) {
  const points = [];
  function curve(a, b, c, d) {
    for (let i = points.length ? 1 : 0; i <= 60; i++) {
      const t = i / 60, s = 1 - t;
      const at = k => s ** 3 * a[k] + 3 * t * s * (s * b[k] + t * c[k]) + t ** 3 * d[k];
      points.push([0.5 * w + r * at(0), 0.44 * h + r * at(1)]);
    }
  }
  curve([0, -0.47], [-0.32, -1.09], [-1, -0.88], [-1, -0.32]);
  curve([-1, -0.32], [-1, 0.15], [-0.37, 0.55], [0, 0.9]);
  for (let i = points.length - 2; i >= 0; i--) points.push([w - points[i][0], points[i][1]]);
  return points;
}

// One coordinate system for the editable half and its compact gift payload.
// The editor displays a 440×256 sheet but only the left side is writable.
export const inkGuide = heart(0, 0, 1).slice(0, 121)
  .map(([x, y]) => [220 + 116 * x, 122 + 116 * y]);

export function pairedInk(ink) {
  const left = ink.map(([x, y]) => [(x - 220) / 116, (y - 122) / 116]);
  const first = left[0], last = left.at(-1);
  // Keep the two joins exactly where the sender left them. Move only the
  // ends of the receiving guide, never reshape the sender's own stroke.
  const right = inkGuide.map(([x, y], i) => {
    const a = clamp(1 - i / 34) ** 2, b = clamp(1 - (120 - i) / 34) ** 2;
    return [(220 - x) / 116 + first[0] * a + last[0] * b,
      (y - 122) / 116 + (first[1] + .47) * a + (last[1] - .9) * b];
  });
  right[0] = first;
  right[120] = last;
  return { left, right };
}

// The hand tracker can lift, resume, or trace backwards. Preserve measured
// positions and complete only the missing spans, following the guide's bend.
function joinedPath(right, marks) {
  const path = right.slice();
  let a = 0;
  for (let b = 1; b < right.length; b++) {
    if (b < right.length - 1 && !marks[b]) continue;
    if (b < right.length - 1) path[b] = marks[b];
    for (let i = a + 1; i < b; i++) {
      const t = (i - a) / (b - a);
      path[i] = right[i].map((v, k) => v + (path[a][k] - right[a][k]) * (1 - t)
        + (path[b][k] - right[b][k]) * t);
    }
    a = b;
  }
  return path;
}

function lightInk(ctx, path, end, r, now, cool, spark) {
  if (end < 0) return;
  const s = Math.max(.72, r / 144);
  ctx.save();
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  for (let i = 0; i <= end; i++) {
    const p = path[i];
    if (!p) continue;
    if (path[i-1]) ctx.lineTo(...p);
    else ctx.moveTo(...p);
  }
  const color = cool ? '127,214,255' : '255,172,58';
  for (const [width, alpha] of [[20,.06], [10,.13], [4.7,.45], [1.85,.95]]) {
    ctx.lineWidth = width * s;
    ctx.strokeStyle = width < 2 ? (cool ? '#e6fbff' : '#fff1b1') : 'rgba(' + color + ',' + alpha + ')';
    ctx.stroke();
  }
  if (spark) gleam(ctx, ...path[end], s * (10 + 1.8 * Math.sin(now * 5)));
  ctx.restore();
}

function gleam(ctx, x, y, r) {
  halo(ctx, x, y, r * 2.6, 'rgba(255,181,61,.64)');
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const t = i * tau / 8, s = i % 2 ? 0.17 : 1;
    ctx.lineTo(x + 0.75 * r * s * Math.cos(t), y + r * s * Math.sin(t));
  }
  ctx.closePath();
  ctx.fillStyle = '#fffce5';
  ctx.fill();
}

function illuminate(ctx, points, r, now, progress) {
  const guide = progress < 0, half = inkGuide.length - 1;
  const end = guide ? half : half + Math.round(progress * half);
  const size = Math.max(1, r / 160);
  ctx.save();
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i <= end; i++) ctx.lineTo(...points[i]);
  function line(width, color) {
    ctx.lineWidth = width * size;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  if (guide) {
    ctx.setLineDash([0.023 * r, 0.05 * r]);
    ctx.lineDashOffset = -now * r * 0.063;
    line(7.5, 'rgba(255,176,63,.19)');
    line(3.6, 'rgba(255,200,93,.5)');
    line(1.65, '#fff5ce');
    ctx.setLineDash([]);
    const t = (now * 0.245) % 1;
    const i = Math.round(clamp((t - 0.08) / 0.84) * half);
    gleam(ctx, ...points[i], size * (7 + 2 * Math.sin(now * 4)));
    for (const k of [0, half]) dot(ctx, ...points[k], size * 2.5, '#fffce4');
  } else {
    const complete = clamp((progress - 0.83) / 0.17);
    ctx.globalCompositeOperation = 'lighter';
    if (complete) {
      ctx.globalAlpha = complete * (0.8 + 0.16 * Math.sin(now * 3));
      halo(ctx, points[0][0], points[0][1] + r * 0.45, r * 1.29, 'rgba(255,164,37,.18)');
      ctx.globalAlpha = 1;
    }
    line(30, 'rgba(255,132,29,.045)');
    line(17, 'rgba(255,151,41,.085)');
    line(9, 'rgba(255,178,54,.20)');
    line(4.5, 'rgba(255,196,61,.62)');
    line(1.95, '#fff0ac');
    const [x, y] = points[end];
    gleam(ctx, x, y, size * (12 + 3 * Math.sin(now * 5)));
    for (let i = 0; i < 36; i++) {
      const k = (i * 79 + 17) % (2 * half);
      if (k > end) continue;
      const a = Math.sin(now * 2.65 + i * 3.83);
      if (a < 0) continue;
      ctx.globalAlpha = a * a * 0.84;
      const [px, py] = points[k];
      gleam(ctx, px + Math.sin(i * 9.5) * size * 6, py - 12 * size * a, size * (1.6 + i % 4));
    }
  }
  ctx.restore();
}

export function frost(canvas) {
  const ctx = canvas.getContext('2d');
  let w, h, r, points, glass, wet, brush, scale, last, swept;
  const trail = [], beads = [];
  const random = randomStream(6125);
  let script = null, preview, guide, reply, started, sweptRight;
  const marks = [], traces = [];
  let measured = [];
  const project = ([x, y]) => [.5 * w + x * r, .44 * h + y * r];
  function projectInk() {
    if (!script) return;
    preview = script.left.map(project);
    guide = script.right.map(project);
    measured = traces.map(p => p && project(p));
    reply = null;
  }
  function setInk(ink) {
    const valid = Array.isArray(ink) && ink.length >= 2 && ink.length <= 80 &&
      ink.every(p => Array.isArray(p) && p.length === 2 &&
        p.every(n => Number.isInteger(n) && n >= 0 && n <= 255));
    script = valid ? pairedInk(ink) : null;
    if (w) projectInk();
    reset();
  }

  function wipe(x, y, byHand) {
    const diameter = brush.canvas.width;
    wet.globalCompositeOperation = 'destination-out';
    wet.drawImage(brush.canvas, x - diameter / 2, y - diameter / 2);
    wet.globalCompositeOperation = 'source-over';
    if (byHand && random() < 0.31) {
      const a = random() * tau;
      droplet(wet, x + diameter * 0.39 * Math.cos(a), y + diameter * 0.39 * Math.sin(a),
        diameter * (0.014 + random() * 0.038));
    }
  }

  function restoreGlass() {
    wet.clearRect(0, 0, wet.canvas.width, wet.canvas.height);
    wet.drawImage(glass.canvas, 0, 0);
    for (const [x, y] of trail) {
      const [px, py] = script ? project([x,y]) : [x * w, y * h];
      wipe(px * scale, py * scale, true);
    }
    swept = sweptRight = -1;
  }

  function slideBeads(now) {
    ctx.save();
    for (let i = beads.length - 1; i >= 0; i--) {
      const bead = beads[i];
      bead.start ??= now;
      const t = clamp((now - bead.start) / bead.duration);
      if (t === 1) {
        beads.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = 1 - t ** 3;
      const size = bead.size * Math.min(w, h);
      droplet(ctx, bead.x * w, bead.y * h + 6 * size * t * t, size * (1 - 0.25 * t));
    }
    ctx.restore();
  }

  function resize() {
    if (!canvas.width || !canvas.height || (w === canvas.width && h === canvas.height)) return;
    w = canvas.width;
    h = canvas.height;
    r = Math.min(0.27 * w, 0.214 * h);
    points = heart(w, h, r);
    projectInk();
    scale = Math.min(1, Math.sqrt(2000000 / (w * h)));
    const width = Math.max(1, Math.round(w * scale)), height = Math.max(1, Math.round(h * scale));
    glass = layer(width, height);
    wet = layer(width, height);
    ice(glass, width, height);
    const d = Math.max(8, Math.round(0.106 * Math.min(width, height)));
    brush = layer(d, d);
    const fade = brush.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, d / 2);
    fade.addColorStop(0, 'rgba(0,0,0,.99)');
    fade.addColorStop(0.27, 'rgba(0,0,0,.67)');
    fade.addColorStop(0.55, 'rgba(0,0,0,.23)');
    fade.addColorStop(0.79, 'rgba(0,0,0,.048)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    dot(brush, d / 2, d / 2, d / 2, fade);
    last = null;
    restoreGlass();
  }

  function reset() {
    last = null;
    reply = started = null;
    marks.length = traces.length = measured.length = 0;
    trail.length = 0;
    beads.length = 0;
    if (wet) restoreGlass();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function lift() {
    if (traces.at(-1)) { traces.push(null); measured.push(null); }
  }
  function stroke(x, y, down) {
    if (!down) { last = null; lift(); return; }
    resize();
    if (!wet || !Number.isFinite(x) || !Number.isFinite(y)) return;
    x = clamp(x);
    y = clamp(y);
    const [sx, sy] = last || [x, y];
    const distance = Math.hypot((x - sx) * w, (y - sy) * h);
    const step = brush.canvas.width * 0.1 / scale;
    if (last && distance < step * 0.48) return;
    const count = Math.max(1, Math.ceil(distance / step));
    for (let i = 1; i <= count; i++) {
      const px = sx + (x - sx) * i / count, py = sy + (y - sy) * i / count;
      wipe(px * w * scale, py * h * scale, true);
      if (script) {
        const pt = [(px - .5) * w / r, (py - .44) * h / r];
        trail.push(pt);
        let best = .31 ** 2, index = -1;
        for (let k = 0; k < script.right.length; k++) {
          const v = script.right[k];
          const d = (v[0] - pt[0]) ** 2 + (v[1] - pt[1]) ** 2;
          if (d < best) { best = d; index = k; }
        }
        if (index >= 0) {
          marks[index] = pt; reply = null;
          traces.push(pt); measured.push(project(pt));
        } else lift();
      } else trail.push([px, py]);
      if (beads.length < 24 && random() < 0.078) {
        const a = random() * tau;
        beads.push({ x: px + 3 * step * Math.cos(a) / w, y: py + 3 * step * Math.sin(a) / h,
          size: 0.0018 + 0.0034 * random(), duration: 1 + 1.7 * random() });
      }
    }
    last = [x, y];
  }

  function drawPair(now, p) {
    started ??= now;
    const age = now - started;
    const leftEnd = p >= 0 ? preview.length - 1 :
      Math.round(clamp((age - .16) / 1.2) * (preview.length - 1));
    const rightEnd = p < 0 ? -1 : Math.round(p * 120);
    if (leftEnd < swept || rightEnd < sweptRight) restoreGlass();
    if (p >= 0 && !reply) reply = joinedPath(script.right, marks).map(project);
    function clearSegment(path, i) {
      const [x,y] = path[i], [u,v] = path[Math.max(0, i - 1)];
      const n = Math.max(1, Math.ceil(Math.hypot(x - u, y - v) * scale / (.12 * brush.canvas.width)));
      for (let j = 1; j <= n; j++)
        wipe((u + (x-u) * j/n) * scale, (v + (y-v) * j/n) * scale, false);
    }
    while (swept < leftEnd) clearSegment(preview, ++swept);
    while (sweptRight < rightEnd) clearSegment(reply, ++sweptRight);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(wet.canvas, 0, 0, w, h);
    if (beads.length) slideBeads(now);
    lightInk(ctx, preview, leftEnd, r, now, false, leftEnd < preview.length - 1);
    if (p < 0) {
      ctx.save();
      ctx.globalAlpha = clamp((age - .94) / .42);
      illuminate(ctx, guide, r, Math.max(0, age - 1.24), -1);
      ctx.restore();
    }
    // Keep the recipient's line visible as the answering glow travels along it.
    ctx.save();
    ctx.globalAlpha = .63;
    lightInk(ctx, measured, measured.length - 1, r, now, true, false);
    ctx.restore();
    if (p >= 0) {
      lightInk(ctx, reply, rightEnd, r, now, true, true);
      if (p > .85) halo(ctx, .5*w, .44*h, r*1.32, 'rgba(255,179,83,' + ((p-.85)*1.5) + ')');
    }
  }

  function draw(now, progress = -1) {
    resize();
    if (!wet) return;
    const p = progress < 0 ? -1 : clamp(progress);
    if (script) return drawPair(now, p);
    const end = p < 0 ? -1 : Math.round((points.length - 1) * 0.5 * (1 + p));
    if (end < swept) restoreGlass();
    while (swept < end) {
      const [x, y] = points[++swept];
      wipe(x * scale, y * scale, false);
    }
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(wet.canvas, 0, 0, w, h);
    if (beads.length) slideBeads(now);
    illuminate(ctx, points, r, now, p);
  }

  function guideAt(progress) {
    resize();
    const point = (script ? guide : points)[Math.round(clamp(progress) * (points.length - 1) / 2)];
    return [point[0]/w, point[1]/h];
  }
  // Keep the right-hand contour near the guide only. Discard timing, pointer
  // pressure, off-path movements and the full-resolution drawing history.
  function answer(){
    if(!script||marks.filter(Boolean).length<4)return [];
    return joinedPath(script.right,marks).filter((_,i)=>i%2===0)
      .map(p=>p.map(v=>Math.round(clamp(.5+v/5)*255)));
  }
  return { resize, reset, draw, stroke, guideAt, setInk, answer };
}
