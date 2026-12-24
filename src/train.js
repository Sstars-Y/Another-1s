import * as T from "three";

// Two luminous window strips and their pools on the snow share one draw.
// The projection moves in locomotive space, so it stays attached to the
// cabin on curves, when the story clock stops, and in a tabletop view.
function cabinLight(engine) {
  const vertices = [], index = [];
  function plane(x0, x1, y0, y1, z0, z1) {
    const a = vertices.length / 3;
    vertices.push(x0,y0,z0, x1,y0,z0, x1,y1,z1, x0,y1,z1);
    index.push(a,a+1,a+2, a,a+2,a+3);
  }
  for (const z of [-.153, .153]) plane(-.502,-.123,.264,.49,z,z);
  // The rail head is above this light. It occludes the pool naturally.
  plane(-.632,.012,-.047,-.047,-.85,.395);
  plane(.22,1.24,-.047,-.047,-.38,.38);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geo.setIndex(index);
  const glow = {value:1};
  const material = new T.ShaderMaterial({
    transparent:true, depthWrite:false, side:T.DoubleSide, forceSinglePass:true,
    uniforms:{glow},
    vertexShader:`varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec3 local;
      uniform float glow;
      void main(){
        vec3 color=vec3(1.,.656,.247);
        float alpha;
        if(local.y>.1){
          vec2 p=vec2(abs(local.x+.3125)-.0625,local.y-.389);
          vec2 gap=vec2(.044,.053)-abs(p);
          float pane=smoothstep(-.0015,.002,min(gap.x,gap.y));
          float hot=clamp(1.-dot(p,p)*156.+p.y*5.,0.,1.);
          color=mix(color,vec3(1.,.961,.727),hot*pane);
          float halo=.46*exp(-dot(p,p)*268.);
          alpha=mix(halo,.93,pane);
        }else if(local.x<.1){
          float len=abs(local.z);
          float spread=.045+.087*len;
          float x=abs(local.x+.313)-.064-.084*len;
          float rays=1.-smoothstep(.14,1.,abs(x)/spread);
          float falloff=smoothstep(.1,.21,len)*(1.-smoothstep(.18,local.z>0.?.393:.84,len));
          alpha=falloff*(.21*rays+.12*exp(-69.*x*x));
        }else{
          float x=local.x-.34;
          float z=local.z/(.11+.22*x);
          alpha=.23*exp(-4.*z*z)*smoothstep(0.,.22,x)*(1.-smoothstep(.28,.89,x));
          color=vec3(1.,.797,.395);
        }
        gl_FragColor=vec4(color,alpha*glow);
      }`
  });
  const light = new T.Mesh(geo, material);
  light.name = 'Cabin lanterns';
  light.renderOrder = 3;
  engine.add(light);
  engine.userData.glow = (time, level = 1) => {
    glow.value = T.MathUtils.clamp(level,0,1) *
      (.961 + .023*Math.sin(2.73*time) + .016*Math.sin(5.831*time));
    light.visible = glow.value > .002;
  };
}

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
      box(gold, x, 0.37, side * 0.154, 0.005, 0.07, 0.004);
      box(snow, x, 0.331, side * 0.156, 0.104, 0.006, 0.016);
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
  cabinLight(engine);
  return engine;
}
