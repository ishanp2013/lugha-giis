import test from 'node:test';
import assert from 'node:assert/strict';
import { levelNumber, xpForLevel } from '../public/levels.mjs';
import { useAccount } from '../public/account-storage.mjs';
import { dayKey } from '../public/rewards.mjs';

test('one level rule: level 2 at 50 XP, level 3 at 150', () => {
  assert.deepEqual([0, 49, 50, 149, 150].map(levelNumber), [1, 1, 2, 2, 3]);
  assert.equal(xpForLevel(2), 50);
});

test('the learning day changes at UAE midnight', () => {
  assert.equal(dayKey(new Date('2026-03-01T19:59:00Z')), '2026-03-01');
  assert.equal(dayKey(new Date('2026-03-01T20:00:00Z')), '2026-03-02');
});

test('rewards on a shared device stay with their own account', () => {
  const data = new Map();
  const storage = {
    getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), removeItem: k => data.delete(k),
    key: i => [...data.keys()][i], get length() { return data.size; }
  };
  useAccount('first', storage);
  storage.setItem('lugha-badges', '{"placed":1}');
  storage.setItem('lugha-practice-published', '[]');
  useAccount('second', storage);
  assert.equal(storage.getItem('lugha-badges'), null);
  assert.equal(storage.getItem('lugha-practice-published'), '[]');
  useAccount('first', storage);
  assert.equal(storage.getItem('lugha-badges'), '{"placed":1}');
});
