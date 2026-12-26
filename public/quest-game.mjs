/* Noor's Desert Quest: a side-scrolling Arabic adventure.
   Smooth platforming (double jump, variable jump height), parallax worlds, scarabs to stomp, springs, moving platforms.
   Word stations block the way with an energy wall until you collect the right Arabic word. Mistakes are never punished:
   Layla explains, and you can try again as often as you like. */
import { noor, layla } from './lesson-player.mjs';
import { submitReward } from './rewards.mjs';
import { T, VIEW_W, VIEW_H, BIOMES, REGIONS, WORLD_COUNT, WORLDS_PER_REGION, buildLevel } from './quest-levels.mjs';

const STAR_KEY = 'lugha-quest-stars', GENTLE_KEY = 'lugha-quest-gentle', SOUND_KEY = 'lugha-quest-sound', VOICE_KEY = 'lugha-character-voice';
const store = {
 get(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
 set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* optional */ } }
};
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const toImage = svg => { const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')); return img; };

export function mountQuestGame(root, ctx) {
 const { lessons, speak, stopAudio, escape, api, profile, onState, getTier } = ctx;
 const calm = profile.motion === true;
 let alive = true, raf = 0, last = 0, screen = 'select', G = null;
 let soundOn = store.get(SOUND_KEY, true) !== false, voiceOn = store.get(VOICE_KEY, 'on') !== 'off', gentle = store.get(GENTLE_KEY, false) === true;
 const normStars = list => Array.from({ length: WORLD_COUNT }, (_, i) => Math.min(3, Number(list && list[i]) || 0));
 let stars = normStars(store.get(STAR_KEY, []));
 const keys = new Set();
 const sprites = { idle: toImage(noor('idle', 160)), happy: toImage(noor('happy', 160)), sad: toImage(noor('sad', 160)) };

 /* ---------- audio: tiny synthesized effects ---------- */
 let actx = null;
 function tone(freq, dur = .12, type = 'sine', vol = .09, slide = 0, delay = 0) {
  if (!soundOn) return;
  try {
   const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
   actx = actx || new Ctx(); if (actx.state === 'suspended') void actx.resume();
   const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + delay;
   o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
   g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
   o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + .02);
  } catch { /* audio is optional */ }
 }
 const sfx = {
  jump: () => tone(380, .14, 'square', .05, 260), dbl: () => tone(520, .14, 'square', .05, 320), land: () => tone(120, .08, 'sine', .07),
  gem: () => { tone(880, .08, 'triangle', .08); tone(1320, .1, 'triangle', .07, 0, .06); }, stomp: () => tone(200, .15, 'sawtooth', .07, -120),
  spring: () => tone(260, .25, 'sine', .09, 700), hurt: () => tone(220, .25, 'sawtooth', .06, -140), wrong: () => tone(210, .22, 'triangle', .09, -60),
  right: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, .16, 'triangle', .09, 0, i * .09)); }, flag: () => { tone(660, .1, 'triangle', .07); tone(990, .14, 'triangle', .07, 0, .08); },
  win: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .22, 'triangle', .1, 0, i * .12)); }
 };

 /* ---------- character voice (English line, then Arabic) ---------- */
 let talkToken = 0;
 function say(lines) {
  const token = ++talkToken; stopAudio();
  if (!voiceOn) return;
  const queue = lines.filter(Boolean);
  const next = () => { if (!alive || token !== talkToken || !queue.length) return; const [text, lang, slow] = queue.shift(); speak(text, lang || 'en', true, Boolean(slow), () => setTimeout(next, 100)); };
  next();
 }

 /* ================= screens ================= */
 root.innerHTML = `<div class="qg" data-screen="select">
  <section class="qg-select"></section>
  <section class="qg-play" hidden>
   <div class="qg-stage">
    <canvas class="qg-canvas" tabindex="0" width="${VIEW_W}" height="${VIEW_H}" aria-label="Noor's Desert Quest game. Use the arrow keys or A and D to run, and Up, W or Space to jump."></canvas>
    <div class="qg-hud">
     <div class="qg-chip"><span aria-hidden="true">💎</span><b data-hud="gems">0</b></div>
     <div class="qg-quest" data-hud="quest" role="status" aria-live="polite"></div>
     <div class="qg-btns"><button type="button" data-q="voice" aria-label="Character voices"></button><button type="button" data-q="sound" aria-label="Sound effects"></button><button type="button" data-q="fs" aria-label="Full screen">⛶</button><button type="button" data-q="pause" aria-label="Pause">⏸</button></div>
    </div>
    <div class="qg-pips" data-hud="pips" aria-label="Words found"></div>
    <div class="qg-talk" hidden></div>
    <div class="qg-touch" aria-hidden="true"><div><button type="button" data-hold="left">◀</button><button type="button" data-hold="right">▶</button></div><button type="button" class="jump" data-hold="jump">JUMP</button></div>
    <div class="qg-overlay" hidden></div>
   </div>
  </section></div>`;
 const $ = s => root.querySelector(s);
 const host = $('.qg'), selectEl = $('.qg-select'), playEl = $('.qg-play'), canvas = $('.qg-canvas'), g2 = canvas.getContext('2d');
 const talkEl = $('.qg-talk'), overlay = $('.qg-overlay'), stage = $('.qg-stage');

