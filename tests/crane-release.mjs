import assert from 'node:assert/strict';
import {releasePrize} from '../js/crane-release.js?v=115407';
const calls=[];const body={setLinvel:(...a)=>calls.push(a),setAngvel:(...a)=>calls.push(a)};
releasePrize(null);releasePrize({});assert.equal(calls.length,0);
releasePrize({userData:{body}});assert.deepEqual(calls,[[{x:0,y:0,z:0},true],[{x:0,y:0,z:0},true]]);
console.log('release momentum reset passed');
