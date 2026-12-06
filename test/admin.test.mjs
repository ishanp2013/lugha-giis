import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { temporaryPassword, validateCreateUser, createSettingsCache } from '../admin-tools.mjs';

const GRADES = ['KG', 'Grade 1', 'Grade 5'];

test('temporary passwords are readable and strong', () => {
 const seen = new Set();
 for (let i = 0; i < 200; i++) {
  const p = temporaryPassword();
  assert.match(p, /^[A-Za-z2-9]{4}-[A-Za-z2-9]{4}-[A-Za-z2-9]{4}$/);
  assert.ok(p.length >= 12);
  assert.ok(/[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p));
  assert.ok(!/[01OlI]/.test(p));
  seen.add(p);
 }
 assert.equal(seen.size, 200);
});

test('create-user input is validated', () => {
 const ok = validateCreateUser({ email: ' Ann@Example.Test ', name: ' Ann ', role: 'student', grade: 'Grade 5' }, GRADES);
 assert.deepEqual(ok.value, { email: 'ann@example.test', name: 'Ann', role: 'student', grade: 'Grade 5' });
 assert.deepEqual(validateCreateUser({ email: 'b@example.test', name: 'B', role: 'teacher', grade: 'Grade 5' }, GRADES).value.grade, '');
 for (const bad of [
  { email: 'nope', name: 'A', role: 'student' }, { email: 'a@b.test', name: '  ', role: 'student' },
  { email: 'a@b.test', name: 'A', role: 'admin' }, { email: 'a@b.test', name: 'A', role: 'student', grade: 'Grade 99' }, null
 ]) assert.ok(validateCreateUser(bad, GRADES).error, JSON.stringify(bad));
});

test('settings cache holds for the ttl and can be invalidated', async () => {
 let time = 0, loads = 0;
 const cache = createSettingsCache(async () => ({ n: ++loads }), 30000, () => time);
 assert.equal((await cache.get()).n, 1);
 time = 29000;
 assert.equal((await cache.get()).n, 1);
 time = 31000;
 assert.equal((await cache.get()).n, 2);
 cache.invalidate();
 assert.equal((await cache.get()).n, 3);
});

test('admin migration is repeatable and locks the tables down', async () => {
 const db = new PGlite();
 try {
  await db.exec('CREATE ROLE anon; CREATE ROLE authenticated; CREATE SCHEMA auth; CREATE TABLE auth.users(id uuid PRIMARY KEY);');
  await db.exec(await readFile(new URL('../supabase/migrations/202611250001_lugha.sql', import.meta.url), 'utf8'));
  const migration = await readFile(new URL('../supabase/migrations/202612070001_admin_console.sql', import.meta.url), 'utf8');
  await db.exec(migration);
  await db.exec(migration);
  await db.exec("INSERT INTO lugha.app_settings(key,value) VALUES('pictures','false') ON CONFLICT(key) DO UPDATE SET value=excluded.value");
  await db.exec("INSERT INTO lugha.admin_log(at,admin,action,target) VALUES('2026-12-07T00:00:00Z','a@example.test','changed setting','pictures off')");
  assert.equal((await db.query('SELECT value FROM lugha.app_settings')).rows[0].value, 'false');
  const p = await db.query(`SELECT relrowsecurity, has_table_privilege('authenticated', c.oid,'SELECT') AS r FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='lugha' AND c.relname IN ('app_settings','admin_log')`);
  assert.equal(p.rows.length, 2);
  assert.ok(p.rows.every(r => r.relrowsecurity && !r.r));
 } finally { await db.close(); }
});
