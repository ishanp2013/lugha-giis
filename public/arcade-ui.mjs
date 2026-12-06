import { arcadeBoard, arcadeStep, cabinets, width, height } from './arcade-engine.mjs';
import { drawScene, pill, W, H, T, OPT } from './arcade-art.mjs';

/* The rules come from arcade-engine.mjs and are re-checked by the server. This file is how the games FEEL: a calm pace
   with a speed switch, smooth movement between steps, a 3-2-1 start, sound, sparks and a little screen shake. */

const ident = 'ABCD';
const keyboard = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e', w: 'n', a: 'w', s: 's', d: 'e', ' ': 'x' };
const DIRS = ['n', 'e', 's', 'w'];
const SPEEDS = { relaxed: ['🐢 Relaxed', 1.4], normal: ['🚶 Normal', 1], fast: ['🏃 Fast', .75] };
const SPEED_KEY = 'lugha-arcade-speed', SOUND_KEY = 'lugha-arcade-sound';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = f => f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
const lerpPt = (a, b, f) => { if (!b) return a; if (!a) return b; const dx = b[0] - a[0], dy = b[1] - a[1]; return Math.abs(dx) > 3 || Math.abs(dy) > 3 ? b : [a[0] + dx * f, a[1] + dy * f]; };
const lerpList = (a, b, f) => (b || []).map((p, i) => a?.[i] ? lerpPt(a[i], p, f) : p);
const snap = b => ({ p: b.player.slice(), t: b.targets.map(x => x.slice()), h: (b.hazards || []).map(x => x.slice()), r: b.rival ? b.rival.slice() : null, pr: b.projectile ? b.projectile.slice() : null, tr: b.trail.map(x => x.slice()), en: b.enemy ? b.enemy.slice() : null });
const store = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* optional */ } };

/* ---------- sound ---------- */
let actx = null;
const soundOn = () => store(SOUND_KEY, 'on') !== 'off';
function tone(freq, dur, type = 'sine', vol = .06, slide = 0, delay = 0) {
 if (!soundOn()) return;
 try {
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  actx = actx || new A(); if (actx.state === 'suspended') void actx.resume();
  const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + .02);
 } catch { /* sound is a nicety */ }
}
const sfx = {
 pip: () => tone(880, .05, 'square', .02), collect: () => { tone(660, .09, 'triangle', .07); tone(990, .13, 'triangle', .07, 0, .08); },
 bump: () => tone(170, .24, 'sawtooth', .08, -100), right: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .18, 'triangle', .07, 0, i * .08)),
 wrong: () => { tone(300, .2, 'square', .05, -120); tone(220, .28, 'square', .05, -100, .18); }, tick: () => tone(520, .09, 'sine', .06),
 go: () => tone(880, .25, 'triangle', .09), fire: () => tone(900, .14, 'sawtooth', .035, -600), jump: () => tone(380, .16, 'sine', .06, 320),
 shield: () => { tone(500, .12, 'triangle', .06); tone(800, .2, 'triangle', .06, 0, .1); }
};

