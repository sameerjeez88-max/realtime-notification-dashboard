"use strict";
const test=require("node:test"); const assert=require("node:assert");
const {generateSeoPack,validateSchedule,replyTemplate,engagementRate,contentCalendar}=require("./index");
test("seo pack has titles, tags, thumbnail text",()=>{
  const p=generateSeoPack("woocommerce checkout speed");
  assert.equal(p.titles.length,3); assert.ok(p.tags.length>=3);
  assert.ok(p.thumbnailText.length>0); assert.ok(p.hashtags[0].startsWith("#"));
});
test("schedule validation catches past time and crowding",()=>{
  const now=new Date("2027-01-01T10:00:00Z");
  assert.equal(validateSchedule({title:"x",publishAt:"2027-01-01T09:00:00Z"},[],now).ok,false);
  const existing=[{publishAt:"2027-01-02T10:00:00Z"}];
  assert.equal(validateSchedule({title:"x",publishAt:"2027-01-02T11:00:00Z"},existing,now).ok,false);
  assert.equal(validateSchedule({title:"x",publishAt:"2027-01-02T15:00:00Z"},existing,now).ok,true);
});
test("reply templates and engagement rate",()=>{
  assert.match(replyTemplate("price",{name:"Ali",price:"Rs 4,000"}),/Ali/);
  assert.equal(engagementRate({likes:50,comments:10,shares:5,saves:5,reach:1000}),7);
  assert.equal(engagementRate({reach:0}),0);
});
test("content calendar rotates pillars",()=>{
  const c=contentCalendar("2027-01-04",["Tips","Case study"],4);
  assert.deepEqual(c.map(x=>x.pillar),["Tips","Case study","Tips","Case study"]);
});
