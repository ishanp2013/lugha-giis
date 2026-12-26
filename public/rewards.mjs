// Rewards: XP, levels, badges, avatars and the celebrations that go with them.
// XP is always counted by the server (guests included). A reward that cannot be sent waits in a queue; it is never added up on the device.
import { getPrefs } from './modes.mjs';
import { LEVEL_TITLES, xpForLevel, levelNumber, levelTitle } from './levels.mjs';
export { LEVEL_TITLES, xpForLevel };

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };

/* ---------- levels ---------- */
export function levelInfo(total) {
 const n = levelNumber(total);
 const from = xpForLevel(n), to = xpForLevel(n + 1);
 return { level: n, title: levelTitle(n), xp: total, from, to, into: total - from, span: to - from, pct: Math.round(100 * (total - from) / (to - from)) };
}

/* ---------- local ledger (stats + bonus XP + earned badges) ---------- */
const stats = () => ({ games: 0, talks: 0, topics: 0, courses: 0, perfect: 0, words: 0, placed: 0, tracks: {}, ...load('lugha-stats', {}) });
const earned = () => load('lugha-badges', {});
// the school day starts at midnight in the UAE, not at midnight UTC
export const dayKey = (when = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(when);
export const dailyProgress = () => { const d = load('lugha-daily', {}); return d.date === dayKey() ? { topics: d.topics || 0, games: d.games || 0, talks: d.talks || 0 } : { topics: 0, games: 0, talks: 0 }; };
const bumpDaily = key => { const d = { ...dailyProgress(), date: dayKey() }; d[key] = (d[key] || 0) + 1; save('lugha-daily', d); };
export const totalXp = state => state?.xp || 0;
export const currentLevel = state => levelInfo(totalXp(state));

/* ---------- badges ---------- */
export const BADGES = [
 { id: 'first-steps', title: 'First steps', desc: 'Finish your first topic', hue: 'teal', test: s => s.topics >= 1 },
 { id: 'placed', title: 'Know your level', desc: 'Take the level test', hue: 'violet', test: s => s.placed >= 1 },
 { id: 'word-collector', title: 'Word collector', desc: 'Meet 40 new words', hue: 'amber', test: s => s.words >= 40 },
 { id: 'word-hoarder', title: 'Word hoarder', desc: 'Meet 150 new words', hue: 'coral', test: s => s.words >= 150 },
 { id: 'course-1', title: 'Course complete', desc: 'Finish a whole course', hue: 'green', test: s => s.courses >= 1 },
 { id: 'course-5', title: 'Course champion', desc: 'Finish five courses', hue: 'coral', test: s => s.courses >= 5 },
 { id: 'perfect', title: 'Perfect quiz', desc: 'Score 100% on a quiz', hue: 'amber', test: s => s.perfect >= 1 },
 { id: 'game-on', title: 'Game on', desc: 'Play 3 mini-games', hue: 'violet', test: s => s.games >= 3 },
 { id: 'game-master', title: 'Game master', desc: 'Play 20 mini-games', hue: 'coral', test: s => s.games >= 20 },
 { id: 'chatterbox', title: 'Chatterbox', desc: 'Finish 3 conversation practices', hue: 'teal', test: s => s.talks >= 3 },
 { id: 'conversationalist', title: 'Conversationalist', desc: 'Finish 10 conversation practices', hue: 'green', test: s => s.talks >= 10 },
 { id: 'streak-3', title: 'Three-day streak', desc: 'Learn three days in a row', hue: 'amber', test: (s, st) => (st?.longest || st?.streak || 0) >= 3 },
 { id: 'streak-7', title: 'One-week streak', desc: 'Learn seven days in a row', hue: 'coral', test: (s, st) => (st?.longest || st?.streak || 0) >= 7 },
 { id: 'everyday', title: 'Everyday Arabic', desc: 'Finish a Standard Arabic course', hue: 'teal', test: s => (s.tracks.standard || 0) >= 1 },
 { id: 'level-5', title: 'Level 5', desc: 'Reach level 5', hue: 'violet', test: (s, st) => levelInfo(totalXp(st)).level >= 5 }
];

/* ---------- avatars (inline SVG, no emoji) ---------- */
const av = (bg, body) => `<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${bg}"/>${body}</svg>`;
export const AVATARS = [
 { id: 'sun', name: 'Sunrise', level: 1, svg: av('#ffd166', '<circle cx="24" cy="26" r="9" fill="#ef476f"/><g stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M24 8v5M10 14l4 3.5M38 14l-4 3.5M7 28h5M36 28h5"/></g>') },
 { id: 'falcon', name: 'Falcon', level: 1, svg: av('#118ab2', '<path d="M10 30c8-2 10-10 20-12 4 4 4 8 8 10-6 0-8 6-16 8-6 1-10-2-12-6z" fill="#fff"/><circle cx="31" cy="21" r="1.7" fill="#118ab2"/><path d="M36 24l5 2-5 1z" fill="#ffd166"/>') },
 { id: 'camel', name: 'Camel', level: 2, svg: av('#f4a261', '<path d="M9 32c0-5 3-6 5-6 1-6 5-6 7-1 2-5 6-2 7 2l5-1c3 0 4 3 3 5v6h-3v-5h-3v5h-3v-5h-6v5h-3v-5h-4v5H9z" fill="#fff"/>') },
 { id: 'oryx', name: 'Oryx', level: 3, svg: av('#06d6a0', '<path d="M14 36c1-8 3-12 8-13 1-5 0-10-2-14M26 23c5 1 8 5 9 13" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="24" cy="26" r="5" fill="#fff"/>') },
 { id: 'palm', name: 'Palm', level: 4, svg: av('#8ecae6', '<path d="M24 40V22" stroke="#6b4423" stroke-width="3.4" stroke-linecap="round"/><g stroke="#2d6a4f" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M24 22c-5-6-10-5-13-2M24 22c5-6 10-5 13-2M24 22c-2-7-1-11 0-13M24 22c-6-1-10 2-12 6M24 22c6-1 10 2 12 6"/></g>') },
 { id: 'dhow', name: 'Dhow', level: 5, svg: av('#264653', '<path d="M8 32h32l-5 6H13z" fill="#e9c46a"/><path d="M24 10v20M24 12l12 16H24z" fill="#fff"/>') },
 { id: 'star', name: 'Star', level: 6, svg: av('#7b2cbf', '<path d="M24 8l4.6 10 10.9 1.2-8.2 7.4 2.4 10.7L24 31.7 14.3 37.3l2.4-10.7-8.2-7.4L19.4 18z" fill="#ffd166"/>') },
 { id: 'moon', name: 'Crescent', level: 7, svg: av('#1d3557', '<path d="M30 10a14 14 0 1 0 0 28 11 11 0 0 1 0-28z" fill="#f1faee"/><circle cx="34" cy="16" r="2.2" fill="#ffd166"/>') },
 { id: 'pearl', name: 'Pearl', level: 8, svg: av('#e76f51', '<circle cx="24" cy="24" r="10" fill="#fff"/><circle cx="20.5" cy="20.5" r="3" fill="#ffe8d6"/>') },
 { id: 'crown', name: 'Crown', level: 10, svg: av('#2a9d8f', '<path d="M10 33l2-15 8 8 4-11 4 11 8-8 2 15z" fill="#ffd166"/><rect x="10" y="33" width="28" height="4" rx="1.5" fill="#fff"/>') }
];
export const avatarId = () => load('lugha-avatar', 'sun');
export const setAvatar = id => { save('lugha-avatar', id); window.dispatchEvent(new CustomEvent('lugha-avatar', { detail: id })); };
export const avatarSvg = id => (AVATARS.find(a => a.id === (id || avatarId())) || AVATARS[0]).svg;

/* ---------- celebrations ---------- */
let layer;
const ensureLayer = () => layer || (layer = Object.assign(document.body.appendChild(document.createElement('div')), { id: 'celebrate', className: 'cel-layer', ariaLive: 'polite' }));
const playful = () => document.body.dataset.style !== 'focus';
const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5', '#f15bb5'];
function confetti(host) {
 if (reduce()) return;
 const box = document.createElement('div'); box.className = 'cel-confetti'; box.setAttribute('aria-hidden', 'true');
 for (let i = 0; i < 46; i++) {
  const p = document.createElement('i');
  p.style.cssText = `left:${Math.random() * 100}%;background:${COLORS[i % COLORS.length]};animation-delay:${(Math.random() * 0.5).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--dx:${Math.round(Math.random() * 160 - 80)}px;--r:${Math.round(Math.random() * 720 - 360)}deg`;
  box.append(p);
 }
 host.append(box); setTimeout(() => box.remove(), 3600);
}
function countUp(el, to) {
 if (reduce() || !to) { el.textContent = '+' + to; return; }
 const t0 = performance.now(), run = now => { const k = Math.min(1, (now - t0) / 900); el.textContent = '+' + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(run); };
 requestAnimationFrame(run);
}
const queue = []; let showing = false;
export function celebrate(item) { queue.push(item); if (!showing) next(); }
function next() {
 const item = queue.shift(); if (!item) { showing = false; return; }
 showing = true;
 const host = ensureLayer(), big = playful() && item.kind !== 'toast';
 const card = document.createElement('div');
 card.className = 'cel ' + (big ? 'cel-big' : 'cel-toast') + ' cel-' + (item.kind || 'lesson');
 card.setAttribute('role', 'status');
 card.innerHTML = big
  ? `<div class="cel-card"><div class="cel-medal" aria-hidden="true"><span>${esc(item.mark || '★')}</span></div><p class="cel-kicker">${esc(item.kicker || 'Well done')}</p><h2>${esc(item.title)}</h2>${item.sub ? `<p class="cel-sub">${esc(item.sub)}</p>` : ''}${item.xp ? '<p class="cel-xp"><b>+0</b> XP</p>' : ''}${item.bar ? `<div class="cel-bar"><i style="width:${item.bar.from}%"></i></div>` : ''}<button type="button" class="cel-go">Keep going</button></div>`
  : `<b>${esc(item.title)}</b>${item.sub ? `<span>${esc(item.sub)}</span>` : ''}${item.xp ? `<em>+${item.xp} XP</em>` : ''}`;
 host.append(card);
 if (big) {
  confetti(card);
  const xp = card.querySelector('.cel-xp b'); if (xp) countUp(xp, item.xp);
  const bar = card.querySelector('.cel-bar i'); if (bar) setTimeout(() => { bar.style.width = item.bar.to + '%'; }, 120);
  const done = () => { card.classList.add('out'); setTimeout(() => { card.remove(); next(); }, 260); };
  card.querySelector('.cel-go').addEventListener('click', done); card.querySelector('.cel-go').focus({ preventScroll: true });
  card.addEventListener('keydown', e => { if (e.key === 'Escape') done(); });
 } else { setTimeout(() => { card.classList.add('out'); setTimeout(() => { card.remove(); next(); }, 260); }, 3200); }
}

/* ---------- awarding ---------- */
let ctx = { api: null, getState: () => ({}), onState: () => {}, notify: () => {} };
export function initRewards(options) {
 ctx = { ...ctx, ...options };
 globalThis.addEventListener?.('online', () => void flushRewards());
 void flushRewards();
}

/* ---------- sending rewards ---------- */
const PENDING = 'lugha-pending';
const refused = e => e?.status >= 400 && e.status < 500 && e.status !== 401 && e.status !== 429; // retrying would not help
async function send(path, body) {
 const reply = await ctx.api(path, body);
 if (reply?.state) ctx.onState(reply.state);
 return reply;
}
export async function flushRewards() {
 if ((ctx.getState()?.role || 'student') !== 'student') return;
 for (const item of load(PENDING, [])) {
  try { await send(item.path, item.body); } catch (e) { if (!refused(e)) return; }
  save(PENDING, load(PENDING, []).filter(x => x.id !== item.id));
 }
}
/* The server's reply, or null. When the server cannot be reached the reward is queued and the student is told. */
export async function submitReward(path, body) {
 if ((ctx.getState()?.role || 'student') !== 'student') return null;
 try { return await send(path, body); } catch (e) {
  if (!refused(e)) {
   save(PENDING, [...load(PENDING, []), { id: Date.now() + ':' + Math.random().toString(36).slice(2), path, body }].slice(-40));
   ctx.notify('Your XP could not be saved just now. It will be added when the connection is back.');
  }
  return null;
 }
}

function checkBadges() {
 const st = ctx.getState() || {}, s = stats(), have = earned(), fresh = [];
 for (const b of BADGES) if (!have[b.id] && b.test(s, st)) { have[b.id] = Date.now(); fresh.push(b); }
 if (fresh.length) {
  save('lugha-badges', have);
  fresh.forEach(b => { celebrate({ kind: 'badge', kicker: 'New badge', title: b.title, sub: b.desc, mark: '✦' }); if (ctx.api) void submitReward('reward', { kind: 'badge', target: b.id }); });
 }
}

// Record something that happened and (optionally) pay XP. Returns the XP the server really credited.
export async function track(event, data = {}) {
 await flushRewards();
 const s = stats(), before = currentLevel(ctx.getState()).level;
 let xp = 0;
 if (event === 'topic') bumpDaily('topics'); if (event === 'game') bumpDaily('games'); if (event === 'talk') bumpDaily('talks');
 if (event === 'topic') { s.topics++; s.words += data.words || 0; }
 if (event === 'course') { s.courses++; if (data.track) s.tracks[data.track] = (s.tracks[data.track] || 0) + 1; }
 if (event === 'quiz' && data.pct === 100) s.perfect++;
 if (event === 'game') s.games++;
 if (event === 'talk') s.talks++;
 if (event === 'placed') s.placed++;
 save('lugha-stats', s);
 const paid = { game: ['game', data.target || 'x', 4 + 4 * (data.stars || 0)], talk: ['talk', data.target || 'x', 15], placed: ['placement', 'placement', 30], topic: data.target ? ['topic', data.target, 8] : null, quiz: data.target ? ['quiz', data.target, 3 + Math.round((data.pct || 0) / 10)] : null }[event];
 if (paid) xp = (await submitReward('reward', { kind: paid[0], target: paid[1], stars: data.stars || 0, pct: data.pct || 0 }))?.xp || 0;
 checkBadges();
 const after = currentLevel(ctx.getState()).level;
 if (after > before) {
  const info = levelInfo(totalXp(ctx.getState()));
  const unlocked = AVATARS.filter(a => a.level === after);
  celebrate({ kind: 'level', mark: String(after), kicker: 'Level up', title: `Level ${after}: ${info.title}`, sub: unlocked.length ? `You unlocked the ${unlocked.map(a => a.name).join(' and ')} avatar.` : 'Keep going, there is more to unlock.', bar: { from: 0, to: 100 } });
 }
 return xp;
}

/* ---------- rewards page ---------- */
export function rewardsPage(state) {
 const info = currentLevel(state), have = earned(), mine = avatarId();
 const n = Object.keys(have).length;
 return `<div class="rw-page">
  <header class="rw-hero"><div class="rw-avatar">${avatarSvg(mine)}</div><div><p class="rw-kicker">Level ${info.level}</p><h1>${esc(info.title)}</h1><div class="rw-bar" role="progressbar" aria-valuenow="${info.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress to next level"><i style="width:${info.pct}%"></i></div><p class="rw-sub">${info.into} of ${info.span} XP to level ${info.level + 1} · ${info.xp} XP in total</p></div>
  <div class="rw-stats"><div><b>${state?.streak || 0}</b><span>day streak</span></div><div><b>${n}</b><span>of ${BADGES.length} badges</span></div></div></header>
  <section><h2>Badges</h2><div class="rw-badges">${BADGES.map(b => `<div class="rw-badge ${have[b.id] ? 'on' : ''} hue-${b.hue}"><span class="rw-seal" aria-hidden="true">${have[b.id] ? '✦' : ''}</span><b>${esc(b.title)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div></section>
  <section><h2>Avatars</h2><p class="rw-note">Reach a higher level to unlock more. Tap one to wear it.</p><div class="rw-avatars">${AVATARS.map(a => { const open = info.level >= a.level; return `<button type="button" class="rw-av ${a.id === mine ? 'on' : ''}" data-avatar="${a.id}" ${open ? '' : 'disabled'} aria-label="${esc(a.name)}${open ? '' : ', unlocks at level ' + a.level}" aria-pressed="${a.id === mine}"><span class="rw-avimg">${a.svg}</span><small>${esc(a.name)}</small>${open ? '' : `<i>Level ${a.level}</i>`}</button>`; }).join('')}</div></section>
 </div>`;
}
export function mountRewardsPage(root, rerender) {
 root.addEventListener('click', e => { const b = e.target.closest('[data-avatar]'); if (b && !b.disabled) { setAvatar(b.dataset.avatar); rerender(); } });
}

export const prefsPlayful = () => getPrefs().style !== 'focus';
