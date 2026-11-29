import {step} from './battle-engine.js?v=115407';
export function trainingInput(mode,normal){return mode==='guard'?{guard:true}:mode==='attack'?{attack:true}:mode==='normal'?normal():{};}
export function resetBlush(s){for(const f of s.fighters){f.blush=0;f.combo=0;f.comboTime=0;}s.words=[];}
export function trainingStep(s,player,opponent,dt,infinite){if(infinite)s.fighters[0].meter=100;step(s,[player,opponent],dt);if(infinite)s.fighters[0].meter=100;}
