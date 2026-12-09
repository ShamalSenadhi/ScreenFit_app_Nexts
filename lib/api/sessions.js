// POST: a candidate's finished session is stored (public, validated, size-limited). GET and DELETE need the admin token.
import { remoteReady, redis, isAdmin, send, body } from "./_lib.js";
const SID = /^[a-f0-9]{8,32}$/;
export default async function handler(req, res) {
  if (!remoteReady()) return send(res, 503, { error: "remote store not configured" });
  try {
    if (req.method === "POST") {
      const rep = await body(req); if (!rep || !SID.test(String(rep.sid || "")) || !rep.technical || !rep.visual || !rep.meta) return send(res, 400, { error: "invalid session" });
      const json = JSON.stringify(rep); if (json.length > 1.5e6) return send(res, 413, { error: "too large" });
      await redis(["SET", "sf:s:" + rep.sid, json]); await redis(["SADD", "sf:index", rep.sid]); return send(res, 200, { ok: true });
    }
    if (!isAdmin(req)) return send(res, 401, { error: "unauthorised" });
    if (req.method === "GET") { const ids = await redis(["SMEMBERS", "sf:index"]); if (!ids.length) return send(res, 200, { sessions: [] }); const vals = await redis(["MGET", ...ids.map((i) => "sf:s:" + i)]); return send(res, 200, { sessions: vals.filter(Boolean).map((v) => JSON.parse(v)) }); }
    if (req.method === "DELETE") { const sid = new URL(req.url, "http://x").searchParams.get("sid") || ""; if (!SID.test(sid)) return send(res, 400, { error: "invalid sid" }); await redis(["DEL", "sf:s:" + sid]); await redis(["SREM", "sf:index", sid]); return send(res, 200, { ok: true }); }
    return send(res, 405, { error: "method not allowed" });
  } catch (e) { return send(res, 500, { error: "server error" }); }
}
