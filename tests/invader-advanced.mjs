import assert from 'node:assert/strict';
import {bossFor,bossInterval,advancedShots} from '../js/invader-bosses.js?v=115407';
import {create,step} from '../js/invader-physics.js?v=115407';
const e=bossFor(100);assert.equal(e.name,'銀河王こぺ');assert.equal(e.hp,150);const a=bossInterval(e,100);e.hp=40;assert.ok(bossInterval(e,100)<a);advancedShots(e,160,100);assert.equal(advancedShots(e,160,100).length,7);const s=create(3,99);assert.equal(s.wave,99);s.enemies=[];step(s,.01);assert.equal(s.wave,100);assert.equal(s.enemies[0].name,e.name);assert.equal(create(3,999).wave,100);console.log('advanced OK');
