// Clinic App Automation — core logic (dummy-data friendly, no medical advice)
const CATEGORIES = ["General","Cardiology","Dermatology","Pediatrics","Orthopedics","Neurology","Dentistry","Physiotherapy"];

function login(email, password, users) {
  const u = users.find(x => x.email.toLowerCase() === String(email).toLowerCase() && x.password === password);
  return u ? { ok: true, role: u.role, name: u.name } : { ok: false, error: "Invalid credentials" };
}
function filterDoctors(doctors, { category = "All", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return doctors.filter(d =>
    (category === "All" || d.category === category) &&
    (!q || d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)));
}
function averageRating(reviews) {
  if (!reviews.length) return 0;
  return Math.round((reviews.reduce((a, r) => a + r.stars, 0) / reviews.length) * 10) / 10;
}
function availableSlots(doctor, date, appointments) {
  const taken = new Set(appointments.filter(a => a.doctorId === doctor.id && a.date === date && a.status !== "cancelled").map(a => a.time));
  return doctor.slots.filter(s => !taken.has(s));
}
function bookAppointment(appointments, booking) {
  const clash = appointments.some(a => a.doctorId === booking.doctorId && a.date === booking.date && a.time === booking.time && a.status !== "cancelled");
  if (clash) return { ok: false, error: "Slot already booked" };
  const appt = { id: "A" + (appointments.length + 101), status: "confirmed", ...booking };
  return { ok: true, appointment: appt, appointments: [...appointments, appt] };
}
function whatsappReminder(appt, clinic = "Your Clinic") {
  return `Assalam o Alaikum ${appt.patient}, reminder: your appointment with ${appt.doctorName} at ${clinic} is on ${appt.date} at ${appt.time}. Reply YES to confirm or RESCHEDULE to change.`;
}
function bookingConfirmation(appt, clinic = "Your Clinic") {
  return `Assalam o Alaikum ${appt.patient}, your appointment with ${appt.doctorName} at ${clinic} is booked for ${appt.date} at ${appt.time}. Token: ${appt.id}. Please arrive 10 minutes early.`;
}
function receptionDashboard(appointments, doctors, date) {
  const today = appointments.filter(a => a.date === date);
  return {
    date,
    totalToday: today.length,
    confirmed: today.filter(a => a.status === "confirmed").length,
    completed: today.filter(a => a.status === "completed").length,
    cancelled: today.filter(a => a.status === "cancelled").length,
    doctorsOnDuty: doctors.filter(d => d.onDuty).length,
    revenue: today.filter(a => a.status !== "cancelled").reduce((s, a) => s + (a.fee || 0), 0),
  };
}
function chatReply(message) {
  const m = String(message).toLowerCase();
  if (m.includes("book") || m.includes("appointment")) return "Sure, please pick a doctor and an available time slot and I will confirm your booking.";
  if (m.includes("fee") || m.includes("price") || m.includes("charges")) return "Consultation fees are shown on each doctor profile before you book.";
  if (m.includes("time") || m.includes("open") || m.includes("timing")) return "Clinic timings are shown on the home screen; reception can confirm holiday hours.";
  if (m.includes("report") || m.includes("result")) return "Reception will notify you on WhatsApp when your report is ready to collect.";
  return "Thanks for your message. Reception will reply shortly. For urgent care, please call the clinic or visit emergency services.";
}
module.exports = { CATEGORIES, login, filterDoctors, averageRating, availableSlots, bookAppointment, whatsappReminder, bookingConfirmation, receptionDashboard, chatReply };
