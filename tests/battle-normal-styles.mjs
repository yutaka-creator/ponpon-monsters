import assert from 'node:assert/strict';
import {ROSTER,TACTICS} from '../js/battle-roster.js';
import {createBattle,step} from '../js/battle-engine.js';
assert.equal(new Set(ROSTER.map(p=>[p.normalRange,p.normalCooldown,p.normalMeter].join())).size,10);
for(const p of ROSTER){for(const offset of [-1,1]){const s=createBattle([p.id,9]);s.fighters[0].x=610-p.normalRange-offset;step(s,[{attack:true},{}],.01);assert.equal(s.fighters[1].blush,offset<0?p.power:0);assert.equal(s.fighters[0].cool,p.normalCooldown+(offset>0?.12*TACTICS[p.id].whiff:0));assert.equal(s.fighters[0].meter,p.normalMeter);assert.equal(s.words[0].text,p.normalName);assert.equal(s.words[0].v,0);}}
console.log('normal styles: 101 assertions passed');