export function mountArcade(root, { gameRun, profile, api, speak, onFinish, notify }) {
 const canvas = root.querySelector('#arcade-canvas');
 if (!canvas || !gameRun.next) return () => {};
 const { config } = gameRun, game = config.game, maze = game === 'maze';
 const calm = Boolean(profile.motion);                       // reduced motion: no tweening, shake or sparks
 const gentle = profile.mode !== 'Normal' ? 1.25 : 1;        // supportive modes get a calmer pace too
 const base = maze || game === 'snake' ? [400, 340, 290, 250] : [560, 480, 410, 350];
 let speed = Object.hasOwn(SPEEDS, store(SPEED_KEY, 'relaxed')) ? store(SPEED_KEY, 'relaxed') : 'relaxed';
 const interval = () => base[config.level] * SPEEDS[speed][1] * gentle;

 const newBoard = () => arcadeBoard(game, gameRun.next.options.length, config.seed, gameRun.turn, config.level, config.assist);
 let board = newBoard(), prev = snap(board), inputs = '', active = true, paused = false, waiting = false, held = null, direction = null, pending = null;
 let clock = 0, lastStep = 0, stepStart = 0, stepDur = 180, moved = false, phase = 'ready', readyStart = performance.now(), readyShown = -1;
 let particles = [], floaters = [], shake = 0, flash = 0, flashColor = '#ff4d6d', banner = null, swipeStart, lastFrame = performance.now(), lastCalmDraw = 0;
 const readyLength = config.assist ? 700 : 1700;
 const abort = new AbortController(), { signal } = abort;
 const status = root.querySelector('#arcade-status'), score = root.querySelector('#arcade-score'), pause = root.querySelector('#arcade-pause');
 const audio = root.querySelector('#arcade-audio'), ctx = canvas.getContext('2d');

 const confirm = document.createElement('dialog');
 confirm.className = 'arcade-confirm';
 confirm.setAttribute('aria-labelledby', 'arcade-confirm-title');
 confirm.innerHTML = '<h2 id="arcade-confirm-title"></h2><bdi lang="ar" dir="rtl" class="ar"></bdi><p>Would you like to confirm your answer?</p><div class="row"><button type="button" class="btn" data-confirm>Yes, confirm answer</button><button type="button" class="btn outline" data-decline autofocus>No, continue playing</button></div>';
 if (maze) root.querySelector('.arcade-frame').append(confirm);

 /* ---------- effects ---------- */
 const at = p => [p[0] * T + T / 2, p[1] * T + T / 2];
 function burst(x, y, color, n = 14, power = 150) {
  if (calm) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = power * (.35 + Math.random() * .8); particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 0, max: .55 + Math.random() * .5, color: Array.isArray(color) ? color[i % color.length] : color, size: 3 + Math.random() * 4 }); }
 }
 function say(text, x, y, color = '#fff') { floaters.push({ text, x, y, life: 0, color }); }
 function showBanner(text, color) { banner = { text, color, start: performance.now(), until: performance.now() + 1100 }; }
 const confetti = () => { for (let k = 0; k < 4; k++) burst(W * (.2 + k * .2), H * .35, OPT.concat('#ffd23f', '#fff'), 12, 260); };

 /* ---------- what to draw this frame ---------- */
 function view(now) {
  const f = calm ? 1 : clamp((now - stepStart) / stepDur, 0, 1), e = ease(f);
  return {
   board, now, f, moving: f < 1 && moved, labels: gameRun.next.options,
   p: lerpPt(prev.p, board.player, e), targets: lerpList(prev.t, board.targets, e), hazards: lerpList(prev.h, board.hazards || [], e),
   rival: board.rival ? lerpPt(prev.r || board.rival, board.rival, e) : null, projectile: board.projectile ? lerpPt(prev.pr || board.projectile, board.projectile, e) : null,
   trail: lerpList(prev.tr, board.trail, e), enemy: maze && board.enemy ? lerpPt(prev.en || board.enemy, board.enemy, e) : null
  };
 }
 function overlay(now, dt) {
  particles = particles.filter(p => (p.life += dt) < p.max);
  for (const p of particles) { p.vy += 380 * dt; p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = 1 - p.life / p.max; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 - p.life / p.max * .5), 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
  floaters = floaters.filter(t => (t.life += dt) < 1);
  for (const t of floaters) { ctx.globalAlpha = 1 - t.life; ctx.font = '800 22px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(20,10,50,.7)'; ctx.strokeText(t.text, t.x, t.y - t.life * 36); ctx.fillStyle = t.color; ctx.fillText(t.text, t.x, t.y - t.life * 36); }
  ctx.globalAlpha = 1;
  if (flash > 0) { const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .85); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, flashColor); ctx.globalAlpha = clamp(flash, 0, 1) * .55; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; flash = Math.max(0, flash - dt * 2.2); }
  if (gameRun.combo > 1) { ctx.font = '800 20px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(20,10,50,.55)'; ctx.beginPath(); ctx.roundRect(10, 10, 100, 32, 16); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.fillText('🔥 x' + gameRun.combo, 22, 33); }
  if (banner && now < banner.until) { const k = clamp((now - banner.start) / 220, 0, 1), fade = clamp((banner.until - now) / 300, 0, 1); ctx.save(); ctx.globalAlpha = fade; ctx.translate(W / 2, H * .42); ctx.scale(.6 + .4 * k, .6 + .4 * k); ctx.font = '900 44px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(20,10,50,.75)'; ctx.strokeText(banner.text, 0, 0); ctx.fillStyle = banner.color; ctx.fillText(banner.text, 0, 0); ctx.restore(); }
  if (phase === 'ready' && !paused) {
   const left = readyLength - (now - readyStart), n = config.assist ? 0 : Math.ceil(left / 560), text = n > 0 ? String(clamp(n, 1, 3)) : 'GO!';
   ctx.fillStyle = 'rgba(10,6,40,.42)'; ctx.fillRect(0, 0, W, H);
   const k = 1 - ((left % 560 + 560) % 560) / 560; ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(1 + (1 - k) * .35, 1 + (1 - k) * .35); ctx.font = '900 110px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(20,10,50,.8)'; ctx.strokeText(text, 0, 0); ctx.fillStyle = n > 0 ? '#fff' : '#7cf7a0'; ctx.fillText(text, 0, 0); ctx.restore();
   ctx.font = '800 22px system-ui,sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(gameRun.next.prompt.length > 64 ? gameRun.next.prompt.slice(0, 62) + '…' : gameRun.next.prompt, W / 2, H - 38);
   if (!config.assist) { const tick = n > 0 ? n : 0; if (tick !== readyShown) { readyShown = tick; (tick > 0 ? sfx.tick : sfx.go)(); } }
  }
  if (paused) { ctx.fillStyle = 'rgba(10,6,40,.6)'; ctx.fillRect(0, 0, W, H); ctx.font = '900 54px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('Paused', W / 2, H / 2 - 4); ctx.font = '700 20px system-ui,sans-serif'; ctx.fillText('Press P or tap Resume', W / 2, H / 2 + 38); }
 }
 const describe = () => {
  root.querySelector('#arcade-prompt').textContent = gameRun.next.prompt;
  root.querySelectorAll('[data-rune]').forEach((item, i) => { item.hidden = i >= gameRun.next.options.length; item.querySelector('bdi').textContent = gameRun.next.options[i] || ''; item.style.setProperty('--c', OPT[i]); });
  root.querySelector('#arcade-checkpoint').textContent = 'Checkpoint ' + (gameRun.position + 1) + ' / ' + gameRun.total;
  const combo = root.querySelector('#arcade-combo'); if (combo) combo.textContent = gameRun.combo > 1 ? '🔥 Combo x' + gameRun.combo : '';
  const bar = root.querySelector('#arcade-progress'); if (bar) bar.style.width = Math.round(100 * gameRun.position / gameRun.total) + '%';
  if (audio) {
   audio.querySelector('[data-question-audio]').dataset.audioText = gameRun.next.prompt;
   audio.querySelectorAll('[data-option-audio]').forEach((button, index) => { button.hidden = index >= gameRun.next.options.length; button.dataset.audioText = gameRun.next.options[index] || ''; });
  }
 };
 audio?.addEventListener('click', event => {
  const control = event.target.closest('[data-audio-text]');
  if (control?.dataset.audioText) void speak(control.dataset.audioText, /\p{Script=Arabic}/u.test(control.dataset.audioText) ? 'ar' : 'en');
 }, { signal });

 let lastScore = '';
 function draw(now = performance.now()) {
  const dt = Math.min(.06, (now - lastFrame) / 1000); lastFrame = now;
  const cssWidth = canvas.getBoundingClientRect().width || W;
  const pixels = Math.round(cssWidth * Math.min(3, window.devicePixelRatio || 1)), pixelHeight = Math.max(1, Math.round(pixels * H / W));
  if (canvas.width !== pixels || canvas.height !== pixelHeight) { canvas.width = pixels; canvas.height = pixelHeight; }
  ctx.setTransform(pixels / W, 0, 0, pixelHeight / H, 0, 0);
  ctx.save();
  if (shake > 0 && !calm) { ctx.translate((Math.random() - .5) * shake * 14, (Math.random() - .5) * shake * 14); shake = Math.max(0, shake - dt * 3.2); }
  drawScene(ctx, game, view(now));
  ctx.restore();
  overlay(now, dt);
  const total = String(gameRun.score + board.score);
  if (total !== lastScore) { lastScore = total; score.textContent = total; }
  canvas.setAttribute('aria-label', cabinets[game].title + ' playfield. Player at column ' + (board.player[0] + 1) + ', row ' + (board.player[1] + 1) + '.');
 }
 const setPause = value => {
  paused = value; held = null; direction = null; pending = null;
  pause.textContent = value ? 'Resume' : 'Pause';
  status.textContent = value ? 'Paused.' : 'Game resumed.';
  if (!value) { clock = lastStep = performance.now(); }
  draw();
 };

 /* ---------- sending an answer ---------- */
 async function send() {
  waiting = true; held = null; direction = null; pending = null;
  try {
   const result = await api('arcade/move', { id: gameRun.id, turn: gameRun.turn, inputs });
   if (!active) return;
   const [x, y] = at(board.player);
   Object.assign(gameRun, result);
   if (result.done) { confetti(); sfx.right(); showBanner('Mission complete!', '#7cf7a0'); draw(); await new Promise(r => setTimeout(r, 700)); if (active) onFinish(result); return; }
   if (result.correct) { burst(x, y, OPT.concat('#ffd23f'), 26, 260); confetti(); sfx.right(); showBanner([3, 5].includes(result.combo) ? 'Combo bonus!' : 'Correct!', '#7cf7a0'); say('+100', x, y, '#7cf7a0'); }
   else { flash = 1; flashColor = '#ff7a3c'; shake = .7; sfx.wrong(); showBanner('Not that one', '#ffb36b'); }
   reset();
   status.textContent = result.correct ? ([3, 5].includes(result.combo) ? 'Combo bonus! Next checkpoint.' : 'Correct. Next checkpoint.') : 'That option does not match the prompt. Try another rune.';
  } catch (error) {
   if (!active) return;
   status.textContent = error.message; reset();
  } finally { waiting = false; }
 }
 function reset() { board = newBoard(); prev = snap(board); inputs = ''; moved = false; stepStart = performance.now(); phase = 'ready'; readyStart = performance.now() + (banner ? 650 : 0); readyShown = -1; describe(); draw(); }

 /* ---------- one step of the game ---------- */
 function move(action) {
  if (!active || paused || waiting || board.hit !== null || phase !== 'play') return;
  if (inputs.length >= 2500) { reset(); status.textContent = 'Checkpoint restarted.'; return; }
  const before = { bumps: board.bumps, score: board.score, shield: board.shield };
  const now = performance.now();
  prev = snap(board); arcadeStep(board, action); inputs += action;
  if (maze && action !== '.') board.direction = action;
  lastStep = stepStart = now; stepDur = !maze && config.assist ? 190 : interval() * .92; moved = !same(prev.p, board.player) || prev.t.some((p, i) => !same(p, board.targets[i]));
  const [x, y] = at(board.player);
  if (board.bumps !== before.bumps) { shake = 1; flash = 1; flashColor = '#ff4d6d'; sfx.bump(); burst(x, y, ['#ff4d6d', '#ffd23f', '#fff'], 18, 200); say('Oops!', x, y - 10, '#ff9a9a'); status.textContent = 'Obstacle hit. Back at the checkpoint.'; }
  else if (maze && board.score > before.score && board.shield > before.shield) { sfx.shield(); burst(x, y, ['#7df9ff', '#fff'], 18, 190); say('Shield!', x, y - 10, '#8ff3ff'); }
  else if (board.score > before.score) { if (maze) { if (board.score % 3 === 0) sfx.pip(); burst(x, y, '#ffe9a8', 3, 60); } else { sfx.collect(); burst(x, y, '#ffe9a8', 7, 90); } }
  else if (action === 'x') { (game === 'launch' || game === 'invaders' || game === 'ninja' ? sfx.fire : sfx.jump)(); if (game === 'ninja') { burst(x, y, ['#fff', '#ff4f93'], 8, 160); } }
  else if (action === 'n' && (game === 'dash' || game === 'quest')) sfx.jump();
  draw();
  if (board.hit !== null) {
   const [hx, hy] = at(board.targets[board.hit] || board.player); burst(hx, hy, OPT[board.hit % 4], 20, 220);
   if (!maze) { waiting = true; setTimeout(() => { if (active) void send(); }, 420); return; }
   direction = null;
   confirm.querySelector('h2').textContent = 'You selected Option ' + ident[board.hit] + '.';
   const word = gameRun.next.options[board.hit];
   const choice = confirm.querySelector('bdi'); choice.textContent = word; choice.lang = /\p{Script=Arabic}/u.test(word) ? 'ar' : 'en'; choice.dir = 'auto';
   confirm.showModal();
  }
 }
 function decline() {
  confirm.close();
  arcadeStep(board, 'c'); inputs += 'c';
  canvas.focus({ preventScroll: true });
  status.textContent = 'Choose any direction to keep playing.';
 }
 confirm.querySelector('[data-decline]').addEventListener('click', decline, { signal });
 confirm.querySelector('[data-confirm]').addEventListener('click', () => { confirm.close(); canvas.focus({ preventScroll: true }); void send(); }, { signal });
 confirm.addEventListener('cancel', event => { event.preventDefault(); decline(); }, { signal });

 /* A key press counts as the step when it lands late enough in the beat; early presses wait for the next beat, so
    pressing fast never speeds the world up. */
 function input(action) {
  if (!active || paused || waiting || confirm.open || phase !== 'play') return;
  const now = performance.now();
  if (maze) { if (!DIRS.includes(action)) return; direction = action; if (now - lastStep >= interval() * .4) { clock = now; move(action); } return; }
  const gap = config.assist ? 120 : interval() * .45;
  if (now - lastStep >= gap) { clock = now; move(action); } else pending = action;
 }
 function frame(now) {
  if (!active) return;
  if (phase === 'ready' && !paused && now >= readyStart + readyLength) { phase = 'play'; clock = lastStep = now; if (maze) direction = null; }
  else if (phase === 'play' && !paused && !waiting && !confirm.open) {
   const iv = interval();
   if (now - clock >= iv) {
    if (maze) { if (direction) { clock = now; move(direction); } }
    else if (!config.assist || held || board.projectile || board.launch) { clock = now; const a = pending || held || '.'; pending = null; move(a); }
   } else if (pending && config.assist && now - lastStep >= 120) { const a = pending; pending = null; clock = now; move(a); }
  }
  if (!calm || now - lastCalmDraw > 140 || phase === 'ready') { lastCalmDraw = now; draw(now); }
  request = requestAnimationFrame(frame);
 }

 /* ---------- controls ---------- */
 root.querySelectorAll('[data-move]').forEach(control => {
  const action = control.dataset.move;
  control.addEventListener('pointerdown', event => { event.preventDefault(); held = DIRS.includes(action) && !maze ? action : null; input(action); }, { signal });
  const release = () => { if (held === action) held = null; };
  control.addEventListener('pointerup', release, { signal }); control.addEventListener('pointerleave', release, { signal }); control.addEventListener('pointercancel', release, { signal });
  control.addEventListener('click', event => event.preventDefault(), { signal });
 });
 canvas.tabIndex = 0; canvas.style.touchAction = 'none';
 canvas.addEventListener('pointerdown', event => { swipeStart = [event.clientX, event.clientY]; canvas.setPointerCapture(event.pointerId); }, { signal });
 canvas.addEventListener('pointerup', event => {
  if (!swipeStart) return;
  const dx = event.clientX - swipeStart[0], dy = event.clientY - swipeStart[1]; swipeStart = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) >= 18) { input(Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 'w' : 'e' : dy < 0 ? 'n' : 's'); return; }
  if (game === 'ninja') {
   const rect = canvas.getBoundingClientRect(), x = Math.floor((event.clientX - rect.left) * width / rect.width), y = Math.floor((event.clientY - rect.top) * height / rect.height);
   const ddx = x - board.player[0], ddy = y - board.player[1];
   if (Math.abs(ddx) + Math.abs(ddy) > 1) input(Math.abs(ddx) >= Math.abs(ddy) ? (ddx < 0 ? 'w' : 'e') : (ddy < 0 ? 'n' : 's')); else input('x');
  } else if (cabinets[game].action && phase === 'play') input('x');
 }, { signal });
 canvas.addEventListener('pointercancel', () => { swipeStart = null; }, { signal });
 pause.addEventListener('click', () => setPause(!paused), { signal });
 const speedButton = root.querySelector('#arcade-speed'), soundButton = root.querySelector('#arcade-sound');
 const paintToggles = () => { if (speedButton) speedButton.textContent = SPEEDS[speed][0]; if (soundButton) { soundButton.textContent = soundOn() ? '🔊 Sound' : '🔇 Muted'; soundButton.setAttribute('aria-pressed', String(soundOn())); } };
 speedButton?.addEventListener('click', () => { const keys = Object.keys(SPEEDS); speed = keys[(keys.indexOf(speed) + 1) % keys.length]; put(SPEED_KEY, speed); paintToggles(); status.textContent = 'Speed: ' + SPEEDS[speed][0].replace(/^\S+\s/, '') + '.'; }, { signal });
 soundButton?.addEventListener('click', () => { put(SOUND_KEY, soundOn() ? 'off' : 'on'); paintToggles(); if (soundOn()) sfx.collect(); }, { signal });
 document.addEventListener('keydown', event => {
  if (!active || confirm.open || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input,select,textarea')) return;
  if (event.key.toLowerCase() === 'p') { event.preventDefault(); if (!event.repeat) setPause(!paused); return; }
  const action = keyboard[event.key] || keyboard[event.key.toLowerCase()];
  if (!action || (action === 'x' && event.target.closest('button,a'))) return;
  event.preventDefault();
  if (!event.repeat) { held = action === 'x' || maze ? null : action; input(action); }
 }, { signal });
 document.addEventListener('keyup', event => { if (held === (keyboard[event.key] || keyboard[event.key.toLowerCase()])) held = null; }, { signal });
 document.addEventListener('visibilitychange', () => { if (document.hidden && !paused) setPause(true); }, { signal });
 window.addEventListener('blur', () => { if (!paused) setPause(true); }, { signal });
 const resize = new ResizeObserver(() => draw());
 resize.observe(canvas.parentElement);
 window.addEventListener('resize', () => draw(), { signal });
 paintToggles(); describe(); draw();
 let request = requestAnimationFrame(frame);
 return () => { active = false; cancelAnimationFrame(request); abort.abort(); resize.disconnect(); if (confirm.open) confirm.close(); };
}
