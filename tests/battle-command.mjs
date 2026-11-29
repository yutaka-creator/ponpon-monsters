import assert from 'node:assert/strict';
import {command} from '../js/battle-command.js';
import {createBattle,step} from '../js/battle-engine.js';
for(const face of [1,-1]){const f={face,y:0};const forward=face===1?{right:true}:{left:true};assert.equal(command(f,{down:true},.01).normal,'low');command(f,{down:true,...forward},.01);assert.equal(command(f,forward,.01).boost,true);for(let i=0;i<14;i++)command(f,forward,.05);assert.equal(command(f,forward,.01).boost,false);assert.equal(command(f,{jump:true},.01).normal,'air');}
const s=createBattle();s.fighters[0].x=300;s.fighters[1].x=420;step(s,[{right:true,attack:true},{}],.01);assert.ok(s.fighters[1].blush>0);assert.equal(s.words[0].melee,true);console.log('command tests passed');
