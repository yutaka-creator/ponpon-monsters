import assert from 'node:assert/strict';
import {COURSES,trackPoint} from '../js/race-courses.js?v=115407';
import {createRace,stepRace} from '../js/race-physics.js?v=115407';
const signatures=COURSES.map(c=>Array.from({length:32},(_,i)=>Math.round(trackPoint(c.length*i/32,0,c).radius)).join(','));assert.equal(new Set(signatures).size,10);
for(const c of COURSES){for(let i=0;i<720;i++){const p=trackPoint(c.length*i/720,c.width/2,c);assert(Object.values(p).every(Number.isFinite));}assert(c.width>=13);}
const dry=createRace(3,0),snow=createRace(3,6);for(const s of [dry,snow]){s.cars.forEach((c,i)=>{c.distance=-i*30;});s.cars[0].lane=0;stepRace(s,.05,{right:true});}assert(snow.cars[0].lane<dry.cars[0].lane);console.log('10 distinct course profiles, finite road edges, snow steering OK');
