"use client";
import CandidateTop from "@/components/CandidateTop"; import Legacy from "@/components/Legacy";
export default function Results({ params }) { const { sid, tab } = params; return (<><CandidateTop /><main id="main" className="narrow"><Legacy deps={[sid]} run={async (el) => { const c = await import("@/lib/pages/candidate.js"); await c.renderResults(el, sid, (tab && tab[0]) || "ov"); }} /></main></>); }
