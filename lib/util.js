// Small helpers shared by the engine and the pages. No DOM access here, so the engine runs in Node for tests.
export const isNum = (x) => typeof x === "number" && Number.isFinite(x);
export const mean = (a) => { const v = a.filter(isNum); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : NaN; };
export const sum = (a) => a.reduce((x, y) => x + y, 0);
export const sd = (a, ddof = 1) => { const v = a.filter(isNum); if (v.length <= ddof) return NaN; const m = mean(v); return Math.sqrt(sum(v.map((x) => (x - m) ** 2)) / (v.length - ddof)); };
export const quantile = (a, q) => { const v = a.filter(isNum).sort((x, y) => x - y); if (!v.length) return NaN; const p = (v.length - 1) * q, i = Math.floor(p), f = p - i; return i + 1 < v.length ? v[i] * (1 - f) + v[i + 1] * f : v[i]; };
export const median = (a) => quantile(a, 0.5);
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const round = (x, d = 1) => (isNum(x) ? Math.round(x * 10 ** d) / 10 ** d : x);
export const fmt = (x, d = 1, unit = "") => (isNum(x) ? x.toFixed(d) + unit : "–");
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const uid = () => { const b = new Uint8Array(4); (globalThis.crypto || {}).getRandomValues ? crypto.getRandomValues(b) : b.forEach((_, i) => (b[i] = Math.floor(Math.random() * 256))); return [...b].map((x) => x.toString(16).padStart(2, "0")).join(""); };
// Seeded PRNG (mulberry32): the same seed always regenerates the same interview set inside this app.
export class RNG {
  constructor(seed) { this.s = (seed >>> 0) || 1; }
  random() { let t = (this.s += 0x6d2b79f5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  int(n) { return Math.floor(this.random() * n); }
  choice(a) { return a[this.int(a.length)]; }
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = this.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
}
export const deep = (o) => JSON.parse(JSON.stringify(o));
export const csvCell = (v) => { if (v === null || v === undefined || (typeof v === "number" && !Number.isFinite(v))) return ""; const s = Array.isArray(v) ? v.join(", ") : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
export const toCsv = (rows, cols) => { cols = cols || [...new Set(rows.flatMap((r) => Object.keys(r)))]; return [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\n"); };
