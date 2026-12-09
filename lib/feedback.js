// Candidate feedback after the interview: form, validation, summary panel, CSV and PDF. Stored in the session as rep.feedback.
import { esc } from "./util.js";
export const FB_VERSION = 1;
export const OVERALL = ["Very poor", "Poor", "Fair", "Good", "Excellent"];
export const DIFFICULTY = ["Much too easy", "A little easy", "About right", "A little hard", "Much too hard"];
export const LENGTH = ["Too short", "About right", "Too long"];
export const SCALE_NOTE = "1 = strongly disagree · 3 = neutral · 5 = strongly agree";
export const SECTIONS = [
  ["Instructions and pacing", [["instr", "The instructions were clear."], ["time", "I had enough time for each question."], ["relevant", "The questions were relevant to my field."], ["pace", "The pace of reading and questions felt comfortable."], ["fair", "The assessment felt fair."]]],
  ["Camera and privacy", [["cam_comfort", "I felt comfortable with the camera check."], ["cam_clear", "It was clear how my video is handled."], ["cam_pressure", "I felt watched or pressured by the camera (lower is better)."]]],
  ["Screen and readability", [["text_size", "The text size was comfortable."], ["layout", "The pages were easy to follow."], ["contrast", "Colours and contrast were easy to see."]]],
  ["Results and data", [["results_clear", "My results page was easy to understand."], ["trust", "I trust that my data is handled responsibly."]]],
];
export const ISSUES = [["none", "No problems"], ["cam_detect", "Camera not detected or lost me"], ["lag", "Video or page was slow"], ["freeze", "Page froze or reloaded"], ["timer", "Timer or timing problem"], ["text_small", "Text too small or hard to read"], ["contrast", "Colours or contrast hard to see"], ["keyboard", "Hard to use with keyboard or assistive tools"], ["grading", "A score seemed wrong"], ["other", "Something else"]];
export const RATE_KEYS = SECTIONS.flatMap(([, q]) => q.map(([k]) => k));
const qText = (k) => SECTIONS.flatMap(([, q]) => q).find(([x]) => x === k)?.[1] || k, issueText = (k) => ISSUES.find(([x]) => x === k)?.[1] || k;
export const npsGroup = (n) => (n == null ? "" : n >= 9 ? "Promoter" : n >= 7 ? "Passive" : "Detractor");

// ---------------------------------------------------------------- reading the form
export function readFeedback(f) {
  const n = (k) => { const v = f.get(k); return v === null || v === "" ? null : +v; }, t = (k) => String(f.get(k) || "").trim().slice(0, 800);
  const overall = n("overall"); if (!overall) return { ok: false, error: "Please give an overall rating (1 to 5) before you submit. Everything else is optional." };
  const ratings = {}; RATE_KEYS.forEach((k) => { const v = n("r_" + k); if (v) ratings[k] = v; });
  let issues = f.getAll("issue").filter((x) => ISSUES.some(([k]) => k === x)); if (issues.length > 1) issues = issues.filter((x) => x !== "none");
  return { ok: true, data: { v: FB_VERSION, at: new Date().toISOString(), overall, nps: n("nps"), difficulty: n("difficulty"), length: n("length"), ratings, issues, issue_text: t("issue_text"), good: t("good"), improve: t("improve"), other: t("other"), contact_ok: f.get("contact_ok") === "on" } };
}

