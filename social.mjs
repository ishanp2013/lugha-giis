import { randomInt, createHash } from 'node:crypto';
import { one, query, run, transact } from './database.mjs';

/* Duolingo-style social layer: streak freezes, friend codes, friends, weekly league, nudges.
   Students are children, so friends only ever see an alias (display name + avatar) — never an email. */

export const socialSchema = `
 CREATE TABLE IF NOT EXISTS friend_codes(uid TEXT PRIMARY KEY REFERENCES users(id),code TEXT UNIQUE NOT NULL);
 CREATE TABLE IF NOT EXISTS friends(uid TEXT NOT NULL REFERENCES users(id),friend TEXT NOT NULL REFERENCES users(id),at TEXT NOT NULL,PRIMARY KEY(uid,friend));
 CREATE TABLE IF NOT EXISTS friend_ids(uid TEXT PRIMARY KEY REFERENCES users(id),fid TEXT UNIQUE NOT NULL);
 CREATE TABLE IF NOT EXISTS friend_requests(sender TEXT NOT NULL REFERENCES users(id),receiver TEXT NOT NULL REFERENCES users(id),at TEXT NOT NULL,PRIMARY KEY(sender,receiver));
 CREATE TABLE IF NOT EXISTS nudges(sender TEXT NOT NULL REFERENCES users(id),receiver TEXT NOT NULL REFERENCES users(id),day TEXT NOT NULL,PRIMARY KEY(sender,receiver,day));
`;

export const FREEZE_COST = 50;
export const MAX_FREEZES = 2;
export const MAX_FRIENDS = 30;
export const GOALS = [10, 20, 30, 50];

