"use strict";
// Education Admission Automation — compliant automation helpers (official API / manual approval workflows).
const STAGES = ["enquiry","counselling","documents","enrolled","batch"];
function validateEnquiry(input = {}) {
  const required = ["course", "city", "qualification", "startMonth"];
  const missing = required.filter(f => !String(input[f] ?? "").trim());
  return { ok: missing.length === 0, missing };
}
function followUpPlan(startISO) {
  const start = new Date(startISO);
  if (isNaN(start)) throw new Error("valid start date is required");
  return [0, 1, 3, 7].map(days => {
    const d = new Date(start); d.setDate(d.getDate() + days);
    return { day: days, at: d.toISOString(), action: days === 0 ? "instant reply" : "follow-up reminder" };
  });
}
function replyTemplate(kind, vars = {}) {
  const name = vars.name || "there";
  const map = {
    greeting: `Assalam o Alaikum ${name}! Thanks for contacting us. Share a few details and we will confirm shortly.`,
    confirm: `Great news ${name}, your request is confirmed. We will send a reminder before the time.`,
    reminder: `Hi ${name}, a friendly reminder about your upcoming appointment/booking. Reply to reschedule.`,
    thanks: `Thank you ${name}! Your feedback helps us improve.`,
  };
  if (!map[kind]) throw new Error("unknown template: " + kind);
  return map[kind];
}
function dashboardStats(records = []) {
  const byStage = {};
  for (const r of records) byStage[r.stage] = (byStage[r.stage] || 0) + 1;
  return { total: records.length, byStage };
}
function nextStage(current) {
  const i = STAGES.indexOf(current);
  if (i === -1) throw new Error("unknown stage: " + current);
  return STAGES[Math.min(i + 1, STAGES.length - 1)];
}
module.exports = { STAGES, validateEnquiry, followUpPlan, replyTemplate, dashboardStats, nextStage };
