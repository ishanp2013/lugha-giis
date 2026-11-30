const languageOf=code=>String(code).toLowerCase().split(/[-_]/)[0];

export function createSpeechService(device,{onState=()=>{},onUnavailable=()=>{}}={}){
 const synth=device.speechSynthesis;
 let revision=0,recording=null,utterance=null,active=null,loading=null;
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
 function stop(){
  revision++;
  if(recording){recording.pause();recording.removeAttribute('src');recording.load();recording=null;}
  utterance=null;
  synth?.cancel();
  update('idle');
 }
 async function play(text,{language='ar',preferred='',rate=.85,recordingUrl,quiet=false}={}){
  text=String(text??'').trim();
  if(!text)return;
  stop();
  const token=revision;
  const speed=Math.min(1.25,Math.max(.5,Number(rate)||.85));
  active=text;
  update('loading');
  if(recordingUrl&&typeof device.Audio==='function'){
   const clip=new device.Audio(recordingUrl);
   recording=clip;
   clip.playbackRate=speed;
   clip.onplaying=()=>{if(token===revision)update('playing');};
   clip.onended=()=>{if(token===revision){recording=null;update('idle');}};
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
   if(!voice||typeof device.SpeechSynthesisUtterance!=='function'){
    update('idle');
    if(!quiet)onUnavailable(language==='ar'?'No Arabic voice is available. Add an Arabic text-to-speech voice in your device settings.':'No English voice is available.');
    return;
   }
   utterance=new device.SpeechSynthesisUtterance(text);
   utterance.voice=voice;
   utterance.lang=voice.lang;
   utterance.rate=speed;
   utterance.onstart=()=>{if(token===revision)update('playing');};
   utterance.onend=()=>{if(token===revision){utterance=null;update('idle');}};
   utterance.onerror=event=>{
    if(token!==revision)return;
    utterance=null;update('idle');
    if(!quiet&&!['canceled','interrupted'].includes(event.error))onUnavailable('Audio could not play on this device.');
   };
   try{synth.speak(utterance);}catch{
    utterance=null;update('idle');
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
