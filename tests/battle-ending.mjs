import assert from 'node:assert/strict';
import {endingPages,mountEnding} from '../js/battle-ending.js?v=114946';
for(let id=0;id<10;id++){const p=endingPages(id);assert.equal(p.length,5);assert(p.every(x=>x.id===id&&x.text));assert.match(p[3].text,/自分/);}
assert.throws(()=>endingPages(10));const nodes=new Map();const d={querySelector(k){if(!nodes.has(k))nodes.set(k,{});return nodes.get(k)},showModal(){this.open=true},close(){this.open=false}};const show=mountEnding(d);show(9);assert(d.open);for(let i=0;i<5;i++)d.querySelector('[data-next]').onclick();assert(!d.open);show(0);d.querySelector('[data-skip]').onclick();assert(!d.open);console.log('ending tests passed');
