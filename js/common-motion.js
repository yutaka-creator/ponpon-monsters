export const motionKey='ponpon.motion.reduce.v1';
export function reduced(value,system=false){return system||value==='1';}
export function canAnimateScreen(id){return ['welcome','playhub','ponstyle','collection','records','ponalbum','ponnews','pontalk','ponbank','guide','account'].includes(id);}
if(typeof document!=='undefined'){
 const media=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');let value='0';try{value=localStorage.getItem(motionKey)||'0'}catch{}
 const root=document.documentElement, input=document.getElementById('pon-motion-reduce');let previous=document.body.dataset.screen,active;
 function clearActive(){active?.classList.remove('pon-screen-enter');active=null;}
 function apply(){root.dataset.ponMotion=reduced(value,media?.matches)?'reduce':'normal';if(input)input.checked=value==='1';if(root.dataset.ponMotion==='reduce')clearActive();}
 input?.addEventListener('change',()=>{value=input.checked?'1':'0';try{localStorage.setItem(motionKey,value)}catch{}apply()});media?.addEventListener?.('change',apply);apply();
 document.addEventListener('ponpon:tab',e=>{const id=e.detail;if(id===previous)return;previous=id;clearActive();if(root.dataset.ponMotion==='reduce'||!canAnimateScreen(id))return;const el=document.getElementById(id);if(!el||el.hidden)return;active=el;el.classList.add('pon-screen-enter');});
 document.addEventListener('animationend',ev=>{if(ev.target===active&&ev.animationName==='pon-screen-in')clearActive();});
}
