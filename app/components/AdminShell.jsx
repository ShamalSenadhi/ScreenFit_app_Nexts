"use client";
import { useEffect, useState } from "react"; import Link from "next/link"; import { useRouter } from "next/navigation"; import Legacy from "./Legacy";
const ICON = { overview: "◧", candidates: "👥", report: "📄", "panel/a": "◆", "panel/b": "◆", "panel/c": "◆", "panel/d": "◆", "panel/e": "◆", "panel/f": "◆", content: "🗂️", grading: "✍️", eye: "👁️", fairness: "⚖️", research: "🔬", settings: "⚙️" };
export default function AdminShell({ slug = [] }) {
  const router = useRouter(), [m, setM] = useState(null), [open, setOpen] = useState(false);
  useEffect(() => { (async () => { const [a, s] = await Promise.all([import("@/lib/pages/admin.js"), import("@/lib/store.js")]); const cfg = await s.remote.config(); setM({ a, s, cfg, authed: await s.remote.verify() }); })(); }, []);
  const name = slug[0] || "overview", key = name === "panel" ? `panel/${slug[1] || "a"}` : name, param = name === "panel" ? slug.slice(1).join("/") : slug[1];
  if (!m) return <main><div className="card">Loading…</div></main>;
  if (!m.authed) return <main><Legacy run={(el) => m.a.loginPage(el)} /></main>;
  const { NAV, pages } = m.a, title = NAV.flatMap((g) => g[1]).find(([k]) => k === key)?.[1] || "Overview";
  return (<div className="shell">
    <aside className={open ? "open" : ""} aria-label="Navigation"><div className="logo">ScreenFit<small>Staff console</small></div>
      {NAV.map(([g, items]) => (<div key={g}><h6>{g}</h6>{items.map(([k, l]) => <Link key={k} className={"nv" + (k === key ? " on" : "")} href={"/admin/" + k} onClick={() => setOpen(false)}><span style={{ width: 18, textAlign: "center" }}>{ICON[k] || "•"}</span>{l}</Link>)}</div>))}
      <h6>Candidate</h6><Link className="nv" href="/">↗ Open the interview</Link></aside>
    <div className="wrap"><div className="top"><button className="hb" onClick={() => setOpen(!open)} aria-label="Menu">☰</button><h1>{title}</h1><span className="sp" />
      <input type="text" placeholder="Search candidates…" aria-label="Search candidates" onKeyDown={(e) => { if (e.key === "Enter") { window.__flt = { level: "", risk: "", status: "", q: e.target.value }; router.push("/admin/candidates"); } }} />
      {m.cfg.llm && <span className="chip g" title={m.cfg.model}>Llama grading on</span>}<span className={"chip " + (m.cfg.remote ? "g" : "a")}>{m.cfg.remote ? "Connected store" : "Local mode · this browser only"}</span><button className="btn o s" onClick={() => { m.s.remote.logout(); location.href = "/admin/overview"; }}>Sign out</button><span className="av">SF</span></div>
      <main><Legacy key={key + "/" + (param || "")} deps={[key, param]} run={(el) => (pages[name] || pages.overview)(el, param)} /></main></div></div>);
}
