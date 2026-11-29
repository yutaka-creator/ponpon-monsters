import assert from 'node:assert/strict';
import {cases,combineEvidence,hasCombination} from '../js/detective-model.js';
assert.equal(cases.length,30);
for(const c of cases){assert.ok(hasCombination(c),c.id);const ids=c.clues.map(x=>x.id);let count=0;for(const a of ids)for(const b of ids){const r=combineEvidence(c,ids,a,b);assert.equal(r,combineEvidence(c,ids,b,a));if(r){count++;assert.equal(combineEvidence(c,[a],a,b),null);}if(a===b)assert.equal(r,null);}assert.equal(count,2,c.id);}
console.log('30 cases: valid pair, reverse order, missing evidence and duplicate checks passed');
