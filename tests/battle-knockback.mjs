import assert from 'node:assert/strict';
import {createBattle,step} from '../js/battle-engine.js';
for(const edge of [false,true]){const s=createBattle();s.training=true;const [a,b]=s.fighters;a.x=edge?690:300;b.x=a.x+65;step(s,[{right:true,attack:true},{}],.01);assert.ok(b.knock>0);const blush=b.blush;let bounced=false;for(let i=0;i<40;i++){step(s,[{attack:true},{left:true,attack:true}],.02);bounced ||= !!b.bounced;if(!b.knock)break;assert.equal(b.blush,blush);assert.ok(b.x>=35&&b.x<=765);}assert.equal(b.knock,0);assert.equal(b.y,0);assert.equal(bounced,edge);}
console.log('knockback and wall bounce OK');
