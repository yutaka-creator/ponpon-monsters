import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {episodes} from '../js/episodes.js';
import {profiles} from '../js/profiles.js';
import {comicMood} from '../js/comic-mood.js';
const m=new Map();globalThis.localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};globalThis.document={dispatchEvent(){}};
const s=await import('../js/save-store.js?v=115700');const d=await import('../js/device-backup.js?v=115700');
assert.equal(episodes.length,63);for(const e of episodes){assert.equal(e.ids.length,2);assert.equal(e.lines.length,4);for(const id of e.ids){assert.ok(profiles[id]);if(id>=29)assert.ok(existsSync(`assets/images/original-${id}.svg`));}for(const line of e.lines)assert.ok(comicMood(line).kind);}
const key='ponpon-catcher.theater.v1';s.write(key,JSON.stringify({lastEpisode:62,0:{read:true,favorite:true}}));const backup=d.exportDevice();s.write(key,'{}');d.importDevice(backup);assert.deepEqual(JSON.parse(s.read(key)),{lastEpisode:62,0:{read:true,favorite:true}});s.setOwner('other');assert.equal(s.read(key),null);
const src=readFileSync('js/room.js','utf8');assert.ok(src.includes('marks.lastEpisode??read'));assert.ok(src.includes('saved.lastEpisode!==activeEpisode'));assert.ok(src.includes('if(e.detail!=="theater"){activeEpisode=null;return;}'));
console.log('63 episodes / 252 panels, backup and navigation wiring checks passed');
