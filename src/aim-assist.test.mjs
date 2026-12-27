import assert from 'node:assert/strict';
import {getAimPoint} from './aim-assist.js';

function target(left,top,width,height){
  return {getBoundingClientRect:()=>({left,top,right:left+width,bottom:top+height,width,height})};
}

const smallButton=target(100,100,24,24);
const aimed=getAimPoint(.05,.11,[smallButton],1000,800);
assert.equal(aimed.target,smallButton,'A nearby small control should attract the pointer');
assert.ok(aimed.x*1000>=104&&aimed.x*1000<=120,'The assisted point should land inside the button horizontally');
assert.ok(aimed.y*800>=104&&aimed.y*800<=120,'The assisted point should land inside the button vertically');

const far=getAimPoint(.5,.5,[smallButton],1000,800);
assert.equal(far.target,null,'Controls outside the assist radius should not affect free cursor movement');
assert.deepEqual({x:far.x,y:far.y},{x:.5,y:.5},'The unassisted cursor position should remain unchanged');

const nearby=target(168,100,24,24);
assert.equal(getAimPoint(.15,.14,[smallButton,nearby],1000,800).target,nearby,'The nearest control should win when targets are close');
assert.equal(getAimPoint(.15,.14,[smallButton,nearby],1000,800,80,smallButton).target,smallButton,'The current target should remain stable near a target boundary');

const direct=getAimPoint(.11,.14,[smallButton],1000,800);
assert.equal(direct.target,smallButton,'A cursor already over a control should retain that target');
assert.deepEqual({x:direct.x,y:direct.y},{x:.11,y:.14},'A cursor already within a control should not be moved');

console.log('PASS: nearby target snapping, free movement, target selection, and stable hovering');
