// Posebna logika gesti, neovisna o prepoznavanju MediaPipe modela.
// Koordinate su normalizirane od 0 do 1 i zrcaljene tako da korisnikov
// pomak udesno izgleda kao pomak udesno i na prikazu.
const length = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const mean = (points) => ({x: points.reduce((s,p) => s+p.x,0)/points.length, y:points.reduce((s,p)=>s+p.y,0)/points.length});
const clamp = (n,min,max)=>Math.max(min,Math.min(max,n));
const RAISED_HAND_MAX_Y=.62;

export function extractHand(landmarks) {
  if (!landmarks || landmarks.length < 21) return null;
  const palm = mean([landmarks[0],landmarks[5],landmarks[9],landmarks[13],landmarks[17]]);
  // Fingertip distance compared to adjacent joint and palm joint distance.
  // Thumb excluded as it varies strongly with wrist rotation.
  const pairs = [[8,6,5],[12,10,9],[16,14,13],[20,18,17]];
  const extended = pairs.map(([tip,pip,mcp]) =>
    length(landmarks[tip],landmarks[mcp]) > length(landmarks[pip],landmarks[mcp]) * 1.38 &&
    length(landmarks[tip],landmarks[0]) > length(landmarks[pip],landmarks[0]) * 1.06
  );
  const openFingers = extended.filter(Boolean).length;
  const indexTip=landmarks[8],indexBase=landmarks[5];
  const thumbIndexDistance=length(landmarks[4],indexTip);
  const palmWidth=length(landmarks[5],landmarks[17]);
  const isPinching=openFingers>=2&&palmWidth>0&&thumbIndexDistance/palmWidth<.38;
  const isSingleIndex=extended[0]&&!extended.slice(1).some(Boolean);
  const isHorizontalPoint=isSingleIndex&&Math.abs(indexTip.x-indexBase.x)>Math.abs(indexTip.y-indexBase.y)*1.2;
  const pointDirection=1-indexTip.x < 1-indexBase.x ? 'left' : 'right';
  const shape=isPinching?'pinch':isHorizontalPoint?`point_${pointDirection}`:isSingleIndex?'other':openFingers>=3?'open':openFingers===0?'fist':'other';
  const xs=landmarks.map(p=>p.x), ys=landmarks.map(p=>p.y);
  return {x:1-palm.x, y:palm.y, raised:palm.y<=RAISED_HAND_MAX_Y, shape, fingers:openFingers, boxWidth:Math.max(...xs)-Math.min(...xs), boxHeight:Math.max(...ys)-Math.min(...ys)};
}

export function selectHand(hands) {
  const candidates=(hands||[])
    .map(landmarks=>({landmarks,hand:extractHand(landmarks)}))
    .filter(candidate=>candidate.hand);
  return candidates.find(candidate=>candidate.hand.raised)||candidates[0]||null;
}

