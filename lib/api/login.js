import { env, safeEqual, signToken, isAdmin, send, body } from "./_lib.js";
// POST {password} -> {token}. GET with a Bearer token -> 200 if it is still valid. The default password is shamals123; set ADMIN_PASSWORD to change it.
export default async function handler(req, res) {
  if (req.method === "GET") return isAdmin(req) ? send(res, 200, { ok: true }) : send(res, 401, { error: "unauthorised" });
  if (req.method !== "POST") return send(res, 405, { error: "method not allowed" });
  let b; try { b = await body(req); } catch (e) { return send(res, 400, { error: "bad request" }); }
  if (!safeEqual(b.password || "", env().admin)) { await new Promise((r) => setTimeout(r, 600)); return send(res, 401, { error: "wrong password" }); }
  send(res, 200, signToken(12));
}
