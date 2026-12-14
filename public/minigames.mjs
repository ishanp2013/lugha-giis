// Five short vocabulary mini-games. Self-contained: no imports, no emojis.
// Pure helpers are exported for tests; mountGame() renders into a host element.

export const GAMES = [
 { kind: 'match', title: 'Match Pop', blurb: 'Tap an Arabic word, then its meaning. Pairs pop away!', minWords: 4 },
 { kind: 'memory', title: 'Memory Flip', blurb: 'Flip the cards and find each Arabic word with its meaning.', minWords: 4 },
 { kind: 'build', title: 'Sentence Builder', blurb: 'Tap the words into the right order to build the sentence.', minWords: 0 },
 { kind: 'listen', title: 'Listen Up', blurb: 'Listen to the word, then pick what it means.', minWords: 4 },
 { kind: 'speed', title: 'Speed Round', blurb: '45 seconds. How many can you get right? Build a combo!', minWords: 4 }
];

/* ---------- pure helpers ---------- */

const rnd = (random) => (typeof random === 'function' ? random : Math.random);

function shuffled(list, random) {
 const r = rnd(random);
 const a = list.slice();
 for (let i = a.length - 1; i > 0; i--) {
  const j = Math.min(i, Math.floor(r() * (i + 1)));
  [a[i], a[j]] = [a[j], a[i]];
 }
 return a;
}

// Keep only usable words with unique Arabic and unique English text.
function cleanWords(words) {
 const seenAr = new Set();
 const seenEn = new Set();
 const out = [];
 for (const w of Array.isArray(words) ? words : []) {
  const ar = String(w?.ar ?? '').trim();
  const en = String(w?.en ?? '').trim();
  if (!ar || !en) continue;
  const ek = en.toLowerCase();
  if (seenAr.has(ar) || seenEn.has(ek)) continue;
  seenAr.add(ar);
  seenEn.add(ek);
  out.push({ ar, en });
 }
 return out;
}

export function scoreToStars(score, total) {
 const s = Number(score);
 const t = Number(total);
 if (!(t > 0) || !(s > 0)) return 0;
 const ratio = s / t;
 if (ratio >= 0.85) return 3;
 if (ratio >= 0.65) return 2;
 if (ratio >= 0.35) return 1;
 return 0;
}

export function makeMatchRound(words, random, count = 5) {
 const pool = shuffled(cleanWords(words), random).slice(0, Math.max(1, count));
 const pairs = pool.map((w, i) => ({ id: i, ar: w.ar, en: w.en }));
 return {
  pairs,
  arabic: shuffled(pairs.map((p) => ({ id: p.id, text: p.ar })), random),
  english: shuffled(pairs.map((p) => ({ id: p.id, text: p.en })), random)
 };
}

export function makeMemoryDeck(words, random, pairCount = 6) {
 const pool = shuffled(cleanWords(words), random).slice(0, Math.max(1, pairCount));
 const cards = [];
 pool.forEach((w, i) => {
  cards.push({ id: `a${i}`, pairId: i, side: 'ar', text: w.ar });
  cards.push({ id: `e${i}`, pairId: i, side: 'en', text: w.en });
 });
 return shuffled(cards, random);
}

export function makeSentenceTiles(arLine, random) {
 const words = String(arLine ?? '').trim().split(/\s+/).filter(Boolean);
 const correct = words.map((text, i) => ({ id: i, text }));
 const same = (list) => list.every((t, i) => t.text === words[i]);
 let tiles = shuffled(correct, random);
 // Never hand back the solved order (unless it is impossible to differ).
 const canDiffer = new Set(words).size > 1;
 let tries = 0;
 while (canDiffer && words.length > 1 && same(tiles) && tries < 20) {
  tiles = shuffled(correct, random);
  tries++;
 }
 if (canDiffer && words.length > 1 && same(tiles)) {
  tiles = tiles.slice(1).concat(tiles[0]);
  if (same(tiles)) tiles = tiles.slice().reverse();
 }
 return { tokens: tiles, order: correct.map((t) => t.id), answer: words };
}

export function makeChoiceRound(words, target, random) {
 const all = cleanWords(words);
 const t = { ar: String(target?.ar ?? '').trim(), en: String(target?.en ?? '').trim() };
 const others = shuffled(
  all.filter((w) => w.ar !== t.ar && w.en.toLowerCase() !== t.en.toLowerCase()),
  random
 ).slice(0, 3);
 return { target: t, options: shuffled([t, ...others], random) };
}

