import assert from 'node:assert/strict';
import {cases} from '../js/detective-model.js';
import {evidenceEntries,toggleEvidenceMark} from '../js/detective-notebook.js';
for(const c of cases){const empty=evidenceEntries(c);assert.ok(empty.every(x=>!x.found&&x.name==='？？？'));const full=evidenceEntries(c,c.clues.map(x=>x.id));for(const x of full){assert.equal(x.text,c.clues.find(y=>y.id===x.id).text);assert.deepEqual(toggleEvidenceMark([],x.id,full),[x.id]);assert.deepEqual(toggleEvidenceMark([x.id],x.id,full),[]);assert.deepEqual(toggleEvidenceMark([],x.id,empty),[]);}}
console.log('30 case notebooks passed');
