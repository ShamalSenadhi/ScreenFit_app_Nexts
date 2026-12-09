// Lets the original Node-style handlers run unchanged as Next.js route handlers.
export const adapt = (h) => async (request) => {
  const headers = Object.fromEntries(request.headers); let body;
  if (!["GET", "HEAD", "DELETE"].includes(request.method)) { try { body = await request.json(); } catch { body = undefined; } }
  const u = new URL(request.url);
  const req = { method: request.method, headers, url: u.pathname + u.search, body };
  return new Promise((resolve) => {
    const hd = {}, res = { statusCode: 200, setHeader: (k, v) => { hd[k] = v; }, end: (s) => resolve(new Response(s, { status: res.statusCode, headers: hd })) };
    Promise.resolve(h(req, res)).catch(() => { res.statusCode = 500; res.end(JSON.stringify({ error: "server error" })); });
  });
};
