/* Nine Gems sign-in panel — vanilla port of the Voices of GSG LoginScreen left panel.
   Same artwork, labels, hover/auto-cycle behaviour and colours. Presentation only. */
import { WHEEL_PATHS, WHEEL_VIEWBOX, LOGO_PATHS, LOGO_VIEWBOX } from './giis-shapes.mjs';
import { icon } from './gsg-icons.mjs';

const GIIS_COLORS = { red: '#ED1C24', sky: '#00AEEF', blue: '#0D57A6', green: '#A6CE39', orange: '#F7941D' };
const LOGO_ORDER = ['green', 'orange', 'blue', 'sky', 'red'];
const BLADES = ['green', 'blue', 'sky', 'red', 'orange'];
const CYCLE_MS = 3200;

const GEMS = [
 { name: 'Learning Communities', lines: ['Learning', 'Communities'], blurb: 'Collaborative classrooms where students, teachers and parents learn together.', blade: 'green', icon: 'users', x: 382, y: 146, anchor: 'start' },
 { name: 'Creativity & Innovation', lines: ['Creativity &', 'Innovation'], blurb: 'Design thinking, robotics and bold ideas that solve real-world problems.', blade: 'blue', icon: 'lightbulb', x: 433, y: 224, anchor: 'start' },
 { name: 'Visual & Digital Arts', lines: ['Visual &', 'Digital Arts'], blurb: 'Painting, photography, film and digital media that bring stories to life.', blade: 'blue', icon: 'palette', x: 441, y: 297, anchor: 'start' },
 { name: 'Fine & Performing Arts', lines: ['Fine &', 'Performing Arts'], blurb: 'Music, dance and theatre that build confidence on every stage.', blade: 'sky', icon: 'music', x: 429, y: 370, anchor: 'start' },
 { name: 'Sports Excellence, Health & Fitness', lines: ['Sports Excellence,', 'Health & Fitness'], blurb: 'Athletics, team sports and wellbeing for a strong body and a balanced mind.', blade: 'sky', icon: 'trophy', x: 369, y: 441, anchor: 'start' },
 { name: 'Ethics & Discipline', lines: ['Ethics &', 'Discipline'], blurb: 'Integrity, respect and responsibility in everything we do.', blade: 'red', icon: 'scale', x: 230, y: 370, anchor: 'end' },
 { name: 'Community Connection', lines: ['Community', 'Connection'], blurb: 'Service projects and outreach that give back to Abu Dhabi and beyond.', blade: 'red', icon: 'heart-handshake', x: 132, y: 297, anchor: 'end' },
 { name: 'Personality Development', lines: ['Personality', 'Development'], blurb: 'Communication, presence and self-belief nurtured in every learner.', blade: 'orange', icon: 'smile', x: 124, y: 224, anchor: 'end' },
 { name: 'Leadership & Entrepreneurship', lines: ['Leadership &', 'Entrepreneurship'], blurb: 'Student councils, start-ups and initiative that turn ideas into impact.', blade: 'orange', icon: 'rocket', x: 153, y: 146, anchor: 'end' },
];

const WHEEL_BOX = { x: 134, y: 114, w: 293, h: 371 };
const WHEEL_CENTER = { x: 584, y: 584 };
const POP = Object.fromEntries(BLADES.map(b => {
 const n = WHEEL_PATHS[b].match(/-?\d+(\.\d+)?/g).map(Number);
 let sx = 0, sy = 0, c = 0;
 for (let i = 0; i + 1 < n.length; i += 2) { sx += n[i]; sy += n[i + 1]; c++; }
 const dx = sx / c - WHEEL_CENTER.x, dy = sy / c - WHEEL_CENTER.y, len = Math.hypot(dx, dy) || 1;
 return [b, [dx / len, dy / len]];
}));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logoSvg = size => `<svg width="${size}" height="${size}" viewBox="${LOGO_VIEWBOX}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GIIS logo">${
 LOGO_ORDER.map((k, i) => `<path d="${LOGO_PATHS[k]}" fill="${GIIS_COLORS[k]}" stroke="${GIIS_COLORS[k]}" stroke-width="5" stroke-linejoin="round" class="ng-petal" style="animation-delay:${i * 90}ms;transform-box:view-box;transform-origin:center"/>`).join('')}</svg>`;