// ---------------------------------------------------------------- form
const pills = (name, items, cur) => `<div class="sc" role="radiogroup">${items.map(([v, txt]) => `<label><input type="radio" name="${name}" value="${v}" ${cur === v ? "checked" : ""}><span>${esc(txt)}</span></label>`).join("")}</div>`;
const nums = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, a + i]);
export function feedbackForm(fb = {}) {
  const r = fb.ratings || {}, iss = fb.issues || [];
  return `<form id="fb" novalidate>
  <div class="fbs"><h4>1 · Overall</h4>
    <div class="fld"><label class="l">How was your overall experience?</label>${pills("overall", OVERALL.map((t, i) => [i + 1, t]), fb.overall)}</div>
    <div class="fld"><label class="l">How likely are you to recommend this interview to a friend or colleague? <span class="sub">(0 = not at all, 10 = extremely likely)</span></label>${pills("nps", nums(0, 10), fb.nps)}</div>
    <div class="fg"><div class="fld"><label class="l">How difficult were the questions?</label>${pills("difficulty", DIFFICULTY.map((t, i) => [i + 1, t]), fb.difficulty)}</div><div class="fld"><label class="l">How did the interview length feel?</label>${pills("length", LENGTH.map((t, i) => [i + 1, t]), fb.length)}</div></div></div>
  ${SECTIONS.map(([title, qs], i) => `<div class="fbs"><h4>${i + 2} · ${esc(title)} <span class="sub">${SCALE_NOTE}</span></h4>${qs.map(([k, q]) => `<div class="fbr"><span>${esc(q)}</span>${pills("r_" + k, nums(1, 5), r[k])}</div>`).join("")}</div>`).join("")}
  <div class="fbs"><h4>6 · Problems you noticed <span class="sub">tick all that apply</span></h4><div class="chks">${ISSUES.map(([k, l]) => `<label class="pc"><input type="checkbox" name="issue" value="${k}" ${iss.includes(k) ? "checked" : ""}><span>${esc(l)}</span></label>`).join("")}</div>
    <label class="l" for="fb_it">What happened? (optional)</label><textarea id="fb_it" name="issue_text" rows="2" maxlength="800">${esc(fb.issue_text || "")}</textarea></div>
  <div class="fbs"><h4>7 · In your own words</h4><div class="fg">
    <div class="fld"><label class="l" for="fb_g">What worked well?</label><textarea id="fb_g" name="good" rows="3" maxlength="800">${esc(fb.good || "")}</textarea></div>
    <div class="fld"><label class="l" for="fb_i">What should we improve?</label><textarea id="fb_i" name="improve" rows="3" maxlength="800">${esc(fb.improve || "")}</textarea></div></div>
    <label class="l" for="fb_o">Anything else? (optional)</label><textarea id="fb_o" name="other" rows="2" maxlength="800">${esc(fb.other || "")}</textarea>
    <label class="pc" style="margin-top:12px"><input type="checkbox" name="contact_ok" ${fb.contact_ok ? "checked" : ""}><span>You may contact me about my feedback</span></label></div>
  <div class="errb" id="fbErr" hidden></div>
  <div class="row" style="margin-top:12px"><button class="btn" type="submit">Submit feedback</button><span class="sub">Only the overall rating is required. Please do not include sensitive personal details.</span></div></form>`;
}

