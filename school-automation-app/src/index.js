const students=[
 {id:1,name:'Sam Marin',class:'10th',section:'A',roll:12,presentDays:23,totalDays:28,result:83.33,guardian:'Mr. Marin',phone:'+92 300 0000001'},
 {id:2,name:'Christopher Lee',class:'10th',section:'A',roll:5,presentDays:26,totalDays:28,result:91.2,guardian:'Mrs. Lee',phone:'+92 300 0000002'},
 {id:3,name:'John Doe',class:'9th',section:'B',roll:18,presentDays:20,totalDays:28,result:74.6,guardian:'Mr. Doe',phone:'+92 300 0000003'},
 {id:4,name:'Ayesha Khan',class:'10th',section:'A',roll:2,presentDays:27,totalDays:28,result:95.8,guardian:'Mrs. Khan',phone:'+92 300 0000004'},
 {id:5,name:'Akshay Tyagi',class:'8th',section:'C',roll:9,presentDays:24,totalDays:28,result:85.0,guardian:'Mr. Tyagi',phone:'+92 300 0000005'},
];
const homework=[{id:1,subject:'Mathematics',title:'Algebra worksheet 4.2',due:'Tomorrow',class:'10th'},{id:2,subject:'English',title:'Essay: My School',due:'Friday',class:'10th'},{id:3,subject:'Science',title:'Chapter 6 notes',due:'Monday',class:'9th'}];
const exams=[{id:1,subject:'Mathematics',date:'2027-01-10',type:'Mid Term'},{id:2,subject:'English',date:'2027-01-12',type:'Mid Term'}];
const enquiries=[];
function login(role,email){if(!['teacher','parent','admin','student'].includes(role))throw new Error('Invalid role');if(!email||!email.includes('@'))throw new Error('Invalid email');return{ok:true,role,email,token:'demo-token'};}
function attendancePercent(s){return Math.round(s.presentDays/s.totalDays*1000)/10;}
function markAttendance(id,present){const s=students.find(x=>x.id===id);if(!s)throw new Error('Student not found');s.totalDays++;if(present)s.presentDays++;return{student:s.name,percent:attendancePercent(s),notification:present?null:`Absent alert sent to ${s.guardian}` };}
function classResults(cls){const list=students.filter(s=>s.class===cls);const avg=list.reduce((a,s)=>a+s.result,0)/list.length;return{count:list.length,average:Math.round(avg*100)/100,topper:list.sort((a,b)=>b.result-a.result)[0].name};}
function notificationsFor(id){const s=students.find(x=>x.id===id);return[`Attendance: ${s.presentDays}/${s.totalDays} days present (${attendancePercent(s)}%)`,`Result: ${s.result}% average`,`Homework due: ${homework.filter(h=>h.class===s.class).length} tasks`];}
function homeworkReminder(cls){return homework.filter(h=>h.class===cls).map(h=>`Homework reminder: ${h.subject} - ${h.title} (due ${h.due})`);}
function examReminders(daysBefore=2){return exams.map(e=>`Exam reminder (${daysBefore} days before): ${e.subject} ${e.type} on ${e.date}`);}
function addEnquiry(name,phone,cls){if(!name||!phone)throw new Error('Name and phone required');const e={id:enquiries.length+1,name,phone,class:cls,status:'New'};enquiries.push(e);return e;}
function dashboard(){return{students:students.length,presentToday:students.filter(s=>attendancePercent(s)>=80).length,averageResult:Math.round(students.reduce((a,s)=>a+s.result,0)/students.length*100)/100,homeworkDue:homework.length,upcomingExams:exams.length,enquiries:enquiries.length};}
module.exports={students,homework,exams,login,attendancePercent,markAttendance,classResults,notificationsFor,homeworkReminder,examReminders,addEnquiry,dashboard};
