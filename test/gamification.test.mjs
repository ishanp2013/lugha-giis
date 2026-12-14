import test from 'node:test';
import assert from 'node:assert/strict';
import { levelInfo, xpForLevel, BADGES, AVATARS } from '../public/rewards.mjs';
import { roadmapHTML } from '../public/roadmap.mjs';
import { buildScript } from '../public/talk.mjs';
import { styleFor } from '../public/modes.mjs';
import { STANDARD_TEACHINGS } from '../public/standard-arabic.mjs';

test('levels rise with XP and report progress inside the level', () => {
 assert.equal(levelInfo(0).level, 1);
 assert.equal(levelInfo(49).level, 1);
 assert.equal(levelInfo(50).level, 2);
 assert.equal(levelInfo(xpForLevel(6)).level, 6);
 const mid = levelInfo(100);
 assert.ok(mid.pct >= 0 && mid.pct < 100 && mid.into + mid.from === 100);
});

test('badges and avatars have unique ids and sensible unlocks', () => {
 assert.equal(new Set(BADGES.map(b => b.id)).size, BADGES.length);
 assert.equal(new Set(AVATARS.map(a => a.id)).size, AVATARS.length);
 assert.ok(AVATARS.some(a => a.level === 1));
 assert.ok(BADGES.every(b => typeof b.test === 'function' && b.title && b.desc));
});

test('roadmap marks done, current and locked stops in order', () => {
 const items = ['a', 'b', 'c', 'd'].map((id, i) => ({ id, title: 'Course ' + id, titleAr: '', pct: 0, done: i < 1 }));
 const html = roadmapHTML(items);
 assert.equal((html.match(/rm-node done/g) || []).length, 1);
 assert.equal((html.match(/rm-node current/g) || []).length, 1);
 assert.equal((html.match(/rm-node locked/g) || []).length, 2);
 assert.ok(html.includes('href="#teach/b"'));
 assert.ok(!html.includes('href="#teach/c"'), 'locked stops are not links');
 assert.equal(roadmapHTML([]), '');
});

test('every Standard Arabic course makes a conversation script with one right reply per turn', () => {
 for (const course of STANDARD_TEACHINGS) {
  const script = buildScript(course);
  assert.ok(script.length >= 4, course.id);
  for (const turn of script) {
   assert.ok(turn.options.length >= 3, course.id);
   assert.equal(turn.options.filter(o => o.ar === turn.reply.ar).length, 1, course.id);
  }
 }
});

test('the style defaults to playful for younger grades and focused for older ones', () => {
 assert.equal(styleFor({ grade: 3 }), 'explorer');
 assert.equal(styleFor({ grade: 10 }), 'focus');
});
