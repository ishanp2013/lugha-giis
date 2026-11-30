import test from 'node:test';
import assert from 'node:assert/strict';
import {createSpeechService} from '../public/arabic-audio.mjs';
import {recordingType} from '../pronunciation-storage.mjs';

test('Arabic voices load asynchronously and the preferred voice and rate are used',async()=>{
 const synth=new EventTarget();
 const english={lang:'en-US',voiceURI:'english',default:true};
 const arabic={lang:'ar-SA',voiceURI:'arabic'};
 let voices=[english],spoken;
 Object.assign(synth,{getVoices:()=>voices,cancel(){},speak(value){spoken=value;value.onstart();}});
 const states=[];
 const speech=createSpeechService({speechSynthesis:synth,SpeechSynthesisUtterance:class {
  constructor(text){this.text=text;}
 },setTimeout,clearTimeout},{onState:status=>states.push(status)});
 const playing=speech.play('مَرْحَبًا',{preferred:'arabic',rate:.6});
 assert.equal(spoken,undefined);
 voices=[english,arabic];
 synth.dispatchEvent(new Event('voiceschanged'));
 await playing;
 assert.equal(spoken.voice,arabic);
 assert.equal(spoken.lang,'ar-SA');
 assert.equal(spoken.rate,.6);
 assert.equal(states.at(-1),'playing');
 speech.stop();
 assert.equal(states.at(-1),'idle');
});

test('Arabic never falls back to an English voice',async()=>{
 const synth=new EventTarget();
 const spoken=[],messages=[];
 Object.assign(synth,{getVoices:()=>[{lang:'en-GB',voiceURI:'english'}],cancel(){},speak(value){spoken.push(value);}});
 const speech=createSpeechService({speechSynthesis:synth,SpeechSynthesisUtterance:class {},setTimeout,clearTimeout},{onUnavailable:message=>messages.push(message)});
 const playing=speech.play('شُكْرًا');
 synth.dispatchEvent(new Event('voiceschanged'));
 await playing;
 assert.equal(spoken.length,0);
 assert.match(messages[0],/No Arabic voice/);
});

test('recording validation accepts WAV and MP3 headers and rejects other files',()=>{
 assert.equal(recordingType(Buffer.from('RIFF0000WAVEfmt ')),'audio/wav');
 assert.equal(recordingType(Buffer.from('ID3abcdefghijklmn')),'audio/mpeg');
 assert.equal(recordingType(Buffer.from('<html>not audio</html>')),null);
});