// ---------------------------------------------------------------- summary (candidate thank-you card, staff tab)
export function feedbackPanel(r) {
  const f = r.feedback; if (!f) return `<h3>Candidate feedback</h3><div class="sub">No feedback has been submitted for this session.</div>`;
  const rows = SECTIONS.map(([title, qs]) => `<h4 class="fbh">${esc(title)}</h4>${qs.filter(([k]) => f.ratings?.[k]).map(([k, q]) => `<div class="bar" style="grid-template-columns:minmax(160px,1.6fr) 1fr 28px"><span>${esc(q)}</span><div class="tr"><div class="f ${k === "cam_pressure" ? "w" : ""}" style="width:${f.ratings[k] * 20}%"></div></div><b>${f.ratings[k]}</b></div>`).join("") || '<div class="sub">Not answered.</div>'}`).join("");
  const txt = (l, v) => (v ? `<div class="nt"><b>${l}</b><br>${esc(v)}</div>` : "");
  return `<h3>Candidate feedback <span class="chip g">${esc(String(f.at || "").slice(0, 10))}</span></h3>
  <div class="row" style="gap:8px;margin-bottom:10px"><span class="chip p">Overall ${f.overall}/5 · ${esc(OVERALL[f.overall - 1] || "")}</span>${f.nps != null ? `<span class="chip">Recommend ${f.nps}/10 · ${npsGroup(f.nps)}</span>` : ""}${f.difficulty ? `<span class="chip">Difficulty: ${esc(DIFFICULTY[f.difficulty - 1])}</span>` : ""}${f.length ? `<span class="chip">Length: ${esc(LENGTH[f.length - 1])}</span>` : ""}${f.contact_ok ? '<span class="chip g">May contact</span>' : ""}</div>
  ${rows}<h4 class="fbh">Problems noticed</h4><div class="row" style="gap:6px">${(f.issues || []).length ? f.issues.map((k) => `<span class="chip ${k === "none" ? "g" : "a"}">${esc(issueText(k))}</span>`).join("") : '<span class="sub">Not answered.</span>'}</div>${txt("What happened", f.issue_text)}${txt("What worked well", f.good)}${txt("What to improve", f.improve)}${txt("Other comments", f.other)}`;
}
export function feedbackCard(rep, editing) {
  if (rep.feedback && !editing) return `<div class="card" id="feedback" style="margin-top:16px"><div class="row noprint" style="justify-content:flex-end;gap:8px;margin-bottom:6px"><span class="sub" style="flex:1">Thank you. Your feedback was saved with this session.</span><button class="btn s" data-dl="fbpdf">Download feedback (PDF)</button><button class="btn o s" data-dl="fbcsv">Download (CSV)</button><button class="btn o s" id="fbEdit">Edit</button></div>${feedbackPanel(rep)}</div>`;
  return `<div class="card" id="feedback" style="margin-top:16px"><h3>Interview feedback <span class="chip">about 3 minutes</span></h3><p class="sub" style="margin-top:-4px">Tell us how the interview felt. You can download your answers afterwards.</p>${feedbackForm(rep.feedback || {})}</div>`;
}

// ---------------------------------------------------------------- CSV
export function feedbackRow(rep) {
  const f = rep.feedback || {}, r = f.ratings || {};
  return { session: rep.sid, name: rep.meta?.name ?? "", submitted_at: f.at ?? "", overall_1_5: f.overall ?? "", recommend_0_10: f.nps ?? "", difficulty_1_5: f.difficulty ?? "", length_1_3: f.length ?? "", ...Object.fromEntries(RATE_KEYS.map((k) => ["r_" + k, r[k] ?? ""])), problems: (f.issues || []).map(issueText).join("; "), problem_details: f.issue_text ?? "", went_well: f.good ?? "", to_improve: f.improve ?? "", other_comments: f.other ?? "", may_contact: f.contact_ok ? "yes" : "no" };
}
export function feedbackLong(rep) {
  const f = rep.feedback; if (!f) return []; const rows = [], add = (section, question, answer) => rows.push({ session: rep.sid, section, question, answer });
  add("Overall", "Overall experience (1-5)", `${f.overall} (${OVERALL[f.overall - 1]})`); if (f.nps != null) add("Overall", "Would recommend (0-10)", `${f.nps} (${npsGroup(f.nps)})`);
  if (f.difficulty) add("Overall", "Question difficulty", DIFFICULTY[f.difficulty - 1]); if (f.length) add("Overall", "Interview length", LENGTH[f.length - 1]);
  SECTIONS.forEach(([title, qs]) => qs.forEach(([k, q]) => { if (f.ratings?.[k]) add(title, q, f.ratings[k]); }));
  add("Problems", "Problems noticed", (f.issues || []).map(issueText).join("; ") || "-"); add("Problems", "Details", f.issue_text || "-");
  add("Comments", "What worked well", f.good || "-"); add("Comments", "What to improve", f.improve || "-"); add("Comments", "Other comments", f.other || "-"); add("Contact", "May contact me about this feedback", f.contact_ok ? "Yes" : "No"); add("Record", "Submitted", f.at || "");
  return rows;
}

