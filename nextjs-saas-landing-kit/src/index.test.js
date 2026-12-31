const test=require('node:test'); const assert=require('node:assert/strict');
const { annualPrice }=require('./index.js');
test('annualPrice worked example',()=>{ assert.equal(annualPrice(20,20),192); });
