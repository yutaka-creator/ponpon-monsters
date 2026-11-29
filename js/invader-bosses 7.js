export const MAX_WAVE=100;
export const BOSSES={3:{name:'巨大カレー大王',hp:18,photo:4,color:'#ffb35b',pattern:'spread',score:500},6:{name:'暴走resource',hp:28,photo:6,color:'#8deaff',pattern:'aim',score:800},8:{name:'宇宙かずじぃ',hp:36,photo:8,color:'#e4bd6d',pattern:'wall',score:1000},10:{name:'巨大こぺ',hp:48,photo:9,color:'#a8ed8a',pattern:'mixed',score:1500}};
for(let w=15;w<=MAX_WAVE;w+=5){const base=BOSSES[[3,6,8,10][(w/5-3)%4]];BOSSES[w]={...base,hp:Math.round(40+w*.8),score:1500+w*20};}
BOSSES[100]={name:'銀河王こぺ',hp:150,photo:9,color:'#f6d77c',pattern:'final',score:6000};
export function bossFor(w){const b=BOSSES[w];return b?{...b,x:160,y:65,max:b.hp,boss:true,phase:0,volley:0}:null;}
export function bossMove(e,dt){e.phase+=dt;e.x=160+105*Math.sin(e.phase*(e.pattern==='aim'?1.25:.85));e.y=65+12*Math.sin(e.phase*.7);}
export function bossShots(e,target){e.volley++;let p=e.pattern;if(p==='mixed')p=['spread','aim','wall'][e.volley%3];const aim=Math.max(-100,Math.min(100,(target-e.x)*.55));const velocities=p==='spread'?[-95,0,95]:p==='aim'?[aim-28,aim+28]:[-120,-60,0,60,120];return velocities.map(vx=>({x:e.x,y:e.y+30,vx,speed:p==='aim'?175:135}));}

export function bossInterval(e,w){return w<61?(e.hp<e.max/2?.65:1.05):e.hp<=e.max/3?.48:e.hp<=e.max*2/3?.65:.9;}
export function advancedShots(e,target,w){if(w<61)return bossShots(e,target);e.volley++;const phase=e.hp<=e.max/3?2:e.hp<=e.max*2/3?1:0;const aim=Math.max(-95,Math.min(95,(target-e.x)*.55));const spread=phase===2?[-145,-95,-45,0,45,95,145]:[-100,-50,0,50,100];const velocities=e.volley%2===0?spread:[aim-55,aim,aim+55];return velocities.map(vx=>({x:e.x,y:e.y+30,vx,speed:150+phase*20+(w>=91?15:0)}));}
