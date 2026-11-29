import assert from 'node:assert/strict';
import {create,step} from '../js/invader-physics.js';
import {activate,charge,specialTick} from '../js/invader-special.js';
const names=new Set();for(let id=0;id<10;id++){const s=create(id);names.add(s.special.name);assert.equal(activate(s),false);charge(s,120);assert.equal(s.gauge,100);assert.equal(activate(s),true);assert.equal(s.gauge,0);assert.equal(activate(s),false);for(let i=0;i<65;i++)step(s,.05,{},()=>.99);assert.equal(s.specialTime,0);}assert.equal(names.size,10);const s=create(6);s.hp=1;charge(s,100);activate(s);assert.equal(s.hp,2);const b=create(9);charge(b,100);activate(b);let hits=0;b.enemies=[{x:b.x,hp:10}];specialTick(b,.05,()=>hits++);assert.equal(hits,1);console.log('special OK');
