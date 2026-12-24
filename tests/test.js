const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const ctx={module:{exports:{}}};vm.createContext(ctx);vm.runInContext(src,ctx);
const E=ctx.module.exports;
assert.strictEqual(E.tokenize('The cat and the dog').join(','),'cat,dog');
assert.strictEqual(E.chunkText('',500,80).length,0);
assert.strictEqual(E.chunkText('short text',500,80).length,1);
const long='Sentence about refunds and shipping. '.repeat(60);
const chunks=E.chunkText(long,300,50);assert.ok(chunks.length>3);assert.ok(chunks.every(c=>c.length<=340));
const docs=[{title:'Refunds',text:'Refund within 30 days to the original payment method.'},
{title:'Shipping',text:'Express shipping arrives the next business day.'}];
const ix=E.buildIndex(docs,500,80);assert.strictEqual(ix.chunks.length,2);
const hits=E.search(ix,'refund payment',5);assert.ok(hits.length>=1);assert.strictEqual(hits[0].doc,'Refunds');assert.ok(hits[0].score>0);
assert.strictEqual(E.search(ix,'zzzzqqqq',5).length,0);
assert.strictEqual(E.search(ix,'',5).length,0);
assert.ok(!/https?:\/\/cdn|src="http/.test(html),'no CDN');
console.log('agent-memory-steroid: all tests passed');
