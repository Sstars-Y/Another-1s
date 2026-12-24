const names = new Map([
  ['lamp', '路灯'], ['bench', '长椅'], ['tree', '圣诞树'], ['window', '雾窗']
]);

function frost(canvas, reveal) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return reveal();
  const { width: w, height: h } = canvas.getBoundingClientRect();
  if (!w || !h) return reveal();
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  ctx.scale(scale, scale);

  const mist = ctx.createLinearGradient(0, 0, w, h);
  mist.addColorStop(0, '#cce7f6e8');
  mist.addColorStop(.47, '#7499bba8');
  mist.addColorStop(1, '#d7eef9e0');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#f0fbff66';
  ctx.strokeStyle = '#f0fbff55';
  ctx.lineWidth = .7;
  for (let i = 0; i < w * h / 38; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    ctx.fillRect(x, y, Math.random() * 1.6, 1);
    if (i % 23 || Math.min(x, y, w - x, h - y) > 42) continue;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(x);
    ctx.beginPath();
    for (let arm = 0; arm < 6; arm++) {
      ctx.rotate(Math.PI / 3);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 4 + Math.random() * 13);
      ctx.moveTo(-3, 8);
      ctx.lineTo(0, 5);
      ctx.lineTo(3, 8);
    }
    ctx.stroke();
    ctx.restore();
  }

  const radius = Math.max(20, Math.min(40, Math.min(w, h) * .18));
  const brush = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  brush.addColorStop(.72, '#000');
  brush.addColorStop(1, '#0000');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = brush;

  // Count distinct covered cells without reading pixels back from the GPU.
  const cols = Math.ceil(w / 10), rows = Math.ceil(h / 10);
  const cleared = new Set();
  function dab(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.restore();
    for (let j = Math.max(0, Math.floor((y - radius) / 10)); j < rows && j * 10 < y + radius; j++) {
      for (let i = Math.max(0, Math.floor((x - radius) / 10)); i < cols && i * 10 < x + radius; i++) {
        if (Math.hypot(i * 10 + 5 - x, j * 10 + 5 - y) < radius * .9) cleared.add(j * cols + i);
      }
    }
  }

  let pointer = null, last;
  function wipe(event) {
    if (pointer !== event.pointerId) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * w / rect.width;
    const y = (event.clientY - rect.top) * h / rect.height;
    const [a, b] = last || [x, y];
    const steps = Math.max(1, Math.ceil(Math.hypot(x - a, y - b) / (radius * .3)));
    for (let i = 1; i <= steps; i++) dab(a + (x - a) * i / steps, b + (y - b) * i / steps);
    last = [x, y];
    if (cleared.size >= cols * rows * .18) {
      pointer = null;
      reveal();
    }
  }
  canvas.onpointerdown = event => {
    if (pointer !== null || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    pointer = event.pointerId;
    last = null;
    wipe(event);
  };
  canvas.onpointermove = wipe;
  canvas.onlostpointercapture = event => {
    if (pointer === event.pointerId) pointer = null;
  };
}

export function unveil({ spot, text, photo }) {
  if (!names.has(spot)) return;
  const previous = document.getElementById('unveil');
  if (previous) {
    previous.close();
    previous.remove();
  }
  const dialog = document.createElement('dialog');
  dialog.id = 'unveil';
  dialog.setAttribute('aria-labelledby', 'unveilTitle');
  dialog.innerHTML = `
    <button type="button" class="close" aria-label="关闭">×</button>
    <h2 id="unveilTitle"></h2>
    <div class="pane"><div class="memory"><p></p></div></div>`;
  dialog.querySelector('h2').textContent = names.get(spot);
  dialog.querySelector('p').textContent = Array.from(String(text ?? '')).slice(0, 120).join('');
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();

  const pane = dialog.querySelector('.pane');
  const memory = pane.firstElementChild;
  const hasPhoto = typeof photo === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/i.test(photo);
  if (hasPhoto) {
    const image = new Image();
    image.alt = `${names.get(spot)}的回忆`;
    image.onerror = () => image.remove();
    image.src = photo;
    memory.prepend(image);
  }

  const frozen = hasPhoto || spot === 'bench' || spot === 'window';
  if (frozen) {
    dialog.classList.add('frozen');
    memory.inert = true;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    pane.append(canvas);
    const now = document.createElement('button');
    now.type = 'button';
    now.id = 'unveilNow';
    now.textContent = '一键揭开';
    dialog.append(now);
    const reveal = () => {
      dialog.classList.remove('frozen');
      memory.inert = false;
      if (document.activeElement === now) dialog.querySelector('.close').focus();
      now.remove();
    };
    now.onclick = reveal;
    document.body.append(dialog);
    dialog.showModal();
    frost(canvas, reveal);
  } else {
    document.body.append(dialog);
    dialog.showModal();
  }
  return dialog;
}
