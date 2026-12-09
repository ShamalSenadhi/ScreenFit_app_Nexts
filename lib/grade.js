// Free short-answer grader that runs in the browser: TF-IDF cosine similarity to the key plus keyword evidence (equal weight).
// It is a lighter stand-in for the Python prototype's sentence-embedding grader; its agreement with human graders is what H2 tests.
// Optionally a Vercel function (/api/grade) can ask an LLM instead; the browser falls back to this grader on any failure.
import { SEED } from "./seed.js";
import { clamp } from "./util.js";
const STOP = new Set("a an the of to in on for and or is are was were be been it its this that with as by at from into than then so such can will may more most less very not no do does did which who what when where how why you your they their them these those".split(" "));
const stem = (w) => { if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3); if (w.length > 4 && w.endsWith("ied")) return w.slice(0, -3) + "y"; if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2); if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y"; if (w.length > 4 && w.endsWith("es")) return w.slice(0, -2); if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1); return w; };
export const tokens = (s) => (String(s).toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !STOP.has(w)).map(stem);
const docs = SEED.flatMap((i) => i.questions.filter((q) => q.type === "short").map((q) => new Set(tokens(q.key)))), dfm = new Map();
docs.forEach((s) => s.forEach((t) => dfm.set(t, (dfm.get(t) || 0) + 1)));
const idf = (t) => Math.log((docs.length + 1) / ((dfm.get(t) || 0) + 1)) + 1;
const vec = (tok) => { const c = new Map(); tok.forEach((t) => c.set(t, (c.get(t) || 0) + 1)); const v = new Map(); let n = 0; c.forEach((k, t) => { const w = Math.sqrt(k) * idf(t); v.set(t, w); n += w * w; }); return { v, n: Math.sqrt(n) }; };
export function cosine(a, b) { const A = vec(tokens(a)), B = vec(tokens(b)); if (!A.n || !B.n) return 0; let d = 0; A.v.forEach((w, t) => { if (B.v.has(t)) d += w * B.v.get(t); }); return d / (A.n * B.n); }
export const LEX = { lo: 0.10, hi: 0.65 };
export function gradeLexical(q, answer) {
  const a = String(answer || "").trim();
  if (!a) return { score: 0, empty: true, runs: 0, agree: true, why: "empty answer", model: "lexical" };
  const kws = (q.keywords || []).map((k) => k.toLowerCase()), low = a.toLowerCase(), hit = kws.filter((k) => low.includes(k)).length, need = Math.max(1, Math.ceil(kws.length / 3));
  const kw = kws.length ? Math.min(1, hit / need) : null, cos = cosine(a, q.key || ""), s = clamp((cos - LEX.lo) / (LEX.hi - LEX.lo), 0, 1), score = kw === null ? s : 0.5 * s + 0.5 * kw;
  return { score: Math.round(score * 1000) / 1000, empty: false, runs: 1, agree: true, why: `similarity ${cos.toFixed(2)} (lexical); keywords ${hit}/${kws.length}`, model: "lexical" };
}
// mode: "lexical" (default) or "remote" (asks /api/grade, falls back to lexical)
export async function gradeAnswer(q, answer, mode = "lexical") {
  if (mode === "remote" && String(answer || "").trim() && typeof fetch === "function") {
    try { const r = await fetch("/api/grade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q.text, key: q.key, rubric: q.rubric, answer: String(answer).slice(0, 2000) }) });
      if (r.ok) { const j = await r.json(); if (typeof j.score === "number") return { score: clamp(j.score, 0, 1), empty: false, runs: 1, agree: true, why: j.why || "LLM", model: j.model || "llm" }; } } catch (e) { /* fall back */ }
  }
  return gradeLexical(q, answer);
}
export const engineName = (mode) => (mode === "remote" ? "LLM via /api/grade (lexical fallback)" : "Lexical grader (TF-IDF + keywords, in the browser)");

// One request for a whole session: returns {id: grade} for the answers the Llama model graded (others are left to the lexical grader).
export async function gradeMany(list) {
  const items = list.filter((x) => String(x.val || "").trim()).map((x) => ({ id: x.id, question: x.q.text, key: x.q.key, rubric: x.q.rubric, answer: String(x.val).slice(0, 2000) })); if (!items.length) return {};
  const r = await fetch("/api/grade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) }); if (!r.ok) throw new Error("llm unavailable");
  const j = await r.json(), out = {}; for (const [id, v] of Object.entries(j.results || {})) out[id] = { score: clamp(+v.score || 0, 0, 1), empty: false, runs: 1, agree: true, why: v.why || "Llama", model: j.model || "llama" }; return out;
}