/* ---------- DOM helpers ---------- */

const NS = 'http://www.w3.org/2000/svg';
const SPARK_COLORS = ['#fbbf24', '#34d399', '#60a5fa', '#f472b6', '#a78bfa'];

function h(tag, props = {}, ...kids) {
 const node = document.createElement(tag);
 for (const [k, v] of Object.entries(props || {})) {
  if (v === undefined || v === null || v === false) continue;
  if (k === 'class') node.className = v;
  else if (k === 'text') node.textContent = v;
  else if (k === 'style') node.style.cssText = v;
  else node.setAttribute(k, v === true ? '' : v);
 }
 for (const kid of kids.flat()) {
  if (kid === null || kid === undefined || kid === false) continue;
  node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
 }
 return node;
}

function ar(text, extra = '') {
 return h('span', { class: `mg-ar ${extra}`.trim(), lang: 'ar', dir: 'rtl', text });
}

function svg(paths, cls = 'mg-icon') {
 const s = document.createElementNS(NS, 'svg');
 s.setAttribute('viewBox', '0 0 24 24');
 s.setAttribute('class', cls);
 s.setAttribute('aria-hidden', 'true');
 s.setAttribute('focusable', 'false');
 s.innerHTML = paths;
 return s;
}

const ICONS = {
 speaker: '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 replay: '<path d="M12 5a7 7 0 1 1-6.6 4.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4 4v6h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
 bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor"/>',
 flip: '<path d="M7 7h10l-3-3M17 17H7l3 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 clock: '<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 8.5V13l3 2M9.5 2.5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
};
const icon = (name) => svg(ICONS[name]);

function starSvg(on) {
 return svg(
  `<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" ${on ? 'fill="#fbbf24" stroke="#f59e0b"' : 'fill="rgba(255,255,255,.55)" stroke="rgba(0,0,0,.18)"'} stroke-width="1.6" stroke-linejoin="round"/>`,
  `mg-star${on ? ' mg-star-on' : ''}`
 );
}

/* ---------- mountGame ---------- */

