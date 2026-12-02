/* Level data for "Noor's Desert Quest": 30 themed worlds in 6 regions, built from short chunks.
   Every level is seeded, so it is the same each time, and every chunk is jumpable with a single or double jump.
   Difficulty ramps up region by region, and then again by the student's grade tier. */
import { TIERS } from './grade.mjs';

export const T = 48;            // tile size in world pixels
export const ROWS = 14;         // world height in tiles
export const VIEW_W = 960, VIEW_H = 540;

const day = '#fff6a8', moon = '#fdf6c7';
// w(name, blurb, [skyTop, skyBottom], [far, mid], [groundTop, groundBody, groundDark], accent, decor, night)
const w = (name, blurb, [skyTop, skyBottom], [far, mid], [groundTop, groundBody, groundDark], accent, decor, night = false) =>
 ({ name, blurb, skyTop, skyBottom, sun: night ? moon : day, far, mid, groundTop, groundBody, groundDark, accent, decor, night });

export const REGIONS = [
 { name: 'The Oasis Trail', blurb: 'Sunny dunes, palms and hidden springs.', color: '#00a651' },
 { name: 'Garden Kingdom', blurb: 'Blooming courtyards and fountains.', color: '#e11d74' },
 { name: 'Souq Streets', blurb: 'Lanterns, spices and golden markets.', color: '#f37021' },
 { name: 'Starlit Dunes', blurb: 'Night camps under a sky of stars.', color: '#6366f1' },
 { name: 'Crystal Realm', blurb: 'Caverns, glaciers and glittering peaks.', color: '#a855f7' },
 { name: 'Sky Citadel', blurb: 'Cloud bridges and towers above the world.', color: '#e31e24' }
];
export const WORLDS_PER_REGION = 5;

