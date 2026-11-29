export function createSurvival(player){return {player,wins:0,blush:0,opponent:null,ended:false};}
export function survivalDifficulty(wins){return Math.min(4,Math.floor(wins/3));}
export function nextOpponent(run,random=Math.random){const pool=Array.from({length:10},(_,i)=>i).filter(i=>i!==run.player&&i!==run.opponent);run.opponent=pool[Math.min(pool.length-1,Math.max(0,Math.floor(random()*pool.length)))];return run.opponent;}
export function bestSurvival(storage,player){try{const n=Number(storage?.getItem('ponpon-survival-best-'+player));return Number.isSafeInteger(n)&&n>=0?n:0;}catch{return 0;}}
export function finishSurvival(run,winner,blush,storage){if(run.ended)return false;if(winner!==0){run.ended=true;return false;}run.wins++;run.blush=Math.max(0,Math.min(99,Number.isFinite(blush)?blush:99)-15);try{if(run.wins>bestSurvival(storage,run.player))storage?.setItem('ponpon-survival-best-'+run.player,String(run.wins));}catch{}return true;}