export function mountGame(host, opts = {}) {
 if (!host || typeof host.replaceChildren !== 'function') return () => {};
 const def = GAMES.find((g) => g.kind === opts.kind);
 const words = cleanWords(opts.words);
 const lines = (Array.isArray(opts.lines) ? opts.lines : [])
  .map((l) => ({ ar: String(l?.ar ?? '').trim(), en: String(l?.en ?? '').trim() }))
  .filter((l) => l.ar && l.en && l.ar.split(/\s+/).length >= 2);
 const random = typeof opts.random === 'function' ? opts.random : Math.random;
 const timers = new Set();
 const listeners = [];
 let destroyed = false;
 let doneCalled = false;
 let lastResult = null;
 let startedAt = Date.now();
 let cleanGame = null;

 const root = h('section', { class: `mg-root mg-${opts.kind || 'none'}`, 'data-kind': opts.kind || '', 'aria-label': def?.title || 'Mini game' });
 const body = h('div', { class: 'mg-body' });
 const statusEl = h('p', { class: 'mg-status', role: 'status', 'aria-live': 'polite' });
 root.append(body, statusEl);
 host.replaceChildren(root);

 const later = (fn, ms) => {
  const t = setTimeout(() => {
   timers.delete(t);
   if (!destroyed) fn();
  }, ms);
  timers.add(t);
  return t;
 };
 const listen = (target, type, fn, o) => {
  target.addEventListener(type, fn, o);
  listeners.push(() => target.removeEventListener(type, fn, o));
 };
 const say = (msg) => { statusEl.textContent = msg; };
 const safeSpeak = (text, lang = 'ar', force = true, slow = false) => {
  try { if (typeof opts.speak === 'function') opts.speak(text, lang, force, slow); } catch { /* audio is optional */ }
 };
 const safeStop = () => { try { if (typeof opts.stopAudio === 'function') opts.stopAudio(); } catch { /* ignore */ } };

 function burst(target, stage) {
  if (!target || !stage) return;
  const s = stage.getBoundingClientRect();
  const r = target.getBoundingClientRect();
  const cx = r.left - s.left + r.width / 2;
  const cy = r.top - s.top + r.height / 2;
  const wrap = h('span', { class: 'mg-burst', 'aria-hidden': 'true', style: `left:${cx}px;top:${cy}px` });
  for (let i = 0; i < 10; i++) {
   const a = (i / 10) * Math.PI * 2 + random() * 0.5;
   const d = 34 + random() * 26;
   wrap.append(h('i', { class: 'mg-spark', style: `--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${SPARK_COLORS[i % SPARK_COLORS.length]}` }));
  }
  stage.append(wrap);
  later(() => wrap.remove(), 800);
 }

 const shake = (node) => {
  if (!node) return;
  node.classList.remove('mg-shake');
  void node.offsetWidth;
  node.classList.add('mg-shake');
  later(() => node.classList.remove('mg-shake'), 500);
 };

 const ctx = { body, say, later, listen, burst, shake, safeSpeak, safeStop, random, words, lines, rounds: opts.rounds };

 function banner(title, chips) {
  return h('div', { class: 'mg-head' }, h('h2', { class: 'mg-title', text: title }), h('div', { class: 'mg-chips' }, chips));
 }
 ctx.banner = banner;

 function notEnough(msg) {
  body.replaceChildren(
   h('div', { class: 'mg-empty' },
    svg('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 9.5h.01M15 9.5h.01" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>', 'mg-icon mg-icon-big'),
    h('h2', { text: def?.title || 'Mini game' }),
    h('p', { text: msg })
   )
  );
 }

 function finish(result) {
  if (destroyed) return;
  safeStop();
  const seconds = Math.max(0, Math.round((Date.now() - startedAt) / 1000));
  const total = Math.max(0, result.total | 0);
  const score = Math.max(0, Math.min(total || Infinity, result.score | 0));
  const stars = result.stars !== undefined ? Math.max(0, Math.min(3, result.stars | 0)) : scoreToStars(score, total);
  lastResult = { kind: opts.kind, score, total, stars, seconds };
  if (cleanGame) { cleanGame(); cleanGame = null; }
  const starRow = h('div', { class: 'mg-stars', role: 'img', 'aria-label': `${stars} out of 3 stars` });
  for (let i = 0; i < 3; i++) {
   const s = h('span', { class: 'mg-star-wrap', style: `--i:${i}` }, starSvg(i < stars));
   starRow.append(s);
  }
  const msg = ['Good try! Let us play again.', 'Nice work!', 'Great job!', 'Amazing! Perfect play!'][stars];
  const again = h('button', { type: 'button', class: 'mg-btn mg-btn-primary', text: 'Play again' });
  const done = h('button', { type: 'button', class: 'mg-btn mg-btn-ghost', text: 'Done' });
  body.replaceChildren(
   h('div', { class: 'mg-end' },
    h('h2', { class: 'mg-end-title', text: msg }),
    starRow,
    h('p', { class: 'mg-end-score' }, h('strong', { text: `${score} / ${total}` }), opts.kind === 'speed' ? ' correct answers' : opts.kind === 'memory' ? ' pairs found' : ' right'),
    h('p', { class: 'mg-end-time', text: `${seconds} seconds` }),
    h('div', { class: 'mg-actions' }, again, done)
   )
  );
  say(`Finished. ${score} out of ${total}. ${stars} of 3 stars.`);
  again.addEventListener('click', () => run());
  done.addEventListener('click', () => {
   if (doneCalled) return;
   doneCalled = true;
   done.disabled = true;
   if (typeof opts.onDone === 'function') opts.onDone({ ...lastResult });
  });
  again.focus({ preventScroll: true });
 }
 ctx.finish = finish;

 function run() {
  if (destroyed) return;
  for (const t of timers) clearTimeout(t);
  timers.clear();
  if (cleanGame) { cleanGame(); cleanGame = null; }
  safeStop();
  say('');
  startedAt = Date.now();
  const need = def?.minWords ?? 4;
  if (!def) return notEnough('This game is not available.');
  if (need && words.length < need) return notEnough(`This game needs at least ${need} different words. Learn a few more and come back!`);
  if (opts.kind === 'build' && !lines.length) return notEnough('There are no sentences in this lesson yet. Try another game!');
  const starter = GAMES_IMPL[opts.kind];
  cleanGame = starter(ctx) || null;
 }

 run();

 return function cleanup() {
  if (destroyed) return;
  destroyed = true;
  for (const t of timers) clearTimeout(t);
  timers.clear();
  if (cleanGame) { try { cleanGame(); } catch { /* ignore */ } cleanGame = null; }
  listeners.forEach((off) => off());
  listeners.length = 0;
  safeStop();
  if (root.parentNode === host) root.remove();
 };
}