function mount() {
 const root = document.getElementById('brand-panel');
 if (!root || root.dataset.mounted) return;
 root.dataset.mounted = '1';
 const gemsTitle = ['#ED1C24', '#F7941D', '#A6CE39', '#0D57A6'];
 root.innerHTML = `
  <div class="ng-grid"></div><i class="ng-blob ng-b1"></i><i class="ng-blob ng-b2"></i><div class="ng-bar"></div>
  <div class="ng-head ng-fade">
   <div class="ng-logo">${logoSvg(34)}</div>
   <div><p class="ng-school">GIIS Abu Dhabi</p><p class="ng-sub">LUGHA · Arabic Learning Adventure</p></div>
  </div>
  <div class="ng-main">
   <div class="ng-titlerow ng-fade">
    <h2 class="ng-title"><span class="ng-nine">Nine</span><span class="ng-gems">${'Gems'.split('').map((c, i) => `<span class="ng-pop" style="color:${gemsTitle[i]};animation-delay:${150 + i * 90}ms">${c}</span>`).join('')}<sup>TM</sup></span></h2>
    <p class="ng-blurb">The GIIS holistic framework — every story shared here celebrates one of our nine gems.</p>
   </div>
   <div class="ng-show">
    <svg viewBox="28 104 516 388" class="ng-svg" role="group" aria-label="GIIS Nine Gems">
     <defs><filter id="gem-halo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="38"/></filter></defs>
     <circle class="ng-halo" cx="280" cy="262" r="120" opacity=".38" filter="url(#gem-halo)"/>
     <svg x="${WHEEL_BOX.x}" y="${WHEEL_BOX.y}" width="${WHEEL_BOX.w}" height="${WHEEL_BOX.h}" viewBox="${WHEEL_VIEWBOX}" overflow="visible">
      ${BLADES.map((b, i) => `<g class="ng-petal" style="animation-delay:${i * 110}ms;transform-box:view-box;transform-origin:${WHEEL_CENTER.x}px ${WHEEL_CENTER.y}px"><path class="ng-blade" data-blade="${b}" d="${WHEEL_PATHS[b]}" fill="${GIIS_COLORS[b]}" stroke="#fff" stroke-linejoin="round" paint-order="stroke"/></g>`).join('')}
     </svg>
     ${GEMS.map((g, i) => `
      <g class="ng-label ng-fade" data-i="${i}" role="button" tabindex="0" aria-label="${esc(g.name)}" style="animation-delay:${450 + i * 60}ms">
       <rect x="${g.anchor === 'start' ? g.x - 6 : g.x - 112}" y="${g.y - 14}" width="118" height="34" fill="transparent"/>
       <text x="${g.x}" y="${g.y}" text-anchor="${g.anchor}" font-size="12.5" font-family="Inter, ui-sans-serif, system-ui, sans-serif"><tspan x="${g.x}">${esc(g.lines[0])}</tspan><tspan x="${g.x}" dy="14.5">${esc(g.lines[1])}</tspan></text>
       <circle cx="${g.anchor === 'start' ? g.x - 9 : g.x + 9}" cy="${g.y + 3}" r="0" fill="${GIIS_COLORS[g.blade]}"/>
      </g>`).join('')}
    </svg>
    <div class="ng-detail">
     <div class="ng-iconbox"></div>
     <div class="ng-info"><p class="ng-count"></p><div class="ng-text"></div><div class="ng-track"><div class="ng-fill"></div></div></div>
    </div>
   </div>
  </div>
  <p class="ng-copy">© 2026 Global Indian International School, Abu Dhabi · LUGHA</p>`;

 const $ = s => root.querySelector(s);
 const blades = [...root.querySelectorAll('.ng-blade')];
 const labels = [...root.querySelectorAll('.ng-label')];
 const show = $('.ng-show');
 let active = 0, paused = false, timer;

 const paint = (restart = true) => {
  const gem = GEMS[active], color = GIIS_COLORS[gem.blade];
  const textColor = gem.blade === 'blue' ? '#6AA8F0' : color;
  $('.ng-halo').setAttribute('fill', color);
  blades.forEach(p => {
   const b = p.dataset.blade, on = b === gem.blade, [dx, dy] = POP[b];
   p.setAttribute('stroke-opacity', on ? 1 : 0.85);
   p.setAttribute('stroke-width', on ? 9 : 7);
   p.style.transform = on ? `translate(${dx * 20}px, ${dy * 20}px) scale(1.025)` : 'none';
   p.style.filter = on
    ? `drop-shadow(0 0 36px ${GIIS_COLORS[b]}) drop-shadow(0 10px 24px rgba(0,0,0,.35)) brightness(1.08)`
    : 'drop-shadow(0 4px 10px rgba(0,0,0,.18))';
  });
  labels.forEach((l, i) => {
   const g = GEMS[i], on = i === active, same = g.blade === gem.blade;
   const t = l.querySelector('text');
   t.setAttribute('font-weight', on ? 700 : 500);
   t.style.fill = on ? '#ffffff' : same ? 'rgba(255,255,255,.85)' : 'rgba(219,234,254,.62)';
   t.style.transform = `translateX(${on ? (g.anchor === 'start' ? 4 : -4) : 0}px)`;
   l.querySelector('circle').setAttribute('r', on ? 3.6 : 0);
   l.setAttribute('aria-pressed', String(on));
  });
  const box = $('.ng-iconbox');
  box.style.backgroundColor = color + '2e';
  box.style.boxShadow = `inset 0 0 0 1.5px ${color}`;
  box.innerHTML = icon(gem.icon, 22, 'ng-pop', `color:${textColor}`);
  $('.ng-count').textContent = `Gem ${active + 1} of ${GEMS.length}`;
  $('.ng-text').innerHTML = `<div class="ng-fade"><h3 style="color:${textColor}">${esc(gem.name)}</h3><p>${esc(gem.blurb)}</p></div>`;
  const track = $('.ng-track');
  track.innerHTML = `<div class="ng-fill" style="background-color:${color};${paused ? 'transform:scaleX(1)' : `animation:ng-progress ${CYCLE_MS}ms linear both`}"></div>`;
 };
 const set = i => { if (i === active) return; active = i; schedule(); paint(); };
 const schedule = () => {
  clearTimeout(timer);
  if (paused) return;
  timer = setTimeout(() => {
   // only advance while the sign-in page is actually showing
   if (getComputedStyle(root).display !== 'none') { active = (active + 1) % GEMS.length; paint(); }
   schedule();
  }, CYCLE_MS);
 };

 show.addEventListener('mouseenter', () => { paused = true; clearTimeout(timer); paint(); });
 show.addEventListener('mouseleave', () => { paused = false; schedule(); paint(); });
 labels.forEach((l, i) => {
  l.addEventListener('mouseenter', () => set(i));
  l.addEventListener('focus', () => set(i));
  l.addEventListener('click', () => set(i));
 });
 blades.forEach(p => {
  const go = () => { if (GEMS[active].blade !== p.dataset.blade) set(GEMS.findIndex(g => g.blade === p.dataset.blade)); };
  p.addEventListener('mouseenter', go);
  p.addEventListener('click', go);
 });
 paint();
 schedule();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
