const tenders=[
{id:1,title:'Hospital Equipment Supply',industry:'Healthcare',category:'Supply',location:'Dubai, UAE',value:250000,deadlineDays:5,source:'Portal A'},
{id:2,title:'School Building Construction',industry:'Construction',category:'Works',location:'Riyadh, KSA',value:1800000,deadlineDays:12,source:'Portal B'},
{id:3,title:'IT Support Services',industry:'IT',category:'Services',location:'London, UK',value:90000,deadlineDays:3,source:'Portal C'}];
function filterTenders(list,f={}){return list.filter(t=>(!f.industry||t.industry===f.industry)&&(!f.category||t.category===f.category)&&(!f.location||t.location.includes(f.location))&&(!f.maxDays||t.deadlineDays<=f.maxDays));}
function reminderLevel(t){return t.deadlineDays<=3?'urgent':t.deadlineDays<=7?'soon':'normal';}
function summarise(doc){return {scope:doc.scope||'See document',eligibility:doc.eligibility||'Check criteria',documents:doc.documents||[],risk:doc.risk||'Review terms'};}
function pipelineStats(list){return {total:list.length,urgent:list.filter(t=>reminderLevel(t)==='urgent').length,value:list.reduce((a,t)=>a+t.value,0)};}
module.exports={tenders,filterTenders,reminderLevel,summarise,pipelineStats};
