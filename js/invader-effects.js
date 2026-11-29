import {sfx} from './common-sound.js?v=115407';
export function effects(){return {particles:[],combo:0,timer:0,cue:'',cueTime:0};}
export function cue(f,text,time=1.5){f.cue=text;f.cueTime=time;}
export function burst(f,x,y,color='#f9c56d'){f.combo++;f.timer=1.8;for(let i=0;i<16;i++){const a=i*Math.PI/8;f.particles.push({x,y,vx:Math.cos(a)*80,vy:Math.sin(a)*80,life:.55,color});}if(f.particles.length>240)f.particles.splice(0,f.particles.length-240);}
export function tick(f,dt){f.timer=Math.max(0,f.timer-dt);if(!f.timer)f.combo=0;f.cueTime=Math.max(0,f.cueTime-dt);for(const p of f.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;}f.particles=f.particles.filter(p=>p.life>0);}
export function paint(ctx,f){for(const p of f.particles){ctx.globalAlpha=Math.min(1,p.life*3);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,4,4);}ctx.globalAlpha=1;ctx.textAlign='center';ctx.font='bold 18px sans-serif';ctx.fillStyle='#ffe29a';if(f.combo>1)ctx.fillText(`${f.combo} COMBO!`,160,24);if(f.cueTime){ctx.fillStyle='#10152cdd';ctx.fillRect(0,155,320,54);ctx.fillStyle='#ffe29a';ctx.fillText(f.cue,160,188);}}
export function audio(){return {enabled:true,unlock(){sfx.unlock()},play(kind){if(this.enabled)sfx.play(kind)}};}
