// Dental Clinic Automation — functional dummy-data logic
// Patient enquiries, appointments, staff notifications, acknowledgement and reminders.
const treatments = [
  { id: "checkup-cleaning", name: "Checkup & Cleaning", category: "General", price: 5000, duration: 45, includes: ["Full oral examination", "Scaling & polishing", "Treatment plan"] },
  { id: "root-canal", name: "Root Canal Treatment", category: "Endodontics", price: 25000, duration: 60, includes: ["Digital X-ray", "Painless rotary RCT", "Temporary filling"] },
  { id: "dental-implant", name: "Dental Implant", category: "Implants", price: 120000, duration: 90, includes: ["3D assessment", "Titanium implant", "Healing cap", "Follow-up visits"] },
  { id: "braces", name: "Braces / Orthodontics", category: "Orthodontics", price: 90000, duration: 60, includes: ["Orthodontic assessment", "Metal braces", "Monthly adjustments"] },
  { id: "teeth-whitening", name: "Teeth Whitening", category: "Cosmetic", price: 30000, duration: 60, includes: ["Shade assessment", "Laser whitening session", "After-care kit"] },
  { id: "kids-dentistry", name: "Kids Dentistry", category: "General", price: 4000, duration: 30, includes: ["Child-friendly checkup", "Fluoride application", "Parent guidance"] },
];
const dentists = [
  { id: "dr-ayesha", name: "Dr. Ayesha Khan", speciality: "Implantologist", chair: "Chair 1", days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], slots: ["10:00", "11:00", "12:00", "16:00", "17:00", "18:00", "19:00"] },
  { id: "dr-bilal", name: "Dr. Bilal Ahmed", speciality: "Orthodontist", chair: "Chair 2", days: ["Mon", "Wed", "Fri", "Sat"], slots: ["11:00", "12:00", "17:00", "18:00", "19:00", "20:00"] },
  { id: "dr-sana", name: "Dr. Sana Tariq", speciality: "General & Kids Dentist", chair: "Chair 3", days: ["Tue", "Thu", "Sat"], slots: ["10:00", "11:00", "12:00", "16:00", "17:00"] },
];
const staff = [
  { id: "reception", name: "Front Desk (Reception)", channel: "Dashboard + WhatsApp" },
  { id: "assistant-1", name: "Dental Assistant — Chair 1", channel: "Dashboard" },
  { id: "manager", name: "Clinic Manager", channel: "Dashboard + Email" },
];
let enquiries = [
  { id: "ENQ-2027-2001", patient: "Usman Ghani", phone: "0300-4445566", treatmentId: "root-canal", concern: "Severe pain in lower right molar since 2 days", source: "WhatsApp", status: "new", createdAt: "2027-01-02" },
  { id: "ENQ-2027-2002", patient: "Hira Shahid", phone: "0321-8889900", treatmentId: "teeth-whitening", concern: "Whitening before wedding next month", source: "Instagram", status: "replied", createdAt: "2027-01-02" },
];
let appointments = [
  { id: "DNT-2027-3001", patient: "Ali Raza", phone: "0333-1112233", treatmentId: "checkup-cleaning", dentistId: "dr-sana", date: "2027-01-05", time: "11:00", status: "confirmed", patientAck: true, staffAckBy: "reception", source: "WhatsApp" },
  { id: "DNT-2027-3002", patient: "Fatima Noor", phone: "0301-5556677", treatmentId: "dental-implant", dentistId: "dr-ayesha", date: "2027-01-05", time: "17:00", status: "booked", patientAck: false, staffAckBy: null, source: "Phone" },
  { id: "DNT-2027-3003", patient: "Hamza Iqbal", phone: "0345-7778899", treatmentId: "braces", dentistId: "dr-bilal", date: "2027-01-06", time: "18:00", status: "confirmed", patientAck: true, staffAckBy: "manager", source: "Walk-in" },
];
let notifications = [
  { id: "NTF-1", to: "reception", type: "new-enquiry", refId: "ENQ-2027-2001", message: "New patient enquiry: Usman Ghani — Root Canal Treatment (severe pain). Please reply and offer earliest slot.", acknowledgedBy: null, acknowledgedAt: null },
  { id: "NTF-2", to: "assistant-1", type: "appointment-booked", refId: "DNT-2027-3002", message: "New implant appointment: Fatima Noor with Dr. Ayesha Khan on 2027-01-05 at 17:00 (Chair 1). Please prepare implant kit.", acknowledgedBy: null, acknowledgedAt: null },
  { id: "NTF-3", to: "reception", type: "appointment-booked", refId: "DNT-2027-3001", message: "Appointment confirmed: Ali Raza with Dr. Sana Tariq on 2027-01-05 at 11:00.", acknowledgedBy: "reception", acknowledgedAt: "2027-01-02 10:15" },
];
let enqSeq = 2003, apptSeq = 3004, ntfSeq = 4;
const users = [
  { email: "dentist@example.com", password: "demo1234", role: "Dentist", name: "Dr. Ayesha Khan" },
  { email: "reception@example.com", password: "demo1234", role: "Reception", name: "Front Desk" },
  { email: "manager@example.com", password: "demo1234", role: "Manager", name: "Clinic Manager" },
];
function login(email, password) {
  const u = users.find((x) => x.email === email && x.password === password);
  if (!u) throw new Error("Invalid login");
  return { email: u.email, role: u.role, name: u.name };
}
function listTreatments(category = "", q = "") {
  return treatments.filter((t) => (!category || t.category === category) && t.name.toLowerCase().includes(q.toLowerCase()));
}
function treatment(id) { const t = treatments.find((x) => x.id === id); if (!t) throw new Error("Treatment not found"); return t; }
function dentist(id) { const d = dentists.find((x) => x.id === id); if (!d) throw new Error("Dentist not found"); return d; }
function notify(to, type, refId, message) {
  const n = { id: `NTF-${ntfSeq++}`, to, type, refId, message, acknowledgedBy: null, acknowledgedAt: null };
  notifications.push(n); return n;
}
function createEnquiry({ patient, phone, treatmentId, concern, source = "WhatsApp" }) {
  if (!patient || !phone) throw new Error("Patient name and phone required");
  treatment(treatmentId);
  if (enquiries.some((e) => e.phone === phone && e.treatmentId === treatmentId && e.status === "new"))
    throw new Error("Duplicate open enquiry for this patient and treatment");
  const e = { id: `ENQ-2027-${enqSeq++}`, patient, phone, treatmentId, concern: concern || "", source, status: "new", createdAt: "2027-01-02" };
  enquiries.push(e);
  notify("reception", "new-enquiry", e.id,
    `New patient enquiry: ${patient} — ${treatment(treatmentId).name}${concern ? " (" + concern + ")" : ""} via ${source}. Please reply and offer earliest slot.`);
  return e;
}
function enquiryReplyMessage(e) {
  const t = treatment(e.treatmentId);
  return `Assalam-o-Alaikum ${e.patient}! Thank you for contacting our dental clinic. For ${t.name} (${t.includes.join(", ")}), the fee starts from Rs ${t.price.toLocaleString()} and the visit takes about ${t.duration} minutes. Please share your preferred day and time, and we will book your appointment. Ref: ${e.id}`;
}
function markEnquiryReplied(id) {
  const e = enquiries.find((x) => x.id === id); if (!e) throw new Error("Enquiry not found");
  e.status = "replied"; return e;
}
function isSlotTaken(dentistId, date, time, exceptId) {
  return appointments.some((a) => a.dentistId === dentistId && a.date === date && a.time === time && a.status !== "cancelled" && a.id !== exceptId);
}
function availableSlots(dentistId, date) {
  return dentist(dentistId).slots.filter((s) => !isSlotTaken(dentistId, date, s));
}
function bookAppointment({ patient, phone, treatmentId, dentistId, date, time, source = "WhatsApp", enquiryId = null }) {
  if (!patient || !phone) throw new Error("Patient name and phone required");
  treatment(treatmentId); const d = dentist(dentistId);
  if (!d.slots.includes(time)) throw new Error(`${d.name} does not offer a ${time} slot`);
  if (isSlotTaken(dentistId, date, time)) throw new Error("Slot already booked for this dentist");
  const a = { id: `DNT-2027-${apptSeq++}`, patient, phone, treatmentId, dentistId, date, time, status: "booked", patientAck: false, staffAckBy: null, source };
  appointments.push(a);
  if (enquiryId) {
    const e = enquiries.find((x) => x.id === enquiryId);
    if (e) e.status = "converted";
  }
  notify("reception", "appointment-booked", a.id,
    `New appointment: ${patient} — ${treatment(treatmentId).name} with ${d.name} on ${date} at ${time} (${d.chair}). Please acknowledge.`);
  notify("assistant-1", "appointment-booked", a.id,
    `Prepare ${d.chair}: ${treatment(treatmentId).name} for ${patient} on ${date} at ${time}.`);
  return a;
}
function confirmationMessage(a) {
  const d = dentist(a.dentistId), t = treatment(a.treatmentId);
  return `Dear ${a.patient}, your dental appointment is booked: ${t.name} with ${d.name} on ${a.date} at ${a.time}. Please reply YES to acknowledge and confirm your visit, or reply RESCHEDULE if you need another time. Ref: ${a.id}`;
}
// Patient acknowledgement: patient replies YES on WhatsApp.
function patientAcknowledge(id, reply) {
  const a = appointments.find((x) => x.id === id); if (!a) throw new Error("Appointment not found");
  if (a.status === "cancelled") throw new Error("Cancelled appointment cannot be acknowledged");
  const r = String(reply || "").trim().toUpperCase();
  if (r === "YES" || r === "CONFIRM" || r === "OK") {
    a.patientAck = true; a.status = "confirmed";
    notify("reception", "patient-acknowledged", a.id, `${a.patient} acknowledged appointment ${a.id} (${a.date} ${a.time}).`);
    return a;
  }
  if (r === "RESCHEDULE") { a.status = "reschedule-requested"; return a; }
  throw new Error("Reply YES to confirm or RESCHEDULE to change");
}
// Staff acknowledgement: a staff member confirms they have seen a notification.
function staffAcknowledge(notificationId, staffId, at = "2027-01-02 12:00") {
  const n = notifications.find((x) => x.id === notificationId); if (!n) throw new Error("Notification not found");
  if (!staff.some((s) => s.id === staffId)) throw new Error("Staff member not found");
  if (n.acknowledgedBy) throw new Error(`Already acknowledged by ${n.acknowledgedBy}`);
  n.acknowledgedBy = staffId; n.acknowledgedAt = at;
  const a = appointments.find((x) => x.id === n.refId);
  if (a && !a.staffAckBy) a.staffAckBy = staffId;
  return n;
}
function pendingNotifications(to = "") {
  return notifications.filter((n) => !n.acknowledgedBy && (!to || n.to === to));
}
function addDays(dateStr, days) {
  const d = new Date(dateStr + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function remindersFor(a) {
  if (a.status === "cancelled" || a.status === "completed") return [];
  const d = dentist(a.dentistId), t = treatment(a.treatmentId);
  return [
    { appointmentId: a.id, when: addDays(a.date, -1), channel: "WhatsApp", message: `Reminder: ${a.patient}, your ${t.name} appointment with ${d.name} is tomorrow (${a.date}) at ${a.time}. Please arrive 10 minutes early. Reply YES to confirm. Ref: ${a.id}` },
    { appointmentId: a.id, when: a.date, channel: "WhatsApp", message: `Today: ${a.patient}, your dental appointment is at ${a.time} with ${d.name}. Please bring your previous reports/X-rays if available. Ref: ${a.id}` },
  ];
}
function allReminders() {
  return appointments.flatMap(remindersFor).sort((x, y) => x.when.localeCompare(y.when));
}
// 6-month recall reminder after a completed checkup/cleaning.
function recallReminder(a) {
  if (a.status !== "completed") throw new Error("Recall is created after a completed visit");
  return { appointmentId: a.id, when: addDays(a.date, 182), channel: "WhatsApp",
    message: `Assalam-o-Alaikum ${a.patient}! It has been 6 months since your last dental checkup. A routine checkup & cleaning keeps your smile healthy — reply BOOK to schedule your next visit.` };
}
function complete(id) {
  const a = appointments.find((x) => x.id === id); if (!a) throw new Error("Appointment not found");
  if (a.status !== "confirmed") throw new Error("Only patient-acknowledged (confirmed) appointments can be completed");
  a.status = "completed"; return a;
}
function cancel(id) {
  const a = appointments.find((x) => x.id === id); if (!a) throw new Error("Appointment not found");
  a.status = "cancelled";
  notify("reception", "appointment-cancelled", a.id, `Appointment cancelled: ${a.patient} on ${a.date} at ${a.time}. Slot is now open.`);
  return a;
}
function dashboard() {
  const active = appointments.filter((a) => a.status !== "cancelled");
  return {
    treatments: treatments.length,
    dentists: dentists.length,
    newEnquiries: enquiries.filter((e) => e.status === "new").length,
    appointments: active.length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    awaitingPatientAck: appointments.filter((a) => a.status === "booked" && !a.patientAck).length,
    pendingStaffNotifications: pendingNotifications().length,
    expectedRevenue: active.reduce((sum, a) => sum + treatment(a.treatmentId).price, 0),
  };
}
module.exports = { treatments, dentists, staff, enquiries, appointments, notifications, login, listTreatments, createEnquiry, enquiryReplyMessage, markEnquiryReplied, availableSlots, isSlotTaken, bookAppointment, confirmationMessage, patientAcknowledge, staffAcknowledge, pendingNotifications, remindersFor, allReminders, recallReminder, complete, cancel, dashboard };
