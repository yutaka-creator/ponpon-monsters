import assert from 'node:assert/strict';import {createBattle,step} from '../js/battle-engine.js';
const special=(id,setup=()=>{})=>{let s=createBattle([id,9]);s.fighters[0].meter=100;setup(s);step(s,[{special:true},{}],.01);return s;};
assert.equal(special(8,s=>s.fighters[0].blush=40).fighters[0].blush,15);
assert.equal(special(5,s=>s.fighters[0].x=550).fighters[1].blush,34);
assert.equal(special(5).fighters[1].blush,0);
assert(special(1).words[0].delay>0);assert(special(2).words[0].wide);assert.equal(special(4).words[0].v,700);
let s=special(6);s.words.push({owner:1,x:190,y:40,v:0});step(s,[{},{}],.01);assert.equal(s.fighters[1].blush,32);assert.equal(s.fighters[0].counterReady,0);
s=createBattle();for(let i=0;i<2;i++){s.words.push({owner:0,x:610,y:40,v:0});step(s,[{},{}],.01);}assert.equal(s.fighters[0].combo,2);assert.equal(s.fighters[1].blush,22);for(let i=0;i<30;i++)step(s,[{},{}],.05);assert.equal(s.fighters[0].combo,0);console.log('abilities: 11 assertions passed');
