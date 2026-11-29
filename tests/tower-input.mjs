import assert from 'node:assert/strict';
import {pointerTarget,HANDLE_OFFSET} from '../js/tower-input.js?v=115700';
const b={left:10,top:20,width:160,height:260};
assert.deepEqual(pointerTarget({clientX:90,clientY:150},b,30),{x:160,y:260+HANDLE_OFFSET});
assert.equal(pointerTarget({clientX:0,clientY:150},b,30).x,30);
assert.equal(pointerTarget({clientX:200,clientY:150},b,30).x,290);
assert.equal(pointerTarget({clientX:90,clientY:0},b,30).y,508);
assert.equal(pointerTarget({clientX:90,clientY:400},b,30).y,42);
console.log('5 pointer mapping checks OK');
