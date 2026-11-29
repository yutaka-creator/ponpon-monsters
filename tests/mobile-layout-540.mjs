import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync('css/mobile-layout-540.css','utf8');
for(const f of ['index.html','battle.html']){const html=readFileSync(f,'utf8');assert(html.includes('css/mobile-layout-540.css?v=115407'));assert(html.includes('viewport-fit=cover'));}
for(const edge of ['top','bottom','left','right'])assert(css.includes(`safe-area-inset-${edge}`));
for(const s of ['dialog[open]','100dvh','overflow-y:auto!important','min-height:44px','#pon-phone','#invader.iv-playing #iv-view','min-height:48px!important','main.playing #arena'])assert(css.includes(s),s);
assert(!css.includes('touch-action:none'));console.log('mobile layout static safeguards passed');
