export function createMatch(){return {round:1,wins:[0,0],done:false,winner:null};}
export function roundLabel(m){return m.round===3?'FINAL ROUND':`ROUND ${m.round}`;}
export function recordRound(m,winner){if(m.done)return;if(winner===0||winner===1)m.wins[winner]++;if(m.wins.some(n=>n>=2)||m.round===3){m.done=true;m.winner=m.wins[0]===m.wins[1]?'draw':m.wins[0]>m.wins[1]?0:1;}else m.round++;}
