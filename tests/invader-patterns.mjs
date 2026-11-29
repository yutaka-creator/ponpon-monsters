import assert from 'node:assert/strict';
import {BOSSES,bossFor,advancedShots,attackNames,bossInterval} from '../js/invader-bosses.js?v=115407';
for(const w of Object.keys(BOSSES).map(Number)){const e=bossFor(w);assert.ok(attackNames[e.pattern]);for(let i=0;i<8;i++){const shots=advancedShots(e,200,w);assert.ok(shots.length>=2);assert.ok(shots.every(b=>Number.isFinite(b.vx)&&b.speed>0));}if(e.pattern==='wave')assert.ok(advancedShots(e,160,w).every(b=>b.wave));if(e.pattern==='rapid')assert.equal(bossInterval(e,w),.42);}
console.log('patterns OK',Object.keys(BOSSES).length);
