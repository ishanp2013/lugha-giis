/* Duolingo-style engagement UI for LUGHA: streaks, daily XP goal, lesson path, friends + weekly league,
   plus celebration effects. Pure presentation helpers — all data comes from the existing API. */

const TIER_COLORS = { Bronze: '#cd7f32', Silver: '#9aa5b1', Gold: '#fdb913', Sapphire: '#3384d6', Diamond: '#00aef0' };
const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const addDay = (day, n) => { const d = new Date(day + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dowIndex = day => (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7; // Monday = 0

export const flame = (size = 24, cls = '') =>
 `<svg class="flame ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="fl-${size}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb21c"/><stop offset="1" stop-color="#f4511e"/></linearGradient></defs><path fill="url(#fl-${size})" d="M12 2c.6 3-1.6 4.7-3.2 6.7C7.2 10.7 6 12.5 6 15a6 6 0 0 0 12 0c0-2-.8-3.6-2-5-.3 1.4-1 2.2-2 2.6.6-3.4-.1-7.4-2-10.6z"/><path fill="#ffe08a" d="M12 21a3.2 3.2 0 0 0 3.2-3.2c0-1.6-1.2-2.4-2-3.6-.5 1-1.4 1.4-2 2.2-.8.9-1.4 1.6-1.4 2.6A2.8 2.8 0 0 0 12 21z"/></svg>`;

/** Older or client-side (demo/preview) states may lack the streak fields; fill them so rendering can never throw. */
export const withDefaults = s => ({
 today: new Date().toLocaleDateString('en-CA'), days: [], frozenDays: [], freezes: 0, freezeCost: 50, maxFreezes: 2, atRisk: false,
 todayXp: 0, weekXp: 0, dailyGoal: 20, completed: [], bosses: [], gems: 0, streak: 0, longest: 0, xp: 0, level: 0, activity: [], ...(s || {}),
 profile: { motion: false, sound: false, ...((s && s.profile) || {}) }
});

export function createEngage({ escape, icon }) {
 const dayState = (s, day) => s.days.includes(day) ? 'done' : s.frozenDays.includes(day) ? 'frozen' : day === s.today ? 'today' : day > s.today ? 'future' : 'missed';

 function weekStrip(s) {
  const start = addDay(s.today, -dowIndex(s.today));
  return '<div class="week-strip" role="list" aria-label="This week">' + Array.from({ length: 7 }, (_, i) => {
   const day = addDay(start, i), st = dayState(s, day);
   const mark = st === 'done' ? flame(18) : st === 'frozen' ? '<span class="snow" aria-hidden="true">❄</span>' : st === 'missed' ? '<i class="dot"></i>' : '<i class="dot"></i>';
   const label = { done: 'learned', frozen: 'streak freeze used', today: 'today', missed: 'missed', future: 'upcoming' }[st];
   return `<div class="wk ${st}" role="listitem" aria-label="${DOW[i]}, ${label}"><span>${DOW[i]}</span><b>${mark}</b></div>`;
  }).join('') + '</div>';
 }

 function calendar(s) {
  const start = addDay(addDay(s.today, -dowIndex(s.today)), -28);
  const cells = Array.from({ length: 35 }, (_, i) => {
   const day = addDay(start, i), st = dayState(s, day);
   return `<i class="cal ${st}" title="${day}">${st === 'done' ? flame(14) : st === 'frozen' ? '❄' : ''}</i>`;
  }).join('');
  return `<div class="cal-head">${DOW.map(d => `<span>${d}</span>`).join('')}</div><div class="cal-grid">${cells}</div>`;
 }

 function streakCard(s) {
  const doneToday = s.days.includes(s.today);
  const msg = doneToday ? 'Streak extended today. Great work!' : s.streak > 0 ? 'Finish one activity today to keep your streak alive.' : 'Finish one activity today to start a streak.';
  return `<section class="panel streak-card ${s.atRisk ? 'at-risk' : ''}">
   <div class="streak-top"><div class="streak-flame ${doneToday ? 'lit' : ''}">${flame(46)}</div>
    <div><div class="streak-num">${s.streak}<small> day streak</small></div><p class="meta">${escape(msg)}</p></div></div>
   ${weekStrip(s)}
   <div class="streak-actions"><button type="button" class="btn subtle small" data-action="streak">${flame(14)} Calendar &amp; freezes</button>
   ${s.freezes ? `<span class="freeze-pill" title="Streak freezes protect one missed day">❄ ${s.freezes}</span>` : ''}</div>
  </section>`;
 }

 function goalCard(s) {
  const pct = Math.min(100, Math.round(100 * s.todayXp / s.dailyGoal)), met = s.todayXp >= s.dailyGoal;
  const r = 30, c = 2 * Math.PI * r;
  return `<section class="panel goal-card ${met ? 'met' : ''}">
   <div class="heading"><h3>Daily XP goal</h3><span class="goal-pill">${s.dailyGoal} XP</span></div>
   <div class="goal-body"><svg class="goal-ring" viewBox="0 0 76 76" role="img" aria-label="${s.todayXp} of ${s.dailyGoal} XP today"><circle cx="38" cy="38" r="${r}" class="track"/><circle cx="38" cy="38" r="${r}" class="bar" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}" transform="rotate(-90 38 38)"/><text x="38" y="43" text-anchor="middle">${met ? '✓' : pct + '%'}</text></svg>
   <div><strong>${s.todayXp} / ${s.dailyGoal} XP</strong><p class="meta">${met ? 'Goal complete. Come back tomorrow!' : (s.dailyGoal - s.todayXp) + ' XP to go today'}</p></div></div>
   <div class="goal-picks" role="group" aria-label="Choose a daily goal">${[10, 20, 30, 50].map(g => `<button type="button" class="chip-btn ${g === s.dailyGoal ? 'on' : ''}" data-action="goal:${g}" aria-pressed="${g === s.dailyGoal}">${g}</button>`).join('')}</div>
  </section>`;
 }

 function streakDialog(s) {
  const canBuy = s.gems >= s.freezeCost && s.freezes < s.maxFreezes;
  return `<div class="heading"><h2>Your streak</h2><button type="button" class="btn outline small" data-action="closedialog">Close</button></div>
   <div class="streak-hero ${s.atRisk ? 'at-risk' : ''}">${flame(64, 'big')}<div class="streak-num big">${s.streak}<small> day streak</small></div>
   <p class="meta">Longest streak: ${s.longest} ${s.longest === 1 ? 'day' : 'days'}</p></div>
   ${s.atRisk ? '<p class="warn">Your streak is at risk. Finish one activity today to keep it.</p>' : ''}
   ${calendar(s)}
   <div class="freeze-box"><div><strong>❄ Streak freeze</strong><p class="meta">Protects your streak if you miss one day. You own ${s.freezes} of ${s.maxFreezes}. You still earn your streak by learning yourself.</p></div>
   <button type="button" class="btn small" data-action="freeze" ${canBuy ? '' : 'disabled'}>${icon('gem')} ${s.freezeCost}</button></div>`;
 }

 function pathCard(s, lessons, recommendedLesson, isOpen) {
  if (!lessons.length) return '';
  const idx = Math.max(0, lessons.findIndex(l => l.id === recommendedLesson.id));
  const from = Math.max(0, idx - 1), list = lessons.slice(from, from + 6);
  const offsets = [0, 46, 74, 46, 0, -46, -74, -46];
  const nodes = list.map((l, i) => {
    const done = s.completed.includes(l.id), open = isOpen(l.world), current = l.id === recommendedLesson.id;
    const cls = done ? 'done' : current ? 'current' : open ? 'open' : 'locked';
    const face = done ? '✓' : current ? '★' : open ? from + i + 1 : '🔒';
    const inner = `<span class="node-face">${face}</span>${current ? '<span class="node-start">START</span>' : ''}<span class="node-title">${escape(l.title)}</span>`;
    const style = `style="margin-left:${offsets[(from + i) % offsets.length]}px"`;
    return open || done ? `<a class="path-node ${cls}" ${style} href="#lesson/${escape(l.id)}">${inner}</a>` : `<span class="path-node ${cls}" ${style} aria-disabled="true">${inner}</span>`;
  }).join('');
  return `<section class="panel path-card"><div class="heading"><h2>Your learning path</h2><a href="#adventure">View map</a></div><div class="path">${nodes}</div></section>`;
 }

 function tierBadge(tier, size = 28) {
  const c = TIER_COLORS[tier] || '#9aa5b1';
  return `<span class="tier" style="--tier:${c};width:${size}px;height:${size}px" title="${tier} league"><svg viewBox="0 0 24 24" width="${size * .62}" height="${size * .62}" aria-hidden="true"><path fill="#fff" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 16.9 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z"/></svg></span>`;
 }

function searchResults(list, q) {
  const text = String(q || '').trim();
  if (text.length < 2) return '<p class="search-hint">Type at least 2 letters to find classmates and friends.</p>';
  if (list === undefined || list === null) return '<div class="skeleton-card" aria-busy="true"><i></i><i></i></div>';
  if (!list.length) return `<p class="search-hint">No students found for “${escape(text)}”. Check the spelling, or ask them for their friend code.</p>`;
  return '<ul class="fr-list">' + list.map(p => {
   const action = p.status === 'friends' ? '<span class="done-pill">Friends ✓</span>'
    : p.status === 'requested' ? '<span class="req-pill">Requested ✓</span>'
    : p.status === 'incoming' ? `<button type="button" class="btn small" data-action="accept:${p.fid}">Accept</button>`
    : `<button type="button" class="btn small" data-action="request:${p.fid}">＋ Add</button>`;
   return `<li class="fr-row"><span class="av" aria-hidden="true">${escape(p.avatar)}</span>
    <span class="who"><strong>${escape(p.name)} <em class="tag">#${escape(p.tag)}</em></strong><small>${flame(12)} ${p.streak} day${p.streak === 1 ? '' : 's'} · ${tierBadge(p.league, 14)} ${escape(p.league)} · ${p.xp} XP</small></span>${action}</li>`;
  }).join('') + '</ul>';
 }

 function requestsPanel(data) {
  const req = data.requests || [], pend = data.pending || [];
  if (!req.length && !pend.length) return '';
  const incoming = req.map(r => `<li class="fr-row"><span class="av" aria-hidden="true">${escape(r.avatar)}</span><span class="who"><strong>${escape(r.name)} <em class="tag">#${escape(r.tag)}</em></strong><small>wants to be your friend</small></span>
    <button type="button" class="btn small" data-action="accept:${r.fid}">Accept</button><button type="button" class="btn subtle small" data-action="decline:${r.fid}">Decline</button></li>`).join('');
  const outgoing = pend.map(r => `<li class="fr-row"><span class="av" aria-hidden="true">${escape(r.avatar)}</span><span class="who"><strong>${escape(r.name)} <em class="tag">#${escape(r.tag)}</em></strong><small>request sent</small></span>
    <button type="button" class="btn subtle small" data-action="cancel:${r.fid}">Cancel</button></li>`).join('');
  return `<section class="panel req-card">${req.length ? `<div class="heading"><h3>Friend requests</h3><span class="count">${req.length}</span></div><ul class="fr-list">${incoming}</ul>` : ''}${pend.length ? `<h4 class="sub-h">Waiting for an answer</h4><ul class="fr-list">${outgoing}</ul>` : ''}</section>`;
 }

 function friendsPage(s, data, search = {}) {
  if (s.demo) return `<div class="section-intro"><h1>Friends &amp; League</h1><p>Learn together and compete in a friendly weekly league.</p></div><section class="panel"><h3>Not in the demonstration account</h3><p>Friends and leagues need a real student account, so your friends stay private and saved.</p><a class="btn" href="#home">Back to home</a></section>`;
  if (s.role !== 'student') return `<div class="section-intro"><h1>Friends &amp; League</h1><p>Friends and leagues are for student accounts.</p></div><section class="panel"><p>Sign in with a student account to add friends and join the weekly league.</p><a class="btn" href="#home">Back to home</a></section>`;
  if (s.guest) return `<div class="section-intro"><h1>Friends &amp; League</h1><p>Learn together and compete in a friendly weekly league.</p></div><section class="panel"><h3>Sign in to add friends</h3><p>Friends, streaks and the weekly league are saved to your student account.</p><a class="btn" href="#login/student">Student sign-in</a></section>`;
  if (data === false) return `<div class="section-intro"><h1>Friends &amp; League</h1><p>Friends are unavailable right now.</p></div><section class="panel"><p>Please try again in a moment.</p><a class="btn" href="#friends">Retry</a></section>`;
  if (!data) return `<div class="section-intro"><h1>Friends &amp; League</h1><p>Loading your friends…</p></div><section class="panel skeleton-card" aria-busy="true"><i></i><i></i><i></i></section>`;
  const lg = data.league, pct = lg.nextAt ? Math.min(100, Math.round(100 * (lg.weekXp - lg.base) / (lg.nextAt - lg.base))) : 100;
  const rows = data.board.map(p => `<li class="lb-row ${p.me ? 'me' : ''}">
    <span class="rank">${p.rank <= 3 ? ['🥇', '🥈', '🥉'][p.rank - 1] : p.rank}</span>
    <span class="av" aria-hidden="true">${escape(p.avatar)}</span>
    <span class="who"><strong>${escape(p.name)}${p.me ? ' (you)' : ''}</strong><small>${flame(12)} ${p.streak} day${p.streak === 1 ? '' : 's'} · ${tierBadge(p.league, 14)} ${p.league}</small></span>
    <span class="xpv">${p.weekXp} XP</span></li>`).join('');
  const friendRows = data.friends.length ? data.friends.map(f => `<li class="fr-row">
    <span class="av" aria-hidden="true">${escape(f.avatar)}</span>
    <span class="who"><strong>${escape(f.name)}</strong><small>${flame(12)} ${f.streak} day streak · ${f.xp} XP total</small></span>
    ${f.doneToday ? '<span class="done-pill">Learned today ✓</span>' : `<button type="button" class="btn outline small" data-action="nudge:${f.fid}" ${data.board.find(b => b.fid === f.fid)?.nudged ? 'disabled' : ''}>${data.board.find(b => b.fid === f.fid)?.nudged ? 'Nudged ✓' : '👋 Nudge'}</button>`}
    <button type="button" class="btn subtle small" data-action="unfriend:${f.fid}" aria-label="Remove ${escape(f.name)}">Remove</button></li>`).join('')
   : '<li class="empty">No friends yet. Share your code or enter a friend’s code to start a friendly competition.</li>';
  return `<div class="section-intro"><h1>Friends &amp; League</h1><p>Compete on weekly XP and keep each other’s streaks going.</p></div>
  ${data.nudgedBy.length ? `<aside class="panel nudge-note" role="status">👋 ${data.nudgedBy.map(escape).join(', ')} nudged you to keep your streak going today!</aside>` : ''}
  <div class="friends-grid">
   <div class="stack">
    <section class="panel league-card"><div class="league-top">${tierBadge(lg.tier, 54)}<div><span class="eyebrow">This week</span><h2>${lg.tier} league</h2></div></div>
     <div class="progress" role="progressbar" aria-label="Progress to next league" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
     <p class="meta">${lg.weekXp} XP this week${lg.next ? ` · ${lg.nextAt - lg.weekXp} XP to ${lg.next}` : ' · Top league reached!'}</p></section>
    <section class="panel"><div class="heading"><h3>Weekly leaderboard</h3><span class="meta">Resets every Monday</span></div><ol class="lb">${rows}</ol></section>
   </div>
   <div class="stack">
    <section class="panel find-card"><h3>Find friends</h3>
     <div class="search-row"><span class="search-ico" aria-hidden="true">🔍</span><label class="sr-only" for="friend-search">Search students by name</label><input id="friend-search" type="search" placeholder="Search students by name" value="${escape(search.q || '')}" autocomplete="off" maxlength="40" spellcheck="false"></div>
     <div id="search-results" aria-live="polite">${searchResults(search.results, search.q || '')}</div></section>
    ${requestsPanel(data)}
    <section class="panel code-card"><h3>Your friend code</h3><div class="code-row"><code id="friend-code">${escape(data.code)}</code><button type="button" class="btn small" data-action="copycode">Copy</button></div>
     <p class="meta">Only people you give this code to can add you. Friends see your display name and avatar, never your email.</p>
     <button type="button" class="btn subtle small" data-action="discover:${data.discoverable ? 'off' : 'on'}" aria-pressed="${data.discoverable}">${data.discoverable ? '✓ Other students can find me by name' : 'Hidden from search. Tap to allow'}</button></section>
    <section class="panel"><h3>Add a friend</h3><div class="add-row"><label class="sr-only" for="friend-input">Friend code</label><input id="friend-input" placeholder="ABCD-2345" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false"><button type="button" class="btn small" data-action="addfriend">Add</button></div></section>
    <section class="panel"><div class="heading"><h3>Friends</h3><span class="meta">${data.friends.length} / ${data.max}</span></div><ul class="fr-list">${friendRows}</ul></section>
   </div>
  </div>`;
 }

 /* ---------- celebration effects ---------- */
 function confetti(n = 46) {
  const layer = document.createElement('div');
  layer.className = 'confetti'; layer.setAttribute('aria-hidden', 'true');
  const colors = ['#E31E24', '#F37021', '#FDB913', '#00A651', '#00AEEF', '#0054a6'];
  for (let i = 0; i < n; i++) {
   const p = document.createElement('i');
   p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};--dx:${(Math.random() - .5) * 220}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .35}s;animation-duration:${1.6 + Math.random() * 1.1}s`;
   layer.append(p);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3200);
 }
 function xpPopup(amount) {
  const chip = document.querySelector('.top-stats .xp')?.closest('.chip');
  const box = chip?.getBoundingClientRect();
  const r = box && box.width > 0 ? box : null;
  const pop = document.createElement('div');
  pop.className = 'xp-pop'; pop.textContent = '+' + amount + ' XP';
  pop.style.left = (r ? r.left + r.width / 2 : window.innerWidth - 80) + 'px';
  pop.style.top = (r ? r.bottom + 6 : 70) + 'px';
  document.body.append(pop);
  setTimeout(() => pop.remove(), 1900);
 }
 function beep(kind) {
  try {
   const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
   const ctx = new Ctx(), notes = kind === 'streak' ? [523, 659, 784, 1047] : [659, 880];
   notes.forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * .11;
    o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + .24);
   });
   setTimeout(() => ctx.close(), 900);
  } catch { /* audio is optional */ }
 }
 function banner({ title, body, big, calm }) {
  document.querySelector('.celebrate')?.remove();
  const node = document.createElement('div');
  node.className = 'celebrate'; node.setAttribute('role', 'status');
  node.innerHTML = `<div class="celebrate-card">${big}<h2>${escape(title)}</h2><p>${escape(body)}</p><button type="button" class="btn small" data-celebrate-close>Continue</button></div>`;
  document.body.append(node);
  const close = () => node.remove();
  node.addEventListener('click', e => { if (e.target === node || e.target.closest('[data-celebrate-close]')) close(); });
  setTimeout(close, calm ? 4200 : 5200);
 }

 /** Compare the previous and new state and play the right celebration. */
 let seen = null;
 function celebrate(s) {
  const calm = s.profile.motion === true; // "reduced motion" students get a quiet toast-free experience
  const now = { id: s.guest ? 'guest' : s.profile.name + ':' + s.role, xp: s.xp, streak: s.streak, goalMet: s.todayXp >= s.dailyGoal && s.todayXp > 0, level: s.level, day: s.today };
  const prev = seen; seen = now;
  if (!prev || prev.id !== now.id || prev.day !== now.day) return;
  const gained = now.xp - prev.xp;
  if (gained > 0) { if (!calm) xpPopup(gained); if (s.profile.sound) beep('xp'); }
  if (now.streak > prev.streak) {
   if (!calm) confetti();
   if (s.profile.sound) beep('streak');
   banner({ title: now.streak + ' day streak!', body: now.streak === 1 ? 'You started a streak. Come back tomorrow to keep it going.' : 'You kept your streak alive. Keep learning every day!', big: flame(72, 'big'), calm });
  } else if (now.goalMet && !prev.goalMet) {
   if (!calm) confetti(36);
   banner({ title: 'Daily goal complete!', body: 'You reached your ' + s.dailyGoal + ' XP goal today.', big: '<span class="goal-star" aria-hidden="true">🎯</span>', calm });
  } else if (now.level > prev.level) {
   if (!calm) confetti(60);
   banner({ title: 'Level up!', body: 'You reached level ' + (now.level + 1) + '.', big: '<span class="goal-star" aria-hidden="true">⚡</span>', calm });
  }
 }

 return {
  streakCard: s => streakCard(withDefaults(s)), goalCard: s => goalCard(withDefaults(s)), streakDialog: s => streakDialog(withDefaults(s)),
  pathCard: (s, ...rest) => pathCard(withDefaults(s), ...rest), friendsPage: (s, ...rest) => friendsPage(withDefaults(s), ...rest), searchResults,
  celebrate: s => celebrate(withDefaults(s)), tierBadge, confetti
 };
}
