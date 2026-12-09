// Shared helpers for the optional Vercel functions. Storage is Upstash Redis (REST); auth is a signed, expiring admin token.
import crypto from "node:crypto";
// Works with Upstash Redis added from the Vercel Marketplace (UPSTASH_REDIS_REST_* or the older KV_REST_API_* names)
export const env = () => ({ url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN, admin: process.env.ADMIN_PASSWORD || "shamals123" });
export const remoteReady = () => { const e = env(); return !!(e.url && e.token); }; // shared session store (Upstash Redis)
export async function redis(cmd) {
  const e = env(); const r = await fetch(e.url, { method: "POST", headers: { Authorization: `Bearer ${e.token}`, "Content-Type": "application/json" }, body: JSON.stringify(cmd) });
  const j = await r.json(); if (!r.ok || j.error) throw new Error(j.error || "storage error"); return j.result;
}
const b64 = (b) => Buffer.from(b).toString("base64url");
const mac = (data) => crypto.createHmac("sha256", "screenfit:" + (env().admin || "")).update(data).digest();
export function signToken(hours = 12) { const exp = Date.now() + hours * 3600e3, body = b64(JSON.stringify({ exp, role: "admin" })); return { token: body + "." + b64(mac(body)), exp }; }
export function verifyToken(tok) { try { const [body, sig] = String(tok || "").split("."); if (!body || !sig) return false; const a = mac(body), b = Buffer.from(sig, "base64url"); if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false; return JSON.parse(Buffer.from(body, "base64url").toString()).exp > Date.now(); } catch (e) { return false; } }
export const isAdmin = (req) => verifyToken(String(req.headers.authorization || "").replace(/^Bearer /, ""));
export function safeEqual(a, b) { const x = crypto.createHash("sha256").update(String(a)).digest(), y = crypto.createHash("sha256").update(String(b)).digest(); return crypto.timingSafeEqual(x, y); }
export const send = (res, code, obj) => { res.statusCode = code; res.setHeader("Content-Type", "application/json"); res.setHeader("Cache-Control", "no-store"); res.end(JSON.stringify(obj)); };
export async function body(req) { if (req.body && typeof req.body === "object") return req.body; let s = ""; for await (const c of req) { s += c; if (s.length > 1.6e6) throw new Error("too large"); } return s ? JSON.parse(s) : {}; }

// ---- Free Llama models via OpenRouter ----
// Free model lists change often (Groq, Cerebras and Cloudflare all retired their free Llama 3.1 8B in 2026), so nothing is hard-coded:
// the server asks OpenRouter which meta-llama models are free right now, tries the best one first, falls through to the next if it fails,
// and remembers the one that answered. Set OPENROUTER_API_KEY (a free key, no card). LLM_BASE_URL is only for tests or other OpenAI-compatible hosts.
const OR = () => process.env.LLM_BASE_URL || "https://openrouter.ai/api/v1";
export const llmKey = () => process.env.OPENROUTER_API_KEY || process.env.LLM_API_KEY || "";
let cache = { at: 0, list: [], working: "" };
const rank = (id) => (/llama-3\.3-70b/.test(id) ? 0 : /llama-4/.test(id) ? 1 : /70b|90b|405b/.test(id) ? 2 : /llama-3\.3-8b|llama-3\.1-8b/.test(id) ? 3 : 4);
export async function llamaCandidates(force) {
  if (!force && Date.now() - cache.at < 6 * 3600e3 && cache.list.length) return cache.list;
  const r = await fetch(OR() + "/models"); if (!r.ok) throw new Error("model list unavailable"); const j = await r.json();
  const list = (j.data || []).filter((m) => /^meta-llama\//.test(m.id) && !/guard|vision/i.test(m.id) && (m.id.endsWith(":free") || (Number(m.pricing?.prompt) === 0 && Number(m.pricing?.completion) === 0))).map((m) => m.id).sort((a, b) => rank(a) - rank(b));
  cache = { at: Date.now(), list, working: list.includes(cache.working) ? cache.working : "" }; return list;
}
export const pretty = (id) => String(id || "").replace(/^meta-llama\//, "").replace(/:free$/, " (free)");
export async function llmStatus() { if (!llmKey()) return { llm: false, model: "", verified: false }; try { await llamaCandidates(); } catch (e) { /* keep last list */ } return { llm: true, model: pretty(cache.working || cache.list[0]), verified: !!cache.working }; }
export async function llamaChat(messages, { temp = 0, max = 900 } = {}) {
  if (!llmKey()) throw Object.assign(new Error("no key"), { code: 501 });
  const order = cache.working ? [cache.working] : []; (await llamaCandidates()).forEach((id) => { if (!order.includes(id)) order.push(id); });
  if (!order.length) throw Object.assign(new Error("no free Llama model is listed right now"), { code: 502 });
  for (const id of order.slice(0, 4)) {
    let r; try { r = await fetch(OR() + "/chat/completions", { method: "POST", headers: { Authorization: "Bearer " + llmKey(), "Content-Type": "application/json", "X-Title": "ScreenFit" }, body: JSON.stringify({ model: id, temperature: temp, max_tokens: max, messages }) }); } catch (e) { continue; }
    if (r.status === 429) throw Object.assign(new Error("free quota reached, try again later"), { code: 429 });
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error("the API key was refused"), { code: 502 });
    if (!r.ok) { if (cache.working === id) cache.working = ""; continue; }
    const text = (await r.json().catch(() => ({}))).choices?.[0]?.message?.content; if (!text) continue;
    cache.working = id; return { text, model: pretty(id) };
  }
  throw Object.assign(new Error("none of the free Llama models answered"), { code: 502 });
}
export function extractJson(t) { const a = String(t).indexOf("{"), b = String(t).lastIndexOf("}"); if (a < 0 || b <= a) throw new Error("no JSON in reply"); return JSON.parse(String(t).slice(a, b + 1)); }
