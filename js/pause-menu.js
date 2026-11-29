import {gameClock} from './pause-clock.js?v=115700';
const games=new Set(['game','golf','race','tower','invader','adventure','climb','pinball','escape']);
const button=document.getElementById('common-pause'), dialog=document.getElementById('pause-dialog');
let paused=null;
function resume(){if(paused){gameClock(paused).clock.resume();paused=null;}if(dialog.open)dialog.close();}
function pause(){const screen=document.body.dataset.screen;if(!games.has(screen)||paused||document.querySelector("#reward.crane-card:not([hidden])"))return;paused=screen;restart.hidden=!resetId(screen);gameClock(screen).clock.pause();window.dispatchEvent(new Event('blur'));document.dispatchEvent(new Event('ponpon:pause'));if(!dialog.open)dialog.showModal();}
button.onclick=pause;document.getElementById('pause-resume').onclick=resume;
dialog.addEventListener('cancel',e=>{e.preventDefault();resume();});
document.getElementById('pause-home').onclick=()=>{if(confirm('ホームに戻りますか？ 途中のプレイは保存されない場合があります。')){resume();document.body.dataset.pauseExit='yes';document.getElementById('home').click();delete document.body.dataset.pauseExit;}};
const resetIds={climb:'cl-reset',pinball:'pb-reset',escape:'esc-reset',golf:'fw-reset'};
function resetId(screen){if(screen==='golf'){for(const [panel,id] of [['fw-panel','fw-reset'],['g3-panel','g3-reset'],['g3-old','golf-reset']]){const el=document.getElementById(panel);if(el&&!el.hidden&&el.getClientRects().length)return id;}return null;}return resetIds[screen];}
const restart=document.getElementById('pause-restart');restart.onclick=()=>{const id=resetId(paused);if(id&&confirm('現在のプレイをやり直しますか？')){resume();document.getElementById(id)?.click();}};
function update(){resume();const screen=document.body.dataset.screen;button.hidden=!games.has(screen);restart.hidden=!resetIds[screen];}
// These games do not use the common pause clock; keep their reset available but confirm first.
for(const id of ['tube-reset','pachi-reset','reset','dt-reset']){document.getElementById(id)?.addEventListener('click',e=>{if(e.isTrusted&&!confirm('現在の内容をリセットしますか？')){e.preventDefault();e.stopImmediatePropagation();}},true);}
document.addEventListener('ponpon:tab',update);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&games.has(document.body.dataset.screen)){e.preventDefault();pause();}});
update();

window.addEventListener("keydown",e=>{if(paused&&!dialog.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();}},true);
