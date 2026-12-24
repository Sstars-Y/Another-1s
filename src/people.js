import * as T from 'three';

const ivory = 0xffefcb, gold = 0xffbf49, leather = 0x211d28;
const outfits = [
  { coat: 0xd53539, trim: 0x922035, cap: 0xea4142, brim: ivory, stitch: 0xcd3038,
    scarf: ivory, stripe: 0xe95b42, mitten: 0xb8223b, hair: 0x753921, skin: 0xffcd99,
    style: 'bob', hat: 'knit' },
  { coat: 0x216794, trim: 0x17385c, cap: 0x3688ae, brim: 0x1a4971, stitch: ivory,
    scarf: gold, stripe: 0xc86623, mitten: 0x194361, hair: 0x42252a, skin: 0xf9b884,
    style: 'short', hat: 'knit' }
];

function wardrobe(side, look) {
  const base = outfits[side < 0 ? 0 : 1];
  const p = { ...base };
  for (const key of ['coat', 'scarf', 'hair']) {
    if (/^#[0-9a-f]{6}$/i.test(look?.[key])) p[key] = Number.parseInt(look[key].slice(1), 16);
  }
  if (['short', 'bob', 'long', 'bun'].includes(look?.style)) p.style = look.style;
  if (['knit', 'beret', 'none'].includes(look?.hat)) p.hat = look.hat;
  const shade = (color, value) => new T.Color(color).multiplyScalar(value).getHex();
  const highlight = (color, amount) => new T.Color(color).lerp(new T.Color(ivory), amount).getHex();
  if (p.coat !== base.coat) {
    p.trim = shade(p.coat, 0.46);
    p.mitten = shade(p.coat, 0.68);
    p.cap = highlight(p.coat, 0.055);
    p.brim = side < 0 ? ivory : p.trim;
    p.stitch = side < 0 ? p.coat : ivory;
  }
  if (p.scarf !== base.scarf) {
    const c = new T.Color(p.scarf);
    p.stripe = c.r + c.g + c.b > 1 ? shade(p.scarf, 0.5) : highlight(p.scarf, 0.29);
  }
  p.sheen = highlight(p.hair, 0.026);
  return p;
}

// Bake the painted pieces into a single indexed mesh for each moving part.
function carve(name, material, build) {
  const vertices = [], normals = [], colors = [], indices = [];
  const eyelids = [];
  function paint(tint, shape, blink) {
    const offset = vertices.length / 3;
    const { position, normal } = shape.attributes;
    const color = new T.Color(tint);
    vertices.push(...position.array);
    normals.push(...normal.array);
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
      const grain = 0.97 + 0.033 * Math.sin(158 * x + 10 * Math.sin(8 * y + 2 * z));
      colors.push(color.r * grain, color.g * grain, color.b * grain);
    }
    for (const index of shape.index.array) indices.push(offset + index);
    if (blink) eyelids.push([offset, offset + position.count, blink]);
  }
  function oval(c, x, y, z, rx, ry, rz, roll = 0, yaw = 0, n = 12, blink = 0) {
    const shape = new T.SphereGeometry(1, n, Math.max(4, n / 2));
    paint(c, shape.scale(rx, ry, rz).rotateZ(roll).rotateY(yaw).translate(x, y, z), blink);
  }
  function turn(c, profile, depth = 1, x = 0, z = 0, n = 20) {
    const points = profile.map(([y, radius]) => new T.Vector2(radius, y));
    paint(c, new T.LatheGeometry(points, n).scale(1, 1, depth).translate(x, 0, z));
  }
  build(oval, turn, paint);
  const geometry = new T.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  // The eyes stay in the head's existing draw call. A blink curls each dark
  // bead into a shallow arc and tucks its glint behind the cheek.
  if (eyelids.length) {
    const closed = geometry.attributes.position.clone();
    for (const [first, last, blink] of eyelids) {
      for (let i = first; i < last; i++) {
        const x = closed.getX(i), z = closed.getZ(i);
        const edge = (Math.abs(x) - .061) / .014;
        closed.setXYZ(i, x, .136 + .14 * (closed.getY(i) - .139) + .005 * edge * edge,
          z - (blink === 2 ? .028 : 0));
      }
    }
    geometry.morphAttributes.position = [closed];
  }
  const mesh = new T.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function body(side, p, material) {
  return carve('coat', material, (oval, turn, paint) => {
    for (const x of [-0.059, 0.059]) {
      turn(0x393041, [[0.07, 0.034], [0.224, 0.043]], 1, x, 0, 12);
      turn(0x693a2a, [[0, 0], [0, 0.046], [0.006, 0.05], [0.016, 0.05]], 1.51, x, 0.019, 16);
      turn(leather, [[0.012, 0.049], [0.029, 0.05], [0.047, 0.045], [0.062, 0.031], [0.067, 0]],
        1.54, x, 0.019, 16);
      turn(leather, [[0.032, 0.045], [0.094, 0.041], [0.096, 0.046], [0.11, 0.046],
        [0.115, 0.042], [0.115, 0.033]], 1.1, x, -0.006, 12);
      turn(p.scarf, [[0.114, 0.039], [0.124, 0.039], [0.126, 0.034]], 1, x, 0, 12);
    }

    // Flared coat, contrasting hem, placket and brass buttons.
    turn(p.trim, [[0.168, 0], [0.168, 0.121], [0.175, 0.14], [0.199, 0.14]], 0.81);
    turn(p.coat, [[0.18, 0.134], [0.188, 0.143], [0.204, 0.143], [0.346, 0.12],
      [0.41, 0.119], [0.448, 0.099], [0.467, 0.06], [0.471, 0]], 0.81);
    turn(p.scarf, [[0.198, 0.144], [0.205, 0.144]], 0.81);
    paint(p.trim, new T.BoxGeometry(0.014, 0.228, 0.011).rotateX(-0.09).translate(0, 0.321, 0.104));
    for (const [y, z] of [[0.252, 0.118], [0.32, 0.112], [0.388, 0.106]]) {
      oval(gold, 0, y, z, 0.014, 0.014, 0.01);
      oval(ivory, -0.004, y + 0.004, z + 0.009, 0.004, 0.004, 0.002, 0, 0, 8);
    }

    // One woven end peeks out below the wrapped collar.
    function cloth(c, width, height, y, depth = 0.03) {
      paint(c, new T.BoxGeometry(width, height, depth)
        .translate(0, y, 0).rotateZ(0.16 * side).rotateY(0.42 * side)
        .translate(0.048 * side, 0.456, 0.097));
    }
    cloth(p.scarf, 0.059, 0.161, -0.075);
    cloth(p.stripe, 0.06, 0.011, -0.135, 0.031);
    cloth(p.stripe, 0.06, 0.005, -0.119, 0.031);
    for (let i = -2; i <= 2; i++) {
      oval(p.scarf, side * (0.071 + i * 0.011), 0.3 + i * 0.002, 0.087 - i * 0.005,
        0.005, 0.017, 0.01, side * 0.16, 0, 8);
    }
    turn(p.scarf, [[0.431, 0.084], [0.437, 0.121], [0.452, 0.136], [0.468, 0.138],
      [0.475, 0.131], [0.484, 0.142], [0.504, 0.14], [0.514, 0.12], [0.517, 0]], 0.91);
    turn(p.stripe, [[0.452, 0.137], [0.46, 0.139]], 0.91);
  });
}

function head(side, p, material) {
  // Coordinates relative to the neck pivot, 0.49 above the soles.
  return carve('head', material, (oval, turn, paint) => {
    oval(p.hair, 0, 0.15, -0.051, 0.172, 0.17, 0.132, 0, 0, 20);
    oval(p.skin, 0, 0.15, 0, 0.166, 0.159, 0.15, 0, 0, 28);
    for (const d of [-1, 1]) {
      oval(p.skin, d * 0.16, 0.131, 0, 0.022, 0.033, 0.023);
      oval(p.hair, d * 0.149, 0.185, 0.052, 0.025, 0.06, 0.04, d * 0.19);
      if (p.style === 'bob') {
        oval(p.hair, d * 0.137, 0.101, -0.039, 0.047, 0.099, 0.079, d * 0.09);
        oval(p.hair, d * 0.155, 0.122, 0.045, 0.029, 0.085, 0.043, d * 0.12);
      } else if (p.style === 'long') {
        // Carved waves flow behind the shoulders so the sleeves can still lift.
        oval(p.hair, d * 0.079, 0.021, -0.116, 0.103, 0.193, 0.065, d * 0.09, d * 0.27, 16);
        oval(p.hair, d * 0.157, 0.051, -0.046, 0.039, 0.166, 0.081, d * 0.073);
        oval(p.hair, d * 0.154, 0.087, 0.048, 0.032, 0.12, 0.045, -d * 0.08);
        oval(p.sheen, d * 0.153, 0.094, 0.089, 0.009, 0.073, 0.006, -d * 0.08);
      }
      oval(0xef8073, d * 0.09, 0.103, 0.118, 0.027, 0.014, 0.005, 0, d * 0.58);
      oval(0x321e24, d * 0.061, 0.139, 0.139, 0.014, 0.02, 0.009, 0, d * 0.35, 12, 1);
      oval(0xfff9ea, d * 0.061 - 0.003, 0.145, 0.147, 0.0042, 0.005, 0.0025, 0, 0, 8, 2);
    }
    oval(0xee966a, 0, 0.115, 0.146, 0.013, 0.01, 0.011);
    const smile = new T.QuadraticBezierCurve3(
      new T.Vector3(-0.023, 0.092, 0.138),
      new T.Vector3(0, 0.073, 0.135),
      new T.Vector3(0.023, 0.092, 0.138));
    paint(0x883b34, new T.TubeGeometry(smile, 8, 0.0032, 5));

    if (p.hat !== 'knit') {
      paint(p.hair, new T.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, 1.36)
        .scale(0.18, 0.179, 0.169).translate(0, 0.158, -0.01));
    }
    // Side-swept locks below the turned-up brim.
    oval(p.hair, 0.047 * side, 0.235, 0.125, 0.093, 0.039, 0.034, side * 0.36, side * 0.28, 18);
    oval(p.hair, -0.082 * side, 0.233, 0.109, 0.073, 0.037, 0.031, -side * 0.62, -side * 0.52, 18);
    if (p.style === 'short') {
      oval(p.hair, -0.009 * side, 0.219, 0.133, 0.04, 0.021, 0.022, side * 0.7);
    } else if (p.style === 'bun') {
      // With a hat, tuck the knot just under the cuff on the outside of the pair.
      const high = p.hat === 'none';
      const x = side * (high ? 0.088 : 0.166), y = high ? 0.325 : 0.145;
      const z = high ? -0.072 : -0.117;
      oval(p.hair, x, y, z, 0.087, 0.08, 0.085, -side * 0.35, 0, 16);
      oval(p.sheen, x + side * 0.023, y + 0.013, z + 0.018, 0.068, 0.061, 0.063, side * 0.48);
      const pin = high ? [side * 0.102, 0.287, 0.058] : [side * 0.178, 0.143, 0.004];
      for (const d of [-1, 1]) {
        oval(p.scarf, pin[0] + 0.022 * d, pin[1] + d * side * 0.01, pin[2],
          0.022, 0.018, 0.016, side * 0.34);
      }
      oval(gold, pin[0], pin[1], pin[2] + 0.012, 0.013, 0.013, 0.012);
    }
    if (p.hat === 'none') return;
    if (p.hat === 'beret') {
      // An asymmetric wool disc with a tucked lower lip, stalk and brass pin.
      turn(p.trim, [[0.213, 0.153], [0.221, 0.178], [0.246, 0.181], [0.276, 0.158]],
        0.98, 0, -0.006, 28);
      const profile = [[0, -0.05], [0.156, -0.049], [0.192, -0.038], [0.207, -0.016],
        [0.205, 0.005], [0.188, 0.034], [0.137, 0.059], [0.063, 0.074], [0, 0.076]];
      paint(p.cap, new T.LatheGeometry(profile.map(([r, y]) => new T.Vector2(r, y)), 32)
        .scale(1, 1, 0.94).rotateZ(-side * 0.156).translate(side * 0.022, 0.28, -0.012));
      oval(p.trim, side * 0.036, 0.362, -0.012, 0.014, 0.021, 0.014, -side * 0.26);
      oval(gold, side * 0.145, 0.242, 0.139, 0.019, 0.019, 0.011, 0, side * 0.62);
      oval(ivory, side * 0.149, 0.247, 0.148, 0.006, 0.006, 0.004);
      return;
    }
    turn(p.cap, [[0.252, 0.168], [0.292, 0.174], [0.337, 0.165], [0.372, 0.142],
      [0.407, 0.098], [0.425, 0.036], [0.427, 0]], 0.98, 0, -0.005, 24);
    turn(p.brim, [[0.219, 0.152], [0.222, 0.177], [0.234, 0.188], [0.28, 0.188],
      [0.295, 0.179], [0.298, 0.164]], 1, 0, -0.005, 24);
    turn(p.brim, [[0.318, 0.17], [0.326, 0.169]], 0.98, 0, -0.005, 24);
    // A ring of little embroidered diamonds, alternating with single stitches.
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12;
      const r = i % 2 ? 0.005 : 0.014;
      paint(p.stitch, new T.BoxGeometry(r * 1.42, r * 1.42, 0.004)
        .rotateZ(Math.PI / 4).translate(0, 0.257, 0.188).rotateY(a).translate(0, 0, -0.005));
    }
    oval(ivory, 0.014 * side, 0.455, -0.01, 0.059, 0.055, 0.059, 0, 0, 16);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      oval(ivory, 0.014 * side + Math.sin(a) * 0.042, 0.454 + 0.008 * Math.cos(a * 4),
        -0.01 + Math.cos(a) * 0.042, 0.021, 0.027, 0.021, 0, 0, 8);
    }
  });
}