// ---------------------------------------------------------------- PDF (jsPDF, vendored; built-in fonts are Latin-1 only)
const T = (s) => String(s ?? "").replace(/[^\u0000-\u00ff]/g, "?");
export function feedbackPdf(rep) {
  const { jsPDF } = window.jspdf, doc = new jsPDF({ unit: "mm", format: "a4" }), W = 210, M = 16, CW = W - 2 * M, f = rep.feedback || {}; let y = 38;
  const need = (h) => { if (y + h > 280) { doc.addPage(); y = M + 4; } };
  const txt = (s, x, yy, o = {}) => { doc.setFont("helvetica", o.b ? "bold" : "normal"); doc.setFontSize(o.s || 10); doc.setTextColor(...(o.c || [30, 41, 59])); doc.text(T(s), x, yy, o.a ? { align: o.a } : undefined); };
  const para = (s, o = {}) => { doc.setFont("helvetica", "normal"); doc.setFontSize(o.s || 10); doc.splitTextToSize(T(s), o.w || CW).forEach((ln) => { need(5); txt(ln, o.x || M, y, { s: o.s || 10, c: o.c }); y += 4.9; }); };
  const h2 = (s) => { need(14); y += 4; txt(s, M, y, { b: 1, s: 12, c: [55, 48, 163] }); y += 2; doc.setDrawColor(221, 227, 238); doc.line(M, y, W - M, y); y += 5; };
  doc.setFillColor(30, 27, 75); doc.rect(0, 0, W, 28, "F"); doc.setFillColor(14, 116, 144); doc.rect(0, 28, W, 1.6, "F");
  txt("ScreenFit  |  Interview feedback", M, 14, { b: 1, s: 18, c: [255, 255, 255] }); txt(`${rep.meta?.name || ""}  |  session ${rep.sid}  |  ${rep.when || ""}${rep.meta?.capture === "demo" ? "  |  DEMO DATA" : ""}`, M, 22, { s: 9.5, c: [214, 220, 255] });
  h2("Overall");
  [["Overall experience", `${f.overall} of 5 (${OVERALL[f.overall - 1] || ""})`], ["Would recommend", f.nps == null ? "Not answered" : `${f.nps} of 10 (${npsGroup(f.nps)})`], ["Question difficulty", f.difficulty ? DIFFICULTY[f.difficulty - 1] : "Not answered"], ["Interview length", f.length ? LENGTH[f.length - 1] : "Not answered"]].forEach(([a, b]) => { need(6); txt(a, M, y, { c: [71, 85, 105] }); txt(b, M + 55, y, { b: 1 }); y += 6; });
  SECTIONS.forEach(([title, qs]) => {
    h2(title); qs.forEach(([k, q]) => { const v = f.ratings?.[k], ln = doc.splitTextToSize(T(q), 112); need(ln.length * 4.8 + 3); ln.forEach((l, i) => txt(l, M, y + i * 4.8, { s: 9.5 }));
      if (v) { doc.setFillColor(226, 232, 240); doc.roundedRect(W - M - 52, y - 3, 40, 3.4, 1.4, 1.4, "F"); doc.setFillColor(...(k === "cam_pressure" ? [217, 119, 6] : [55, 48, 163])); doc.roundedRect(W - M - 52, y - 3, 40 * v / 5, 3.4, 1.4, 1.4, "F"); txt(String(v), W - M - 7, y, { b: 1, a: "right" }); } else txt("not answered", W - M - 7, y, { s: 8.5, c: [120, 130, 150], a: "right" });
      y += ln.length * 4.8 + 2; });
  });
  h2("Problems noticed"); para((f.issues || []).map(issueText).join(", ") || "Not answered"); if (f.issue_text) { y += 1; para("Details: " + f.issue_text, { c: [71, 85, 105] }); }
  h2("In their own words"); [["What worked well", f.good], ["What to improve", f.improve], ["Other comments", f.other]].forEach(([a, b]) => { need(10); txt(a, M, y, { b: 1, s: 9.5, c: [71, 85, 105] }); y += 4.8; para(b || "-"); y += 1.5; });
  need(8); txt(`May contact: ${f.contact_ok ? "yes" : "no"}`, M, y + 2, { s: 9, c: [71, 85, 105] });
  const n = doc.getNumberOfPages(); for (let i = 1; i <= n; i++) { doc.setPage(i); txt(`ScreenFit feedback  |  page ${i} of ${n}  |  confidential`, W / 2, 290, { s: 8, c: [130, 140, 160], a: "center" }); }
  return doc;
}
