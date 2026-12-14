// The learning path: a winding road through zones. Each stop is a course, every third stop is a milestone.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const ZONES = [
 { name: 'Oasis Start', hue: 'sky', prize: 'Oasis Explorer' },
 { name: 'Dune Trail', hue: 'sand', prize: 'Dune Walker' },
 { name: 'Harbour Town', hue: 'sea', prize: 'Harbour Guide' },
 { name: 'Palm Gardens', hue: 'leaf', prize: 'Garden Keeper' },
 { name: 'Falcon Peaks', hue: 'dusk', prize: 'Peak Master' },
 { name: 'Starry Night', hue: 'night', prize: 'Night Sage' }
];

const SCENERY = {
 palm: '<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M20 58V26" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><g stroke="#2f9e6f" stroke-width="3.4" stroke-linecap="round" fill="none"><path d="M20 26c-6-7-13-6-17-2M20 26c6-7 13-6 17-2M20 26c-3-9-1-14 0-17M20 26c-8-1-13 3-15 8M20 26c8-1 13 3 15 8"/></g></svg>',
 cloud: '<svg viewBox="0 0 60 26" aria-hidden="true"><path d="M12 24a9 9 0 0 1 1-18 12 12 0 0 1 23-2 10 10 0 0 1 14 8 8 8 0 0 1-2 12z" fill="#fff" opacity=".9"/></svg>',
 dune: '<svg viewBox="0 0 80 24" aria-hidden="true"><path d="M0 24C14 4 30 2 44 14c10 8 22 6 36-4v14z" fill="#f4c97a"/></svg>',
 star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#ffd166"/></svg>',
 boat: '<svg viewBox="0 0 50 40" aria-hidden="true"><path d="M4 30h42l-6 8H10z" fill="#e9a23b"/><path d="M25 4v26M25 6l16 20H25z" fill="#fff"/></svg>'
};
const SCENE_BY_HUE = { sky: ['palm', 'cloud', 'cloud'], sand: ['dune', 'palm', 'dune'], sea: ['boat', 'cloud', 'boat'], leaf: ['palm', 'palm', 'cloud'], dusk: ['dune', 'cloud', 'star'], night: ['star', 'star', 'star'] };

const CHECK = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
const TROPHY = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* items: [{ id, title, titleAr, topics, pct, done }] in learning order. */
export function roadmapHTML(items, { route = id => '#teach/' + id, heading = 'Your learning path', sub = '' } = {}) {
 if (!items.length) return '';
 const firstOpen = items.findIndex(x => !x.done);
 const current = firstOpen === -1 ? items.length : firstOpen;
 const STEP = 128, TOP = 86, xs = [50, 24, 58, 80, 46, 22, 56, 78];
 const pos = items.map((_, i) => ({ x: xs[i % xs.length], y: TOP + i * STEP }));
 const height = TOP + items.length * STEP + 70;
 const d = pos.map((p, i) => i === 0 ? `M${p.x} ${p.y}` : (() => { const q = pos[i - 1], my = (q.y + p.y) / 2; return `C${q.x} ${my} ${p.x} ${my} ${p.x} ${p.y}`; })()).join(' ');
 const doneIdx = Math.min(current, items.length - 1);
 const dDone = pos.slice(0, doneIdx + 1).map((p, i) => i === 0 ? `M${p.x} ${p.y}` : (() => { const q = pos[i - 1], my = (q.y + p.y) / 2; return `C${q.x} ${my} ${p.x} ${my} ${p.x} ${p.y}`; })()).join(' ');
 let html = `<section class="rm" aria-label="${esc(heading)}"><header class="rm-head"><h2>${esc(heading)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</header><div class="rm-map" style="height:${height}px">`;
 html += `<svg class="rm-road" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true"><path class="rm-track" d="${d}"/><path class="rm-walked" d="${dDone}"/></svg>`;
 // zones
 const zoneCount = Math.ceil(items.length / 3);
 for (let z = 0; z < zoneCount; z++) {
  const zone = ZONES[z % ZONES.length], y0 = z === 0 ? 0 : TOP + z * 3 * STEP - STEP / 2 - 6;
  const scene = SCENE_BY_HUE[zone.hue];
  html += `<div class="rm-zone hue-${zone.hue}" style="top:${y0}px;height:${Math.min(3 * STEP, height - y0)}px"><span class="rm-zname">${esc(zone.name)}</span>${scene.map((s, k) => `<i class="rm-deco d${k + 1}" style="top:${28 + k * 112}px">${SCENERY[s]}</i>`).join('')}</div>`;
 }
 items.forEach((it, i) => {
  const p = pos[i], milestone = (i + 1) % 3 === 0 || i === items.length - 1;
  const state = it.done ? 'done' : i === current ? 'current' : 'locked';
  const inner = state === 'done' ? CHECK : state === 'locked' ? LOCK : `<b>${i + 1}</b>`;
  const body = `<span class="rm-dot">${milestone && state !== 'done' ? TROPHY : inner}</span><span class="rm-label"><b>${esc(it.title)}</b><small>${state === 'done' ? 'Complete' : state === 'current' ? (it.pct > 0 ? it.pct + '% done' : 'Start here') : 'Locked'}${milestone ? ' · milestone' : ''}</small></span>`;
  const cls = `rm-node ${state} ${milestone ? 'ms' : ''} ${p.x > 55 ? 'right' : ''}`;
  const style = `left:${p.x}%;top:${p.y}px`;
  html += state === 'locked'
   ? `<div class="${cls}" style="${style}" aria-label="${esc(it.title)}, locked. Finish the one before it to unlock.">${body}</div>`
   : `<a class="${cls}" style="${style}" href="${esc(route(it.id))}" ${state === 'current' ? 'aria-current="step"' : ''}>${body}</a>`;
 });
 html += `</div></section>`;
 return html;
}
