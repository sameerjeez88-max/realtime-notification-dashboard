const test=require('node:test'); const assert=require('node:assert/strict');
const { sentimentLabel }=require('./index.js');
test('sentimentLabel worked example',()=>{ assert.equal(sentimentLabel(0.8),'positive'); });
