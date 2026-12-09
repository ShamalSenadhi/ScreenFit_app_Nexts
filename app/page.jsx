"use client";
import CandidateTop from "@/components/CandidateTop"; import Legacy from "@/components/Legacy";
export default function Home() { return (<><CandidateTop /><main id="main" className="narrow"><Legacy run={async (el) => { const c = await import("@/lib/pages/candidate.js"); if (c.S.stage === "run" || c.S.stage === "wrap") return; c.S.stage = "form"; await c.renderForm(el); }} /></main></>); }
