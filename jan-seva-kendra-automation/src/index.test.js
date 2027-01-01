const assert=require("assert");
const app=require("./index");
let passed=0;function t(name,fn){fn();passed++;console.log("PASS",name)}
t("login operator",()=>assert(app.login("operator@example.com","operator").ok));
t("login rejects wrong role",()=>assert(!app.login("operator@example.com","citizen").ok));
t("filter certificates",()=>assert.strictEqual(app.filterServices({category:"Certificates"}).length,4));
t("search PAN",()=>assert.strictEqual(app.filterServices({search:"PAN Card"}).length,2));
t("checklist missing documents",()=>{const r=app.documentChecklist("SVC-105",["Aadhaar card"]);assert(!r.complete&&r.missing.length===2)});
t("checklist complete",()=>assert(app.documentChecklist("SVC-105",["Aadhaar card","Passport photo","Signature"]).complete));
t("eligibility PM-KISAN farmer",()=>assert(app.checkEligibility("SCH-201",{age:42,income:180000,occupation:"Farmer"}).eligible));
t("eligibility rejects high income",()=>assert(!app.checkEligibility("SCH-202",{age:35,income:900000,occupation:"Homemaker"}).eligible));
t("eligible schemes list",()=>assert(app.eligibleSchemes({age:42,income:180000,occupation:"Farmer"}).length>=3));
t("submit application with reference and reminder",()=>{const r=app.submitApplication("CIT-4004","SVC-102",{providedDocuments:["Aadhaar card","Ration card","Salary slip / self-declaration","Address proof"]});assert(r.ok&&r.application.reference.startsWith("JSK-2027-")&&r.reminder.message.includes(r.application.reference))});
t("duplicate active application blocked",()=>assert(!app.submitApplication("CIT-4004","SVC-102",{providedDocuments:["Aadhaar card","Ration card","Salary slip / self-declaration","Address proof"]}).ok));
t("missing documents blocked",()=>assert(!app.submitApplication("CIT-4004","SVC-105",{providedDocuments:["Aadhaar card"]}).ok));
t("track application timeline",()=>{const r=app.trackApplication("JSK-2027-7002");assert(r.ok&&r.progress>0&&r.timeline.length===6)});
t("update status ready creates reminder",()=>{const before=app.dashboard().pendingReminders;assert(app.updateStatus("JSK-2027-7001","Ready for Collection").ok);assert(app.dashboard().pendingReminders===before+1)});
t("dashboard totals",()=>{const d=app.dashboard();assert(d.services===12&&d.schemes===6&&d.applications>=4)});
console.log(passed+"/"+passed+" tests pass");
