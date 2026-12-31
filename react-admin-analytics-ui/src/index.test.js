const test=require('node:test'); const assert=require('node:assert/strict');
const { growthRate }=require('./index.js');
test('growthRate worked example',()=>{ assert.equal(growthRate(120,100),20); });
