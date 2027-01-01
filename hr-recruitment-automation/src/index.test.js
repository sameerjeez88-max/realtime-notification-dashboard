const assert=require("assert");
const m=require("./index.js");
let n=0;function t(name,fn){fn();n++;console.log("ok -",name)}
t("login hr",()=>assert.strictEqual(m.login("hr@example.com","hr").ok,true));
t("login invalid",()=>assert.strictEqual(m.login("hr@example.com","manager").ok,false));
t("filter by job",()=>assert.ok(m.filterCandidates({jobId:"JOB-101"}).every(c=>c.jobId==="JOB-101")));
t("filter search skill",()=>assert.ok(m.filterCandidates({search:"figma"}).length>=1));
t("filter min score",()=>assert.ok(m.filterCandidates({minScore:90}).every(c=>c.score>=90)));
t("shortlist candidate",()=>{const r=m.shortlistCandidate("CAN-1004");assert.strictEqual(r.ok,true);assert.strictEqual(r.candidate.stage,"shortlisted")});
t("schedule interview",()=>{const r=m.scheduleInterview("CAN-1001",{date:"2027-01-05",time:"11:00"});assert.strictEqual(r.ok,true);assert.ok(r.reminder.message.includes("INT-"))});
t("interview slot protection",()=>{const r=m.scheduleInterview("CAN-1003",{date:"2027-01-05",time:"11:00"});assert.strictEqual(r.ok,false)});
t("document update",()=>{const r=m.updateDocument("CAN-1001","experienceLetter",true);assert.strictEqual(r.documentsComplete,true)});
t("document checklist",()=>assert.strictEqual(m.documentChecklist("CAN-1005").complete,true));
t("send offer + duplicate block",()=>{assert.strictEqual(m.sendOffer("CAN-1001",{salary:"PKR 400k",joiningDate:"2027-01-15"}).ok,true);assert.strictEqual(m.sendOffer("CAN-1001",{}).ok,false)});
t("onboarding progress",()=>{assert.strictEqual(m.startOnboarding("CAN-1001").ok,true);const r=m.completeOnboardingTask("CAN-1001",2);assert.strictEqual(r.onboarding.progress,40)});
t("dashboard",()=>{const d=m.dashboard();assert.strictEqual(d.candidates,6);assert.ok(d.jobs>=4)});
console.log(n+"/"+n+" tests pass");
