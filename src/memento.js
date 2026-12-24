import * as T from 'three';

const { sin, cos, PI } = Math;
const brass = 0xf5b94d, honey = 0xffdd84, ivory = 0xffedc9, red = 0xd22839;
const wine = 0x942039, ink = 0x362333, blue = 0x14647b, wood = 0x783a29;

function part(g, shape, color, x = 0, y = 0, z = 0) {
  const metallic = color === brass || color === honey;
  const m = new T.MeshStandardMaterial({
    color, metalness: metallic ? 0.46 : 0.03, roughness: metallic ? 0.36 : 0.61
  });
  const item = new T.Mesh(shape, m);
  item.position.set(x, y, z);
  g.add(item);
  return item;
}

function oval(g, c, x, y, z, a, b = a, d = a) {
  const m = part(g, new T.SphereGeometry(1, 12, 8), c, x, y, z);
  m.scale.set(a, b, d);
  return m;
}

function slab(g, c, x, y, z, w, h, d, bevel = 0) {
  if (!bevel) return part(g, new T.BoxGeometry(w, h, d), c, x, y, z);
  const a = w / 2 - bevel, b = h / 2 - bevel;
  const item = relief(g, c, [[-a, -b], [a, -b], [a, b], [-a, b]], 0, d - 2 * bevel, bevel);
  item.position.set(x, y, z);
  return item;
}

function relief(g, c, outline, z, depth, bevel = 0) {
  const shape = outline instanceof T.Shape ? outline : new T.Shape(outline.map(a => new T.Vector2(...a)));
  const geo = new T.ExtrudeGeometry(shape, {
    depth, curveSegments: 8, bevelEnabled: bevel > 0, bevelSegments: 2,
    bevelThickness: bevel, bevelSize: bevel
  });
  return part(g, geo.translate(0, 0, -depth / 2), c, 0, 0, z);
}

function star(g, c, x, y, z, radius) {
  const vertices = Array.from({ length: 10 }, (_, i) => {
    const a = i * PI / 5, r = radius * (i % 2 ? 0.47 : 1);
    return [sin(a) * r, cos(a) * r];
  });
  const item = relief(g, c, vertices, z, radius * 0.15, radius * 0.055);
  item.position.set(x, y, z);
  return item;
}

function tube(g, c, points, radius, n = 16) {
  const path = new T.CatmullRomCurve3(points.map(v => new T.Vector3(...v)));
  return part(g, new T.TubeGeometry(path, n, radius, 6), c);
}

function lathe(g, c, profile) {
  const pts = profile.map(([y, r]) => new T.Vector2(r, y));
  return part(g, new T.LatheGeometry(pts, 32), c);
}

