/* Admin console backend: overview, people, courses, settings and an audit log.
   Delegated from api-core.mjs. SQL here runs on both SQLite and PostgreSQL. */
import { randomInt } from 'node:crypto';
import { query, one, run } from './database.mjs';
import { postgresEnabled } from './postgres.mjs';

export const adminSchema = `
 CREATE TABLE IF NOT EXISTS app_settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS admin_log(at TEXT NOT NULL,admin TEXT NOT NULL,action TEXT NOT NULL,target TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS idx_admin_log_at ON admin_log(at)
`;

export const ADMIN_PATHS = new Set([
 '/api/admin/overview', '/api/admin/users', '/api/admin/create-user', '/api/admin/reset-password',
 '/api/admin/courses', '/api/admin/course', '/api/admin/settings', '/api/admin/log'
]);

/* ---- pure helpers ---- */
const ALPHABET = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0 O 1 l I
export function temporaryPassword(pick = randomInt) {
 const group = () => Array.from({ length: 4 }, () => ALPHABET[pick(ALPHABET.length)]).join('');
 const make = () => group() + '-' + group() + '-' + group();
 let value = make();
 // always mix letters and digits so it is easy to read out and satisfies strict policies
 while (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value)) value = make();
 return value;
}
const clean = (value, length) => (typeof value === 'string' ? value.trim().slice(0, length) : '');
export function validateCreateUser(body, grades) {
 const email = clean(body?.email, 254).toLowerCase();
 const name = clean(body?.name, 32);
 const role = body?.role;
 if (!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email)) return { error: 'Enter a valid email address.' };
 if (!name) return { error: 'Enter the person\'s name.' };
 if (role !== 'teacher' && role !== 'student') return { error: 'Choose teacher or student.' };
 let grade = '';
 if (role === 'student' && body.grade) {
  if (!grades.includes(body.grade)) return { error: 'Choose a grade from KG to Grade 12.' };
  grade = body.grade;
 }
 return { value: { email, name, role, grade } };
}
/* A tiny time-based cache; `now` is injectable for tests. */
export function createSettingsCache(load, ttl = 30000, now = Date.now) {
 let value, at = -Infinity;
 return {
  async get() {
   if (value && now() - at < ttl) return value;
   value = await load();
   at = now();
   return value;
  },
  invalidate() { value = undefined; at = -Infinity; }
 };
}
const bool = (raw, fallback = true) => (raw === undefined ? fallback : raw !== 'false');
async function loadSettings() {
 const rows = await query("SELECT key,value FROM app_settings WHERE key IN ('pictures','layla')");
 const map = Object.fromEntries(rows.map(r => [r.key, r.value]));
 return { pictures: bool(map.pictures), layla: bool(map.layla) };
}
const cache = createSettingsCache(loadSettings);
export const getSettings = () => cache.get().catch(() => ({ pictures: true, layla: true }));
export const publicSettings = async () => { const s = await getSettings(); return { pictures: s.pictures, layla: s.layla }; };

async function audit(admin, action, target) {
 await run('INSERT INTO admin_log(at,admin,action,target) VALUES(?,?,?,?)', new Date().toISOString(), admin.email || admin.id, action, String(target).slice(0, 200));
}
const num = value => Number(value) || 0;

