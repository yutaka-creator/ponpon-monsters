import assert from 'node:assert/strict';
import {create,step} from '../js/invader-physics.js';
import {collect,ITEMS} from '../js/invader-items.js';
import {chips} from '../js/invader-loadout.js';
import {activate} from '../js/invader-special.js';
let count=0;
for(let id=0;id<10;id++)for(let w=1;w<=100;w++){
 const s=create(id,w,[chips[id%6][0],chips[(id+1)%6][0],chips[(id+2)%6][0]]);
 for(const item of ITEMS)collect(s,item.id);
 s.gauge=100;assert(activate(s));
 for(let i=0;i<20;i++)step(s,.05,{fire:true,target:160},()=>.99);
 for(const k of ['hp','x','gauge','cool','specialTime'])assert(Number.isFinite(s[k]),k);
 assert(s.gauge>=0&&s.gauge<=100);assert(s.hp<=s.ability.hp);count++;
}
const f=create(1);f.enemies[0].x=10;f.gauge=100;activate(f);const y=f.enemies[0].y;step(f,.05,{},()=>.99);assert.equal(f.enemies[0].y,y);
const s=create();const before=s.x;step(s,NaN,{right:true});assert.equal(s.x,before);s.enemyShots=[{x:-500,y:100,vx:-100}];step(s,.05,{},()=>.99);assert.equal(s.enemyShots.length,0);
console.log('integration passed',count);
