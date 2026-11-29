import assert from 'node:assert/strict';
import {regions,regionFor,drawSpace} from '../js/invader-space.js';
assert.equal(new Set(regions.map(x=>x[0])).size,10);
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
for(let n=1;n<=100;n++){assert.equal(regionFor(n),regions[Math.floor((n-1)/10)]);drawSpace(ctx,320,400,n);}
assert.equal(regionFor(0),regions[0]);assert.equal(regionFor(101),regions[9]);console.log('100 stage backgrounds OK');
