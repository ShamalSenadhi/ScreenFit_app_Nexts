import h from "@/lib/api/config.js"; import { adapt } from "@/lib/api/adapt.js";
export const runtime = "nodejs", dynamic = "force-dynamic";
export const GET = adapt(h);
