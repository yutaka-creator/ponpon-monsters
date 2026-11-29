import assert from 'node:assert/strict';import {createBattle,step} from '../js/battle-engine.js';import {createCPU} from '../js/battle-cpu.js';
let s=createBattle();step(s,[{attack:true},{}],.01);assert.equal(s.words[0].melee,true);assert.equal(s.words[0].v,0);for(let i=0;i<10;i++)step(s,[{},{}],.05);assert.equal(s.fighters[1].blush,0);assert.equal(s.words.length,0);
s=createBattle();s.fighters[0].x=550;step(s,[{attack:true},{}],.01);assert.equal(s.fighters[1].blush,10);for(let i=0;i<5;i++)step(s,[{},{}],.05);assert.equal(s.fighters[1].blush,10);
s=createBattle();s.fighters[0].x=550;s.fighters[1].guard=true;s.fighters[1].guardAge=1;step(s,[{attack:true},{guard:true}],.01);assert.equal(s.fighters[1].blush,2);
s=createBattle();assert.equal(createCPU(2,()=>.5)(s,.05).left,true);console.log('melee: 8 assertions passed');
