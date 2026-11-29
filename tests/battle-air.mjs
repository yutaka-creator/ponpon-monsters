import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js';
const s=createBattle();const [a,b]=s.fighters;a.x=300;b.x=350;
step(s,[{down:true,attack:true},{}],.01);assert.ok(b.y>0&&b.vy>0);assert.ok(b.blush>0);
a.y=40;a.vy=100;a.cool=0;b.y=40;b.vy=100;step(s,[{attack:true},{}],.01);assert.equal(a.airAttacks,1);assert.equal(b.airHits,1);
a.cool=0;step(s,[{attack:true},{}],.01);assert.equal(a.airAttacks,2);a.cool=0;step(s,[{attack:true},{}],.01);assert.equal(a.airAttacks,2);
a.y=1;a.vy=-100;step(s,[{},{}],.05);assert.equal(a.airAttacks,0);assert.ok(a.landLock>0);a.cool=0;step(s,[{attack:true},{}],.01);assert.equal(a.cool,0);
const t=createBattle();t.fighters[0].y=40;t.fighters[0].meter=100;step(t,[{special:true},{}],.01);assert.equal(t.fighters[0].meter,0);assert.ok(t.words[0].beam);
console.log('air tests passed');
