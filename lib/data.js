import { SEED } from "./bank.js";
import { local } from "./store.js";
export async function loadBank() { const ap = await local.getKv("approvals", {}), custom = await local.getKv("customItems", []); return [...SEED.map((i) => ({ ...i, approved: ap[i.id] ?? i.approved ?? true, seed: true })), ...custom]; }
export async function setApproval(id, v) { const custom = await local.getKv("customItems", []), c = custom.find((i) => i.id === id); if (c) { c.approved = v; await local.setKv("customItems", custom); } else { const ap = await local.getKv("approvals", {}); ap[id] = v; await local.setKv("approvals", ap); } }
export async function addCustom(item) { const custom = await local.getKv("customItems", []); custom.push(item); await local.setKv("customItems", custom); }
export async function removeCustom(id) { const custom = await local.getKv("customItems", []); await local.setKv("customItems", custom.filter((i) => i.id !== id)); }
export const humanGrades = { get: () => local.getKv("human", {}), set: (m) => local.setKv("human", m) };
