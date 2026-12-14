import test from 'node:test';
import assert from 'node:assert/strict';
import { GAMES, makeMatchRound, makeMemoryDeck, makeSentenceTiles, makeChoiceRound, scoreToStars } from '../public/minigames.mjs';

function seeded(seed = 1) {
 let s = seed >>> 0;
 return () => {
  s = (s + 0x6d2b79f5) >>> 0;
  let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
 };
}

const WORDS = ['kitab:book', 'qalam:pen', 'bab:door', 'bayt:house', 'walad:boy', 'bint:girl', 'shams:sun', 'qamar:moon'].map((p) => {
 const [ar, en] = p.split(':');
 return { ar: `${ar}-ar`, en };
});

test('GAMES lists the five kinds', () => {
 assert.deepEqual(GAMES.map((g) => g.kind), ['match', 'memory', 'build', 'listen', 'speed']);
 for (const g of GAMES) assert.ok(g.title && g.blurb && Number.isInteger(g.minWords));
});

test('match round is deterministic and pairs line up', () => {
 const a = makeMatchRound(WORDS, seeded(7));
 const b = makeMatchRound(WORDS, seeded(7));
 assert.deepEqual(a, b);
 assert.equal(a.pairs.length, 5);
 assert.equal(a.arabic.length, 5);
 assert.equal(a.english.length, 5);
 for (const p of a.pairs) {
  assert.equal(a.arabic.find((t) => t.id === p.id).text, p.ar);
  assert.equal(a.english.find((t) => t.id === p.id).text, p.en);
 }
 assert.equal(makeMatchRound(WORDS.slice(0, 4), seeded(2)).pairs.length, 4);
});

test('memory deck has two cards per pair', () => {
 const deck = makeMemoryDeck(WORDS, seeded(3), 6);
 assert.deepEqual(deck, makeMemoryDeck(WORDS, seeded(3), 6));
 assert.equal(deck.length, 12);
 assert.equal(new Set(deck.map((c) => c.id)).size, 12);
 const by = new Map();
 for (const c of deck) by.set(c.pairId, [...(by.get(c.pairId) || []), c]);
 assert.equal(by.size, 6);
 for (const cards of by.values()) {
  assert.deepEqual(cards.map((c) => c.side).sort(), ['ar', 'en']);
 }
 for (const c of deck) assert.ok(c.text);
});

test('sentence tiles are never already ordered', () => {
 const line = 'ana ahibbu al-madrasa kathiran';
 for (let seed = 1; seed <= 300; seed++) {
  const t = makeSentenceTiles(line, seeded(seed));
  assert.equal(t.tokens.length, 4);
  assert.deepEqual(t.answer, line.split(' '));
  assert.notDeepEqual(t.tokens.map((x) => x.text), t.answer);
  assert.deepEqual(t.order.map((id) => t.tokens.find((x) => x.id === id).text), t.answer);
 }
 // a random source that always yields the same value must still not return the solved order
 assert.notDeepEqual(makeSentenceTiles('a b c', () => 0).tokens.map((x) => x.text), ['a', 'b', 'c']);
 assert.notDeepEqual(makeSentenceTiles('a b', () => 0.99).tokens.map((x) => x.text), ['a', 'b']);
 assert.deepEqual(makeSentenceTiles(line, seeded(9)), makeSentenceTiles(line, seeded(9)));
});

test('choice round holds the target once with unique options', () => {
 for (let seed = 1; seed <= 100; seed++) {
  const target = WORDS[seed % WORDS.length];
  const r = makeChoiceRound(WORDS, target, seeded(seed));
  assert.equal(r.options.length, 4);
  assert.equal(r.options.filter((o) => o.ar === target.ar).length, 1);
  assert.equal(new Set(r.options.map((o) => o.en)).size, 4);
  assert.deepEqual(r.target, target);
 }
 assert.deepEqual(makeChoiceRound(WORDS, WORDS[0], seeded(5)), makeChoiceRound(WORDS, WORDS[0], seeded(5)));
});

test('stars thresholds', () => {
 assert.equal(scoreToStars(0, 8), 0);
 assert.equal(scoreToStars(1, 8), 0);
 assert.equal(scoreToStars(3, 8), 1);
 assert.equal(scoreToStars(6, 8), 2);
 assert.equal(scoreToStars(7, 8), 3);
 assert.equal(scoreToStars(8, 8), 3);
 assert.equal(scoreToStars(5, 0), 0);
});
