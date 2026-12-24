import * as T from "three";

export function lantern() {
  const post = new T.Group();
  post.name = "Holly Street Lantern";

  const finish = (color, metalness = 0.1, roughness = 0.45) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const bronze = finish(0x243c36, 0.62, 0.36);
  const dark = finish(0x142723, 0.52);
  const gold = finish(0xf2b64c, 0.7, 0.27);
  const snow = finish(0xf5fbff, 0, 0.88);
  const red = finish(0xc5162b, 0.15, 0.32);
  const scarlet = finish(0xf12d31, 0.12, 0.25);
  const green = finish(0x116342);
  const pine = finish(0x09442e);
  const glass = new T.MeshStandardMaterial({
    color: 0xffed89, emissive: 0xffc21c, emissiveIntensity: 1.85,
    roughness: 0.22, flatShading: true
  });

  function put(geometry, material, x = 0, y = 0, z = 0) {
    const part = new T.Mesh(geometry, material);
    part.position.set(x, y, z);
    post.add(part);
    return part;
  }
  function turned(m, profile) {
    const points = profile.map(([r, y]) => new T.Vector2(r, y));
    return put(new T.LatheGeometry(points, 20), m);
  }
  function tier(m, y0, y1, bottom, top = bottom, sides = 16) {
    const shape = new T.CylinderGeometry(top, bottom, y1 - y0, sides);
    const part = put(shape, m, 0, (y0 + y1) / 2, 0);
    part.rotation.y = Math.PI / sides;
    return part;
  }
  function oval(m, x, y, z, a, b, c) {
    const part = put(new T.SphereGeometry(1, 10, 7), m, x, y, z);
    part.scale.set(a, b, c);
    return part;
  }

  turned(bronze, [
    [0, 0], [0.084, 0], [0.084, 0.017], [0.075, 0.025],
    [0.075, 0.038], [0.061, 0.047], [0.052, 0.068], [0.046, 0.14],
    [0.049, 0.152], [0.048, 0.162], [0.032, 0.181], [0.024, 0.21],
    [0.019, 0.53], [0.026, 0.56], [0.033, 0.568], [0.033, 0.583],
    [0.027, 0.59], [0.034, 0.61], [0.066, 0.631], [0.084, 0.638]
  ]);
  for (const [y, r] of [[0.023, 0.077], [0.15, 0.05], [0.192, 0.031],
    [0.534, 0.023], [0.572, 0.035], [0.613, 0.041]]) {
    tier(gold, y, y + 0.007, r);
  }
  for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI / 5;
    const rib = put(new T.BoxGeometry(0.008, 0.078, 0.007), dark,
      0.05 * Math.sin(angle), 0.105, 0.05 * Math.cos(angle));
    rib.rotation.order = "YXZ";
    rib.rotation.y = angle;
    rib.rotation.x = -0.08;
  }

  // Rotate the hexagon half a sector so a full pane faces +Z.
  tier(dark, 0.633, 0.65, 0.082, 0.101, 6);
  tier(gold, 0.65, 0.658, 0.102, 0.102, 6);
  tier(bronze, 0.658, 0.672, 0.101, 0.085, 6);
  tier(glass, 0.671, 0.856, 0.081, 0.115, 6);
  for (let i = 0; i < 6; i++) {
    const angle = (i + 0.5) * Math.PI / 3;
    const frame = put(new T.BoxGeometry(0.013, 0.19, 0.014), bronze,
      0.099 * Math.sin(angle), 0.7635, 0.099 * Math.cos(angle));
    frame.rotation.order = "YXZ";
    frame.rotation.y = angle;
    frame.rotation.x = Math.atan2(0.034, 0.185);
  }
  tier(bronze, 0.849, 0.865, 0.12, 0.129, 6);
  tier(gold, 0.865, 0.873, 0.133, 0.133, 6);
  tier(dark, 0.873, 0.885, 0.146, 0.146, 6);
  tier(bronze, 0.885, 0.956, 0.146, 0.029, 6);
  tier(snow, 0.887, 0.899, 0.149, 0.151, 6);
  tier(snow, 0.899, 0.96, 0.151, 0.038, 6);
  for (const [x, r] of [[-0.053, 0.013], [-0.032, 0.009], [0.047, 0.017]]) {
    oval(snow, x, 0.893, 0.126, r, r * 1.35, 0.008);
  }
  tier(gold, 0.956, 0.967, 0.032, 0.024);
  oval(gold, 0, 0.978, 0, 0.022, 0.022, 0.022);

  // Fold the serrated leaf edges back from a raised central vein.
  function leaf(side, angle, y, size, m) {
    const edge = [[0, 0], [0.25, 0.24], [0.38, 0.14], [0.56, 0.27],
      [0.64, 0.13], [0.82, 0.18], [0.84, 0.08], [1, 0]];
    const vertices = [];
    for (const [u, v] of edge) {
      vertices.push(u, -v, 0, u, 0, Math.sin(u * Math.PI) * 0.1, u, v, 0);
    }
    const indices = [];
    for (let i = 0; i < vertices.length / 3 - 3; i += 3) {
      for (const j of [i, i + 1]) indices.push(j, j + 3, j + 1, j + 1, j + 3, j + 4);
    }
    const shape = new T.BufferGeometry();
    shape.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    shape.setIndex(indices);
    shape.computeVertexNormals();
    const blade = put(shape, m, side * 0.016, y, 0.043);
    blade.scale.setScalar(size);
    blade.rotation.z = side > 0 ? angle : Math.PI - angle;
  }
  for (const side of [-1, 1]) {
    leaf(side, 0.52, 0.59, 0.082, green);
    leaf(side, -0.1, 0.587, 0.088, pine);
    leaf(side, -0.66, 0.58, 0.066, green);
    const tail = put(new T.BoxGeometry(0.023, 0.067, 0.008), red,
      side * 0.021, 0.549, 0.059);
    tail.rotation.z = side * 0.46;
    const loop = put(new T.TorusGeometry(0.022, 0.008, 8, 20), red,
      side * 0.034, 0.585, 0.069);
    loop.scale.set(1.32, 0.83, 1);
    loop.rotation.z = side * 0.29;
    for (const [x, y] of [[0.059, 0.611], [0.074, 0.604], [0.072, 0.621]]) {
      oval(scarlet, side * x, y, 0.058, 0.009, 0.009, 0.009);
    }
  }
  oval(scarlet, 0, 0.58, 0.078, 0.017, 0.016, 0.013);
  return post;
}
