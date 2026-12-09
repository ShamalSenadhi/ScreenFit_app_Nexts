// Scoring and the report record (same schema as report.build in the Python prototype). Technical and visual results are never combined.
import { mean } from "./util.js";
import { isNum } from "./util.js";
export function riskLevel(cvsq, osdi) { // published cut-offs: CVS-Q >= 6 (Segui et al.); OSDI bands 0-12 / 13-22 / 23-32 / 33-100 (Schiffman et al.)
  if (cvsq >= 6 && osdi >= 23) return "High"; if (cvsq >= 6 || osdi >= 13) return "Moderate"; return "Low"; }
export function eyeSigns(f) {
  if (!f) return null; const p = f.para, b = f.baseline, flags = [], fin = (k) => p.map((r) => r[k]).filter(isNum);
  const br = fin("blink_rate"), pc = fin("perclos"), inc = fin("incomplete");
  if (br.length && isNum(b.blink_rate) && mean(br) < 0.7 * b.blink_rate) flags.push("Blink rate more than 30% below personal baseline");
  if (pc.length >= 4 && mean(pc.slice(-2)) > 1.5 * Math.max(mean(pc.slice(0, 2)), 0.5)) flags.push("PERCLOS rising across the session");
  if (inc.length >= 4 && mean(inc.slice(-2)) - mean(inc.slice(0, 2)) > 0.10) flags.push("More incomplete blinks late in the session");
  return flags;
}
export const REC = { Low: ["No special action needed.", "Keep regular screen breaks (20-20-20 rule)."], Moderate: ["Take a short break every 20 minutes.", "Adjust font size, brightness and screen distance.", "Consider an eye check-up if symptoms persist."], High: ["Take frequent short breaks and use larger fonts.", "An eye check-up is recommended.", "Ask the employer about ergonomic accommodations."] };
export const DISCLAIMER = "This is a screening indicator of visual-fatigue risk, not a medical diagnosis. It is never used to rank or reject candidates.";
export function clean(o) { if (Array.isArray(o)) return o.map(clean); if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, clean(v)])); return typeof o === "number" && !Number.isFinite(o) ? null : o; }
const grp = (rows, key, f = (r) => r.score) => { const m = new Map(); rows.forEach((r) => { if (!m.has(r[key])) m.set(r[key], []); m.get(r[key]).push(f(r)); }); return m; };
export function build({ sid, seed, meta, items, ans, grades, feats, post, when }) {
  const rows = [];
  items.forEach((it, pi) => it.questions.forEach((q, qi) => {
    const k = `${pi}-${qi}`, a = ans[k] || {}, v = a.val, g = grades[k];
    const s = q.type === "short" ? (g ? g.score : null) : (v !== null && v !== undefined && v === q.answer ? 1 : 0);
    const shown = v === null || v === undefined ? "" : q.type === "mcq" ? "ABCD"[v] : String(v);
    rows.push({ para: pi + 1, q: qi + 1, type: q.type, cluster: it.cluster, area: it.area, question: q.text, key: q.type === "short" ? q.key : undefined, answer: shown, score: s, timed_out: !!a.timed_out, why: g?.why || "", agree: g?.agree ?? null });
  }));
  const pm = [...grp(rows, "para").entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => [k, mean(v.filter(isNum))]), sh = rows.filter((r) => r.type === "short");
  const tech = { overall: 100 * mean(pm.map((x) => x[1])), clusters: Object.fromEntries([...grp(rows, "cluster")].map(([k, v]) => [k, 100 * mean(v.filter(isNum))])), by_type: Object.fromEntries([...grp(rows, "type")].map(([k, v]) => [k, 100 * mean(v.filter(isNum))])),
    para: pm.map((x) => 100 * x[1]), questions: rows, grader: { short: sh.length, empty: sh.filter((r) => r.answer === "").length, failed: sh.filter((r) => r.score === null).length, agree: sh.some((r) => r.agree !== null) ? 100 * mean(sh.filter((r) => r.agree !== null).map((r) => (r.agree ? 1 : 0))) : null } };
  const flags = eyeSigns(feats);
  const vis = { risk: riskLevel(meta.cvsq, meta.osdi), flags, baseline: feats ? feats.baseline : null, ear0: feats ? feats.ear0 : null, para: feats ? feats.para : [], quality: feats ? feats.quality : {},
    ear: feats ? { stats: feats.stats, frames: feats.frames, series: feats.series, events: feats.events, phases: feats.phases, gaze_by_target: feats.gaze_by_target } : null };
  const d = new Date(when || Date.now()), p2 = (n) => String(n).padStart(2, "0");
  return clean({ sid, seed, when: `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`, ts: d.getTime(), meta, technical: tech, visual: vis, post, status: "new",
    items: items.map((it, i) => ({ para: i + 1, cluster: it.cluster, area: it.area, id: it.id, text: it.paragraph, fk: it.fk ?? null })) });
}
