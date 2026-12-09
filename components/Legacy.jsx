"use client";
// Mounts one of the original page renderers (interview, report, staff pages) and wires its links to the Next.js router.
import { useEffect, useRef } from "react"; import { useRouter } from "next/navigation";
export default function Legacy({ run, deps = [] }) {
  const ref = useRef(null), router = useRouter();
  useEffect(() => {
    const el = ref.current; window.__nav = { set hash(v) { router.push(String(v).replace(/^#/, "") || "/"); } };
    const click = (e) => {
      const a = e.target.closest("a[href^='/']"); if (a && !e.metaKey && !e.ctrlKey && a.target !== "_blank") { e.preventDefault(); router.push(a.getAttribute("href")); }
      const t = e.target.closest("[data-go]"); if (t) router.push("/admin/" + t.dataset.go);
    };
    el.addEventListener("click", click); let dead = false;
    Promise.resolve(run(el)).catch((e) => { if (!dead) el.innerHTML = `<div class="errb">Something went wrong: ${String(e.message || e)}. <a href="/">Back to the start</a></div>`; });
    return () => { dead = true; el.removeEventListener("click", click); };
  }, deps);
  return <div ref={ref} />;
}
