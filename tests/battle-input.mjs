import assert from 'node:assert/strict';
import {createInput} from '../js/battle-input.js?v=115700';
const keys={},i=createInput(keys);i.press('p1','jump');i.press('p2','jump');i.press('ArrowUp','jump');i.release('p1');assert(keys.jump);i.release('p2');assert(keys.jump);i.release('ArrowUp');assert(!keys.jump);i.press('p3','attack');i.press('p4','left');assert(keys.attack&&keys.left);i.clear();assert(!keys.attack&&!keys.left);i.release('p3');assert(!keys.attack);console.log('input source regression passed');
