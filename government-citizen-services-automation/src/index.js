
const schemes=[
 {id:"SCH-001",name:"Ehsaas Kafalat Support",category:"Social Welfare",benefit:"Rs 13,500 quarterly (demo)",eligibility:{maxIncome:60000,minAge:18},documents:["CNIC","Income certificate","Bank account"],deadline:"2027-03-31"},
 {id:"SCH-002",name:"Youth Laptop Scheme",category:"Education",benefit:"Free laptop for students (demo)",eligibility:{maxIncome:150000,minAge:16,maxAge:30,student:true},documents:["CNIC/B-Form","Student card","Transcript"],deadline:"2027-02-15"},
 {id:"SCH-003",name:"Sehat Card Plus",category:"Health",benefit:"Hospital treatment cover (demo)",eligibility:{maxIncome:100000,minAge:0},documents:["CNIC","Family registration certificate"],deadline:"2027-12-31"},
 {id:"SCH-004",name:"Kisan Card Subsidy",category:"Agriculture",benefit:"Fertiliser subsidy (demo)",eligibility:{maxIncome:200000,minAge:18,farmer:true},documents:["CNIC","Land record (Fard)","Bank account"],deadline:"2027-04-30"},
 {id:"SCH-005",name:"PM Youth Business Loan",category:"Business",benefit:"Loan up to Rs 5 lakh (demo)",eligibility:{maxIncome:300000,minAge:21,maxAge:45},documents:["CNIC","Business plan","Bank statement"],deadline:"2027-06-30"},
];
const users=[{id:"CIT-1001",name:"Demo Citizen",cnic:"35202-0000000-1",phone:"+92 300 0000000",city:"Faisalabad",income:45000,age:28,student:false,farmer:false,role:"citizen"},{id:"OFF-2001",name:"Demo Officer",role:"officer",department:"Citizen Services"}];
let applications=[],complaints=[],alerts=[
 {id:"ALR-1",type:"emergency",title:"Flood alert — low lying areas",area:"Faisalabad",message:"Avoid underpasses, helpline 1122 (demo alert)",active:true},
 {id:"ALR-2",type:"weather",title:"Heavy rain expected",area:"Punjab",message:"Travel carefully (demo alert)",active:true},
 {id:"ALR-3",type:"info",title:"Office hours update",area:"All",message:"Citizen centres open Mon-Sat 9am-5pm (demo)",active:true}];
function login(id,role){const u=users.find(x=>x.id===id&&x.role===role);return u?{ok:true,user:u}:{ok:false,error:"Invalid demo login"}}
function checkEligibility(scheme,citizen){
 const e=scheme.eligibility,reasons=[];
 if(citizen.income>e.maxIncome)reasons.push("Income above limit");
 if(citizen.age<e.minAge)reasons.push("Below minimum age");
 if(e.maxAge&&citizen.age>e.maxAge)reasons.push("Above maximum age");
 if(e.student&&!citizen.student)reasons.push("Student status required");
 if(e.farmer&&!citizen.farmer)reasons.push("Farmer registration required");
 return {eligible:reasons.length===0,reasons,documents:scheme.documents};
}
function eligibleSchemes(citizen){return schemes.map(s=>({scheme:s,...checkEligibility(s,citizen)}))}
function applyForScheme(citizenId,schemeId,documents=[]){
 const citizen=users.find(u=>u.id===citizenId),scheme=schemes.find(s=>s.id===schemeId);
 if(!citizen||!scheme)return{ok:false,error:"Citizen or scheme not found"};
 const check=checkEligibility(scheme,citizen);
 if(!check.eligible)return{ok:false,error:"Not eligible",reasons:check.reasons};
 const missing=scheme.documents.filter(d=>!documents.includes(d));
 if(missing.length)return{ok:false,error:"Missing documents",missing};
 if(applications.some(a=>a.citizenId===citizenId&&a.schemeId===schemeId&&a.status!=="rejected"))return{ok:false,error:"Duplicate application"};
 const app={reference:"APP-2027-"+String(applications.length+1001),citizenId,schemeId,status:"submitted",documents,submittedAt:new Date().toISOString()};
 applications.push(app);return{ok:true,application:app};
}
function updateApplicationStatus(reference,status){const a=applications.find(x=>x.reference===reference);if(!a)return{ok:false};a.status=status;return{ok:true,application:a}}
function fileComplaint(citizenId,category,description){
 const c={reference:"CMP-2027-"+String(complaints.length+5001),citizenId,category,description,status:"received",createdAt:new Date().toISOString()};
 complaints.push(c);return{ok:true,complaint:c};
}
function trackComplaint(reference){const c=complaints.find(x=>x.reference===reference);return c?{ok:true,complaint:c}:{ok:false,error:"Reference not found"}}
function updateComplaintStatus(reference,status){const c=complaints.find(x=>x.reference===reference);if(!c)return{ok:false};c.status=status;return{ok:true,complaint:c}}
function activeAlerts(area){return alerts.filter(a=>a.active&&(!area||a.area===area||a.area==="All"||a.area==="Punjab"))}
function dashboard(){return{schemes:schemes.length,applications:applications.length,approved:applications.filter(a=>a.status==="approved").length,complaints:complaints.length,openComplaints:complaints.filter(c=>c.status!=="resolved").length,activeAlerts:alerts.filter(a=>a.active).length}}
module.exports={schemes,users,login,checkEligibility,eligibleSchemes,applyForScheme,updateApplicationStatus,fileComplaint,trackComplaint,updateComplaintStatus,activeAlerts,dashboard};
