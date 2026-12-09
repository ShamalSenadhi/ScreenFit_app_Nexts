// Eye capture in the browser. Frames never leave the page: only one small row of numbers per frame is kept.
// Two sources: the camera (MediaPipe Face Landmarker) or a clearly labelled demo generator (synthetic numbers, no camera).
import { row } from "./geometry.js";
import { RNG } from "./util.js";
const V = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
const MODEL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
export class EyeCapture {
  constructor(video) { this.video = video; this.rows = []; this.label = "idle"; this.target = [NaN, NaN]; this.playing = false; this.error = ""; this.demo = false; this.errors = 0; this.landmarker = null; this._last = -1; this._stop = false; this.timeScale = 1; this.blinkEvery = 4; this.simT = 0; this.paraIdx = 0; this.sim = { x: 0 }; }
  async start(onStatus = () => {}) {
    try {
      onStatus("Loading the eye model…"); const { FaceLandmarker, FilesetResolver } = await import(/* webpackIgnore: true */ V + "/vision_bundle.mjs");
      const fileset = await FilesetResolver.forVisionTasks(V + "/wasm");
      this.landmarker = await FaceLandmarker.createFromOptions(fileset, { runningMode: "VIDEO", numFaces: 1, baseOptions: { delegate: "CPU", modelAssetPath: MODEL } });
      onStatus("Starting the camera…"); this.video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } }, audio: false });
      await this.video.play(); this.playing = true; this._stop = false; this._loop(); onStatus("Eye tracking on"); return true;
    } catch (e) { this.error = String(e.message || e); onStatus("Could not start: " + this.error); return false; }
  }
  _loop() {
    if (this._stop) return; const v = this.video;
    if (v.currentTime !== this._last) {
      this._last = v.currentTime; let r = { ok: 0 };
      try { const res = this.landmarker.detectForVideo(v, performance.now()); if (res.faceLandmarks && res.faceLandmarks[0]) r = row(res.faceLandmarks[0]); } catch (e) { this.errors++; }
      this.rows.push({ t: (performance.timeOrigin + performance.now()) / 1000, label: this.label, tx: this.target[0], ty: this.target[1], ear: NaN, ix: NaN, iy: NaN, yaw: NaN, pitch: NaN, ...r });
    }
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => this._loop()); else requestAnimationFrame(() => this._loop());
  }
  // Demo source: synthetic rows in virtual time (a faster clock scales the interview timers for tests). Marked as demo everywhere.
  startDemo(timeScale = 1, seed = Date.now()) {
    this.demo = true; this.playing = true; this.timeScale = timeScale; this.rng = new RNG(seed); this.simT = performance.timeOrigin / 1000; this.blinkEvery = 3.2 + this.rng.random() * 2.4; this._acc = 0;
    // One synthetic frame per 0.04 s of virtual session time (25 fps). At a faster test clock several frames are produced per tick.
    const dt = 0.04; this._timer = setInterval(() => {
      for (let n = 0; n < Math.max(1, Math.round(timeScale)); n++) {
        this.simT += dt; const s = this.simT, r = this.rng, lab = this.label, calib = lab === "calib" && Number.isFinite(this.target[0]);
        const pa = /^(?:read|q)(\d)/.exec(lab), every = this.blinkEvery + (pa ? (+pa[1] - 1) * 0.5 : 0);
        let e = 0.30 + 0.006 * (r.random() - 0.5) * 3.4; if (s % every < 0.15) { const u = ((Math.floor(s / every) * 9301 + 49297) % 233280) / 233280; e = u < 0.05 * (pa ? +pa[1] : 0) ? 0.10 : 0.035; }   // mostly complete blinks; more partial ones later
        const sx = calib ? this.target[0] : lab.startsWith("read") ? (s * 0.35) % 1 : 0.5, sy = calib ? this.target[1] : lab.startsWith("read") ? 0.3 + 0.1 * Math.floor((s % 15) / 3) : 0.5;
        this.rows.push({ t: s, label: lab, tx: this.target[0], ty: this.target[1], ok: 1, ear: e, ix: 0.3 + 0.4 * sx + 0.004 * (r.random() - 0.5) * 3.4, iy: 0.3 + 0.4 * sy, yaw: 0.1 * sx, pitch: 0.2 * sy });
      }
    }, dt * 1000);
  }
  faceRate(n = 45) { const w = this.rows.slice(-n); return w.length ? w.reduce((a, r) => a + r.ok, 0) / w.length : 0; }
  lighting() {                 // coarse brightness check of the preview (no pixels leave the page)
    try { const c = (this._c ||= document.createElement("canvas")); c.width = 32; c.height = 24; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(this.video, 0, 0, 32, 24); const d = g.getImageData(0, 0, 32, 24).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; const m = s / (d.length / 4); return m < 55 ? "too dark" : m > 215 ? "too bright" : "good"; } catch (e) { return "unknown"; }
  }
  stop() { this._stop = true; clearInterval(this._timer); if (this.video && this.video.srcObject) { this.video.srcObject.getTracks().forEach((t) => t.stop()); this.video.srcObject = null; } this.playing = false; }
  release() { const r = this.rows; this.rows = []; return r; }
}
