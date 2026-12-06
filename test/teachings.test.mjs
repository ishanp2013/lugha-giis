import test from 'node:test';
import assert from 'node:assert/strict';
import { TEACHINGS, teachingById, teachingIds } from '../public/teachings.mjs';

test('every teaching has the parts the player needs', () => {
 assert.ok(TEACHINGS.length >= 5);
 assert.equal(new Set(teachingIds).size, TEACHINGS.length, 'ids are unique');
 for (const t of TEACHINGS) {
  assert.ok(t.grade >= 0 && t.grade <= 12 && t.title && /[؀-ۿ]/.test(t.titleAr), t.id);
  assert.ok(t.objectives.length >= 2 && t.words.length >= 5 && t.reading.lines.length >= 4 && t.discuss.length >= 2, t.id + ' content');
  assert.ok(t.words.every(w => /[؀-ۿ]/.test(w.ar) && w.en), t.id + ' words are bilingual');
  assert.ok(t.reading.lines.every(l => /[؀-ۿ]/.test(l.ar) && l.en), t.id + ' reading is bilingual');
  assert.ok(t.questions.length >= 5, t.id + ' has practice');
  t.questions.forEach(x => {
   assert.ok(Number.isInteger(x.answer) && x.answer >= 0 && x.answer < x.options.length, t.id + ': answer index in range');
   assert.ok(new Set(x.options).size === x.options.length, t.id + ': no duplicate options');
   assert.ok(x.why, t.id + ': every question explains its answer');
  });
  assert.ok(t.pairs.items.length >= 4 && ['en-ar', 'ar-en'].includes(t.pairs.direction));
 }
});

test('lookup by id', () => {
 assert.equal(teachingById('g3-farm').grade, 3);
 assert.equal(teachingById('nope'), undefined);
});
