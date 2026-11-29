import assert from 'node:assert/strict';
import {resultLines} from '../js/common-result.js?v=115700';
assert.deepEqual(resultLines({coins:130,best:true,names:['仲間'],detail:'完了'}),['+130 ポンコイン','自己ベスト更新！','獲得：仲間','完了']);
assert.deepEqual(resultLines({coins:0}),[]);
assert.deepEqual(resultLines({practice:true,coins:100}),['練習モード：報酬対象外']);
assert.deepEqual(resultLines({coins:NaN,names:[null,'']}),[]);
console.log('result tests passed');
