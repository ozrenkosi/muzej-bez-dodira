import assert from 'node:assert/strict';
import {extractHand,selectHand,GestureEngine} from './gesture.js';

function makeEngine(){
  const events=[],states=[];
  const eng=new GestureEngine(s=>states.push(s),(type,p)=>events.push(type));
  return {eng,events,states};
}
function pose(eng,shape,start,duration=360,raised=true){
  for(let t=start;t<=start+duration;t+=30){
    eng.update({x:.5,y:.5,shape,fingers:shape==='open'?4:0,boxWidth:.12,raised},t);
  }
}
function updatePair(eng,distance,t,shape='open',raised=true,y=.42){
  const pair=[
    {x:.5-distance/2,y,raised,shape,fingers:4,boxWidth:.12},
    {x:.5+distance/2,y,raised,shape,fingers:4,boxWidth:.12}
  ];
  eng.update(pair[0],t,pair);
}
function spreadFromTogether(eng,start,raised=true,y=.42){
  for(let t=start;t<=start+300;t+=30)updatePair(eng,.16,t,'open',raised,y);
  for(let t=start+330,distance=.23;t<=start+450;t+=30,distance+=.07)updatePair(eng,distance,t,'open',raised,y);
}
function bringTogether(eng,start){
  for(let t=start,distance=.58;t<=start+180;t+=30,distance-=.07)updatePair(eng,distance,t);
}
function landmarksFor(shape,verticalOffset=0){
  const points=Array.from({length:21},()=>({x:.5,y:.5}));
  points[0]={x:.5,y:.8};
  const fingers=[
    {mcp:5,pip:6,dip:7,tip:8,x:.42},
    {mcp:9,pip:10,dip:11,tip:12,x:.47},
    {mcp:13,pip:14,dip:15,tip:16,x:.53},
    {mcp:17,pip:18,dip:19,tip:20,x:.59}
  ];
  for(const finger of fingers){
    const extended=shape==='open'||shape==='pinch'||(shape.startsWith('point_')&&finger.mcp===5);
    points[finger.mcp]={x:finger.x,y:.55};
    points[finger.pip]=extended
      ?{x:finger.x,y:.47}
      :{x:finger.x,y:.47};
    points[finger.dip]=extended
      ?{x:finger.x,y:.4}
      :{x:finger.x+.025,y:.51};
    points[finger.tip]=extended
      ?{x:finger.x,y:.33}
      :{x:finger.x+.025,y:.53};
  }
  points[4]={x:.35,y:.55};
  if(shape==='point_left'){
    points[6]={x:.5,y:.55};points[7]={x:.57,y:.55};points[8]={x:.64,y:.55};
  }else if(shape==='point_right'){
    points[6]={x:.34,y:.55};points[7]={x:.27,y:.55};points[8]={x:.2,y:.55};
  }else if(shape==='pinch'){
    points[4]={x:.42,y:.34};points[8]={x:.42,y:.33};
  }
  return points.map(point=>({x:point.x,y:point.y+verticalOffset}));
}

assert.equal(extractHand(landmarksFor('point_left')).shape,'point_left','Horizontal point-left pose should be recognized');
assert.equal(extractHand(landmarksFor('point_right')).shape,'point_right','Horizontal point-right pose should be recognized');
assert.equal(extractHand(landmarksFor('open')).shape,'open','Open palm should be recognized');
assert.equal(extractHand(landmarksFor('fist')).shape,'fist','Closed fist should be recognized');
assert.equal(extractHand(landmarksFor('pinch')).shape,'pinch','Pinched thumb and index finger should be recognized');
assert.equal(extractHand(landmarksFor('open')).raised,true,'A hand in the upper frame should be marked as raised');
assert.equal(extractHand(landmarksFor('open',.15)).raised,false,'A hand hanging low in frame should not be marked as raised');
assert.equal(selectHand([landmarksFor('open',.15),landmarksFor('point_right')]).hand.shape,'point_right','A raised hand should be selected over a lowered hand');

const left=makeEngine();pose(left.eng,'point_left',1000);
assert.deepEqual(left.events,['prev'],'Pointing left should navigate to the previous artwork');
pose(left.eng,'point_left',1400,600);
assert.deepEqual(left.events,['prev'],'Holding one pose should not repeat its action');
pose(left.eng,'other',2100,210);
pose(left.eng,'point_right',2400);
assert.deepEqual(left.events,['prev','next'],'Pointing right should navigate to the next artwork');

