/* Play Zone: the games and Story Time hub (this replaces the old "Watch & Play Studio").
   Pure presentation. All data comes from the existing state, cabinets and lessons. */
import { noor, layla } from './lesson-player.mjs';
import { jamal, saqr, hudhud } from './cast.mjs';

const GRADIENTS = {
 blue: ['#3b82f6', '#7c5cff'], peach: ['#fb923c', '#fbbf24'], lavender: ['#8b5cf6', '#e879f9'],
 mint: ['#10b981', '#a3e635'], pink: ['#ec4899', '#fb923c'], yellow: ['#f59e0b', '#ef4444']
};
const SKILLS = {
 maze: ['Strategy', 'Reading'], dash: ['Speed', 'Reflexes'], invaders: ['Aim', 'Reading'], snake: ['Planning', 'Reading'], blocks: ['Puzzle', 'Spelling'],
 cross: ['Timing', 'Culture'], ninja: ['Reflexes', 'Reading'], launch: ['Aim', 'Logic'], quest: ['Platformer', 'Vocabulary'], race: ['Speed', 'Steering']
};
const BRAIN = ['🎯', '🧠', '🎈', '🔤', '🎧', '🧱', '🏜️', '🏁', '✍️', '🔧', '💬'];
const STORY_COLORS = ['#7c5cff', '#00a651', '#f37021', '#0054a6', '#e11d74', '#00aef0', '#d97706', '#334e68'];

