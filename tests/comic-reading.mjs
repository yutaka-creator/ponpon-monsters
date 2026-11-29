import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {episodes} from '../js/episodes.js';
const js=readFileSync('js/room.js','utf8'),css=readFileSync('css/theater.css','utf8');
assert.equal(episodes.length,63);for(const e of episodes){assert.equal(e.lines.length,4);assert.ok(e.lines.every(x=>typeof x==='string'&&x.trim()));}
for(const c of ['comic-dialogue-speaker','comic-dialogue-text']){assert.ok(js.includes(c));assert.ok(css.includes(c));}
assert.ok(js.includes('dialogue.textContent'));assert.ok(js.includes('p.append(speaker,dialogue)'));assert.ok(css.includes('font-size:17px'));assert.ok(css.includes('grid-template-columns:minmax(0,1fr)'));assert.ok(css.includes('min-height:44px'));
console.log('comic reading checks passed');
