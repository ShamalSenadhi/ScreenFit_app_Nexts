import h from "@/lib/api/generate.js"; import { adapt } from "@/lib/api/adapt.js";
export const runtime = "nodejs", dynamic = "force-dynamic", maxDuration = 60;
export const POST = adapt(h);
