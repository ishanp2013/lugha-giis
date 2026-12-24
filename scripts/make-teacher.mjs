/* Local helper: create or promote a teacher account in the LOCAL database so the course studio can be tried.
   Usage: node scripts/make-teacher.mjs teacher@example.com "a password of 10+ characters" [teacher|admin]
   Course Studio is for administrators, so use "admin" to try it.
   Refuses to touch a remote database (Turso) unless LUGHA_ALLOW_REMOTE=1. */
import { randomBytes, scryptSync } from 'node:crypto';
import { one, run } from '../database.mjs';
import { initialize } from '../api-core.mjs';

const [email, password] = [String(process.argv[2] || '').toLowerCase(), process.argv[3]];
const role = process.argv[4] === 'admin' ? 'admin' : 'teacher';
if (!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email) || !password || password.length < 10) { console.error('Usage: node scripts/make-teacher.mjs email "password-10-or-more-chars"'); process.exit(1); }
if (process.env.TURSO_DATABASE_URL && process.env.LUGHA_ALLOW_REMOTE !== '1') { console.error('A remote database is configured. Set LUGHA_ALLOW_REMOTE=1 if you really mean it.'); process.exit(1); }
await initialize();
const salt = randomBytes(24).toString('hex');
const hash = salt + ':' + scryptSync(password, salt, 64).toString('hex');
const existing = await one('SELECT id FROM users WHERE email=?', email);
if (existing) await run('UPDATE users SET role=?,password=? WHERE id=?', role, hash, existing.id);
else await run('INSERT INTO users VALUES(?,?,?,?,?)', randomBytes(24).toString('hex'), email, hash, role, JSON.stringify({ name: 'Teacher', level: 'Complete Beginner', goal: 'Everyday Arabic', mode: 'Normal', minutes: 10, theme: 'Light', avatar: '🦊', english: 100, arabic: 100, spacing: 1.55, speed: .85, motion: false, audioInstructions: false, sound: false, onboarded: true, equipped: -1, leaderboard: false }));
console.log((existing ? 'Promoted' : 'Created') + ' ' + role + ' account for ' + email);
process.exit(0);
