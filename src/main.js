import {artworks,exhibitions} from './artworks.js';
import {extractHand,GestureEngine} from './gesture.js';
import {mapHandToDetectionZone} from './detection-zone.js';
import {getAimPoint} from './aim-assist.js';
import {CameraTracker} from './camera.js';
import {Effects} from './effects.js';

const $=id=>document.getElementById(id);
const ui={
  paneA:$('artPaneA'),paneB:$('artPaneB'),imageA:$('artImageA'),imageB:$('artImageB'),
  fallbackA:$('fallbackA'),fallbackB:$('fallbackB'),title:$('workTitle'),artist:$('workArtist'),
  kicker:$('workKicker'),index:$('workIndex'),counter:$('workCounter'),edition:$('editionNumber'),
  infoPanel:$('infoPanel'),cursor:$('trackingCursor'),sensor:$('sensorStatus'),sensorText:$('sensorText'),
  cameraPreview:$('cameraPreview'),handHighlight:$('handHighlight'),
  feedback:$('feedbackMessage'),feedbackText:$('feedbackText'),feedbackIcon:$('feedbackIcon'),
  idle:$('idleOverlay'),notice:$('appNotice')
};
const state={index:0,activePane:0,transitioning:false,infoOpen:false,mode:'demo',lastHandSeen:performance.now(),startedAt:performance.now(),lastDetected:null,noticeTimeout:null,feedbackTimeout:null,works:artworks,exhibition:null,lastPinchY:null,scrollTarget:null,hoveredTarget:null};
const effects=new Effects($('fxCanvas'),ui.cursor);
const twoDigit=n=>String(n).padStart(2,'0');
const galleryPanes=[{pane:ui.paneA,img:ui.imageA,mark:ui.fallbackA},{pane:ui.paneB,img:ui.imageB,mark:ui.fallbackB}];
const cache=new Map();

