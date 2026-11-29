import assert from 'node:assert/strict';
import {stageFor} from '../js/invader-stages.js?v=114946';
import {create,step} from '../js/invader-physics.js?v=114946';
const s=create();const counts={};for(let w=1;w<=100;w++){assert.equal(s.wave,w);const f=stageFor(w);counts[f.name]=(counts[f.name]||0)+1;assert.ok(s.enemies.every(e=>e.x>=18&&e.x<=302&&e.y<330));assert.ok(f.speed<150&&f.fire>=.30);s.enemies=[];step(s,.01,{},()=>.99);}assert.deepEqual(Object.values(counts),[10,20,30,30,10]);assert.ok(s.won);console.log('100 stages OK');
