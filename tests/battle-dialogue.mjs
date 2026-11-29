import assert from 'node:assert/strict';
import {dialogue,resultLines} from '../js/battle-dialogue.js?v=115407';
for(let a=0;a<10;a++){assert.equal(dialogue(a).length,3);assert(dialogue(a).every(Boolean));for(let b=0;b<10;b++){for(const w of [0,1,'draw'])assert.deepEqual(resultLines([a,b],w),[dialogue(a)[w===0?1:2],dialogue(b)[w===1?1:2]]);}}
console.log('10 characters, 300 result combinations passed');
