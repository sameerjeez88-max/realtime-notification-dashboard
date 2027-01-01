const assert=require("assert");
const m=require("./index.js");
let pass=0;function t(name,fn){fn();pass++;console.log("PASS",name);}
t("login roles",()=>{assert.strictEqual(m.login("artist@example.com","demo1234").role,"Artist");assert.strictEqual(m.login("client@example.com","demo1234").role,"Client");assert.throws(()=>m.login("artist@example.com","wrong"));});
t("package filter + search",()=>{assert.strictEqual(m.listPackages("Bridal").length,3);assert.strictEqual(m.listPackages("","walima").length,1);});
t("quote with add-ons + 30% advance",()=>{const q=m.quote("royal-bridal",["extra-face"],2);assert.strictEqual(q.total,149000);assert.strictEqual(q.advanceDue,44700);assert.strictEqual(q.balance,104300);});
t("quote rejects unknown add-on",()=>assert.throws(()=>m.quote("walima-glow",["nope"])));
t("create bridal enquiry",()=>{const e=m.createEnquiry({client:"Fatima Noor",phone:"0301-5556677",eventType:"Barat",eventDate:"2027-04-10",venue:"Model Town, Lahore",packageId:"signature-bridal",addOnIds:["trial"]});assert.strictEqual(e.total,100000);assert.strictEqual(e.status,"quotation-sent");});
t("duplicate enquiry blocked",()=>assert.throws(()=>m.createEnquiry({client:"Fatima Noor",phone:"0301-5556677",eventType:"Barat",eventDate:"2027-04-10",venue:"Model Town, Lahore",packageId:"signature-bridal"}),/Duplicate/));
t("enquiry on blocked date rejected",()=>assert.throws(()=>m.createEnquiry({client:"Hira",phone:"0302-1112222",eventType:"Barat",eventDate:"2027-02-14",venue:"DHA, Lahore",packageId:"signature-bridal"}),/already blocked/));
t("quotation message has date, venue, advance",()=>{const e=m.enquiries.find(x=>x.client==="Fatima Noor");const msg=m.quotationMessage(e);assert.ok(msg.includes("2027-04-10")&&msg.includes("Model Town")&&msg.includes("30,000"));});
t("advance below 30% rejected",()=>{const e=m.enquiries.find(x=>x.client==="Fatima Noor");assert.throws(()=>m.payAdvance(e.id,10000),/at least/);});
t("advance payment blocks date",()=>{const e=m.enquiries.find(x=>x.client==="Fatima Noor");m.payAdvance(e.id,30000);assert.strictEqual(e.status,"date-blocked");assert.ok(m.isDateBlocked("2027-04-10"));});
t("confirmation message with balance",()=>{const e=m.enquiries.find(x=>x.client==="Fatima Noor");const msg=m.confirmationMessage(e);assert.ok(msg.includes("BLOCKED")&&msg.includes("70,000"));});
t("reminders 7d + 1d before event",()=>{const e=m.enquiries.find(x=>x.client==="Fatima Noor");const r=m.remindersFor(e);assert.strictEqual(r.length,2);assert.strictEqual(r[0].when,"2027-04-03");assert.strictEqual(r[1].when,"2027-04-09");});
t("follow-up for unpaid quotation",()=>{const f=m.followUps();assert.ok(f.some(x=>x.message.includes("Mahnoor Ali")));});
t("complete only date-blocked",()=>{assert.throws(()=>m.complete("MUA-2027-1002"));const e=m.enquiries.find(x=>x.client==="Fatima Noor");assert.strictEqual(m.complete(e.id).status,"completed");});
t("dashboard totals",()=>{const d=m.dashboard();assert.strictEqual(d.packages,6);assert.ok(d.advanceCollected>=44700+9300+30000);assert.ok(d.datesBlocked>=2);});
console.log(`\n${pass}/${pass} tests pass`);
