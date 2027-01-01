const services=[
 {id:"haircut",name:"Signature Haircut",category:"Hair",price:2500,duration:45,skill:"hair"},
 {id:"balayage",name:"Balayage Colour",category:"Hair",price:12000,duration:150,skill:"colour"},
 {id:"facial",name:"HydraGlow Facial",category:"Skin",price:6000,duration:60,skill:"skin"},
 {id:"manicure",name:"Luxury Manicure",category:"Nails",price:3000,duration:50,skill:"nails"},
 {id:"pedicure",name:"Spa Pedicure",category:"Nails",price:3500,duration:60,skill:"nails"},
 {id:"bridal",name:"Bridal Makeup Trial",category:"Makeup",price:15000,duration:120,skill:"makeup"},
 {id:"threading",name:"Brow Threading & Shape",category:"Skin",price:800,duration:20,skill:"skin"},
 {id:"keratin",name:"Keratin Treatment",category:"Hair",price:18000,duration:180,skill:"hair"},
];
const stylists=[
 {id:"ayesha",name:"Ayesha Khan",title:"Senior Hair Stylist",skills:["hair","colour"],rating:4.9,reviews:214},
 {id:"mariam",name:"Mariam Noor",title:"Skin Specialist",skills:["skin"],rating:4.8,reviews:167},
 {id:"sana",name:"Sana Tariq",title:"Nail Artist",skills:["nails"],rating:4.9,reviews:142},
 {id:"zainab",name:"Zainab Ali",title:"Makeup Artist",skills:["makeup","skin"],rating:5.0,reviews:98},
];
let bookings=[
 {id:"SAL-2027-1001",customer:"Fatima Raza",phone:"0300-1112233",serviceId:"haircut",stylistId:"ayesha",date:"2027-01-03",time:"11:00",status:"confirmed",price:2500},
 {id:"SAL-2027-1002",customer:"Hira Shah",phone:"0321-4445566",serviceId:"facial",stylistId:"mariam",date:"2027-01-03",time:"12:30",status:"checked-in",price:6000},
 {id:"SAL-2027-1003",customer:"Noor Fatima",phone:"0333-7778899",serviceId:"manicure",stylistId:"sana",date:"2027-01-03",time:"14:00",status:"confirmed",price:3000},
];
let feedback=[{bookingId:"SAL-2026-0987",customer:"Alina Khan",rating:5,comment:"Best balayage in town!"}];
let seq=1004;
const users=[{email:"admin@example.com",password:"demo1234",role:"Admin",name:"Salon Admin"},{email:"manager@example.com",password:"demo1234",role:"Manager",name:"Floor Manager"},{email:"customer@example.com",password:"demo1234",role:"Customer",name:"Demo Customer"}];
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);if(!u)throw new Error("Invalid login");return{email:u.email,role:u.role,name:u.name};}
function listServices(category="",q=""){return services.filter(s=>(!category||s.category===category)&&s.name.toLowerCase().includes(q.toLowerCase()));}
function qualifiedStylists(serviceId){const s=services.find(x=>x.id===serviceId);if(!s)throw new Error("Service not found");return stylists.filter(st=>st.skills.includes(s.skill));}
function isSlotFree(stylistId,date,time){return !bookings.some(b=>b.stylistId===stylistId&&b.date===date&&b.time===time&&b.status!=="cancelled");}
function assignStylist(serviceId,date,time){
  const free=qualifiedStylists(serviceId).filter(st=>isSlotFree(st.id,date,time));
  if(!free.length)throw new Error("No stylist available at this time");
  // least busy that day, then highest rating
  return free.sort((a,b)=>{
    const ca=bookings.filter(x=>x.stylistId===a.id&&x.date===date&&x.status!=="cancelled").length;
    const cb=bookings.filter(x=>x.stylistId===b.id&&x.date===date&&x.status!=="cancelled").length;
    return ca-cb||b.rating-a.rating;
  })[0];
}
function book({customer,phone,serviceId,date,time,stylistId}){
  if(!customer||!phone)throw new Error("Customer name and phone required");
  const svc=services.find(s=>s.id===serviceId);if(!svc)throw new Error("Service not found");
  let stylist;
  if(stylistId){
    stylist=stylists.find(s=>s.id===stylistId);
    if(!stylist||!stylist.skills.includes(svc.skill))throw new Error("Stylist not qualified for this service");
    if(!isSlotFree(stylistId,date,time))throw new Error("Slot already booked for this stylist");
  } else stylist=assignStylist(serviceId,date,time);
  const b={id:`SAL-2027-${seq++}`,customer,phone,serviceId,stylistId:stylist.id,date,time,status:"confirmed",price:svc.price};
  bookings.push(b);return b;
}
function svcName(id){return services.find(s=>s.id===id).name;}
function stylistName(id){return stylists.find(s=>s.id===id).name;}
function confirmationMessage(b){return `Assalam-o-Alaikum ${b.customer}! Your ${svcName(b.serviceId)} with ${stylistName(b.stylistId)} is confirmed for ${b.date} at ${b.time}. Booking ref: ${b.id}. Please arrive 10 minutes early. — Glow Studio`;}
function reminderMessage(b){return `Reminder: ${b.customer}, your ${svcName(b.serviceId)} appointment is tomorrow ${b.date} at ${b.time} with ${stylistName(b.stylistId)}. Reply YES to confirm or RESCHEDULE to change. Ref: ${b.id}`;}
function reminders(date){return bookings.filter(b=>b.date===date&&b.status==="confirmed").map(b=>({bookingId:b.id,channel:"WhatsApp",message:reminderMessage(b)}));}
function checkIn(id){const b=bookings.find(x=>x.id===id);if(!b)throw new Error("Booking not found");if(b.status!=="confirmed")throw new Error("Only confirmed bookings can check in");b.status="checked-in";return b;}
function complete(id){const b=bookings.find(x=>x.id===id);if(!b)throw new Error("Booking not found");if(b.status!=="checked-in")throw new Error("Check in before completing");b.status="completed";return b;}
function cancel(id){const b=bookings.find(x=>x.id===id);if(!b)throw new Error("Booking not found");b.status="cancelled";return b;}
function addFeedback(bookingId,rating,comment=""){
  const b=bookings.find(x=>x.id===bookingId);if(!b)throw new Error("Booking not found");
  if(b.status!=="completed")throw new Error("Feedback only after completed appointment");
  if(rating<1||rating>5)throw new Error("Rating must be 1-5");
  if(feedback.some(f=>f.bookingId===bookingId))throw new Error("Feedback already submitted");
  const f={bookingId,customer:b.customer,rating,comment};feedback.push(f);return f;
}
function dashboard(){
  const active=bookings.filter(b=>b.status!=="cancelled");
  return{services:services.length,stylists:stylists.length,bookings:active.length,confirmed:bookings.filter(b=>b.status==="confirmed").length,checkedIn:bookings.filter(b=>b.status==="checked-in").length,completed:bookings.filter(b=>b.status==="completed").length,revenue:active.reduce((a,b)=>a+b.price,0),avgRating:feedback.length?+(feedback.reduce((a,f)=>a+f.rating,0)/feedback.length).toFixed(1):0};
}
module.exports={services,stylists,bookings,feedback,login,listServices,qualifiedStylists,isSlotFree,assignStylist,book,confirmationMessage,reminderMessage,reminders,checkIn,complete,cancel,addFeedback,dashboard};
