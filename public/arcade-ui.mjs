import { arcadeBoard, arcadeStep, cabinets, width, height } from './arcade-engine.mjs';

const tile=44;
const ident='ABCD';
const logicalWidth=width*tile,logicalHeight=height*tile;
const keyboard={ArrowUp:'n',ArrowDown:'s',ArrowLeft:'w',ArrowRight:'e',w:'n',a:'w',s:'s',d:'e',' ':'x'};
const center=point=>point.map(n=>n*tile+tile/2);

const themes={
 maze:['#1e3442','#101c25','#698892'],
 dash:['#917453','#533c2a','#eac286'],
 invaders:['#162b52','#100f29','#859cef'],
 snake:['#3d5d44','#1d322a','#99bb79'],
 blocks:['#374959','#202b36','#80a3b5'],
 cross:['#526049','#363e39','#b7bf8c'],
 ninja:['#5b4549','#262337','#db9e86'],
 launch:['#4f5876','#282e42','#a3b4dc'],
 quest:['#5e704c','#263c32','#abc376'],
 race:['#4f5761','#252b34','#d1dbda']
};
function gradient(ctx,x,y,x2,y2,from,to){
 const result=ctx.createLinearGradient(x,y,x2,y2);
 result.addColorStop(0,from);result.addColorStop(1,to);
 return result;
}
function slab(ctx,x,y,w,h,r,fill){
 ctx.fillStyle=fill;
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
}
function glow(ctx,x,y,r,inner,outer){
 const light=ctx.createRadialGradient(x-r*.24,y-r*.33,1,x,y,r);
 light.addColorStop(0,inner);light.addColorStop(1,outer);
 ctx.fillStyle=light;
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
}
function shadow(ctx,x,y,w){
 ctx.fillStyle='#060c1570';
 ctx.beginPath();ctx.ellipse(x,y+8,w,w*.35,0,0,Math.PI*2);ctx.fill();
}
function scenery(board,ctx,soft){
 const [near,far,accent]=soft?['#cee1ec','#a7c4d6','#ecf9ff']:themes[board.game]||themes.maze;
 ctx.fillStyle=gradient(ctx,0,0,logicalWidth,logicalHeight,near,far);
 ctx.fillRect(0,0,logicalWidth,logicalHeight);
 if(board.game==='race'||board.game==='cross'||board.game==='dash'){
  const vertical=board.game!=='cross';
  ctx.fillStyle=soft?'#8fa9bb':'#2d343b';
  if(vertical)ctx.fillRect(57,0,logicalWidth-114,logicalHeight);
  else ctx.fillRect(0,54,logicalWidth,logicalHeight-108);
  ctx.strokeStyle=soft?'#ddebf1':'#e3dbc6';
  ctx.lineWidth=2;
  ctx.setLineDash([11,13]);
  ctx.beginPath();
  for(const lane of [1,2]){
   const x=57+(logicalWidth-114)*lane/3,y=54+(logicalHeight-108)*lane/3;
   if(vertical){ctx.moveTo(x,0);ctx.lineTo(x,logicalHeight);}
   else{ctx.moveTo(0,y);ctx.lineTo(logicalWidth,y);}
  }
  ctx.stroke();ctx.setLineDash([]);
 }
 ctx.globalAlpha=soft?.075:.14;
 ctx.fillStyle=accent;
 for(let i=0;i<250;i++){
  const x=(i*139+board.seed*11)%logicalWidth,y=(i*71+Math.floor(i/9)*5)%logicalHeight;
  ctx.fillRect(x,y,1+i%4,1+i%2);
 }
 ctx.globalAlpha=1;
 board.map.forEach((row,y)=>[...row].forEach((cell,x)=>{
  const left=x*tile,top=y*tile;
  if(cell==='#'){
   slab(ctx,left+1,top+5,tile-2,tile-6,5,soft?'#657f93':'#101a21');
   slab(ctx,left+2,top+2,tile-4,tile-9,4,gradient(ctx,left,top,left+tile,top+tile,soft?'#e0eef4':'#80939c',soft?'#9eb9cb':'#3b505d'));
   ctx.strokeStyle=soft?'#7898ad66':'#243743aa';
   ctx.lineWidth=1;ctx.beginPath();
   ctx.moveTo(left+4,top+17);ctx.lineTo(left+tile-4,top+17);
   ctx.moveTo(left+tile/2,top+3);ctx.lineTo(left+tile/2,top+17);
   ctx.moveTo(left+tile*.32,top+18);ctx.lineTo(left+tile*.32,top+tile-9);ctx.stroke();
  }else if(board.game==='maze'&&!board.dots.has(y*width+x)){
   glow(ctx,left+tile/2,top+tile/2,2,soft?'#2c637d':'#ffe4a0',soft?'#2c637d':'#b18a4e');
  }
 }));
}
function vehicle(ctx,x,y,paint){
 shadow(ctx,x,y,12);
 for(const side of [-1,1])for(const end of [-1,1])slab(ctx,x+side*8-2,y+end*8-3,5,7,2,'#141a23');
 slab(ctx,x-8,y-15,16,30,5,gradient(ctx,x-8,y,x+8,y,'#d9ebf6',paint));
 slab(ctx,x-5,y-7,10,10,3,'#182d45');
 slab(ctx,x-5,y-13,3,3,1,'#fff3b8');
 slab(ctx,x+2,y-13,3,3,1,'#fff3b8');
}
function stage(board,canvas,soft,player=board.player){
 const ctx=canvas.getContext('2d');
 scenery(board,ctx,soft);
 if(board.game==='maze'){
  if(!board.orbUsed)glow(ctx,...center(board.orb),8,'#f0ffff','#0285ac');
  if(!board.assist){const [x,y]=center(board.enemy);shadow(ctx,x,y,13);glow(ctx,x,y,12,'#ffc875','#8c3426');slab(ctx,x-6,y-2,12,4,2,'#4e1f18');}
 }
 if(board.game!=='maze'&&!board.assist)for(const point of board.hazards||[]){
  const [x,y]=center(point);
  if(board.game==='cross'||board.game==='race')vehicle(ctx,x,y,'#ae5b35');
  else{shadow(ctx,x,y,11);slab(ctx,x-9,y-8,18,16,3,gradient(ctx,x-9,y-8,x+9,y+8,'#eab673','#66432c'));slab(ctx,x-7,y-2,14,3,1,'#ffe293');}
 }
 if(board.projectile)glow(ctx,...center(board.projectile),5,'#ecffff','#0087c7');
 if(board.rival)vehicle(ctx,...center(board.rival),'#e15244');
 board.targets.forEach((point,i)=>{
  const [x,y]=center(point);
  shadow(ctx,x,y,17);
  glow(ctx,x,y,17,'#fff3cf','#9b7037');
  glow(ctx,x,y,13,soft?'#fff8e8':'#ffe9b5','#d3a85c');
  ctx.font='800 17px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2f2622';
  ctx.fillText(ident[i],x,y+1);
 });
 if(board.shield)glow(ctx,...center(board.player),18,'#91efff','#0c92b9');
 for(const part of board.trail)glow(ctx,...center(part),8,'#a9df94','#267053');
 const [x,y]=center(player);
 if(board.game==='launch'){
  ctx.strokeStyle='#d2ecff';ctx.lineWidth=2;ctx.setLineDash([3,5]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...center([board.angle/3,3]));ctx.stroke();ctx.setLineDash([]);
 }
 if(board.game==='race'||board.game==='cross')vehicle(ctx,x,y,'#2e8bd0');
 else if(board.game==='blocks'){
  const w=board.rotated?12:29,h=board.rotated?29:12;
  shadow(ctx,x,y,13);
  slab(ctx,x-w/2,y-h/2,w,h,3,gradient(ctx,x,y-h/2,x,y+h/2,'#adf4ff','#216e9d'));
 }else if(board.game==='invaders'||board.game==='launch'){
  shadow(ctx,x,y,13);
  ctx.fillStyle=gradient(ctx,x-12,y,x+12,y,'#d3edf9','#4a80af');
  ctx.beginPath();ctx.moveTo(x,y-16);ctx.lineTo(x+13,y+9);ctx.lineTo(x+4,y+6);ctx.lineTo(x-4,y+6);ctx.lineTo(x-13,y+9);ctx.closePath();ctx.fill();
  glow(ctx,x,y-2,4,'#deffff','#166da3');
 }else if(board.game==='maze'){
  shadow(ctx,x,y,13);
  ctx.save();ctx.translate(x,y);
  ctx.rotate({e:0,s:Math.PI/2,w:Math.PI,n:-Math.PI/2}[board.direction]||0);
  const bite=soft?.22:.14+(board.tick%3)*.18;
  ctx.fillStyle=gradient(ctx,-11,-12,10,13,'#ffe2a1','#c8752e');
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,13,bite,Math.PI*2-bite);ctx.closePath();ctx.fill();
  glow(ctx,1,-6,2,'#524023','#2f221f');
  ctx.restore();
 }else{
  shadow(ctx,x,y,13);
  glow(ctx,x,y+3,11,board.game==='snake'?'#bfe7a4':'#82d3ff',board.game==='snake'?'#216f50':'#0d426c');
  glow(ctx,x,y-6,8,'#fff3ce','#b58142');
  slab(ctx,x-5,y-7,10,4,2,'#254858');
 }
}
export function mountArcade(root,{gameRun,profile,api,speak,onFinish,notify}){
 const canvas=root.querySelector('#arcade-canvas');
 if(!canvas||!gameRun.next)return ()=>{};
 canvas.width=logicalWidth;canvas.height=logicalHeight;
 const soft=profile.mode!=='Normal'||profile.motion;
 const {config}=gameRun;
 const maze=config.game==='maze';
 const interval=[210,160,125,95][config.level]+(soft?55:0);
 const newBoard=()=>arcadeBoard(config.game,gameRun.next.options.length,config.seed,gameRun.turn,config.level,config.assist);
 let board=newBoard(), inputs='', active=true, paused=false, waiting=false, held=null, direction=null, clock=0;
 let previousPlayer=board.player,smoothUntil=0,swipeStart;
 const abort=new AbortController(), {signal}=abort;
 const status=root.querySelector('#arcade-status'), score=root.querySelector('#arcade-score'), pause=root.querySelector('#arcade-pause');
 const audio=root.querySelector('#arcade-audio');
 const confirm=document.createElement('dialog');
 confirm.className='arcade-confirm';
 confirm.setAttribute('aria-labelledby','arcade-confirm-title');
 confirm.innerHTML='<h2 id="arcade-confirm-title"></h2><bdi lang="ar" dir="rtl" class="ar"></bdi><p>Would you like to confirm your answer?</p><div class="row"><button type="button" class="btn" data-confirm>Yes, confirm answer</button><button type="button" class="btn outline" data-decline autofocus>No, continue playing</button></div>';
 if(maze)root.querySelector('.arcade-frame').append(confirm);
 const drawPlayer=time=>{
  if(!maze||soft||!smoothUntil)return board.player;
  const fraction=Math.max(0,Math.min(1,1-(smoothUntil-time)/interval));
  return board.player.map((value,index)=>previousPlayer[index]+(value-previousPlayer[index])*fraction);
 };
 const describe=()=>{
  root.querySelector('#arcade-prompt').textContent=gameRun.next.prompt;
  root.querySelectorAll('[data-rune]').forEach((item,i)=>{item.hidden=i>=gameRun.next.options.length;item.querySelector('bdi').textContent=gameRun.next.options[i]||'';});
  root.querySelector('#arcade-checkpoint').textContent='Checkpoint '+(gameRun.position+1)+' / '+gameRun.total;
  if(audio){
   audio.querySelector('[data-question-audio]').dataset.audioText=gameRun.next.prompt;
   audio.querySelectorAll('[data-option-audio]').forEach((button,index)=>{
    button.hidden=index>=gameRun.next.options.length;
    button.dataset.audioText=gameRun.next.options[index]||'';
   });
  }
 };
 audio?.addEventListener('click',event=>{
  const control=event.target.closest('[data-audio-text]');
  if(control?.dataset.audioText)void speak(control.dataset.audioText,/\p{Script=Arabic}/u.test(control.dataset.audioText)?'ar':'en');
 },{signal});
 const draw=(time=performance.now())=>{
  const cssWidth=canvas.getBoundingClientRect().width||logicalWidth;
  const pixels=Math.round(cssWidth*Math.min(3,window.devicePixelRatio||1));
  const pixelHeight=Math.max(1,Math.round(pixels*logicalHeight/logicalWidth));
  if(canvas.width!==pixels||canvas.height!==pixelHeight){
   canvas.width=pixels;canvas.height=pixelHeight;
  }
  canvas.getContext('2d').setTransform(pixels/logicalWidth,0,0,pixelHeight/logicalHeight,0,0);
  stage(board,canvas,soft,drawPlayer(time));
  score.textContent=gameRun.score+board.score;
  canvas.setAttribute('aria-label',cabinets[config.game].title+' playfield. Player at column '+(board.player[0]+1)+', row '+(board.player[1]+1)+'.');
 };
 const setPause=value=>{
  paused=value;held=null;
  pause.textContent=value?'Resume':'Pause';
  status.textContent=value?'Paused.':'Game resumed.';
 };
 async function send(){
  waiting=true;held=null;direction=null;
  try{
   const result=await api('arcade/move',{id:gameRun.id,turn:gameRun.turn,inputs});
   if(!active)return;
   Object.assign(gameRun,result);
   if(result.done){onFinish(result);return;}
   board=newBoard();previousPlayer=board.player;smoothUntil=0;inputs='';describe();draw();
   status.textContent=result.correct?([3,5].includes(result.combo)?'Combo bonus! Next checkpoint.':'Correct. Next checkpoint.'):'That option does not match the prompt. Try another rune.';
  }catch(error){
   if(!active)return;
   status.textContent=error.message;
   board=newBoard();previousPlayer=board.player;smoothUntil=0;inputs='';draw();
  }finally{waiting=false;}
 }
 function move(action){
  if(!active||paused||waiting||board.hit!==null)return;
  if(inputs.length>=2500){board=newBoard();inputs='';status.textContent='Checkpoint restarted.';}
  const bumps=board.bumps;
  previousPlayer=board.player;
  arcadeStep(board,action);inputs+=action;
  if(maze&&action!=='.')board.direction=action;
  smoothUntil=maze&&board.bumps===bumps?performance.now()+interval:0;
  draw();
  if(bumps!==board.bumps)status.textContent='Obstacle hit. Back at the checkpoint.';
  if(board.hit!==null){
   if(!maze){void send();return;}
   direction=null;
   confirm.querySelector('h2').textContent='You selected Option '+ident[board.hit]+'.';
   const word=gameRun.next.options[board.hit];
   const choice=confirm.querySelector('bdi');choice.textContent=word;choice.lang=/\p{Script=Arabic}/u.test(word)?'ar':'en';choice.dir='auto';
   smoothUntil=0;draw();
   confirm.showModal();
  }
 }
 function decline(){
  confirm.close();
  arcadeStep(board,'c');inputs+='c';
  canvas.focus({preventScroll:true});
  status.textContent='Choose any direction to keep playing.';
 }
 confirm.querySelector('[data-decline]').addEventListener('click',decline,{signal});
 confirm.querySelector('[data-confirm]').addEventListener('click',()=>{confirm.close();canvas.focus({preventScroll:true});void send();},{signal});
 confirm.addEventListener('cancel',event=>{event.preventDefault();decline();},{signal});
 function input(action){
  if(!maze){move(action);return;}
  if(!['n','e','s','w'].includes(action)||paused||waiting||confirm.open)return;
  direction=action;
  clock=performance.now();
  move(action);
 }
 function frame(time){
  if(!active)return;
  if(!paused&&!waiting&&!confirm.open&&time-clock>=interval){
   clock=time;
   if(maze){if(direction)move(direction);}
   else if(!config.assist||held||board.projectile||board.launch)move(held||'.');
  }
  if(maze&&!soft&&smoothUntil&&time<=smoothUntil+20&&!paused&&!confirm.open)draw(time);
  request=requestAnimationFrame(frame);
 }
 root.querySelectorAll('[data-move]').forEach(control=>{
  const action=control.dataset.move;
  control.addEventListener('click',()=>input(action),{signal});
 });
 if(maze){
  canvas.tabIndex=0;
  canvas.style.touchAction='none';
  canvas.addEventListener('pointerdown',event=>{swipeStart=[event.clientX,event.clientY];canvas.setPointerCapture(event.pointerId);},{signal});
  canvas.addEventListener('pointerup',event=>{
   if(!swipeStart)return;
   const dx=event.clientX-swipeStart[0],dy=event.clientY-swipeStart[1];swipeStart=null;
   if(Math.max(Math.abs(dx),Math.abs(dy))>=14)input(Math.abs(dx)>Math.abs(dy)?dx<0?'w':'e':dy<0?'n':'s');
  },{signal});
  canvas.addEventListener('pointercancel',()=>{swipeStart=null;},{signal});
 }
 if(config.game==='ninja')canvas.addEventListener('pointerup',event=>{
  const rect=canvas.getBoundingClientRect();
  const x=Math.floor((event.clientX-rect.left)*width/rect.width),y=Math.floor((event.clientY-rect.top)*height/rect.height);
  const dx=x-board.player[0],dy=y-board.player[1];
  if(Math.abs(dx)+Math.abs(dy)>1)move(Math.abs(dx)>=Math.abs(dy)?(dx<0?'w':'e'):(dy<0?'n':'s'));
  else move('x');
 },{signal});
 pause.addEventListener('click',()=>setPause(!paused),{signal});
 document.addEventListener('keydown',event=>{
  if(!active||confirm.open||event.altKey||event.ctrlKey||event.metaKey||event.target.closest('input,select,textarea'))return;
  if(event.key.toLowerCase()==='p'){event.preventDefault();if(!event.repeat)setPause(!paused);return;}
  const action=keyboard[event.key]||keyboard[event.key.toLowerCase()];
  if(!action||(action==='x'&&event.target.closest('button,a')))return;
  event.preventDefault();
  if(!event.repeat){held=action==='x'?null:action;input(action);}
 },{signal});
 document.addEventListener('keyup',event=>{if(held===(keyboard[event.key]||keyboard[event.key.toLowerCase()]))held=null;},{signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)setPause(true);},{signal});
 window.addEventListener('blur',()=>{if(!paused)setPause(true);},{signal});
 const resize=new ResizeObserver(()=>draw());
 resize.observe(canvas.parentElement);
 window.addEventListener('resize',()=>draw(),{signal});
 describe();draw();
 let request=requestAnimationFrame(frame);
 return ()=>{active=false;cancelAnimationFrame(request);abort.abort();resize.disconnect();if(confirm.open)confirm.close();};
}
