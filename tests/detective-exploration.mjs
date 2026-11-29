import assert from 'node:assert/strict';
import {cases,sceneSetting} from '../js/detective-model.js';
import {exploration} from '../js/detective-scene.js';
assert.equal(cases.length,30);
for(const c of cases){const a=exploration(c,sceneSetting(c));assert.equal(a.length,c.clues.length);assert.equal(new Set(a.map(x=>x.id)).size,a.length);assert.ok(a.every(x=>!x.found&&x.x>0&&x.x<100&&x.y>0&&x.y<100));assert.ok(exploration(c,sceneSetting(c),c.clues.map(x=>x.id)).every(x=>x.found));}
console.log('30 scenes passed');
