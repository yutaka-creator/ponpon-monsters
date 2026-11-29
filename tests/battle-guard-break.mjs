import assert from 'node:assert/strict';import {createBattle,step} from '../js/battle-engine.js';
const s=createBattle(),f=s.fighters[0];f.guard=true;f.guardAge=.5;
for(let i=0;i<6;i++){s.words.push({owner:1,x:f.x,y:40,v:0});step(s,[{guard:true},{}],.01);}
assert.equal(f.guardHP,0);assert(f.guardBreak>0);assert.equal(f.guard,false);assert.equal(f.notice,'ガード崩れ！');
step(s,[{guard:true,attack:true},{}],.05);assert.equal(f.guard,false);assert.equal(s.words.length,0);
for(let i=0;i<20;i++)step(s,[{},{}],.05);assert(f.guardHP>=40);
const t=createBattle();t.words.push({owner:1,x:190,y:40,v:0});step(t,[{guard:true},{}],.01);assert.equal(t.fighters[0].guardHP,100);console.log('guard break OK');
