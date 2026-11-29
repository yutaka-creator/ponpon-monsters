// Shared idle-screen start prompts. Action buttons (shots, launches, puzzles) remain available.
export const START_LABELS = /^(?:▶\s*)?(?:レーススタート|スタート|START|もう一度(?:遊ぶ)?|再開|再戦|再挑戦|次の対戦|最初から)$/;
export function canTapStart({label,disabled=false,hidden=false,playing=false,modal=false,visible=true}){return visible&&!disabled&&!hidden&&!playing&&!modal&&START_LABELS.test(label.trim());}
export function installTapStart(doc=document){
 const configs=[['#tower-canvas','tower-start','#tower.tower-playing'],['#adv-view','adv-start','#adventure.adv-playing'],['#iv-view','iv-start','#invader.iv-playing'],['#race-view','race-start','#race.race-playing'],['.scoop-pool','scoop-start'],['#cl-canvas','cl-start'],['#arena','start']];
 const entries=[];
 for(const [selector,id,playingSelector] of configs){const surface=doc.querySelector(selector),button=doc.getElementById(id);if(!surface||!button)continue;
 const prompt=doc.createElement('span');prompt.className='tap-start-prompt';prompt.hidden=true;prompt.setAttribute('aria-hidden','true');doc.body.append(prompt);
 const state=()=>canTapStart({label:button.textContent,disabled:button.disabled,hidden:button.hidden,playing:!!(playingSelector&&doc.querySelector(playingSelector)),modal:!!doc.querySelector('dialog[open]'),visible:!!surface.getClientRects().length});
 const activate=()=>{if(state())button.click();};surface.addEventListener('click',activate);
 surface.classList.add('tap-start-ready');entries.push({surface,button,prompt,state});
 }
 function update(){for(const {surface,button,prompt,state} of entries){const ready=state();button.classList.toggle('tap-start-fallback',ready);prompt.hidden=!ready;if(!ready)continue;const r=surface.getBoundingClientRect();const label=button.textContent.trim();const text= /スタート|START/.test(label)?'TAP TO START':label+' ／ TAP';if(prompt.textContent!==text)prompt.textContent=text;const pos=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px`;if(prompt.dataset.pos!==pos){prompt.style.cssText=pos;prompt.dataset.pos=pos;}}requestAnimationFrame(update);}
 if(entries.length)requestAnimationFrame(update);
}
if(typeof document!=='undefined')installTapStart();
