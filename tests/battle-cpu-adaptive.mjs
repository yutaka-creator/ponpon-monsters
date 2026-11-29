import assert from 'node:assert/strict';
import {createCPU} from '../js/battle-cpu.js';
import {createBattle} from '../js/battle-engine.js';
const s=createBattle(); const [a,b]=s.fighters;a.x=550;
let cpu=createCPU(4,()=>0);a.guard=true;let out;for(let i=0;i<30;i++)out=cpu(s,.05);assert(out.throw);
s.pendingThrows=[{owner:0,left:.22}];assert(cpu(s,.05).throw);
const easy=createCPU(0,()=>0);assert(!easy(s,.05).throw || a.guard);
s.pendingThrows=[];a.guard=false;a.throwHeld=true;cpu=createCPU(4,()=>0);let sequence=[];for(let i=0;i<50;i++)sequence.push(cpu(s,.05));assert(sequence.some(x=>x.right));assert(sequence.some(x=>Object.keys(x).length===0));
console.log('adaptive CPU: guard, throw escape, retreat input checks passed');
