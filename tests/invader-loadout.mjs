import assert from 'node:assert/strict';
import {normalizeChips,equip,chips} from '../js/invader-loadout.js';
import {create,step} from '../js/invader-physics.js';
assert.equal(chips.length,6);assert.deepEqual(normalizeChips(['power','power','bad','heart','speed','rapid']),['power','heart','speed']);
for(let i=0;i<10;i++){const a=create(i),b=create(i,1,['power','heart','energy']);assert.equal(b.hp,a.hp+1);assert.equal(b.ability.shotBonus,1);assert.equal(b.ability.chargeBonus,2);const c=create(i,1,['speed','luck','rapid']);assert(c.ability.speed>a.ability.speed);assert(c.ability.drop>a.ability.drop);assert(c.ability.rate<a.ability.rate);b.enemies=[{x:160,y:330,hp:10,type:'normal'}];b.shots=[{x:160,y:340,kind:null}];step(b,.03,{},()=>.99);assert.equal(b.enemies[0].hp,8);assert.equal(b.gauge,7);}
console.log('loadout passed');
