import assert from 'node:assert/strict';
import {createSound} from '../js/common-sound.js';
let stops=0;const ac={state:'running',currentTime:0,destination:{},createOscillator:()=>({frequency:{},connect(){},disconnect(){},start(){},stop(){stops++}}),createGain:()=>({gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}})};
let now=0;const s=createSound({context:()=>ac,clock:()=>now});s.unlock();assert(s.play('special'));const before=stops;s.stop();assert.equal(stops-before,4);now=200;assert(s.play('special'));s.stop();console.log('sound lifecycle passed');
