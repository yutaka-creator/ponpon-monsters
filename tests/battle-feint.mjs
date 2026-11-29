import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js';
for(const i of [0,1]){const s=createBattle();const f=s.fighters[i],o=s.fighters[1-i];f.x=i?440:360;o.x=i?360:440;const tick=a=>step(s,i?[{},a]:[a,{}],.01);tick({[i?'right':'left']:true,attack:true});assert.equal(f.notice,'フェイント！');assert.equal(o.blush,0);assert.equal(f.meter,0);assert.equal(s.words.length,0);assert(f.cool>0);}
const s=createBattle();step(s,[{right:true,attack:true},{}],.01);assert(s.fighters[0].cool>s.fighters[0].profile.normalCooldown+.38);const t=createBattle();step(t,[{throw:true},{}],.01);assert.equal(t.fighters[0].cool,1.15);console.log('feint OK');
