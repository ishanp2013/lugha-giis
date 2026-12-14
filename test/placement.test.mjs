import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../public/placement.mjs';

const { PLACEMENT_BANK, createPlacement, SECTION_LABELS, LEVEL_BANDS } = P;
const SECTIONS = ['letters', 'vocab', 'grammar', 'reading', 'listening'];
const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const ARABIC = /[\u0600-\u06FF]/;

function run(policy, opts = {}) {
 const t = createPlacement({ random: seeded(7), ...opts });
 const byId = Object.fromEntries(PLACEMENT_BANK.map(b => [b.id, b]));
 const asked = [];
 while (!t.done) {
  const qn = t.next();
  const src = byId[qn.id];
  asked.push(src);
  t.answer(qn.id, policy(src) ? src.answer : null);
 }
 return { t, asked, result: t.result() };
}

test('bank validity', () => {
 assert.ok(PLACEMENT_BANK.length >= 45);
 assert.equal(new Set(PLACEMENT_BANK.map(b => b.id)).size, PLACEMENT_BANK.length);
 for (const b of PLACEMENT_BANK) {
  assert.ok(SECTIONS.includes(b.section));
  assert.ok(b.difficulty >= 1 && b.difficulty <= 5);
  assert.ok(b.options.length >= 3 && b.options.length <= 4);
  assert.equal(b.options.filter(o => o === b.answer).length, 1);
  assert.equal(new Set(b.options).size, b.options.length);
  if (b.prompt !== '') assert.match(b.prompt, ARABIC);
  assert.ok(b.ask);
  assert.equal(b.audio, b.section === 'listening');
  assert.doesNotMatch(JSON.stringify(b), /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u);
 }
 const positions = new Set(PLACEMENT_BANK.map(b => b.options.indexOf(b.answer)));
 assert.ok(positions.size >= 3);
});

test('section and difficulty coverage', () => {
 for (const s of SECTIONS) {
  const items = PLACEMENT_BANK.filter(b => b.section === s);
  assert.ok(items.length >= 8, s);
  assert.deepEqual([...new Set(items.map(i => i.difficulty))].sort(), [1, 2, 3, 4, 5], s);
 }
 assert.deepEqual(Object.keys(SECTION_LABELS), SECTIONS);
 assert.equal(LEVEL_BANDS.length, 4);
});

test('always right reaches Advanced, always wrong Complete Beginner', () => {
 const hi = run(() => true).result;
 assert.equal(hi.level, 'Advanced');
 assert.ok(hi.score >= 660 && hi.score <= 800);
 const lo = run(() => false).result;
 assert.equal(lo.level, 'Complete Beginner');
 assert.equal(lo.score, 200);
});

test('learner who only knows difficulty<=2 lands low', () => {
 for (const seed of [1, 2, 3, 4, 5]) {
  const { result } = run(b => b.difficulty <= 2, { random: seeded(seed) });
  assert.ok(['Beginner', 'Complete Beginner'].includes(result.level), `${seed}: ${result.level} ${result.score}`);
 }
});

test('theta moves up on correct and down on wrong', () => {
 const t = createPlacement({ random: seeded(3) });
 const q1 = t.next();
 const before = t.result().theta;
 assert.equal(before, 2.5);
 t.answer(q1.id, PLACEMENT_BANK.find(b => b.id === q1.id).answer);
 const up = t.result().theta;
 assert.ok(up > 2.5);
 const q2 = t.next();
 t.answer(q2.id, null);
 assert.ok(t.result().theta < up);
});

test('every section asked at least twice, progress and length', () => {
 const { asked, t, result } = run(b => b.difficulty % 2 === 1);
 for (const s of SECTIONS) assert.ok(asked.filter(a => a.section === s).length >= 2, s);
 assert.equal(asked.length, 14);
 assert.equal(new Set(asked.map(a => a.id)).size, 14);
 assert.deepEqual(t.progress(), { answered: 14, total: 14 });
 assert.equal(t.next(), null);
 assert.equal(result.total, 14);
});

test('next() hides the answer and shuffles a copy', () => {
 const t = createPlacement({ random: seeded(9) });
 const q = t.next();
 assert.ok(!('answer' in q));
 const src = PLACEMENT_BANK.find(b => b.id === q.id);
 assert.deepEqual([...q.options].sort(), [...src.options].sort());
 assert.ok(src.answer);
 assert.equal(t.next().id, q.id);
 const r = t.answer(q.id, src.answer);
 assert.equal(r.correct, true);
 assert.equal(typeof r.explanation, 'string');
});

test('result shape and score range', () => {
 const { result } = run(b => b.difficulty <= 3);
 for (const k of ['score', 'level', 'theta', 'correct', 'total', 'sections', 'strengths', 'weaknesses', 'summary']) assert.ok(k in result, k);
 assert.ok(Number.isInteger(result.score) && result.score >= 200 && result.score <= 800);
 assert.ok(result.theta >= 1 && result.theta <= 5);
 assert.deepEqual(Object.keys(result.sections), SECTIONS);
 for (const s of SECTIONS) {
  const x = result.sections[s];
  assert.ok(x.correct <= x.total && x.pct >= 0 && x.pct <= 100);
 }
 assert.equal(Object.values(result.sections).reduce((a, x) => a + x.total, 0), 14);
 assert.equal(typeof result.summary, 'string');
 const fresh = createPlacement().result();
 assert.ok(fresh.score >= 200 && fresh.score <= 800);
});

test('deterministic with seeded random', () => {
 const a = run(b => b.difficulty <= 3, { random: seeded(42) }).asked.map(x => x.id);
 const b = run(b => b.difficulty <= 3, { random: seeded(42) }).asked.map(x => x.id);
 assert.deepEqual(a, b);
});

test('legacy exports still work', () => {
 assert.equal(P.PLACEMENT_QUESTIONS.length, 8);
 assert.equal(P.levelFor(0), 'Complete Beginner');
 assert.equal(P.levelFor(8), 'Advanced');
 for (const l of ['Complete Beginner', 'Beginner', 'Intermediate', 'Advanced']) assert.ok(P.LEVEL_NOTES[l]);
 assert.equal(typeof P.savedPlacement, 'function');
 assert.equal(typeof P.savePlacement, 'function');
 assert.doesNotThrow(() => P.savePlacement({ anything: 1 }));
 assert.equal(P.shuffled([1, 2, 3]).length, 3);
});
