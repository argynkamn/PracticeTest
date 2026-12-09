import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const questions=JSON.parse(readFileSync(new URL('../public/questions.json',import.meta.url),'utf8'));
const keys=JSON.parse(readFileSync(new URL('../public/answer-key.json',import.meta.url),'utf8'));
const options=JSON.parse(readFileSync(new URL('../public/choice-options.json',import.meta.url),'utf8'));
const keyMap=new Map(keys.map(x=>[x.id,x]));
test('every question has four distinct generated A-D options',()=>{
 assert.equal(options.length,questions.length);
 assert.deepEqual(options.map(x=>x.id).sort((a,b)=>a-b),questions.map(x=>x.id).sort((a,b)=>a-b));
 for(const item of options){assert.equal(item.choices.length,4,`question ${item.id}`);assert.equal(new Set(item.choices.map(x=>x.trim().toLocaleLowerCase())).size,4,`question ${item.id}`)}
});
test('only verified answer keys are automatically scored in choice mode',()=>{
 for(const item of options){const key=keyMap.get(item.id);if(key.status==='verified'){assert.ok(Number.isInteger(item.correctIndex),`verified question ${item.id}`);assert.ok(key.accepted.includes(item.choices[item.correctIndex]),`correct option mismatch ${item.id}`)}else assert.equal(item.correctIndex,null,`unverified question ${item.id} must not be scored`)}
});
test('immutable-type question is scored from the generated A-D choices',()=>{
 const item=options.find(x=>x.id===2);const key=keyMap.get(2);assert.equal(item.correctIndex,3);assert.equal(item.choices[item.correctIndex],'tuple');assert.equal(key.status,'verified');assert.ok(key.accepted.includes('tuple'));
});
test('only genuinely ambiguous generated questions remain ungraded',()=>{
 const pending=options.filter(x=>x.scoringStatus!=='verified').map(x=>x.id).sort((a,b)=>a-b);assert.deepEqual(pending,[168,247]);
});
