import assert from 'node:assert/strict';
import {TACTICS} from '../js/battle-roster.js';
import {createBattle,step} from '../js/battle-engine.js';
assert.equal(TACTICS.length,10);
function guard(id,attacker=9,beam=false){const s=createBattle([id,attacker]);const f=s.fighters[0];f.guard=true;f.guardAge=.5;s.words.push({owner:1,x:f.x,y:40,v:0,beam});step(s,[{guard:true},{}],.01);return f.guardHP;}
assert.equal(guard(0),86.5);assert.equal(guard(9),82);assert.equal(guard(9,2,true),60);
let s=createBattle([1,9]);step(s,[{left:true,attack:true},{}],.01);assert.equal(s.fighters[0].cool,.32*.65);
s=createBattle([5,9]);s.fighters[0].x=515;step(s,[{throw:true},{}],.01);assert.equal(s.pendingThrows.length,1);
s=createBattle([6,9]);s.fighters[0].guard=true;s.fighters[0].guardAge=.19;s.words.push({owner:1,x:190,y:40,v:0});step(s,[{guard:true},{}],.01);assert.equal(s.fighters[0].blush,0);
s=createBattle([7,9]);let f=s.fighters[0];f.dodge=.22;f.dodgeDir=-1;step(s,[{},{}],.05);assert.equal(f.x,190-430*1.2*.05);
s=createBattle([8,9]);f=s.fighters[0];f.guardHP=50;step(s,[{},{}],.05);assert.equal(f.guardHP,50+24*1.35*.05);
s=createBattle([9,3]);s.fighters[0].x=540;step(s,[{right:true,attack:true},{}],.01);assert.equal(s.fighters[1].knock,380);
s=createBattle([3,9]);s.fighters[0].x=540;step(s,[{attack:true},{}],.01);assert(s.fighters[0].comboTime>1.9);
console.log('tactical traits passed');
