import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDARD_TEACHINGS } from '../public/standard-arabic.mjs';

const AR = /[؀-ۿ]/;
const LEVELS = ['Complete Beginner', 'Beginner', 'Intermediate'];

test('standard Arabic: 12 ordered courses with valid track fields', () => {
 assert.equal(STANDARD_TEACHINGS.length, 12);
 const ids = STANDARD_TEACHINGS.map(t => t.id);
 assert.equal(new Set(ids).size, 12, 'ids are unique');
 assert.deepEqual(STANDARD_TEACHINGS.map(t => t.order), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
 for (const t of STANDARD_TEACHINGS) {
  assert.match(t.id, /^std-\d\d-/, t.id);
  assert.equal(t.track, 'standard', t.id);
  assert.equal(t.grade, 0, t.id);
  assert.equal(t.source, 'Standard Arabic', t.id);
  assert.ok(LEVELS.includes(t.level), t.id + ' level');
  assert.ok(t.minutes >= 10 && t.minutes <= 15, t.id + ' minutes');
 }
 const lv = n => STANDARD_TEACHINGS[n - 1].level;
 for (const n of [1, 2, 3, 4]) assert.equal(lv(n), 'Complete Beginner');
 for (const n of [5, 6, 7, 8, 9]) assert.equal(lv(n), 'Beginner');
 for (const n of [10, 11, 12]) assert.equal(lv(n), 'Intermediate');
});

test('standard Arabic courses follow the teaching structure rules', () => {
 for (const t of STANDARD_TEACHINGS) {
  assert.ok(t.title && AR.test(t.titleAr) && AR.test(t.unitAr) && t.unit, t.id);
  assert.ok(t.objectives.length >= 2 && t.objectives.every(o => AR.test(o.ar) && o.en), t.id + ' objectives');
  assert.ok(AR.test(t.starter.ar) && t.starter.en && AR.test(t.identity.ar) && t.identity.en && AR.test(t.exit.ar) && t.exit.en, t.id + ' starter/identity/exit');
  assert.ok(t.words.length >= 8 && t.words.length <= 10, t.id + ' words');
  assert.ok(t.words.every(w => AR.test(w.ar) && w.en && !w.emoji), t.id + ' words are bilingual');
  assert.equal(t.reading.kind, 'dialogue', t.id);
  assert.ok(AR.test(t.reading.title.ar) && t.reading.title.en, t.id);
  const lines = t.reading.lines;
  assert.ok(lines.length >= 6 && lines.length <= 10, t.id + ' dialogue length');
  assert.ok(lines.every(l => AR.test(l.ar) && l.en && l.who), t.id + ' dialogue is bilingual with speakers');
  assert.equal(new Set(lines.map(l => l.who)).size, 2, t.id + ' two speakers');
  assert.ok(lines.every((l, i) => i === 0 || l.who !== lines[i - 1].who), t.id + ' speakers alternate');
  assert.ok(t.questions.length >= 6 && t.questions.length <= 8, t.id + ' questions');
  assert.ok(t.pairs.items.length >= 6 && ['en-ar', 'ar-en'].includes(t.pairs.direction), t.id + ' pairs');
  assert.ok(t.discuss.length >= 2 && t.discuss.length <= 3 && t.discuss.every(x => AR.test(x.ar) && x.en), t.id + ' discuss');
  const text = JSON.stringify(t);
  assert.ok(!/\p{Extended_Pictographic}/u.test(text), t.id + ' has no emoji');
 }
});

test('standard Arabic questions are well formed', () => {
 for (const t of STANDARD_TEACHINGS) {
  for (const x of t.questions) {
   const tag = t.id + ': ' + x.q.en;
   assert.ok(AR.test(x.q.ar) && x.q.en, tag + ' bilingual question');
   assert.ok(x.options.length >= 3 && x.options.length <= 4, tag + ' option count');
   assert.ok(Number.isInteger(x.answer) && x.answer >= 0 && x.answer < x.options.length, tag + ' answer index in range');
   assert.equal(new Set(x.options).size, x.options.length, tag + ' no duplicate options');
   assert.equal(x.options.filter((_, i) => i === x.answer).length, 1, tag + ' exactly one correct option');
   assert.ok(x.why && x.why.length > 5, tag + ' explains its answer');
  }
 }
});
