// Item bank: validation, readability, coverage and seeded assembly (same plan as the Python prototype).
import { SEED, PLAN } from "./seed.js";
import { RNG, deep } from "./util.js";
export { SEED, PLAN };
export const CLUSTERS = ["Programming", "Data and APIs", "Data science, AI and ML", "Web and security", "Systems", "Engineering practice"];
export const words = (t) => (String(t).match(/[A-Za-z0-9']+/g) || []);
const syl = (w) => { w = w.toLowerCase().replace(/[^a-z]/g, ""); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, ""); const m = w.match(/[aeiouy]{1,2}/g); return Math.max(1, m ? m.length : 1); };
// Flesch-Kincaid grade level (Kincaid et al., 1975)
export function fkGrade(text) { const w = words(text), s = Math.max(1, (String(text).match(/[.!?]+(\s|$)/g) || []).length); if (!w.length) return NaN; const sy = w.reduce((a, x) => a + syl(x), 0); return 0.39 * (w.length / s) + 11.8 * (sy / w.length) - 15.59; }
const TYPES = ["mcq", "mcq", "tf", "short", "short"];
export function validate(item) {
  const e = [], n = words(item.paragraph || "").length;
  if (n < 50 || n > 95) e.push(`paragraph has ${n} words (50 to 95 allowed)`);
  const q = item.questions || [];
  if (q.length !== 5 || q.some((x, i) => x.type !== TYPES[i])) e.push("questions must be mcq, mcq, tf, short, short");
  q.forEach((x, i) => {
    if (!x.text) e.push(`question ${i + 1} has no text`);
    if (x.type === "mcq" && !(Array.isArray(x.options) && x.options.length === 4 && Number.isInteger(x.answer) && x.answer >= 0 && x.answer < 4)) e.push(`question ${i + 1}: four options and a valid answer index are required`);
    if (x.type === "tf" && typeof x.answer !== "boolean") e.push(`question ${i + 1}: true/false answer must be a boolean`);
    if (x.type === "short" && !(x.key && String(x.key).trim())) e.push(`question ${i + 1}: short answer needs a key`);
  });
  if (!CLUSTERS.includes(item.cluster)) e.push("unknown cluster");
  return { ok: !e.length, errors: e };
}
export function coverage(bank) { const out = {}; CLUSTERS.forEach((c) => (out[c] = 0)); bank.filter((i) => i.approved).forEach((i) => (out[i.cluster] = (out[i.cluster] || 0) + 1)); return out; }
// Seeded assembly: one approved item per slot, options of the two multiple-choice questions shuffled.
export function assemble(bank, seed) {
  const rng = new RNG(seed), out = [], used = new Set();
  for (const opts of PLAN) {
    const ok = opts.filter((c) => bank.some((i) => i.cluster === c && i.approved && !used.has(i.id)));
    if (!ok.length) throw new Error("No approved items for " + opts.join(" or "));
    const cl = rng.choice(ok), pool = bank.filter((i) => i.cluster === cl && i.approved && !used.has(i.id));
    const it = deep(rng.choice(pool)); used.add(it.id);
    for (const q of it.questions.slice(0, 2)) { const correct = q.options[q.answer]; rng.shuffle(q.options); q.answer = q.options.indexOf(correct); }
    out.push(it);
  }
  return out;
}
