// Teški ML modul učitava se tek nakon korisnikova klika na "UKLJUČI KAMERU".
const VERSION='1.2.3';
const CDN=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}`;
const MODEL='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
export class CameraTracker {
  constructor(video,onHand,onStatus){this.video=video;this.onHand=onHand;this.onStatus=onStatus;this.running=false;this.landmarker=null;this.stream=null;this.raf=null;this.lastVideoTime=-1;this.lastInference=0;}
  async start(){
    if(this.running)return;
    if(!navigator.mediaDevices?.getUserMedia)throw new Error('Kamera zahtijeva HTTPS ili localhost i preglednik s podrškom za getUserMedia.');
    this.onStatus('Tražim dopuštenje za kameru…');
    try{
      this.stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}});
      this.video.srcObject=this.stream;
      await this.video.play();
      this.onStatus('Učitavam model za praćenje ruke…');
      if(!this.landmarker){
        const {FilesetResolver,HandLandmarker}=await import(`${CDN}/+esm`);
        const fileset=await FilesetResolver.forVisionTasks(`${CDN}/wasm`);
        try{
          this.landmarker=await HandLandmarker.createFromOptions(fileset,{baseOptions:{modelAssetPath:MODEL,delegate:'GPU'},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45});
        }catch(error){
          // CPU fallback for museum PCs without available WebGL.
          this.landmarker=await HandLandmarker.createFromOptions(fileset,{baseOptions:{modelAssetPath:MODEL,delegate:'CPU'},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45});
        }
      }
      this.running=true;this.lastVideoTime=-1;
      this.onStatus('Kamera aktivna · podignite ruku');
      this.loop();
    }catch(error){this.stop();throw error;}
  }
  loop=()=>{
    if(!this.running)return;
    const t=performance.now();
    if(this.video.readyState>=2 && this.video.currentTime!==this.lastVideoTime && t-this.lastInference>30){
      this.lastVideoTime=this.video.currentTime;this.lastInference=t;
      try{
        const result=this.landmarker.detectForVideo(this.video,t);
        this.onHand(result.landmarks||[],t);
      }catch(error){
        console.error('Pogreška pri praćenju ruke:',error);
        this.onHand(null,t);
      }
    }
    this.raf=requestAnimationFrame(this.loop);
  };
  stop(){
    this.running=false;if(this.raf)cancelAnimationFrame(this.raf);
    this.raf=null;this.stream?.getTracks().forEach(t=>t.stop());this.stream=null;
    if(this.video){this.video.pause();this.video.srcObject=null;}
    this.onHand(null,performance.now());
  }
}
