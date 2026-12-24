/* Package the upstream runtime as a lazy classic script so file:// needs no fetch. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.dirname(require.resolve('@mediapipe/tasks-vision'));
const read = name => fs.readFileSync(path.join(root,name), 'utf8').replace(/^\/\/# sourceMappingURL=.*$/gm,'');
const input = name => fs.readFileSync(path.join(__dirname,name));
const out = name => path.join(__dirname,'..','hands',name);
const model = input('hand_landmarker.task');
const wasm = fs.readFileSync(path.join(root,'wasm/vision_wasm_internal.wasm'));
const runtime = `/* Google MediaPipe Tasks Vision. Apache 2.0. See LICENSE-MEDIAPIPE.txt.
   Packaged with its SIMD WebAssembly runtime and the Hand Landmarker model. */
window.__chriHandWorker = function () {
  const vision = (function(exports) {
    ${read('vision_bundle.cjs')}
    return exports;
  })({});
  const decode = s => {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
    const bytes = atob(s), data = new Uint8Array(bytes.length);
    for (let i=0;i<bytes.length;i++) data[i]=bytes.charCodeAt(i);
    return data;
  };
  ${read('wasm/vision_wasm_internal.js')}
  self.ModuleFactory = args => ModuleFactory({...args, wasmBinary: decode("${wasm.toString('base64')}")});
  const modelBytes = () => decode("${model.toString('base64')}");
  ${input('worker.js')}
};
`;
fs.writeFileSync(out('hand-worker-bundle.js'),runtime);
fs.copyFileSync(path.join(__dirname,'lens.js'),out('lens.js'));
