/* Duolingo-style learning path for LUGHA: unit banners, winding 3D nodes, stars, chests, Noor beside the next lesson. */
import { noor } from './lesson-player.mjs';

const UNIT_COLORS = [
 ['#00a651', '#047857'], ['#0054a6', '#003366'], ['#f37021', '#c2410c'], ['#7c5cff', '#5b3fd6'],
 ['#e31e24', '#b91c1c'], ['#00aef0', '#0e7490'], ['#fdb913', '#b45309'], ['#334e68', '#1f2f40']
];
const DECOR = ['🌴', '🌸', '🏘️', '🪐', '🏙️', '✍️', '🐪', '⛰️'];
const ICONS = {
 star: 'M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.8L12 17.7 6 21l1.3-6.8-5-4.7 6.8-.8z',
 book: 'M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H6a2 2 0 0 0-2 2z M6 18v3',
 ear: 'M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3.5v6H4z M16.5 14H20v6h-3.5z',
 pencil: 'M4 20l1-4.5L16.5 4a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19z',
 chat: 'M4 5h16v11H9.5L5 20v-4H4z',
 bolt: 'M13 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z',
 flag: 'M6 3v18 M6 4h12l-2.5 4 2.5 4H6',
 check: 'M5 12.5l4.5 4.5L19 7.5',
 lock: 'M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v10H5z'
};
const CYCLE = ['star', 'book', 'ear', 'pencil', 'chat', 'bolt'];
const svg = (name, size = 30, fill = true) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="${fill && name !== 'check' && name !== 'lock' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${name === 'check' ? 3.4 : fill && name !== 'lock' ? 1.2 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[name]}"/></svg>`;
const chest = (open, locked) => `<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M6 20c0-8 8-12 18-12s18 4 18 12z" fill="${locked ? '#cbd5e1' : '#d97706'}"/><rect x="6" y="20" width="36" height="20" rx="3" fill="${locked ? '#94a3b8' : '#f59e0b'}"/><rect x="6" y="26" width="36" height="4" fill="${locked ? '#64748b' : '#92400e'}" opacity=".5"/><rect x="20" y="22" width="8" height="12" rx="2" fill="${locked ? '#475569' : '#fde68a'}"/>${open ? '<path d="M24 4l2 4 4 .6-3 3 .8 4L24 13.6l-3.8 2 .8-4-3-3 4-.6z" fill="#fde047"/>' : ''}</svg>`;

export function createPath({ escape }) {
 function learningPath(state, lessons, worlds, isOpen, recommendedLesson) {
  const s = { completed: [], bosses: [], activity: [], ...(state || {}) };   // tolerate partial (demo/preview) states
  const safe = true; void safe;
  const scoreOf = {};
  (s.activity || []).filter(a => a.kind === 'lesson').forEach(a => { scoreOf[a.target] = Math.max(scoreOf[a.target] || 0, a.score ?? 100); });
  const stars = score => (score >= 100 ? 3 : score >= 75 ? 2 : 1);
  let nodeIndex = 0;
  const units = worlds.map((world, w) => {
   const list = lessons.filter(l => l.world === w);
   if (!list.length) return '';
   const open = isOpen(w), [color, dark] = UNIT_COLORS[w % UNIT_COLORS.length];
   const doneCount = list.filter(l => s.completed.includes(l.id)).length;
   const bossDone = s.bosses.includes(w), bossReady = open && doneCount === list.length;
   const nodes = list.map((l, i) => {
    const done = s.completed.includes(l.id), current = recommendedLesson && l.id === recommendedLesson.id;
    const cls = done ? 'done' : current ? 'current' : open ? 'open' : 'locked';
    const icon = done ? 'check' : !open ? 'lock' : CYCLE[(i === 0 ? 0 : i) % CYCLE.length];
    const x = Math.round(Math.sin(nodeIndex++ * 0.95) * 74);
    const face = `<span class="pn-face">${svg(icon, 32, !done && open)}</span>`;
    const starsRow = done ? `<span class="pn-stars" aria-label="${stars(scoreOf[l.id] ?? 100)} of 3 stars">${[1, 2, 3].map(n => `<i class="${n <= stars(scoreOf[l.id] ?? 100) ? 'on' : ''}">★</i>`).join('')}</span>` : '';
    const label = `<span class="pn-title">${escape(l.title)}</span>`;
    const body = open || done
     ? `<a class="pn-btn" href="#lesson/${escape(l.id)}" aria-label="${escape(l.title)}${done ? ', completed' : current ? ', start here' : ''}">${face}</a>`
     : `<span class="pn-btn" aria-label="${escape(l.title)}, locked">${face}</span>`;
    const extra = current ? `<span class="pn-start">START</span><div class="pn-char" aria-hidden="true">${noor('happy', 92)}<span class="pn-say">Let’s learn!</span></div>` : '';
    return `<div class="pn ${cls}" style="--x:${x}px">${extra}${body}${starsRow}${label}</div>`;
   }).join('');
   const bossNode = `<div class="pn boss ${bossDone ? 'done' : bossReady ? 'current ready' : 'locked'}" style="--x:${Math.round(Math.sin(nodeIndex++ * 0.95) * 74)}px">
     ${bossReady || bossDone ? `<button type="button" class="pn-btn" data-action="start:boss:${w}" aria-label="World challenge${bossDone ? ', completed' : ''}"><span class="pn-face">${chest(bossDone, false)}</span></button>` : `<span class="pn-btn" aria-label="World challenge, locked"><span class="pn-face">${chest(false, true)}</span></span>`}
     <span class="pn-title">World challenge</span></div>`;
   const side = w % 2 === 0 ? 'r' : 'l';
   return `<div class="unit ${open ? '' : 'is-locked'}" data-world="${w}" style="--unit:${color};--unit-dark:${dark}">
    <div class="unit-banner"><div><small>UNIT ${w + 1} · ${doneCount}/${list.length}</small><h3>${escape(world[0])}</h3><p>${escape(world[2])}</p></div><a class="unit-btn" href="#world/${w}" aria-label="Open ${escape(world[0])} overview">${svg('book', 22, false)}</a></div>
    <div class="unit-path"><span class="decor d-${side}" aria-hidden="true">${DECOR[w % DECOR.length]}</span><span class="decor d2-${side === 'r' ? 'l' : 'r'}" aria-hidden="true">${DECOR[(w + 3) % DECOR.length]}</span>${nodes}${bossNode}</div></div>`;
  }).join('');
  return `<section class="panel path2" aria-label="Your learning path"><div class="path-scroll" id="path-scroll">${units}</div></section>`;
 }
 /** Scroll the path (not the page) so the current lesson sits in the middle. */
 function focusPath() {
  const box = document.getElementById('path-scroll');
  const target = box?.querySelector('.pn.current');
  if (!box || !target) return;
  const top = target.offsetTop - box.clientHeight / 2 + target.offsetHeight / 2;
  let parent = target.offsetParent, offset = target.offsetTop;
  while (parent && parent !== box) { offset += parent.offsetTop; parent = parent.offsetParent; }
  box.scrollTop = Math.max(0, offset - box.clientHeight / 2 + target.offsetHeight / 2);
  void top;
 }
 return { learningPath, focusPath };
}
