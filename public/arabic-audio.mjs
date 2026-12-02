const languageOf=code=>String(code).toLowerCase().split(/[-_]/)[0];

export function createSpeechService(device,{onState=()=>{},onUnavailable=()=>{},remote}={}){
 const synth=device.speechSynthesis;
 let finish=null,lastPitch=1,lastRate=.85,revision=0,recording=null,utterance=null,active=null,loading=null;
 const voices=language=>Array.from(synth?.getVoices()||[]).filter(voice=>languageOf(voice.lang)===language);
 function loadVoices(){
  if(!synth||loading)return loading;
  loading=new Promise(resolve=>{
   const finish=()=>{
    device.clearTimeout(timeout);
    synth.removeEventListener('voiceschanged',finish);
    loading=null;
    resolve();
   };
   const timeout=device.setTimeout(finish,1000);
   synth.addEventListener('voiceschanged',finish,{once:true});
  });
  return loading;
 }
 function update(status){
  if(status==='idle')active=null;
  onState(status,active);
 }
 function done(){const callback=finish;finish=null;if(callback)try{callback();}catch{/* callback errors must not break audio */}}
 function stop(){
  revision++;
  if(recording){recording.pause();recording.removeAttribute('src');recording.load();recording=null;}
  utterance=null;
  finish=null;
  synth?.cancel();
  update('idle');
 }
  /* Plays server-generated audio through Web Audio. It avoids blob: URLs, which some embedded browsers block. */
  async function playBuffer(bytes){
   const token=revision;
   const Ctx=device.AudioContext||device.webkitAudioContext;
   if(!Ctx)throw Error('Web Audio is unavailable');
   const ctx=new Ctx();
   let decoded;
   try{decoded=await ctx.decodeAudioData(bytes);}catch(error){ctx.close().catch(()=>{});throw error;}
   if(token!==revision){ctx.close().catch(()=>{});return;}
   const source=ctx.createBufferSource();
   source.buffer=decoded;
   source.playbackRate.value=Math.min(1.25,Math.max(.5,Number(lastRate)||.85));
   if(source.detune)source.detune.value=Math.round((lastPitch-1)*700);
   source.connect(ctx.destination);
   const player={
    paused:false,
    pause(){player.paused=true;void ctx.suspend();},
    play(){player.paused=false;return ctx.resume();},
    removeAttribute(){},
    load(){try{source.stop();}catch{/* already stopped */}ctx.close().catch(()=>{});}
   };
   source.onended=()=>{ctx.close().catch(()=>{});if(token===revision&&recording===player){recording=null;update('idle');done();}};
   recording=player;
   await ctx.resume();
   source.start();
   update('playing');
  }
 async function play(text,{language='ar',preferred='',rate=.85,recordingUrl,quiet=false,onDone,pitch=1}={}){
  text=String(text??'').trim();
  if(!text)return;
  stop();
  const token=revision;
  const speed=Math.min(1.25,Math.max(.5,Number(rate)||.85));
  lastRate=speed;
  lastPitch=Math.min(2,Math.max(.5,Number(pitch)||1));
  active=text;
  finish=typeof onDone==='function'?onDone:null;
  update('loading');
  if(recordingUrl&&typeof device.Audio==='function'){
   const clip=new device.Audio(recordingUrl);
   recording=clip;
   clip.playbackRate=speed;
   clip.onplaying=()=>{if(token===revision)update('playing');};
   clip.onended=()=>{if(token===revision){recording=null;update('idle');done();}};
   clip.onerror=()=>{
    if(token===revision&&recording===clip){recording=null;void generated();}
   };
   try{await clip.play();return;}catch{
    if(token!==revision||recording!==clip)return;
    recording=null;
   }
  }
  await generated();
  async function generated(){
   if(!voices(language).length)await loadVoices();
   if(token!==revision)return;
   const choices=voices(language);
   const voice=choices.find(v=>v.voiceURI===preferred)||choices.find(v=>v.default)||choices[0];
   if((!voice||typeof device.SpeechSynthesisUtterance!=='function')&&remote){
    try{
     const bytes=await remote(text,language);
     if(token!==revision)return;
     await playBuffer(bytes);
     return;
    }catch{
     if(token!==revision)return;
     recording=null;
    }
   }
   if(!voice||typeof device.SpeechSynthesisUtterance!=='function'){
    update('idle');
    done();
    if(!quiet)onUnavailable(language==='ar'?'No Arabic voice is available. Add an Arabic text-to-speech voice in your device settings.':'No English voice is available.');
    return;
   }
   utterance=new device.SpeechSynthesisUtterance(text);
   utterance.voice=voice;
   utterance.lang=voice.lang;
   utterance.rate=speed;
   utterance.pitch=lastPitch;
   utterance.onstart=()=>{if(token===revision)update('playing');};
   utterance.onend=()=>{if(token===revision){utterance=null;update('idle');done();}};
   utterance.onerror=event=>{
    if(token!==revision)return;
    utterance=null;update('idle');
    if(!['canceled','interrupted'].includes(event.error))done();
    if(!quiet&&!['canceled','interrupted'].includes(event.error))onUnavailable('Audio could not play on this device.');
   };
   try{synth.speak(utterance);}catch{
    utterance=null;update('idle');
    done();
    if(!quiet)onUnavailable('Audio could not play on this device.');
   }
  }
 }
 function toggle(){
  if(recording){
   if(recording.paused)void recording.play().catch(()=>stop());
   else{recording.pause();update('paused');}
  }else if(utterance&&synth.paused){synth.resume();update('playing');}
  else if(utterance&&synth.speaking){synth.pause();update('paused');}
 }
 return {voices,play,stop,toggle};
}
