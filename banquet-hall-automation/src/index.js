// Banquet Hall Automation App — working logic with dummy data (demo examples only).
const halls=[
 {id:'H1',name:'Crystal Ballroom',capacity:800,area:'Main Hall'},
 {id:'H2',name:'Royal Garden Marquee',capacity:1200,area:'Outdoor Lawn'},
 {id:'H3',name:'Pearl Banquet Hall',capacity:350,area:'First Floor'},
];
const packages=[
 {id:'PK1',name:'Silver',perGuest:1800,minGuests:100,includes:['Hall','Standard menu','Basic decor','Sound system']},
 {id:'PK2',name:'Gold',perGuest:2600,minGuests:150,includes:['Hall','Premium menu','Stage decor','Bridal room','Sound + lighting']},
 {id:'PK3',name:'Platinum',perGuest:3600,minGuests:200,includes:['Hall','Royal menu','Theme decor','Bridal room','Live counters','Valet parking']},
 {id:'PK4',name:'Royal Signature',perGuest:5200,minGuests:300,includes:['Full venue','Chef special menu','Luxury theme','Live counters','Photography','Valet + security']},
];
const extras=[
 {id:'EX1',name:'Stage & floral decor',price:85000},
 {id:'EX2',name:'Photography + video',price:120000},
 {id:'EX3',name:'Live BBQ counter',price:95000},
 {id:'EX4',name:'Valet parking',price:45000},
 {id:'EX5',name:'Bridal makeup room',price:35000},
];
const users=[
 {email:'admin@demo.banquet',password:'demo1234',role:'Admin',name:'Hall Admin'},
 {email:'sales@demo.banquet',password:'demo1234',role:'Sales',name:'Booking Manager'},
 {email:'customer@demo.banquet',password:'demo1234',role:'Customer',name:'Demo Customer'},
];
let enquiries=[
 {id:'ENQ-201',customer:'Ayesha Khan',phone:'+92 300 1111111',eventType:'Wedding',date:'2027-02-14',guests:400,budget:1200000,status:'Quotation Sent',daysAgo:2},
 {id:'ENQ-202',customer:'Bilal Ahmed',phone:'+92 300 2222222',eventType:'Walima',date:'2027-03-06',guests:600,budget:1800000,status:'New',daysAgo:0},
 {id:'ENQ-203',customer:'Fatima Noor',phone:'+92 300 3333333',eventType:'Birthday',date:'2027-01-20',guests:150,budget:350000,status:'Quotation Sent',daysAgo:5},
 {id:'ENQ-204',customer:'Usman Tariq',phone:'+92 300 4444444',eventType:'Corporate Dinner',date:'2027-02-02',guests:250,budget:700000,status:'New',daysAgo:1},
];
let bookings=[
 {id:'BKG-1001',customer:'Hira Shah',hallId:'H1',packageId:'PK2',date:'2027-02-14',guests:450,total:1255000,advance:376500,status:'Advance Paid',eventType:'Wedding'},
 {id:'BKG-1002',customer:'Ali Raza',hallId:'H2',packageId:'PK3',date:'2027-03-13',guests:900,total:3335000,advance:1000500,status:'Booked',eventType:'Walima'},
 {id:'BKG-1003',customer:'Mahnoor Aslam',hallId:'H3',packageId:'PK1',date:'2027-01-16',guests:200,total:405000,advance:121500,status:'Completed',eventType:'Mehndi'},
];
const stages=['New','Quotation Sent','Booked','Advance Paid','Completed'];
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);if(!u)throw new Error('Invalid credentials');return{role:u.role,name:u.name};}
function recommendPackages(guests,budget){return packages.filter(p=>guests>=p.minGuests&&p.perGuest*guests<=budget).map(p=>({...p,estimated:p.perGuest*guests,withinBudget:true}));}
function checkAvailability(hallId,date,guests){const h=halls.find(x=>x.id===hallId);if(!h)return{available:false,reason:'Hall not found'};if(guests>h.capacity)return{available:false,reason:`Capacity is ${h.capacity} guests`};const clash=bookings.find(b=>b.hallId===hallId&&b.date===date&&b.status!=='Completed');if(clash)return{available:false,reason:`Already booked on ${date} (${clash.id})`};return{available:true,hall:h.name,capacity:h.capacity};}
function createQuotation({packageId,guests,extraIds=[],discountPercent=0}){const p=packages.find(x=>x.id===packageId);if(!p)throw new Error('Package not found');if(guests<p.minGuests)throw new Error(`${p.name} needs minimum ${p.minGuests} guests`);const base=p.perGuest*guests;const extrasTotal=extraIds.reduce((s,id)=>{const e=extras.find(x=>x.id===id);if(!e)throw new Error('Extra not found: '+id);return s+e.price;},0);const subtotal=base+extrasTotal;const discount=Math.round(subtotal*discountPercent/100);const total=subtotal-discount;return{package:p.name,perGuest:p.perGuest,guests,base,extrasTotal,subtotal,discount,total,advanceDue:Math.round(total*0.3),balance:total-Math.round(total*0.3)};}
function addEnquiry(data){if(!data.customer||!data.date||!data.guests)throw new Error('Customer, date and guests are required');const e={id:'ENQ-'+(205+enquiries.length-4),status:'New',daysAgo:0,...data};enquiries.push(e);return e;}
function bookEvent({customer,hallId,packageId,date,guests,extraIds=[],eventType='Wedding'}){const a=checkAvailability(hallId,date,guests);if(!a.available)throw new Error(a.reason);const q=createQuotation({packageId,guests,extraIds});const b={id:'BKG-'+(1004+bookings.length-3),customer,hallId,packageId,date,guests,total:q.total,advance:q.advanceDue,status:'Booked',eventType};bookings.push(b);return{...b,quotation:q};}
function advanceBooking(id){const b=bookings.find(x=>x.id===id);if(!b)throw new Error('Booking not found');const i=stages.indexOf(b.status);if(i<stages.length-1)b.status=stages[i+1];return b;}
function followUps(minDays=1){return enquiries.filter(e=>e.status!=='Booked'&&e.daysAgo>=minDays).map(e=>({...e,message:`Assalam-o-Alaikum ${e.customer}, aap ki ${e.eventType} enquiry (${e.date}, ${e.guests} guests) ke liye quotation tayyar hai. Kya aap hall visit ke liye time confirm karna chahenge?`}));}
function quotationMessage(customer,q,date){return `Dear ${customer}, your ${q.package} package quotation for ${date} (${q.guests} guests) is Rs ${q.total.toLocaleString()}. Advance to confirm: Rs ${q.advanceDue.toLocaleString()}. Reply YES to block your date.`;}
function dashboard(){return{halls:halls.length,packages:packages.length,enquiries:enquiries.length,bookings:bookings.length,revenue:bookings.reduce((s,b)=>s+b.total,0),advanceCollected:bookings.reduce((s,b)=>s+b.advance,0),upcoming:bookings.filter(b=>b.status!=='Completed').length,pendingFollowUps:followUps(1).length};}
module.exports={halls,packages,extras,users,enquiries,bookings,stages,login,recommendPackages,checkAvailability,createQuotation,addEnquiry,bookEvent,advanceBooking,followUps,quotationMessage,dashboard};