/* ---------- game implementations ---------- */

function chip(label, value, extra = '') {
 const v = h('b', { text: String(value) });
 const c = h('span', { class: `mg-chip ${extra}`.trim() }, label ? `${label} ` : '', v);
 c.valueEl = v;
 return c;
}

function matchGame(ctx) {
 const count = Math.max(2, Math.min(ctx.rounds || 5, 6));
 const round = makeMatchRound(ctx.words, ctx.random, count);
 const total = round.pairs.length;
 let matched = 0;
 let mistakes = 0;
 let sel = null;
 const left = chip('Pairs', `0/${total}`);
 const miss = chip('Oops', 0);
 const stage = h('div', { class: 'mg-stage' });
 const colAr = h('div', { class: 'mg-col', role: 'group', 'aria-label': 'Arabic words' });
 const colEn = h('div', { class: 'mg-col', role: 'group', 'aria-label': 'English meanings' });
 const mk = (t, side) => {
  const b = h('button', { type: 'button', class: `mg-tile mg-tile-${side}`, 'aria-pressed': 'false', 'data-id': t.id, 'data-side': side });
  b.append(side === 'ar' ? ar(t.text) : h('span', { class: 'mg-en', text: t.text }));
  return b;
 };
 round.arabic.forEach((t) => colAr.append(mk(t, 'ar')));
 round.english.forEach((t) => colEn.append(mk(t, 'en')));
 stage.append(colAr, colEn);
 ctx.body.replaceChildren(ctx.banner('Match Pop', [left, miss]), h('p', { class: 'mg-hint', text: 'Tap an Arabic word, then the English meaning.' }), stage);
 const setSel = (b) => {
  if (sel) { sel.classList.remove('mg-selected'); sel.setAttribute('aria-pressed', 'false'); }
  sel = b;
  if (b) { b.classList.add('mg-selected'); b.setAttribute('aria-pressed', 'true'); }
 };
 ctx.listen(stage, 'click', (e) => {
  const b = e.target.closest('.mg-tile');
  if (!b || b.disabled || b.classList.contains('mg-gone')) return;
  const side = b.dataset.side;
  if (side === 'ar') ctx.safeSpeak(b.textContent, 'ar', true, false);
  if (!sel || sel === b) { setSel(sel === b ? null : b); return; }
  if (sel.dataset.side === side) { setSel(b); return; }
  const a = sel;
  setSel(null);
  if (a.dataset.id === b.dataset.id) {
   matched++;
   left.valueEl.textContent = `${matched}/${total}`;
   [a, b].forEach((n) => { n.classList.add('mg-good'); n.disabled = true; ctx.burst(n, stage); });
   ctx.say('Correct! A pair popped.');
   ctx.later(() => [a, b].forEach((n) => n.classList.add('mg-gone')), 350);
   if (matched === total) ctx.later(() => ctx.finish({ score: Math.max(0, total - mistakes), total }), 1000);
  } else {
   mistakes++;
   miss.valueEl.textContent = mistakes;
   [a, b].forEach((n) => ctx.shake(n));
   ctx.say('Not quite. Try another pair.');
  }
 });
}

