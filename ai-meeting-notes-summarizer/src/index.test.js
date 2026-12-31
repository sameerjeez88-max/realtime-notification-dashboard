const test=require('node:test'); const assert=require('node:assert/strict');
const { actionCount }=require('./index.js');
test('actionCount worked example',()=>{ assert.equal(actionCount(['Ali will send report','Lunch at 2','TODO: book room']),2); });