function arm(d, inner, p, material) {
  const sleeve = carve(inner ? 'reaching-arm' : 'outer-arm', material, (oval, turn) => {
    turn(p.coat, [[-0.119, 0.036], [-0.1, 0.043], [-0.088, 0.044], [-0.066, 0.045],
      [-0.044, 0.046], [-0.022, 0.0465], [-0.011, 0.047], [0.01, 0.041],
      [0.027, 0.026], [0.033, 0]], 1, 0, 0, 16);
    turn(p.trim, [[-0.124, 0.036], [-0.12, 0.046], [-0.093, 0.046], [-0.089, 0.042]], 1, 0, 0, 16);
    turn(p.scarf, [[-0.117, 0.047], [-0.109, 0.047]], 1, 0, 0, 16);
    oval(p.mitten, 0, -0.1485, 0, 0.037, 0.046, 0.038);
    oval(p.mitten, -0.015 * d, -0.142, 0.029, 0.016, 0.026, 0.016, d * 0.24, 0, 8);
  });
  sleeve.position.set(d * 0.097, 0.432, 0.005);
  sleeve.rotation.set(inner ? -0.273 : -0.32, 0, d * (inner ? 0.39 : 0.265), 'ZXY');
  fitSleeve(sleeve, inner ? -d : d, inner);
  return sleeve;
}

