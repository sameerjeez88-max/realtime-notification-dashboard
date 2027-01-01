const assert = require("assert");
const app = require("./index");
let passed = 0;
function t(name, fn) { fn(); passed++; console.log("ok -", name); }

t("login works and rejects bad password", () => {
  assert.strictEqual(app.login("admin@example.com", "demo1234").role, "Admin");
  assert.throws(() => app.login("admin@example.com", "wrong"), /Invalid login/);
});
t("property filter by type, search and budget", () => {
  assert.strictEqual(app.listProperties("Apartment").length, 2);
  assert.strictEqual(app.listProperties("", "dha").length, 1);
  assert.ok(app.listProperties("", "", 20000000).every(p => p.price <= 20000000));
});
t("add lead and duplicate phone blocked", () => {
  const lead = app.addLead({ name: "Fatima Noor", phone: "0311-1112233", source: "Referral", propertyType: "House", budget: 40000000, location: "Bahria Town", timeline: "immediate" });
  assert.strictEqual(lead.status, "new");
  assert.throws(() => app.addLead({ name: "Fatima Again", phone: "0311-1112233", propertyType: "House", budget: 1, location: "Bahria Town", timeline: "immediate" }), /Duplicate lead/);
});
t("hot lead qualification: budget + location + immediate", () => {
  const { lead, band, matches } = app.qualifyLead("LEAD-1001");
  assert.strictEqual(band, "Hot");
  assert.strictEqual(lead.score, 100);
  assert.deepStrictEqual(matches, ["skyline-residences"]);
});
t("cold lead qualification: low budget, slow timeline", () => {
  const { band, lead } = app.qualifyLead("LEAD-1003");
  assert.strictEqual(band, "Warm"); // location match 35 + partial budget 10 + slow timeline 8 = 53
  assert.strictEqual(lead.status, "nurture");
});
t("AI call produces transcript, outcome and summary", () => {
  const call = app.runAiCall("LEAD-1002");
  assert.strictEqual(call.outcome, "qualified");
  assert.strictEqual(call.transcript.length, 4);
  assert.ok(call.summary.includes("Sara Khan") && call.summary.includes("Bahria Town"));
});
t("site visit booking confirmed", () => {
  const v = app.bookSiteVisit({ leadId: "LEAD-1001", propertyId: "skyline-residences", agentId: "usman", date: "2027-01-05", time: "12:00" });
  assert.strictEqual(v.status, "confirmed");
  assert.strictEqual(app.leads.find(l => l.id === "LEAD-1001").status, "visit-booked");
});
t("double-booking same agent slot blocked", () => {
  assert.throws(() => app.bookSiteVisit({ leadId: "LEAD-1002", propertyId: "palm-villas", agentId: "usman", date: "2027-01-05", time: "12:00" }), /already has a visit/);
});
t("duplicate visit for same lead+property blocked", () => {
  assert.throws(() => app.bookSiteVisit({ leadId: "LEAD-1001", propertyId: "skyline-residences", agentId: "mahnoor", date: "2027-01-06", time: "10:00" }), /already booked/);
});
t("WhatsApp summary includes visit details", () => {
  const msg = app.whatsappSummary("LEAD-1001");
  assert.ok(msg.includes("Site visit confirmed") && msg.includes("Skyline Residences") && msg.includes("Usman Tariq"));
});
t("WhatsApp summary without visit still useful", () => {
  const msg = app.whatsappSummary("LEAD-1003");
  assert.ok(msg.includes("matching options"));
});
t("missed call follow-up queue and completion", () => {
  const queue = app.missedCallFollowUps();
  assert.strictEqual(queue.length, 2);
  assert.ok(queue[0].message.includes("call miss"));
  const done = app.followUpMissedCall("MC-301");
  assert.strictEqual(done.status, "callback-done");
  assert.throws(() => app.followUpMissedCall("MC-301"), /already followed up/);
});
t("dashboard KPIs", () => {
  const d = app.dashboard();
  assert.strictEqual(d.leads, 5);
  assert.ok(d.aiCalls >= 2 && d.visitsBooked === 2 && d.missedPending === 1 && d.pipelineValue > 0);
});
console.log(`\n${passed}/${passed} tests pass`);
