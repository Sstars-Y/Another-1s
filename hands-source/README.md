# 本地双手识别

页面只需引入 `<script src="hands/lens.js"></script>`。同目录保留运行包和许可证。普通浏览无需相机。点击开启后，HandLens 只申请视频，在本机 Worker 内分析手部关键点，不发出网络请求。识别要求浏览器支持 WebGL 2、OffscreenCanvas、WebAssembly SIMD 和相机访问。建议 Chrome 或 Edge。若 file 协议下浏览器限制权限，可使用本机 HTTP 服务或 HTTPS。

```js
try {
  await HandLens.start(frame => {
    // frame.hands 长度为 0、1 或 2。
    // x、y 在 0 到 1 之间。左上为原点。镜像坐标。
    // pinch 为食指与拇指捏合。open 为张开手掌。
    // angle 为手腕指向中指掌指关节的顺时针角度。正上方为 0，单位弧度。
    // heart 为双手合心。两个食指在上方接触，两个拇指在下方接触。
    // present 表示至少有一只手。顶层 x/y/pinch/open/angle 与第一只手一致。
  }, err => {
    console.warn(err.message);
  });
} catch (err) {
  if (err.name !== 'AbortError') console.warn(err.message);
}
// 用户退出时调用 HandLens.stop() 关闭所有视频轨和工作线程。
```

stop 可以在启动中调用，未完成的 start 将以 AbortError 拒绝。相机权限被拒时 start 会拒绝并调用 onError。运行中断只调用 onError。页面触发 pagehide 时会自动停止。

## 重新打包与测试

在本目录执行以下命令。运行项目时无需安装开发依赖。模型和测试照片来自 Google MediaPipe，均只需在重新构建或测试时下载。

```powershell
npm.cmd ci
curl.exe -fsSL -o hand_landmarker.task https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task
curl.exe -fsSL -o sample.jpg https://storage.googleapis.com/mediapipe-assets/right_hands.jpg
npm.cmd run build
npm.cmd test
```

测试使用本机 Chrome 与模拟相机。存在 sample.jpg 时验证双手识别，无样图时验证空场景。另有一组构造关键点的单元测试检查捏合、双手顺序与双手比心。现场手势结果会受光照、遮挡与相机视野影响。