export const BIOMES = [
 // ---- The Oasis Trail
 w('Alphabet Oasis', 'Find the first letters by the palm-lined oasis.', ['#4fb6f0', '#fff1b8'], ['#f2c879', '#e0a458'], ['#5cc16a', '#d9a05b', '#b97f3d'], '#00a651', 'palm'),
 w('Palm Grove Path', 'Wander the shady grove where every palm hides a word.', ['#5ec4ff', '#e9f9c8'], ['#bfe3a0', '#7cc47c'], ['#4bbf6b', '#cf9a58', '#a97a3f'], '#00a651', 'palm'),
 w('Sunrise Dunes', 'Race the sunrise over golden sand.', ['#ffb26b', '#ffe9a8'], ['#f3c27a', '#e2a05c'], ['#f0c35a', '#d8944b', '#b3733a'], '#f37021', 'acacia'),
 w('Camel Caravan', 'Join the caravan and learn the words of the trail.', ['#6fd0f5', '#fff0c2'], ['#e8c98e', '#d3a768'], ['#6bc26c', '#c89b62', '#a07442'], '#d97706', 'tent'),
 w('Hidden Spring', 'Follow the trickle of water to a secret pool.', ['#7fe0e8', '#d9f7e6'], ['#9ddbb8', '#5fc3a0'], ['#3fbf8f', '#8a6a4a', '#6b4f35'], '#0891b2', 'palm'),
 // ---- Garden Kingdom
 w('Greeting Gardens', 'Say hello among blooming flowers.', ['#8ad8ff', '#ffe3f1'], ['#b9e4b0', '#7fcf8a'], ['#35b36b', '#8a6a4a', '#6b4f35'], '#e63b8a', 'flower'),
 w('Rose Terrace', 'Climb the terraces of roses.', ['#ffc2d9', '#fff0f6'], ['#f7b6cf', '#e891b5'], ['#5cc178', '#9a6a5a', '#755146'], '#e11d74', 'flower'),
 w('Butterfly Meadow', 'Chase butterflies across the meadow.', ['#a6e3ff', '#f1ffd6'], ['#c5e8a2', '#8ed17e'], ['#52c46b', '#8a6f4a', '#6a5238'], '#a855f7', 'flower'),
 w('Fountain Courtyard', 'Splash through the courtyard of fountains.', ['#9bdcff', '#fff7e0'], ['#cde3ee', '#9ec7d9'], ['#6fcf97', '#b08968', '#8a6a4d'], '#0ea5e9', 'minaret'),
 w('Jasmine Gate', 'Pass through the gate scented with jasmine.', ['#ffd6e8', '#fffbe6'], ['#f3c6dc', '#d79ac0'], ['#7fd18a', '#9c7a62', '#7a5c47'], '#db2777', 'lantern'),
 // ---- Souq Streets
 w('Vocabulary Souq', 'Hunt for words in the golden-hour market.', ['#ff9a5a', '#ffd98a'], ['#e58a52', '#c96a3a'], ['#e8b24c', '#c4824a', '#9a5e30'], '#f37021', 'stall'),
 w('Spice Alley', 'Sniff your way through the spice stalls.', ['#ff8a4c', '#ffd08a'], ['#d96a3a', '#b34e2a'], ['#f2b24c', '#a86a3c', '#7f4b27'], '#dc2626', 'stall'),
 w('Lantern Lane', 'Follow the glowing lanterns down the lane.', ['#ff9a5a', '#ffcf8e'], ['#c9704a', '#9c4f34'], ['#e9b64e', '#8f5a3a', '#6b4029'], '#f59e0b', 'lantern'),
 w('Gold Market', 'Everything glitters in the gold market.', ['#ffc857', '#fff3c4'], ['#e8b04c', '#c98f2c'], ['#ffd166', '#b9823a', '#8f6128'], '#ca8a04', 'stall'),
 w('Dhow Harbour', 'Sail past the old wooden dhows.', ['#66c2ff', '#ffe2b0'], ['#7fb7d9', '#4f93bd'], ['#e6c27a', '#b08a55', '#8a6a3d'], '#0369a1', 'mast'),
 // ---- Starlit Dunes
 w('Grammar Galaxy', 'Leap across the dunes under a sky of stars.', ['#0c1445', '#4b3f9e'], ['#3a3d8f', '#2a2e72'], ['#8b7cf0', '#4a3f93', '#352c73'], '#7c5cff', 'minaret', true),
 w('Moonlit Camp', 'Sit by the campfire and learn by moonlight.', ['#0b1437', '#35408f'], ['#2e3a85', '#232d6d'], ['#7d86e8', '#3d4690', '#2c3470'], '#6366f1', 'tent', true),
 w('Falcon Ridge', 'Soar over the ridge with the falcons.', ['#101b4a', '#5b4aa8'], ['#3f3b93', '#2f2c78'], ['#9a8cf0', '#4c3f95', '#37307a'], '#a855f7', 'mountain', true),
 w('Windtower Heights', 'Climb the old windtowers to catch the breeze.', ['#0a1233', '#3a3f91'], ['#323a8a', '#262e72'], ['#8b9bf5', '#434d9a', '#313a7a'], '#3b82f6', 'windtower', true),
 w('Shooting Star Pass', 'Make a wish at the mountain pass.', ['#070d2b', '#4a3d9a'], ['#34318a', '#272575'], ['#b09cff', '#53449d', '#3b3180'], '#ec4899', 'crystal', true),
 // ---- Crystal Realm
 w('Crystal Castle', 'Reach the castle of crystals.', ['#2b1055', '#d16ba5'], ['#8a4fa8', '#6a3590'], ['#ffd166', '#7a4b9e', '#5a3378'], '#e31e24', 'crystal', true),
 w('Amethyst Cavern', 'Tiptoe through the glowing purple cave.', ['#2d1060', '#a14bb8'], ['#7b3f9e', '#5d2f85'], ['#e0b0ff', '#6b3f94', '#4d2c6e'], '#c026d3', 'crystal', true),
 w('Glacier Gate', 'Slide through the gates of ice.', ['#8bd3ff', '#e8f7ff'], ['#bfe2f5', '#8cc3e0'], ['#ffffff', '#9ec5da', '#7aa3b8'], '#0284c7', 'mountain'),
 w('Rainbow Falls', 'Chase rainbows beside the waterfall.', ['#7ee0ff', '#ffe9f5'], ['#a8e6cf', '#6dd3a8'], ['#5ee0a0', '#8a7a5a', '#6a5a40'], '#f472b6', 'flower'),
 w('Sapphire Summit', 'Climb to the very top of the blue mountain.', ['#1e3a8a', '#7aa7ff'], ['#4b6fd6', '#3452b0'], ['#a5c3ff', '#405aa5', '#2e437f'], '#2563eb', 'mountain'),
 // ---- Sky Citadel
 w('Cloud Bridge', 'Cross the bridge made of clouds.', ['#70c1ff', '#f5fbff'], ['#dcefff', '#bcdcf5'], ['#ffffff', '#a9c8e0', '#86a9c4'], '#0ea5e9', 'tower'),
 w('Skyline Souq', 'A bustling market high above the city.', ['#4aa8ff', '#ffd9a8'], ['#8fb8e0', '#6a97c7'], ['#ffd88a', '#9a7a5c', '#755c44'], '#f97316', 'tower'),
 w('Golden Observatory', 'Study the stars from the golden dome.', ['#12206b', '#c9a4ff'], ['#5a4fb5', '#433a99'], ['#ffe08a', '#6b5aa8', '#4d4083'], '#eab308', 'tower', true),
 w('Storm Peaks', 'Brave the winds of the stormy peaks.', ['#2a3350', '#7b88a8'], ['#55607f', '#3e4966'], ['#b8c4e0', '#4a5675', '#363f58'], '#64748b', 'mountain', true),
 w('Citadel of Words', 'The final fortress. Prove you know your Arabic!', ['#1b0f4f', '#ff8fb1'], ['#7a3f8e', '#5a2d77'], ['#ffd166', '#6c3d8a', '#4c2a62'], '#e31e24', 'tower', true)
];
export const WORLD_COUNT = BIOMES.length;
export const regionOf = index => Math.min(REGIONS.length - 1, Math.floor(index / WORLDS_PER_REGION));

