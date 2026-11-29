import assert from 'node:assert/strict';
import {reduced,canAnimateScreen} from '../js/common-motion.js';
assert.equal(reduced('1'),true);assert.equal(reduced('0',true),true);assert.equal(reduced('0'),false);assert.equal(reduced(null),false);
for(const id of ['welcome','playhub','ponstyle'])assert.equal(canAnimateScreen(id),true);
for(const id of ['game','battle','invader','race','golf','detective',null])assert.equal(canAnimateScreen(id),false);
console.log('motion checks passed');
