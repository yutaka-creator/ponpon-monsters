import assert from 'node:assert/strict';
import {cases} from '../js/detective-model.js';
import {smallTalk,availableEvidence,neutralReaction,interviewProgress} from '../js/detective-interview.js';
for(const c of cases){assert.equal(availableEvidence(c,[]).length,0);assert.equal(availableEvidence(c,c.clues.map(x=>x.id)).length,c.clues.length);for(const p of c.suspects){assert.ok(smallTalk(p));assert.ok(neutralReaction(p).includes(p.name));assert.equal(interviewProgress(c,[p.id]).filter(x=>x.heard).length,1);}}
console.log('30 cases interview helpers OK');
