// CA Firm Automation — core logic (dummy data, no real client data)
const users=[
 {email:'partner@example.com',password:'demo123',name:'A. Sharma, FCA',role:'Partner'},
 {email:'staff@example.com',password:'demo123',name:'Priya Nair',role:'Article Assistant'},
 {email:'client@example.com',password:'demo123',name:'Rohan Mehta',role:'Client'}];
const clients=[
 {id:1,name:'Mehta Textiles Pvt Ltd',type:'Company',gstin:'27AAECM1234F1Z5',pan:'AAECM1234F',services:['GST','TDS','Audit']},
 {id:2,name:'Rohan Mehta',type:'Individual',gstin:null,pan:'BQPME4821K',services:['ITR']},
 {id:3,name:'GreenLeaf Foods LLP',type:'LLP',gstin:'29AAKFG7788P1Z2',pan:'AAKFG7788P',services:['GST','ITR','Bookkeeping']}];
// dueInDays relative to "today" so demo reminders always look alive
let compliance=[
 {id:1,clientId:1,kind:'GST',form:'GSTR-3B',period:'Dec 2026',dueInDays:3,status:'Documents Pending'},
 {id:2,clientId:1,kind:'TDS',form:'TDS Payment (Challan 281)',period:'Dec 2026',dueInDays:2,status:'Ready to File'},
 {id:3,clientId:3,kind:'GST',form:'GSTR-1',period:'Dec 2026',dueInDays:6,status:'In Progress'},
 {id:4,clientId:2,kind:'ITR',form:'ITR-2',period:'AY 2026-27',dueInDays:21,status:'Documents Pending'},
 {id:5,clientId:3,kind:'TDS',form:'Form 26Q',period:'Q3 FY 2026-27',dueInDays:26,status:'Not Started'},
 {id:6,clientId:1,kind:'ITR',form:'ITR-6 + Tax Audit 3CD',period:'AY 2026-27',dueInDays:45,status:'In Progress'}];
let leads=[
 {id:1,name:'Kavita Rao — Boutique Owner',service:'GST Registration + Returns',value:18000,stage:'New',source:'WhatsApp'},
 {id:2,name:'Dev Patel — Freelancer',service:'ITR Filing',value:5000,stage:'Contacted',source:'Instagram'},
 {id:3,name:'Sunrise Logistics',service:'Monthly Bookkeeping + TDS',value:60000,stage:'Proposal Sent',source:'Referral'},
 {id:4,name:'Anita Desai — Doctor',service:'ITR + Capital Gains',value:12000,stage:'Won',source:'Google'}];
let documents=[
 {id:1,clientId:1,name:'Dec sales register.xlsx',kind:'GST',status:'Received'},
 {id:2,clientId:1,name:'Purchase invoices (Dec).pdf',kind:'GST',status:'Missing'},
 {id:3,clientId:2,name:'Form 16 FY 2025-26.pdf',kind:'ITR',status:'Received'},
 {id:4,clientId:2,name:'Capital gains statement.pdf',kind:'ITR',status:'Missing'},
 {id:5,clientId:3,name:'Bank statement Dec.pdf',kind:'Bookkeeping',status:'Verified'}];
let invoices=[
 {id:1,clientId:1,number:'INV-2026-041',amount:25000,gst:4500,status:'Paid'},
 {id:2,clientId:3,number:'INV-2026-042',amount:15000,gst:2700,status:'Sent'},
 {id:3,clientId:2,number:'INV-2026-043',amount:5000,gst:900,status:'Overdue'}];
let chats=[
 {id:1,clientId:1,from:'client',text:'December sales data bhej diya hai, purchase invoices kal mil jayengi.',time:'10:12'},
 {id:2,clientId:1,from:'firm',text:'Received. GSTR-3B due in 3 days — purchase invoices milte hi file kar denge.',time:'10:15'},
 {id:3,clientId:2,from:'firm',text:'ITR ke liye capital gains statement pending hai, please upload kar dijiye.',time:'11:02'}];
