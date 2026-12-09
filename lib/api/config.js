import { remoteReady, send, llmStatus } from "./_lib.js";
export default async function handler(req, res) { const s = await llmStatus(); send(res, 200, { remote: remoteReady(), auth: true, llm: s.llm, model: s.model, modelVerified: s.verified }); }
