import assert from 'node:assert/strict';
import {dailyHome,dailyLines} from '../js/phone-daily.js';
assert.equal(dailyLines.length,10);
const ids=new Set();for(let d=1;d<=10;d++){const a=dailyHome(new Date(2026,10,d,8));ids.add(a.id);assert.equal(a.id,dailyHome(new Date(2026,10,d,23)).id);assert.equal(a.line,dailyLines[a.id]);}assert.equal(ids.size,10);
for(const [h,p] of [[0,'night'],[4,'night'],[5,'morning'],[10,'morning'],[11,'day'],[17,'day'],[18,'night'],[23,'night']])assert.equal(dailyHome(new Date(2026,10,29,h)).period,p);
assert.notEqual(dailyHome(new Date(2026,10,30,23)).id,dailyHome(new Date(2026,11,1,0)).id);
console.log('phone daily passed');