/* ---- endpoints ---- */
export async function adminTools(path, body, user, deps) {
 const { fail, limit, passwordHash, id, defaults, gradeList } = deps;
 if (user.role !== 'admin') fail(403, 'Administrator permissions required.');
 await limit('admin:' + user.id, 120, 60000);
 const needsAccounts = () => { if (postgresEnabled()) fail(503, 'Accounts are managed through your school sign-in service.'); };

 if (path === '/api/admin/overview') {
  const roles = Object.fromEntries((await query('SELECT role,COUNT(*) AS n FROM users WHERE email IS NOT NULL GROUP BY role')).map(r => [r.role, num(r.n)]));
  const courses = Object.fromEntries((await query('SELECT status,COUNT(*) AS n FROM studio_courses GROUP BY status')).map(r => [r.status, num(r.n)]));
  const since = new Date(Date.now() - 7 * 86400000).toISOString();
  const active = await one("SELECT COUNT(DISTINCT uid) AS n FROM activity WHERE at>=? AND kind<>'freeze'", since);
  const xp = await one('SELECT COALESCE(SUM(xp),0) AS n FROM activity WHERE at>=? AND xp>0', since);
  const done = await one("SELECT COUNT(*) AS n FROM activity WHERE at>=? AND (kind='lesson' OR (kind='arcade' AND target LIKE 'teach:%'))", since);
  return {
   students: roles.student || 0, teachers: roles.teacher || 0, admins: roles.admin || 0,
   published: courses.published || 0, drafts: courses.draft || 0,
   activeLearners: num(active?.n), xp: num(xp?.n), completed: num(done?.n)
  };
 }

 if (path === '/api/admin/users') {
  const q = clean(body.q, 60).toLowerCase().replace(/[%_\\]/g, '');
  const order = postgresEnabled() ? 'u.id' : 'u.rowid DESC';
  const rows = await query(`SELECT u.id,u.email,u.role,u.profile,s.grade AS school_grade FROM users u LEFT JOIN school_students s ON s.uid=u.id WHERE u.email IS NOT NULL${q ? ' AND (LOWER(u.email) LIKE ? OR LOWER(u.profile) LIKE ?)' : ''} ORDER BY ${order} LIMIT 1000`, ...(q ? ['%' + q + '%', '%' + q + '%'] : []));
  const users = [];
  for (const r of rows) {
   let profile = {};
   try { profile = JSON.parse(r.profile || '{}'); } catch { /* keep empty */ }
   const name = String(profile.name || ''), grade = (typeof r.school_grade === 'string' && r.school_grade.trim()) || profile.grade || '';
   if (q && !r.email.toLowerCase().includes(q) && !name.toLowerCase().includes(q)) continue;
   users.push({ id: r.id, email: r.email, role: r.role, name, grade });
   if (users.length >= 200) break;
  }
  return users;
 }

 if (path === '/api/admin/create-user') {
  needsAccounts();
  await limit('admin-create:' + user.id, 30, 3600000);
  const checked = validateCreateUser(body, gradeList);
  if (checked.error) fail(400, checked.error);
  const { email, name, role, grade } = checked.value;
  if (await one('SELECT 1 AS x FROM users WHERE email=?', email)) fail(409, 'That email already has an account.');
  const password = temporaryPassword();
  const profile = { ...defaults, name, onboarded: true, ...(grade ? { grade } : {}) };
  await run('INSERT INTO users VALUES(?,?,?,?,?)', id(), email, passwordHash(password), role, JSON.stringify(profile));
  await audit(user, 'created ' + role + ' account', email);
  return { email, password };
 }

 if (path === '/api/admin/reset-password') {
  needsAccounts();
  await limit('admin-reset:' + user.id, 30, 3600000);
  const email = clean(body.email, 254).toLowerCase();
  const target = email ? await one('SELECT id,role FROM users WHERE email=?', email) : null;
  if (!target) fail(404, 'No account has that email.');
  if (target.role !== 'student' && target.role !== 'teacher') fail(403, 'Only student and teacher passwords can be reset here.');
  const password = temporaryPassword();
  await run('UPDATE users SET password=? WHERE id=?', passwordHash(password), target.id);
  await run('DELETE FROM sessions WHERE uid=?', target.id);
  await audit(user, 'reset password', email);
  return { email, password };
 }

 if (path === '/api/admin/courses') {
  const rows = await query('SELECT c.id,c.title,c.grade,c.status,c.updated,c.json,u.email AS owner FROM studio_courses c LEFT JOIN users u ON u.id=c.owner ORDER BY c.updated DESC LIMIT 500');
  return rows.map(r => {
   let titleAr = '';
   try { titleAr = JSON.parse(r.json).titleAr || ''; } catch { /* none */ }
   return { id: r.id, title: r.title, titleAr, grade: r.grade, status: r.status, owner: r.owner || '', updated: r.updated };
  });
 }

 if (path === '/api/admin/course') {
  const courseId = clean(body.id, 80);
  const row = courseId ? await one('SELECT id,title FROM studio_courses WHERE id=?', courseId) : null;
  if (!row) fail(404, 'That course no longer exists.');
  if (body.action === 'unpublish') {
   await run("UPDATE studio_courses SET status='draft',updated=? WHERE id=?", new Date().toISOString(), row.id);
   await audit(user, 'unpublished course', row.title);
  } else if (body.action === 'delete') {
   await run('DELETE FROM studio_courses WHERE id=?', row.id);
   await audit(user, 'deleted course', row.title);
  } else fail(400, 'Choose unpublish or delete.');
  return { saved: true };
 }

 if (path === '/api/admin/settings') {
  const changes = [];
  for (const key of ['pictures', 'layla']) {
   if (typeof body[key] === 'boolean') {
    await run('INSERT INTO app_settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', key, String(body[key]));
    changes.push(key + ' ' + (body[key] ? 'on' : 'off'));
   }
  }
  if (changes.length) {
   cache.invalidate();
   await audit(user, 'changed setting', changes.join(', '));
  }
  return loadSettings();
 }

 if (path === '/api/admin/log') {
  return query('SELECT at,admin,action,target FROM admin_log ORDER BY at DESC LIMIT 30');
 }
 fail(404, 'Page unavailable.');
}
