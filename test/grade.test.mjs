import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeNumber, tierFor, TIERS, GRADES } from '../public/grade.mjs';
import { buildLevel } from '../public/quest-levels.mjs';
import { lessons } from '../public/content.mjs';

test('grades map to four difficulty tiers', () => {
 assert.equal(gradeNumber('KG'), 0);
 assert.equal(gradeNumber('Grade 7'), 7);
 assert.equal(gradeNumber('Year 10'), 10);
 assert.equal(gradeNumber(''), 5);
 const names = GRADES.map(grade => tierFor({ grade }).id);
 assert.deepEqual([names[0], names[3], names[4], names[6], names[7], names[9], names[10], names[12]],
  ['explorer', 'explorer', 'adventurer', 'adventurer', 'champion', 'champion', 'master', 'master']);
 assert.equal(tierFor({}).id, 'adventurer', 'a missing grade falls back to the middle tier');
});

test('reading supports ease the tier by one step and keep questions gentle', () => {
 assert.equal(tierFor({ grade: 'Grade 11', mode: 'Dyslexia' }).id, 'champion');
 assert.equal(tierFor({ grade: 'Grade 2', simplified: true }).id, 'explorer');
 assert.equal(tierFor({ grade: 'Grade 11', mode: 'Dyslexia' }).difficulty, 'Gentle');
 assert.equal(tierFor({ grade: 'Grade 11', gradeLocked: true }).locked, true);
});

test('each tier builds a measurably different adventure', () => {
 const built = TIERS.map(tier => buildLevel(1, lessons, tier));
 assert.deepEqual(built.map(level => level.stations[0].tokens.length), [2, 3, 3, 4]);
 assert.ok(built[0].width < built[3].width, 'older grades get longer worlds');
 assert.ok(built[3].stations.every(station => station.listen), 'Master worlds are all listening challenges');
 assert.ok(built[0].stations.filter(station => station.listen).length < 3);
 built.forEach(level => level.stations.forEach(station => assert.equal(station.tokens.filter(t => t.correct).length, 1)));
 const speeds = tier => Math.max(0, ...buildLevel(2, lessons, tier).enemies.map(e => e.speed));
 assert.ok(speeds(TIERS[3]) > speeds(TIERS[1]), 'enemies are faster for older grades');
});
