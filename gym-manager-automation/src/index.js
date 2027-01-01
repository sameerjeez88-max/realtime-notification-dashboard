function daysUntil(date, now=new Date()){return Math.ceil((new Date(date)-now)/86400000)}
function expiryStatus(member, now=new Date()){const d=daysUntil(member.expiryDate,now); if(d<0)return"expired"; if(d<=7)return"expiring-soon"; return"active"}
function whatsappReminder(member, gym="Your Gym"){return `Assalam o Alaikum ${member.name}, your ${gym} membership expires on ${member.expiryDate}. Please renew to continue your workouts. Reply to this message for payment options.`}
function paymentSummary(payments){return payments.reduce((a,p)=>{a.total+=p.amount; a[p.status]=(a[p.status]||0)+p.amount; return a},{total:0})}
function dailyReport(members,payments,now=new Date()){return{date:now.toISOString().slice(0,10),totalMembers:members.length,active:members.filter(m=>expiryStatus(m,now)==="active").length,expiringSoon:members.filter(m=>expiryStatus(m,now)==="expiring-soon").length,expired:members.filter(m=>expiryStatus(m,now)==="expired").length,revenue:paymentSummary(payments).total}}
function login(email,password,users){const u=users.find(x=>x.email===email&&x.password===password); return u?{ok:true,role:u.role,name:u.name}:{ok:false,error:"Invalid credentials"}}
module.exports={daysUntil,expiryStatus,whatsappReminder,paymentSummary,dailyReport,login};
