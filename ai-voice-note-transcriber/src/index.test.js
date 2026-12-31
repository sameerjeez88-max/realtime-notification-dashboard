const test=require('node:test'); const assert=require('node:assert/strict');
const { chunkCount }=require('./index.js');
test('chunkCount worked example',()=>{ assert.equal(chunkCount(95,30),4); });
