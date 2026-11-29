import assert from 'node:assert/strict';
import {cases,restoreInvestigation,verdict,followupList,challengeIndex,combineEvidence,albumEntries,seasonComplete,nextUnsolvedCase} from '../js/detective-model.js';
import {evidenceEntries} from '../js/detective-notebook.js';
const solved=new Set();
for(const c of cases){
 assert.equal(nextUnsolvedCase(id=>solved.has(id)),c);
 const seen=[]; const challenged=[];
 for(const x of [...c.suspects,...c.clues]){seen.push(x.id);assert.deepEqual(restoreInvestigation(c,JSON.parse(JSON.stringify({seen,challenged,mode:'clues'}))).seen,seen);}
 for(const [i,f] of followupList(c).entries()){assert.equal(challengeIndex(c,seen,f.person,f.proof),i);challenged.push(i);}
 assert.deepEqual(restoreInvestigation(c,{seen,challenged,mode:'guess'}).challenged,challenged);
 assert.equal(verdict(c,seen,c.culprit,c.proof,c.secondProof),'correct');
 assert(evidenceEntries(c,[]).every(x=>!x.found&&x.name==='？？？'));
 assert.equal(albumEntries(id=>solved.has(id)).find(x=>x.id===c.id).ending,undefined);
 assert(c.clues.some(a=>c.clues.some(b=>combineEvidence(c,seen,a.id,b.id))));
 solved.add(c.id);
}
assert(seasonComplete(id=>solved.has(id)));assert.equal(nextUnsolvedCase(id=>solved.has(id)),null);
console.log('30 case model integration checks passed');
