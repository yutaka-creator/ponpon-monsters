import assert from 'node:assert/strict';
import {courses} from '../js/golf-data.js';
import {courses3d} from '../js/golf3d-data.js';
import {inside,R} from '../js/golf-physics.js';
assert.equal(courses.length,30);
assert.equal(new Set(courses.map(c=>JSON.stringify([c.start,c.hole,c.walls,c.water,c.sand]))).size,30);
for(const [i,c] of courses.entries()){
 for(const k of ['start','hole','walls','water','sand'])assert.deepEqual(c[k],courses3d[i][k]);
 for(const r of [...c.walls,...c.water,...c.sand])assert(r[0]>=0&&r[1]>=0&&r[0]+r[2]<=640&&r[1]+r[3]<=440);
 const blocked=(x,y)=>c.walls.some(([a,b,w,h])=>inside(x,y,[a-R,b-R,w+2*R,h+2*R]))||c.water.some(r=>inside(x,y,r));
 for(const p of [c.start,c.hole,...(c.portal??[])])assert(!blocked(...p),`${i}: ${p}`);
 const q=[c.start],seen=new Set();let found=false;
 for(let j=0;j<q.length;j++){const [x,y]=q[j];if(Math.hypot(x-c.hole[0],y-c.hole[1])<20){found=true;break;}for(const [dx,dy] of [[10,0],[-10,0],[0,10],[0,-10]]){const a=x+dx,b=y+dy,k=`${a},${b}`;if(a<R||a>640-R||b<R||b>440-R||seen.has(k)||blocked(a,b))continue;seen.add(k);q.push([a,b]);}}
 assert(found,`no dry path ${i}`);
}
console.log('30 unique layouts; 30 dry routes; 2D/3D parity passed');
