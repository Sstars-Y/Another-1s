import * as T from "three";

export function train() {
  const engine = new T.Group();
  engine.name = "Christmas Express";

  const finish = (color, metalness = 0.12, roughness = 0.42) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const wine = finish(0x86152a, 0.35, 0.3);
  const red = finish(0xb62b30, 0.3);
  const iron = finish(0x191b22, 0.54);
  const black = finish(0x0c1016, 0.32);
  const gold = finish(0xffbf50, 0.66, 0.26);
  const snow = finish(0xf5faff, 0, 0.85);
  const glass = finish(0x243e46, 0.25, 0.16);
  const lamp = new T.MeshStandardMaterial({
    color: 0xfff2b2, emissive: 0xffbc48, emissiveIntensity: 2.4
  });

  function put(geometry, material, x, y, z) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    engine.add(mesh);
    return mesh;
  }
  const box = (m, x, y, z, w, h, d) =>
    put(new T.BoxGeometry(w, h, d), m, x, y, z);
  function drum(m, x, y, z, r, length, axis = "y", top = r, n = 16) {
    const part = put(new T.CylinderGeometry(top, r, length, n), m, x, y, z);
    if (axis === "x") part.rotation.z = -Math.PI / 2;
    if (axis === "z") part.rotation.x = Math.PI / 2;
    return part;
  }
  function oval(m, x, y, z, a, b, c) {
    const part = put(new T.SphereGeometry(1, 10, 6), m, x, y, z);
    part.scale.set(a, b, c);
  }

  // The rear buffer and the tip of the sloping pilot define x = +/-0.5.
  box(iron, -0.018, 0.162, 0, 0.9, 0.058, 0.248);
  box(wine, -0.018, 0.201, 0, 0.92, 0.045, 0.316);
  box(gold, -0.018, 0.222, 0, 0.924, 0.009, 0.32);
  box(black, -0.484, 0.155, 0, 0.032, 0.07, 0.29);
  box(red, 0.444, 0.173, 0, 0.038, 0.062, 0.334);
  box(gold, 0.488, 0.045, 0, 0.024, 0.015, 0.33);
  for (let i = -4; i <= 4; i++) {
    box(wine, 0.466, 0.098, i * 0.036, 0.016, 0.119, 0.016).rotation.z = 0.4;
  }

  // Recessed wheel faces, raised brass tires and paired spokes.
  for (const side of [-1, 1]) {
    for (const [x, r] of [[-0.318, 0.111], [-0.06, 0.111], [0.266, 0.082]]) {
      const z = side * 0.166;
      drum(black, x, r, side * 0.146, r, 0.038, "z", r, 24);
      drum(wine, x, r, z, r * 0.82, 0.004, "z");
      put(new T.TorusGeometry(r * 0.83, 0.005, 5, 20), gold, x, r, side * 0.17);
      for (let i = 0; i < 6; i++) {
        box(gold, x, r, side * 0.17, 1.65 * r, 0.007, 0.005).rotation.z = i * Math.PI / 6;
      }
      drum(iron, x, r, side * 0.173, 0.023, 0.009, "z", 0.023, 10);
      drum(gold, x, r, side * 0.179, 0.014, 0.006, "z", 0.014, 10);
    }
    box(iron, -0.16, 0.078, side * 0.178, 0.266, 0.017, 0.008);
    for (const x of [-0.289, -0.031]) {
      drum(gold, x, 0.078, side * 0.18, 0.013, 0.01, "z", 0.013, 8);
    }
  }

  box(wine, -0.312, 0.35, 0, 0.294, 0.25, 0.286);
  for (const side of [-1, 1]) {
    box(gold, -0.312, 0.307, side * 0.145, 0.294, 0.009, 0.006);
    for (const x of [-0.375, -0.25]) {
      box(gold, x, 0.389, side * 0.145, 0.105, 0.125, 0.009);
      box(glass, x, 0.389, side * 0.15, 0.089, 0.108, 0.005);
      box(gold, x, 0.408, side * 0.154, 0.09, 0.006, 0.004);
    }
    box(gold, -0.312, 0.266, side * 0.146, 0.079, 0.036, 0.009);
    box(red, -0.312, 0.266, side * 0.152, 0.066, 0.024, 0.005);
  }
  box(gold, -0.312, 0.476, 0, 0.344, 0.012, 0.351);
  box(iron, -0.312, 0.493, 0, 0.354, 0.025, 0.36);
  box(snow, -0.312, 0.511, 0, 0.358, 0.02, 0.37);
  oval(snow, -0.312, 0.519, 0, 0.177, 0.029, 0.183);
  for (const side of [-1, 1]) {
    for (const x of [-0.432, -0.393, -0.208]) {
      oval(snow, x, 0.503, side * 0.173, 0.025, x === -0.432 ? 0.023 : 0.015, 0.012);
    }
  }

  drum(iron, 0.115, 0.323, 0, 0.115, 0.57, "x", 0.115, 24);
  for (const x of [-0.136, 0.009, 0.19, 0.384]) {
    drum(gold, x, 0.323, 0, 0.119, 0.013, "x", 0.119, 24);
  }
  drum(black, 0.406, 0.323, 0, 0.106, 0.023, "x");
  drum(gold, 0.426, 0.323, 0, 0.064, 0.025, "x");
  oval(lamp, 0.439, 0.323, 0, 0.025, 0.052, 0.052);
  drum(wine, 0.096, 0.455, 0, 0.052, 0.062);
  drum(gold, 0.096, 0.478, 0, 0.055, 0.01);
  oval(gold, 0.096, 0.485, 0, 0.05, 0.026, 0.05);
  drum(black, 0.297, 0.456, 0, 0.048, 0.069, "y", 0.04);
  drum(gold, 0.297, 0.482, 0, 0.045, 0.012);
  drum(black, 0.297, 0.511, 0, 0.04, 0.05, "y", 0.073);
  drum(iron, 0.297, 0.54, 0, 0.077, 0.016);
  drum(black, 0.297, 0.549, 0, 0.061, 0.002);
  return engine;
}