// The town turns the bodies by one radian. Convert the wrapping pose from
// the pair's common frame back into each figure's own shoulder coordinates.
const up = new T.Vector3(0, 1, 0), down = new T.Vector3(0, -1, 0);
function fitSleeve(sleeve, side, inner) {
  const low = side < 0;
  const shoulder = sleeve.position.clone();
  shoulder.y = low ? (inner ? 0.347 : 0.372) : 0.427;
  shoulder.x = side * ((inner ? -0.089 : 0.089) - 0.067 * shoulder.y);
  shoulder.z += 0.105 * shoulder.y;
  const reach = inner ? (low ? 0.218 : 0.203) : (low ? 0.239 : 0.222);
  const target = new T.Vector3(-side * reach, low ? 0.30 : (inner ? 0.404 : 0.388),
    inner ? -0.117 : (low ? 0.108 : 0.12))
    .applyAxisAngle(up, side).sub(shoulder);
  const length = target.length();
  const turn = new T.Quaternion().setFromUnitVectors(down, target.normalize());
  const elbow = new T.Vector3(0, low ? -0.023 : -0.011, inner ? -0.04 : 0.061)
    .applyAxisAngle(up, side).applyQuaternion(turn.clone().invert());
  elbow.y = 0;
  sleeve.userData.pose = {
    home: sleeve.position.clone(), rest: sleeve.quaternion.clone(), shoulder, turn
  };

  // Bend the coat from shoulder to wrist while keeping the cuff and the
  // mitten rigid. The bend and its normals are calculated once, not per frame.
  const geo = sleeve.geometry;
  const { position, normal } = geo.attributes;
  const bent = position.clone(), normals = normal.clone();
  const v = new T.Vector3(), tangent = new T.Vector3(), q = new T.Quaternion();
  const wrist = length - 0.0585;
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    const d = -v.y;
    const t = T.MathUtils.clamp(d / 0.09, 0, 1);
    const curve = 4 * t * (1 - t) ** 2;
    tangent.copy(elbow).multiplyScalar(4 * (1 - t) * (1 - 3 * t));
    tangent.y = -wrist;
    q.setFromUnitVectors(down, tangent.normalize());
    v.y = -(d - t * 0.09);
    v.applyQuaternion(q).addScaledVector(elbow, curve);
    v.y -= t * wrist;
    bent.setXYZ(i, v.x, v.y, v.z);
    v.fromBufferAttribute(normal, i).applyQuaternion(q);
    normals.setXYZ(i, v.x, v.y, v.z);
  }
  geo.morphAttributes.position = [bent];
  geo.morphAttributes.normal = [normals];
  if (!inner) {
    // The outside mitten lifts to the loose end of the scarf. Keep the wrist
    // rigid while the elbow curves away from the coat.
    const reach = new T.Vector3(side * .062, .446, .15).sub(sleeve.position).normalize();
    const tuck = new T.Quaternion().setFromUnitVectors(down, reach);
    sleeve.userData.pose.tuck = tuck;
    const out = new T.Vector3(side * .034, -.032, 0).applyQuaternion(tuck.clone().invert());
    out.y = 0;
    const adjusted = position.clone(), smooth = normal.clone();
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i);
      const u = T.MathUtils.clamp(-v.y / .126, 0, 1);
      const bend = Math.sin(Math.PI * u);
      tangent.copy(out).multiplyScalar(Math.PI * Math.sin(2 * Math.PI * u));
      tangent.y = -.126;
      q.setFromUnitVectors(down, tangent.normalize());
      v.y += .126 * u;
      v.applyQuaternion(q).addScaledVector(out, bend * bend);
      adjusted.setXYZ(i, v.x, v.y - .126 * u, v.z);
      v.fromBufferAttribute(normal, i).applyQuaternion(q);
      smooth.setXYZ(i, v.x, v.y, v.z);
    }
    geo.morphAttributes.position.push(adjusted);
    geo.morphAttributes.normal.push(smooth);
  }
  sleeve.updateMorphTargets();
}

