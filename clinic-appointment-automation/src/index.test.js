const assert = require("assert");
const m = require("./index");
let passed = 0;
function test(name, fn) { fn(); passed++; console.log("ok -", name); }

test("login works and rejects bad password", () => {
  assert.strictEqual(m.login("admin@example.com", "demo1234").role, "admin");
  assert.throws(() => m.login("admin@example.com", "wrong"));
});
test("search doctors by specialty", () => {
  assert.strictEqual(m.searchDoctors("cardio")[0].name, "Dr. Bilal Ahmed");
});
test("availability calendar marks booked slot unavailable", () => {
  const cal = m.availabilityCalendar("d1", "2027-01-02", 7); // Saturday
  assert.strictEqual(cal.length, 7);
  assert.strictEqual(cal[0].slots.find(s => s.time === "09:00").available, false);
  assert.strictEqual(cal[0].slots.find(s => s.time === "10:00").available, true); // cancelled frees slot
  assert.strictEqual(cal[1].working, false); // Sunday off for d1
});
test("double booking is blocked", () => {
  assert.throws(() => m.bookAppointment({ patient: "Test", phone: "0300", doctorId: "d1", date: "2027-01-02", time: "09:00" }), /not available/);
});
test("booking creates reference and WhatsApp confirmation", () => {
  const b = m.bookAppointment({ patient: "Amina Shah", phone: "+92 300 9999999", doctorId: "d1", date: "2027-01-02", time: "10:30" });
  assert.match(b.reference, /^APT-2027-/);
  assert.ok(b.whatsappConfirmation.includes(b.reference));
  assert.strictEqual(m.isSlotAvailable("d1", "2027-01-02", "10:30"), false);
});
test("WhatsApp booking flow completes end to end", () => {
  let s = m.whatsappBookingFlow({}, "BOOK");
  s = m.whatsappBookingFlow(s, "1");
  s = m.whatsappBookingFlow(s, "2027-01-04"); // Monday
  assert.ok(s.reply.includes("Available times"));
  s = m.whatsappBookingFlow(s, "11:00");
  s = m.whatsappBookingFlow(s, "Bilal Patient");
  s = m.whatsappBookingFlow(s, "+92 300 1234567");
  assert.strictEqual(s.step, "done");
  assert.ok(s.appointment.reference);
});
test("WhatsApp flow rejects taken slot", () => {
  let s = m.whatsappBookingFlow({}, "BOOK");
  s = m.whatsappBookingFlow(s, "1");
  s = m.whatsappBookingFlow(s, "2027-01-02");
  s = m.whatsappBookingFlow(s, "09:00");
  assert.ok(s.reply.includes("taken"));
});
test("reminder schedule is 24h and 2h before", () => {
  const r = m.reminderSchedule({ reference: "APT-1", date: "2027-01-03", time: "10:00" });
  assert.strictEqual(r[0].sendAt, "2027-01-02T10:00:00.000Z");
  assert.strictEqual(r[1].sendAt, "2027-01-03T08:00:00.000Z");
});
test("cancel frees the slot and duplicate cancel blocked", () => {
  const b = m.bookAppointment({ patient: "Cancel Me", phone: "0300", doctorId: "d4", date: "2027-01-04", time: "09:00" });
  m.cancelAppointment(b.reference);
  assert.strictEqual(m.isSlotAvailable("d4", "2027-01-04", "09:00"), true);
  assert.throws(() => m.cancelAppointment(b.reference), /Already cancelled/);
});
test("reschedule moves appointment, clash blocked", () => {
  const b = m.bookAppointment({ patient: "Move Me", phone: "0300", doctorId: "d4", date: "2027-01-04", time: "09:30" });
  assert.throws(() => m.rescheduleAppointment(b.reference, "2027-01-02", "09:00")); // d4 booked / Saturday off
  const moved = m.rescheduleAppointment(b.reference, "2027-01-05", "10:00");
  assert.strictEqual(moved.date, "2027-01-05");
});
test("daily report counts, revenue and sources", () => {
  const r = m.dailyReport("2027-01-02");
  assert.strictEqual(r.total, 6); // 5 seed + Amina booking
  assert.strictEqual(r.completed, 1);
  assert.strictEqual(r.noShow, 1);
  assert.strictEqual(r.revenue, 2000 + 2000 + 3500 + 2000);
  assert.ok(r.bySource.whatsapp >= 3);
});
test("dashboard doctors on duty", () => {
  const d = m.dashboard("2027-01-02"); // Saturday: d1 + d3
  assert.strictEqual(d.doctorsOnDuty, 2);
  assert.ok(d.upcoming >= 1);
});
console.log(`\n${passed} tests passed`);
