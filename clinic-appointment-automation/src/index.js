// Clinic Appointment Automation — working logic with dummy data.
// WhatsApp booking flow, availability calendar, reminders and daily reports.

const users = [
  { id: "u1", name: "Reception Admin", email: "admin@example.com", password: "demo1234", role: "admin" },
  { id: "u2", name: "Dr. Ayesha Khan", email: "doctor@example.com", password: "demo1234", role: "doctor" },
  { id: "u3", name: "Ali Patient", email: "patient@example.com", password: "demo1234", role: "patient" },
];

// workingDays: 0=Sunday ... 6=Saturday
const doctors = [
  { id: "d1", name: "Dr. Ayesha Khan", specialty: "General Physician", fee: 2000, rating: 4.9, workingDays: [1,2,3,4,5,6], slots: ["09:00","09:30","10:00","10:30","11:00","11:30"] },
  { id: "d2", name: "Dr. Bilal Ahmed", specialty: "Cardiologist", fee: 3500, rating: 4.8, workingDays: [1,3,5], slots: ["10:00","10:30","11:00","12:00","12:30"] },
  { id: "d3", name: "Dr. Sara Malik", specialty: "Dermatologist", fee: 3000, rating: 4.9, workingDays: [2,4,6], slots: ["14:00","14:30","15:00","15:30","16:00"] },
  { id: "d4", name: "Dr. Omar Farooq", specialty: "Pediatrician", fee: 2500, rating: 4.7, workingDays: [1,2,3,4,5], slots: ["09:00","09:30","10:00","11:00","11:30"] },
];

let appointments = [
  { id: "a1", reference: "APT-2027-1001", patient: "Fatima Noor", phone: "+92 300 1111111", doctorId: "d1", date: "2027-01-02", time: "09:00", status: "confirmed", fee: 2000, source: "whatsapp" },
  { id: "a2", reference: "APT-2027-1002", patient: "Hassan Raza", phone: "+92 300 2222222", doctorId: "d1", date: "2027-01-02", time: "09:30", status: "completed", fee: 2000, source: "walk-in" },
  { id: "a3", reference: "APT-2027-1003", patient: "Maryam Iqbal", phone: "+92 300 3333333", doctorId: "d2", date: "2027-01-02", time: "10:00", status: "confirmed", fee: 3500, source: "whatsapp" },
  { id: "a4", reference: "APT-2027-1004", patient: "Usman Tariq", phone: "+92 300 4444444", doctorId: "d4", date: "2027-01-02", time: "09:00", status: "no-show", fee: 2500, source: "phone" },
  { id: "a5", reference: "APT-2027-1005", patient: "Zainab Ali", phone: "+92 300 5555555", doctorId: "d1", date: "2027-01-02", time: "10:00", status: "cancelled", fee: 2000, source: "whatsapp" },
];
let seq = 1006;

function login(email, password) {
  const u = users.find(x => x.email === String(email).toLowerCase().trim() && x.password === password);
  if (!u) throw new Error("Invalid email or password");
  return { id: u.id, name: u.name, role: u.role };
}
function searchDoctors(query = "") {
  const q = query.toLowerCase();
  return doctors.filter(d => !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q));
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function dayOfWeek(dateStr) { return new Date(dateStr + "T00:00:00Z").getUTCDay(); }

