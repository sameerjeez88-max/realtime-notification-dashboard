"use strict";
// Instagram Automation Toolkit — compliant planning helpers (official API / manual approval workflows).
function titleCase(s){return s.trim().replace(/\s+/g," ").split(" ").map(w=>w?w[0].toUpperCase()+w.slice(1):w).join(" ");}
function slugWords(topic){return topic.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2);}
function generateSeoPack(topic){
  const t=titleCase(topic||""); const words=slugWords(topic||"");
  if(!t) throw new Error("topic is required");
  return {
    titles:[`${t} — Complete Guide`,`${t}: 5 Things Nobody Tells You`,`How to Do ${t} (Step by Step)`],
    description:`${t} explained simply. In this post/video we cover the key steps, common mistakes and practical tips.\n\nQuestions? Comment below and we will reply personally.`,
    tags:[...new Set([words.join(" "),...words,"tutorial","tips","guide"])].slice(0,15),
    hashtags:words.slice(0,5).map(w=>"#"+w).concat(["#tips","#learnontiktok".replace("tiktok","social")]).slice(0,8),
    thumbnailText:words.slice(0,3).join(" ").toUpperCase()||"WATCH THIS",
  };
}
function validateSchedule(item, existing=[], now=new Date()){
  const errors=[]; const at=new Date(item.publishAt);
  if(!item.title||!item.title.trim()) errors.push("title is required");
  if(isNaN(at)) errors.push("publishAt must be a valid date");
  else if(at<=now) errors.push("publishAt must be in the future");
  const sameDay=existing.filter(e=>new Date(e.publishAt).toDateString()===at.toDateString());
  if(sameDay.length>=3) errors.push("daily limit reached (max 3 planned posts/day)");
  if(sameDay.some(e=>Math.abs(new Date(e.publishAt)-at)<2*3600*1000)) errors.push("keep at least 2 hours between posts");
  return {ok:errors.length===0,errors};
}
function replyTemplate(kind, vars={}){
  const name=vars.name||"there", price=vars.price||"—", link=vars.link||"";
  const map={
    price:`Hi ${name}! Price is ${price}. ${link?("Details: "+link):"Reply here and we will share full details."}`,
    delivery:`Hi ${name}! Delivery usually takes 2-3 working days. Cash on Delivery is available.`,
    thanks:`Thank you ${name}! Glad it helped — follow for more practical tips.`,
    booking:`Hi ${name}! Share your project details and preferred time, and we will confirm your slot.`,
  };
  if(!map[kind]) throw new Error("unknown template: "+kind);
  return map[kind];
}
function engagementRate({likes=0,comments=0,shares=0,saves=0,reach=0}={}){
  if(!reach) return 0;
  return Math.round(((likes+comments+shares+saves)/reach)*10000)/100;
}
function contentCalendar(startDate, pillars, days=7){
  if(!pillars||!pillars.length) throw new Error("at least one content pillar is required");
  return Array.from({length:days},(_,i)=>{
    const d=new Date(startDate); d.setDate(d.getDate()+i);
    return {date:d.toISOString().slice(0,10),pillar:pillars[i%pillars.length],status:"planned"};
  });
}
module.exports={generateSeoPack,validateSchedule,replyTemplate,engagementRate,contentCalendar};
