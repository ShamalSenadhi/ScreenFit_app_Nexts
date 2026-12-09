import h from "@/lib/api/login.js"; import { adapt } from "@/lib/api/adapt.js";
export const runtime = "nodejs", dynamic = "force-dynamic";
export const POST = adapt(h), GET = adapt(h);