function gradePicker() {
  // read-only: the adventure always matches the grade stored on the account
  const t = getTier();
  return `<div class="qg-grade"><span class="qg-tier t-${t.id}">${t.emoji} ${escape(t.name)} level</span><span class="qg-tier-blurb">${escape(t.grade)} · ${escape(t.blurb)}${t.eased ? ' · eased for your reading supports' : ''}</span><small>Your adventure matches the grade on your account, so it is always the right challenge for you.</small></div>`;
 }
 function renderSelect() {
  const cleared = stars.filter(n => n > 0).length, starSum = stars.reduce((a, b) => a + b, 0);
  const firstNew = stars.findIndex(n => n === 0), resume = firstNew >= 0 ? firstNew : Math.max(0, stars.findIndex(n => n < 3));
  const card = i => { const b = BIOMES[i]; return `<article class="qg-world ${i === resume ? 'next' : ''}" style="--a:${b.skyTop};--b:${b.skyBottom};--c:${b.groundTop}">
     <div class="qg-world-art" aria-hidden="true"><i class="sun" style="background:${b.sun}"></i><i class="hill h1" style="background:${b.far}"></i><i class="hill h2" style="background:${b.mid}"></i><i class="ground" style="background:${b.groundTop}"></i><b class="num">${i + 1}</b></div>
     <div class="qg-world-body"><h3>${escape(b.name)}</h3><p>${escape(b.blurb)}</p>
      <div class="qg-stars" aria-label="${stars[i]} of 3 stars">${[1, 2, 3].map(n => `<span class="${n <= stars[i] ? 'on' : ''}">★</span>`).join('')}</div>
      <button type="button" class="btn small" data-q="play" data-i="${i}">${stars[i] ? 'Play again' : i === resume ? 'Start' : 'Play'}</button></div></article>`; };
  const regions = REGIONS.map((region, r) => {
   const from = r * WORLDS_PER_REGION, idx = Array.from({ length: WORLDS_PER_REGION }, (_, k) => from + k);
   const got = idx.filter(i => stars[i] > 0).length, sum = idx.reduce((a, i) => a + stars[i], 0);
   return `<section class="qg-region" style="--rc:${region.color}" aria-labelledby="qg-r${r}"><div class="qg-region-head"><div><small>Region ${r + 1} of ${REGIONS.length}</small><h2 id="qg-r${r}">${escape(region.name)}</h2><p>${escape(region.blurb)}</p></div><span class="qg-region-prog">${got}/${WORLDS_PER_REGION} worlds · ★ ${sum}/${WORLDS_PER_REGION * 3}</span></div><div class="qg-worlds">${idx.map(card).join('')}</div></section>`;
  }).join('');
  selectEl.innerHTML = `<div class="qg-hero"><div class="qg-hero-char">${noor('happy', 120)}</div><div><span class="qg-kicker">LUGHA Adventure</span><h1>Noor’s Desert Quest</h1><p>Run, jump and stomp scarabs across ${WORLD_COUNT} worlds in ${REGIONS.length} regions. Collect the right Arabic word to break each energy wall. Mistakes are never punished: Layla explains, and you can always try again.</p>
    <button type="button" class="btn qg-continue" data-q="play" data-i="${resume}">▶ ${cleared ? 'Continue' : 'Start'}: ${escape(BIOMES[resume].name)}</button></div></div>
   <div class="qg-overall" role="status"><div><b>${cleared}</b><span>of ${WORLD_COUNT} worlds</span></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(100 * cleared / WORLD_COUNT)}%"></i></div><div><b>★ ${starSum}</b><span>of ${WORLD_COUNT * 3} stars</span></div></div>
   ${gradePicker()}
   ${regions}
   <div class="qg-options"><label class="check"><input type="checkbox" data-q="gentle" ${gentle ? 'checked' : ''}> <span><b>Gentle mode</b> · cacti and scarabs can’t hurt Noor</span></label>
    <p class="qg-help"><kbd>←</kbd><kbd>→</kbd> or <kbd>A</kbd><kbd>D</kbd> run · <kbd>↑</kbd> <kbd>W</kbd> <kbd>Space</kbd> jump (twice for a double jump) · <kbd>P</kbd> pause · On a phone, use the on-screen buttons.</p></div>`;
 }
 const showScreen = name => { screen = name; host.dataset.screen = name; selectEl.hidden = name !== 'select'; playEl.hidden = name === 'select'; };

 /* ================= start / reset ================= */
 function startLevel(index) {
  stopAudio(); talkToken++;
  const level = buildLevel(index, lessons, getTier());
  G = {
   level, biome: level.biome, time: 0, gems: 0, wrongs: 0, done: 0, particles: [], floaters: [], shake: 0, flash: 0, over: false, paused: false, station: null, finishing: false,
   cam: { x: 0, y: 0 }, cp: { ...level.start }, hint: 0,
   p: { x: level.start.x, y: level.start.y - 42, w: 30, h: 42, vx: 0, vy: 0, onGround: false, ground: null, face: 1, coyote: 0, buffer: 0, jumps: 0, invuln: 0, sx: 1, sy: 1, mood: 'idle', moodT: 0, run: 0, wasAir: false }
  };
  G.stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 197.3) % VIEW_W, y: (i * 89.7) % (VIEW_H * 0.6), r: 0.6 + (i % 3) * 0.5, t: i }));
  keys.clear(); showScreen('play'); overlay.hidden = true; talkEl.hidden = true; resizeCanvas();
  G.cam.x = 0; G.cam.y = clamp(G.p.y - 330, -120, 132);
  canvas.focus({ preventScroll: true });
  hud(true); drawPips();
  showTalk('noor', `Welcome to ${level.biome.name}! Run right and find the first word station.`, 4200);
  last = performance.now();
 }
 function respawn(reason) {
  const p = G.p;
  p.x = G.cp.x; p.y = G.cp.y - p.h; p.vx = 0; p.vy = 0; p.invuln = 1.2; p.mood = 'sad'; p.moodT = 1;
  burst(p.x + 15, p.y + 20, 10, ['#f97316', '#fde047', '#fff']);
  sfx.hurt();
  if (reason === 'fall') showTalk('noor', 'Oops! Back to the last flag. Try again, you can do it!', 2600);
 }

 /* ================= helpers ================= */
 const burst = (x, y, n, colors, spread = 220) => { if (calm) n = Math.min(n, 4); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = 60 + Math.random() * spread; G.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 120, life: .5 + Math.random() * .5, max: 1, c: colors[i % colors.length], r: 2 + Math.random() * 3 }); } };
 const floater = (x, y, text, color = '#fff') => G.floaters.push({ x, y, text, color, life: 1 });
 function showTalk(who, text, ms = 3600, extra = '') {
  talkEl.hidden = false;
  talkEl.className = 'qg-talk ' + who;
  talkEl.innerHTML = `${who === 'noor' ? noor('happy', 72) : layla(who === 'layla-sad' ? 'sad' : 'happy', 72)}<div class="bubble"><p>${escape(text)}</p>${extra}</div>`;
  clearTimeout(showTalk.t); showTalk.t = setTimeout(() => { talkEl.hidden = true; }, ms);
 }

 /* ================= input ================= */
 const keyMap = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'jump', w: 'jump', W: 'jump', ' ': 'jump' };
 function onKeyDown(e) {
  if (screen !== 'play' || !G || e.target?.closest?.('input,textarea,select')) return;
  const act = keyMap[e.key];
  if (act) { e.preventDefault(); if (!keys.has(act)) { keys.add(act); if (act === 'jump') G.p.buffer = .13; } return; }
  if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { e.preventDefault(); togglePause(); }
 }
 function onKeyUp(e) { const act = keyMap[e.key]; if (act) { keys.delete(act); if (act === 'jump' && G && G.p.vy < -240) G.p.vy *= .5; } }
 window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp);
 const holdEls = [...root.querySelectorAll('[data-hold]')];
 holdEls.forEach(el => {
  const act = el.dataset.hold;
  const down = e => { e.preventDefault(); if (!keys.has(act) && G) { keys.add(act); if (act === 'jump') G.p.buffer = .13; } el.classList.add('on'); };
  const up = () => { keys.delete(act); el.classList.remove('on'); if (act === 'jump' && G && G.p.vy < -240) G.p.vy *= .5; };
  el.addEventListener('pointerdown', down); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, up));
 });

 /* ================= simulation ================= */
 function solidsNear(p) {
  const L = G.level, out = [], x0 = p.x - 120, x1 = p.x + p.w + 120;
  for (const r of L.platforms) if (r.x < x1 && r.x + r.w > x0) out.push(r);
  for (const m of L.movers) out.push({ x: m.x, y: m.y, w: m.w, h: m.h, kind: 'float', mover: m });
  for (const s of L.stations) if (s.barrier.open < 1 && s.barrier.x < x1 && s.barrier.x + s.barrier.w > x0) out.push({ x: s.barrier.x, y: s.barrier.y, w: s.barrier.w, h: s.barrier.h, kind: 'solid' });
  return out;
 }
 function step(dt) {
  const L = G.level, p = G.p;
  G.time += dt;
  // moving platforms
  for (const m of L.movers) { m.t += dt; const nx = m.x0 + (Math.sin(m.t * 0.9) * .5 + .5) * m.range; m.dx = nx - m.x; m.x = nx; }
  // input
  const dir = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0), MAXV = 290;
  const accel = (p.onGround ? 2800 : 1900) * dt;
  if (dir) { p.vx += dir * accel; p.vx = clamp(p.vx, -MAXV, MAXV); p.face = dir; } else { const f = (p.onGround ? 3200 : 700) * dt; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }
  p.coyote = p.onGround ? .1 : Math.max(0, p.coyote - dt); p.buffer = Math.max(0, p.buffer - dt);
  if (p.buffer > 0 && (p.coyote > 0 || p.jumps < 2)) {
   if (p.coyote > 0) { p.vy = -770; p.jumps = 1; sfx.jump(); dust(p, 4); } else { p.vy = -700; p.jumps = 2; sfx.dbl(); burst(p.x + 15, p.y + 40, 6, ['#fff', '#bfdbfe'], 80); }
   p.buffer = 0; p.coyote = 0; p.onGround = false; p.ground = null; p.sx = .8; p.sy = 1.25;
  }
  p.vy = Math.min(p.vy + 2300 * dt, 1100);
  const solids = solidsNear(p);
  // carry on moving platform
  if (p.ground?.mover) p.x += p.ground.mover.dx;
  // horizontal
  const prevBottom = p.y + p.h;
  p.x += p.vx * dt; p.x = Math.max(0, p.x);
  for (const r of solids) { if (r.kind === 'float') continue; if (overlap(p, r)) { if (p.vx > 0 || (p.vx === 0 && p.x + p.w / 2 < r.x + r.w / 2)) p.x = r.x - p.w; else p.x = r.x + r.w; p.vx = 0; } }
  // vertical
  const wasGround = p.onGround; p.onGround = false; p.ground = null;
  p.y += p.vy * dt;
  for (const r of solids) {
   if (!overlap(p, r)) continue;
   if (p.vy >= 0) {
    if (r.kind === 'float' && prevBottom > r.y + 10) continue;
    p.y = r.y - p.h; p.onGround = true; p.ground = r.mover ? r : null; p.vy = 0;
   } else if (r.kind !== 'float') { p.y = r.y + r.h; p.vy = 0; }
  }
  if (p.onGround) { if (!wasGround) { sfx.land(); dust(p, 5); p.sx = 1.2; p.sy = .8; } p.jumps = 0; }
  p.run += Math.abs(p.vx) * dt * .05; p.invuln = Math.max(0, p.invuln - dt); p.moodT = Math.max(0, p.moodT - dt); if (!p.moodT) p.mood = 'idle';
  p.sx += (1 - p.sx) * Math.min(1, dt * 14); p.sy += (1 - p.sy) * Math.min(1, dt * 14);
  if (p.y > L.height + 260) respawn('fall');

  // springs
  for (const s of L.springs) {
   s.squash = Math.max(0, s.squash - dt * 4);
   if (p.vy > 0 && overlap(p, { x: s.x, y: s.y - 6, w: s.w, h: s.h + 6 }) && p.y + p.h < s.y + 14) { p.vy = -1180; s.squash = 1; p.jumps = 1; p.sx = .8; p.sy = 1.3; sfx.spring(); burst(s.x + 22, s.y, 8, ['#fde047', '#fff'], 90); }
  }
  // hazards + enemies
  const hurt = fromX => { if (p.invuln > 0 || gentle) return; p.invuln = 1.1; p.vx = (p.x + p.w / 2 < fromX ? -1 : 1) * 300; p.vy = -420; p.mood = 'sad'; p.moodT = .8; sfx.hurt(); G.shake = calm ? 0 : 6; };
  for (const h of L.hazards) if (overlap(p, h)) { if (gentle) { if (p.vy > 0) { p.vy = -520; sfx.spring(); } } else { respawn('hazard'); break; } }
  for (const e of L.enemies) {
   if (!e.alive) continue;
   e.x += e.dir * e.speed * dt; if (e.x < e.minX) { e.x = e.minX; e.dir = 1; } if (e.x + e.w > e.maxX) { e.x = e.maxX - e.w; e.dir = -1; }
   if (overlap(p, e)) {
    if (p.vy > 100 && p.y + p.h - e.y < 30) { e.alive = false; p.vy = -560; p.jumps = 1; sfx.stomp(); burst(e.x + 20, e.y + 16, 12, ['#fde047', '#fb923c', '#fff']); floater(e.x, e.y - 10, '+1', '#fde047'); collectGem(1); }
    else if (gentle) { e.dir *= -1; } else hurt(e.x + e.w / 2);
   }
  }
  // gems
  for (const gm of L.gems) if (!gm.got && Math.abs(gm.x - (p.x + p.w / 2)) < 32 && Math.abs(gm.y - (p.y + p.h / 2)) < 46) { gm.got = true; collectGem(1); burst(gm.x, gm.y, 6, ['#67e8f9', '#fff', '#a5f3fc'], 110); sfx.gem(); }
  // checkpoints
  for (const c of L.checkpoints) if (!c.active && p.x + p.w > c.x && p.x < c.x + 40) { c.active = true; G.cp = { x: c.x, y: c.y }; sfx.flag(); burst(c.x + 10, c.y - 60, 10, ['#fde047', '#f472b6', '#67e8f9']); floater(c.x, c.y - 90, 'Checkpoint!', '#fde047'); }
  // stations
  G.station = L.stations.find(s => !s.solved && p.x + p.w / 2 > s.x0 && p.x + p.w / 2 < s.x1) || null;
  if (G.station && G.station.entered !== true) { G.station.entered = true; announceStation(G.station); }
  for (const s of L.stations) {
   if (s.solved) { s.barrier.open = Math.min(1, s.barrier.open + dt * 1.6); continue; }
   for (const t of s.tokens) {
    t.shake = Math.max(0, t.shake - dt * 3); t.cooldown = Math.max(0, t.cooldown - dt);
    if (t.state === 'idle' && t.cooldown <= 0 && Math.hypot(t.x - (p.x + p.w / 2), t.y - (p.y + p.h / 2)) < 40) pickToken(s, t);
   }
  }
  // goal
  const goal = L.goal; goal.open = L.stations.every(s => s.solved);
  if (!G.finishing && goal.open && p.x + p.w > goal.x + 20 && p.x < goal.x + goal.w) finishLevel();
  // particles
  for (const q of G.particles) { q.life -= dt; q.vy += 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
  G.particles = G.particles.filter(q => q.life > 0);
  for (const f of G.floaters) { f.life -= dt; f.y -= 40 * dt; } G.floaters = G.floaters.filter(f => f.life > 0);
  G.shake = Math.max(0, G.shake - dt * 18);
  // camera
  const tx = clamp(p.x - VIEW_W * .38, 0, Math.max(0, L.width - VIEW_W)), ty = clamp(p.y - 330, -120, 132);
  G.cam.x += (tx - G.cam.x) * Math.min(1, dt * 6); G.cam.y += (ty - G.cam.y) * Math.min(1, dt * 4);
 }
 function dust(p, n) { burst(p.x + p.w / 2, p.y + p.h, n, ['#e7d3a8', '#fff3d1'], 60); }
 function collectGem(n) { G.gems += n; }

 function announceStation(s) {
  const it = s.item;
  if (s.listen) { showTalk('noor', 'Listen carefully, then grab the word you hear!', 4200); say([['Listen carefully!', 'en'], [it.ar, 'ar']]); }
  else { showTalk('noor', `Find “${it.en}” in Arabic!`, 4200); say([[`Find ${it.en} in Arabic!`, 'en']]); }
 }
 function pickToken(s, t) {
  const target = s.item, it = t.item;
  if (t.correct) {
   t.state = 'got'; s.solved = true; G.done++; G.gems += 5; sfx.right(); G.p.mood = 'happy'; G.p.moodT = 1.6; G.flash = 1;
   burst(t.x, t.y, 24, ['#fde047', '#67e8f9', '#f472b6', '#a3e635'], 300); floater(t.x, t.y - 30, '+5', '#fde047');
   for (const o of s.tokens) if (o !== t) o.state = 'fade';
   drawPips();
   showTalk('noor', `Yes! ${target.ar} (${target.say}) means “${target.en}”.`, 4200);
   say([[pick(['Great job!', 'Perfect!', 'You got it!', 'Brilliant!']), 'en'], [target.ar, 'ar']]);
  } else {
   t.shake = 1; t.cooldown = 1.4; G.wrongs++; sfx.wrong(); G.shake = calm ? 0 : 3;
   const msg = `${it.ar} (${it.say}) means “${it.en}”. We need “${target.en}”, which is ${target.ar} (${target.say}).`;
   showTalk('layla-sad', 'Not quite. ' + msg, 7000);
   say([['Not quite.', 'en'], [`${it.say} means ${it.en}. We need ${target.en}.`, 'en'], [target.ar, 'ar', true]]);
  }
 }
 const pick = list => list[Math.floor(Math.random() * list.length)];

 async function finishLevel() {
  G.finishing = true; G.over = true;
  const L = G.level;
  const gemPct = G.gems / Math.max(1, L.gemTotal + 4 * 5);
  const starCount = G.wrongs <= 1 && gemPct >= .6 ? 3 : G.wrongs <= 4 ? 2 : 1;
  sfx.win(); burst(G.p.x + 15, G.p.y, 40, ['#fde047', '#67e8f9', '#f472b6', '#a3e635', '#fb923c'], 360);
  say([['Quest complete! Amazing work!', 'en']]);
  stars[L.index] = Math.max(stars[L.index] || 0, starCount); store.set(STAR_KEY, stars);
  let xp = 0, earned = false, saved = false;
  const before = ctx.getXp();
  const reply = await submitReward('adventure/complete', { level: L.index, stars: starCount, gems: G.gems });
  if (reply) { saved = true; earned = reply.earned; if (reply.state) xp = Math.max(0, reply.state.xp - before); }
  if (!alive) return;
  overlay.hidden = false; overlay.className = 'qg-overlay done';
  const nextIndex = L.index + 1 < BIOMES.length ? L.index + 1 : null;
  overlay.innerHTML = `<div class="qg-card"><div class="qg-card-char">${noor('happy', 110)}</div><h2>${escape(L.biome.name)} complete!</h2><span class="qg-tier t-${getTier().id}">${getTier().emoji} ${escape(getTier().name)} level</span>
   <div class="qg-stars big" aria-label="${starCount} of 3 stars">${[1, 2, 3].map(n => `<span class="${n <= starCount ? 'on' : ''}" style="animation-delay:${n * 150}ms">★</span>`).join('')}</div>
   <div class="qg-stats"><div><b>💎 ${G.gems}</b><span>Gems</span></div><div><b>${3 - 0}/3</b><span>Words</span></div><div><b>${G.wrongs}</b><span>Retries</span></div>${earned ? `<div class="xp"><b>+${xp}</b><span>XP</span></div>` : ''}</div>
   <p class="qg-note">${earned ? 'Your XP and streak are saved.' : saved ? 'You already earned today’s reward for this world. Come back tomorrow for more!' : 'Your XP has not been saved yet.'}</p>
   <div class="qg-row">${nextIndex !== null ? `<button type="button" class="btn" data-q="play" data-i="${nextIndex}">Next world →</button>` : ''}<button type="button" class="btn outline" data-q="play" data-i="${L.index}">Replay</button><button type="button" class="btn outline" data-q="levels">All worlds</button></div></div>`;
  if (!calm) confettiHtml();
 }
 function confettiHtml() { const c = document.createElement('div'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true'); const cols = ['#E31E24', '#F37021', '#FDB913', '#00A651', '#00AEEF']; for (let i = 0; i < 44; i++) { const e = document.createElement('i'); e.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 5]};--dx:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .3}s;animation-duration:${1.6 + Math.random()}s`; c.append(e); } document.body.append(c); setTimeout(() => c.remove(), 3000); }

 function togglePause() {
  if (!G || G.over) return;
  G.paused = !G.paused; keys.clear();
  if (G.paused) { overlay.hidden = false; overlay.className = 'qg-overlay'; overlay.innerHTML = `<div class="qg-card"><h2>Paused</h2><p class="qg-note">Take a breath. Noor will wait.</p><div class="qg-row"><button type="button" class="btn" data-q="resume">Resume</button><button type="button" class="btn outline" data-q="play" data-i="${G.level.index}">Restart</button><button type="button" class="btn outline" data-q="levels">All worlds</button></div></div>`; stopAudio(); }
  else { overlay.hidden = true; last = performance.now(); canvas.focus({ preventScroll: true }); }
 }

 /* ================= HUD ================= */
 const hudCache = {};
 function setHud(key, html) { if (hudCache[key] === html) return; hudCache[key] = html; const el = root.querySelector(`[data-hud="${key}"]`); if (el) el.innerHTML = html; }
 function hud(force) {
  if (!G) return;
  if (force) Object.keys(hudCache).forEach(k => delete hudCache[k]);
  setHud('gems', String(G.gems));
  const s = G.station;
  if (s) {
   const sound = `<button type="button" class="qg-listen" data-q="hear" aria-label="Hear the word">🔊</button>`;
   setHud('quest', s.listen ? `<span>Listen and grab the word</span>${sound}` : `<span>Find “<b>${escape(s.item.en)}</b>” in Arabic</span>${sound}`);
  } else if (G.level.goal.open) setHud('quest', '<span>🏁 All words found! Reach the flag!</span>');
  else setHud('quest', `<span>Words ${G.done}/${G.level.stations.length} · keep running →</span>`);
 }
 function drawPips() {
  const n = G.level.stations.length;
  setHud('pips', Array.from({ length: n }, (_, i) => `<i class="${i < G.done ? 'on' : ''}"></i>`).join(''));
  setHudButtons();
 }
 function setHudButtons() {
  const v = root.querySelector('[data-q=voice]'), s = root.querySelector('[data-q=sound]');
  if (v) v.textContent = voiceOn ? '🗣️' : '🤐'; if (s) s.textContent = soundOn ? '🔊' : '🔇';
 }

 /* ================= rendering ================= */
 let scale = 1, dpr = 1;
 function resizeCanvas() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = stage.clientWidth || VIEW_W; scale = w / VIEW_W;
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(VIEW_H * scale * dpr);
  canvas.style.height = Math.round(VIEW_H * scale) + 'px';
 }
 const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (screen !== 'select') resizeCanvas(); }) : null; ro?.observe(stage);

 function drawSky(b, camX) {
  const grd = g2.createLinearGradient(0, 0, 0, VIEW_H); grd.addColorStop(0, b.skyTop); grd.addColorStop(1, b.skyBottom);
  g2.fillStyle = grd; g2.fillRect(0, 0, VIEW_W, VIEW_H);
  if (b.night) for (const s of G.stars) { const tw = .5 + .5 * Math.sin(G.time * 2 + s.t); g2.globalAlpha = .35 + tw * .65; g2.fillStyle = '#fff'; g2.beginPath(); g2.arc((s.x - camX * .03 + VIEW_W * 4) % VIEW_W, s.y, s.r, 0, 6.283); g2.fill(); }
  g2.globalAlpha = 1;
  const sx = VIEW_W * .78 - camX * .02, sy = b.night ? 96 : 120;
  const glow = g2.createRadialGradient(sx, sy, 8, sx, sy, 120); glow.addColorStop(0, b.sun); glow.addColorStop(1, 'rgba(255,255,255,0)');
  g2.fillStyle = glow; g2.fillRect(sx - 130, sy - 130, 260, 260);
  g2.fillStyle = b.sun; g2.beginPath(); g2.arc(sx, sy, b.night ? 30 : 38, 0, 6.283); g2.fill();
  if (b.night) { g2.fillStyle = b.skyTop; g2.globalAlpha = .55; g2.beginPath(); g2.arc(sx + 12, sy - 6, 26, 0, 6.283); g2.fill(); g2.globalAlpha = 1; }
 }
 function hills(color, base, amp, freq, par, camX, camY) {
  g2.fillStyle = color; g2.beginPath(); g2.moveTo(0, VIEW_H);
  for (let x = 0; x <= VIEW_W + 8; x += 8) { const wx = x + camX * par; g2.lineTo(x, base - camY * par * .3 + Math.sin(wx * freq) * amp + Math.sin(wx * freq * 2.3 + 1) * amp * .35); }
  g2.lineTo(VIEW_W, VIEW_H); g2.closePath(); g2.fill();
 }
 function decor(b, camX, camY) {
  const par = .5, spacing = 280, first = Math.floor(camX * par / spacing) - 1;
  for (let i = first; i < first + VIEW_W / spacing + 3; i++) {
   const x = i * spacing - camX * par + 80 + ((i * 53) % 90), y = 440 - camY * par * .3 + ((i * 29) % 30);
   g2.save(); g2.translate(x, y); g2.globalAlpha = .95;
   if (b.decor === 'palm') { g2.fillStyle = '#8a5a2b'; g2.fillRect(-5, -110, 10, 110); g2.fillStyle = '#2f9e5b'; for (let k = 0; k < 6; k++) { g2.save(); g2.translate(0, -110); g2.rotate(-1.2 + k * .5); g2.beginPath(); g2.ellipse(32, 0, 40, 9, 0, 0, 6.283); g2.fill(); g2.restore(); } }
   else if (b.decor === 'flower') { g2.fillStyle = '#2f9e5b'; g2.fillRect(-3, -70, 6, 70); const cols = ['#f472b6', '#fb7185', '#fbbf24']; g2.fillStyle = cols[i & 1 ? 0 : 2]; for (let k = 0; k < 6; k++) { g2.beginPath(); g2.arc(Math.cos(k * 1.047) * 16, -76 + Math.sin(k * 1.047) * 16, 11, 0, 6.283); g2.fill(); } g2.fillStyle = '#fde047'; g2.beginPath(); g2.arc(0, -76, 9, 0, 6.283); g2.fill(); }
   else if (b.decor === 'stall') { g2.fillStyle = '#7c4a2a'; g2.fillRect(-46, -60, 92, 60); g2.fillStyle = i % 2 ? '#ef4444' : '#f59e0b'; for (let k = 0; k < 6; k++) { g2.fillStyle = k % 2 ? '#fff7ed' : (i % 2 ? '#ef4444' : '#f59e0b'); g2.fillRect(-52 + k * 17.4, -84, 17.4, 26); } }
   else if (b.decor === 'acacia') { g2.fillStyle = '#7a4f2a'; g2.fillRect(-4, -72, 8, 72); g2.fillStyle = '#4fa05a'; g2.beginPath(); g2.ellipse(0, -80, 50, 15, 0, 0, 6.283); g2.fill(); g2.beginPath(); g2.ellipse(-26, -70, 24, 9, 0, 0, 6.283); g2.fill(); g2.beginPath(); g2.ellipse(28, -68, 22, 9, 0, 0, 6.283); g2.fill(); }
   else if (b.decor === 'tent') { g2.fillStyle = i % 2 ? '#c0392b' : '#b45309'; g2.beginPath(); g2.moveTo(-56, 0); g2.lineTo(0, -74); g2.lineTo(56, 0); g2.closePath(); g2.fill(); g2.fillStyle = '#fde68a'; g2.beginPath(); g2.moveTo(-12, 0); g2.lineTo(0, -36); g2.lineTo(12, 0); g2.closePath(); g2.fill(); g2.fillStyle = '#3b2a1a'; g2.fillRect(-2, -80, 4, 14); }
   else if (b.decor === 'lantern') { g2.fillStyle = '#4b3621'; g2.fillRect(-3, -120, 6, 120); const gl = g2.createRadialGradient(0, -128, 4, 0, -128, 46); gl.addColorStop(0, 'rgba(255,214,102,.9)'); gl.addColorStop(1, 'rgba(255,214,102,0)'); g2.fillStyle = gl; g2.fillRect(-50, -176, 100, 100); g2.fillStyle = '#fbbf24'; rr(-11, -146, 22, 30, 6); g2.fill(); g2.fillStyle = '#92400e'; g2.fillRect(-13, -150, 26, 6); }
   else if (b.decor === 'mountain') { g2.fillStyle = b.mid; g2.beginPath(); g2.moveTo(-100, 0); g2.lineTo(0, -160); g2.lineTo(100, 0); g2.closePath(); g2.fill(); g2.fillStyle = 'rgba(255,255,255,.85)'; g2.beginPath(); g2.moveTo(-26, -112); g2.lineTo(0, -160); g2.lineTo(26, -112); g2.lineTo(10, -120); g2.lineTo(0, -108); g2.lineTo(-12, -122); g2.closePath(); g2.fill(); }
   else if (b.decor === 'windtower') { g2.fillStyle = '#d9b48a'; g2.fillRect(-24, -150, 48, 150); g2.fillStyle = '#b8895a'; g2.fillRect(-28, -158, 56, 10); g2.fillStyle = '#6b4a2b'; for (let k = 0; k < 3; k++) g2.fillRect(-16 + k * 12, -138, 8, 34); }
   else if (b.decor === 'tower') { g2.fillStyle = '#e9dcff'; g2.fillRect(-20, -170, 40, 170); g2.fillStyle = '#cdb8f5'; g2.fillRect(-26, -182, 52, 14); for (let k = 0; k < 4; k++) g2.fillRect(-26 + k * 14, -192, 10, 10); g2.fillStyle = '#7c5cff'; g2.beginPath(); g2.moveTo(-14, -192); g2.lineTo(0, -226); g2.lineTo(14, -192); g2.closePath(); g2.fill(); g2.fillStyle = '#fde047'; g2.fillRect(-4, -130, 8, 16); }
   else if (b.decor === 'mast') { g2.fillStyle = '#6b4a2b'; g2.beginPath(); g2.moveTo(-50, -20); g2.lineTo(50, -20); g2.lineTo(34, 0); g2.lineTo(-34, 0); g2.closePath(); g2.fill(); g2.fillRect(-2, -130, 4, 112); g2.fillStyle = '#fff7ed'; g2.beginPath(); g2.moveTo(2, -126); g2.lineTo(48, -40); g2.lineTo(2, -40); g2.closePath(); g2.fill(); }
   else if (b.decor === 'minaret') { g2.fillStyle = '#6d62c9'; g2.fillRect(-14, -150, 28, 150); g2.beginPath(); g2.moveTo(-18, -150); g2.quadraticCurveTo(0, -200, 18, -150); g2.fill(); g2.fillStyle = '#fde047'; g2.fillRect(-1, -208, 2, 14); g2.fillRect(-14, -90, 28, 6); }
   else { g2.fillStyle = i % 2 ? '#f9a8d4' : '#c4b5fd'; g2.beginPath(); g2.moveTo(-20, 0); g2.lineTo(-8, -90); g2.lineTo(6, -120); g2.lineTo(20, 0); g2.closePath(); g2.fill(); g2.fillStyle = 'rgba(255,255,255,.5)'; g2.beginPath(); g2.moveTo(-8, -90); g2.lineTo(6, -120); g2.lineTo(2, -30); g2.closePath(); g2.fill(); }
   g2.restore();
  }
  g2.globalAlpha = 1;
 }
 function drawGroundRect(r, b) {
  const x = r.x, y = r.y, w = r.w;
  const body = g2.createLinearGradient(0, y, 0, y + 260); body.addColorStop(0, b.groundBody); body.addColorStop(1, b.groundDark);
  g2.fillStyle = body; g2.fillRect(x, y + 10, w, Math.min(r.h, 700) - 10);
  g2.fillStyle = b.groundTop; g2.beginPath(); g2.moveTo(x, y); for (let i = 0; i <= w; i += 12) g2.lineTo(x + i, y + 4 + ((i / 12) % 2) * 5); g2.lineTo(x + w, y + 18); g2.lineTo(x, y + 18); g2.closePath(); g2.fill();
  g2.fillStyle = 'rgba(255,255,255,.18)'; g2.fillRect(x, y, w, 3);
  g2.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 18; i < w - 10; i += 54) g2.fillRect(x + i, y + 36 + (i * 7) % 40, 22, 6);
 }
 function drawFloat(r, b, moving) {
  g2.fillStyle = b.groundDark; rr(r.x, r.y + 4, r.w, r.h, 8); g2.fill();
  g2.fillStyle = moving ? '#e5e7eb' : b.groundTop; rr(r.x, r.y, r.w, Math.min(r.h, 14), 7); g2.fill();
  g2.fillStyle = 'rgba(255,255,255,.35)'; rr(r.x + 6, r.y + 2, r.w - 12, 3, 2); g2.fill();
  if (moving) { g2.fillStyle = b.accent; for (let i = 14; i < r.w - 10; i += 22) { g2.beginPath(); g2.moveTo(r.x + i, r.y + 6); g2.lineTo(r.x + i + 8, r.y + 12); g2.lineTo(r.x + i, r.y + 18); g2.closePath(); g2.fill(); } }
 }
 function rr(x, y, w, h, r) { g2.beginPath(); g2.moveTo(x + r, y); g2.arcTo(x + w, y, x + w, y + h, r); g2.arcTo(x + w, y + h, x, y + h, r); g2.arcTo(x, y + h, x, y, r); g2.arcTo(x, y, x + w, y, r); g2.closePath(); }
 function drawCactus(h) { g2.fillStyle = '#2f9e5b'; rr(h.x + 12, h.y, 16, 42, 8); g2.fill(); rr(h.x, h.y + 12, 12, 8, 4); g2.fill(); rr(h.x, h.y + 6, 8, 16, 4); g2.fill(); rr(h.x + 28, h.y + 16, 12, 8, 4); g2.fill(); rr(h.x + 32, h.y + 8, 8, 18, 4); g2.fill(); g2.fillStyle = '#fff'; for (let k = 0; k < 4; k++) g2.fillRect(h.x + 16 + (k % 2) * 6, h.y + 6 + k * 8, 2, 4); }
 function drawScarab(e) {
  g2.save(); g2.translate(e.x + 20, e.y + 18); g2.scale(e.dir > 0 ? 1 : -1, 1);
  const wig = Math.sin(G.time * 14 + e.phase) * 2;
  g2.strokeStyle = '#1f2937'; g2.lineWidth = 2.5; g2.lineCap = 'round';
  for (let k = -1; k <= 1; k++) { g2.beginPath(); g2.moveTo(k * 9, 8); g2.lineTo(k * 9 - 5 + wig * (k || 1), 17); g2.stroke(); }
  const grd = g2.createLinearGradient(0, -16, 0, 14); grd.addColorStop(0, '#6d28d9'); grd.addColorStop(1, '#1e3a8a');
  g2.fillStyle = grd; g2.beginPath(); g2.ellipse(0, 0, 20, 15, 0, 0, 6.283); g2.fill();
  g2.strokeStyle = 'rgba(255,255,255,.35)'; g2.lineWidth = 2; g2.beginPath(); g2.moveTo(0, -14); g2.lineTo(0, 14); g2.stroke();
  g2.fillStyle = '#fde047'; g2.beginPath(); g2.arc(14, -3, 4.6, 0, 6.283); g2.fill(); g2.fillStyle = '#111'; g2.beginPath(); g2.arc(15, -3, 2, 0, 6.283); g2.fill();
  g2.strokeStyle = '#1f2937'; g2.lineWidth = 2; g2.beginPath(); g2.moveTo(18, -9); g2.lineTo(24, -16); g2.stroke();
  g2.restore();
 }
 function drawSpring(s) { const sq = s.squash; g2.fillStyle = '#9ca3af'; rr(s.x, s.y + 12 * sq, s.w, 6, 3); g2.fill(); g2.strokeStyle = '#ef4444'; g2.lineWidth = 4; g2.beginPath(); for (let i = 0; i < 4; i++) { const yy = s.y + 14 - (i * 3.4) * (1 - sq * .6); g2.moveTo(s.x + 8, yy); g2.lineTo(s.x + s.w - 8, yy - 2); } g2.stroke(); g2.fillStyle = '#ef4444'; rr(s.x - 2, s.y + 12 * sq - 6, s.w + 4, 8, 4); g2.fill(); }
 function drawFlag(c) { g2.fillStyle = '#e5e7eb'; g2.fillRect(c.x, c.y - 70, 4, 70); g2.fillStyle = c.active ? '#22c55e' : '#94a3b8'; g2.beginPath(); g2.moveTo(c.x + 4, c.y - 70); const w = Math.sin(G.time * 5) * 3; g2.quadraticCurveTo(c.x + 20, c.y - 64 + w, c.x + 36, c.y - 58); g2.lineTo(c.x + 4, c.y - 44); g2.closePath(); g2.fill(); g2.fillStyle = '#fff'; g2.beginPath(); g2.arc(c.x + 2, c.y - 72, 4, 0, 6.283); g2.fill(); }
 function drawGem(gm) { const sc = Math.cos(G.time * 3 + gm.phase), y = gm.y + Math.sin(G.time * 2.4 + gm.phase) * 4; g2.save(); g2.translate(gm.x, y); g2.scale(Math.max(.25, Math.abs(sc)), 1); const grd = g2.createLinearGradient(0, -13, 0, 13); grd.addColorStop(0, '#a5f3fc'); grd.addColorStop(1, '#0891b2'); g2.fillStyle = grd; g2.beginPath(); g2.moveTo(0, -13); g2.lineTo(11, -3); g2.lineTo(0, 13); g2.lineTo(-11, -3); g2.closePath(); g2.fill(); g2.fillStyle = 'rgba(255,255,255,.6)'; g2.beginPath(); g2.moveTo(-6, -4); g2.lineTo(0, -11); g2.lineTo(3, -4); g2.closePath(); g2.fill(); g2.restore(); }
 function drawToken(t, s) {
  if (t.state === 'got') return;
  const fade = t.state === 'fade' ? Math.max(0, 1 - (s.barrier.open) * 1.6) : 1; if (fade <= 0) return;
  const bob = Math.sin(G.time * 2.2 + t.bob) * 5, sh = t.shake > 0 ? Math.sin(t.shake * 40) * 8 * t.shake : 0;
  g2.save(); g2.globalAlpha = fade; g2.translate(t.x + sh, t.y + bob);
  const glow = g2.createRadialGradient(0, 0, 8, 0, 0, 52); glow.addColorStop(0, t.shake > 0 ? 'rgba(239,68,68,.55)' : 'rgba(255,255,255,.55)'); glow.addColorStop(1, 'rgba(255,255,255,0)'); g2.fillStyle = glow; g2.fillRect(-56, -56, 112, 112);
  g2.fillStyle = t.shake > 0 ? '#fee2e2' : '#fff'; g2.strokeStyle = t.shake > 0 ? '#ef4444' : G.biome.accent; g2.lineWidth = 4; g2.beginPath(); g2.arc(0, 0, 33, 0, 6.283); g2.fill(); g2.stroke();
  g2.fillStyle = '#0f172a'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; const txt = t.item.ar; const size = txt.length > 8 ? 20 : txt.length > 4 ? 26 : 34; g2.font = `700 ${size}px "Noto Sans Arabic Variable","Noto Sans Arabic",sans-serif`; g2.direction = 'rtl'; g2.fillText(txt, 0, 2, 58); g2.direction = 'ltr';
  g2.restore();
 }
 function drawBarrier(s) {
  const b = s.barrier, o = b.open; if (o >= 1) return;
  g2.save(); g2.globalAlpha = 1 - o; const top = b.y + o * b.h * .4;
  const grd = g2.createLinearGradient(b.x, 0, b.x + b.w, 0); grd.addColorStop(0, 'rgba(124,92,255,.15)'); grd.addColorStop(.5, 'rgba(167,139,250,.75)'); grd.addColorStop(1, 'rgba(124,92,255,.15)'); g2.fillStyle = grd; g2.fillRect(b.x, top, b.w, b.h);
  g2.strokeStyle = 'rgba(255,255,255,.7)'; g2.lineWidth = 2; for (let y = top + ((G.time * 80) % 28); y < b.y + b.h; y += 28) { g2.beginPath(); g2.moveTo(b.x + 6, y); g2.lineTo(b.x + b.w - 6, y - 10); g2.stroke(); }
  const gy = s.gy - 70; g2.fillStyle = '#fff'; g2.beginPath(); g2.arc(b.x + b.w / 2, gy, 18, 0, 6.283); g2.fill(); g2.fillStyle = '#6d28d9'; g2.fillRect(b.x + b.w / 2 - 8, gy - 2, 16, 12); g2.beginPath(); g2.arc(b.x + b.w / 2, gy - 3, 7, Math.PI, 0); g2.lineWidth = 3; g2.strokeStyle = '#6d28d9'; g2.stroke();
  g2.restore();
 }
 function drawGoal(goal) {
  const x = goal.x, y = goal.y; g2.fillStyle = goal.open ? '#fde047' : '#94a3b8'; g2.fillRect(x, y - goal.h, 10, goal.h); g2.fillRect(x + goal.w - 10, y - goal.h, 10, goal.h);
  g2.beginPath(); g2.arc(x + goal.w / 2, y - goal.h, goal.w / 2, Math.PI, 0); g2.lineWidth = 10; g2.strokeStyle = goal.open ? '#fde047' : '#94a3b8'; g2.stroke();
  if (goal.open) { const grd = g2.createLinearGradient(0, y - goal.h, 0, y); grd.addColorStop(0, 'rgba(253,224,71,.55)'); grd.addColorStop(1, 'rgba(253,224,71,0)'); g2.fillStyle = grd; g2.fillRect(x + 10, y - goal.h, goal.w - 20, goal.h); g2.fillStyle = '#22c55e'; g2.beginPath(); g2.moveTo(x + goal.w / 2, y - goal.h - 8); g2.lineTo(x + goal.w / 2 + 40, y - goal.h - 24 + Math.sin(G.time * 5) * 3); g2.lineTo(x + goal.w / 2, y - goal.h - 40); g2.closePath(); g2.fill(); g2.fillStyle = '#e5e7eb'; g2.fillRect(x + goal.w / 2 - 2, y - goal.h - 46, 4, 46); }
  else { g2.fillStyle = 'rgba(100,116,139,.45)'; g2.fillRect(x + 10, y - goal.h, goal.w - 20, goal.h); g2.fillStyle = '#fff'; g2.font = '700 18px Inter,sans-serif'; g2.textAlign = 'center'; g2.fillText('🔒', x + goal.w / 2, y - goal.h / 2); }
 }
 function drawPlayer() {
  const p = G.p; if (p.invuln > 0 && Math.floor(G.time * 16) % 2 === 0) return;
  const img = sprites[p.mood] && sprites[p.mood].complete && sprites[p.mood].naturalWidth ? sprites[p.mood] : sprites.idle;
  const cx = p.x + p.w / 2, base = p.y + p.h, size = 84, bobY = p.onGround ? Math.abs(Math.sin(p.run)) * 3 * Math.min(1, Math.abs(p.vx) / 100) : 0;
  g2.save(); g2.translate(cx, base + 6 - bobY); g2.scale(p.face * p.sx, p.sy);
  const tilt = clamp(p.vx / 290, -1, 1) * .12 + (p.onGround ? 0 : clamp(p.vy / 1500, -.2, .2) * -1); g2.rotate(tilt);
  g2.fillStyle = 'rgba(0,0,0,.18)'; g2.beginPath(); g2.ellipse(0, 0, 18, 5, 0, 0, 6.283); g2.fill();
  if (img.complete && img.naturalWidth) g2.drawImage(img, -size / 2, -size + 4, size, size); else { g2.fillStyle = '#f7a345'; g2.beginPath(); g2.arc(0, -30, 26, 0, 6.283); g2.fill(); }
  g2.restore();
 }
 function render() {
  const L = G.level, b = G.biome, cam = G.cam;
  g2.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
  g2.clearRect(0, 0, VIEW_W, VIEW_H);
  drawSky(b, cam.x);
  hills(b.far, 380, 34, .0035, .18, cam.x, cam.y);
  hills(b.mid, 430, 26, .0055, .35, cam.x, cam.y);
  decor(b, cam.x, cam.y);
  const sh = G.shake, sx = sh ? (Math.random() - .5) * sh : 0, sy = sh ? (Math.random() - .5) * sh : 0;
  g2.save(); g2.translate(-Math.round(cam.x) + sx, -Math.round(cam.y) + sy);
  const x0 = cam.x - 80, x1 = cam.x + VIEW_W + 80;
  for (const r of L.platforms) if (r.x < x1 && r.x + r.w > x0) (r.kind === 'ground' ? drawGroundRect : (q) => drawFloat(q, b, false))(r, b);
  for (const m of L.movers) drawFloat(m, b, true);
  for (const h of L.hazards) if (h.x < x1 && h.x + h.w > x0) drawCactus(h);
  for (const s of L.springs) drawSpring(s);
  for (const c of L.checkpoints) if (c.x < x1 && c.x > x0) drawFlag(c);
  for (const s of L.stations) { if (s.x1 > x0 && s.x0 < x1) { drawBarrier(s); s.tokens.forEach(t => drawToken(t, s)); } }
  drawGoal(L.goal);
  for (const gm of L.gems) if (!gm.got && gm.x > x0 && gm.x < x1) drawGem(gm);
  for (const e of L.enemies) if (e.alive && e.x < x1 && e.x + e.w > x0) drawScarab(e);
  drawPlayer();
  for (const q of G.particles) { g2.globalAlpha = Math.max(0, q.life * 1.6); g2.fillStyle = q.c; g2.beginPath(); g2.arc(q.x, q.y, q.r, 0, 6.283); g2.fill(); }
  g2.globalAlpha = 1;
  for (const f of G.floaters) { g2.globalAlpha = Math.min(1, f.life * 2); g2.fillStyle = f.color; g2.strokeStyle = 'rgba(0,0,0,.35)'; g2.lineWidth = 3; g2.font = '800 20px "Plus Jakarta Sans",sans-serif'; g2.textAlign = 'center'; g2.strokeText(f.text, f.x, f.y); g2.fillText(f.text, f.x, f.y); }
  g2.globalAlpha = 1; g2.restore();
  if (G.flash > 0) { g2.fillStyle = `rgba(255,255,255,${G.flash * .35})`; g2.fillRect(0, 0, VIEW_W, VIEW_H); G.flash = Math.max(0, G.flash - .05); }
  const vg = g2.createRadialGradient(VIEW_W / 2, VIEW_H / 2, 260, VIEW_W / 2, VIEW_H / 2, 620); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.28)'); g2.fillStyle = vg; g2.fillRect(0, 0, VIEW_W, VIEW_H);
 }

 /* ================= main loop ================= */
 function frame(now) {
  if (!alive) return;
  raf = requestAnimationFrame(frame);
  if (screen !== 'play' || !G) return;
  const dt = Math.min(.033, (now - last) / 1000 || 0); last = now;
  if (!G.paused && !(G.over && G.finishing && false)) { const n = 2; for (let i = 0; i < n; i++) step(dt / n); }
  render(); if (!G.paused) hud();
 }
 raf = requestAnimationFrame(frame);
 document.addEventListener('visibilitychange', onHidden);
 function onHidden() { if (document.hidden && screen === 'play' && G && !G.paused && !G.over) togglePause(); }

 /* ================= UI events ================= */
 function onClick(e) {
  const el = e.target.closest('[data-q]'); if (!el || !root.contains(el)) return;
  const a = el.dataset.q;
  if (a === 'play') { startLevel(Number(el.dataset.i)); return; }
  if (a === 'levels') { stopAudio(); document.querySelector('.confetti')?.remove(); G = null; showScreen('select'); renderSelect(); return; }
  if (a === 'resume') { togglePause(); return; }
  if (a === 'pause') { togglePause(); return; }
  if (a === 'hear' && G?.station) { stopAudio(); speak(G.station.item.ar, 'ar', false); return; }
  if (a === 'sound') { soundOn = !soundOn; store.set(SOUND_KEY, soundOn); setHudButtons(); if (soundOn) sfx.gem(); return; }
  if (a === 'voice') { voiceOn = !voiceOn; store.set(VOICE_KEY, voiceOn ? 'on' : 'off'); setHudButtons(); if (!voiceOn) { talkToken++; stopAudio(); } return; }
  if (a === 'fs') { const t = stage; if (document.fullscreenElement) document.exitFullscreen?.(); else t.requestFullscreen?.().catch(() => {}); return; }
 }
 function onChange(e) {
  const q = e.target?.dataset?.q;
  if (q === 'gentle') { gentle = e.target.checked; store.set(GENTLE_KEY, gentle); }
 }
 root.addEventListener('click', onClick); root.addEventListener('change', onChange);
 canvas.addEventListener('blur', () => keys.clear());

 renderSelect(); showScreen('select');
 root.__quest = { state: () => G, step: dt => { if (G) step(dt); }, render: () => { if (G) render(); } };   // inspection handle used by tests

 return function dispose() {
  alive = false; cancelAnimationFrame(raf); stopAudio(); talkToken++;
  window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp);
  document.removeEventListener('visibilitychange', onHidden); root.removeEventListener('click', onClick); root.removeEventListener('change', onChange);
  ro?.disconnect(); try { actx?.close()?.catch(() => { /* already closed */ }); } catch { /* ignore */ }
  document.querySelector('.confetti')?.remove();
 };
}
