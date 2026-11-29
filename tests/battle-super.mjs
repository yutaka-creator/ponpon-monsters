import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js';
import {SUPERS} from '../js/battle-super.js';
assert.equal(new Set(SUPERS.map(x=>x.name)).size,10);
for(let id=0;id<10;id++){const s=createBattle([id,9]);const [f,o]=s.fighters;f.x=300;o.x=350;f.blush=60;f.meter=100;step(s,[{down:true,special:true},{}],.01);assert.equal(s.superEvent.id,id);assert.equal(f.meter,0);assert.equal(o.blush,SUPERS[id].power);assert.equal(f.blush,60-SUPERS[id].heal);assert.equal(f.counterReady||0,SUPERS[id].counter);step(s,[{down:true,special:true},{}],.01);assert.equal(s.superEvent.serial,1);}
const s=createBattle();step(s,[{down:true,special:true},{}],.01);assert.equal(s.superEvent,undefined);console.log('super: 10 fighters passed');
