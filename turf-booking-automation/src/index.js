
// Turf Booking Automation App — working logic with dummy data (demo examples only).
const turfs=[
 {id:'T1',name:'Arena A — 7-a-side',sport:'Football',size:'7-a-side',pricePerHour:3500,peakPrice:4500,surface:'FIFA-grade artificial grass',floodlights:true},
 {id:'T2',name:'Arena B — 5-a-side',sport:'Football',size:'5-a-side',pricePerHour:2500,peakPrice:3200,surface:'Artificial grass',floodlights:true},
 {id:'T3',name:'Cricket Box — Indoor',sport:'Box Cricket',size:'Box',pricePerHour:3000,peakPrice:3800,surface:'Indoor mat pitch',floodlights:true},
];
const slotTimes=['06:00','07:00','08:00','09:00','10:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00'];
const peakTimes=['18:00','19:00','20:00','21:00'];
const users=[
 {email:'admin@demo.turf',password:'demo1234',role:'Admin',name:'Arena Admin'},
 {email:'manager@demo.turf',password:'demo1234',role:'Manager',name:'Booking Manager'},
 {email:'player@demo.turf',password:'demo1234',role:'Player',name:'Demo Player'},
];
let bookings=[
 {id:'TRF-1001',customer:'Ali Raza',phone:'+92 300 1111111',turfId:'T1',date:'2027-01-03',time:'19:00',hours:1,total:4500,advance:2250,status:'Confirmed',team:'Falcons FC'},
 {id:'TRF-1002',customer:'Bilal Ahmed',phone:'+92 300 2222222',turfId:'T2',date:'2027-01-03',time:'20:00',hours:1,total:3200,advance:1600,status:'Advance Paid',team:'Street Strikers'},
 {id:'TRF-1003',customer:'Usman Tariq',phone:'+92 300 3333333',turfId:'T3',date:'2027-01-02',time:'18:00',hours:2,total:7600,advance:3800,status:'Completed',team:'Cricket Kings'},
 {id:'TRF-1004',customer:'Hamza Khan',phone:'+92 300 4444444',turfId:'T1',date:'2027-01-04',time:'21:00',hours:1,total:4500,advance:0,status:'Pending Advance',team:'Night Owls'},
];
const stages=['Pending Advance','Advance Paid','Confirmed','Completed','Cancelled'];
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);if(!u)throw new Error('Invalid credentials');return{role:u.role,name:u.name};}
function priceFor(turfId,time,hours=1){const t=turfs.find(x=>x.id===turfId);if(!t)throw new Error('Turf not found');const rate=peakTimes.includes(time)?t.peakPrice:t.pricePerHour;return{rate,hours,total:rate*hours,peak:peakTimes.includes(time),advanceDue:Math.round(rate*hours*0.5)};}
function slotAvailability(turfId,date){if(!turfs.find(x=>x.id===turfId))throw new Error('Turf not found');return slotTimes.map(time=>{const b=bookings.find(x=>x.turfId===turfId&&x.date===date&&x.time===time&&x.status!=='Cancelled'&&x.status!=='Completed');const p=priceFor(turfId,time);return{time,available:!b,bookedBy:b?b.team:null,status:b?b.status:null,price:p.total,peak:p.peak};});}
function checkSlot(turfId,date,time){const s=slotAvailability(turfId,date).find(x=>x.time===time);if(!s)return{available:false,reason:'Invalid slot time'};if(!s.available)return{available:false,reason:`Slot ${time} already booked by ${s.bookedBy}`};return{available:true,...s};}
function bookSlot({customer,phone,team,turfId,date,time,hours=1}){if(!customer||!date||!time)throw new Error('Customer, date and time are required');const c=checkSlot(turfId,date,time);if(!c.available)throw new Error(c.reason);const p=priceFor(turfId,time,hours);const b={id:'TRF-'+(1005+bookings.length-4),customer,phone:phone||'',team:team||customer,turfId,date,time,hours,total:p.total,advance:0,status:'Pending Advance'};bookings.push(b);return{...b,advanceDue:p.advanceDue,balance:p.total-p.advanceDue};}
function payAdvance(id,amount){const b=bookings.find(x=>x.id===id);if(!b)throw new Error('Booking not found');if(b.status==='Cancelled')throw new Error('Booking is cancelled');const due=Math.round(b.total*0.5);if(amount<due)throw new Error(`Minimum advance is Rs ${due}`);b.advance=amount;b.status='Advance Paid';return{...b,balance:b.total-amount};}
function confirmBooking(id){const b=bookings.find(x=>x.id===id);if(!b)throw new Error('Booking not found');if(b.advance<Math.round(b.total*0.5))throw new Error('Advance payment required before confirmation');b.status='Confirmed';return b;}
function confirmationMessage(id){const b=bookings.find(x=>x.id===id);if(!b)throw new Error('Booking not found');const t=turfs.find(x=>x.id===b.turfId);return `Booking Confirmed! ${b.team}, ${t.name} on ${b.date} at ${b.time} (${b.hours} hr). Total Rs ${b.total.toLocaleString()}, advance paid Rs ${b.advance.toLocaleString()}, balance Rs ${(b.total-b.advance).toLocaleString()} at venue. Ref: ${b.id}. Please arrive 10 minutes early.`;}
function reminders(date){return bookings.filter(b=>b.date===date&&b.status!=='Cancelled'&&b.status!=='Completed').map(b=>({...b,message:`Reminder: ${b.team}, your turf slot is today ${b.date} at ${b.time}. Balance Rs ${(b.total-b.advance).toLocaleString()}. See you on the pitch!`}));}
function cancelBooking(id,hoursBefore=24){const b=bookings.find(x=>x.id===id);if(!b)throw new Error('Booking not found');if(b.status==='Completed')throw new Error('Completed booking cannot be cancelled');const refund=hoursBefore>=6?b.advance:0;b.status='Cancelled';return{...b,refund,refundNote:hoursBefore>=6?'Full advance refund (6+ hours before)':'No refund (less than 6 hours before)'};}
function dashboard(){const active=bookings.filter(b=>b.status!=='Cancelled');return{turfs:turfs.length,bookings:bookings.length,confirmed:bookings.filter(b=>b.status==='Confirmed').length,pendingAdvance:bookings.filter(b=>b.status==='Pending Advance').length,revenue:active.reduce((s,b)=>s+b.total,0),advanceCollected:active.reduce((s,b)=>s+b.advance,0)};}
module.exports={turfs,slotTimes,peakTimes,users,bookings,stages,login,priceFor,slotAvailability,checkSlot,bookSlot,payAdvance,confirmBooking,confirmationMessage,reminders,cancelBooking,dashboard};