function memoryGame(ctx) {
 const pairs = Math.max(2, Math.min(ctx.rounds || 6, 6));
 const deck = makeMemoryDeck(ctx.words, ctx.random, pairs);
 const total = deck.length / 2;
 let moves = 0;
 let found = 0;
 let open = [];
 let locked = false;
 const movesChip = chip('Moves', 0);
 const pairsChip = chip('Pairs', `0/${total}`);
 const grid = h('div', { class: 'mg-stage mg-grid' });
 const cards = deck.map((c, i) => {
  const face = c.side === 'ar' ? ar(c.text) : h('span', { class: 'mg-en', text: c.text });
  const b = h('button', { type: 'button', class: 'mg-card', 'aria-label': `Card ${i + 1}, face down`, 'data-i': i });
  b.append(h('span', { class: 'mg-card-in' }, h('span', { class: 'mg-card-back' }, icon('flip')), h('span', { class: 'mg-card-front' }, face)));
  b.card = c;
  return b;
 });
 cards.forEach((b) => grid.append(b));
 ctx.body.replaceChildren(ctx.banner('Memory Flip', [pairsChip, movesChip]), h('p', { class: 'mg-hint', text: 'Find each Arabic word and its English meaning.' }), grid);
 const label = (b, up) => {
  const i = Number(b.dataset.i) + 1;
  b.setAttribute('aria-label', up ? `Card ${i}, ${b.card.side === 'ar' ? 'Arabic' : 'English'}: ${b.card.text}` : `Card ${i}, face down`);
 };
 ctx.listen(grid, 'click', (e) => {
  const b = e.target.closest('.mg-card');
  if (!b || locked || b.classList.contains('mg-up') || b.classList.contains('mg-found')) return;
  b.classList.add('mg-up');
  label(b, true);
  if (b.card.side === 'ar') ctx.safeSpeak(b.card.text, 'ar', true, false);
  open.push(b);
  if (open.length < 2) return;
  moves++;
  movesChip.valueEl.textContent = moves;
  const [x, y] = open;
  open = [];
  if (x.card.pairId === y.card.pairId) {
   found++;
   pairsChip.valueEl.textContent = `${found}/${total}`;
   [x, y].forEach((n) => { n.classList.add('mg-found', 'mg-good'); ctx.burst(n, grid); });
   ctx.say('A match!');
   if (found === total) {
    const eff = total / moves;
    const stars = eff >= 0.6 ? 3 : eff >= 0.4 ? 2 : 1;
    ctx.later(() => ctx.finish({ score: total, total, stars }), 1000);
   }
  } else {
   locked = true;
   ctx.say('Not a pair. Remember where they are.');
   ctx.later(() => {
    [x, y].forEach((n) => { n.classList.remove('mg-up'); label(n, false); });
    locked = false;
   }, 1000);
   [x, y].forEach((n) => ctx.shake(n));
  }
 });
}

function buildGame(ctx) {
 const n = Math.max(1, Math.min(ctx.rounds || 5, ctx.lines.length));
 const picked = (function () {
  const a = ctx.lines.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
 })();
 let idx = 0;
 let score = 0;
 let wrong = 0;
 let busy = false;
 const prog = chip('Sentence', `1/${n}`);
 const stage = h('div', { class: 'mg-stage' });
 ctx.body.replaceChildren(ctx.banner('Sentence Builder', [prog]), stage);

 function show() {
  busy = false;
  wrong = 0;
  const line = picked[idx];
  const t = makeSentenceTiles(line.ar, ctx.random);
  prog.valueEl.textContent = `${idx + 1}/${n}`;
  const answer = h('div', { class: 'mg-answer', dir: 'rtl', lang: 'ar', role: 'group', 'aria-label': 'Your sentence' });
  const pool = h('div', { class: 'mg-pool', dir: 'rtl', lang: 'ar', role: 'group', 'aria-label': 'Word choices' });
  const next = h('button', { type: 'button', class: 'mg-btn mg-btn-primary', hidden: true, text: idx + 1 === n ? 'Finish' : 'Next sentence' });
  const hear = h('button', { type: 'button', class: 'mg-btn mg-btn-ghost mg-btn-icon', 'aria-label': 'Hear the sentence', hidden: true }, icon('speaker'));
  const tiles = t.tokens.map((tok) => {
   const b = h('button', { type: 'button', class: 'mg-word', 'data-id': tok.id }, ar(tok.text));
   b.tok = tok;
   return b;
  });
  tiles.forEach((b) => pool.append(b));
  stage.replaceChildren(
   h('p', { class: 'mg-prompt-en', text: line.en }),
   answer,
   pool,
   h('div', { class: 'mg-actions' }, hear, next)
  );
  const reset = () => { tiles.forEach((b) => { b.disabled = false; pool.append(b); }); };
  const check = () => {
   const got = [...answer.children].map((b) => b.tok.text);
   const ok = got.join(' ') === t.answer.join(' ');
   busy = true;
   if (ok) {
    if (wrong <= 1) score++;
    answer.classList.add('mg-good');
    tiles.forEach((b) => { b.disabled = true; });
    ctx.burst(answer, stage);
    ctx.say('Perfect sentence!');
    ctx.safeSpeak(line.ar, 'ar', true, false);
    next.hidden = false;
    hear.hidden = false;
    next.focus();
   } else {
    wrong++;
    ctx.shake(answer);
    if (wrong >= 3) {
     tiles.forEach((b) => { b.disabled = true; });
     const byText = t.answer.map((txt) => tiles.find((b) => b.tok.text === txt && b.parentNode !== answer) || tiles.find((b) => b.tok.text === txt));
     answer.replaceChildren(...new Set(byText));
     ctx.say('Here is the sentence. Read it, then try the next one.');
     ctx.safeSpeak(line.ar, 'ar', true, false);
     next.hidden = false;
     hear.hidden = false;
     next.focus();
    } else {
     ctx.say('Almost! The words go back. Try again.');
     ctx.later(() => { reset(); busy = false; }, 800);
    }
   }
  };
  ctx.listen(stage, 'click', onClick);
  function onClick(e) {
   const b = e.target.closest('.mg-word');
   if (!b || busy || b.disabled || !stage.contains(b)) return;
   if (b.parentNode === pool) answer.append(b); else pool.append(b);
   b.classList.remove('mg-pop');
   void b.offsetWidth;
   b.classList.add('mg-pop');
   b.focus({ preventScroll: true });
   ctx.say(`${answer.children.length} of ${tiles.length} words placed.`);
   if (answer.children.length === tiles.length) check();
  }
  hear.addEventListener('click', () => ctx.safeSpeak(line.ar, 'ar', true, true));
  next.addEventListener('click', () => {
   stage.removeEventListener('click', onClick);
   idx++;
   if (idx >= n) ctx.finish({ score, total: n });
   else show();
  });
  ctx.say(`Sentence ${idx + 1} of ${n}.`);
 }
 show();
}

