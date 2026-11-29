import assert from 'node:assert/strict';
import {CHALLENGES,setupChallenge,challengePassed,loadChallenges,saveChallenges} from '../js/battle-challenge.js';
import {createBattle,step} from '../js/battle-engine.js';
assert.equal(CHALLENGES.length,30);assert.equal(new Set(CHALLENGES.map(m=>m.name)).size,30);
for(const m of CHALLENGES){const s=setupChallenge(createBattle([m.player??9,m.opponent]),m);assert.equal(challengePassed(s,m),false);s.winner=0;Object.assign(s.challengeStats,{normal:5,throw:3,guard:3,special:2,air:3,counter:2,launch:2,combo:5,heal:1});s.time=45;s.fighters[0].blush=0;s.finish={owner:0,kind:m.kind==='superFinish'?'super':m.kind==='throwFinish'?'throw':'counter'};assert.equal(challengePassed(s,m),true,m.name);s.winner=1;assert.equal(challengePassed(s,m),false);}
const s=setupChallenge(createBattle(),CHALLENGES[0]);s.fighters[1].x=250;step(s,[{attack:true},{}],.05);assert.equal(s.challengeStats.normal,1);s.fighters[0].cool=0;step(s,[{throw:true},{}],.05);for(let k=0;k<5;k++)step(s,[{},{}],.05);assert.equal(s.challengeStats.throw,1);assert.equal(s.challengeStats.other,true);
let v;const storage={getItem:()=>v,setItem:(k,x)=>v=x};saveChallenges(storage,[0,29,29,99]);assert.deepEqual(loadChallenges(storage),[0,29]);console.log('30 challenge predicates and combat tracking passed');
