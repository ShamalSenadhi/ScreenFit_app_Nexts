// Eye features from per-frame signals. A direct port of features.py (same formulas and thresholds).
import { mean, sd, median, quantile, isNum } from "./util.js";
const F = ["ix", "iy", "yaw", "pitch"], SCREEN_DEG = [33.0, 19.0];   // assumed visual angle of a ~15" screen at 60 cm
export const DEFAULTS = { lo: 0.72, hi: 0.20, minMs: 70, maxMs: 400 };
const ok1 = (d) => d.filter((r) => r.ok === 1);

export function blinks(d, ear0, o = DEFAULTS) {
  const out = []; let start = null;
  for (let i = 0; i < d.length; i++) {
    if (d[i].ear < o.lo * ear0 && start === null) start = i;
    if ((d[i].ear >= o.lo * ear0 || i === d.length - 1) && start !== null) {
      const ms = (d[i].t - d[start].t) * 1000;
      if (ms >= o.minMs && ms <= o.maxMs) out.push([ms, Math.min(...d.slice(start, i + 1).map((r) => r.ear))]);
      start = null;
    }
  }
  return out;
}
export function blinkEvents(frames, ear0, o = DEFAULTS) {
  const d = ok1(frames), t0 = Math.min(...frames.map((r) => r.t)), out = []; let start = null;
  for (let i = 0; i < d.length; i++) {
    if (d[i].ear < o.lo * ear0 && start === null) start = i;
    if ((d[i].ear >= o.lo * ear0 || i === d.length - 1) && start !== null) {
      const ms = (d[i].t - d[start].t) * 1000;
      if (ms >= o.minMs && ms <= o.maxMs) out.push({ t: d[start].t - t0, dur_ms: ms, min_ear: Math.min(...d.slice(start, i + 1).map((r) => r.ear)), step: String(d[start].label) });
      start = null;
    }
  }
  return out;
}
export function summ(frames, ear0, o = DEFAULTS) {
  const n = frames.length, d = ok1(frames), base = { frames: n, face_frames: d.length };
  if (d.length < 10) return { blink_rate: NaN, perclos: NaN, incomplete: NaN, blink_ms: NaN, ear_mean: NaN, ear_min: NaN, ear_std: NaN, blinks: 0, closed_frames: 0, ...base };
  const ts = d.map((r) => r.t), mins = Math.max((Math.max(...ts) - Math.min(...ts)) / 60, 1e-6), b = blinks(d, ear0, o), ears = d.map((r) => r.ear);
  const closed = ears.filter((e) => e < o.hi * ear0).length;
  return { blink_rate: b.length / mins, perclos: (closed / d.length) * 100, incomplete: b.length ? b.filter(([, m]) => m > o.hi * ear0).length / b.length : 0, blink_ms: b.length ? mean(b.map(([x]) => x)) : NaN,
    ear_mean: mean(ears), ear_min: Math.min(...ears), ear_std: sd(ears), blinks: b.length, closed_frames: closed, ...base };
}
// ---- small ridge regression on degree-2 polynomial features (equivalent to sklearn PolynomialFeatures(2) + Ridge(1.0), intercept unpenalised)
const poly = (x) => { const o = [...x]; for (let i = 0; i < x.length; i++) for (let j = i; j < x.length; j++) o.push(x[i] * x[j]); return o; };
function solve(A, B) { const n = A.length, m = B[0].length; const M = A.map((r, i) => [...r, ...B[i]]); for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; const dv = M[c][c] || 1e-12; for (let k = c; k < n + m; k++) M[c][k] /= dv; for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c]; if (f) for (let k = c; k < n + m; k++) M[r][k] -= f * M[c][k]; } } return M.map((r) => r.slice(n)); }
function fitRidge(X, Y, alpha = 1) {
  const P = X.map(poly), n = P.length, p = P[0].length, mu = Array(p).fill(0), my = [0, 0];
  P.forEach((r) => r.forEach((v, j) => (mu[j] += v / n))); Y.forEach((r) => { my[0] += r[0] / n; my[1] += r[1] / n; });
  const Xc = P.map((r) => r.map((v, j) => v - mu[j])), A = Array.from({ length: p }, () => Array(p).fill(0)), B = Array.from({ length: p }, () => [0, 0]);
  for (let i = 0; i < n; i++) { const xr = Xc[i]; for (let a = 0; a < p; a++) { const xa = xr[a]; for (let b = a; b < p; b++) A[a][b] += xa * xr[b]; B[a][0] += xa * (Y[i][0] - my[0]); B[a][1] += xa * (Y[i][1] - my[1]); } }
  for (let a = 0; a < p; a++) { A[a][a] += alpha; for (let b = 0; b < a; b++) A[a][b] = A[b][a]; }
  const W = solve(A, B);
  const predict = (x) => { const q = poly(x); const o = [my[0], my[1]]; for (let j = 0; j < p; j++) { o[0] += (q[j] - mu[j]) * W[j][0]; o[1] += (q[j] - mu[j]) * W[j][1]; } return o; };
  return { predict };
}
function groupFolds(groups, k) {      // sklearn GroupKFold: largest groups first, each to the lightest fold
  const ids = [...new Set(groups)].sort((a, b) => a - b), cnt = ids.map((g) => groups.filter((x) => x === g).length);
  const order = ids.map((_, i) => i).sort((a, b) => cnt[a] - cnt[b] || a - b).reverse(), load = Array(k).fill(0), fold = {};
  for (const gi of order) { let l = 0; for (let f = 1; f < k; f++) if (load[f] < load[l]) l = f; load[l] += cnt[gi]; fold[ids[gi]] = l; }
  return groups.map((g) => fold[g]);
}
export function fitGaze(frames) {
  let c = frames.filter((r) => r.label === "calib" && r.ok === 1 && isNum(r.tx));
  if (!c.length) return { model: null, err: NaN, byTarget: [] };
  let chg = 0, prev = null; c = c.map((r) => { if (!prev || r.tx !== prev.tx || r.ty !== prev.ty) chg++; prev = r; return { ...r, chg }; });
  const tmin = {}; c.forEach((r) => { tmin[r.chg] = Math.min(tmin[r.chg] ?? Infinity, r.t); }); c = c.filter((r) => r.t - tmin[r.chg] > 2);
  const ng = new Set(c.map((r) => r.chg)).size;
  if (c.length < 60 || ng < 5) return { model: null, err: NaN, byTarget: [] };
  const X = c.map((r) => F.map((k) => r[k])), Y = c.map((r) => [r.tx, r.ty]), groups = c.map((r) => r.chg), K = Math.min(5, ng), fold = groupFolds(groups, K), pred = Array(c.length);
  for (let f = 0; f < K; f++) { const tr = [], te = []; fold.forEach((v, i) => (v === f ? te : tr).push(i)); const m = fitRidge(tr.map((i) => X[i]), tr.map((i) => Y[i])); te.forEach((i) => (pred[i] = m.predict(X[i]))); }
  const ex = mean(pred.map((p, i) => Math.abs(p[0] - Y[i][0]))), ey = mean(pred.map((p, i) => Math.abs(p[1] - Y[i][1])));
  const tg = {}; c.forEach((r, i) => { const k = r.tx + "," + r.ty; (tg[k] ||= []).push(Math.hypot(Math.abs(pred[i][0] - r.tx) * SCREEN_DEG[0], Math.abs(pred[i][1] - r.ty) * SCREEN_DEG[1])); });
  return { model: fitRidge(X, Y), err: Math.hypot(ex * SCREEN_DEG[0], ey * SCREEN_DEG[1]), byTarget: Object.entries(tg).map(([k, v]) => ({ x: +k.split(",")[0], y: +k.split(",")[1], err: mean(v) })) };
}
export function idt(xy, t, disp = 0.04, minS = 0.1) {
  const out = []; let i = 0; const n = xy.length;
  const ptp = (a, b) => { let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (let k = a; k <= b; k++) { x0 = Math.min(x0, xy[k][0]); x1 = Math.max(x1, xy[k][0]); y0 = Math.min(y0, xy[k][1]); y1 = Math.max(y1, xy[k][1]); } return (x1 - x0) + (y1 - y0); };
  while (i < n) { let j = i; while (j < n && t[j] - t[i] < minS) j++; if (j >= n) break;
    if (ptp(i, j) <= disp) { while (j + 1 < n && ptp(i, j + 1) <= disp) j++; let sx = 0, sy = 0; for (let k = i; k <= j; k++) { sx += xy[k][0]; sy += xy[k][1]; } out.push([t[i], t[j] - t[i], [sx / (j - i + 1), sy / (j - i + 1)]]); i = j + 1; } else i++; }
  return out;
}
export function reading(frames, model) {
  const d = ok1(frames);
  if (!model || d.length < 20) return { regress: NaN, fix_ms: NaN, away: NaN };
  const g = d.map((r) => model.predict(F.map((k) => r[k]))), fx = idt(g, d.map((r) => r.t));
  let reg = 0; for (let i = 0; i + 1 < fx.length; i++) { const a = fx[i][2], b = fx[i + 1][2]; if ((Math.abs(b[1] - a[1]) < 0.05 && b[0] - a[0] < -0.06) || b[1] - a[1] < -0.08) reg++; }
  return { regress: (100 * reg) / Math.max(1, fx.length - 1), fix_ms: fx.length ? 1000 * mean(fx.map((f) => f[1])) : NaN, away: (100 * g.filter((p) => p.some((v) => v < -0.1 || v > 1.1)).length) / g.length };
}
const phaseOf = (l) => (l.startsWith("read") ? "reading" : l.startsWith("q") ? "questions" : l);
export function compute(frames, o = {}) {
  o = { ...DEFAULTS, ...o };
  if (!frames || !frames.length) return null;
  const b = frames.filter((r) => r.label === "baseline" && r.ok === 1);
  if (b.length < 30) return null;
  const ear0 = median(b.map((r) => r.ear)), g = fitGaze(frames), rows = [];
  for (let p = 1; p <= 5; p++) { const d = frames.filter((r) => r.label === `read${p}` || r.label === `q${p}`); rows.push({ para: p, ...summ(d, ear0, o), ...reading(d.filter((r) => r.label === `read${p}`), g.model) }); }
  const run = frames.filter((r) => r.label !== "idle" && r.label !== "setup"), ok = ok1(frames), t0 = Math.min(...frames.map((r) => r.t));
  const dts = frames.slice(1).map((r, i) => r.t - frames[i].t), thrB = o.lo * ear0, thrC = o.hi * ear0, ears = ok.map((r) => r.ear);
  const fr = { total: frames.length, face: ok.length, face_pct: (100 * ok.length) / Math.max(1, frames.length), fps: dts.length ? 1 / median(dts) : NaN, duration_s: Math.max(...frames.map((r) => r.t)) - t0, closed: ears.filter((e) => e < thrC).length, below_blink: ears.filter((e) => e < thrB).length };
  const stats = { ear0, thr_blink: thrB, thr_close: thrC, ear_mean: mean(ears), ear_std: sd(ears), ear_min: Math.min(...ears), ear_p05: quantile(ears, 0.05), ear_p95: quantile(ears, 0.95) };
  const bins = new Map(); ok.forEach((r) => { const k = Math.floor((r.t - t0) * 4); const c = bins.get(k); if (!c) bins.set(k, { ear: r.ear, step: r.label }); else if (r.ear < c.ear) c.ear = r.ear; });
  const series = [...bins.entries()].sort((a, c) => a[0] - c[0]).map(([k, v]) => ({ t: k / 4, ear: v.ear, step: v.step }));
  const phases = ["setup", "calib", "baseline", "reading", "questions", "post"].filter((ph) => frames.some((r) => phaseOf(r.label) === ph)).map((ph) => ({ phase: ph, ...summ(frames.filter((r) => phaseOf(r.label) === ph), ear0, o) }));
  return { ear0, baseline: summ(b, ear0, o), para: rows, stats, frames: fr, series, events: blinkEvents(frames, ear0, o), phases, gaze_by_target: g.byTarget,
    quality: { face_ok: 100 * mean(run.map((r) => r.ok)), gaze_err_deg: g.err, frames: frames.length } };
}
