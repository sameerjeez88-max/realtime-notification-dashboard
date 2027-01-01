const assert=require('assert');const {tenders,filterTenders,reminderLevel,summarise,pipelineStats}=require('./index');
assert.equal(filterTenders(tenders,{industry:'IT'}).length,1);
assert.equal(filterTenders(tenders,{location:'UAE'}).length,1);
assert.equal(reminderLevel(tenders[2]),'urgent');
assert.equal(summarise({scope:'Supply'}).scope,'Supply');
assert.equal(pipelineStats(tenders).total,3);
console.log('5/5 tests pass');