// Keep two independent faces for each sheet so that both sides remain lit
// when the town batches all the materials into a single draw call.
function sheet(g, c, nx, ny, at) {
  const pos = [], indices = [];
  for (const back of [false, true]) {
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        const a = pos.length / 3, b = a + nx + 1;
        pos.push(...at(i / nx, j / ny));
        if (i < nx && j < ny) {
          if (back) indices.push(a, b, a + 1, b, b + 1, a + 1);
          else indices.push(a, a + 1, b, b, a + 1, b + 1);
        }
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return part(g, geo, c);
}

function book(g) {
  slab(g, wine, 0, 0.464, 0.022, 0.09, 0.932, 0.143, 0.025);
  for (const d of [-1, 1]) {
    const half = new T.Group();
    g.add(half);
    half.rotation.y = -0.36 * d;
    slab(half, wine, d * 0.273, 0.465, 0, 0.552, 0.925, 0.068, 0.016);
    slab(half, brass, d * 0.265, 0.467, 0.04, 0.524, 0.865, 0.016);
    slab(half, 0xf7d597, d * 0.267, 0.47, 0.081, 0.51, 0.85, 0.075, 0.011);
    const page = (u, v) => [d * (0.014 + 0.503 * u), 0.046 + 0.849 * v + 0.024 * sin(PI * u),
      0.12 + 0.043 * sin(PI * u)];
    sheet(half, ivory, 14, 1, page);
    for (let j = 0; j < 6; j++) {
      const length = j === 2 || j === 5 ? 0.49 : 0.71;
      sheet(half, j ? 0xbe8350 : wood, 12, 1, (u, v) => {
        const [x, y, z] = page(0.125 + u * length, 0.61 - 0.084 * j + 0.018 * v);
        return [x, y, z + 0.002];
      });
    }
    star(half, d < 0 ? brass : red, 0.26 * d, 0.724, 0.17, 0.084);
    for (const x of [0.12, 0.395]) oval(half, brass, x * d, 0.723, 0.156, 0.015);
    if (d > 0) relief(half, red, [[0.411, 0.936], [0.472, 0.936], [0.472, 0.66],
      [0.441, 0.701], [0.411, 0.66]], 0.163, 0.012);
  }
}

function umbrella(g) {
  g.rotation.z = -0.14;
  tube(g, wood, [[0, 0.35, 0], [0, 0.124, 0], [-0.045, 0.05, 0], [-0.121, 0.031, 0],
    [-0.196, 0.079, 0], [-0.209, 0.143, 0]], 0.035, 24);
  oval(g, brass, -0.209, 0.144, 0, 0.038);
  lathe(g, brass, [[0.285, 0.039], [0.33, 0.039], [0.332, 0.02], [0.978, 0.02]]);
  for (let i = 0; i < 10; i++) {
    function canopy(u, v) {
      const a = (i + u - 0.5) * PI / 5;
      const wave = sin(PI * u);
      const radius = 0.556 * sin(v * 1.4) * (1 + wave * 0.018);
      return [radius * sin(a), 0.92 - 0.373 * (1 - cos(v * 1.4)) + 0.043 * v * wave, radius * cos(a)];
    }
    sheet(g, i % 2 ? red : 0xf23a38, 6, 8, canopy);
    tube(g, wine, Array.from({ length: 7 }, (_, j) => canopy(0, j / 6)), 0.006, 8);
    tube(g, honey, Array.from({ length: 7 }, (_, j) => canopy(j / 6, 1)), 0.007, 8);
    oval(g, brass, ...canopy(0, 1), 0.016);
  }
  oval(g, brass, 0, 0.937, 0, 0.04, 0.065, 0.04);
}

function ticket(g) {
  g.rotation.z = 0.51;
  const s = new T.Shape();
  s.moveTo(-0.52, -0.28);
  s.lineTo(0.52, -0.28);
  s.lineTo(0.52, -0.07);
  s.absarc(0.52, 0, 0.07, -PI / 2, -3 * PI / 2, true);
  s.lineTo(0.52, 0.28);
  s.lineTo(-0.52, 0.28);
  s.lineTo(-0.52, 0.07);
  s.absarc(-0.52, 0, 0.07, PI / 2, -PI / 2, true);
  s.closePath();
  relief(g, brass, s, 0, 0.07, 0.014);
  for (const d of [-1, 1]) {
    slab(g, wood, 0, d * 0.238, 0.053, 0.95, 0.013, 0.012);
    for (const x of [-0.47, 0.47]) slab(g, wood, x, d * 0.181, 0.053, 0.013, 0.112, 0.012);
  }
  for (let i = -4; i <= 4; i++) oval(g, wood, 0.219, i * 0.05, 0.052, 0.013, 0.013, 0.006);
  star(g, wine, 0.337, 0, 0.06, 0.082);
  // A little raised locomotive and a cut-away stub.
  slab(g, ink, -0.128, -0.08, 0.061, 0.496, 0.041, 0.029);
  slab(g, ink, -0.269, 0.032, 0.063, 0.185, 0.184, 0.031);
  slab(g, ink, -0.269, 0.139, 0.063, 0.23, 0.034, 0.042);
  slab(g, honey, -0.269, 0.044, 0.085, 0.096, 0.078, 0.014);
  slab(g, wine, -0.034, -0.001, 0.063, 0.279, 0.123, 0.048, 0.017);
  relief(g, ink, [[0.013, 0.053], [0.079, 0.053], [0.098, 0.13], [-0.006, 0.13]], 0.061, 0.036);
  for (const [x, y, r] of [[0.032, 0.165, 0.014], [-0.022, 0.18, 0.023], [-0.09, 0.191, 0.03]]) {
    oval(g, ivory, x, y, 0.058, r, r, 0.012);
  }
  for (const x of [-0.27, -0.091, 0.056]) {
    oval(g, ink, x, -0.125, 0.077, 0.065, 0.065, 0.023);
    oval(g, honey, x, -0.125, 0.1, 0.025, 0.025, 0.008);
  }
}

function boat(g) {
  relief(g, blue, [[-0.53, 0.223], [0.54, 0.223], [0.312, 0.021], [-0.366, 0.021]], 0, 0.29, 0.021);
  slab(g, brass, 0, 0.229, 0, 1.122, 0.042, 0.36, 0.013);
  relief(g, red, [[-0.418, 0.06], [0.371, 0.06], [0.319, 0.012], [-0.375, 0.012]], 0, 0.34);
  for (const x of [-0.279, -0.1, 0.079, 0.258]) {
    oval(g, brass, x, 0.144, 0.168, 0.043, 0.043, 0.014);
    oval(g, ink, x, 0.144, 0.18, 0.027, 0.027, 0.007);
  }
  tube(g, wood, [[-0.046, 0.242, 0], [-0.046, 0.987, 0]], 0.018);
  oval(g, brass, -0.046, 0.988, 0, 0.031);
  relief(g, red, [[-0.047, 0.983], [-0.284, 0.93], [-0.046, 0.879]], 0, 0.025);
  for (const d of [-1, 1]) {
    const sail = (u, v) => [-0.046 + d * (0.022 + u * (1 - v) * (d < 0 ? 0.422 : 0.517)),
      0.281 + (d < 0 ? 0.555 : 0.647) * v + 0.042 * u * (1 - v),
      0.024 + 0.131 * sin(u * PI) * (1 - v) ** 0.8];
    sheet(g, d < 0 ? red : ivory, 12, 6, sail);
    tube(g, brass, [sail(0, 0), sail(1, 0.99)], 0.011);
    tube(g, honey, Array.from({ length: 9 }, (_, i) => sail(i / 8, 0)), 0.012);
  }
}

function coffee(g) {
  lathe(g, ivory, [[0, 0], [0, 0.27], [0.04, 0.452], [0.077, 0.49], [0.081, 0.466], [0.05, 0]]);
  lathe(g, brass, [[0.049, 0.463], [0.069, 0.485]]);
  lathe(g, red, [[0.05, 0], [0.05, 0.174], [0.079, 0.192], [0.125, 0.196], [0.18, 0.282],
    [0.274, 0.34], [0.421, 0.373], [0.561, 0.378], [0.566, 0.351], [0.441, 0.347]]);
  lathe(g, ivory, [[0.505, 0.378], [0.552, 0.382], [0.568, 0.376], [0.568, 0.351], [0.52, 0.349]]);
  lathe(g, brass, [[0.476, 0.377], [0.489, 0.378]]);
  lathe(g, 0x50221a, [[0.526, 0.351], [0.526, 0]]);
  tube(g, red, [[0.34, 0.449, 0], [0.48, 0.464, 0], [0.566, 0.395, 0],
    [0.56, 0.284, 0], [0.465, 0.198, 0], [0.274, 0.171, 0]], 0.044, 26);
  star(g, honey, 0, 0.338, 0.37, 0.103).rotation.x = -0.18;
  for (let i = -1; i <= 1; i++) {
    const points = Array.from({ length: 12 }, (_, j) => {
      const t = j / 11;
      return [0.124 * i + 0.038 * sin(t * 6.8 + i), 0.628 + t * (i ? 0.269 : 0.365), 0];
    });
    const steam = tube(g, 0xfff7ea, points, i ? 0.015 : 0.019, 20);
    steam.material.transparent = true;
    steam.material.opacity = 0.72;
    steam.material.depthWrite = false;
  }
}

function rose(g) {
  const stem = [[-0.064, 0, 0], [0, 0.2, 0], [-0.016, 0.402, 0], [0.024, 0.667, 0]];
  tube(g, 0x296149, stem, 0.025);
  for (const d of [-1, 1]) {
    const leaf = (u, v) => [d * (u * 0.317) - 0.013, (d < 0 ? 0.321 : 0.219) + u * 0.152 +
      (v - 0.5) * 0.16 * sin(PI * u), sin(PI * u) * (0.068 - 0.069 * Math.abs(v - 0.5))];
    sheet(g, 0x3a8b61, 10, 4, leaf);
    tube(g, 0x86b461, Array.from({ length: 8 }, (_, j) => leaf(j / 7, 0.5)), 0.006, 8);
  }
  const bloom = new T.Group();
  bloom.rotation.x = 0.83;
  bloom.position.set(0.026, 0.711, 0);
  g.add(bloom);
  oval(bloom, 0x326c44, 0, -0.174, -0.02, 0.155, 0.071, 0.154);
  oval(bloom, wine, 0, -0.024, 0, 0.23, 0.161, 0.23);
  oval(bloom, 0x89152e, 0, 0.108, 0, 0.115, 0.119, 0.115);
  for (const [n, radius, height, offset, tint] of [
    [7, 0.346, 0.125, 0, 0xc42036], [5, 0.256, 0.194, 0.49, 0xe12b3f],
    [4, 0.169, 0.224, 1.23, 0xf84646], [3, 0.089, 0.249, 1.86, 0xda1734]
  ]) {
    for (let i = 0; i < n; i++) {
      sheet(bloom, tint, 10, 6, (u, v) => {
        const angle = offset + 2 * PI * (i + (u - 0.5) * 1.48 + 0.26 * v) / n;
        const r = radius * (0.34 + 0.53 * Math.sin(1.56 * v) + 0.125 * v ** 5
          + 0.11 * (u - 0.5) * v - 0.07 * (1 - sin(PI * u)));
        const y = -0.167 + (0.11 + height + 0.099 * sin(PI * u)) * v;
        return [sin(angle) * r, y, cos(angle) * r];
      });
    }
  }
  bow(g, -0.019, 0.153, 0.04, 0.51);
}

function bow(g, x, y, z, scale) {
  const loop = new T.Group();
  loop.position.set(x, y, z);
  loop.scale.setScalar(scale);
  g.add(loop);
  for (const d of [-1, 1]) {
    tube(loop, brass, [[0, 0, 0], [d * 0.136, 0.118, 0.02], [d * 0.278, 0.142, -0.014],
      [d * 0.319, 0.039, -0.025], [d * 0.236, -0.035, 0], [0, 0, 0.02]], 0.038, 20);
    relief(loop, honey, [[0, 0], [0.086 * d, -0.219], [0.117 * d, -0.172],
      [0.203 * d, -0.196], [0.069 * d, 0.012]], 0.031, 0.033);
  }
  oval(loop, honey, 0, 0, 0.046, 0.084, 0.079, 0.077);
}

function gift(g) {
  slab(g, red, 0, 0.331, 0, 0.868, 0.66, 0.756, 0.036);
  slab(g, brass, 0, 0.332, 0, 0.152, 0.663, 0.771);
  slab(g, brass, 0, 0.332, 0, 0.878, 0.663, 0.141);
  slab(g, wine, 0, 0.693, 0, 0.945, 0.164, 0.821, 0.023);
  slab(g, brass, 0, 0.699, 0, 0.165, 0.172, 0.829);
  slab(g, brass, 0, 0.699, 0, 0.951, 0.172, 0.165);
  bow(g, 0, 0.802, 0.405, 1);
  star(g, brass, 0, 0.333, 0.423, 0.23);
  star(g, honey, 0, 0.333, 0.473, 0.168);
  for (const d of [-1, 1]) {
    star(g, ivory, 0.317 * d, 0.482, 0.385, 0.05);
    star(g, honey, 0.262 * d, 0.163, 0.385, 0.032);
  }
}

export function memento(motif) {
  const models = { book, umbrella, train: ticket, sea: boat, coffee, flower: rose, star: gift };
  const root = new T.Group(), model = new T.Group();
  root.name = 'memento-' + motif;
  (Object.hasOwn(models, motif) ? models[motif] : gift)(model);
  const bounds = new T.Box3().setFromObject(model, true);
  const size = bounds.getSize(new T.Vector3());
  const center = bounds.getCenter(new T.Vector3());
  model.scale.setScalar(1 / size.y);
  model.position.set(-center.x / size.y, -bounds.min.y / size.y, -center.z / size.y);
  root.add(model);
  return root;
}
