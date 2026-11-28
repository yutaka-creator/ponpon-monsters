import assert from 'node:assert/strict';
import {STAGES,stageFor,paintStage} from '../js/battle-stages.js';
assert.equal(STAGES.length,8);assert.equal(new Set(STAGES.map(s=>s[0])).size,8);
for(const [id] of STAGES)assert.equal(stageFor('free',id),id);
assert.equal(stageFor('free','bad'),'forest');assert.equal(stageFor('training','space'),'dojo');
for(let i=0;i<10;i++)assert.equal(stageFor('arcade','bad',i),STAGES[i%8][0]);
const c=new Proxy({}, {get:()=>()=>{},set:()=>true});for(const [id] of STAGES)paintStage(c,id);
console.log('stage selection and drawing smoke test passed');
