import test from 'node:test';
import assert from 'node:assert/strict';
import { CALL_SCENES, CALL_CHARACTERS, sceneById, characterById } from '../public/call-data.mjs';
import { PERSONA } from '../public/cast.mjs';
import { pickVoice } from '../public/arabic-audio.mjs';

test('every call place has an opening line, hints and its own look', () => {
 assert.ok(CALL_SCENES.length >= 8);
 assert.equal(new Set(CALL_SCENES.map(s => s.id)).size, CALL_SCENES.length);
 CALL_SCENES.forEach(scene => {
  assert.ok(/[؀-ۿ]/.test(scene.open.ar), scene.id + ' opens in Arabic');
  assert.ok(scene.open.tr && scene.open.en && scene.goal);
  assert.ok(scene.hints.length >= 2 && scene.hints.every(h => /[؀-ۿ]/.test(h.ar)));
  assert.equal(scene.sky.length, 2);
 });
 assert.equal(sceneById('nowhere').id, CALL_SCENES[0].id, 'unknown places fall back safely');
});

test('every character can be called and has its own voice settings', () => {
 assert.equal(CALL_CHARACTERS.length, 5);
 CALL_CHARACTERS.forEach(c => {
  const persona = PERSONA[c.id];
  assert.ok(persona && persona.voice && ['f', 'm'].includes(persona.voice.gender), c.id + ' has a voice');
 });
 const slots = CALL_CHARACTERS.map(c => PERSONA[c.id].voice.gender + PERSONA[c.id].voice.slot);
 assert.equal(new Set(slots).size, 5, 'no two characters share a voice slot');
 assert.equal(characterById('???').id, 'noor');
});

test('voice picking prefers the right gender and natural voices, and spreads characters over voices', () => {
 const voices = [
  { name: 'Microsoft Hamed Online (Natural) - Arabic (Saudi Arabia)', voiceURI: 'h', lang: 'ar-SA' },
  { name: 'Microsoft Zariyah Online (Natural) - Arabic (Saudi Arabia)', voiceURI: 'z', lang: 'ar-SA' },
  { name: 'Robot Arabic', voiceURI: 'r', lang: 'ar-SA' }
 ];
 assert.equal(pickVoice(voices, '', { gender: 'f', slot: 0 }).voiceURI, 'z');
 assert.equal(pickVoice(voices, '', { gender: 'm', slot: 3 }).voiceURI, 'h');
 assert.equal(pickVoice(voices, 'r', undefined).voiceURI, 'r', 'a chosen voice is honoured when no character is speaking');
 assert.equal(pickVoice([], '', { gender: 'f' }), undefined);
 assert.equal(pickVoice([voices[2]], '', { gender: 'f', slot: 4 }).voiceURI, 'r', 'falls back to whatever voice exists');
});