function poseSleeve(arm, amount) {
  const pose = arm.userData.pose;
  arm.position.lerpVectors(pose.home, pose.shoulder, amount);
  arm.quaternion.slerpQuaternions(pose.rest, pose.turn, amount);
  arm.morphTargetInfluences[0] = amount;
}

export function person(side, look) {
  const p = wardrobe(side, look);
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.73 });
  const figure = new T.Group();
  figure.name = side < 0 ? 'cranberry' : 'bluebell';
  figure.userData.side = side;
  const face = head(side, p, material);
  face.position.y = 0.49;
  figure.add(body(side, p, material), face, arm(-side, true, p, material), arm(side, false, p, material));
  embrace(figure, 0);
  return figure;
}

export function embrace(figure, amount, mode = 'palm', time = 0, arrive = 0) {
  const side = figure.userData.side;
  const t = T.MathUtils.clamp(amount, 0, 1);
  const wrap = mode === 'hug' ? t : 0;
  const near = figure.getObjectByName('reaching-arm');
  const outer = figure.getObjectByName('outer-arm');
  const face = figure.getObjectByName('head');
  const coat = figure.getObjectByName('coat');
  // The higher arm lifts a little sooner so the two cuffs can pass.
  poseSleeve(near, wrap + (side > 0 ? 0.74 : -0.16) * wrap * (1 - wrap));
  poseSleeve(outer, wrap);
  outer.morphTargetInfluences[1] = 0;
  face.morphTargetInfluences[0] = 0;
  // Lean from the ankles. The boot soles stay rooted at y = 0.
  coat.matrixAutoUpdate = false;
  coat.matrix.makeShear(0, 0, -side * 0.067 * wrap, 0.105 * wrap, 0, 0);
  coat.matrixWorldNeedsUpdate = true;
  face.position.set(0, 0.49, 0);
  if (mode !== 'hug') {
    // A raised mitten frames the shared heart. For the quiet pose both
    // arms stay by the coat, even during the final photograph.
    const lift=mode==='wait'?0:mode==='heart'?1.52:.81;
    near.rotation.set(-.273 - (mode==='heart'?.16*t:0), 0, -side * (.39 + lift * t), 'ZXY');
    face.rotation.set(-0.018 - 0.024 * t, -side * (0.05 + 0.32 * t),
      side * (0.01 + 0.084 * t), 'YXZ');
  } else {
    // Let their cheeks pass on opposite sides, with the taller figure looking
    // down. The brim follows the head only after the arms have started lifting.
    const lean = wrap * wrap * (2 - wrap);
    face.position.set(-side * 0.052 * lean, 0.49, side * 0.026 * lean).applyAxisAngle(up, side);
    face.rotation.set(-0.018 + (side < 0 ? -0.192 : 0.083) * lean,
      -side * (0.05 - 0.2 * lean), side * 0.01 + (side < 0 ? -0.005 : -0.28) * lean, 'YXZ');
  }
  if (time > 0) idle(side, face, coat, near, outer, time, t, wrap, arrive);
}

