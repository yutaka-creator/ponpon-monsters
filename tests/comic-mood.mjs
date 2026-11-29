import assert from 'node:assert/strict';
import {comicMood} from '../js/comic-mood.js';
import {episodes} from '../js/episodes.js';
for(const [line,kind] of [['ありがとう！','happy'],['寝よう','calm'],['大好き','love'],['どうして？','question'],['……','awkward'],['わあ！','surprise'],['こんにちは','neutral']])assert.equal(comicMood(line).kind,kind);
assert.equal(episodes.length,63);for(const ep of episodes)for(const line of ep.lines)assert.equal(typeof comicMood(line).symbol,'string');
console.log('comic mood: 7 examples and all 63 episodes passed');
