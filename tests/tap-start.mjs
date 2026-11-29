import assert from 'node:assert/strict';
import {canTapStart} from '../js/tap-start.js';
for(const label of ['スタート','START','▶ レーススタート','もう一度','もう一度遊ぶ','再開','再戦','再挑戦','次の対戦','最初から'])assert(canTapStart({label}));
for(const label of ['プレイ中','やり直す','道場を終了','ショット','ころころスタート！'])assert(!canTapStart({label}));
for(const key of ['disabled','hidden','playing','modal'])assert(!canTapStart({label:'スタート',[key]:true}));
assert(!canTapStart({label:'スタート',visible:false}));
console.log('tap start: 20 checks passed');
