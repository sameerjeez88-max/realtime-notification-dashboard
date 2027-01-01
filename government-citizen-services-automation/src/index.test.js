
const assert=require("assert");const m=require("./index");let n=0;const t=(name,fn)=>{fn();n++;console.log("pass",name)};
t("login",()=>assert(m.login("CIT-1001","citizen").ok));
t("eligibility income",()=>assert.strictEqual(m.checkEligibility(m.schemes[0],{income:45000,age:28}).eligible,true));
t("eligibility reject",()=>assert.strictEqual(m.checkEligibility(m.schemes[0],{income:90000,age:28}).eligible,false));
t("eligible list",()=>assert(m.eligibleSchemes(m.users[0]).length===5));
t("apply missing docs",()=>assert.strictEqual(m.applyForScheme("CIT-1001","SCH-001",["CNIC"]).ok,false));
t("apply success",()=>{const r=m.applyForScheme("CIT-1001","SCH-001",m.schemes[0].documents);assert(r.ok&&r.application.reference.startsWith("APP-"))});
t("duplicate blocked",()=>assert.strictEqual(m.applyForScheme("CIT-1001","SCH-001",m.schemes[0].documents).ok,false));
t("complaint reference",()=>{const r=m.fileComplaint("CIT-1001","Water","No water supply (demo)");assert(r.complaint.reference.startsWith("CMP-"))});
t("complaint tracking",()=>assert(m.trackComplaint("CMP-2027-5001").ok));
t("emergency alerts",()=>assert(m.activeAlerts("Faisalabad").length>=2));
t("dashboard",()=>assert.strictEqual(m.dashboard().schemes,5));
console.log(n+"/"+n+" tests pass");