/* little illustrated covers, drawn in white and gold over the card gradient */
const svg = body => `<svg viewBox="0 0 200 120" aria-hidden="true" focusable="false">${body}</svg>`;
const ART = {
 maze: svg(`<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M22 20h70v34M22 20v70h44M120 20h60v44h-34M104 100h76M146 68v32M66 100v-24"/></g><g fill="#fde047"><circle cx="90" cy="82" r="4"/><circle cx="116" cy="82" r="4"/><circle cx="176" cy="38" r="4"/></g><path d="M52 58 38 50a17 17 0 1 0 0 16z" fill="#fde047"/><circle cx="44" cy="52" r="2.4" fill="#1f2937"/>`),
 dash: svg(`<circle cx="156" cy="30" r="17" fill="#fff6a8"/><path d="M0 92Q50 58 104 84T200 74V120H0z" fill="#fff" opacity=".35"/><path d="M0 104Q60 84 120 100T200 96V120H0z" fill="#fff" opacity=".5"/><circle cx="56" cy="62" r="9" fill="#fff"/><path d="M56 71v18M56 78l-12 8M56 78l12 4M56 89l-9 14M56 89l10 14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M118 104l9-18 12 18z" fill="#92400e"/>`),
 invaders: svg(`<g fill="#fff" opacity=".8"><circle cx="20" cy="18" r="2"/><circle cx="170" cy="30" r="2.4"/><circle cx="96" cy="10" r="1.8"/><circle cx="184" cy="78" r="2"/></g><g fill="#fff"><rect x="34" y="26" width="34" height="26" rx="8"/><rect x="82" y="40" width="34" height="26" rx="8"/><rect x="130" y="26" width="34" height="26" rx="8"/></g><g fill="#7c3aed" font-family="Noto Sans Arabic Variable,sans-serif" font-weight="700" font-size="20" text-anchor="middle"><text x="51" y="47">ع</text><text x="99" y="61">ب</text><text x="147" y="47">م</text></g><path d="M100 98l-14 16h28z" fill="#fde047"/><path d="M100 70v22" stroke="#fde047" stroke-width="3" stroke-dasharray="3 5"/>`),
 snake: svg(`<g fill="#fff" opacity=".35">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<circle cx="${20 + c * 20}" cy="${20 + r * 20}" r="2"/>`).join('')).join('')}</g><path d="M30 80H80V40H140V80H170" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="172" cy="80" r="10" fill="#fff"/><circle cx="175" cy="77" r="2.4" fill="#1f2937"/><circle cx="110" cy="100" r="7" fill="#ef4444"/>`),
 blocks: svg(`<g opacity=".95"><rect x="30" y="92" width="26" height="22" rx="4" fill="#fde047"/><rect x="56" y="92" width="26" height="22" rx="4" fill="#fff"/><rect x="82" y="92" width="26" height="22" rx="4" fill="#fb7185"/><rect x="108" y="92" width="26" height="22" rx="4" fill="#fde047"/><rect x="134" y="92" width="26" height="22" rx="4" fill="#fff"/><rect x="56" y="66" width="26" height="22" rx="4" fill="#fb7185"/><rect x="108" y="66" width="26" height="22" rx="4" fill="#fff"/></g><g fill="#fff" opacity=".95"><rect x="82" y="8" width="24" height="20" rx="4"/><rect x="82" y="30" width="24" height="20" rx="4"/><rect x="106" y="30" width="24" height="20" rx="4"/></g><path d="M94 54v8" stroke="#fff" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>`),
 cross: svg(`<rect y="34" width="200" height="52" fill="#1f2937" opacity=".55"/><path d="M0 60h200" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" opacity=".8"/><rect x="26" y="42" width="40" height="18" rx="6" fill="#fde047"/><rect x="118" y="64" width="44" height="18" rx="6" fill="#fff"/><circle cx="38" cy="62" r="4" fill="#111"/><circle cx="56" cy="62" r="4" fill="#111"/><circle cx="132" cy="84" r="4" fill="#111"/><circle cx="150" cy="84" r="4" fill="#111"/><circle cx="96" cy="14" r="9" fill="#fff"/><path d="M89 10l-4-9 8 5M103 10l4-9-8 5" fill="#fff"/><circle cx="96" cy="108" r="8" fill="#fff" opacity=".6"/>`),
 ninja: svg(`<g font-family="Noto Sans Arabic Variable,sans-serif" font-weight="700" font-size="46" fill="#fff"><text x="38" y="86" transform="rotate(-18 60 70)">ك</text><text x="112" y="60" transform="rotate(16 130 50)">ت</text></g><path d="M20 110Q100 -10 184 62" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round"/><path d="M26 106Q100 6 178 60" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`),
 launch: svg(`<path d="M24 102Q100 -26 170 92" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 8" stroke-linecap="round" opacity=".9"/><path d="M96 14l5 11 12 1.4-9 8 2.6 12L96 40l-10.6 6.6L88 34.6l-9-8 12-1.4z" fill="#fde047"/><g fill="none" stroke="#fff" stroke-width="4"><circle cx="170" cy="94" r="18"/><circle cx="170" cy="94" r="9"/></g><circle cx="170" cy="94" r="3.4" fill="#fde047"/><rect x="14" y="98" width="26" height="14" rx="5" fill="#fff"/>`),
 quest: svg(`<rect x="0" y="92" width="78" height="28" rx="6" fill="#fff" opacity=".9"/><rect x="120" y="92" width="80" height="28" rx="6" fill="#fff" opacity=".9"/><rect x="82" y="60" width="34" height="9" rx="4" fill="#fde047"/><circle cx="99" cy="44" r="8" fill="#fde047"/><circle cx="99" cy="44" r="4" fill="#f59e0b"/><circle cx="40" cy="66" r="10" fill="#fff"/><path d="M34 62l-5-9 9 3M46 62l5-9-9 3" fill="#fff"/><path d="M40 76v10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
 race: svg(`<path d="M30 92Q10 40 70 34H130Q196 34 168 90Q140 112 90 100Z" fill="none" stroke="#fff" stroke-width="16" opacity=".35"/><path d="M30 92Q10 40 70 34H130Q196 34 168 90Q140 112 90 100Z" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 8"/><rect x="58" y="22" width="26" height="14" rx="5" fill="#fde047"/><rect x="150" y="62" width="14" height="26" rx="5" fill="#fff" transform="rotate(24 157 75)"/><path d="M100 96v-14M104 96v-14" stroke="#fff" stroke-width="3"/><path d="M96 82h12v-6H96z" fill="#fff"/>`)
};