function listenGame(ctx) {
 const total = Math.max(1, ctx.rounds || 8);
 const order = [];
 while (order.length < total) order.push(...shuffled(ctx.words, ctx.random));
 const targets = order.slice(0, total);
 let i = 0;
 let score = 0;
 let missed = false;
 let locked = false;
 const prog = chip('Round', `1/${total}`);
 const sc = chip('Right', 0);
 const stage = h('div', { class: 'mg-stage' });
 ctx.body.replaceChildren(ctx.banner('Listen Up', [prog, sc]), stage);

 function show() {
  locked = false;
  missed = false;
  const r = makeChoiceRound(ctx.words, targets[i], ctx.random);
  prog.valueEl.textContent = `${i + 1}/${total}`;
  const replay = h('button', { type: 'button', class: 'mg-replay', 'aria-label': 'Play the word again' }, icon('speaker'), h('span', { text: 'Play again' }));
  const opts = h('div', { class: 'mg-options', role: 'group', 'aria-label': 'What does it mean?' });
  r.options.forEach((o) => {
   const b = h('button', { type: 'button', class: 'mg-opt', 'data-ar': o.ar }, h('span', { class: 'mg-en', text: o.en }));
   opts.append(b);
  });
  stage.replaceChildren(h('p', { class: 'mg-hint', text: 'Listen, then pick the meaning.' }), replay, opts);
  const play = () => ctx.safeSpeak(r.target.ar, 'ar', true, false);
  replay.addEventListener('click', play);
  opts.addEventListener('click', (e) => {
   const b = e.target.closest('.mg-opt');
   if (!b || locked || b.getAttribute('aria-disabled') === 'true') return;
   if (b.dataset.ar === r.target.ar) {
    locked = true;
    b.classList.add('mg-good');
    ctx.burst(b, stage);
    if (!missed) { score++; sc.valueEl.textContent = score; }
    ctx.say(`Correct! ${r.target.en}.`);
    ctx.later(() => { i++; if (i >= total) ctx.finish({ score, total }); else show(); }, 1100);
   } else {
    missed = true;
    b.setAttribute('aria-disabled', 'true');
    b.classList.add('mg-miss');
    ctx.shake(b);
    ctx.say('Not that one. Listen again and try another.');
   }
  });
  ctx.say(`Round ${i + 1} of ${total}.`);
  ctx.later(play, 250);
  replay.focus({ preventScroll: true });
 }
 show();
}

