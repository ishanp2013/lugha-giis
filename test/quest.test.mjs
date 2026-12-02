import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLevel, BIOMES, REGIONS, WORLD_COUNT, T } from '../public/quest-levels.mjs';
import { lessons } from '../public/content.mjs';

test('every adventure world builds with three word stations and a finish gate', () => {
 assert.equal(BIOMES.length, WORLD_COUNT);
 assert.ok(WORLD_COUNT >= 30, 'the adventure has at least 30 worlds');
 assert.equal(REGIONS.length * 5, WORLD_COUNT);
 assert.equal(new Set(BIOMES.map(b => b.name)).size, WORLD_COUNT, 'every world has its own name');
 BIOMES.forEach((_, index) => {
  const level = buildLevel(index, lessons);
  assert.equal(level.stations.length, 3);
  assert.ok(level.width > 100 * T, 'levels are long enough to be an adventure');
  assert.ok(level.goal.x > level.stations.at(-1).x1, 'the goal comes after the last station');
  level.stations.forEach(station => {
   assert.equal(station.tokens.filter(token => token.correct).length, 1, 'exactly one correct word');
   assert.equal(station.tokens.length, 3);
   assert.ok(station.barrier.h > 10 * T, 'the barrier cannot be jumped over');
  });
 });
});

test('levels are deterministic and word choices stay within the lesson content', () => {
 const a = buildLevel(2, lessons), b = buildLevel(2, lessons);
 assert.equal(a.width, b.width);
 assert.deepEqual(a.stations.map(s => s.item.id), b.stations.map(s => s.item.id));
 const known = new Set(lessons.flatMap(l => l.items.map(item => item.id)));
 a.stations.forEach(s => s.tokens.forEach(t => assert.ok(known.has(t.item.id))));
});

test('platforms never leave an unjumpable gap (more than 5 tiles without help)', () => {
 BIOMES.forEach((_, index) => {
  const level = buildLevel(index, lessons);
  const ground = level.platforms.filter(p => p.kind === 'ground').sort((p, q) => p.x - q.x);
  for (let i = 1; i < ground.length; i++) {
   const gap = ground[i].x - (ground[i - 1].x + ground[i - 1].w);
   if (gap <= 0) continue;
   const helped = level.platforms.some(p => p.kind === 'float' && p.x >= ground[i - 1].x + ground[i - 1].w - T && p.x <= ground[i].x)
    || level.movers.some(m => m.x0 >= ground[i - 1].x + ground[i - 1].w - T && m.x0 <= ground[i].x);
   assert.ok(helped || gap <= 5 * T, `world ${index + 1}: gap of ${gap / T} tiles at x=${ground[i - 1].x / T}`);
  }
 });
});
