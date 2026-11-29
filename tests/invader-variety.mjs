import assert from 'node:assert/strict';
import {create} from '../js/invader-physics.js?v=115407';
import {enemy,enemyMotion,enemyVolley} from '../js/invader-enemies.js?v=115407';
import {stageFor} from '../js/invader-stages.js?v=115407';
const types=new Set(), forms=new Set();for(let w=1;w<=100;w++){forms.add(stageFor(w).formation);for(const e of create(3,w).enemies)types.add(e.type);}assert.equal(forms.size,6);for(const t of ['wave','rush','barrage'])assert.ok(types.has(t));const e=enemy('rush',100,100);enemyMotion(e,.05,200);assert.ok(e.x>100);assert.equal(enemyVolley(enemy('barrage',100,100),160).length,3);console.log('variety OK');
