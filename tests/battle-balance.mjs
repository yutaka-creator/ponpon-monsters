import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js';
import {createCPU} from '../js/battle-cpu.js';
for(let i=0;i<10;i++)for(let j=0;j<10;j++){
 const s=createBattle([i,j]);const a=createCPU(3),b=createCPU(3);for(let k=0;k<1200&&s.winner===null;k++){const x=a(s,.05),y=b({...s,fighters:[...s.fighters].reverse()},.05);step(s,[y,x],.05);for(const f of s.fighters){assert(Number.isFinite(f.x)&&Number.isFinite(f.y)&&Number.isFinite(f.blush));assert(f.x>=35&&f.x<=765&&f.blush>=0&&f.blush<=100&&f.guardHP>=0&&f.guardHP<=100);}}}
for(const id of [5,9]){const s=createBattle([id,9]);const [a,b]=s.fighters;a.x=350;b.x=400;b.knock=100;b.y=10;b.vy=100;a.meter=100;step(s,[{throw:true},{}],.01);assert.equal(s.pendingThrows.length,0);a.cool=0;step(s,[{special:true,down:true},{}],.01);assert.equal(b.blush,0);}
console.log('100 matchup simulations and knockback protection passed');
