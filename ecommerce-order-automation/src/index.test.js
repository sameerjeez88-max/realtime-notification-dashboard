"use strict";
const test = require("node:test");
const assert = require("node:assert");
const m = require("./index.js");
test("validateEnquiry reports missing fields", () => {
  const r = m.validateEnquiry({});
  assert.strictEqual(r.ok, false);
  assert.ok(r.missing.length > 0);
});
test("followUpPlan returns 4 steps", () => {
  assert.strictEqual(m.followUpPlan("2027-01-01T10:00:00Z").length, 4);
});
test("replyTemplate greets by name", () => {
  assert.match(m.replyTemplate("greeting", { name: "Ali" }), /Ali/);
});
test("dashboardStats counts stages and nextStage advances", () => {
  const s = m.dashboardStats([{ stage: m.STAGES[0] }, { stage: m.STAGES[0] }]);
  assert.strictEqual(s.total, 2);
  assert.strictEqual(m.nextStage(m.STAGES[0]), m.STAGES[1]);
});
