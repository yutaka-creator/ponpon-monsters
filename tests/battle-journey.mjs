import assert from 'node:assert/strict';
import {createArcade,advanceArcade,loadArcade,saveArcade,storyLine,MISSIONS} from '../js/battle-arcade.js';
const m=new Map(), storage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
assert.equal(new Set(MISSIONS).size,10);
for(let i=0;i<10;i++){const a=createArcade(i);assert.ok(storyLine(a).includes(MISSIONS[i]));for(let j=0;j<9;j++){advanceArcade(a,0);saveArcade(storage,a);assert.equal(loadArcade(storage,i).stage,j+1);}assert.ok(storyLine(a).includes('自分自身'));advanceArcade(a,0);saveArcade(storage,a);assert.equal(loadArcade(storage,i).stage,0);}
assert.equal(loadArcade({getItem:()=>'{bad'},0).stage,0);assert.equal(loadArcade({getItem:()=>'{"stage":99}'},0).stage,0);console.log('journey passed');
