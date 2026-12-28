import {getDetectionZone,smoothDetectionZone} from './detection-zone.js';

// Teški ML modul učitava se tek nakon korisnikova klika na "UKLJUČI KAMERU".
const VERSION='1.2.3';
const CDN=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}`;
const MODEL='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const POSE_MODEL='https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const POSE_INFERENCE_INTERVAL=1000/3;
export class CameraTracker {
  constructor(video,onHand,onStatus){this.video=video;this.onHand=onHand;this.onStatus=onStatus;this.running=false;this.landmarker=null;this.poseLandmarker=null;this.stream=null;this.raf=null;this.lastVideoTime=-1;this.lastInference=0;this.lastPoseInference=0;this.lastPoseSeen=0;this.detectionZone=null;}
  async start(){
    if(this.running)return;
    if(!navigator.mediaDevices?.getUserMedia)throw new Error('Kamera zahtijeva HTTPS ili localhost i preglednik s podrškom za getUserMedia.');
    this.onStatus('Tražim dopuštenje za kameru…');
    try{
      this.stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}});
      this.video.srcObject=this.stream;
      await this.video.play();
      this.onStatus('Učitavam model za praćenje ruke…');
      if(!this.landmarker||!this.poseLandmarker){
        const {FilesetResolver,HandLandmarker,PoseLandmarker}=await import(`${CDN}/+esm`);
        const fileset=await FilesetResolver.forVisionTasks(`${CDN}/wasm`);
        if(!this.landmarker)this.landmarker=await this.createWithFallback(HandLandmarker,fileset,{modelAssetPath:MODEL,runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45});
        if(!this.poseLandmarker)this.poseLandmarker=await this.createWithFallback(PoseLandmarker,fileset,{modelAssetPath:POSE_MODEL,runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.45,minPosePresenceConfidence:.45,minTrackingConfidence:.45});
      }
      this.running=true;this.lastVideoTime=-1;this.lastPoseInference=0;this.lastPoseSeen=0;this.detectionZone=null;
      this.onStatus('Kamera aktivna · pomaknite ruku unutar zone');
      this.loop();
    }catch(error){this.stop();throw error;}
  }
  async createWithFallback(Task,fileset,options){
    const {modelAssetPath,...taskOptions}=options;
    try{
      return await Task.createFromOptions(fileset,{baseOptions:{modelAssetPath,delegate:'GPU'},...taskOptions});
    }catch(error){
      // CPU fallback for devices without a working WebGL delegate.
      return Task.createFromOptions(fileset,{baseOptions:{modelAssetPath,delegate:'CPU'},...taskOptions});
    }
  }
  loop=()=>{
    if(!this.running)return;
    const t=performance.now();
    if(this.video.readyState>=2 && this.video.currentTime!==this.lastVideoTime && t-this.lastInference>30){
      this.lastVideoTime=this.video.currentTime;this.lastInference=t;
      try{
        if(t-this.lastPoseInference>=POSE_INFERENCE_INTERVAL){
          this.lastPoseInference=t;
          try{
            const pose=this.poseLandmarker.detectForVideo(this.video,t).landmarks?.[0];
            const nextZone=getDetectionZone(pose);
            if(nextZone){
              this.detectionZone=smoothDetectionZone(this.detectionZone,nextZone);
              this.lastPoseSeen=t;
            }else if(t-this.lastPoseSeen>4000){
              this.detectionZone=null;
            }
          }catch(error){
            console.error('Pogreška pri ažuriranju zone detekcije:',error);
            if(t-this.lastPoseSeen>4000)this.detectionZone=null;
          }
        }
        const result=this.landmarker.detectForVideo(this.video,t);
        this.onHand(result.landmarks||[],t,this.detectionZone);
      }catch(error){
        console.error('Pogreška pri praćenju ruke:',error);
        this.onHand(null,t,this.detectionZone);
      }
    }
    this.raf=requestAnimationFrame(this.loop);
  };
  stop(){
    this.running=false;if(this.raf)cancelAnimationFrame(this.raf);
    this.raf=null;this.stream?.getTracks().forEach(t=>t.stop());this.stream=null;
    if(this.video){this.video.pause();this.video.srcObject=null;}
    this.detectionZone=null;this.onHand(null,performance.now(),null);
  }
}