const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: process.env.LUGHA_TIME_ZONE || 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' });
const dayOf = time => dayFormat.format(new Date(time));
export const today = () => dayOf(Date.now());
const addDay = (day, n = 1) => { const d = new Date(day + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const weekOf = time => {
 const date = new Date(dayOf(time) + 'T00:00:00Z');
 date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
 return date.toISOString().slice(0, 10);
};

/** Streak with freezes. A freeze bought on day B protects one missed day strictly after B.
 *  Students earn the streak themselves: only real activity days count; freezes merely bridge a missed day. */
export function streakCalc(active, boughtDays = []) {
 const days = [...active].sort();
 const frozen = new Set();
 if (!days.length) return { streak: 0, longest: 0, frozen, left: boughtDays.length };
 const avail = [...boughtDays].sort();
 const end = today();
 let run = 0, longest = 0, day = days[0];
 while (day <= end) {
  if (active.has(day)) run++;
  else if (day < end) {
   const k = avail.findIndex(b => b < day);
   if (k >= 0) { avail.splice(k, 1); frozen.add(day); } else run = 0;
  }
  longest = Math.max(longest, run);
  day = addDay(day);
 }
 return { streak: run, longest, frozen, left: avail.length };
}

const LEAGUES = [['Bronze', 0], ['Silver', 100], ['Gold', 250], ['Sapphire', 500], ['Diamond', 1000]];
export function leagueFor(weekXp) {
 let i = 0;
 LEAGUES.forEach(([, min], index) => { if (weekXp >= min) i = index; });
 const next = LEAGUES[i + 1];
 return { tier: LEAGUES[i][0], index: i, next: next ? next[0] : null, nextAt: next ? next[1] : null, base: LEAGUES[i][1] };
}

const fid = uid => createHash('sha256').update('fid:' + uid).digest('hex').slice(0, 12);
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const makeCode = () => Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

export async function codeFor(uid) {
 const existing = await one('SELECT code FROM friend_codes WHERE uid=?', uid);
 if (existing) return existing.code;
 for (let attempt = 0; attempt < 8; attempt++) {
  const code = makeCode();
  const saved = await run('INSERT OR IGNORE INTO friend_codes VALUES(?,?)', uid, code);
  if (saved.changes > 0) return code;
  const again = await one('SELECT code FROM friend_codes WHERE uid=?', uid);
  if (again) return again.code;
 }
 throw Object.assign(new Error('Could not create a friend code. Try again.'), { code: 503 });
}
export const prettyCode = code => code.slice(0, 4) + '-' + code.slice(4);

async function summarize(uid, userRow, helpers) {
 const profile = JSON.parse(userRow.profile || '{}');
 const activity = await query('SELECT kind,xp,at FROM activity WHERE uid=?', uid);
 const active = new Set(activity.filter(x => helpers.streakKinds.includes(x.kind)).map(x => dayOf(x.at)));
 const bought = activity.filter(x => x.kind === 'freeze').map(x => dayOf(x.at));
 const { streak } = streakCalc(active, bought);
 const week = weekOf(Date.now());
 const weekXp = activity.filter(x => x.xp > 0 && weekOf(x.at) === week).reduce((s, x) => s + x.xp, 0);
 const xp = activity.reduce((s, x) => s + x.xp, 0);
 return { fid: fid(uid), name: profile.name || 'Explorer', avatar: profile.avatar || '🦊', streak, weekXp, xp, doneToday: active.has(today()), league: leagueFor(weekXp).tier };
}

export async function friendsSummary(user, helpers) {
 const code = await codeFor(user.id);
 const rows = (await query('SELECT u.* FROM friends f JOIN users u ON u.id=f.friend WHERE f.uid=?', user.id)).filter(row => !row.disabled_at);
 const me = { ...(await summarize(user.id, user, helpers)), me: true };
 const friends = await Promise.all(rows.map(async row => ({ ...(await summarize(row.id, row, helpers)), me: false })));
 const day = today();
 const sentToday = new Set((await query('SELECT receiver FROM nudges WHERE sender=? AND day=?', user.id, day)).map(x => fid(x.receiver)));
 const nudgedBy = await query('SELECT u.profile FROM nudges n JOIN users u ON u.id=n.sender WHERE n.receiver=? AND n.day=?', user.id, day);
 const board = [me, ...friends].sort((a, b) => b.weekXp - a.weekXp || b.streak - a.streak || a.name.localeCompare(b.name))
  .map((x, i) => ({ ...x, rank: i + 1, nudged: sentToday.has(x.fid) }));
 return {
  code: prettyCode(code), friends: board.filter(x => !x.me).sort((a, b) => b.streak - a.streak), board,
  league: { ...leagueFor(me.weekXp), weekXp: me.weekXp },
  nudgedBy: nudgedBy.map(x => JSON.parse(x.profile || '{}').name || 'A friend'), max: MAX_FRIENDS,
  requests: await requestList(user.id, 'incoming'), pending: await requestList(user.id, 'outgoing'),
  discoverable: JSON.parse(user.profile || '{}').discoverable !== false
 };
}

export async function addFriend(user, rawCode, fail) {
 const code = String(rawCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
 if (code.length !== 8) fail(400, 'Enter the 8-character friend code, like ABCD-2345.');
 const owner = await one('SELECT uid FROM friend_codes WHERE code=?', code);
 if (!owner) fail(404, 'No student has that friend code. Check it and try again.');
 if (owner.uid === user.id) fail(400, 'That is your own code. Share it with a friend instead.');
 const target = await one('SELECT * FROM users WHERE id=?', owner.uid);
 if (!target || target.disabled_at || target.role !== 'student') fail(404, 'No student has that friend code. Check it and try again.');
 const count = Number((await one('SELECT COUNT(*) AS n FROM friends WHERE uid=?', user.id)).n);
 if (count >= MAX_FRIENDS) fail(400, 'Your friends list is full.');
 const now = new Date().toISOString();
 await transact(async () => {
  await run('INSERT OR IGNORE INTO friends VALUES(?,?,?)', user.id, owner.uid, now);
  await run('INSERT OR IGNORE INTO friends VALUES(?,?,?)', owner.uid, user.id, now);
 });
}

async function friendByFid(user, id, fail) {
 const rows = await query('SELECT friend FROM friends WHERE uid=?', user.id);
 const match = rows.find(x => fid(x.friend) === id);
 if (!match) fail(404, 'That friend was not found.');
 return match.friend;
}

export async function removeFriend(user, id, fail) {
 const other = await friendByFid(user, String(id || ''), fail);
 await transact(async () => {
  await run('DELETE FROM friends WHERE uid=? AND friend=?', user.id, other);
  await run('DELETE FROM friends WHERE uid=? AND friend=?', other, user.id);
 });
}

export async function nudgeFriend(user, id, fail) {
 const other = await friendByFid(user, String(id || ''), fail);
 const saved = await run('INSERT OR IGNORE INTO nudges VALUES(?,?,?)', user.id, other, today());
 if (!saved.changes) fail(409, 'You already nudged this friend today.');
}

/* ---------- search + friend requests ---------- */
const tagOf = id => id.slice(0, 4).toUpperCase();
async function ensureFid(uid) { await run('INSERT OR IGNORE INTO friend_ids VALUES(?,?)', uid, fid(uid)); return fid(uid); }
async function uidForFid(id) { const row = await one('SELECT uid FROM friend_ids WHERE fid=?', String(id || '')); return row ? row.uid : null; }

async function requestList(uid, direction) {
 const incoming = direction === 'incoming';
 const rows = await query(incoming
  ? 'SELECT u.id,u.profile FROM friend_requests r JOIN users u ON u.id=r.sender WHERE r.receiver=? ORDER BY r.at'
  : 'SELECT u.id,u.profile FROM friend_requests r JOIN users u ON u.id=r.receiver WHERE r.sender=? ORDER BY r.at', uid);
 const list = [];
 for (const row of rows) {
  const profile = JSON.parse(row.profile || '{}');
  const id = await ensureFid(row.id);
  list.push({ fid: id, tag: tagOf(id), name: profile.name || 'Explorer', avatar: profile.avatar || '🦊' });
 }
 return list;
}

export async function searchStudents(user, rawQuery, helpers, fail) {
 let q = String(rawQuery || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40), tag = '';
 const hash = q.indexOf('#');
 if (hash >= 0) { tag = q.slice(hash + 1).replace(/[^a-f0-9]/g, '').toUpperCase(); q = q.slice(0, hash).trim(); }
 if (q.length < 2 && tag.length < 2) fail(400, 'Type at least 2 letters of a name.');
 const rows = await query("SELECT id,profile FROM users WHERE role='student' AND email IS NOT NULL AND id<>? LIMIT 5000", user.id);
 const friends = new Set((await query('SELECT friend FROM friends WHERE uid=?', user.id)).map(x => x.friend));
 const sent = new Set((await query('SELECT receiver FROM friend_requests WHERE sender=?', user.id)).map(x => x.receiver));
 const got = new Set((await query('SELECT sender FROM friend_requests WHERE receiver=?', user.id)).map(x => x.sender));
 const found = [];
 for (const row of rows) {
  let profile; try { profile = JSON.parse(row.profile || '{}'); } catch { continue; }
  if (profile.discoverable === false) continue;
  const name = String(profile.name || 'Explorer'), lower = name.toLowerCase(), id = fid(row.id);
  if (q && !lower.includes(q)) continue;
  if (tag && !id.toUpperCase().startsWith(tag)) continue;
  found.push({ row, name, id, rank: lower === q ? 0 : lower.startsWith(q) ? 1 : 2 });
 }
 found.sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name));
 const results = [];
 for (const item of found.slice(0, 10)) {
  await ensureFid(item.row.id);
  const info = await summarize(item.row.id, { profile: item.row.profile }, helpers);
  results.push({
   fid: item.id, tag: tagOf(item.id), name: info.name, avatar: info.avatar, streak: info.streak, xp: info.xp, league: info.league,
   status: friends.has(item.row.id) ? 'friends' : got.has(item.row.id) ? 'incoming' : sent.has(item.row.id) ? 'requested' : 'none'
  });
 }
 return results;
}

export async function sendFriendRequest(user, id, fail) {
 const other = await uidForFid(id);
 if (!other) fail(404, 'That student was not found. Search again.');
 if (other === user.id) fail(400, 'That is you!');
 const target = await one('SELECT * FROM users WHERE id=?', other);
 if (!target || target.disabled_at || target.role !== 'student') fail(404, 'That student was not found. Search again.');
 if (await one('SELECT 1 AS x FROM friends WHERE uid=? AND friend=?', user.id, other)) fail(409, 'You are already friends.');
 // they already asked us: just accept
 if (await one('SELECT 1 AS x FROM friend_requests WHERE sender=? AND receiver=?', other, user.id)) return respondFriendRequest(user, id, true, fail);
 if (JSON.parse(target.profile || '{}').discoverable === false) fail(404, 'That student was not found. Search again.');
 const pending = Number((await one('SELECT COUNT(*) AS n FROM friend_requests WHERE sender=?', user.id)).n);
 if (pending >= 50) fail(400, 'You have too many pending requests. Wait for answers first.');
 await run('INSERT OR IGNORE INTO friend_requests VALUES(?,?,?)', user.id, other, new Date().toISOString());
}

export async function respondFriendRequest(user, id, accept, fail) {
 const other = await uidForFid(id);
 if (!other) fail(404, 'That request was not found.');
 const found = await one('SELECT 1 AS x FROM friend_requests WHERE sender=? AND receiver=?', other, user.id);
 if (!found) fail(404, 'That request was not found.');
 if (accept) {
  const mine = Number((await one('SELECT COUNT(*) AS n FROM friends WHERE uid=?', user.id)).n);
  const theirs = Number((await one('SELECT COUNT(*) AS n FROM friends WHERE uid=?', other)).n);
  if (mine >= MAX_FRIENDS || theirs >= MAX_FRIENDS) fail(400, 'A friends list is full.');
 }
 const now = new Date().toISOString();
 await transact(async () => {
  await run('DELETE FROM friend_requests WHERE sender=? AND receiver=?', other, user.id);
  if (accept) {
   await run('INSERT OR IGNORE INTO friends VALUES(?,?,?)', user.id, other, now);
   await run('INSERT OR IGNORE INTO friends VALUES(?,?,?)', other, user.id, now);
  }
 });
}

export async function cancelFriendRequest(user, id, fail) {
 const other = await uidForFid(id);
 if (!other) fail(404, 'That request was not found.');
 await run('DELETE FROM friend_requests WHERE sender=? AND receiver=?', user.id, other);
}

export async function pendingRequestCount(uid) {
 try { return Number((await one('SELECT COUNT(*) AS n FROM friend_requests WHERE receiver=?', uid)).n); } catch { return 0; }
}
