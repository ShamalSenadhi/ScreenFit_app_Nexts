// Local-first storage (IndexedDB) with an optional remote store (Vercel API + Upstash Redis). Nothing leaves the browser unless the remote store is configured.
export const DEFAULT_SETTINGS = { lo: 0.72, hi: 0.20, minFace: 90, showResultsFirst: true, alternativePath: true, retentionDays: 0, storeVideo: false };
let _db; const open = () => _db ||= new Promise((res, rej) => { const r = indexedDB.open("screenfit", 1); r.onupgradeneeded = () => { const d = r.result; ["sessions", "kv"].forEach((n) => d.objectStoreNames.contains(n) || d.createObjectStore(n)); d.objectStoreNames.contains("audit") || d.createObjectStore("audit", { autoIncrement: true }); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const run = async (name, mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction(name, mode), s = t.objectStore(name), q = fn(s); t.oncomplete = () => res(q && "result" in q ? q.result : undefined); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }); };
export const local = {
  put: (rep) => run("sessions", "readwrite", (s) => s.put(rep, rep.sid)), get: (sid) => run("sessions", "readonly", (s) => s.get(sid)), all: () => run("sessions", "readonly", (s) => s.getAll()),
  del: (sid) => run("sessions", "readwrite", (s) => s.delete(sid)), clear: () => run("sessions", "readwrite", (s) => s.clear()),
  getKv: async (k, d) => { const v = await run("kv", "readonly", (s) => s.get(k)); return v === undefined ? d : v; }, setKv: (k, v) => run("kv", "readwrite", (s) => s.put(v, k)),
  audit: (action, detail = "") => run("audit", "readwrite", (s) => s.add({ ts: Date.now(), action, detail, actor: sessionStorage.getItem("sf_actor") || "local" })), auditAll: () => run("audit", "readonly", (s) => s.getAll()), auditClear: () => run("audit", "readwrite", (s) => s.clear()),
};
export const settings = { async get() { return { ...DEFAULT_SETTINGS, ...(await local.getKv("settings", {})) }; }, async set(s) { await local.setKv("settings", s); } };
// ---- remote (optional) ----
let _cfg; export const remote = {
  async config() { if (_cfg) return _cfg; try { const r = await fetch("/api/config"); _cfg = r.ok ? await r.json() : { remote: false }; } catch (e) { _cfg = { remote: false }; } return _cfg; },
  token: () => sessionStorage.getItem("sf_token") || "",
  async login(password) { const r = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }); if (!r.ok) return false; const j = await r.json(); sessionStorage.setItem("sf_token", j.token); sessionStorage.setItem("sf_actor", "admin"); return true; },
  async verify() { const t = remote.token(); if (!t) return false; try { return (await fetch("/api/login", { headers: { Authorization: "Bearer " + t } })).ok; } catch (e) { return false; } },
  logout() { sessionStorage.removeItem("sf_token"); sessionStorage.removeItem("sf_actor"); },
  async save(rep) { try { const r = await fetch("/api/sessions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(rep) }); return r.ok; } catch (e) { return false; } },
  async list() { const r = await fetch("/api/sessions", { headers: { Authorization: "Bearer " + remote.token() } }); if (r.status === 401) throw new Error("401"); return r.ok ? (await r.json()).sessions : []; },
  async del(sid) { await fetch("/api/sessions?sid=" + encodeURIComponent(sid), { method: "DELETE", headers: { Authorization: "Bearer " + remote.token() } }); },
};
export async function saveSession(rep) { await local.put(rep); const c = await remote.config(); if (c.remote) rep.remote_saved = await remote.save(rep); await local.audit("session_saved", rep.sid); return rep; }
export async function allSessions() { const loc = await local.all(), c = await remote.config(); let rem = []; if (c.remote && remote.token()) { try { rem = await remote.list(); } catch (e) { rem = []; } } const m = new Map(loc.map((r) => [r.sid, r])); rem.forEach((r) => m.set(r.sid, { ...(m.get(r.sid) || {}), ...r })); return [...m.values()].sort((a, b) => (b.ts || 0) - (a.ts || 0)); }
export async function purgeOld(days) { if (!days) return 0; const cut = Date.now() - days * 864e5, all = await local.all(); let n = 0; for (const r of all) if ((r.ts || 0) < cut) { await local.del(r.sid); n++; } return n; }