const pad = n => String(n).padStart(2, '0');
const compact = n => n >= 10000 ? Math.round(n / 1000) + 'k' : String(n);

export function createPlayZone({ escape }) {
 const cabinetList = cabinets => Object.entries(cabinets);

 function cabinetCard([id, game], best, featured = false) {
  const [a, b] = GRADIENTS[game.colour] || GRADIENTS.blue;
  const tags = (SKILLS[id] || []).map(t => `<span class="pz-tag">${t}</span>`).join('');
  return `<article class="pz-card ${featured ? 'big' : ''}" style="--a:${a};--b:${b}">
   <a class="pz-art" href="#arcade/${id}" aria-label="Play ${escape(game.title)}">${ART[id] || ''}<span class="pz-play" aria-hidden="true">▶</span></a>
   <div class="pz-info"><h3>${escape(game.title)}</h3><p>${escape(game.description)}</p>
    <div class="pz-meta">${tags}${best ? `<span class="pz-best" title="Your best score">🏆 ${compact(best.score)}</span>` : '<span class="pz-new">NEW</span>'}</div>
    <a class="btn small" href="#arcade/${id}">Play</a></div></article>`;
 }

 function brainTile([title, desc], i) {
  const [a, b] = Object.values(GRADIENTS)[i % 6];
  return `<a class="pz-tile" href="#game/${i}" style="--a:${a};--b:${b}"><span class="pz-emoji" aria-hidden="true">${BRAIN[i] || '🎮'}</span><span class="pz-tile-text"><strong>${escape(title)}</strong><small>${escape(desc)}</small></span><span class="pz-go" aria-hidden="true">›</span></a>`;
 }

 function storyShelves(state, lessons, worlds) {
  const viewed = new Map((state.viewing || []).map(v => [v.lesson, v]));
  const progressOf = lesson => { const v = viewed.get(lesson.id); if (!v) return { seen: 0, done: false }; let seen = 0; try { seen = JSON.parse(v.visited).length; } catch { seen = 0; } return { seen: Math.min(seen, lesson.items.length), done: Boolean(v.completed_at) || seen >= lesson.items.length }; };
  const resume = lessons.map(l => ({ l, p: progressOf(l) })).find(x => x.p.seen > 0 && !x.p.done);
  const ring = (frac, done) => `<span class="pz-ring" style="--p:${Math.round(frac * 100)}" aria-label="${done ? 'Finished' : Math.round(frac * 100) + '% watched'}">${done ? '✓' : ''}</span>`;
  const poster = (l, world) => {
   const p = progressOf(l), col = STORY_COLORS[l.world % STORY_COLORS.length], glyph = l.items[0].ar.trim().split(/\s+/)[0].slice(0, 4);
   return `<a class="pz-story ${p.done ? 'done' : ''}" href="#videos/${escape(l.id)}" style="--c:${col}">
    <span class="pz-poster"><bdi class="ar" lang="ar" dir="rtl">${escape(glyph)}</bdi>${ring(p.seen / l.items.length, p.done)}</span>
    <strong>${escape(l.title)}</strong><small>${l.items.length} cards · ${Math.max(1, Math.round(l.items.length * 6 / 60))} min${p.seen && !p.done ? ' · continue' : ''}</small></a>`;
  };
  const shelves = worlds.map((world, w) => {
   const list = lessons.filter(l => l.world === w); if (!list.length) return '';
   const done = list.filter(l => progressOf(l).done).length;
   return `<div class="pz-shelf" style="--c:${STORY_COLORS[w % STORY_COLORS.length]}"><div class="pz-shelf-head"><h3><span aria-hidden="true">${escape(world[1])}</span> ${escape(world[0])}</h3><span class="pz-count">${done}/${list.length} stories</span></div><div class="pz-row">${list.map(l => poster(l, world)).join('')}</div></div>`;
  }).join('');
  const resumeCard = resume ? `<a class="pz-resume" href="#videos/${escape(resume.l.id)}"><span class="pz-resume-art" aria-hidden="true">${noor('happy', 74)}</span><span><small>Continue where you left off</small><strong>${escape(resume.l.title)}</strong><em>Card ${resume.p.seen} of ${resume.l.items.length}</em></span><span class="pz-go" aria-hidden="true">▶</span></a>` : '';
  return resumeCard + shelves;
 }

 function page(state, { tab = 'all', cabinets, games, worlds, lessons }) {
  const list = cabinetList(cabinets), bests = new Map((state.arcadeBests || []).map(b => [b.game, b]));
  const dayNumber = Math.floor(Date.now() / 86400000), featured = list[dayNumber % list.length];
  const played = (state.activity || []).filter(a => a.kind === 'arcade' || a.kind === 'game').length;
  const bestScore = Math.max(0, ...(state.arcadeBests || []).map(b => b.score));
  const stories = (state.viewing || []).filter(v => v.completed_at).length;
  const show = name => tab === 'all' || tab === name;
  const tabs = [['all', 'Everything', '✨'], ['arcade', 'Arcade', '🕹️'], ['brain', 'Brain games', '🧠'], ['stories', 'Story Time', '📖']]
   .map(([id, label, icon]) => `<button type="button" role="tab" class="pz-tab ${tab === id ? 'on' : ''}" aria-selected="${tab === id}" data-action="pztab:${id}"><span aria-hidden="true">${icon}</span> ${label}</button>`).join('');
  return `<div class="pz">
   <section class="pz-hero" aria-label="Play Zone">
    <div class="pz-hero-text"><span class="pz-kicker">Play Zone</span><h1>Learn Arabic by playing</h1><p>Arcade cabinets, brain games and short stories. Every game teaches real Arabic, so every minute counts.</p>
     <div class="pz-actions"><a class="btn" href="#arcade/${featured[0]}">▶ Game of the day</a><a class="btn outline" href="#call">📞 Call a friend</a><button type="button" class="btn outline" data-action="pzsurprise">🎲 Surprise me</button></div>
     <div class="pz-stats"><span><b>${played}</b> games played</span><span><b>${compact(bestScore)}</b> best score</span><span><b>${stories}</b> stories finished</span></div></div>
    <div class="pz-cast" aria-hidden="true"><span class="c1">${jamal('happy', 92)}</span><span class="c2">${saqr('happy', 100)}</span><span class="c3">${hudhud('happy', 88)}</span><span class="c4">${noor('happy', 104)}</span></div>
    <i class="pz-bubble b1" aria-hidden="true">🎮</i><i class="pz-bubble b2" aria-hidden="true">⭐</i><i class="pz-bubble b3" aria-hidden="true">ع</i><i class="pz-bubble b4" aria-hidden="true">🧩</i>
   </section>
   <div class="pz-tabs" role="tablist" aria-label="Play Zone sections">${tabs}</div>
   ${show('arcade') ? `<section class="pz-section" id="arcade-catalogue" aria-labelledby="arcade-heading">
     <div class="pz-section-head"><h2 id="arcade-heading" tabindex="-1">🕹️ Arcade</h2><p>${list.length} cabinets · tap a cover to play</p></div>
     <div class="pz-featured"><span class="pz-ribbon">Game of the day</span>${cabinetCard(featured, bests.get(featured[0]), true)}</div>
     <div class="pz-grid">${list.filter(([id]) => id !== featured[0]).map(c => cabinetCard(c, bests.get(c[0]))).join('')}</div></section>` : ''}
   ${show('brain') ? `<section class="pz-section" id="pz-brain" aria-labelledby="pz-brain-h"><div class="pz-section-head"><h2 id="pz-brain-h">🧠 Brain games</h2><p>Quick rounds that sharpen your Arabic</p></div>
     <div class="pz-tiles">${games.slice(0, 11).map(brainTile).join('')}</div></section>` : ''}
   ${show('stories') ? `<section class="pz-section" id="pz-stories" aria-labelledby="pz-stories-h"><div class="pz-section-head"><h2 id="pz-stories-h">📖 Story Time</h2><p>Short, narrated stories with a character guide. Watch, listen, then play.</p></div>${storyShelves(state, lessons, worlds)}</section>` : ''}
  </div>`;
 }

 /* ---------- the story player ---------- */
 function story({ lesson, world, video, state, speed, helpers, nextLesson, gameRoute }) {
  const { soundButtons, link, btn } = helpers;
  const index = video.index, total = lesson.items.length, item = lesson.items[index];
  const cast = [['noor', noor], ['camel', jamal], ['hoopoe', hudhud], ['falcon', saqr]], [who, make] = cast[index % cast.length];
  const col = STORY_COLORS[lesson.world % STORY_COLORS.length];
  const lines = [`Card ${index + 1} of ${total}`, 'Listen closely!', 'Say it with me!', 'Nice one, keep going!'];
  const finished = video.visited.size >= total;
  const dots = lesson.items.map((_, i) => `<button type="button" class="pz-dot ${i === index ? 'on' : video.visited.has(i) ? 'seen' : ''}" data-action="storyjump:${i}" aria-label="Go to card ${i + 1}" ${i === index ? 'aria-current="true"' : ''}></button>`).join('');
  const rate = speed;
  return `<section class="story" style="--c:${col}" aria-label="Story: ${escape(lesson.title)}">
   <header class="story-top"><a class="btn outline small" href="#classroom">← My Classroom</a>
    <div class="story-title"><small>Story Time · ${escape(world[0])}</small><h2>${escape(lesson.title)}</h2></div>
    <div class="story-speed" role="group" aria-label="Story pace">${[.5, .75, 1, 1.25, 1.5].map(r => `<button type="button" class="${r === rate ? 'on' : ''}" data-action="video-speed:${r}" aria-pressed="${r === rate}">${r}×</button>`).join('')}</div></header>
   <div class="story-stage"><i class="s-orb o1"></i><i class="s-orb o2"></i><i class="s-orb o3"></i>
    <div class="story-host"><span class="story-char">${make('idle', 96)}</span><span class="story-say">${escape(lines[index % lines.length])}</span></div>
    <div class="story-card"><span class="story-count">${pad(index + 1)} / ${pad(total)}</span>
     <bdi class="ar story-ar" lang="ar" dir="rtl">${escape(item.ar)}</bdi><span class="story-say-text">${escape(item.say)}</span><strong class="story-en">${escape(item.en)}</strong>
     <div class="row story-sounds">${soundButtons(item.ar)}</div></div>
    ${video.running ? `<div class="story-timer" aria-hidden="true"><i style="animation-duration:${(6 / rate).toFixed(2)}s"></i></div>` : ''}
    <div class="story-nav"><button type="button" class="story-btn" data-action="video-prev" aria-label="Previous card" ${index <= 0 ? 'disabled' : ''}>◀</button>
     <button type="button" class="story-play" data-action="video-play" aria-label="${video.running ? 'Pause' : video.ended ? 'Replay' : 'Play'}">${video.running ? '⏸' : video.ended ? '↻' : '▶'}</button>
     <button type="button" class="story-btn" data-action="video-next" aria-label="Next card" ${index >= total - 1 ? 'disabled' : ''}>▶</button></div></div>
   <div class="story-dots" role="group" aria-label="Cards">${dots}</div>
   <details class="story-transcript"><summary>Read the whole story</summary><ol>${lesson.items.map((x, i) => `<li><button type="button" data-action="storyjump:${i}"><bdi class="ar" lang="ar" dir="rtl">${escape(x.ar)}</bdi> <span>${escape(x.en)}</span></button></li>`).join('')}</ol></details>
   ${finished ? `<div class="story-end"><div class="story-end-char" aria-hidden="true">${layla('happy', 84)}</div><div><h3>You finished the story! 🎉</h3><p>Now play a quick game or take the story check to lock it in.</p><div class="row">${link('▶ Play a game', gameRoute, 'video-game-ready')}${state.preview ? '' : btn('Take the story check', 'start:video:' + lesson.id, 'outline')}${nextLesson ? link('Next story →', 'videos/' + nextLesson.id, 'subtle') : ''}</div></div></div>` : ''}
  </section>`;
 }

 return { page, story };
}
