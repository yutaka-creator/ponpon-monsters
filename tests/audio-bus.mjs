import assert from 'node:assert/strict';
import {audioBus,setAudio,defaults} from '../js/audio-settings.js';
globalThis.document=new EventTarget();document.hidden=false;
const ctx={destination:{},createGain(){return {gain:{value:1},connect(x){assert.equal(x,ctx.destination)}}}};
const se=audioBus(ctx),bgm=audioBus(ctx,'bgm');assert.equal(audioBus(ctx),se);assert.notEqual(se,bgm);
setAudio({master:50,se:60,bgm:20});assert.equal(se.gain.value,.3);assert.equal(bgm.gain.value,.1);
setAudio({mute:true});assert.equal(se.gain.value,0);assert.equal(bgm.gain.value,0);
setAudio(defaults);document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));assert.equal(se.gain.value,0);document.hidden=false;document.dispatchEvent(new Event('visibilitychange'));assert.ok(Math.abs(se.gain.value-.56)<1e-9);console.log('audio bus passed');
