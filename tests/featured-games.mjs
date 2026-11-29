import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {featuredProgress} from '../js/featured-model.js?v=115407';
assert.deepEqual(featuredProgress([],['a','b'],null,null),{battle:'クリア 0/10体',detective:'解決 0/2事件',invader:'解放 STAGE 1/100'});assert.deepEqual(featuredProgress([0,0,9,10],['a','b'],['a','a','x'],{unlocked:999}),{battle:'クリア 2/10体',detective:'解決 1/2事件',invader:'解放 STAGE 100/100'});const html=readFileSync('index.html','utf8');for(const id of ['battle','detective','invader'])assert.equal([...html.matchAll(new RegExp(`data-feature-progress="${id}"`,'g'))].length,2);assert.equal(featuredProgress([],[],[],{unlocked:-3}).invader,'解放 STAGE 1/100');console.log('featured games passed');

assert.equal(featuredProgress(null,[],null,null).battle,"クリア 0/10体");