const open=makeEngine();pose(open.eng,'open',1000);
assert.deepEqual(open.events,[],'Open palm should move the cursor without activating a control');
pose(open.eng,'open',1400);
assert.deepEqual(open.events,[],'Holding an open palm should not activate a control');
const pinch=makeEngine();pose(pinch.eng,'pinch',1000);
assert.deepEqual(pinch.events,[],'Pinching should be reserved for dragging and scrolling, not clicking');

const spread=makeEngine();spreadFromTogether(spread.eng,1000);
assert.deepEqual(spread.events,['info-open'],'Moving two hands apart after holding them together should open information once');
for(let t=1480;t<=1600;t+=30)updatePair(spread.eng,.58,t);
assert.deepEqual(spread.events,['info-open'],'Holding hands apart should not repeat the information action');
bringTogether(spread.eng,1810);
assert.deepEqual(spread.events,['info-open','info-close'],'Returning hands together should close the information panel');
spreadFromTogether(spread.eng,2020);
assert.deepEqual(spread.events,['info-open','info-close','info-open'],'The spread gesture should be reusable after closing');
const lowerSpread=makeEngine();spreadFromTogether(lowerSpread.eng,1000,false,.82);
assert.deepEqual(lowerSpread.events,['info-open'],'The two-hand gesture should work in the lower part of the frame');
bringTogether(lowerSpread.eng,1480);
assert.deepEqual(lowerSpread.events,['info-open','info-close'],'Bringing hands together should close the panel at any frame height');
const handDropout=makeEngine();spreadFromTogether(handDropout.eng,1000);
handDropout.eng.update({x:.5,y:.42,raised:true,shape:'open',fingers:4,boxWidth:.12},1480);
bringTogether(handDropout.eng,1810);
assert.deepEqual(handDropout.events,['info-open','info-close'],'A brief lost second hand should not cancel the closing gesture');
const alreadyApart=makeEngine();
for(let t=1000;t<=1600;t+=30)updatePair(alreadyApart.eng,.58,t);
assert.deepEqual(alreadyApart.events,[],'Hands first detected apart should not open information');
const closedSpread=makeEngine();
for(let t=1000;t<=1300;t+=30)updatePair(closedSpread.eng,.16,t,'other');
for(let t=1330,distance=.23;t<=1450;t+=30,distance+=.07)updatePair(closedSpread.eng,distance,t,'other');
assert.deepEqual(closedSpread.events,[],'Opening information requires two open palms');

const fist=makeEngine();pose(fist.eng,'fist',1000);
assert.deepEqual(fist.events,['click'],'Closed fist should click once');
pose(fist.eng,'fist',1400,600);
assert.deepEqual(fist.events,['click'],'Holding a closed fist should not repeat its click');
const lowered=makeEngine();pose(lowered.eng,'open',1000,360,false);
assert.deepEqual(lowered.events,[],'A recognized pose with a lowered hand should not trigger an action');
pose(lowered.eng,'open',1500);
assert.deepEqual(lowered.events,[],'Raising the open hand should still only move the cursor');
const lowerClick=makeEngine();pose(lowerClick.eng,'fist',1000,360,false);
assert.deepEqual(lowerClick.events,['click'],'The cursor should still click controls below the raised-hand zone');
const lowerSwipe=makeEngine();pose(lowerSwipe.eng,'point_right',1000,360,false);
assert.deepEqual(lowerSwipe.events,[],'Directional swipes should remain restricted to raised hands');
const bottomCursor=makeEngine();bottomCursor.eng.update({x:.4,y:.92,raised:false,shape:'open',fingers:4,boxWidth:.12},1000);
assert.equal(bottomCursor.states.at(-1).seen,true,'A hand at the bottom of the frame should remain trackable');
assert.equal(bottomCursor.states.at(-1).y,.92,'The cursor state should preserve the full camera-frame vertical position');
const lost=makeEngine();lost.eng.update({x:.5,y:.5,shape:'open',fingers:4},1000);lost.eng.lose(1500);
assert.equal(lost.states.at(-1).seen,false,'Losing the hand should hide the tracking indicator');
console.log('PASS: gesture classification, full-height cursor and click, swipe gating, bidirectional spread, tracking reset');
