import assert from 'node:assert/strict';
import {createCPU,CPU_STYLES} from '../js/battle-cpu.js';
import {createBattle,step} from '../js/battle-engine.js';
assert.equal(new Set(CPU_STYLES.map(JSON.stringify)).size,10);
function state(id,d=60){const s=createBattle([9,id]);s.fighters[0].x=610-d;return s;}
let s=state(5);assert.equal(createCPU(4,()=>0)(s,.05).throw,true);
s=state(8);s.fighters[1].meter=100;s.fighters[1].blush=50;let a=createCPU(4,()=>0)(s,.05);assert(a.down&&a.special);step(s,[{},a],.05);assert.equal(s.fighters[1].blush,5);
s=state(6);s.fighters[1].meter=100;s.fighters[0].cool=.2;a=createCPU(4,()=>0)(s,.05);assert(a.down&&a.special);step(s,[{},a],.05);assert.equal(s.fighters[1].counterReady,4);
s=state(3);assert.equal(createCPU(4,()=>0)(s,.05).down,true);
s=state(2,300);s.fighters[1].meter=100;a=createCPU(4,()=>0)(s,.05);assert(a.down&&a.special);
for(let id=0;id<10;id++)for(let level=0;level<5;level++){s=state(id,420);const cpu=createCPU(level,()=>.37);for(let i=0;i<1201&&s.winner===null;i++)step(s,[{right:true,attack:true},cpu(s,.05)],.05);assert.notEqual(s.winner,null);assert(s.fighters.every(f=>Number.isFinite(f.blush)));}
console.log('CPU styles: 10 profiles, specialist actions and 50 simulations passed');
