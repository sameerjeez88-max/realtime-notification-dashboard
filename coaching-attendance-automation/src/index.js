// Coaching Attendance Automation App — working logic with dummy data (demo examples only).
const batches=[
 {id:'B1',name:'Class 10 — Maths',subject:'Mathematics',teacher:'Sir Ahmed',time:'16:00',days:['Mon','Wed','Fri'],room:'Room 1'},
 {id:'B2',name:'Class 12 — Physics',subject:'Physics',teacher:'Miss Sara',time:'17:30',days:['Tue','Thu','Sat'],room:'Room 2'},
 {id:'B3',name:'MDCAT — Biology',subject:'Biology',teacher:'Dr. Khan',time:'18:00',days:['Mon','Tue','Wed','Thu'],room:'Hall A'},
];
const students=[
 {id:'S1',name:'Ali Raza',batchId:'B1',parent:'Mr. Raza',parentPhone:'+92 300 1111111',roll:'10-01'},
 {id:'S2',name:'Fatima Noor',batchId:'B1',parent:'Mrs. Noor',parentPhone:'+92 300 2222222',roll:'10-02'},
 {id:'S3',name:'Bilal Ahmed',batchId:'B1',parent:'Mr. Ahmed',parentPhone:'+92 300 3333333',roll:'10-03'},
 {id:'S4',name:'Ayesha Khan',batchId:'B2',parent:'Mr. Khan',parentPhone:'+92 300 4444444',roll:'12-01'},
 {id:'S5',name:'Usman Tariq',batchId:'B2',parent:'Mr. Tariq',parentPhone:'+92 300 5555555',roll:'12-02'},
 {id:'S6',name:'Zainab Ali',batchId:'B3',parent:'Mrs. Ali',parentPhone:'+92 300 6666666',roll:'MD-01'},
 {id:'S7',name:'Hamza Sheikh',batchId:'B3',parent:'Mr. Sheikh',parentPhone:'+92 300 7777777',roll:'MD-02'},
 {id:'S8',name:'Maryam Aslam',batchId:'B3',parent:'Mr. Aslam',parentPhone:'+92 300 8888888',roll:'MD-03'},
];
const users=[
 {email:'admin@demo.coaching',password:'demo1234',role:'Admin',name:'Academy Admin'},
 {email:'teacher@demo.coaching',password:'demo1234',role:'Teacher',name:'Sir Ahmed'},
 {email:'parent@demo.coaching',password:'demo1234',role:'Parent',name:'Mr. Raza'},
];
// status: Present | Late | Absent | Leave ; method: QR | Biometric | Manual | Auto-detected
let attendance=[
 {id:'ATT-1001',studentId:'S1',batchId:'B1',date:'2027-01-02',status:'Present',method:'QR',checkIn:'15:58',alertSent:false},
 {id:'ATT-1002',studentId:'S2',batchId:'B1',date:'2027-01-02',status:'Late',method:'QR',checkIn:'16:14',alertSent:true},
 {id:'ATT-1003',studentId:'S3',batchId:'B1',date:'2027-01-02',status:'Absent',method:'Auto-detected',checkIn:null,alertSent:true},
 {id:'ATT-1004',studentId:'S4',batchId:'B2',date:'2027-01-02',status:'Present',method:'Biometric',checkIn:'17:27',alertSent:false},
 {id:'ATT-1005',studentId:'S5',batchId:'B2',date:'2027-01-02',status:'Leave',method:'Manual',checkIn:null,alertSent:true},
 {id:'ATT-1006',studentId:'S6',batchId:'B3',date:'2027-01-02',status:'Present',method:'QR',checkIn:'17:55',alertSent:false},
 {id:'ATT-1007',studentId:'S7',batchId:'B3',date:'2027-01-02',status:'Late',method:'Manual',checkIn:'18:19',alertSent:true},
 {id:'ATT-1008',studentId:'S8',batchId:'B3',date:'2027-01-02',status:'Present',method:'QR',checkIn:'17:59',alertSent:false},
 {id:'ATT-1009',studentId:'S2',batchId:'B1',date:'2026-12-30',status:'Late',method:'QR',checkIn:'16:11',alertSent:true},
 {id:'ATT-1010',studentId:'S2',batchId:'B1',date:'2026-12-28',status:'Late',method:'QR',checkIn:'16:09',alertSent:true},
 {id:'ATT-1011',studentId:'S3',batchId:'B1',date:'2026-12-30',status:'Absent',method:'Auto-detected',checkIn:null,alertSent:true},
];
let leaves=[
 {id:'LV-501',studentId:'S5',from:'2027-01-02',to:'2027-01-03',reason:'Family function',status:'Approved'},
 {id:'LV-502',studentId:'S6',from:'2027-01-05',to:'2027-01-05',reason:'Doctor appointment',status:'Pending'},
];
const LATE_GRACE_MIN=10, ABSENT_GRACE_MIN=20, LATE_WARNING_AT=3;
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);if(!u)throw new Error('Invalid credentials');return{role:u.role,name:u.name};}
function toMin(t){const[a,b]=t.split(':').map(Number);return a*60+b;}
function batchStudents(batchId){if(!batches.find(b=>b.id===batchId))throw new Error('Batch not found');return students.filter(s=>s.batchId===batchId);}
function searchStudents(q=''){q=q.toLowerCase();return students.filter(s=>s.name.toLowerCase().includes(q)||s.roll.toLowerCase().includes(q));}
function markAttendance({studentId,date,checkIn,method='QR'}){const st=students.find(s=>s.id===studentId);if(!st)throw new Error('Student not found');if(attendance.find(a=>a.studentId===studentId&&a.date===date))throw new Error('Attendance already marked for this date');const batch=batches.find(b=>b.id===st.batchId);const lateBy=toMin(checkIn)-toMin(batch.time);const status=lateBy>LATE_GRACE_MIN?'Late':'Present';const rec={id:'ATT-'+(1012+attendance.length-11),studentId,batchId:st.batchId,date,status,method,checkIn,alertSent:status==='Late'};attendance.push(rec);return{...rec,lateBy:Math.max(0,lateBy),student:st.name};}
// Absent detection: class started + grace passed and no check-in / no approved leave => Absent + parent alert queued
function detectAbsentees(batchId,date,nowTime){const batch=batches.find(b=>b.id===batchId);if(!batch)throw new Error('Batch not found');if(toMin(nowTime)<toMin(batch.time)+ABSENT_GRACE_MIN)return{ready:false,reason:`Absent detection runs ${ABSENT_GRACE_MIN} min after class start (${batch.time})`,absentees:[]};const absentees=[];for(const st of batchStudents(batchId)){if(attendance.find(a=>a.studentId===st.id&&a.date===date))continue;const onLeave=leaves.find(l=>l.studentId===st.id&&l.status==='Approved'&&date>=l.from&&date<=l.to);const rec={id:'ATT-'+(1012+attendance.length-11),studentId:st.id,batchId,date,status:onLeave?'Leave':'Absent',method:'Auto-detected',checkIn:null,alertSent:true};attendance.push(rec);absentees.push({...rec,student:st.name,parentPhone:st.parentPhone});}return{ready:true,absentees};}
function parentAlert(attId){const a=attendance.find(x=>x.id===attId);if(!a)throw new Error('Record not found');const st=students.find(s=>s.id===a.studentId);const batch=batches.find(b=>b.id===a.batchId);const msgs={Absent:`Assalam-o-Alaikum ${st.parent}, ${st.name} was marked ABSENT in ${batch.name} today (${a.date}, class ${batch.time}). Please confirm the reason or apply for leave. — Academy Office`,Late:`Assalam-o-Alaikum ${st.parent}, ${st.name} arrived LATE at ${a.checkIn} for ${batch.name} today (${a.date}, class ${batch.time}). Please ensure on-time arrival. — Academy Office`,Present:`${st.name} checked in at ${a.checkIn} for ${batch.name} (${a.date}).`,Leave:`${st.name} is on approved leave for ${batch.name} on ${a.date}.`};return{to:st.parentPhone,channel:'WhatsApp',message:msgs[a.status]};}
function applyLeave({studentId,from,to,reason}){if(!students.find(s=>s.id===studentId))throw new Error('Student not found');if(!from||!to||to<from)throw new Error('Valid leave dates are required');if(leaves.find(l=>l.studentId===studentId&&l.status!=='Rejected'&&from<=l.to&&to>=l.from))throw new Error('Leave already applied for these dates');const lv={id:'LV-'+(503+leaves.length-2),studentId,from,to,reason:reason||'',status:'Pending'};leaves.push(lv);return lv;}
function decideLeave(id,approve=true){const lv=leaves.find(l=>l.id===id);if(!lv)throw new Error('Leave not found');if(lv.status!=='Pending')throw new Error('Leave already decided');lv.status=approve?'Approved':'Rejected';return lv;}
function lateCount(studentId){return attendance.filter(a=>a.studentId===studentId&&a.status==='Late').length;}
function lateFollowUps(){return students.map(s=>({student:s.name,studentId:s.id,parentPhone:s.parentPhone,lateCount:lateCount(s.id)})).filter(x=>x.lateCount>=LATE_WARNING_AT).map(x=>({...x,message:`${x.student} has been late ${x.lateCount} times. Please meet the academy office / ensure on-time arrival.`}));}
function studentReport(studentId){const recs=attendance.filter(a=>a.studentId===studentId);const present=recs.filter(a=>a.status==='Present').length,late=recs.filter(a=>a.status==='Late').length,absent=recs.filter(a=>a.status==='Absent').length,leave=recs.filter(a=>a.status==='Leave').length;const total=recs.length;return{studentId,total,present,late,absent,leave,percentage:total?Math.round(((present+late)/total)*100):0};}
function dashboard(date='2027-01-02'){const day=attendance.filter(a=>a.date===date);return{date,batches:batches.length,students:students.length,present:day.filter(a=>a.status==='Present').length,late:day.filter(a=>a.status==='Late').length,absent:day.filter(a=>a.status==='Absent').length,onLeave:day.filter(a=>a.status==='Leave').length,alertsSent:day.filter(a=>a.alertSent).length,pendingLeaves:leaves.filter(l=>l.status==='Pending').length};}
module.exports={batches,students,users,attendance,leaves,LATE_GRACE_MIN,ABSENT_GRACE_MIN,login,batchStudents,searchStudents,markAttendance,detectAbsentees,parentAlert,applyLeave,decideLeave,lateCount,lateFollowUps,studentReport,dashboard};
