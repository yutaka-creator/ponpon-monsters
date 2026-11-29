// Virtual game time, independent of real-time travel and persistence.
export function createClock(now=()=>performance.now()){
 let offset=0, stopped=null;
 return {now:()=> (stopped??now())-offset, get paused(){return stopped!==null;}, pause(){if(stopped===null)stopped=now();}, resume(){if(stopped!==null){offset+=now()-stopped;stopped=null;}}};
}
const clocks=new Map();
export function gameClock(screen){
 if(clocks.has(screen))return clocks.get(screen);
 const clock=createClock();let seq=0;const pending=new Map();
 const basePause=clock.pause,baseResume=clock.resume;
 function schedule(id,job){if(!clock.paused&&job.native===null)job.native=globalThis.requestAnimationFrame(()=>{job.native=null;if(!pending.has(id)||clock.paused)return;pending.delete(id);job.fn(clock.now());});}
 clock.pause=()=>{basePause();for(const job of pending.values()){if(job.native!==null)globalThis.cancelAnimationFrame(job.native);job.native=null;}};
 clock.resume=()=>{baseResume();for(const [id,job] of pending)schedule(id,job);};
 const api={clock,performance:{now:clock.now},requestAnimationFrame(fn){const id=++seq,job={fn,native:null};pending.set(id,job);schedule(id,job);return id;},cancelAnimationFrame(id){const job=pending.get(id);if(job){if(job.native!==null)globalThis.cancelAnimationFrame(job.native);pending.delete(id);}},setTimeout(fn,ms){const end=clock.now()+ms;let id;const run=()=>{if(clock.now()>=end){pendingTimer.delete(id);fn();}else pendingTimer.set(id,api.requestAnimationFrame(run));};id=api.requestAnimationFrame(run);pendingTimer.set(id,id);return id;},clearTimeout(id){api.cancelAnimationFrame(pendingTimer.get(id));pendingTimer.delete(id);}};
 const pendingTimer=new Map();clocks.set(screen,api);return api;
}
