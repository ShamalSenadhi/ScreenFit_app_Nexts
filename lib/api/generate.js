// Admin only: asks the free Llama model to write one new interview item, checks it with the same rules as the bank, and retries up to 3 times.
import { isAdmin, send, body, llmKey, llamaChat, extractJson } from "./_lib.js";
import { validate, CLUSTERS } from "../bank.js";
export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "POST only" }); if (!isAdmin(req)) return send(res, 401, { error: "unauthorised" }); if (!llmKey()) return send(res, 501, { error: "no LLM key" });
  let b; try { b = await body(req); } catch (e) { return send(res, 400, { error: "bad request" }); }
  const cluster = CLUSTERS.includes(b.cluster) ? b.cluster : CLUSTERS[0], sys = "You write reading-and-quiz items for a software-engineering screening interview. Reply with JSON only.";
  const spec = `Write one item for the topic cluster "${cluster}". Pick a specific, common software topic inside it${b.area ? ` (use: ${String(b.area).slice(0, 60)})` : ""}.
JSON shape: {"area":"short topic name","paragraph":"65 to 85 words, plain factual English, no lists","questions":[{"type":"mcq","text":"...","options":["A","B","C","D"],"answer":0},{"type":"mcq","text":"...","options":["A","B","C","D"],"answer":2},{"type":"tf","text":"...","answer":true},{"type":"short","text":"...","key":"one-sentence model answer","keywords":["k1","k2","k3","k4"]},{"type":"short","text":"...","key":"...","keywords":["k1","k2","k3","k4"]}]}
Every question must be answerable from the paragraph alone. "answer" for mcq is the index 0-3 of the right option (vary it). Exactly 5 questions in that order.`;
  let last = "";
  for (let k = 0; k < 3; k++) {
    try {
      const { text, model } = await llamaChat([{ role: "system", content: sys }, { role: "user", content: spec + (last ? `\nYour previous try failed these checks, fix them: ${last}` : "") }], { temp: 0.7, max: 1100 }), it = extractJson(text);
      const item = { cluster, area: String(it.area || cluster).slice(0, 60), paragraph: String(it.paragraph || "").trim(), questions: (it.questions || []).slice(0, 5).map((q) => (q.type === "short" ? { ...q, keywords: (q.keywords || []).map(String).slice(0, 8), rubric: "Key idea: " + String(q.key || "") } : q)) };
      const v = validate(item); if (v.ok) return send(res, 200, { item, model }); last = v.errors.join("; ");
    } catch (e) { if (e.code === 429 || e.code === 501) return send(res, e.code, { error: String(e.message) }); last = String(e.message); }
  }
  return send(res, 502, { error: "The model could not produce a valid item: " + last });
}
