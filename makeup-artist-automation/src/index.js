// Makeup Artist Automation — functional dummy-data logic
// Bridal enquiries, packages, advance payment, date blocking and reminders.
const packages=[
 {id:"signature-bridal",name:"Signature Bridal",category:"Bridal",price:85000,duration:180,includes:["HD / airbrush makeup","Hairstyling","Lashes","Draping & setting","Touch-up kit"]},
 {id:"royal-bridal",name:"Royal Bridal",category:"Bridal",price:125000,duration:240,includes:["Airbrush makeup","Luxury hairstyling","Premium lashes","Draping & jewellery setting","Trial session","Touch-up kit"]},
 {id:"walima-glow",name:"Walima Glow",category:"Bridal",price:65000,duration:150,includes:["Soft-glam makeup","Hairstyling","Lashes","Draping"]},
 {id:"mehndi-party",name:"Mehndi Party Glam",category:"Party",price:25000,duration:90,includes:["Party makeup","Hairstyling","Lashes"]},
 {id:"engagement",name:"Engagement Look",category:"Party",price:35000,duration:120,includes:["Soft-glam makeup","Hairstyling","Lashes","Draping"]},
 {id:"shoot-editorial",name:"Shoot / Editorial",category:"Shoot",price:45000,duration:120,includes:["Camera-ready makeup","Hairstyling","On-set touch-ups"]},
];
const addOns=[
 {id:"extra-face",name:"Extra Party Makeup (per person)",price:12000},
 {id:"hair-only",name:"Hairstyling Only (per person)",price:6000},
 {id:"trial",name:"Bridal Trial Session",price:15000},
 {id:"travel",name:"Outstation Travel",price:20000},
];
let enquiries=[
 {id:"MUA-2027-1001",client:"Areeba Shah",phone:"0300-1234567",eventType:"Barat",eventDate:"2027-02-14",venue:"DHA Phase 6, Lahore",packageId:"royal-bridal",addOnIds:["extra-face"],extraFaces:2,total:149000,advanceDue:44700,advancePaid:44700,status:"date-blocked"},
 {id:"MUA-2027-1002",client:"Mahnoor Ali",phone:"0321-7654321",eventType:"Walima",eventDate:"2027-02-20",venue:"Gulberg, Lahore",packageId:"walima-glow",addOnIds:[],extraFaces:0,total:65000,advanceDue:19500,advancePaid:0,status:"quotation-sent"},
 {id:"MUA-2027-1003",client:"Zainab Tariq",phone:"0333-9876543",eventType:"Mehndi",eventDate:"2027-03-05",venue:"Bahria Town, Lahore",packageId:"mehndi-party",addOnIds:["hair-only"],extraFaces:1,total:31000,advanceDue:9300,advancePaid:9300,status:"date-blocked"},
];
let seq=1004;
const ADVANCE_RATE=0.30;
const users=[
 {email:"artist@example.com",password:"demo1234",role:"Artist",name:"Lead Makeup Artist"},
 {email:"manager@example.com",password:"demo1234",role:"Manager",name:"Booking Manager"},
 {email:"client@example.com",password:"demo1234",role:"Client",name:"Demo Client"},
];
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);if(!u)throw new Error("Invalid login");return{email:u.email,role:u.role,name:u.name};}
function listPackages(category="",q=""){return packages.filter(p=>(!category||p.category===category)&&p.name.toLowerCase().includes(q.toLowerCase()));}
function pkg(id){const p=packages.find(x=>x.id===id);if(!p)throw new Error("Package not found");return p;}
function quote(packageId,addOnIds=[],extraFaces=0){
  const base=pkg(packageId).price;
  let extras=0;
  for(const id of addOnIds){const a=addOns.find(x=>x.id===id);if(!a)throw new Error("Add-on not found: "+id);
    extras+=a.price*((id==="extra-face"||id==="hair-only")?Math.max(1,extraFaces):1);}
  const total=base+extras;
  return{base,extras,total,advanceDue:Math.round(total*ADVANCE_RATE),balance:total-Math.round(total*ADVANCE_RATE)};
}
function isDateBlocked(eventDate,exceptId){return enquiries.some(e=>e.eventDate===eventDate&&e.status==="date-blocked"&&e.id!==exceptId);}
function createEnquiry({client,phone,eventType,eventDate,venue,packageId,addOnIds=[],extraFaces=0}){
  if(!client||!phone)throw new Error("Client name and phone required");
  if(!eventDate||!venue)throw new Error("Event date and location required");
  if(isDateBlocked(eventDate))throw new Error("Date already blocked for another bride");
  if(enquiries.some(e=>e.phone===phone&&e.eventDate===eventDate&&e.status!=="cancelled"))throw new Error("Duplicate enquiry for this phone and date");
  const q=quote(packageId,addOnIds,extraFaces);
  const e={id:`MUA-2027-${seq++}`,client,phone,eventType:eventType||"Bridal",eventDate,venue,packageId,addOnIds,extraFaces,total:q.total,advanceDue:q.advanceDue,advancePaid:0,status:"quotation-sent"};
  enquiries.push(e);return e;
}
function quotationMessage(e){
  const p=pkg(e.packageId);
  return `Assalam-o-Alaikum ${e.client}! Thank you for your ${e.eventType} enquiry for ${e.eventDate} at ${e.venue}. Package: ${p.name} (${p.includes.join(", ")}). Total: Rs ${e.total.toLocaleString()}. To block your date, please pay 30% advance (Rs ${e.advanceDue.toLocaleString()}). Date is confirmed only after advance payment. Ref: ${e.id}`;
}
function payAdvance(id,amount){
  const e=enquiries.find(x=>x.id===id);if(!e)throw new Error("Enquiry not found");
  if(e.status==="cancelled")throw new Error("Cancelled enquiry cannot take advance");
  if(amount<e.advanceDue)throw new Error(`Advance must be at least Rs ${e.advanceDue.toLocaleString()} (30%) to block the date`);
  if(isDateBlocked(e.eventDate,e.id))throw new Error("Date already blocked for another bride");
  e.advancePaid=amount;e.status="date-blocked";return e;
}
function confirmationMessage(e){
  return `Dear ${e.client}, your ${e.eventType} date ${e.eventDate} at ${e.venue} is BLOCKED. Advance received: Rs ${e.advancePaid.toLocaleString()}. Balance Rs ${(e.total-e.advancePaid).toLocaleString()} is payable on the event day. Ref: ${e.id}. We cannot wait to glam you up!`;
}
function addDays(dateStr,days){const d=new Date(dateStr+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);}
function remindersFor(e){
  if(e.status!=="date-blocked")return[];
  return[
   {enquiryId:e.id,when:addDays(e.eventDate,-7),channel:"WhatsApp",message:`Reminder: ${e.client}, your ${e.eventType} makeup is in 7 days (${e.eventDate}) at ${e.venue}. Please confirm venue timing and share your outfit/jewellery photos for the final look. Ref: ${e.id}`},
   {enquiryId:e.id,when:addDays(e.eventDate,-1),channel:"WhatsApp",message:`Tomorrow is your big day, ${e.client}! Please keep your skin moisturised, avoid new products, and be ready 30 minutes before we arrive at ${e.venue}. Balance payable: Rs ${(e.total-e.advancePaid).toLocaleString()}. Ref: ${e.id}`},
  ];
}
function allReminders(){return enquiries.flatMap(remindersFor).sort((a,b)=>a.when.localeCompare(b.when));}
function followUps(){return enquiries.filter(e=>e.status==="quotation-sent").map(e=>({enquiryId:e.id,channel:"WhatsApp",message:`Assalam-o-Alaikum ${e.client}, just following up on your ${e.eventType} enquiry for ${e.eventDate}. Your date is still open — a 30% advance (Rs ${e.advanceDue.toLocaleString()}) will block it for you. Ref: ${e.id}`}));}
function cancel(id){const e=enquiries.find(x=>x.id===id);if(!e)throw new Error("Enquiry not found");e.status="cancelled";return e;}
function complete(id){const e=enquiries.find(x=>x.id===id);if(!e)throw new Error("Enquiry not found");if(e.status!=="date-blocked")throw new Error("Only date-blocked bookings can be completed");e.status="completed";return e;}
function dashboard(){
  const active=enquiries.filter(e=>e.status!=="cancelled");
  return{packages:packages.length,enquiries:active.length,quotations:enquiries.filter(e=>e.status==="quotation-sent").length,datesBlocked:enquiries.filter(e=>e.status==="date-blocked").length,completed:enquiries.filter(e=>e.status==="completed").length,advanceCollected:active.reduce((a,e)=>a+e.advancePaid,0),pipelineValue:active.reduce((a,e)=>a+e.total,0),balanceDue:active.filter(e=>e.status==="date-blocked").reduce((a,e)=>a+(e.total-e.advancePaid),0)};
}
module.exports={packages,addOns,enquiries,ADVANCE_RATE,login,listPackages,quote,isDateBlocked,createEnquiry,quotationMessage,payAdvance,confirmationMessage,remindersFor,allReminders,followUps,cancel,complete,dashboard};
