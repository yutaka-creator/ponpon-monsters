import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js';
for(const i of [0,1]){const s=createBattle();s.training=true;const f=s.fighters[i],o=s.fighters[1-i];f.x=i?440:360;o.x=i?360:440;const back=i?'right':'left';const tick=(a,b={})=>step(s,i?[b,a]:[a,b],.02);tick({[back]:true});tick({});tick({[back]:true});assert(f.dodge>0);const x=f.x;tick({[back]:true,attack:true},{throw:true});assert.equal(f.blush,0);assert.equal(s.words.length,0);assert(i?f.x>x:f.x<x);for(let n=0;n<15;n++)tick({});assert.equal(f.dodge,0);assert(f.landLock>0);}
const s=createBattle();for(let n=0;n<20;n++)step(s,[{left:true},{}],.02);assert(!s.fighters[0].dodge);console.log('backstep OK');
