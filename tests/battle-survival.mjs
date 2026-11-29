import assert from 'node:assert/strict';
import {createSurvival,survivalDifficulty,nextOpponent,bestSurvival,finishSurvival} from '../js/battle-survival.js?v=115700';
const map=new Map(), storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
for(let p=0;p<10;p++){const r=createSurvival(p);for(let i=0;i<25;i++){const prev=r.opponent;const o=nextOpponent(r,()=>0);assert.notEqual(o,p);assert.notEqual(o,prev);assert.equal(survivalDifficulty(r.wins),Math.min(4,Math.floor(i/3)));assert(finishSurvival(r,0,70,storage));assert.equal(r.blush,55);}assert.equal(bestSurvival(storage,p),25);assert(!finishSurvival(r,'draw',20,storage));assert(!finishSurvival(r,0,0,storage));assert.equal(r.wins,25);}
console.log('survival passed');
