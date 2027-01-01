// Real Estate AI Calling Agent — working logic with dummy data.
// The AI voice agent calls new leads, qualifies budget / location / timeline,
// books site visits, sends a WhatsApp summary and follows up missed calls.
const properties = [
  { id: "skyline-residences", name: "Skyline Residences 3BHK", type: "Apartment", location: "DHA Phase 6", price: 28500000, beds: 3, area: "1,850 sq ft" },
  { id: "palm-villas", name: "Palm Villas 5 Marla", type: "House", location: "Bahria Town", price: 34000000, beds: 4, area: "5 Marla" },
  { id: "canal-view-plots", name: "Canal View Residential Plots", type: "Plot", location: "Canal Road", price: 12500000, beds: 0, area: "10 Marla" },
  { id: "metro-heights", name: "Metro Heights 2BHK", type: "Apartment", location: "Gulberg", price: 17500000, beds: 2, area: "1,200 sq ft" },
  { id: "orchard-farmhouses", name: "Orchard Farmhouses", type: "Farmhouse", location: "Bedian Road", price: 65000000, beds: 5, area: "2 Kanal" },
  { id: "city-centre-shops", name: "City Centre Commercial Shops", type: "Commercial", location: "Main Boulevard", price: 22000000, beds: 0, area: "450 sq ft" },
];
const agents = [
  { id: "usman", name: "Usman Tariq", area: "DHA / Gulberg", rating: 4.9 },
  { id: "mahnoor", name: "Mahnoor Fatima", area: "Bahria Town", rating: 4.8 },
  { id: "bilal", name: "Bilal Ahmed", area: "Canal Road / Bedian", rating: 4.7 },
];
let leads = [
  { id: "LEAD-1001", name: "Ahmed Raza", phone: "0300-1234567", source: "Facebook Ad", propertyType: "Apartment", budget: 30000000, location: "DHA Phase 6", timeline: "immediate", status: "new", score: null },
  { id: "LEAD-1002", name: "Sara Khan", phone: "0321-7654321", source: "Website", propertyType: "House", budget: 35000000, location: "Bahria Town", timeline: "1-month", status: "new", score: null },
  { id: "LEAD-1003", name: "Imran Sheikh", phone: "0333-5556677", source: "Missed Call", propertyType: "Plot", budget: 10000000, location: "Canal Road", timeline: "3-months", status: "new", score: null },
  { id: "LEAD-1004", name: "Ayesha Malik", phone: "0345-9998877", source: "Instagram", propertyType: "Apartment", budget: 18000000, location: "Gulberg", timeline: "immediate", status: "qualified", score: 88 },
];
let calls = [
  { id: "CALL-501", leadId: "LEAD-1004", direction: "outbound-ai", outcome: "qualified", durationSec: 214, summary: "Budget confirmed, wants 2BHK in Gulberg, site visit agreed." },
];
let missedCalls = [
  { id: "MC-301", phone: "0301-2223344", name: "Unknown Caller", at: "2027-01-02 09:14", status: "pending", attempts: 0 },
  { id: "MC-302", phone: "0322-8889900", name: "Hassan Ali", at: "2027-01-02 10:02", status: "pending", attempts: 1 },
];
let visits = [
  { id: "VISIT-2027-1001", leadId: "LEAD-1004", propertyId: "metro-heights", agentId: "usman", date: "2027-01-04", time: "11:00", status: "confirmed" },
];
let seqLead = 1005, seqCall = 502, seqVisit = 1002;
const users = [
  { email: "admin@example.com", password: "demo1234", role: "Admin", name: "Agency Admin" },
  { email: "agent@example.com", password: "demo1234", role: "Agent", name: "Usman Tariq" },
  { email: "manager@example.com", password: "demo1234", role: "Manager", name: "Sales Manager" },
];
function login(email, password) {
  const u = users.find(x => x.email === email && x.password === password);
  if (!u) throw new Error("Invalid login");
  return { email: u.email, role: u.role, name: u.name };
}
function listProperties(type = "", q = "", maxPrice = Infinity) {
  return properties.filter(p =>
    (!type || p.type === type) &&
    p.price <= maxPrice &&
    (p.name + " " + p.location).toLowerCase().includes(q.toLowerCase()));
}
function addLead({ name, phone, source = "Manual", propertyType, budget, location, timeline }) {
  if (!name || !phone) throw new Error("Lead name and phone required");
  if (leads.some(l => l.phone === phone && l.status !== "lost")) throw new Error("Duplicate lead for this phone");
  const lead = { id: `LEAD-${seqLead++}`, name, phone, source, propertyType, budget, location, timeline, status: "new", score: null };
  leads.push(lead);
  return lead;
}
// AI qualification: budget fit vs matching inventory, location match, timeline urgency.
function qualifyLead(leadId) {
  const lead = leads.find(l => l.id === leadId);
  if (!lead) throw new Error("Lead not found");
  const matches = properties.filter(p => p.type === lead.propertyType && p.location === lead.location);
  let score = 0;
  if (matches.length) score += 35;                                   // location + type match in inventory
  if (matches.some(p => p.price <= lead.budget * 1.1)) score += 35;  // budget fits a real listing
  else if (lead.budget > 0) score += 10;
  score += lead.timeline === "immediate" ? 30 : lead.timeline === "1-month" ? 20 : 8;
  lead.score = Math.min(score, 100);
  lead.status = lead.score >= 70 ? "qualified" : lead.score >= 45 ? "nurture" : "cold";
  return { lead, matches: matches.map(p => p.id), band: lead.score >= 70 ? "Hot" : lead.score >= 45 ? "Warm" : "Cold" };
}
function aiCallScript(lead) {
  return [
    `Assalam-o-Alaikum ${lead.name}, main Skyline Properties ki taraf se AI assistant bol raha hun. Aap ne ${lead.propertyType} mein interest dikhaya tha.`,
    `Aap ka budget takreeban PKR ${(lead.budget / 10000000).toFixed(1)} crore hai aur preferred location ${lead.location} — kya ye theek hai?`,
    `Aap kab tak purchase karna chahte hain? Timeline: ${lead.timeline}.`,
    `Main aap ke liye site visit book kar dun? Details WhatsApp par bhej deta hun.`,
  ];
}
function runAiCall(leadId) {
  const lead = leads.find(l => l.id === leadId);
  if (!lead) throw new Error("Lead not found");
  const { band } = qualifyLead(leadId);
  const call = {
    id: `CALL-${seqCall++}`, leadId, direction: "outbound-ai",
    outcome: band === "Hot" ? "qualified" : band === "Warm" ? "nurture" : "cold",
    durationSec: 150 + lead.score, transcript: aiCallScript(lead),
    summary: `${lead.name}: ${lead.propertyType} in ${lead.location}, budget PKR ${lead.budget.toLocaleString()}, timeline ${lead.timeline}. Lead score ${lead.score}/100 (${band}).`,
  };
  calls.push(call);
  return call;
}
function isVisitSlotFree(agentId, date, time) {
  return !visits.some(v => v.agentId === agentId && v.date === date && v.time === time && v.status !== "cancelled");
}
function bookSiteVisit({ leadId, propertyId, agentId, date, time }) {
  const lead = leads.find(l => l.id === leadId);
  if (!lead) throw new Error("Lead not found");
  const prop = properties.find(p => p.id === propertyId);
  if (!prop) throw new Error("Property not found");
  const agent = agents.find(a => a.id === agentId);
  if (!agent) throw new Error("Agent not found");
  if (!isVisitSlotFree(agentId, date, time)) throw new Error("Agent already has a visit at this time");
  if (visits.some(v => v.leadId === leadId && v.propertyId === propertyId && v.status === "confirmed"))
    throw new Error("Site visit already booked for this lead and property");
  const visit = { id: `VISIT-2027-${seqVisit++}`, leadId, propertyId, agentId, date, time, status: "confirmed" };
  visits.push(visit);
  lead.status = "visit-booked";
  return visit;
}
function propName(id) { return properties.find(p => p.id === id).name; }
function agentName(id) { return agents.find(a => a.id === id).name; }
function whatsappSummary(leadId) {
  const lead = leads.find(l => l.id === leadId);
  if (!lead) throw new Error("Lead not found");
  const visit = visits.find(v => v.leadId === leadId && v.status === "confirmed");
  const base = `Assalam-o-Alaikum ${lead.name}! Skyline Properties se aap ki call ka summary: ${lead.propertyType} in ${lead.location}, budget PKR ${lead.budget.toLocaleString()}, timeline ${lead.timeline}.`;
  return visit
    ? `${base} Site visit confirmed: ${propName(visit.propertyId)} on ${visit.date} at ${visit.time} with ${agentName(visit.agentId)}. Visit ref: ${visit.id}. Location pin aur details isi chat mein bhej diye hain.`
    : `${base} Hamari team jald aap ko matching options bhejegi. Koi sawal ho to yahin reply kar dein.`;
}
function missedCallFollowUps() {
  return missedCalls.filter(m => m.status === "pending").map(m => ({
    ...m, channel: "AI Callback + WhatsApp",
    message: `Assalam-o-Alaikum! Aap ki call miss ho gayi thi. Main Skyline Properties ka AI assistant hun — kya main abhi call kar ke property details bata dun? Reply YES for callback.`,
  }));
}
function followUpMissedCall(id, outcome = "callback-done") {
  const m = missedCalls.find(x => x.id === id);
  if (!m) throw new Error("Missed call not found");
  if (m.status !== "pending") throw new Error("Missed call already followed up");
  m.attempts += 1;
  m.status = outcome;
  return m;
}
function dashboard() {
  return {
    leads: leads.length,
    qualified: leads.filter(l => ["qualified", "visit-booked"].includes(l.status)).length,
    hot: leads.filter(l => (l.score || 0) >= 70).length,
    aiCalls: calls.length,
    visitsBooked: visits.filter(v => v.status === "confirmed").length,
    missedPending: missedCalls.filter(m => m.status === "pending").length,
    pipelineValue: leads.filter(l => l.status !== "cold").reduce((s, l) => s + l.budget, 0),
  };
}
module.exports = { properties, agents, leads, calls, missedCalls, visits, login, listProperties, addLead, qualifyLead, aiCallScript, runAiCall, isVisitSlotFree, bookSiteVisit, whatsappSummary, missedCallFollowUps, followUpMissedCall, dashboard };