const smooth = T.MathUtils.smoothstep;
function idle(side, face, coat, near, outer, time, amount, wrap, arrive) {
  // Sample the supplied story clock directly. Seeking a chapter, pausing it
  // or taking a picture can't leave any accumulated motion behind.
  const left = side < 0;
  const pulse = Math.sin(time * (left ? 1.64 : 1.43) + side * .82);
  const rise = (.0045 + pulse * .0045) * (1 - .53 * wrap);
  coat.matrix.elements[5] += rise;
  coat.matrix.elements[6] += rise * .32;
  near.position.y += rise * .432;
  outer.position.y += rise * .432;
  face.position.y += rise * .49;

  const phase = (time + (left ? .6 : 2.1)) % (left ? 4.37 : 5.03);
  const closed = smooth(phase, 2.75, 2.828) * (1 - smooth(phase, 2.861, 2.967));
  face.morphTargetInfluences[0] = closed;
  const glance = (time + (left ? .41 : 0)) % 7.86;
  const look = smooth(glance, 1.68, 2.65) * (1 - smooth(glance, 4.38, 5.56)) * (1 - wrap);
  face.rotation.y -= side * look * (.31 - amount * .138);
  face.rotation.x += side * look * .061 + pulse * .009 + closed * .01;
  face.rotation.z += side * look * .028;

  // Take turns adjusting the scarf only while waiting, before the approach.
  const beat = (time + (left ? 0 : 6.4)) % 12.8;
  const free = (1 - smooth(amount, 0, .1)) * (1 - smooth(arrive, .68, .91));
  const lift = smooth(beat, 3.71, 4.36) * (1 - smooth(beat, 4.86, 5.59)) * free;
  if (lift > 0) {
    outer.quaternion.slerp(outer.userData.pose.tuck, lift);
    outer.morphTargetInfluences[1] = lift;
    outer.position.y += .011 * lift * Math.sin((beat - 4.37) * 9.6);
    face.rotation.x += lift * .066;
    face.rotation.z -= side * lift * .05;
  }
}