function preloadArtwork(art){
  if(cache.has(art.image))return cache.get(art.image);
  const task=new Promise(resolve=>{
    const pic=new Image();pic.referrerPolicy='no-referrer';
    const timeout=setTimeout(()=>resolve(null),6500);
    pic.onload=()=>{clearTimeout(timeout);resolve(pic)};
    pic.onerror=()=>{clearTimeout(timeout);resolve(null)};
    pic.src=art.image;
  });
  cache.set(art.image,task);return task;
}
function paintPane(target,idx){
  const art=state.works[idx];const nonce=Symbol();target.nonce=nonce;
  target.mark.classList.add('visible');target.img.src=art.fallback;
  target.img.alt=`Privremena ilustracija za djelo ${art.title}. Izvorna reprodukcija učitava se s interneta.`;
  preloadArtwork(art).then(pic=>{
    if(target.nonce!==nonce||!pic)return;
    target.img.src=pic.src;target.img.alt=art.alt;
    target.mark.classList.remove('visible');
  });
}
function updateArtworkMeta(){
  const art=state.works[state.index];
  ui.title.textContent=art.title;
  ui.kicker.innerHTML='';ui.kicker.append(document.createTextNode(art.style.toLocaleUpperCase('hr')));
  const square=document.createElement('span');square.className='tiny-square';ui.kicker.append(square,document.createTextNode(art.year));
  ui.artist.innerHTML='';ui.artist.append(document.createTextNode(art.author));
  const sep=document.createElement('span');sep.textContent='·';ui.artist.append(sep,document.createTextNode(art.museum));
  ui.index.innerHTML=`${twoDigit(state.index+1)} <span>/ ${twoDigit(state.works.length)}</span>`;
  if(ui.counter)ui.counter.innerHTML=`${twoDigit(state.index+1)} <small>/ ${twoDigit(state.works.length)}</small>`;
  if(ui.edition)ui.edition.textContent=twoDigit(state.index+1);
  $('infoHeading').textContent=art.title;
  $('infoStyle').textContent=art.style.toLocaleUpperCase('hr');
  $('infoArtist').textContent=`${art.author} · ${art.year}`;
  $('infoDescription').textContent=art.description;
  $('infoVisualDescription').textContent=art.visualDescription||`${art.alt} ${art.description}`;
  $('infoMuseum').textContent=art.museum;
  $('infoSource').href=art.source;
}
function selectExhibition(exhibitionId){
  state.exhibition=exhibitionId==='all'?null:exhibitions.find(exhibition=>exhibition.id===exhibitionId)||null;
  state.works=state.exhibition?artworks.filter(art=>art.exhibition===state.exhibition.id):artworks;
  if(!state.works.length)return;
  state.index=0;state.activePane=0;state.transitioning=false;
  closeInfo();
  galleryPanes.forEach((target,index)=>{
    target.pane.className=`art-pane${index===0?' active':''}`;
    target.nonce=Symbol();
  });
  paintPane(galleryPanes[0],0);
  updateArtworkMeta();
  $('homeScreen').hidden=true;
  $('gallery').hidden=false;
  $('galleryFooter').hidden=false;
  $('app').classList.remove('home-view');
  preloadArtwork(state.works[1%state.works.length]);
}
function showExhibitions(){
  closeInfo();
  $('gallery').hidden=true;
  $('galleryFooter').hidden=true;
  $('homeScreen').hidden=false;
  $('app').classList.add('home-view');
  state.lastPinchY=null;state.scrollTarget=null;
  clearHoveredTarget();
}
function renderExhibitions(){
  const grid=$('exhibitionGrid');
  for(const exhibition of exhibitions){
    const count=artworks.filter(art=>art.exhibition===exhibition.id).length;
    const cover=artworks.find(art=>art.exhibition===exhibition.id&&art.featured);
    if(!cover)throw new Error(`Missing featured artwork for exhibition "${exhibition.id}".`);
    const button=document.createElement('button');
    button.type='button';button.className='exhibition-card';button.dataset.exhibition=exhibition.id;
    button.style.setProperty('--card-image',`url("${cover.image}")`);
    const countLabel=document.createElement('span');countLabel.className='exhibition-card-count';countLabel.textContent=`${twoDigit(count)} DJELA`;
    const title=document.createElement('span');title.className='exhibition-card-title';title.textContent=exhibition.title;
    const description=document.createElement('span');description.className='exhibition-card-description';description.textContent=exhibition.description;
    button.append(countLabel,title,description);
    button.addEventListener('click',()=>selectExhibition(exhibition.id));
    grid.append(button);
  }
}
function navigate(direction,fromGesture=false){
  if($('gallery').hidden)return;
  if(state.infoOpen)closeInfo();
  if(state.transitioning)return;
  state.transitioning=true;
  const old=galleryPanes[state.activePane];const total=state.works.length;const nextIndex=(state.index+direction+total)%total;
  const newPane=galleryPanes[1-state.activePane];
  paintPane(newPane,nextIndex);
  newPane.pane.className='art-pane '+(direction===1?'enter-right':'enter-left');
  old.pane.className='art-pane active '+(direction===1?'exit-left':'exit-right');
  state.index=nextIndex;state.activePane=1-state.activePane;
  // Text updates coincide with new artwork entering the stage.
  setTimeout(updateArtworkMeta,220);
  const button=$(direction===1?'nextButton':'prevButton');
  button.classList.add('flash');setTimeout(()=>button.classList.remove('flash'),430);
  setTimeout(()=>{
    old.pane.className='art-pane';newPane.pane.className='art-pane active';
    state.transitioning=false;
    preloadArtwork(state.works[(state.index+1)%total]);preloadArtwork(state.works[(state.index-1+total)%total]);
  },660);
}
function openInfo(){state.infoOpen=true;ui.infoPanel.classList.add('open');ui.infoPanel.setAttribute('aria-hidden','false');}
function closeInfo(){state.infoOpen=false;state.lastPinchY=null;state.scrollTarget=null;ui.infoPanel.classList.remove('open');ui.infoPanel.setAttribute('aria-hidden','true');}
function toggleInfo(){state.infoOpen?closeInfo():openInfo();}
function clearHoveredTarget(){
  state.hoveredTarget?.classList.remove('gesture-hover');
  state.hoveredTarget=null;
}
function resolveAimPoint(x,y){
  const element=document.elementFromPoint(x*innerWidth,y*innerHeight);
  const directTarget=element?.closest('button:not(:disabled),a,[role="button"]');
  if(directTarget)return {x,y,target:directTarget};
  const targets=[...document.querySelectorAll('button:not(:disabled),a,[role="button"]')]
    .filter(target=>!target.closest('[aria-hidden="true"]'));
  return getAimPoint(x,y,targets,innerWidth,innerHeight,80,state.hoveredTarget);
}
function updateHoveredTarget(target){
  if(target===state.hoveredTarget)return;
  clearHoveredTarget();
  state.hoveredTarget=target;
  target?.classList.add('gesture-hover');
}
function scrollableAt(x,y){
  let element=document.elementFromPoint(x*innerWidth,y*innerHeight);
  while(element&&element!==document.body){
    const overflow=getComputedStyle(element).overflowY;
    if((overflow==='auto'||overflow==='scroll')&&element.scrollHeight>element.clientHeight)return element;
    element=element.parentElement;
  }
  return null;
}
function feedback(message,icon='✓',position){
  ui.feedbackText.textContent=message;ui.feedbackIcon.textContent=icon;
  ui.feedback.classList.remove('show');void ui.feedback.offsetWidth;ui.feedback.classList.add('show');
  clearTimeout(state.feedbackTimeout);state.feedbackTimeout=setTimeout(()=>ui.feedback.classList.remove('show'),1000);
  effects.pulse(position?.x??.5,position?.y??.46,message.includes('Sljedeće')?'next':message.includes('Prethodno')?'prev':'info');
}
function showNotice(message,time=5200){ui.notice.textContent=message;ui.notice.classList.add('show');clearTimeout(state.noticeTimeout);state.noticeTimeout=setTimeout(()=>ui.notice.classList.remove('show'),time);}
function setSensor(status,text){if(ui.sensor)ui.sensor.className='sensor-status'+(status?' '+status:'');if(ui.sensorText)ui.sensorText.textContent=text;}
function syncModeUI(){
  const isCamera=state.mode==='gesture';
  ui.cameraPreview.classList.toggle('visible',isCamera);
  if(!isCamera){
    clearHandHighlight();
  }
  $('modeButton').hidden=isCamera;
  $('modeButton').textContent='UKLJUČI KAMERU';
}
function updateHandUI(data){
  state.lastDetected=data;
  if(state.mode!=='gesture')return;
  if(!data.seen){
    ui.cursor.classList.remove('visible');
    clearHoveredTarget();state.lastPinchY=null;
    setSensor('searching','POMAKNITE RUKU UNUTAR OZNAČENE ZONE');
    return;
  }
  state.lastHandSeen=performance.now();ui.idle.classList.remove('show');
  ui.cursor.classList.add('visible');ui.cursor.classList.toggle('fist',data.shape==='fist');
  ui.cursor.style.setProperty('--progress',String(data.progress||0));
  const labels={point_left:'POKAZIVANJE LIJEVO',point_right:'POKAZIVANJE DESNO',open:'POKAZIVAČ',fist:'KLIK',pinch:'PINCH ZA POMICANJE',other:'RUKA PREPOZNATA'};
  const label=data.progress>.05?`PREPOZNAJEM · ${Math.round(data.progress*100)} %`:labels[data.shape]||'RUKA PREPOZNATA';
  $('cursorLabel').textContent=label;
  const sensorLabels={point_left:'POKAZIVANJE LIJEVO PREPOZNATO',point_right:'POKAZIVANJE DESNO PREPOZNATO',open:'POKAZIVAČ · POMIČITE RUKU',fist:'ZATVORENA ŠAKA · KLIK',pinch:'PINCH · POVUCITE ZA POMICANJE'};
  const aim=['open','fist'].includes(data.shape)?resolveAimPoint(data.x,data.y):{x:data.x,y:data.y,target:null};
  effects.point(aim.x,aim.y);updateHoveredTarget(aim.target);
  if(data.shape==='pinch'){
    state.scrollTarget ||= scrollableAt(data.x,data.y);
    if(state.scrollTarget&&state.lastPinchY!==null)state.scrollTarget.scrollTop-=(data.y-state.lastPinchY)*innerHeight;
    state.lastPinchY=data.y;
  }else{state.lastPinchY=null;state.scrollTarget=null;}
  setSensor('ready',sensorLabels[data.shape]||'RUKA PREPOZNATA');
  if(data.boxWidth<.075 && data.shape==='other')setSensor('searching','PRIBLIŽITE SE ILI OSVIJETLITE RUKU');
}
function onGesture(action,position){
  if(state.mode!=='gesture')return;
  if(action==='next'&&!$('gallery').hidden){feedback('Sljedeće djelo','→',position);navigate(1,true);}
  else if(action==='prev'&&!$('gallery').hidden){feedback('Prethodno djelo','←',position);navigate(-1,true);}
  else if(action==='info-open'&&!state.infoOpen&&!$('gallery').hidden){feedback('Informacije otvorene','✓',position);openInfo();}
  else if(action==='info-close'&&state.infoOpen&&!$('gallery').hidden){feedback('Informacije zatvorene','✓',position);closeInfo();}
  else if(action==='click'){
    const aim=resolveAimPoint(position.x,position.y);
    if(aim.target){feedback('Odabrano','✓',aim);aim.target.click();}
  }
}
const gestureEngine=new GestureEngine(updateHandUI,onGesture);
const handConnections=[
  [0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],
  [5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],
  [13,17],[17,18],[18,19],[19,20],[0,17]
];
function clearHandHighlight(){
  const context=ui.handHighlight.getContext('2d');
  context.clearRect(0,0,ui.handHighlight.width,ui.handHighlight.height);
}
function drawHandHighlight(landmarks,zone){
  const canvas=ui.handHighlight;
  const context=canvas.getContext('2d');
  const width=canvas.clientWidth,height=canvas.clientHeight;
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
  context.clearRect(0,0,width,height);
  if(zone){
    context.fillStyle='rgba(10,12,10,.48)';
    context.fillRect(0,0,width,zone.top*height);
    context.fillRect(0,zone.bottom*height,width,(1-zone.bottom)*height);
    context.fillRect(0,zone.top*height,zone.left*width,(zone.bottom-zone.top)*height);
    context.fillRect(zone.right*width,zone.top*height,(1-zone.right)*width,(zone.bottom-zone.top)*height);
    context.strokeStyle='rgba(212,188,137,.95)';
    context.lineWidth=2;
    context.strokeRect(zone.left*width,zone.top*height,(zone.right-zone.left)*width,(zone.bottom-zone.top)*height);
  }
  if(!landmarks?.length)return;
  context.strokeStyle='rgba(151,235,174,.9)';
  context.lineWidth=2;
  context.lineCap='round';
  for(const [from,to] of handConnections){
    context.beginPath();
    context.moveTo(landmarks[from].x*width,landmarks[from].y*height);
    context.lineTo(landmarks[to].x*width,landmarks[to].y*height);
    context.stroke();
  }
  context.fillStyle='#b9ffca';
  for(const point of landmarks){
    context.beginPath();
    context.arc(point.x*width,point.y*height,2.4,0,Math.PI*2);
    context.fill();
  }
}
const tracker=new CameraTracker($('cameraVideo'),(hands,t,zone)=>{
  const candidates=(hands||[]).map(landmarks=>{
    const detected=extractHand(landmarks);
    return {landmarks,hand:mapHandToDetectionZone(detected,zone)};
  }).filter(candidate=>candidate.hand);
  const selected=candidates[0]||null;
  drawHandHighlight(selected?.landmarks||null,zone);
  gestureEngine.update(selected?.hand||null,t,candidates.map(candidate=>candidate.hand),!$('gallery').hidden);
},status=>{
  setSensor('searching',status.toLocaleUpperCase('hr'));
});
async function startCamera(){
  if(state.mode==='gesture')return;
  state.mode='gesture';syncModeUI();gestureEngine.reset();setSensor('searching','POVEZUJEM KAMERU…');
  try{await tracker.start();if(state.mode!=='gesture'){tracker.stop();return;}state.lastHandSeen=performance.now();showNotice('Kamera je uključena. Stanite oko 2 metra od ekrana i držite ruke unutar označene zone.',4200);}
  catch(error){console.error(error);state.mode='demo';tracker.stop();gestureEngine.reset();ui.cursor.classList.remove('visible');setSensor('','DEMO NAČIN RADA');syncModeUI();showNotice('Kamera nije dostupna ili model nije učitan. '+(error?.message||'Provjerite dopuštenja i internetsku vezu.'),8500);}
}
function checkIdle(){
  if(state.mode!=='gesture')return;
  const t=performance.now();
  if(t-state.lastHandSeen>42000 && t-state.startedAt>42000){ui.idle.classList.add('show');}
}
setInterval(checkIdle,2000);
$('nextButton').addEventListener('click',()=>navigate(1));
$('prevButton').addEventListener('click',()=>navigate(-1));
$('collectionsButton').addEventListener('click',showExhibitions);
$('allWorksButton').addEventListener('click',()=>selectExhibition('all'));
$('closeInfoButton').addEventListener('click',closeInfo);
$('continueButton').addEventListener('click',closeInfo);
$('modeButton').addEventListener('click',startCamera);
$('fullscreenButton').addEventListener('click',async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(error){showNotice('Preglednik nije dopustio prikaz preko cijelog zaslona.')}});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(state.infoOpen)closeInfo();else if(ui.idle.classList.contains('show'))ui.idle.classList.remove('show');return;}
  if($('gallery').hidden)return;
  if(['ArrowLeft','ArrowRight','i','I'].includes(e.key)){
    e.preventDefault();ui.idle.classList.remove('show');
    if(e.repeat)return;
    if(e.key==='ArrowLeft'){feedback('Prethodno djelo','←');navigate(-1);}
    else if(e.key==='ArrowRight'){feedback('Sljedeće djelo','→');navigate(1);}
    else{feedback('Informacije','✓');toggleInfo();}
  }
});
window.addEventListener('pagehide',()=>tracker.stop());
renderExhibitions();
startCamera();
