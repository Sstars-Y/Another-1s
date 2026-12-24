// Runs on a dedicated local worker. At most one frame is queued at any time.
let detector;
self.onmessage = async ({data}) => {
  try {
    if (data.init) {
      detector = await vision.HandLandmarker.createFromOptions(
        {wasmBinaryPath: 'embedded.wasm'},
        {
          baseOptions: {modelAssetBuffer:modelBytes(), delegate:'CPU'},
          runningMode:'VIDEO', numHands:2,
          minHandDetectionConfidence:0.55,
          minHandPresenceConfidence:0.5,
          minTrackingConfidence:0.5
        }
      );
      self.postMessage({ready:true});
    } else {
      const {landmarks} = detector.detectForVideo(data.frame, data.timestamp);
      self.postMessage({landmarks});
    }
  } catch (err) {
    self.postMessage({error: String(err && err.message || err)});
  } finally {
    if (data.frame) data.frame.close();
  }
};
