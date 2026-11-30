const W=800,H=360,END=2490;
const phrases=[
 {x:270,y:278,ar:'مَرْحَبًا',en:'Hello'},
 {x:1120,y:265,ar:'شُكْرًا',en:'Thank you'},
 {x:1940,y:273,ar:'إِلَى اللِّقَاءِ',en:'See you later'}
];
const guides=[
 {x:85,ar:'مَرْحَبًا! اِجْمَعْ عِبَارَاتِ التَّحِيَّةِ الثَّلَاثَ.',en:'Hello! Collect the three greetings.'},
 {x:1030,ar:'أَحْسَنْتَ! تَابِعْ نَحْوَ الْبَوَّابَةِ.',en:'Well done! Continue toward the gate.'}
];
const terrain=[[0,340,490],[566,327,289],[945,340,470],[1502,319,330],[1914,334,666]];
const platforms=[[323,257,90],[476,283,102],[830,260,130],[1338,253,140],[1800,264,140],[2130,246,130]];
const coins=[[158,302],[344,230],[388,230],[683,300],[867,226],[1014,304],[1370,221],[1620,283],[1842,233],[2040,300],[2180,214],[2390,295]];
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));

export function mountGardens(root,{profile,speak}){
 const canvas=root.querySelector('#garden-canvas'),ctx=canvas.getContext('2d');
 const status=root.querySelector('#garden-status'),counter=root.querySelector('#garden-counter');
 const sign=root.querySelector('#garden-phrase'),translation=root.querySelector('#garden-translation');
 const end=root.querySelector('#garden-finish'),audio=root.querySelector('#garden-audio'),slow=root.querySelector('#garden-audio-slow');
 const assist=profile.mode!=='Normal'||profile.schoolAssist===true;
 const reduced=profile.motion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const controller=new AbortController(),{signal}=controller;
 const held=new Set(),found=new Set(),gold=new Set();
 let checkpoint=[54,310],player={x:54,y:310,vy:0,jumps:0},camera=0,elapsed=0,last=0,frameId,nearest=null,onMoving=false;
 let active=true,paused=false,finished=false,queuedJump=false;
 const press=key=>{if(key==='jump')queuedJump=true;else held.add(key);};
 const refreshCounter=()=>{counter.textContent=found.size+' / '+phrases.length+' phrases · '+gold.size+' / '+coins.length+' coins';};
 const say=message=>{status.textContent=message;};
 function resetPosition(){
  player={x:checkpoint[0],y:checkpoint[1],vy:0,jumps:0};
  camera=clamp(player.x-230,0,END-W+80);
  onMoving=false;
 }
 const moving=time=>[1406+Math.sin(time*1.8)*36,278,98];
 function update(dt){
  const old=player.y,previousPlatform=moving(elapsed);
  elapsed+=dt;
  const bridge=assist?[[490,340,76],[855,340,90],[1415,340,87],[1832,340,82]]:[];
  const carrier=moving(elapsed);
  const direction=+held.has('right')-+held.has('left');
  player.x=clamp(player.x+direction*(assist?140:200)*dt+(onMoving?carrier[0]-previousPlatform[0]:0),15,END);
  if(queuedJump&&player.jumps<2){
   player.vy=player.jumps===0?-425:-370;player.jumps++;
  }
  queuedJump=false;
  player.vy+=1080*dt;
  player.y+=player.vy*dt;
  onMoving=false;
  if(player.vy>=0){
   for(const ground of [...terrain,...platforms,...bridge,carrier]){
    const [x,y,w]=ground;
    if(player.x+9>x&&player.x-9<x+w&&old<=y&&player.y>=y){
     player.y=y;player.vy=0;player.jumps=0;onMoving=ground===carrier;break;
    }
   }
  }else if(player.jumps===0)player.jumps=1;
  if(player.y>H+85){resetPosition();say('Back at the last checkpoint. Your collected phrases are safe.');}
  if(player.x>=1030&&player.y===340&&checkpoint[0]<1030){checkpoint=[1030,340];say('Fountain checkpoint reached.');}
  if(player.x>=1560&&player.y===319&&checkpoint[0]<1560){checkpoint=[1560,319];say('Orchard checkpoint reached.');}
  let changed=false;
  for(const [index,phrase] of phrases.entries()){
   if(!found.has(index)&&Math.abs(player.x-phrase.x)<23&&Math.abs(player.y-17-phrase.y)<(assist?65:42)){
    found.add(index);changed=true;say('Phrase collected. '+phrase.en+'.');
   }
  }
  for(const [index,[x,y]] of coins.entries()){
   if(!gold.has(index)&&Math.abs(player.x-x)<16&&Math.abs(player.y-16-y)<22){gold.add(index);changed=true;}
  }
  if(changed)refreshCounter();
  const nearby=phrases.find(phrase=>Math.abs(player.x-phrase.x)<95)||guides.find(guide=>Math.abs(player.x-guide.x)<90);
  if(nearby!==nearest){
   nearest=nearby;sign.textContent=nearby?.ar||'';translation.textContent=nearby?.en||'';
   for(const button of [audio,slow]){button.disabled=!nearby;button.dataset.audioText=nearby?.ar||'';}
  }
  if(player.x>=2440&&found.size===phrases.length){
   finished=true;end.hidden=false;say('Greeting Gardens complete.');held.clear();
  }else if(player.x>=2440&&direction>0){
   say('The garden gate opens when you collect all three phrases.');
  }
  const target=clamp(player.x-230,0,END-W+80);
  camera=reduced?target:camera+(target-camera)*Math.min(1,dt*7);
 }
 function fill(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
 function oval(x,y,rx,ry,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
 }
 function draw(){
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#78bfdb');sky.addColorStop(1,'#eef2cf');
  fill(0,0,W,H,sky);
  oval(652,64,34,34,'#fff0b5');
  for(let i=-1;i<8;i++){
   const x=i*153-camera*.15;
   oval(x,290,148,98,'#97be9f');
   oval(x+64,310,112,73,'#6e9e81');
  }
  for(let i=0;i<27;i++){
   const x=i*105-camera*.62,y=272+(i%4)*8;
   if(x<-60||x>W+60)continue;
   fill(x-3,y-51,6,55,'#705a43');
   oval(x,y-55,20,30,'#436d54');oval(x-7,y-68,11,20,'#6c9b63');
  }
  ctx.save();ctx.translate(-camera,0);
  const paths=assist?[...terrain,[490,340,76],[855,340,90],[1415,340,87],[1832,340,82]]:terrain;
  for(const [x,y,w] of paths){
   fill(x,y,w,H-y,'#665040');fill(x,y,w,7,'#557c49');
   for(let j=x+12;j<x+w;j+=23){fill(j,y+14,8,2,'#917252');oval(j,y-4,3,2,'#e3b75d');}
  }
  for(const [x,y,w] of [...platforms,moving(elapsed)]){
   fill(x+3,y+6,w-6,12,'#5c453b');fill(x,y,w,8,'#bb925e');
   for(let j=x+10;j<x+w;j+=15)fill(j,y+1,1,6,'#7a573c');
  }
  for(const [i,[x,y]] of coins.entries())if(!gold.has(i)){
   oval(x,y,7,8,'#946733');oval(x-1,y-1,5,6,'#ffe186');
  }
  for(const [i,phrase] of phrases.entries())if(!found.has(i)){
   oval(phrase.x,phrase.y,14,17,'#366b6c');oval(phrase.x,phrase.y,11,13,'#a0e5b6');
   fill(phrase.x-2,phrase.y-8,4,15,'#285c5f');
  }
  for(const x of [1030,1560]){
   const ground=x===1030?340:319;
   fill(x,ground-35,4,35,'#5a4333');fill(x+4,ground-34,20,13,'#e3b66c');
  }
  for(const guide of guides){
   oval(guide.x,326,12,13,'#ab663d');oval(guide.x,307,9,10,'#d9a276');
   oval(guide.x,302,10,6,'#79593f');oval(guide.x,285,5,5,'#fff0b5');
  }
  fill(2461,245,13,89,'#594b5a');fill(2498,245,13,89,'#594b5a');
  fill(2461,237,50,15,found.size===phrases.length?'#e3b958':'#677483');
  const {x,y}=player;
  oval(x,y+1,13,4,'#322c3580');
  oval(x,y-13,11,13,'#174e76');oval(x,y-28,9,10,'#dca073');
  oval(x,y-32,10,6,'#153651');fill(x-3,y-9,6,10,'#e4b968');
  ctx.restore();
 }
 function size(){
  const width=canvas.getBoundingClientRect().width||W,scale=Math.min(3,devicePixelRatio||1);
  canvas.width=Math.round(width*scale);canvas.height=Math.round(canvas.width*H/W);
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);draw();
 }
 function frame(time){
  if(!active)return;
  const dt=last?Math.min(.025,(time-last)/1000):0;
  last=time;
  if(!paused&&!finished){update(dt);draw();}
  frameId=requestAnimationFrame(frame);
 }
 const keys={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',w:'jump',' ':'jump'};
 root.addEventListener('keydown',event=>{
  const key=keys[event.key];
  if(!key||event.target.closest('button'))return;
  event.preventDefault();if(!event.repeat)press(key);
 },{signal});
 document.addEventListener('keyup',event=>held.delete(keys[event.key]),{signal});
 root.querySelectorAll('[data-garden-control]').forEach(button=>{
  const key=button.dataset.gardenControl;
  button.addEventListener('pointerdown',event=>{button.setPointerCapture(event.pointerId);press(key);},{signal});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,()=>held.delete(key),{signal});
  button.addEventListener('keydown',event=>{if((event.key===' '||event.key==='Enter')&&!event.repeat){event.preventDefault();press(key);}},{signal});
  button.addEventListener('keyup',event=>{if(event.key===' '||event.key==='Enter')held.delete(key);},{signal});
 });
 const pause=root.querySelector('#garden-pause');
 function setPaused(value){paused=value;held.clear();queuedJump=false;pause.textContent=value?'Resume':'Pause';}
 pause.onclick=()=>{setPaused(!paused);canvas.focus({preventScroll:true});};
 root.querySelector('#garden-restart').onclick=()=>{
  found.clear();gold.clear();checkpoint=[54,310];resetPosition();setPaused(false);
  finished=false;end.hidden=true;refreshCounter();say('Find the three greeting phrases.');canvas.focus({preventScroll:true});
 };
 audio.onclick=()=>{if(nearest)speak(nearest.ar);};
 slow.onclick=()=>{if(nearest)speak(nearest.ar,'ar',false,true);};
 window.addEventListener('blur',()=>setPaused(true),{signal});
 const observer=new ResizeObserver(size);
 observer.observe(canvas);size();refreshCounter();
 frameId=requestAnimationFrame(frame);
 return ()=>{active=false;cancelAnimationFrame(frameId);controller.abort();observer.disconnect();};
}