function speedGame(ctx) {
 const SECONDS = 45;
 const GOAL = 15;
 let correct = 0;
 let combo = 0;
 let best = 0;
 let timerId = null;
 let endAt = 0;
 let over = false;
 let locked = false;
 const timeChip = chip("", `${SECONDS}s`, 'mg-chip-time');
 const scoreChip = chip('Right', 0);
 const comboChip = chip('Combo', 'x0', 'mg-chip-combo');
 const stage = h('div', { class: 'mg-stage' });
 const bar = h('div', { class: 'mg-timebar', 'aria-hidden': 'true' }, h('i'));
 const start = h('button', { type: 'button', class: 'mg-btn mg-btn-primary mg-btn-big', text: 'Start' });
 ctx.body.replaceChildren(
  ctx.banner('Speed Round', [timeChip, scoreChip, comboChip]),
  bar,
  stage
 );
 stage.append(h('div', { class: 'mg-ready' }, h('p', { class: 'mg-hint', text: `${SECONDS} seconds. Pick the meaning as fast as you can. Keep a streak for a combo!` }), start));
 const fill = bar.firstChild;
 const stop = () => { if (timerId) { clearInterval(timerId); timerId = null; } };

 function tick() {
  const left = Math.max(0, endAt - Date.now());
  const secs = Math.ceil(left / 1000);
  timeChip.valueEl.textContent = `${secs}s`;
  fill.style.width = `${(left / (SECONDS * 1000)) * 100}%`;
  bar.classList.toggle('mg-low', secs <= 10);
  if (secs === 10) ctx.say('Ten seconds left!');
  if (left <= 0) end();
 }
 function end() {
  if (over) return;
  over = true;
  stop();
  ctx.say("Time's up!");
  ctx.later(() => ctx.finish({ score: correct, total: GOAL, stars: Math.max(scoreToStars(correct, GOAL), correct >= 3 ? 1 : 0) }), 500);
 }
 function ask() {
  locked = false;
  const target = ctx.words[Math.floor(ctx.random() * ctx.words.length)];
  const r = makeChoiceRound(ctx.words, target, ctx.random);
  const opts = h('div', { class: 'mg-options', role: 'group', 'aria-label': 'Pick the meaning' });
  r.options.forEach((o) => opts.append(h('button', { type: 'button', class: 'mg-opt', 'data-ar': o.ar }, h('span', { class: 'mg-en', text: o.en }))));
  stage.replaceChildren(h('div', { class: 'mg-bigword' }, ar(r.target.ar, 'mg-ar-xl')), opts);
  opts.addEventListener('click', (e) => {
   const b = e.target.closest('.mg-opt');
   if (!b || locked || over) return;
   locked = true;
   if (b.dataset.ar === r.target.ar) {
    correct++;
    combo++;
    best = Math.max(best, combo);
    scoreChip.valueEl.textContent = correct;
    comboChip.valueEl.textContent = `x${combo}`;
    comboChip.classList.toggle('mg-hot', combo >= 3);
    b.classList.add('mg-good');
    ctx.burst(b, stage);
    ctx.say(combo >= 3 ? `Combo ${combo}!` : 'Correct!');
    ctx.later(ask, 380);
   } else {
    combo = 0;
    comboChip.valueEl.textContent = 'x0';
    comboChip.classList.remove('mg-hot');
    b.classList.add('mg-miss');
    ctx.shake(b);
    ctx.say(`That one means ${r.options.find((o) => o.ar === r.target.ar).en}.`);
    const right = [...opts.children].find((n) => n.dataset.ar === r.target.ar);
    if (right) right.classList.add('mg-reveal');
    ctx.later(ask, 900);
   }
  });
  opts.firstChild?.focus({ preventScroll: true });
 }
 start.addEventListener('click', () => {
  endAt = Date.now() + SECONDS * 1000;
  timerId = setInterval(tick, 100);
  ask();
 });
 start.focus({ preventScroll: true });
 return stop;
}

const GAMES_IMPL = { match: matchGame, memory: memoryGame, build: buildGame, listen: listenGame, speed: speedGame };