const stages=['New','Contacted','Proposal Sent','Won','Lost'];
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);return u?{ok:true,user:{name:u.name,role:u.role}}:{ok:false,error:'Invalid email or password'};}
function urgency(d){return d<0?'Overdue':d<=3?'Urgent':d<=7?'Due Soon':'Upcoming';}
function complianceList(kind){return compliance.filter(c=>!kind||c.kind===kind).map(c=>({...c,client:clients.find(x=>x.id===c.clientId).name,urgency:urgency(c.dueInDays)})).sort((a,b)=>a.dueInDays-b.dueInDays);}
function reminders(){return complianceList().filter(c=>c.dueInDays<=7&&c.status!=='Filed').map(c=>({to:c.client,channel:'WhatsApp',message:`Reminder: ${c.form} (${c.period}) due in ${c.dueInDays} day(s). Status: ${c.status}. Please share pending documents.`}));}
function markFiled(id){const c=compliance.find(x=>x.id===id);if(!c)return{ok:false,error:'Not found'};if(c.status==='Filed')return{ok:false,error:'Already filed'};c.status='Filed';c.arn='ARN'+String(100000+c.id);return{ok:true,arn:c.arn};}
function moveLead(id,stage){if(!stages.includes(stage))return{ok:false,error:'Invalid stage'};const l=leads.find(x=>x.id===id);if(!l)return{ok:false,error:'Lead not found'};l.stage=stage;return{ok:true,lead:l};}
function addLead(name,service,value,source){if(leads.some(l=>l.name.toLowerCase()===name.toLowerCase()))return{ok:false,error:'Duplicate lead'};const l={id:leads.length+1,name,service,value,stage:'New',source:source||'WhatsApp'};leads.push(l);return{ok:true,lead:l};}
function pipelineValue(){return leads.filter(l=>l.stage!=='Lost').reduce((s,l)=>s+l.value,0);}
function missingDocuments(clientId){return documents.filter(d=>d.status==='Missing'&&(!clientId||d.clientId===clientId));}
function uploadDocument(clientId,name,kind){const d={id:documents.length+1,clientId,name,kind:kind||'General',status:'Received'};documents.push(d);return{ok:true,document:d};}
function invoiceTotal(inv){return inv.amount+inv.gst;}
function createInvoice(clientId,amount){const inv={id:invoices.length+1,clientId,number:'INV-2026-'+String(40+invoices.length+1).padStart(3,'0'),amount,gst:Math.round(amount*0.18),status:'Sent'};invoices.push(inv);return{ok:true,invoice:inv,total:invoiceTotal(inv)};}
function payInvoice(id){const i=invoices.find(x=>x.id===id);if(!i)return{ok:false,error:'Not found'};if(i.status==='Paid')return{ok:false,error:'Already paid'};i.status='Paid';return{ok:true,invoice:i};}
function sendChat(clientId,text,from){if(!text.trim())return{ok:false,error:'Empty message'};const m={id:chats.length+1,clientId,from:from||'firm',text,time:'Now'};chats.push(m);return{ok:true,message:m};}
function dashboard(){return{clients:clients.length,urgent:complianceList().filter(c=>c.urgency==='Urgent'&&c.status!=='Filed').length,dueThisWeek:complianceList().filter(c=>c.dueInDays<=7&&c.status!=='Filed').length,missingDocs:missingDocuments().length,pipeline:pipelineValue(),outstanding:invoices.filter(i=>i.status!=='Paid').reduce((s,i)=>s+invoiceTotal(i),0),collected:invoices.filter(i=>i.status==='Paid').reduce((s,i)=>s+invoiceTotal(i),0)};}
module.exports={users,clients,compliance,leads,documents,invoices,chats,stages,login,urgency,complianceList,reminders,markFiled,moveLead,addLead,pipelineValue,missingDocuments,uploadDocument,invoiceTotal,createInvoice,payInvoice,sendChat,dashboard};
