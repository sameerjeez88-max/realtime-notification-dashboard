const assert = require("assert");
const { login, filterDoctors, averageRating, availableSlots, bookAppointment, whatsappReminder, bookingConfirmation, receptionDashboard, chatReply } = require("./index");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok -", name); };

const users = [{ email: "reception@clinic.demo", password: "demo123", role: "reception", name: "Reception" }];
const doctors = [
  { id: 1, name: "Dr. Ahmed Khan", category: "Cardiology", fee: 3000, onDuty: true, slots: ["10:00", "11:00", "12:00"] },
  { id: 2, name: "Dr. Sara Malik", category: "Pediatrics", fee: 2000, onDuty: true, slots: ["10:00", "13:00"] },
  { id: 3, name: "Dr. Bilal Raza", category: "Cardiology", fee: 3500, onDuty: false, slots: ["14:00"] },
];
let appts = [{ id: "A100", doctorId: 1, doctorName: "Dr. Ahmed Khan", patient: "Ali", date: "2027-01-05", time: "10:00", fee: 3000, status: "confirmed" }];

t("login works and rejects bad password", () => {
  assert.strictEqual(login("reception@clinic.demo", "demo123", users).role, "reception");
  assert.strictEqual(login("reception@clinic.demo", "wrong", users).ok, false);
});
t("filter by category and search", () => {
  assert.strictEqual(filterDoctors(doctors, { category: "Cardiology" }).length, 2);
  assert.strictEqual(filterDoctors(doctors, { query: "sara" })[0].id, 2);
});
t("average rating", () => assert.strictEqual(averageRating([{ stars: 5 }, { stars: 4 }, { stars: 5 }]), 4.7));
t("taken slots removed", () => assert.deepStrictEqual(availableSlots(doctors[0], "2027-01-05", appts), ["11:00", "12:00"]));
t("booking succeeds and clash is blocked", () => {
  const r = bookAppointment(appts, { doctorId: 1, doctorName: "Dr. Ahmed Khan", patient: "Fatima", date: "2027-01-05", time: "11:00", fee: 3000 });
  assert.strictEqual(r.ok, true); appts = r.appointments;
  assert.strictEqual(bookAppointment(appts, { doctorId: 1, patient: "Omar", date: "2027-01-05", time: "11:00" }).ok, false);
});
t("whatsapp reminder and confirmation text", () => {
  assert.ok(whatsappReminder(appts[1], "City Clinic").includes("Fatima"));
  assert.ok(bookingConfirmation(appts[1], "City Clinic").includes(appts[1].id));
});
t("reception dashboard totals", () => {
  const d = receptionDashboard(appts, doctors, "2027-01-05");
  assert.strictEqual(d.totalToday, 2); assert.strictEqual(d.revenue, 6000); assert.strictEqual(d.doctorsOnDuty, 2);
});
t("chat replies are safe and helpful", () => {
  assert.ok(chatReply("I want to book an appointment").includes("doctor"));
  assert.ok(chatReply("emergency chest pain").includes("emergency"));
});
console.log(n + "/" + n + " tests pass");
