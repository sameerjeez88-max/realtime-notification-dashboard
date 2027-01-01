// Jewellery Store Automation — functional dummy-data logic
const products=[
 {id:"JW-001",name:"Classic Gold Ring",category:"Rings",metal:"Gold",purity:"22K",weight:"4.2g",price:185000,rating:4.8,stock:12,tag:"Bestseller"},
 {id:"JW-002",name:"Diamond Solitaire Ring",category:"Rings",metal:"Gold",purity:"18K",weight:"3.1g",price:425000,rating:4.9,stock:5,tag:"Premium"},
 {id:"JW-003",name:"Bridal Gold Necklace Set",category:"Necklaces",metal:"Gold",purity:"22K",weight:"28.5g",price:1250000,rating:5.0,stock:3,tag:"Bridal"},
 {id:"JW-004",name:"Pearl Pendant Necklace",category:"Necklaces",metal:"Gold",purity:"18K",weight:"6.8g",price:265000,rating:4.7,stock:8,tag:"New"},
 {id:"JW-005",name:"Gold Bangle Pair",category:"Bangles",metal:"Gold",purity:"22K",weight:"18.4g",price:815000,rating:4.8,stock:6,tag:"Bestseller"},
 {id:"JW-006",name:"Diamond Stud Earrings",category:"Earrings",metal:"Gold",purity:"18K",weight:"2.4g",price:340000,rating:4.9,stock:10,tag:"Premium"},
 {id:"JW-007",name:"Silver Charm Bracelet",category:"Bracelets",metal:"Silver",purity:"925",weight:"12.0g",price:45000,rating:4.6,stock:20,tag:"Everyday"},
 {id:"JW-008",name:"Gold Chain Bracelet",category:"Bracelets",metal:"Gold",purity:"21K",weight:"9.6g",price:430000,rating:4.7,stock:7,tag:"New"},
];
const users=[
 {id:"CUS-1001",name:"Demo Customer",email:"demo@example.com",phone:"+92 300 0000000",city:"Faisalabad",role:"customer",budget:{min:100000,max:500000},preferredCategories:["Rings","Earrings"]},
 {id:"STF-2001",name:"Demo Showroom Staff",email:"staff@example.com",role:"staff"},
];
let appointments=[],wishlists={},followUps=[];
function login(email,role){const u=users.find(x=>x.email===email&&x.role===role);return u?{ok:true,user:u}:{ok:false,error:"Invalid demo login"}}
function signup(name,email,phone){if(users.some(u=>u.email===email))return{ok:false,error:"Email already registered"};const u={id:"CUS-"+(1001+users.length),name,email,phone,role:"customer",budget:{min:0,max:500000},preferredCategories:[]};users.push(u);return{ok:true,user:u}}
function filterProducts({category,purity,maxBudget,search}={}){return products.filter(p=>(!category||category==="All"||p.category===category)&&(!purity||purity==="All"||p.purity===purity)&&(!maxBudget||p.price<=maxBudget)&&(!search||p.name.toLowerCase().includes(search.toLowerCase())))}
function setBudgetPreferences(userId,{min,max,preferredCategories}){const u=users.find(x=>x.id===userId);if(!u)return{ok:false};u.budget={min,max};if(preferredCategories)u.preferredCategories=preferredCategories;return{ok:true,user:u,recommended:products.filter(p=>p.price>=min&&p.price<=max)}}
function toggleWishlist(userId,productId){wishlists[userId]=wishlists[userId]||[];const i=wishlists[userId].indexOf(productId);if(i>=0)wishlists[userId].splice(i,1);else wishlists[userId].push(productId);return{ok:true,wishlist:wishlists[userId]}}
function bookAppointment(userId,{date,time,productId,showroom="Main Showroom"}){const u=users.find(x=>x.id===userId);if(!u)return{ok:false,error:"Customer not found"};if(appointments.some(a=>a.date===date&&a.time===time&&a.status==="confirmed"))return{ok:false,error:"Slot already booked"};const a={reference:"APT-2027-"+String(appointments.length+3001),userId,date,time,productId:productId||null,showroom,status:"confirmed"};appointments.push(a);const msg=whatsappConfirmation(u,a);followUps.push({userId,type:"appointment-reminder",due:date,status:"pending",message:"Reminder: showroom appointment "+a.reference+" on "+date+" at "+time});return{ok:true,appointment:a,whatsapp:msg}}
function whatsappConfirmation(user,appointment){const p=products.find(x=>x.id===appointment.productId);return{to:user.phone,channel:"WhatsApp (demo)",message:"Assalamualaikum "+user.name+", your showroom appointment "+appointment.reference+" is confirmed for "+appointment.date+" at "+appointment.time+(p?" to view "+p.name:"")+". Reply YES to confirm or RESCHEDULE to change."}}
function scheduleFollowUp(userId,type,message){const f={id:"FUP-"+(followUps.length+1),userId,type,message,status:"pending"};followUps.push(f);return{ok:true,followUp:f}}
function dashboard(){return{products:products.length,appointments:appointments.length,confirmed:appointments.filter(a=>a.status==="confirmed").length,pendingFollowUps:followUps.filter(f=>f.status==="pending").length,categories:[...new Set(products.map(p=>p.category))].length}}
module.exports={products,users,login,signup,filterProducts,setBudgetPreferences,toggleWishlist,bookAppointment,whatsappConfirmation,scheduleFollowUp,dashboard};
