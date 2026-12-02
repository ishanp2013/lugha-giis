import test from 'node:test';
import assert from 'node:assert/strict';
import { streakCalc, leagueFor, today } from '../social.mjs';

const day = offset => {
 const d = new Date(today() + 'T00:00:00Z');
 d.setUTCDate(d.getUTCDate() + offset);
 return d.toISOString().slice(0, 10);
};

test('streak counts consecutive days the student actually learned', () => {
 const { streak, longest } = streakCalc(new Set([day(-2), day(-1), day(0)]));
 assert.equal(streak, 3);
 assert.equal(longest, 3);
});

test('streak is kept while today is still open, and resets after a missed day', () => {
 assert.equal(streakCalc(new Set([day(-2), day(-1)])).streak, 2);
 const missed = streakCalc(new Set([day(-3), day(-2)]));
 assert.equal(missed.streak, 0);
 assert.equal(missed.longest, 2);
});

test('a streak freeze bought before a missed day bridges it without adding a day', () => {
 const { streak, frozen, left } = streakCalc(new Set([day(-3), day(-1), day(0)]), [day(-3)]);
 assert.equal(streak, 3);
 assert.deepEqual([...frozen], [day(-2)]);
 assert.equal(left, 0);
});

test('a freeze cannot rescue a day that was missed before it was bought', () => {
 const { streak, left } = streakCalc(new Set([day(-4), day(-1), day(0)]), [day(-1)]);
 assert.equal(streak, 2);
 assert.equal(left, 1);
});

test('unused freezes are kept and one freeze covers only one missed day', () => {
 assert.equal(streakCalc(new Set([day(0)]), [day(-5), day(-5)]).left, 2);
 const { streak } = streakCalc(new Set([day(-4), day(0)]), [day(-6)]);
 assert.equal(streak, 1);
});

test('weekly league tiers rise with XP', () => {
 assert.equal(leagueFor(0).tier, 'Bronze');
 assert.equal(leagueFor(120).tier, 'Silver');
 assert.equal(leagueFor(1500).tier, 'Diamond');
 assert.equal(leagueFor(1500).next, null);
});
