import h from "@/lib/api/sessions.js"; import { adapt } from "@/lib/api/adapt.js";
export const runtime = "nodejs", dynamic = "force-dynamic";
export const GET = adapt(h);
export const POST = adapt(h);
export const DELETE = adapt(h);