export class GestureEngine {
  constructor(onState, onGesture, options={}) {
    this.onState=onState;this.onGesture=onGesture;
    this.options = {poseDuration:300,gestureCooldown:350,spreadTogetherDistance:.26,spreadApartDistance:.48,spreadDelta:.2,...options};
    this.reset();
  }
  reset(){
    this.history=[];this.smooth=null;this.cooldownUntil=0;
    this.poseStart=null;this.poseShape=null;this.poseArmed=true;
    this.resetSpreadGesture();
    this.seen=false;
  }
  lose(t=performance.now()) {
    this.history=[];this.smooth=null;this.poseStart=null;this.poseShape=null;this.poseArmed=true;
    if(this.spreadPhase!=='apart')this.resetSpreadGesture();
    if(this.seen){this.seen=false;this.onState({seen:false,shape:'none',progress:0,cooldown:0,x:0,y:0})}
  }
  resetSpreadGesture(){
    this.spreadPhase='together';this.spreadTogetherSince=null;this.spreadStartDistance=null;this.spreadArmed=false;this.spreadLastPairAt=null;
  }
  updateSpreadGesture(hands,t) {
    if(hands.length<2||hands[0].shape!=='open'||hands[1].shape!=='open'){
      if(this.spreadPhase!=='apart')this.resetSpreadGesture();
      return;
    }
    if(this.spreadPhase==='apart'&&this.spreadLastPairAt!==null&&t-this.spreadLastPairAt>1500)this.resetSpreadGesture();
    this.spreadLastPairAt=t;
    const distance=length(hands[0],hands[1]);
    if(this.spreadPhase==='together'){
      if(distance<=this.options.spreadTogetherDistance){
        if(this.spreadTogetherSince===null)this.spreadTogetherSince=t;
        if(t-this.spreadTogetherSince>=this.options.poseDuration){
          this.spreadArmed=true;this.spreadStartDistance=distance;
        }
        return;
      }
      this.spreadTogetherSince=null;
      if(this.spreadArmed&&distance>=this.options.spreadApartDistance&&distance-this.spreadStartDistance>=this.options.spreadDelta&&t>=this.cooldownUntil){
        this.spreadPhase='apart';this.spreadArmed=false;this.spreadStartDistance=distance;
        this.cooldownUntil=t+this.options.gestureCooldown;
        this.onGesture('info-open',{x:(hands[0].x+hands[1].x)/2,y:(hands[0].y+hands[1].y)/2,shape:'spread'});
      }
      return;
    }
    this.spreadStartDistance=Math.max(this.spreadStartDistance,distance);
    if(distance<=this.options.spreadTogetherDistance&&this.spreadStartDistance-distance>=this.options.spreadDelta){
      this.spreadPhase='together';this.spreadStartDistance=null;this.spreadTogetherSince=t;
      this.cooldownUntil=t+this.options.gestureCooldown;
      this.onGesture('info-close',{x:(hands[0].x+hands[1].x)/2,y:(hands[0].y+hands[1].y)/2,shape:'spread'});
    }
  }
  update(hand,t=performance.now(),hands=[hand],allowSpread=true) {
    if(!hand){this.lose(t);return}
    this.seen=true;
    const alpha = this.smooth ? .36 : 1;
    this.smooth={x:this.smooth ? this.smooth.x+(hand.x-this.smooth.x)*alpha:hand.x, y:this.smooth ? this.smooth.y+(hand.y-this.smooth.y)*alpha:hand.y};
    const x=this.smooth.x,y=this.smooth.y;
    this.history.push({x,y,t,shape:hand.shape});
    this.history=this.history.filter(p=>t-p.t<=520);
    const early=this.history.find(p=>t-p.t<=380) || this.history[0];
    const dx=x-early.x,dy=y-early.y;
    const motion=Math.hypot(dx,dy);
    const cooldown=Math.max(0,this.cooldownUntil-t);
    let progress=0;
    const actions={point_left:'prev',point_right:'next',fist:'click'};
    const canTrigger=hand.shape==='fist'||hand.raised;
    if(!canTrigger||!actions[hand.shape]){
      this.poseStart=null;this.poseShape=null;this.poseArmed=true;
    }else{
      if(this.poseShape!==hand.shape){
        this.poseShape=hand.shape;this.poseStart=t;this.poseArmed=true;
      }
      const poseElapsed=t-this.poseStart;
      progress=this.poseArmed?clamp(poseElapsed/this.options.poseDuration,0,1):0;
      if(this.poseArmed&&poseElapsed>=this.options.poseDuration&&cooldown===0){
        this.poseArmed=false;this.cooldownUntil=t+this.options.gestureCooldown;
        this.onGesture(actions[hand.shape],{x,y,shape:hand.shape});
        progress=0;
      }
    }
    if(allowSpread)this.updateSpreadGesture(hands.filter(Boolean),t);
    else this.resetSpreadGesture();
    this.onState({seen:true,raised:hand.raised,x,y,shape:hand.shape,fingers:hand.fingers,progress,motion:Math.round(motion*1000)/1000,cooldown:Math.max(0,this.cooldownUntil-t),boxWidth:hand.boxWidth});
  }
}
