import assert from 'node:assert/strict';
import {bossGuide,bossHit} from '../js/adventure-stages.js?v=114946';
const s={stage:{boss:'テスト'},boss:{hp:3,max:3,inv:0},ability:{},power:'normal'};
assert.match(bossGuide(s),/上から踏もう/);assert.match(bossGuide(s),/3\/3/);assert(bossHit(s));assert.match(bossGuide(s),/2\/3/);assert.match(bossGuide(s),/少し待って/);assert(!bossHit(s));s.power='fire';assert.match(bossGuide(s),/発射/);s.boss.hp=0;assert.match(bossGuide(s),/旗/);assert.equal(bossGuide({}), '');console.log('boss guide OK');