function mulberry32(seed) {
 let a = seed >>> 0;
 return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pickFrom = (r, list) => list[Math.floor(r() * list.length)];
const shuffle = (r, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** The vocabulary for a world: a slice of the curriculum in order (so later worlds cover later lessons),
 *  with wrong answers drawn from nearby lessons first. */
export function wordsFor(worldIndex, lessons, words = { maxLen: 16, maxWords: 2 }) {
 const short = item => item.ar && item.ar.length <= words.maxLen && item.ar.trim().split(/\s+/).length <= words.maxWords;
 const ordered = [...lessons].sort((a, b) => a.world - b.world);       // stable: keeps lesson order inside a world
 const count = ordered.length || 1;
 let lo = Math.floor(worldIndex * count / WORLD_COUNT), hi = Math.max(lo + 1, Math.floor((worldIndex + 1) * count / WORLD_COUNT));
 const take = () => ordered.slice(lo, hi).flatMap(l => l.items).filter(short);
 let target = take();
 while (target.length < 6 && (lo > 0 || hi < count)) { lo = Math.max(0, lo - 1); hi = Math.min(count, hi + 1); target = take(); }
 const centre = ordered[Math.min(count - 1, Math.floor((lo + hi) / 2))];
 const near = ordered.filter(l => !centre || l.world === centre.world).flatMap(l => l.items).filter(short);
 const everything = ordered.flatMap(l => l.items).filter(short);
 return { target: target.length >= 3 ? target : everything, near, pool: everything };
}

export function buildLevel(levelIndex, lessons, tier = TIERS[1]) {
 const biome = BIOMES[levelIndex % BIOMES.length];
 const G = (tier && tier.game) || TIERS[1].game;   // grade-based difficulty knobs
 const rank = Math.min(5, regionOf(levelIndex));     // how far into the adventure we are: 0..5
 const r = mulberry32(9100 + levelIndex * 131 + ((tier && tier.index) || 0) * 977);
 const { target, near, pool } = wordsFor(levelIndex, lessons, G.words);
 const platforms = [], hazards = [], enemies = [], gems = [], springs = [], movers = [], checkpoints = [], stations = [];
 const baseRow = 10, minY = 7 * T, maxY = 11 * T;
 let x = 0, gy = baseRow * T;

 const ground = n => { platforms.push({ x, y: gy, w: n * T, h: ROWS * T + 600 - gy, kind: 'ground' }); };
 const gemRow = (n, from = 1, to = n - 1, lift = 0.7) => { for (let i = from; i < to; i++) gems.push({ x: x + i * T + T / 2, y: gy - lift * T, got: false, phase: r() * 6 }); };
 const gemArc = (startX, wide, y, count = 5) => { for (let i = 0; i < count; i++) { const t = i / (count - 1); gems.push({ x: startX + t * wide, y: y - Math.sin(t * Math.PI) * 1.6 * T, got: false, phase: r() * 6 }); } };
 const flag = (at = x + T) => checkpoints.push({ x: at, y: gy, active: false });

 // ---- chunks ----
 const chunks = {
  flat() { const n = 5 + Math.floor(r() * 6); ground(n); gemRow(n); x += n * T; },
  gap() { const n = 2 + Math.floor(r() * Math.max(1, G.gapMax - 1)); gemArc(x + 8, n * T - 16, gy - 1.4 * T, 4); x += n * T; ground(4); gemRow(4); x += 4 * T; },
  step() { const dy = (r() < 0.5 ? -1 : 1) * (1 + Math.floor(r() * 2)); const ny = Math.min(maxY, Math.max(minY, gy + dy * T)); gy = ny; const n = 4 + Math.floor(r() * 3); ground(n); gemRow(n); x += n * T; },
  ladder() {
   const n = 8; const y0 = gy;
   [[1.0, 1.5], [3.4, 3.0], [5.6, 1.6]].forEach(([ox, up]) => { platforms.push({ x: x + ox * T, y: y0 - up * T, w: 2.2 * T, h: 20, kind: 'float' }); gems.push({ x: x + (ox + 1.1) * T, y: y0 - up * T - T, got: false, phase: r() * 6 }); });
   x += n * T; ground(4); gemRow(4); x += 4 * T;
  },
  cactus() {
   const n = 9 + Math.floor(r() * 3); ground(n);
   [3, 6, 8].slice(0, G.hazards < 1 ? 1 : (rank > 0 || G.hazards >= 1.3 ? (G.hazards >= 1.5 || rank >= 4 ? 3 : 2) : 1)).forEach(ox => { hazards.push({ x: x + ox * T + 4, y: gy - 40, w: 40, h: 40, kind: 'cactus' }); gems.push({ x: x + ox * T + T / 2, y: gy - 2.4 * T, got: false, phase: r() * 6 }); });
   x += n * T;
  },
  scarab() {
   const n = 10 + Math.floor(r() * 3); ground(n);
   enemies.push({ x: x + 4 * T, y: gy - 34, w: 40, h: 34, minX: x + 2 * T, maxX: x + (n - 2) * T, dir: 1, speed: (55 + rank * 10) * G.speed, alive: true, phase: r() * 6 });
   if ((rank >= 2 || G.speed >= 1.25) && G.speed > 0.7 && n >= 11) enemies.push({ x: x + 8 * T, y: gy - 34, w: 40, h: 34, minX: x + 6 * T, maxX: x + (n - 1) * T, dir: -1, speed: (70 + rank * 9) * G.speed, alive: true, phase: r() * 6 });
   gemRow(n, 1, n - 1, 2.6); x += n * T;
  },
  spring() {
   const n = 8; ground(n);
   springs.push({ x: x + 3 * T, y: gy - 16, w: 44, h: 16, squash: 0 });
   platforms.push({ x: x + 4.2 * T, y: gy - 5.2 * T, w: 3 * T, h: 20, kind: 'float' });
   for (let i = 0; i < 4; i++) gems.push({ x: x + (4.6 + i * 0.7) * T, y: gy - 6.2 * T, got: false, phase: r() * 6 });
   x += n * T;
  },
  mover() {
   const gap = 8; const range = 4.4 * T;
   movers.push({ x0: x + 0.6 * T, y: gy + 4, w: 3 * T, h: 22, range, speed: 60 + rank * 6, t: r() * 6, x: x + 0.6 * T, dx: 0 });
   gems.push({ x: x + 3.2 * T, y: gy - 1.8 * T, got: false, phase: 0 });
   x += gap * T; ground(4); gemRow(4); x += 4 * T;
  }
 };
 const weights = [
  ['flat', 3], ['gap', 3], ['step', 2], ['ladder', rank >= 1 ? 2 : 1], ['cactus', 2 * G.hazards], ['scarab', 2 * G.hazards], ['spring', 1 + (rank >= 2 ? 1 : 0)], ['mover', (rank >= 1 ? 2 : 0) * G.movers]
 ].flatMap(([k, wt]) => Array(Math.max(0, Math.round(wt))).fill(k));

 // ---- start area ----
 ground(12); gemRow(12, 3, 11); checkpoints.push({ x: 2 * T, y: gy, active: true }); const startX = 2 * T, startY = gy; x += 12 * T;

 // ---- three word stations separated by a few chunks ----
 const stationCount = 3;
 const picks = shuffle(r, target).slice(0, stationCount);
 picks.forEach((item, s) => {
  const mid = Math.max(2, 3 + Math.min(3, rank) + Math.floor(r() * 2) + G.chunks);
  let last = '';
  for (let i = 0; i < mid; i++) { let kind; do { kind = pickFrom(r, weights); } while (kind === last && kind !== 'flat'); last = kind; chunks[kind](); }
  chunks.flat();
  // station: checkpoint, 16 flat tiles, tokens on little platforms, tall barrier at the end
  const sx = x, n = 16; ground(n); flag(x + T);
  // wrong words come from nearby lessons first, so they look like real options
  const seen = new Set([item.ar]);
  const distract = [...shuffle(r, near), ...shuffle(r, pool)].filter(p => p.id !== item.id && !seen.has(p.ar) && seen.add(p.ar)).slice(0, G.tokens - 1);
  const options = shuffle(r, [item, ...distract]);
  const slots = shuffle(r, G.tokens === 2 ? [[5.2, 2.4], [10.2, 3.6]] : G.tokens === 4 ? [[3.6, 2.2], [6.6, 3.8], [9.4, 2.2], [12.2, 3.8]] : [[4.4, 2.4], [8.0, 3.8], [11.2, 2.4]]);
  const tokens = options.map((opt, i) => {
   const [ox, up] = slots[i];
   platforms.push({ x: x + (ox - 0.9) * T, y: gy - (up - 0.9) * T, w: 1.8 * T, h: 18, kind: 'float' });
   return { x: x + ox * T, y: gy - up * T - 8, item: opt, correct: opt === item, state: 'idle', shake: 0, cooldown: 0, bob: r() * 6 };
  });
  const barrier = { x: x + (n - 1) * T, y: gy - 14 * T, w: T, h: 14 * T, open: 0, kind: 'barrier' };
  stations.push({ index: s, item, listen: G.listen.includes(s), x0: sx, x1: sx + n * T, gy, tokens, barrier, solved: false });
  x += n * T;
 });

 // ---- finish area ----
 chunks.flat(); chunks.gap();
 const finishX0 = x; ground(14); gemRow(14, 2, 8);
 const goal = { x: x + 9 * T, y: gy, w: T * 1.6, h: 5 * T, open: false };
 x += 14 * T;

 return { index: levelIndex, biome, rank, width: x, height: ROWS * T, platforms, hazards, enemies, gems, springs, movers, checkpoints, stations, goal, start: { x: startX, y: startY }, gemTotal: gems.length, seed: 9100 + levelIndex * 131, finishX0, tier: (tier && tier.id) || 'adventurer' };
}
