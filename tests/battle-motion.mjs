import assert from 'node:assert/strict';
import {pose,MOTIONS,paintFighter} from '../js/battle-motion.js?v=115700';
import {createBattle} from '../js/battle-engine.js?v=115700';
assert.equal(new Set(MOTIONS.map(x=>x[0])).size,10);
const c=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
for(let i=0;i<10;i++){const f=createBattle([i,i]).fighters[0],before=JSON.stringify(f);for(const active of [false,true])for(const air of [false,true]){const p=pose(i,.73,active,air);for(const k of ['x','y','angle','sx','sy'])assert(Number.isFinite(p[k]));for(const reduced of [false,true])paintFighter(c,{complete:true,naturalWidth:70},f,0,.73,active,reduced);}assert.equal(JSON.stringify(f),before);}
console.log('10 motion profiles, finite transforms, reduced motion and state isolation passed');
