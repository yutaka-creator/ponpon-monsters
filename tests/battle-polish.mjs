import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js?v=115700';
import {createCPU} from '../js/battle-cpu.js?v=115700';
let s=createBattle();s.fighters[0].x=550;s.fighters[1].blush=95;step(s,[{throw:true},{}],.01);for(let k=0;k<5;k++)step(s,[{},{}],.05);assert.equal(s.finish.kind,'throw');
s=createBattle();s.fighters[1].blush=99;s.fighters[1].guard=true;s.fighters[1].guardAge=1;s.words=[{owner:0,x:610,y:40,v:0,beam:true}];step(s,[{},{guard:true}],.01);assert.equal(s.finish.kind,'special');
s=createBattle();s.words=[{owner:0,x:580,y:40,v:420,delay:.3}];assert.equal(createCPU(4,()=>0)(s,.01).guard,undefined);
for(let a=0;a<10;a++)for(let b=0;b<10;b++){s=createBattle([a,b]);const cpu=[createCPU(1,()=>.5),createCPU(1,()=>.5)];for(let i=0;i<1201&&s.winner===null;i++){const reversed={...s,fighters:[s.fighters[1],s.fighters[0]],words:s.words.map(w=>({...w,owner:1-w.owner}))};step(s,[cpu[0](reversed,.05),cpu[1](s,.05)],.05);}assert.notEqual(s.winner,null);assert(s.fighters.every(f=>Number.isFinite(f.blush)&&f.blush>=0&&f.blush<=100));}
console.log('battle polish: 100 matchups and 3 regressions passed');
