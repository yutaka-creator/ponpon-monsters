import {SUPERS} from './battle-super.js?v=115700';
export const CPU_LEVELS=[{interval:.55,defense:.12,throwRate:.1,special:.35},{interval:.32,defense:.35,throwRate:.35,special:.65},{interval:.19,defense:.6,throwRate:.65,special:.85},{interval:.11,defense:.8,throwRate:.85,special:.95},{interval:.06,defense:.98,throwRate:1,special:1}];
// Preferred spacing, aggression, defensive bias, throw bias, advanced move bias.
export const CPU_STYLES=[
 [82,.65,1.25,.8,.7],[95,.8,.85,.8,1.1],[115,.65,.9,.6,1.2],[85,1.15,.8,.8,1.2],[65,1.3,.65,.8,1],[55,1, .8,1.6,1],[85,.7,1.3,.8,1.2],[65,1.05,.75,.8,.8],[85,.65,1.4,.7,1.1],[95,1,1,1,1]
].map(([distance,attack,defense,throwBias,advanced])=>({distance,attack,defense,throwBias,advanced}));
import {TACTICS} from "./battle-roster.js?v=115700";
const chance=(random,p)=>random()<Math.min(1,p);
export function createCPU(level=1,random=Math.random){level=CPU_LEVELS[level]?level:1;const p=CPU_LEVELS[level];let wait=0,action={},history=[],sample=0,retreat=0,escapeWait=0;return (s,dt)=>{const [player,self]=s.fighters;sample+=dt;if(sample>=.12){sample=0;history.push({guard:!!player.guard,attack:player.cool>0,throwing:!!player.throwHeld});if(history.length>24)history.shift();}const rate=k=>history.filter(h=>h[k]).length/Math.max(1,history.length);const adaptive=level>=2&&history.length>=6;const pending=(s.pendingThrows||[]).some(t=>t.owner===0);if(pending&&level>=2){escapeWait+=dt;if(escapeWait>=(level===2?.14:level===3?.09:.05)&&!self.throwHeld&&chance(random,[0,0,.35,.65,.85][level])){action={throw:true};return action;}action={};return action;}escapeWait=0;if(retreat>0){retreat-=dt;const away=player.x>self.x?'left':'right';action=retreat>.13?{[away]:true}:retreat>.07?{}:{[away]:true};return action;}wait-=dt;if(wait>0)return action;wait=p.interval;const [a,b]=s.fighters,id=b.profile.id,style=CPU_STYLES[id],d=Math.abs(a.x-b.x),dir=a.x>b.x?'right':'left',away=dir==='right'?'left':'right',height=Math.abs(a.y-b.y);const threat=(a.notice==="フェイント！"&&a.noticeTime>.3&&d<125)||(d<=a.profile.normalRange&&a.cool>0&&a.cool<=a.profile.normalCooldown&&height<42)||s.words.some(w=>w.owner===0&&!w.melee&&!w.delay&&!w.hit&&(w.x-b.x)*w.v<0&&Math.abs(w.x-b.x)<Math.abs(w.v)*(p.interval+.12)+36&&Math.abs(w.y-b.y-40)<(w.wide?85:42));const ready=b.cool<=0&&!b.landLock, u=SUPERS[id];action={};
// Healing and counter specialists may use their meter defensively.
if(ready&&b.meter>=100&&id===8&&b.blush>=25&&chance(random,p.special)){action={special:true,...(level>=2&&b.blush>=45?{down:true}:{})};}
else if(ready&&b.meter>=100&&id===6&&threat&&chance(random,p.special)){action={special:true,...(level>=2?{down:true}:{})};}
else if(adaptive&&ready&&d<95&&rate('throwing')>.18&&chance(random,.35+level*.1)){retreat=.24;action={[away]:true};}
else if(adaptive&&ready&&d<85&&rate('guard')>.55&&chance(random,.4+level*.1)){action=b.throwHeld?{}:{throw:true};}
else if(adaptive&&ready&&d< b.profile.normalRange&&a.landLock>0&&chance(random,.35+level*.12)){action={attack:true};}
else if(adaptive&&ready&&d<110&&rate('attack')>.65&&chance(random,.25+level*.1)){action={guard:true};}
else if(adaptive&&ready&&d<110&&!a.guard&&chance(random,.08*level)){action={[away]:true,attack:true};}
else if(threat&&chance(random,p.defense*style.defense)){action=level>=2&&id!==0&&id!==8&&chance(random,.35)?{jump:true}:{guard:true};}
else if(d<TACTICS[id].throwRange&&height<35&&(a.guard||id===5)&&chance(random,p.throwRate*style.throwBias)){action={throw:true};}
else if(ready&&b.meter>=100&&id!==8&&id!==6&&chance(random,p.special)&&(id===5?d<100:!a.guard)){const superOK=level>=2&&u.range>=d&&height<85&&chance(random,.55*style.advanced);action={special:true,...(superOK?{down:true}:{})};}
else if(id===2&&b.meter>=100&&d<180&&!a.guard){action={[away]:true};}
else if(d>style.distance||a.guard&&level>=2&&d>=85){action={[dir]:true};}
else if(level>=2&&ready&&id===3&&height<42&&!a.guard&&chance(random,.45)){action={attack:true,down:true};}
else if(level>=2&&id===1&&d<80&&chance(random,.3)){action={[away]:true};}
else if(level>=2&&id===7&&chance(random,.2)){action={jump:true,attack:true};}
else if(d<75&&!a.guard&&level>=2&&id!==4&&id!==5&&chance(random,.35)){action={[away]:true,attack:true};}
else{action={attack:chance(random,(.45+level*.12)*style.attack)};}return action;};}
