export function stageFor(w){const tier=w<=10?0:w<=30?1:w<=60?2:w<=90?3:4;return {name:['イージー','ノーマル','ハード','エキスパート','地獄級'][tier],rows:w<=10?3:3+(w%3===0?1:0),cols:w<=10?6:5+w%2,speed:25+Math.min(w,10)*9+Math.max(0,w-10)*.35,fire:Math.max(.30,1.35-Math.min(w,10)*.15-Math.max(0,w-10)*.001)+(w<=2?.25:0),formation:w<=10?0:w%6};}

export function formationOffset(f,r,c){const d=c-(f.cols-1)/2;switch(f.formation){case 1:return [r%2?10:-10,0];case 2:return [0,Math.abs(d)*7];case 3:return [0,(c%2)*14];case 4:return [r%2?8:-8,Math.abs(d)*5];case 5:return [0,(Math.cos(d)*10+10)];default:return [0,0];}}
