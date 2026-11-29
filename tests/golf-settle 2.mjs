import assert from 'node:assert/strict';
import {step} from '../js/golf-physics.js';
import {step3d} from '../js/golf3d-physics.js';
import {launch} from '../js/golf-abilities.js';
const c={hole:[600,400],walls:[],water:[],sand:[],current:[25,0]};
for(const advance of [step,step3d]){
 const b={x:100,y:100,vx:25,vy:0};let r;for(let i=0;i<100;i++){r=advance(b,c,.01,{});if(r!=='moving')break;}assert.equal(r,'stop');assert.equal(b.vx,0);
 const fast={x:100,y:100,vx:150,vy:0};assert.equal(advance(fast,c,.01,{}),'moving');
 const hole={x:600,y:400,vx:20,vy:0,rollTime:12};assert.equal(advance(hole,c,.01,{}),'hole');
 const long={x:100,y:100,vx:100,vy:0,rollTime:12};assert.equal(advance(long,c,.01,{}),'stop');
 assert(launch(long,c,20,0,{},false));assert.equal(long.rollTime,0);assert.equal(long.slowTime,0);
}
console.log('golf settle: 14 assertions passed');
