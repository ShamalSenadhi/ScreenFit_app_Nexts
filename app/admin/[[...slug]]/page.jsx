"use client";
import AdminShell from "@/components/AdminShell";
export default function Admin({ params }) { const { slug } = params; return <AdminShell slug={slug || []} />; }
