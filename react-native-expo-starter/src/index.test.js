const test=require('node:test'); const assert=require('node:assert/strict');
const { isValidEmail }=require('./index.js');
test('isValidEmail worked example',()=>{ assert.equal(isValidEmail('a@b.com'),true); });
