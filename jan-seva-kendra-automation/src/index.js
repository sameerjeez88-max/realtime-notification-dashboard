// Jan Seva Kendra Automation — functional dummy-data logic (English)
const services=[
 {id:"SVC-101",name:"Birth Certificate",category:"Certificates",fee:50,days:7,documents:["Hospital birth record","Parents' Aadhaar","Address proof"]},
 {id:"SVC-102",name:"Income Certificate",category:"Certificates",fee:60,days:10,documents:["Aadhaar card","Ration card","Salary slip / self-declaration","Address proof"]},
 {id:"SVC-103",name:"Caste Certificate",category:"Certificates",fee:60,days:15,documents:["Aadhaar card","Father's caste certificate","School leaving certificate","Address proof"]},
 {id:"SVC-104",name:"Domicile Certificate",category:"Certificates",fee:80,days:15,documents:["Aadhaar card","Birth certificate","Address proof (10 years)","Passport photo"]},
 {id:"SVC-105",name:"PAN Card — New",category:"PAN & ID",fee:107,days:12,documents:["Aadhaar card","Passport photo","Signature"]},
 {id:"SVC-106",name:"PAN Card — Correction",category:"PAN & ID",fee:107,days:12,documents:["Existing PAN copy","Aadhaar card","Proof of correction"]},
 {id:"SVC-107",name:"Voter ID Registration",category:"PAN & ID",fee:0,days:20,documents:["Aadhaar card","Age proof","Address proof","Passport photo"]},
 {id:"SVC-108",name:"Ayushman Card",category:"Health & Ration",fee:30,days:3,documents:["Aadhaar card","Ration card","Mobile number"]},
 {id:"SVC-109",name:"Ration Card — New",category:"Health & Ration",fee:40,days:21,documents:["Aadhaar of all members","Income certificate","Address proof","Family photo"]},
 {id:"SVC-110",name:"Driving Licence — Learner",category:"Licence & Travel",fee:350,days:5,documents:["Aadhaar card","Age proof","Address proof","Passport photo"]},
 {id:"SVC-111",name:"Passport Appointment",category:"Licence & Travel",fee:1500,days:7,documents:["Aadhaar card","Birth certificate","Address proof"]},
 {id:"SVC-112",name:"PM-KISAN Registration",category:"Schemes",fee:50,days:10,documents:["Aadhaar card","Land records (Khatauni)","Bank passbook"]},
];
const schemes=[
 {id:"SCH-201",name:"PM-KISAN Samman Nidhi",benefit:"Rs 6,000 / year in 3 instalments",maxIncome:600000,minAge:18,maxAge:100,occupation:"Farmer"},
 {id:"SCH-202",name:"Ayushman Bharat (PM-JAY)",benefit:"Rs 5 lakh health cover / family / year",maxIncome:250000,minAge:0,maxAge:100,occupation:"Any"},
 {id:"SCH-203",name:"PM Awas Yojana",benefit:"Housing assistance for eligible families",maxIncome:300000,minAge:21,maxAge:70,occupation:"Any"},
 {id:"SCH-204",name:"Sukanya Samriddhi Yojana",benefit:"Savings account for a girl child",maxIncome:9999999,minAge:0,maxAge:10,occupation:"Any"},
 {id:"SCH-205",name:"Atal Pension Yojana",benefit:"Guaranteed pension from age 60",maxIncome:9999999,minAge:18,maxAge:40,occupation:"Any"},
 {id:"SCH-206",name:"PM Ujjwala Yojana",benefit:"Free LPG connection for eligible households",maxIncome:200000,minAge:18,maxAge:100,occupation:"Any"},
];
const users=[
 {id:"OP-3001",name:"Demo Kendra Operator",email:"operator@example.com",role:"operator"},
 {id:"CT-3002",name:"Demo Citizen",email:"citizen@example.com",role:"citizen"},
];
const citizens=[
 {id:"CIT-4001",name:"Ramesh Kumar",phone:"+91 98765 11111",village:"Rampur",age:42,income:180000,occupation:"Farmer"},
 {id:"CIT-4002",name:"Sunita Devi",phone:"+91 98765 22222",village:"Rampur",age:35,income:120000,occupation:"Homemaker"},
 {id:"CIT-4003",name:"Amit Singh",phone:"+91 98765 33333",village:"Shivpur",age:28,income:420000,occupation:"Shopkeeper"},
 {id:"CIT-4004",name:"Priya Sharma",phone:"+91 98765 44444",village:"Shivpur",age:24,income:300000,occupation:"Teacher"},
];
let applications=[
 {reference:"JSK-2027-7001",citizenId:"CIT-4001",serviceId:"SVC-112",status:"Under Review",fee:50,submittedOn:"2027-01-01",expectedOn:"2027-01-11"},
 {reference:"JSK-2027-7002",citizenId:"CIT-4002",serviceId:"SVC-108",status:"Ready for Collection",fee:30,submittedOn:"2026-12-29",expectedOn:"2027-01-01"},
 {reference:"JSK-2027-7003",citizenId:"CIT-4003",serviceId:"SVC-105",status:"Submitted",fee:107,submittedOn:"2027-01-01",expectedOn:"2027-01-13"},
];
let reminders=[];
const STATUSES=["Submitted","Under Review","Documents Verified","Approved","Ready for Collection","Delivered"];
function login(email,role){const u=users.find(x=>x.email===email&&x.role===role);return u?{ok:true,user:u}:{ok:false,error:"Invalid demo login"}}
function filterServices({category,search}={}){return services.filter(s=>(!category||category==="All"||s.category===category)&&(!search||(s.name+" "+s.category).toLowerCase().includes(search.toLowerCase())))}
function documentChecklist(serviceId,provided=[]){const s=services.find(x=>x.id===serviceId);if(!s)return{ok:false,error:"Service not found"};const items=s.documents.map(name=>({name,provided:provided.includes(name)}));return{ok:true,service:s,items,missing:items.filter(i=>!i.provided).map(i=>i.name),complete:items.every(i=>i.provided)}}
function checkEligibility(schemeId,{age,income,occupation}={}){const s=schemes.find(x=>x.id===schemeId);if(!s)return{ok:false,error:"Scheme not found"};const reasons=[];if(age<s.minAge||age>s.maxAge)reasons.push("Age must be "+s.minAge+"-"+s.maxAge);if(income>s.maxIncome)reasons.push("Annual income above Rs "+s.maxIncome.toLocaleString("en-IN"));if(s.occupation!=="Any"&&occupation!==s.occupation)reasons.push("Only for "+s.occupation);return{ok:true,scheme:s,eligible:reasons.length===0,reasons}}
function eligibleSchemes(profile){return schemes.map(s=>checkEligibility(s.id,profile)).filter(r=>r.eligible).map(r=>r.scheme)}
function submitApplication(citizenId,serviceId,{providedDocuments=[],submittedOn="2027-01-02"}={}){const c=citizens.find(x=>x.id===citizenId);const s=services.find(x=>x.id===serviceId);if(!c||!s)return{ok:false,error:"Citizen or service not found"};if(applications.some(a=>a.citizenId===citizenId&&a.serviceId===serviceId&&a.status!=="Delivered"))return{ok:false,error:"An active application already exists for this service"};const check=documentChecklist(serviceId,providedDocuments);if(!check.complete)return{ok:false,error:"Missing documents: "+check.missing.join(", "),missing:check.missing};const expected=new Date(submittedOn);expected.setDate(expected.getDate()+s.days);const app={reference:"JSK-2027-"+String(applications.length+7001),citizenId,serviceId,status:"Submitted",fee:s.fee,submittedOn,expectedOn:expected.toISOString().slice(0,10)};applications.push(app);const reminder=scheduleReminder(app,c);return{ok:true,application:app,reminder}}
function scheduleReminder(application,citizen){const msg={to:citizen.phone,channel:"WhatsApp/SMS (demo)",message:"Namaste "+citizen.name+", your "+application.reference+" application is received. Expected ready date: "+application.expectedOn+". Please bring the receipt and original Aadhaar for collection."};reminders.push({id:"REM-"+(reminders.length+1),reference:application.reference,type:"application-received",status:"pending",message:msg.message});return msg}
function trackApplication(reference){const a=applications.find(x=>x.reference===reference);if(!a)return{ok:false,error:"Reference not found"};const step=STATUSES.indexOf(a.status);return{ok:true,application:a,service:services.find(s=>s.id===a.serviceId),citizen:citizens.find(c=>c.id===a.citizenId),progress:Math.round((step+1)/STATUSES.length*100),timeline:STATUSES.map((name,i)=>({name,done:i<=step}))}}
function updateStatus(reference,status){const a=applications.find(x=>x.reference===reference);if(!a||!STATUSES.includes(status))return{ok:false,error:"Invalid reference or status"};a.status=status;if(status==="Ready for Collection"){const c=citizens.find(x=>x.id===a.citizenId);reminders.push({id:"REM-"+(reminders.length+1),reference,type:"ready-for-collection",status:"pending",message:"Namaste "+c.name+", your document for "+reference+" is ready for collection at the Kendra."})}return{ok:true,application:a}}
function dashboard(){return{services:services.length,schemes:schemes.length,citizens:citizens.length,applications:applications.length,ready:applications.filter(a=>a.status==="Ready for Collection").length,underReview:applications.filter(a=>a.status==="Under Review").length,collections:applications.reduce((s,a)=>s+a.fee,0),pendingReminders:reminders.filter(r=>r.status==="pending").length}}
module.exports={services,schemes,users,citizens,applications,STATUSES,login,filterServices,documentChecklist,checkEligibility,eligibleSchemes,submitApplication,scheduleReminder,trackApplication,updateStatus,dashboard};