function availabilityCalendar(doctorId, startDate, days = 7, list = appointments) {
  const doc = doctors.find(d => d.id === doctorId);
  if (!doc) throw new Error("Doctor not found");
  const out = [];
  for (let i = 0; i < days; i++) {
    const date = addDays(startDate, i);
    const working = doc.workingDays.includes(dayOfWeek(date));
    const slots = working ? doc.slots.map(time => ({
      time,
      available: !list.some(a => a.doctorId === doctorId && a.date === date && a.time === time && ["confirmed","completed"].includes(a.status)),
    })) : [];
    out.push({ date, working, slots, freeCount: slots.filter(s => s.available).length });
  }
  return out;
}
function isSlotAvailable(doctorId, date, time, list = appointments) {
  const day = availabilityCalendar(doctorId, date, 1, list)[0];
  const slot = day.slots.find(s => s.time === time);
  return Boolean(slot && slot.available);
}
function bookAppointment({ patient, phone, doctorId, date, time, source = "whatsapp" }) {
  if (!patient || !phone) throw new Error("Patient name and phone are required");
  const doc = doctors.find(d => d.id === doctorId);
  if (!doc) throw new Error("Doctor not found");
  if (!isSlotAvailable(doctorId, date, time)) throw new Error("Slot is not available");
  const appt = { id: "a" + seq, reference: "APT-2027-" + seq, patient, phone, doctorId, date, time, status: "confirmed", fee: doc.fee, source };
  seq++; appointments.push(appt);
  return { ...appt, doctor: doc.name, whatsappConfirmation: whatsappConfirmation(appt) };
}
function whatsappConfirmation(a) {
  const doc = doctors.find(d => d.id === a.doctorId);
  return `Assalam-o-Alaikum ${a.patient}, your appointment with ${doc.name} (${doc.specialty}) is confirmed on ${a.date} at ${a.time}. Reference: ${a.reference}. Fee: PKR ${a.fee}. Reply CANCEL to cancel or RESCHEDULE to change.`;
}
// Simple WhatsApp booking conversation state machine.
function whatsappBookingFlow(state = {}, message = "") {
  const text = String(message).trim();
  if (!state.step) return { step: "doctor", reply: "Welcome! Choose a doctor:\n" + doctors.map((d,i)=>`${i+1}. ${d.name} — ${d.specialty}`).join("\n") };
  if (state.step === "doctor") {
    const doc = doctors[parseInt(text,10)-1] || searchDoctors(text)[0];
    if (!doc) return { ...state, reply: "Please reply with a doctor number." };
    return { step: "date", doctorId: doc.id, reply: `You chose ${doc.name}. Reply with a date (YYYY-MM-DD).` };
  }
  if (state.step === "date") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return { ...state, reply: "Please send date as YYYY-MM-DD." };
    const day = availabilityCalendar(state.doctorId, text, 1)[0];
    const free = day.slots.filter(s=>s.available).map(s=>s.time);
    if (!free.length) return { ...state, reply: "No slots that day. Please choose another date." };
    return { ...state, step: "time", date: text, reply: "Available times: " + free.join(", ") + ". Reply with a time." };
  }
  if (state.step === "time") {
    if (!isSlotAvailable(state.doctorId, state.date, text)) return { ...state, reply: "That time is taken. Choose another available time." };
    return { ...state, step: "name", time: text, reply: "Please reply with the patient full name." };
  }
  if (state.step === "name") {
    if (text.length < 3) return { ...state, reply: "Please send the full patient name." };
    return { ...state, step: "phone", patient: text, reply: "Please reply with the WhatsApp phone number." };
  }
  if (state.step === "phone") {
    const booked = bookAppointment({ patient: state.patient, phone: text, doctorId: state.doctorId, date: state.date, time: state.time, source: "whatsapp" });
    return { step: "done", appointment: booked, reply: booked.whatsappConfirmation };
  }
  return { step: "done", reply: "Booking complete. Send BOOK to start again." };
}
function reminderSchedule(a, hoursBefore = [24, 2]) {
  const when = new Date(`${a.date}T${a.time}:00Z`);
  return hoursBefore.map(h => ({ reference: a.reference, hoursBefore: h, sendAt: new Date(when - h*3600e3).toISOString(),
    message: `Reminder: appointment ${a.reference} on ${a.date} at ${a.time}. Reply CONFIRM, CANCEL or RESCHEDULE.` }));
}
function dueReminders(nowIso, list = appointments) {
  const now = new Date(nowIso).getTime();
  return list.filter(a => a.status === "confirmed")
    .flatMap(a => reminderSchedule(a).map(r => ({ ...r, patient: a.patient, phone: a.phone })))
    .filter(r => new Date(r.sendAt).getTime() <= now && new Date(r.sendAt).getTime() > now - 3600e3);
}
function cancelAppointment(reference) {
  const a = appointments.find(x => x.reference === reference);
  if (!a) throw new Error("Appointment not found");
  if (a.status === "cancelled") throw new Error("Already cancelled");
  a.status = "cancelled"; return a;
}
function rescheduleAppointment(reference, date, time) {
  const a = appointments.find(x => x.reference === reference);
  if (!a) throw new Error("Appointment not found");
  if (!isSlotAvailable(a.doctorId, date, time)) throw new Error("Slot is not available");
  a.date = date; a.time = time; a.status = "confirmed"; return a;
}
function dailyReport(date, list = appointments) {
  const day = list.filter(a => a.date === date);
  const by = s => day.filter(a => a.status === s).length;
  const revenue = day.filter(a => ["confirmed","completed"].includes(a.status)).reduce((n,a)=>n+a.fee,0);
  const byDoctor = doctors.map(d => ({ doctor: d.name, total: day.filter(a=>a.doctorId===d.id).length,
    revenue: day.filter(a=>a.doctorId===d.id && ["confirmed","completed"].includes(a.status)).reduce((n,a)=>n+a.fee,0) }));
  const bySource = {};
  day.forEach(a => { bySource[a.source] = (bySource[a.source]||0)+1; });
  return { date, total: day.length, confirmed: by("confirmed"), completed: by("completed"),
    cancelled: by("cancelled"), noShow: by("no-show"), revenue, byDoctor, bySource };
}
function dashboard(date) {
  const r = dailyReport(date);
  return { ...r, doctorsOnDuty: doctors.filter(d=>d.workingDays.includes(dayOfWeek(date))).length,
    upcoming: appointments.filter(a=>a.date>=date && a.status==="confirmed").length };
}
module.exports = { users, doctors, get appointments(){return appointments;}, login, searchDoctors, availabilityCalendar, isSlotAvailable, bookAppointment, whatsappConfirmation, whatsappBookingFlow, reminderSchedule, dueReminders, cancelAppointment, rescheduleAppointment, dailyReport, dashboard };
