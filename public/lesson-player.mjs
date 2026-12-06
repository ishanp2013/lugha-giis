/* LUGHA lesson player — a Duolingo-style, test-like lesson flow.
   - Two speaking characters: Noor the fox (guide, cheers you on) and Layla the owl (teacher, explains mistakes).
   - Teach cards, listen, translate, match and word-bank exercises, a progress bar and a feedback sheet.
   - Mistakes are never punished: no hearts or energy, unlimited retries. Wrong answers get an explanation.
   - The "checkpoint" questions come from the server (same attempt/answer API as before), so XP, streaks and mastery still count. */

import { jamal, saqr, hudhud, PERSONA, FACTS } from './cast.mjs';

const rand = n => Math.floor(Math.random() * n);
const shuffle = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = rand(i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const strip = value => String(value).normalize('NFC').replace(/[ً-ٰٟ]/g, '');
const PRAISE = ['Great job!', 'Yes! You got it!', 'Perfect!', 'Nice one!', 'Brilliant!', 'You’re on fire!', 'Well done!'];
const COMFORT = ['No worries, let’s learn this one.', 'Almost! Here’s the trick.', 'That’s okay, mistakes help us learn.', 'Good try! Let me explain.'];
const pick = list => list[rand(list.length)];
const VOICE_KEY = 'lugha-character-voice';
const char = (who, mood = 'idle', size = 112) => ({ noor, owl: layla, camel: jamal, falcon: saqr, hoopoe: hudhud }[who] || noor)(mood, size);

/* ---------------- characters ---------------- */
export function noor(mood = 'idle', size = 120) {
 return `<svg class="char noor" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Noor the desert fox">
  <g class="tail"><path d="M92 96c20-2 28-22 20-38-4 11-10 16-24 18z" fill="#ee8f33"/><path d="M106 64c3 7 3 12 0 17-5-2-9-5-11-10z" fill="#fff8ec"/></g>
  <path d="M26 112c0-14 14-22 34-22s34 8 34 22z" fill="#f7a345"/>
  <path d="M34 92c12 9 40 9 52 0l5 11c-16 11-46 11-62 0z" fill="#6a4cdf"/><path d="M60 98l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z" fill="#fdb913"/>
  <path d="M30 50 8 4l42 22z" fill="#f7a345"/><path d="M31 41 17 13l24 14z" fill="#ffb3b3"/>
  <path d="M90 50l22-46-42 22z" fill="#f7a345"/><path d="M89 41l14-28-24 14z" fill="#ffb3b3"/>
  <path d="M22 62c0-22 17-36 38-36s38 14 38 36c0 19-17 31-38 31S22 81 22 62z" fill="#f7a345"/>
  <path d="M32 68c5 12 15 20 28 20s23-8 28-20c-3 16-14 25-28 25S35 84 32 68z" fill="#fff6e6"/>
  <g class="eyes eyes-normal"><ellipse cx="44" cy="60" rx="5.2" ry="6.8" fill="#2b2140"/><ellipse cx="76" cy="60" rx="5.2" ry="6.8" fill="#2b2140"/><circle cx="46" cy="57.5" r="1.9" fill="#fff"/><circle cx="78" cy="57.5" r="1.9" fill="#fff"/></g>
  <g class="eyes eyes-happy"><path d="M38 63q6-10 12 0M70 63q6-10 12 0" fill="none" stroke="#2b2140" stroke-width="3.6" stroke-linecap="round"/></g>
  <g class="eyes eyes-sad"><ellipse cx="44" cy="62" rx="5" ry="6.4" fill="#2b2140"/><ellipse cx="76" cy="62" rx="5" ry="6.4" fill="#2b2140"/><circle cx="46" cy="59.5" r="1.8" fill="#fff"/><circle cx="78" cy="59.5" r="1.8" fill="#fff"/><path d="M36 54l14-5M84 54l-14-5" stroke="#2b2140" stroke-width="2.6" stroke-linecap="round"/></g>
  <ellipse cx="60" cy="73" rx="5.4" ry="3.8" fill="#2b2140"/>
  <path class="mouth mouth-smile" d="M51 80q9 8 18 0" fill="none" stroke="#2b2140" stroke-width="2.8" stroke-linecap="round"/>
  <path class="mouth mouth-frown" d="M52 85q8-6 16 0" fill="none" stroke="#2b2140" stroke-width="2.8" stroke-linecap="round"/>
  <g class="mouth mouth-open"><ellipse cx="60" cy="83" rx="7" ry="6" fill="#7b2d2d"/><ellipse cx="60" cy="86" rx="4" ry="2.4" fill="#f27b7b"/></g>
  <circle cx="34" cy="74" r="5" fill="#ff9d9d" opacity=".45"/><circle cx="86" cy="74" r="5" fill="#ff9d9d" opacity=".45"/>
 </svg>`;
}
export function layla(mood = 'idle', size = 120) {
 return `<svg class="char owl" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Layla the owl">
  <path d="M28 44 22 14l28 18z" fill="#003f80"/><path d="M92 44l6-30-28 18z" fill="#003f80"/>
  <ellipse cx="60" cy="74" rx="40" ry="40" fill="#0054a6"/>
  <ellipse cx="60" cy="86" rx="25" ry="27" fill="#cce0f5"/>
  <path d="M46 84q4 4 8 0M58 90q4 4 8 0M50 98q4 4 8 0" fill="none" stroke="#99c2eb" stroke-width="2.4" stroke-linecap="round"/>
  <path class="wing wing-l" d="M20 72c-6 14-2 28 8 34 2-14 2-26-2-36z" fill="#003f80"/><path class="wing wing-r" d="M100 72c6 14 2 28-8 34-2-14-2-26 2-36z" fill="#003f80"/>
  <circle cx="43" cy="54" r="16" fill="#fff"/><circle cx="77" cy="54" r="16" fill="#fff"/>
  <g class="eyes eyes-normal"><circle cx="45" cy="55" r="7.2" fill="#2b2140"/><circle cx="75" cy="55" r="7.2" fill="#2b2140"/><circle cx="47.6" cy="52.4" r="2.3" fill="#fff"/><circle cx="77.6" cy="52.4" r="2.3" fill="#fff"/></g>
  <g class="eyes eyes-happy"><path d="M35 58q8-12 16 0M69 58q8-12 16 0" fill="none" stroke="#2b2140" stroke-width="3.8" stroke-linecap="round"/></g>
  <g class="eyes eyes-sad"><circle cx="45" cy="57" r="6.6" fill="#2b2140"/><circle cx="75" cy="57" r="6.6" fill="#2b2140"/><circle cx="47" cy="54.6" r="2.1" fill="#fff"/><circle cx="77" cy="54.6" r="2.1" fill="#fff"/><path d="M29 46l16-7M91 46l-16-7" stroke="#2b2140" stroke-width="2.8" stroke-linecap="round"/></g>
  <circle cx="43" cy="54" r="18" fill="none" stroke="#fdb913" stroke-width="3"/><circle cx="77" cy="54" r="18" fill="none" stroke="#fdb913" stroke-width="3"/><path d="M52 52q8-4 16 0" fill="none" stroke="#fdb913" stroke-width="3"/>
  <path class="beak beak-top" d="M52 66h16l-8 12z" fill="#fdb913"/><path class="beak beak-bot" d="M54 76h12l-6 8z" fill="#f59e0b"/>
  <path d="M26 26 60 10l34 16-34 16z" fill="#1f2937"/><path d="M94 26v16" stroke="#fdb913" stroke-width="2.4"/><circle cx="94" cy="44" r="3.2" fill="#fdb913"/>
  <path d="M46 112l-4 6M52 112l-2 6M68 112l2 6M74 112l4 6" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
 </svg>`;
}

/* ---------------- player ---------------- */
export function mountLessonPlayer(root, ctx) {
 const { lesson, pool, api, speak, stopAudio, feedback, escape, onExit, onFinish, difficulty } = ctx;
 // grade-based difficulty: how much practice each word gets, how many pairs to match, how long sentences can be
 const tier = ctx.tier || { lesson: { matchSize: 4, bankMax: 5, practice: 1 } };
 let muted = false;
 try { muted = localStorage.getItem(VOICE_KEY) === 'off'; } catch { /* storage is optional */ }
 let alive = true, sv = null, steps = [], i = 0, total = 0, doneCount = 0, mistakes = 0, checks = 0, combo = 0, bestCombo = 0, startXp = ctx.xp || 0;
 let selected = null, locked = false, bank = [], matchState = null, taught = new Set(), speakToken = 0, who = 'noor', giggleAt = 0;
 const facts = shuffle(FACTS);
 const lessonItems = lesson.items;
 const isLetterLesson = lesson.world === 0;
 const lessonName = escape(lesson.title);

 root.innerHTML = `<div class="lp" data-phase="loading">
  <header class="lp-top"><button type="button" class="lp-x" data-lp="quit" aria-label="Quit lesson">✕</button><div class="lp-bar" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><div class="lp-combo" hidden></div><button type="button" class="lp-mute" data-lp="mute" aria-pressed="${muted}" aria-label="Toggle character voices"></button></header>
  <section class="lp-stage" aria-live="polite"></section>
  <div class="lp-foot"></div>
  <div class="lp-modal" hidden></div>
 </div>`;
 const $ = s => root.querySelector(s);
 const stage = $('.lp-stage'), foot = $('.lp-foot'), bar = $('.lp-bar'), app = $('.lp');

 const setMute = () => { const b = $('.lp-mute'); b.textContent = muted ? '🔇' : '🔊'; b.setAttribute('aria-pressed', String(muted)); b.title = muted ? 'Character voices off' : 'Character voices on'; };
 setMute();
 const updateBar = () => { const pct = Math.min(100, Math.round(100 * doneCount / Math.max(1, total))); bar.firstElementChild.style.width = pct + '%'; bar.setAttribute('aria-valuenow', String(pct)); };

 /* ----- speaking: English lines in the character's voice, then Arabic ----- */
 function say(lines, speaker = who) {
  const token = ++speakToken;
  stopAudio();
  if (muted) return;
  const persona = PERSONA[speaker] || PERSONA.noor, pitch = persona.pitch, voice = persona.voice;
  const queue = lines.filter(Boolean);
  const next = () => {
   if (!alive || token !== speakToken || !queue.length) return;
   const [text, lang, slow] = queue.shift();
   speak(text, lang || 'en', true, Boolean(slow), () => setTimeout(next, 120), lang === 'ar' ? 1 : pitch, voice);
  };
  next();
 }
 const words = (text, step = 45) => escape(text).split(' ').map((w, k) => `<span style="animation-delay:${k * step}ms">${w}</span>`).join(' ');
 const bubble = (host, text, extra = '') => `<div class="lp-char lp-${host}" data-who="${host}" title="Tap me!">${char(host, 'idle', 112)}<div class="lp-bubble"><p>${words(text)}</p>${extra}</div></div>`;
 const setMood = (mood) => { stage.querySelector('.char')?.setAttribute('data-mood', mood); };

 /* ----- building the lesson ----- */
 const options = (item, mode) => {
  const key = mode === 'meaning' ? 'en' : 'ar';
  const near = lessonItems.filter(x => x.id !== item.id && x[key] !== item[key]);
  const far = pool.filter(x => x.id !== item.id && x[key] !== item[key] && !near.includes(x));
  const distractors = [...new Set([...shuffle(near), ...shuffle(far)].map(x => x[key]))].slice(0, 3);
  return shuffle([item[key], ...distractors]);
 };
 const multiWord = item => { const n = strip(item.ar).trim().split(/\s+/).length; return n >= 2 && n <= tier.lesson.bankMax; };
 function build() {
  const out = [];
  let factIndex = 0;
  lessonItems.forEach((item, k) => {
   out.push({ kind: 'teach', item, k });
   if (tier.lesson.practice >= 2) {
    // Champion and Master: every word is heard and translated before the checkpoint
    out.push({ kind: 'choice', mode: 'listen', item }, { kind: 'choice', mode: 'reverse', item });
   } else if (k >= 1) out.push(k % 2 ? { kind: 'choice', mode: 'listen', item } : { kind: 'choice', mode: 'reverse', item });
   if (multiWord(item)) out.push({ kind: 'bank', item });
   if (k >= 2 && k % 3 === 2) out.push({ kind: 'match', items: lessonItems.slice(Math.max(0, k - 3), k + 1).slice(-tier.lesson.matchSize) });
   out.push({ kind: 'server', item });
   // a fun fact between words (never after the last checkpoint)
   if (k % 2 === 1 && k < lessonItems.length - 1) { out.push({ kind: 'fact', fact: facts[factIndex % facts.length], who: ['hoopoe', 'camel', 'falcon'][factIndex % 3] }); factIndex++; }
  });
  return out;
 }

 /* ----- explanations for wrong / "I don't know" answers ----- */
 function explain(item, mode, chosen) {
  const base = isLetterLesson ? `${item.ar} is the letter “${item.en}”. It sounds like “${item.say}”.` : `${item.ar} (${item.say}) means “${item.en}”.`;
  let extra = '';
  if (chosen) {
   const other = pool.find(p => (mode === 'meaning' ? p.en === chosen : p.ar === chosen));
   if (other && other.id !== item.id) extra = mode === 'meaning' ? ` “${chosen}” is a different one: ${other.ar} (${other.say}).` : ` ${chosen} is ${isLetterLesson ? 'the letter' : 'the word for'} “${other.en}” (${other.say}).`;
  }
  const tips = isLetterLesson
   ? ['Trace the shape in the air while you say its name.', 'Say the name out loud three times.', 'Look at where the dots are. They help tell letters apart.']
   : ['Say it out loud three times. Your mouth helps your memory!', 'Link it to a picture in your head.', 'Use it in a sentence today.'];
  return { text: base + extra, tip: pick(tips) };
 }

 /* ----- rendering a step ----- */
 function serverQuestion() { return sv?.next; }
 function render() {
  if (!alive) return;
  selected = null; locked = false; bank = [];
  app.dataset.phase = 'play';
  const step = steps[i];
  if (!step) return;
  stage.className = 'lp-stage';
  void stage.offsetWidth; stage.className = 'lp-stage lp-enter';
  if (step.kind === 'teach') return renderTeach(step);
  if (step.kind === 'fact') return renderFact(step);
  if (step.kind === 'match') return renderMatch(step);
  if (step.kind === 'bank') return renderBank(step);
  return renderChoice(step);
 }
 const speakerBtn = (text, label = 'Listen') => `<button type="button" class="lp-sound" data-lp="hear" data-text="${escape(encodeURIComponent(text))}" aria-label="${label}">🔊</button><button type="button" class="lp-sound slow" data-lp="hearslow" data-text="${escape(encodeURIComponent(text))}" aria-label="${label} slowly">🐢</button>`;

 function renderTeach({ item, k }) {
  taught.add(item.id);
  who = k % 4 === 1 ? 'hoopoe' : k % 4 === 3 ? 'camel' : 'noor';
  const line = isLetterLesson ? `This letter is ${item.en}. Say it with me!` : `New word! ${item.say} means ${item.en}.`;
  stage.innerHTML = `${bubble(who, line)}
   <div class="lp-card teach"><span class="lp-tag">${isLetterLesson ? 'New letter' : 'New word'}</span>
    <bdi class="ar lp-ar" lang="ar" dir="rtl">${escape(item.ar)}</bdi>
    <div class="lp-say">${escape(item.say)}</div><div class="lp-en">${escape(item.en)}</div>
    <div class="lp-sounds">${speakerBtn(item.ar)}</div></div>`;
  foot.innerHTML = `<button type="button" class="lp-btn primary" data-lp="next">Continue</button>`;
  setMood('happy');
  say([[line.replace(/ say it with me!/i, ''), 'en'], [item.ar, 'ar']]);
 }

 function renderFact(step) {
  who = step.who;
  const lead = 'Did you know?';
  stage.innerHTML = `${bubble(who, lead)}<div class="lp-card fact"><span class="lp-tag">Fun fact</span><div class="lp-fact-ico" aria-hidden="true">💡</div><p class="lp-fact">${escape(step.fact)}</p></div>`;
  foot.innerHTML = `<button type="button" class="lp-btn primary" data-lp="next">Wow!</button>`;
  setMood('happy');
  say([[lead, 'en'], [step.fact.replace(/[“”]/g, '').replace(/[\u0600-\u06FF]+/g, ''), 'en']]);
 }

 function renderChoice(step) {
  const isServer = step.kind === 'server';
  const q = isServer ? serverQuestion() : null;
  // the server decides which word the checkpoint asks about
  if (q?.item) step.item = lessonItems.find(x => x.id === q.item) || pool.find(x => x.id === q.item) || step.item;
  const { item } = step;
  step.view = step.view || (isServer ? { mode: 'meaning', opts: q.options } : { mode: step.mode === 'listen' ? 'listen' : 'reverse', opts: options(item, 'ar') });
  if (isServer) step.view.opts = shuffle(q.options);
  const view = step.view, mode = view.mode;
  const prompt = mode === 'meaning' ? 'What does this mean?' : mode === 'listen' ? 'Tap what you hear' : 'How do you say this in Arabic?';
  who = mode === 'listen' ? 'camel' : mode === 'reverse' ? 'hoopoe' : 'noor';
  const intro = mode === 'listen' ? 'Ears up! Tap what you hear.' : mode === 'reverse' ? 'Can you say it in Arabic?' : 'What does this mean?';
  const head = mode === 'meaning'
   ? `<div class="lp-card ask"><bdi class="ar lp-ar" lang="ar" dir="rtl">${escape(item.ar)}</bdi><div class="lp-sounds">${speakerBtn(item.ar)}</div></div>`
   : mode === 'listen'
    ? `<div class="lp-card ask listen"><button type="button" class="lp-big-sound" data-lp="hear" data-text="${escape(encodeURIComponent(item.ar))}" aria-label="Play the word">🔊</button><button type="button" class="lp-sound slow" data-lp="hearslow" data-text="${escape(encodeURIComponent(item.ar))}" aria-label="Play slowly">🐢</button></div>`
    : `<div class="lp-card ask"><div class="lp-en big">${escape(item.en)}</div></div>`;
  stage.innerHTML = `${bubble(who, intro)}<h2 class="lp-q">${prompt}</h2>${head}
   <div class="lp-options" role="radiogroup" aria-label="Answers">${view.opts.map((opt, k) => `<button type="button" class="lp-opt" role="radio" aria-checked="false" data-lp="pick" data-i="${k}"><kbd>${k + 1}</kbd><span class="${mode === 'meaning' ? '' : 'ar'}" ${mode === 'meaning' ? '' : 'lang="ar" dir="rtl"'}>${escape(opt)}</span></button>`).join('')}</div>`;
  foot.innerHTML = `<button type="button" class="lp-btn ghost" data-lp="dontknow">I don’t know</button><button type="button" class="lp-btn primary" data-lp="check" disabled>Check</button>`;
  setMood('idle');
  say([[intro, 'en'], mode !== 'reverse' ? [item.ar, 'ar'] : null]);
 }

 function renderBank({ item }) {
  const tokens = item.ar.trim().split(/\s+/);
  bank = { tokens: shuffle(tokens.map((t, k) => ({ t, k }))), answer: [], target: tokens };
  who = 'hoopoe';
  stage.innerHTML = `${bubble(who, 'Build the sentence, word by word!')}<h2 class="lp-q">Translate this sentence</h2>
   <div class="lp-card ask"><div class="lp-en big">${escape(item.en)}</div></div>
   <div class="lp-answer" aria-label="Your answer"></div><div class="lp-bank"></div>`;
  foot.innerHTML = `<button type="button" class="lp-btn ghost" data-lp="dontknow">I don’t know</button><button type="button" class="lp-btn primary" data-lp="check" disabled>Check</button>`;
  paintBank();
  setMood('idle');
  say([['Build the sentence, word by word!', 'en']]);
 }
 function paintBank() {
  const used = new Set(bank.answer.map(x => x.k));
  stage.querySelector('.lp-answer').innerHTML = bank.answer.map(x => `<button type="button" class="lp-tile ar" lang="ar" dir="rtl" data-lp="unbank" data-k="${x.k}">${escape(x.t)}</button>`).join('') || '<span class="lp-hint">Tap the words below</span>';
  stage.querySelector('.lp-bank').innerHTML = bank.tokens.map(x => `<button type="button" class="lp-tile ar ${used.has(x.k) ? 'used' : ''}" lang="ar" dir="rtl" data-lp="bank" data-k="${x.k}" ${used.has(x.k) ? 'disabled' : ''}>${escape(x.t)}</button>`).join('');
  foot.querySelector('[data-lp=check]').disabled = !bank.answer.length;
 }

 function renderMatch({ items }) {
  const list = items.slice(0, 4);
  matchState = { list, left: shuffle(list.map(x => x.id)), right: shuffle(list.map(x => x.id)), picked: null, matched: new Set(), wrong: 0 };
  who = 'falcon';
  stage.innerHTML = `${bubble(who, 'Speed round! Match the pairs!')}<h2 class="lp-q">Tap the matching pairs</h2><div class="lp-match"><div class="col l"></div><div class="col r"></div></div>`;
  foot.innerHTML = '';
  paintMatch();
  setMood('idle');
  say([['Speed round! Match the pairs!', 'en']]);
 }
 function paintMatch() {
  const m = matchState, byId = id => m.list.find(x => x.id === id);
  const tile = (side, id) => { const it = byId(id), done = m.matched.has(id), on = m.picked && m.picked.side === side && m.picked.id === id; return `<button type="button" class="lp-tile ${side === 'l' ? 'ar' : ''} ${done ? 'done' : ''} ${on ? 'on' : ''}" ${side === 'l' ? 'lang="ar" dir="rtl"' : ''} data-lp="match" data-side="${side}" data-id="${id}" ${done ? 'disabled' : ''}>${escape(side === 'l' ? it.ar : it.en)}</button>`; };
  stage.querySelector('.col.l').innerHTML = m.left.map(id => tile('l', id)).join('');
  stage.querySelector('.col.r').innerHTML = m.right.map(id => tile('r', id)).join('');
 }

 /* ----- feedback sheet ----- */
 function sheet(kind, { title, text = '', tip = '', answer = '' }) {
  const good = kind === 'good';
  foot.innerHTML = `<div class="lp-sheet ${kind}" role="status">
   <div class="lp-sheet-in">
    <div class="lp-sheet-char">${good ? char(who, 'happy', 64) : layla('sad', 64)}</div>
    <div class="lp-sheet-text"><strong>${good ? '✓' : '✕'} ${escape(title)}</strong>${answer ? `<span class="lp-correct">Correct answer: <bdi ${/[؀-ۿ]/.test(answer) ? 'class="ar" lang="ar" dir="rtl"' : ''}>${escape(answer)}</bdi></span>` : ''}${text ? `<p>${escape(text)}</p>` : ''}${tip ? `<p class="lp-tip">💡 ${escape(tip)}</p>` : ''}</div>
    <button type="button" class="lp-btn ${good ? 'primary' : 'danger'}" data-lp="${good ? 'next' : 'again'}" autofocus>${good ? 'Continue' : 'Got it'}</button>
   </div></div>`;
  foot.querySelector('.lp-btn')?.focus({ preventScroll: true });
 }
 function celebrate() {
  combo++; bestCombo = Math.max(bestCombo, combo);
  feedback(true);
  updateCombo();
  const base = pick((PERSONA[who] || PERSONA.noor).praise);
  const praise = combo >= 3 ? `Combo ×${combo}! ${base}` : base;
  setMood('happy');
  const p = stage.querySelector('.lp-bubble p'); if (p) p.innerHTML = words(praise);
  stage.classList.add('lp-win');
  sparkle();
  sheet('good', { title: praise });
  if (combo === 5 || combo === 10 || combo === 15) milestone(combo); else say([[praise, 'en']]);
 }
 function updateCombo() {
  const el = $('.lp-combo'); if (!el) return;
  if (combo >= 2) { el.hidden = false; el.innerHTML = `<span class="flame-ico">🔥</span> ×${combo}`; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } else el.hidden = true;
 }
 function milestone(n) {
  const title = n >= 10 ? 'Unstoppable!' : 'On fire!';
  const el = document.createElement('div'); el.className = 'lp-milestone'; el.setAttribute('role', 'status');
  el.innerHTML = `${saqr('happy', 92)}<div><strong>${title}</strong><span>🔥 ×${n} combo</span></div>`;
  stage.append(el); confetti(); setTimeout(() => el.remove(), 2600);
  say([[title + ' ' + n + ' in a row!', 'en']], 'falcon');
 }
 function confetti() {
  const layer = document.createElement('div'); layer.className = 'confetti'; layer.setAttribute('aria-hidden', 'true');
  const cols = ['#E31E24', '#F37021', '#FDB913', '#00A651', '#00AEEF'];
  for (let k = 0; k < 40; k++) { const e = document.createElement('i'); e.style.cssText = `left:${Math.random() * 100}%;background:${cols[k % 5]};--dx:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .3}s;animation-duration:${1.5 + Math.random()}s`; layer.append(e); }
  document.body.append(layer); setTimeout(() => layer.remove(), 3000);
 }
 function giggle(ch) {
  const now = Date.now(); if (now - giggleAt < 900) return; giggleAt = now;
  const holder = ch.closest('.lp-char'), w = holder?.dataset.who || 'noor';
  const line = pick((PERSONA[w] || PERSONA.noor).giggle);
  ch.classList.remove('boing'); void ch.getBoundingClientRect(); ch.classList.add('boing'); ch.setAttribute('data-mood', 'happy');
  const p = holder?.querySelector('.lp-bubble p'); if (p) p.innerHTML = words(line);
  say([[line, 'en']], w);
  setTimeout(() => ch.classList.remove('boing'), 700);
 }
 function stumble(step, chosen, dontKnow = false) {
  combo = 0; mistakes++; updateCombo();
  feedback(false);
  const item = step.item;
  const mode = step.kind === 'server' ? 'meaning' : step.view?.mode === 'listen' ? 'listen' : step.kind === 'bank' ? 'bank' : 'reverse';
  const ex = explain(item, mode === 'meaning' ? 'meaning' : 'arabic', dontKnow ? '' : chosen);
  const answer = mode === 'meaning' ? item.en : item.ar;
  const lead = dontKnow ? 'No problem, here’s the answer.' : pick(COMFORT);
  stage.classList.add('lp-shake');
  setTimeout(() => stage.classList.remove('lp-shake'), 600);
  // swap the guide for Layla the teacher
  slotToLayla();
  const p = stage.querySelector('.lp-bubble p'); if (p) p.innerHTML = words(lead + ' ' + ex.text, 30);
  sheet('bad', { title: dontKnow ? 'Let’s learn it' : 'Not quite', text: ex.text, tip: ex.tip, answer });
  say([[lead, 'en'], [ex.text.replace(/[“”]/g, ''), 'en'], [item.ar, 'ar', true]]);
  // review it again a few steps later (a different exercise), so it sticks.
  // Never insert at or before the current step, and never after the final checkpoint.
  const at = Math.min(i + 3, steps.length - 1);
  if (at > i) {
   steps.splice(at, 0, { kind: 'choice', mode: Math.random() < .5 ? 'listen' : 'reverse', item, requeue: true });
   total++;
  }
 }
 function slotToLayla() {
  const slot = stage.querySelector('.lp-char');
  if (slot && !slot.classList.contains('lp-owl')) { slot.className = 'lp-char lp-owl'; slot.dataset.who = 'owl'; slot.querySelector('.char').outerHTML = layla('sad', 112); }
 }
 function sparkle() {
  const host = stage.querySelector('.lp-char'); if (!host) return;
  for (let k = 0; k < 8; k++) {
   const spark = document.createElement('i'); spark.className = 'lp-spark';
   spark.style.cssText = `--a:${k * 45}deg;--d:${34 + rand(22)}px`; host.append(spark); setTimeout(() => spark.remove(), 900);
  }
  const icons = ['⭐', '✨', '🎉', '💎', '🔥', '💖'];
  for (let k = 0; k < 5; k++) {
   const e = document.createElement('span'); e.className = 'lp-emoji'; e.textContent = pick(icons);
   e.style.cssText = `--x:${rand(120) - 60}px;animation-delay:${k * 90}ms`; host.append(e); setTimeout(() => e.remove(), 1600);
  }
 }

 /* ----- advance / answer ----- */
 function advance() { doneCount++; updateBar(); i++; if (i >= steps.length) return; render(); }

 async function check() {
  if (locked) return; locked = true; checks++;
  const step = steps[i];
  if (step.kind === 'bank') {
   const mine = bank.answer.map(x => x.t).join(' '), ok = mine === bank.target.join(' ');
   stage.querySelectorAll('.lp-answer .lp-tile').forEach(t => t.classList.add(ok ? 'right' : 'wrong'));
   if (ok) { celebrate(); } else { stumble(step, mine); }
   return;
  }
  const view = step.view, choice = view.opts[selected];
  const buttons = [...stage.querySelectorAll('.lp-opt')];
  buttons.forEach(b => (b.disabled = true));
  if (step.kind === 'server') {
   foot.querySelector('[data-lp=check]').textContent = 'Checking…';
   let reply;
   try { reply = await api('answer', { id: sv.id, position: sv.position, answer: choice }); }
   catch (error) { locked = false; checks--; foot.querySelector('[data-lp=check]').textContent = 'Check'; buttons.forEach(b => (b.disabled = false)); showError(error.message); return; }
   if (!alive) return;
   const ok = reply.correct;
   buttons[selected].classList.add(ok ? 'right' : 'wrong');
   if (!ok) { buttons.find(b => view.opts[Number(b.dataset.i)] === step.item.en)?.classList.add('reveal'); stumble(step, choice); return; }
   if (reply.finished) { sv.final = reply; } else { sv.position = reply.position; sv.next = reply.next; }
   celebrate();
   if (reply.finished) foot.querySelector('.lp-btn').dataset.lp = 'finish';
   return;
  }
  const correct = step.item.ar;
  const ok = choice === correct;
  buttons[selected].classList.add(ok ? 'right' : 'wrong');
  if (!ok) buttons.find(b => view.opts[Number(b.dataset.i)] === correct)?.classList.add('reveal');
  if (ok) celebrate(); else stumble(step, choice);
 }
 function showError(message) { const n = $('.lp-modal'); n.hidden = false; n.innerHTML = `<div class="lp-dialog"><h3>Hmm, something went wrong</h3><p>${escape(message || 'Please try again.')}</p><button type="button" class="lp-btn primary" data-lp="closemodal">OK</button></div>`; }

 function dontKnow() {
  if (locked) return; locked = true; checks++;
  const step = steps[i];
  const buttons = [...stage.querySelectorAll('.lp-opt')]; buttons.forEach(b => (b.disabled = true));
  const view = step.view;
  if (view) { const correct = view.mode === 'listen' || view.mode === 'reverse' ? step.item.ar : step.item.en; buttons.find(b => view.opts[Number(b.dataset.i)] === correct)?.classList.add('reveal'); }
  stumble(step, '', true);
 }

 /* ----- finishing ----- */
 function finish() {
  stopAudio();
  const reply = sv.final;
  app.dataset.phase = 'done';
  bar.firstElementChild.style.width = '100%'; bar.setAttribute('aria-valuenow', '100');
  const xp = Math.max(0, (reply.state?.xp ?? startXp) - startXp);
  // accuracy counts every answer in the lesson (practice included), like Duolingo
  const score = checks ? Math.max(0, Math.round(100 * (checks - mistakes) / checks)) : (reply.score ?? 100);
  const stars = score === 100 ? 3 : score >= 75 ? 2 : 1;
  stage.className = 'lp-stage lp-enter lp-final';
  stage.innerHTML = `<div class="lp-result">
    <div class="lp-trophy">${noor('happy', 150)}</div>
    <div class="lp-party" aria-hidden="true">${['camel', 'falcon', 'hoopoe', 'owl'].map((w, k) => `<span style="animation-delay:${k * 140}ms">${char(w, 'happy', 78)}</span>`).join('')}</div>
    <h1>Lesson complete!</h1>
    <p class="lp-sub">${lessonName}</p>
    <div class="lp-stars" aria-label="${stars} out of 3 stars">${[1, 2, 3].map(n => `<span class="${n <= stars ? 'on' : ''}" style="animation-delay:${n * 160}ms">★</span>`).join('')}</div>
    <div class="lp-stats"><div class="lp-stat xp"><b>${xp > 0 ? '+' + xp : '★'}</b><span>${xp > 0 ? 'XP earned' : 'XP already earned'}</span></div><div class="lp-stat acc"><b>${score}%</b><span>Accuracy</span></div><div class="lp-stat cmb"><b>×${Math.max(1, bestCombo)}</b><span>Best combo</span></div></div>
    <p class="lp-note">${mistakes ? `You learned from ${mistakes} ${mistakes === 1 ? 'mistake' : 'mistakes'}. That’s how learning works!` : 'Flawless! Not a single slip.'}</p>
   </div>`;
  foot.innerHTML = `<button type="button" class="lp-btn ghost" data-lp="again-lesson">Practice again</button><button type="button" class="lp-btn primary" data-lp="exit">Continue</button>`;
  say([[`Lesson complete! You earned ${xp} XP.`, 'en']]);
  onFinish(reply);
 }

 /* ----- events ----- */
 function onClick(event) {
  const tapped = event.target.closest('.lp-char .char'); if (tapped && root.contains(tapped)) { giggle(tapped); return; }
  const el = event.target.closest('[data-lp]'); if (!el || !root.contains(el)) return;
  const act = el.dataset.lp;
  if (act === 'quit') { const m = $('.lp-modal'); m.hidden = false; m.innerHTML = `<div class="lp-dialog">${layla('sad', 90)}<h3>Quit this lesson?</h3><p>Your progress in this lesson won’t be saved. Your XP and streak stay safe.</p><div class="lp-row"><button type="button" class="lp-btn primary" data-lp="closemodal">Keep learning</button><button type="button" class="lp-btn ghost" data-lp="exit">Quit</button></div></div>`; return; }
  if (act === 'closemodal') { $('.lp-modal').hidden = true; return; }
  if (act === 'exit') { dispose(); onExit(); return; }
  if (act === 'mute') { muted = !muted; try { localStorage.setItem(VOICE_KEY, muted ? 'off' : 'on'); } catch { /* optional */ } setMute(); if (muted) { speakToken++; stopAudio(); } return; }
  if (act === 'hear' || act === 'hearslow') { speakToken++; speak(decodeURIComponent(el.dataset.text), 'ar', false, act === 'hearslow'); return; }
  if (act === 'pick') { if (locked) return; selected = Number(el.dataset.i); stage.querySelectorAll('.lp-opt').forEach((b, k) => { b.classList.toggle('sel', k === selected); b.setAttribute('aria-checked', String(k === selected)); }); foot.querySelector('[data-lp=check]').disabled = false; return; }
  if (act === 'check') { void check(); return; }
  if (act === 'dontknow') { dontKnow(); return; }
  if (act === 'next') { advance(); return; }
  if (act === 'finish') { finish(); return; }
  if (act === 'again') { retryCurrent(); return; }
  if (act === 'again-lesson') { dispose(); ctx.restart(); return; }
  if (act === 'bank') { if (locked) return; const k = Number(el.dataset.k); const tok = bank.tokens.find(x => x.k === k); if (tok && !bank.answer.some(x => x.k === k)) { bank.answer.push(tok); paintBank(); } return; }
  if (act === 'unbank') { if (locked) return; bank.answer = bank.answer.filter(x => x.k !== Number(el.dataset.k)); paintBank(); return; }
  if (act === 'match') { onMatch(el); }
 }
 function retryCurrent() {
  const step = steps[i];
  locked = false;
  if (step.kind === 'server') {
   // the checkpoint must be answered correctly: same question again, shuffled. Unlimited tries.
   step.view = null;
   render();
  } else {
   // practice exercises come back later, so move on after the explanation
   i++;
   render();
  }
 }
 function onMatch(el) {
  const m = matchState, side = el.dataset.side, id = el.dataset.id;
  if (m.picked && m.picked.side === side) { m.picked = { side, id }; paintMatch(); return; }
  if (!m.picked) { m.picked = { side, id }; paintMatch(); if (side === 'l') { const it = m.list.find(x => x.id === id); speakToken++; if (!muted) speak(it.ar, 'ar', true); } return; }
  const left = side === 'l' ? id : m.picked.id, right = side === 'r' ? id : m.picked.id;
  checks++;
  if (left === right) {
   m.matched.add(left); m.picked = null; feedback(true); paintMatch(); combo++; bestCombo = Math.max(bestCombo, combo); updateCombo();
   stage.querySelectorAll('.lp-tile.done').forEach(t => t.classList.add('pop'));
   if (m.matched.size === m.list.length) { setMood('happy'); stage.classList.add('lp-win'); sparkle(); sheet('good', { title: 'All matched!' }); say([['All matched!', 'en']]); }
  } else {
   mistakes++; combo = 0; updateCombo(); feedback(false);
   const a = m.list.find(x => x.id === left), b = m.list.find(x => x.id === right);
   stage.querySelectorAll(`.lp-tile[data-id="${left}"][data-side=l], .lp-tile[data-id="${right}"][data-side=r]`).forEach(t => t.classList.add('nope'));
   slotToLayla();
   const p = stage.querySelector('.lp-bubble p'); if (p) p.textContent = `${a.ar} (${a.say}) means “${a.en}”, not “${b.en}”. Try again!`;
   say([[`${a.say} means ${a.en}.`, 'en']]);
   m.picked = null; setTimeout(() => { if (alive && matchState === m) paintMatch(); }, 520);
  }
 }
 function onKey(event) {
  if (!root.contains(document.activeElement) && document.activeElement !== document.body) return;
  if (event.key >= '1' && event.key <= '5') { const b = stage.querySelectorAll('.lp-opt')[Number(event.key) - 1]; if (b && !locked) b.click(); }
  if (event.key === 'Enter') { const primary = foot.querySelector('.lp-btn.primary:not([disabled]),.lp-btn.danger'); if (primary && document.activeElement?.tagName !== 'BUTTON') { event.preventDefault(); primary.click(); } }
  if (event.key === 'Escape') { const m = $('.lp-modal'); if (m.hidden) root.querySelector('[data-lp=quit]').click(); else m.hidden = true; }
 }
 root.addEventListener('click', onClick);
 document.addEventListener('keydown', onKey);
 function dispose() { alive = false; speakToken++; stopAudio(); root.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); }

 /* ----- start ----- */
 (async function start() {
  stage.innerHTML = `<div class="lp-loading">${noor('idle', 120)}<p>Getting your lesson ready…</p></div>`;
  try {
   sv = await api('attempt', { kind: 'lesson', target: lesson.id, difficulty, visual: false });
  } catch (error) {
   stage.innerHTML = `<div class="lp-loading">${layla('sad', 120)}<h2>This lesson is not available yet</h2><p>${escape(error.message || 'Please try again.')}</p></div>`;
   foot.innerHTML = `<button type="button" class="lp-btn primary" data-lp="exit">Back</button>`;
   return;
  }
  steps = build(); total = steps.length; doneCount = 0; i = 0; updateBar();
  render();
 })();
 return dispose;
}
