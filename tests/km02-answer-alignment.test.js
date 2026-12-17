import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const variants=JSON.parse(readFileSync(new URL('../public/km02-variants.json',import.meta.url),'utf8'));
const keys=JSON.parse(readFileSync(new URL('../public/answer-key.json',import.meta.url),'utf8'));
const keyMap=new Map(keys.map(k=>[k.id,k]));
test('every scored KM02 option matches its verified answer key',()=>{
 for(const v of variants) for(const q of v.questions){
  const key=keyMap.get(q.sourceId);
  if(q.status==='verified'){
   assert.ok(q.correct,`missing correct letter for source ${q.sourceId}`);
   const text=q.options.find(o=>o.letter===q.correct)?.text;
   assert.ok(key.accepted.includes(text),`wrong key for source ${q.sourceId}: ${text}`);
  } else assert.equal(q.correct,null,`unverified source ${q.sourceId} must not be scored`);
 }
});
