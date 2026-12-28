import assert from 'node:assert/strict';
import {getDetectionZone,mapHandToDetectionZone,smoothDetectionZone} from './detection-zone.js';

function pose({nose=.2,shoulders=.3,waist=.7,visibility=1}={}){
  const landmarks=Array.from({length:25},()=>({x:.5,y:.5,visibility}));
  landmarks[0].y=nose;
  landmarks[11]={...landmarks[11],x:.45,y:shoulders};
  landmarks[12]={...landmarks[12],x:.55,y:shoulders};
  landmarks[23]={...landmarks[23],x:.44,y:waist};
  landmarks[24]={...landmarks[24],x:.56,y:waist};
  return landmarks;
}

const zone=getDetectionZone(pose());
assert.deepEqual(zone,{left:.2,top:.1,right:.8,bottom:.7},'The zone should extend from estimated head top to waist');
assert.ok(Math.abs((zone.right-zone.left)/(zone.bottom-zone.top)-1)<1e-12,'Normalized zone dimensions should preserve the camera stream aspect ratio in pixels');
assert.equal(getDetectionZone(pose({visibility:.1})),null,'An unreliable pose should not calibrate the zone');
assert.equal(getDetectionZone(pose({shoulders:.65,waist:.7})),null,'A zone that is too short should be rejected');
const mappedTopRight=mapHandToDetectionZone({x:.8,y:.1,raised:false},zone);
assert.ok(Math.abs(mappedTopRight.x-1)<1e-12&&mappedTopRight.y===0&&mappedTopRight.raised,'The zone top-right maps to the interface top-right');
assert.equal(mapHandToDetectionZone({x:.5,y:.7,raised:false},zone).y,1,'The waist maps to the bottom of the interface');
assert.equal(mapHandToDetectionZone({x:.4,y:.71,raised:false},zone),null,'Hands outside the zone should be ignored');
assert.equal(mapHandToDetectionZone({x:.19,y:.5,raised:false},zone),null,'Hands beyond the sides of the zone should be ignored');
const smoothed=smoothDetectionZone(zone,{left:.3,top:.2,right:.9,bottom:.8});
for(const [edge,expected] of Object.entries({left:.24,top:.14,right:.84,bottom:.74})){
  assert.ok(Math.abs(smoothed[edge]-expected)<1e-12,`The ${edge} edge should be smoothed between pose samples`);
}

console.log('PASS: pose-based detection zone, full-height mapping, out-of-zone filtering, and smoothing');
