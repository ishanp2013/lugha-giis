/* The student's learning space, modelled on turbolearn:
   #home / #teach            Learn: your courses, with Continue
   #teach/<id>               a course: contents split into topics, progress, locks   (rail: Learn)
   #teach/<id>/<n>           one topic: explain a little, check it, repeat
   #teach/<id>/notes|quiz|flashcards|podcast|source   the other tools in the rail */
import { TEACHINGS } from './teachings.mjs';
import { gradeNumber } from './grade.mjs';
import { savedPlacement } from './placement.mjs';
import { getPrefs, setPrefs } from './modes.mjs';
import { track as rewardTrack, submitReward, currentLevel, dailyProgress, celebrate } from './rewards.mjs';

const pressHint = q => `Choose an answer, or press 1 to ${q?.options?.length || 3}`;
import { roadmapHTML } from './roadmap.mjs';
import { mountGame, GAMES } from './minigames.mjs';
import { mountTalk } from './talk.mjs';
import { STANDARD_TEACHINGS } from './standard-arabic.mjs';
import { PERSONA } from './cast.mjs';

const KEY = 'lugha-teach-progress';
const TOOLS = ['notes', 'quiz', 'flashcards', 'talk', 'games', 'podcast', 'source'];
const gradeTag = t => t.track === 'standard' ? 'Everyday · ' + t.level : 'Grade ' + t.grade;
const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const isAr = s => /[؀-ۿ]/.test(s);
const store = {
 read() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } },
 write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* progress still works for this visit */ } }
};
const svg = (d, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
 speaker: svg('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>', 16),
 bolt: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', 15),
 lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 16),
 play: svg('<path d="M7 4v16l13-8z" fill="currentColor"/>', 18), pause: svg('<path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor"/>', 18),
 prev: svg('<path d="M6 5v14M19 5 9 12l10 7z"/>', 18), next: svg('<path d="M18 5v14M5 5l10 7-10 7z"/>', 18),
 shuffle: svg('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>', 16), copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', 16), print: svg('<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>', 16)
};

/* ---------- topic pictures (fetched through our own server; a soft letter tile shows until one arrives, or if none fits) ---------- */
const memory = new Map();
try { Object.keys(sessionStorage).filter(k => k.startsWith('lugha-img:')).forEach(k => sessionStorage.removeItem(k)); } catch { /* nothing to clear */ }
const limited = (() => { let active = 0; const waiting = []; const run = () => { while (active < 3 && waiting.length) { const { fn, done } = waiting.shift(); active++; fn().then(done, () => done({ data: null })).finally(() => { active--; run(); }); } }; return fn => new Promise(done => { waiting.push({ fn, done }); run(); }); })();
async function postJson(url, body) {
 const ask = () => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
 let res = await ask();
 if (res.status === 401) { await fetch('/api/guest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); res = await ask(); }
 return res;
}
async function fetchImage(q, topic = '') {
 const key = q.toLowerCase();
 if (memory.has(key)) return memory.get(key);
 try { const saved = sessionStorage.getItem('lugha-img2:' + key); if (saved) { const v = JSON.parse(saved); if (v?.vetted === true) { memory.set(key, v); return v; } } } catch { /* no cache */ }
 const res = await postJson('/api/image', { q, topic });
 const got = res.ok ? await res.json() : { data: null };
 const data = got?.vetted === true ? got : { data: null }; // only pictures an AI reviewer approved are ever used
 memory.set(key, data);
 try { if (data.data) sessionStorage.setItem('lugha-img2:' + key, JSON.stringify(data)); } catch { /* cache is optional */ }
 return data;
}
const pictureFor = (q, topic) => limited(() => fetchImage(q, topic));
/* Only short, concrete words get a picture; phrases like "I return" would match the wrong page. */
const wordQuery = en => { const t = String(en).replace(/\([^)]*\)/g, '').split('/')[0].trim(); return !t || t.split(/\s+/).length > 2 || /^(i|it|we|you|how|what|to|the|my|your)\b/i.test(t) ? '' : t; };
/* Pictures are searched automatically, but the server only returns one after an AI reviewer has looked at it and approved it
   for school. If anything is unsure, no picture is shown and the letter tile stays. */
const WEB_PICTURES = true;
function hydrate(root) {
 if (!WEB_PICTURES) return;
 root.querySelectorAll('[data-q]:not([data-hyd])').forEach(el => {
  el.dataset.hyd = '1';
  const queries = (el.dataset.q || '').split('|').filter(Boolean); if (!queries.length) return;
  (async () => { for (const q of queries) { const r = await pictureFor(q, el.dataset.topic || ''); if (r?.data) return r; } return null; })().then(r => {
   if (!r?.data || !el.isConnected) return;
   const img = new Image(); img.alt = ''; img.decoding = 'async';
   img.onload = () => { el.classList.add('has-img'); el.replaceChildren(img); if (r.credit) el.title = r.credit; };
   img.src = r.data;
  });
 });
}
const letterOf = s => { const m = String(s || '').match(/[ء-ي]/); return m ? m[0] : String(s || '?').trim()[0]?.toUpperCase() || '?'; };

/* ---------- courses: built-in ones plus whatever teachers have published ---------- */
let published = null;
async function loadPublished() {
 if (published) return published;
 try {
  const res = await postJson('/api/courses/published', {});
  const list = res.ok ? (await res.json()).courses || [] : [];
  published = list.filter(c => c && c.id && c.title && Array.isArray(c.words) && Array.isArray(c.questions)).map(c => ({ source: 'Teacher course', emoji: '', ...c }));
 } catch { published = []; }
 return published;
}
/* A teacher's unsaved draft can be opened as a student would see it (set by the studio's Preview button). */
const previewCourse = () => { try { const c = JSON.parse(localStorage.getItem('lugha-preview-course') || 'null'); return c && Array.isArray(c.words) && Array.isArray(c.questions) && c.id ? [{ source: 'Preview', emoji: '', ...c, id: 'preview-' + c.id }] : []; } catch { return []; } };
const practicePublished = () => { try { return JSON.parse(localStorage.getItem('lugha-practice-published') || '[]').filter(c => c && Array.isArray(c.words) && Array.isArray(c.questions) && c.id).map(c => ({ source: 'Practice', emoji: '', ...c, id: 'practice-' + c.id })); } catch { return []; } };
const everything = () => TEACHINGS.concat(STANDARD_TEACHINGS, published || [], practicePublished(), previewCourse());
const find = id => everything().find(t => t.id === id);

/* ---------- turning a course into topics and quiz material ---------- */
const normQ = x => ({ ar: x.q.ar, en: x.q.en, options: x.options, answer: x.answer, why: x.why, tf: x.options.some(o => /^[✓✗]/.test(o)) });
const mixQ = q => { if (q.tf) return q; const right = q.options[q.answer], options = shuffle(q.options); return { ...q, options, answer: options.indexOf(right) }; };
function wordChecks(t) {
 const pool = t.words;
 const mean = w => { const opts = shuffle([w, ...shuffle(pool.filter(x => x !== w)).slice(0, 2)]); return { k: 'q', ar: w.ar, en: 'What does this word mean?', options: opts.map(o => o.en), answer: opts.indexOf(w), why: `${w.ar} = ${w.en}` }; };
 const find = w => { const opts = shuffle([w, ...shuffle(pool.filter(x => x !== w)).slice(0, 2)]); return { k: 'q', ar: '', en: `Which word means “${w.en}”?`, options: opts.map(o => o.ar), answer: opts.indexOf(w), why: `${w.en} = ${w.ar}`, hearAnswer: true }; };
 return { mean, find };
}
function pairQuestions(t) {
 return shuffle(t.pairs.items).map(([left, right]) => {
  const others = shuffle(t.pairs.items.filter(p => p[0] !== left).map(p => p[1])).slice(0, 2), options = shuffle([right, ...others]);
  return t.pairs.direction === 'en-ar'
   ? { k: 'q', ar: '', en: `How do you say “${left}” in Arabic?`, options, answer: options.indexOf(right), why: `${left} = ${right}`, hearAnswer: true }
   : { k: 'q', ar: left, en: 'What does this mean?', options, answer: options.indexOf(right), why: `${left} = ${right}` };
 });
}
/* ----- adapting to the student's Arabic level (from the level test) ----- */
const POLICY = {
 'Complete Beginner': { help: 'always', checks: 'every', slow: true, quiz: 4, note: 'Every word has its English meaning and a check, and audio plays slowly.' },
 'Beginner': { help: 'always', checks: 'normal', slow: false, quiz: 5, note: 'English meanings are always shown, with regular checks along the way.' },
 'Intermediate': { help: 'lines', checks: 'light', slow: false, quiz: 6, note: 'English for reading passages is hidden until you tap it, with fewer easy checks.' },
 'Advanced': { help: 'tap', checks: 'none', slow: false, quiz: 8, note: 'Arabic first: English is hidden until you tap it, with harder checks and a longer final quiz.' }
};
let stateRef = () => ({});
export const levelOf = st => {
 const saved = savedPlacement(), own = (st && st.profile && st.profile.level) || '';
 const lv = (saved && saved.level) || (own === 'Complete Beginner' ? 'Beginner' : own);
 return POLICY[lv] ? lv : 'Beginner';
};
const pol = () => POLICY[levelOf(stateRef())];
function buildCourse(t) {
 const P = pol();
 const teacherQs = t.questions.map(normQ).map(mixQ), { mean, find: findQ } = wordChecks(t);
 const asQ = q => ({ k: 'q', ...q });
 const sections = [{ title: 'Getting started', sub: 'What you will learn', blocks: [{ k: 'objectives' }, { k: 'starter' }, { k: 'identity' }] }];
 for (let i = 0; i < t.words.length; i += 4) {
  const group = t.words.slice(i, i + 4), blocks = [];
  group.forEach((w, j) => {
   blocks.push({ k: 'word', w });
   const last = j === group.length - 1;
   if (P.checks === 'every' && !last) blocks.push(mean(w));
   else if (P.checks === 'normal' && j % 2 === 1 && !last) blocks.push(mean(group[j]));
   if (last) blocks.push(P.checks === 'none' || P.checks === 'light' ? findQ(group[Math.max(0, j - 1)]) : group.length > 1 && j % 2 === 0 ? mean(w) : findQ(group[Math.max(0, j - 1)]));
  });
  sections.push({ title: i === 0 && t.words.length <= 4 ? 'Key words' : `Key words ${i / 4 + 1}`, sub: group.map(w => w.en.split(/[ (/]/)[0]).slice(0, 3).join(', '), blocks });
 }
 const readQs = teacherQs.splice(0, Math.min(3, Math.ceil(teacherQs.length / 3))), reading = [];
 for (let i = 0; i < t.reading.lines.length; i += 2) {
  reading.push({ k: 'lines', lines: t.reading.lines.slice(i, i + 2), dialogue: t.reading.kind === 'dialogue', head: i === 0 ? t.reading.title : null });
  const check = readQs.shift(); if (check) reading.push(asQ(check));
 }
 readQs.forEach(c => reading.push(asQ(c)));
 sections.push({ title: t.reading.kind === 'dialogue' ? 'Listen to the conversation' : 'Read and listen', sub: t.reading.title.en, blocks: reading });
 const review = pairQuestions(t);
 if (review.length >= 3) sections.push({ title: 'Checkpoint', star: true, sub: 'A quick review', blocks: review.slice(0, 3) });
 for (let i = 0; i < teacherQs.length; i += 4) sections.push({ title: i === 0 && teacherQs.length <= 4 ? 'Practice' : `Practice ${i / 4 + 1}`, sub: 'Questions about the lesson', blocks: teacherQs.slice(i, i + 4).map(asQ) });
 sections.push({ title: 'Think and discuss', sub: 'Talk or write about it', blocks: [{ k: 'discuss' }, { k: 'exit' }] });
 sections.push({ title: 'Final quiz', star: true, sub: 'Show what you learned', blocks: pairQuestions(t).slice(0, P.quiz) });
 return sections.filter(s => s.blocks.length);
}
function courseContext(t) {
 const lines = [`Course: ${t.title} (${t.titleAr}). Grade ${t.grade}. ${t.unit || ''}`, 'Objectives: ' + t.objectives.map(o => o.en).join('; '),
  'Key words: ' + t.words.map(w => `${w.ar} = ${w.en}`).join('; '), `Reading (${t.reading.title.en}): ` + t.reading.lines.map(l => `${l.ar} (${l.en})`).join(' '),
  'Student Arabic level: ' + levelOf(stateRef()) + '. Match explanations to this level.', 'Questions studied: ' + t.questions.slice(0, 6).map(q => `${q.q.en} -> ${q.options[q.answer]}`).join(' | ')];
 return lines.join('\n').slice(0, 5800);
}

export function createTeach({ escape }) {
 return { host: (id, sec) => `<div id="teach-root" class="tb-host" data-id="${escape(id || '')}" data-sec="${escape(sec ?? '')}"></div>` };
}

export function mountTeach(root, ctx) {
 const { api, speak, stopAudio, escape, onState = () => {}, getState = () => ({}) } = ctx;
 stateRef = getState;
 const persona = PERSONA.owl, abort = new AbortController(), signal = abort.signal;
 let alive = true, cleanup = () => {};
 const hear = (text, slow = false, done) => { if (!text) return; slow = slow || pol().slow; try { stopAudio(); } catch { /* idle */ } speak(text, 'ar', true, slow, done, persona.pitch, persona.voice); };
 const progressOf = id => store.read()[id] || { done: [], sections: {} };
 const saveProgress = (id, fn) => { const all = store.read(); const cur = all[id] || { done: [], sections: {} }; fn(cur); all[id] = cur; store.write(all); return cur; };
 const serverDone = () => new Set((getState().activity || []).map(a => String(a.target || '')).filter(x => x.startsWith('teach:')).map(x => x.slice(6)));
 const coverQuery = t => [t.cover, t.title.split(/\s+/).length <= 3 ? t.title : '', ...t.words.slice(0, 6).map(w => wordQuery(w.en))].map(x => wordQuery(x || '')).filter((x, i, all) => x && all.indexOf(x) === i).join('|');
 const tile = (t, cls = '') => `<div class="tb-cover tb-pic ${cls}" ${coverQuery(t) ? `data-q="${escape(coverQuery(t))}" data-topic="${escape(t.title)}"` : ''}><span class="tb-mono">${escape(letterOf(t.titleAr))}</span></div>`;
 const setCrumb = title => { const el = document.querySelector('[data-crumb]'); if (el) el.textContent = title || ''; };
 const setLayla = t => window.dispatchEvent(new CustomEvent('layla-context', { detail: t ? { title: t.title, context: courseContext(t) } : { title: '', context: '' } }));
 const pctOf = (t, n) => { const p = progressOf(t.id); return serverDone().has(t.id) ? 100 : Math.min(100, Math.round(100 * new Set(p.done).size / Math.max(1, n))); };
 const veil = (en, reading) => { const h = pol().help; return en && (h === 'tap' || (h === 'lines' && reading)) ? `<details class="tb-reveal"><summary>Show English</summary><p class="tb-en">${escape(en)}</p></details>` : en ? `<p class="tb-en">${escape(en)}</p>` : ''; };
 const line = (ar, en, extra = '', reading = false) => `<div class="tb-line ${extra}"><button type="button" class="tb-hear" data-act="hear" data-text="${escape(ar)}" aria-label="Hear this">${I.speaker}</button><div><p class="tb-ar" lang="ar" dir="rtl">${escape(ar)}</p>${veil(en, reading)}</div></div>`;
 const optionsHtml = (b, picked, idx, act = 'pick') => {
  const locked = picked !== undefined && picked !== null, short = b.options.every(o => o.length < 16) && b.options.length <= 3;
  return `<div class="tb-opts ${short ? 'row' : ''}">${b.options.map((o, k) => `<button type="button" class="tb-opt ${locked ? (k === b.answer ? 'right' : k === picked ? 'wrong' : 'dim') : ''}" data-act="${act}" data-i="${idx}" data-k="${k}" ${locked ? 'disabled' : ''}><kbd>${k + 1}</kbd><span ${isAr(o) ? 'lang="ar" dir="rtl" class="tb-ar"' : ''}>${escape(o)}</span></button>`).join('')}</div>`;
 };
 const qHead = b => `<h2 class="tb-qtext">${b.ar ? `<span class="tb-ar" lang="ar" dir="rtl">${escape(b.ar)}</span><button type="button" class="tb-hear inline" data-act="hear" data-text="${escape(b.ar)}" aria-label="Hear this">${I.speaker}</button><br>` : ''}${escape(b.en)}</h2>`;
 const why = (b, picked) => picked === undefined || picked === null ? '' : `<p class="tb-why ${picked === b.answer ? 'good' : 'bad'}"><b>${picked === b.answer ? 'Correct.' : 'Not quite.'}</b> ${escape(b.why || '')}</p>`;

 /* ----- Learn: the home of courses ----- */
 function homePage() {
  setLayla(null); setCrumb('');
  const state = getState(), grade = gradeNumber(state.profile?.grade), done = serverDone();
  let filter = 'all', search = '', view = '';
  const student = state.role === 'student';
  const trackNow = () => (student ? getPrefs().track : 'school');
  const mine = () => !student ? everything() : trackNow() === 'standard' ? STANDARD_TEACHINGS.slice().sort((a, b) => a.order - b.order) : everything().filter(t => t.track !== 'standard' && t.grade === grade);
  const finished = t => done.has(t.id) || pctOf(t, buildCourse(t).length) >= 100;
  const draw = () => {
   const lvName = levelOf(state), beginner = lvName === 'Complete Beginner' || lvName === 'Beginner', playful = document.body.dataset.style !== 'focus';
   const mode = view || (playful && beginner && student ? 'path' : 'grid');
   const std = trackNow() === 'standard';
   const base = mine();
   const list = base.filter(t => (filter === 'all' || (std ? t.level === filter : filter === 'Textbook' ? t.source === 'Textbook' : filter === 'Teacher PPT' ? t.source === 'Teacher PPT' : t.source === 'Teacher course')) && (!search || (t.title + ' ' + t.titleAr + ' ' + (t.unit || '')).toLowerCase().includes(search)));
   const withProgress = base.map(t => ({ t, n: buildCourse(t).length })).map(x => ({ ...x, pct: pctOf(x.t, x.n) })).filter(x => x.pct > 0 && x.pct < 100 && !done.has(x.t.id));
   const recent = withProgress.sort((a, b) => (progressOf(b.t.id).opened || 0) - (progressOf(a.t.id).opened || 0))[0];
   const chip = (id, label) => `<button type="button" class="tb-chip" data-act="filter" data-f="${id}" aria-pressed="${filter === id}">${label}</button>`;
   const card = (t, i) => { const n = buildCourse(t).length, pct = done.has(t.id) ? 100 : pctOf(t, n); return `<a class="tb-card" href="#teach/${t.id}" style="--i:${i}">${tile(t)}<div class="tb-cbody"><div class="tb-tags"><span>${gradeTag(t)}</span><span>${t.track === 'standard' ? 'Everyday Arabic' : t.source === 'Textbook' ? 'Textbook' : t.source === 'Teacher course' ? 'Teacher course' : 'Teacher slides'}</span>${t.review && t.track !== 'standard' ? '<span class="tb-draft">Draft</span>' : ''}</div><h3>${escape(t.title)}</h3><p class="tb-ar" lang="ar" dir="rtl">${escape(t.titleAr)}</p><small>${n} topics · ${t.minutes} min</small><div class="tb-mini"><i style="width:${pct}%"></i></div></div></a>`; };
   const info = currentLevel(state), dp = dailyProgress();
   const seg = (act, cur, opts) => `<span class="lv-seg" role="group">${opts.map(([id, label]) => `<button type="button" data-act="${act}" data-v="${id}" aria-pressed="${cur === id}">${label}</button>`).join('')}</span>`;
   const goals = [['Finish a topic', dp.topics, 1, 'var(--c-violet)'], ['Play a mini-game', dp.games, 1, 'var(--c-coral)'], ['Have a conversation', dp.talks, 1, 'var(--c-teal)']];
   const bar = student ? `<div class="lv-bar"><div>${seg('track', trackNow(), [['school', 'School Arabic'], ['standard', 'Standard Arabic']])} ${seg('style', getPrefs().style === 'auto' ? (playful ? 'explorer' : 'focus') : getPrefs().style, [['explorer', 'Playful'], ['focus', 'Focused']])}</div>
     <div class="lv-meta"><span class="lv-xp"><b>Lv ${info.level}</b><span class="bar"><i style="width:${info.pct}%"></i></span><small>${info.into}/${info.span} XP</small></span><span>Arabic level: <b>${escape(lvName)}</b></span><a href="#rewards">Rewards</a><a href="#placement">Retake level test</a></div></div>
     <p class="tb-levelnote">${escape(POLICY[lvName].note)}</p>
     <div class="dg">${goals.map(([label, n, goal, c]) => `<div class="dg-item ${n >= goal ? 'done' : ''}"><span class="dg-ring" style="--p:${Math.min(100, Math.round(100 * n / goal))};--c:${c}"></span><div><b>${label}</b><small>${n >= goal ? 'Done today' : n + ' of ' + goal}</small></div></div>`).join('')}</div>` : '';
   const items = base.map(t => ({ id: t.id, title: t.title, titleAr: t.titleAr, pct: pctOf(t, buildCourse(t).length), done: finished(t) }));
   const chips = std ? `${chip('all', 'All')}${chip('Complete Beginner', 'Complete beginner')}${chip('Beginner', 'Beginner')}${chip('Intermediate', 'Intermediate')}` : `${chip('all', 'All')}${chip('Textbook', 'Textbook')}${chip('Teacher PPT', 'Teacher slides')}${(published || []).length ? chip('Teacher course', 'From your teacher') : ''}`;
   root.innerHTML = `<div class="tb-page"><header class="tb-lhead"><h1>${std ? 'Everyday Arabic' : 'Learn'}</h1><p>${std ? 'Short conversations and useful words for talking with people. Learn to communicate, not just to study.' : 'Pick a course. Each one is split into short topics with a quick check after every idea.'}</p></header>
    ${bar}
    ${recent ? `<a class="tb-resume" href="#teach/${recent.t.id}"><div><small>CONTINUE WHERE YOU LEFT OFF</small><strong>${escape(recent.t.title)}</strong><div class="tb-prog"><div class="tb-bar"><i style="width:${recent.pct}%"></i></div><b>${recent.pct}%</b></div></div><span class="tb-go">Continue</span></a>` : ''}
    <div class="tb-tools"><input class="tb-search" type="search" placeholder="Search courses" aria-label="Search courses" value="${escape(search)}"><div class="tb-chips">${chips}</div>${student ? seg('view', mode, [['path', 'Path'], ['grid', 'All courses']]) : ''}</div>
    ${mode === 'path' && !search && filter === 'all' && items.length ? roadmapHTML(items, { heading: std ? 'Your everyday Arabic path' : 'Your learning path', sub: 'Finish a course to unlock the next stop. Every third stop is a milestone.' }) : list.length ? `<div class="tb-grid">${list.map(card).join('')}</div>` : '<p class="tb-empty">Nothing matches. There may be no courses here yet, so check back soon.</p>'}</div>`;
   hydrate(root);
   const input = root.querySelector('.tb-search'); if (document.activeElement?.classList?.contains('tb-search')) { input.focus(); input.setSelectionRange(search.length, search.length); }
   draw.mode = mode;
  };
  root.addEventListener('click', event => {
   const el = event.target.closest('[data-act]'); if (!el) return;
   if (el.dataset.act === 'filter') { filter = el.dataset.f; draw(); }
   else if (el.dataset.act === 'track') { setPrefs({ track: el.dataset.v }); filter = 'all'; draw(); }
   else if (el.dataset.act === 'style') { setPrefs({ style: el.dataset.v }); view = ''; draw(); }
   else if (el.dataset.act === 'view') { view = el.dataset.v; draw(); }
  }, { signal });
  root.addEventListener('input', event => { if (event.target.classList.contains('tb-search')) { search = event.target.value.trim().toLowerCase(); const keep = event.target.selectionStart; draw(); const i = root.querySelector('.tb-search'); i.focus(); i.setSelectionRange(keep, keep); } }, { signal });
  draw();
 }

 /* ----- one course: contents ----- */
 function coursePage(t, course) {
  setLayla(t); setCrumb(t.title);
  saveProgress(t.id, p => { p.opened = Date.now(); });
  const p = progressOf(t.id), done = new Set(p.done), complete = serverDone().has(t.id);
  if (complete && done.size < course.length) course.forEach((_, i) => done.add(i));
  const pct = Math.round(100 * done.size / course.length), next = course.findIndex((_, i) => !done.has(i));
  const unlocked = i => i === 0 || done.has(i - 1) || done.has(i);
  root.innerHTML = `<div class="tb-page tb-course">
   <header class="tb-chead">${tile(t, 'big')}<div><h1>${escape(t.title)}</h1><p class="tb-ar big" lang="ar" dir="rtl">${escape(t.titleAr)}</p>
     <div class="tb-tags"><span>${gradeTag(t)}</span><span>${escape(t.unit || '')}</span><span>${t.minutes} min</span>${t.review ? '<span class="tb-draft">Draft, waiting for a teacher to check</span>' : ''}</div>
     <div class="tb-prog"><div class="tb-bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div></div></header>
   <div class="tb-next"><a class="tb-go" href="#teach/${t.id}/${next < 0 ? 0 : next}">${next < 0 ? 'Review' : done.size ? 'Continue' : 'Start'}</a>${next >= 0 ? `<div><small>UP NEXT</small><strong>${escape(course[next].title)}</strong></div>` : '<div><strong>You finished this course</strong></div>'}</div>
   <div class="tb-quick"><a href="#teach/${t.id}/talk">Chat in Arabic</a><a href="#teach/${t.id}/games">Play mini-games</a><a href="#teach/${t.id}/quiz">Take the quiz</a></div>
   <div class="tb-contents"><h2>Contents</h2><span>${done.size} of ${course.length} complete</span></div>
   <ol class="tb-list">${course.map((s, i) => {
    const isDone = done.has(i), open = unlocked(i), current = i === next;
    const mark = isDone ? '<i class="tb-dot done">&#10003;</i>' : s.star ? '<i class="tb-dot star">&#9733;</i>' : `<i class="tb-dot ${current ? 'now' : ''}">${i + 1}</i>`;
    return `<li class="${isDone ? 'done' : ''} ${current ? 'current' : ''} ${!open ? 'locked' : ''}" style="--i:${i}">${mark}
     ${open ? `<a class="tb-row" href="#teach/${t.id}/${i}"><div><strong>${escape(s.title)}</strong>${current || !isDone ? `<small>${escape(s.sub || '')}</small>` : ''}</div>${current ? '<span class="tb-start">Start</span>' : isDone ? '<span class="tb-tick">&#10003;</span>' : ''}</a>`
      : `<div class="tb-row"><div><strong>${escape(s.title)}</strong></div><span class="tb-lock" aria-label="Locked">${I.lock}</span></div>`}</li>`; }).join('')}</ol></div>`;
  root.addEventListener('click', e => {}, { signal });
  hydrate(root);
 }

 /* ----- one topic: explain a little, check it, repeat ----- */
 function player(t, course, index) {
  setLayla(t); setCrumb(t.title);
  const sec = course[index], blocks = sec.blocks;
  document.body.dataset.tbplayer = '1';
  let shown = 1, right = 0, asked = 0, finished = false, reward = '', animate = -1;
  const picks = {};
  const view = (b, i) => {
   if (b.k === 'objectives') return `<h2>${escape(t.title)}</h2><p class="tb-lead">This lesson takes about ${t.minutes} minutes. By the end you will be able to:</p>${t.objectives.map(o => line(o.ar, o.en)).join('')}`;
   if (b.k === 'starter') return `<h3>Warm-up</h3>${line(t.starter.ar, t.starter.en)}`;
   if (b.k === 'identity') return `<h3>Connect to our country</h3>${line(t.identity.ar, t.identity.en)}`;
   if (b.k === 'word') { const q = wordQuery(b.w.en); return `<div class="tb-word"><div class="tb-pic" ${q ? `data-q="${escape(q)}" data-topic="${escape(t.title)}"` : ''}><span class="tb-mono">${escape(letterOf(b.w.ar))}</span></div><div><p class="tb-ar big" lang="ar" dir="rtl">${escape(b.w.ar)}</p>${veil(b.w.en, false)}<button type="button" class="tb-listen" data-act="hear" data-text="${escape(b.w.ar)}">${I.speaker} Listen</button><button type="button" class="tb-listen" data-act="slow" data-text="${escape(b.w.ar)}">${I.speaker} Slowly</button></div></div>`; }
   if (b.k === 'lines') return `${b.head ? `<div class="tb-title"><h2 lang="ar" dir="rtl">${escape(b.head.ar)}</h2><span>${escape(b.head.en)}</span></div>` : ''}${b.lines.map(l => (b.dialogue && l.who ? `<span class="tb-who" lang="ar">${escape(l.who)}</span>` : '') + line(l.ar, l.en, '', true)).join('')}`;
   if (b.k === 'discuss') return `<h3>Think and discuss</h3><p class="tb-lead">There are no wrong answers. Talk with a partner or write it down.</p>${t.discuss.map(d => line(d.ar, d.en)).join('')}`;
   if (b.k === 'exit') return `<h3>Exit ticket</h3>${line(t.exit.ar, t.exit.en)}`;
   return qHead(b) + optionsHtml(b, picks[i], i) + why(b, picks[i]);
  };
  const last = () => blocks[shown - 1], waiting = () => last().k === 'q' && picks[shown - 1] === undefined;
  const nextIndex = index + 1 < course.length ? index + 1 : -1;
  function render() {
   const total = blocks.length;
   root.innerHTML = `<div class="tb-player">
    <header class="tb-ptop"><a class="tb-x" href="#teach/${t.id}" aria-label="Close and go to contents">&#10005;</a><span class="tb-ptitle">${escape(sec.title)} · ${Math.min(shown, total)} of ${total}</span><span class="tb-xp" aria-label="${right} right answers">&#10003; ${right}</span></header>
    <div class="tb-pbar"><i style="width:${Math.round(100 * (finished ? 1 : (shown - (waiting() ? 1 : 0)) / total))}%"></i></div>
    <div class="tb-flow">${blocks.slice(0, shown).map((b, i) => `<section class="tb-block ${b.k === 'q' ? 'q' : ''} ${i === animate ? 'tb-new' : ''}" data-i="${i}">${view(b, i)}</section>`).join('')}
     ${finished ? `<section class="tb-block tb-new tb-done"><div class="tb-badge">${sec.star ? '&#9733;' : '&#10003;'}</div><h2>${nextIndex < 0 ? 'Course complete' : 'Topic complete'}</h2><p>${asked ? `You got <b>${right}</b> of <b>${asked}</b> right.` : 'Nicely done.'}</p>${reward ? `<p class="tb-reward">${escape(reward)}</p>` : ''}</section>` : ''}</div>
    <div class="tb-cta">${finished ? `<a class="tb-go ghost" href="#teach/${t.id}">Contents</a>${document.body.dataset.style !== 'focus' ? `<a class="tb-go ghost" href="#teach/${t.id}/games">Play a quick game</a>` : ''}${nextIndex >= 0 ? `<a class="tb-go" href="#teach/${t.id}/${nextIndex}">Next: ${escape(course[nextIndex].title)}</a>` : '<a class="tb-go" href="#home">All courses</a>'}`
     : waiting() ? '<span class="tb-hint">${pressHint(blocks[shown - 1])}</span>' : `<button type="button" class="tb-go" data-act="next">${shown < total ? 'Continue' : 'Complete topic'}</button>`}</div></div>`;
   hydrate(root);
   const fresh = root.querySelector('.tb-new');
   if (fresh && animate >= 0) fresh.scrollIntoView({ behavior: 'smooth', block: 'start' });
   animate = -1;
  }
  async function complete() {
   finished = true;
   const firstTime = !progressOf(t.id).done.includes(index);
   const progress = saveProgress(t.id, p => { if (!p.done.includes(index)) p.done.push(index); p.sections[index] = { right, asked }; });
   render();
   if (firstTime) void rewardTrack('topic', { target: t.id + ':' + index, words: sec.title.startsWith('Key words') ? sec.blocks.filter(x => x.k === 'word').length : 0 }).then(paid => { if (document.body.dataset.style !== 'focus') celebrate({ kind: 'lesson', mark: '✓', kicker: 'Topic complete', title: sec.title, sub: asked ? `${right} of ${asked} right` : 'Nicely done.', xp: paid }); });
   if (progress.done.length >= course.length && !progress.rewarded) {
    // count the course once, even if saving the XP fails and the last topic is finished again
    if (!progress.counted) { saveProgress(t.id, p => { p.counted = true; }); void rewardTrack('course', { track: t.track || 'school' }); }
    const sum = Object.values(progress.sections).reduce((a, s) => ({ r: a.r + s.right, q: a.q + s.asked }), { r: 0, q: 0 });
    const res = await submitReward('teaching/complete', { id: t.id, correct: sum.r, total: Math.max(1, sum.q) });
    saveProgress(t.id, p => { p.rewarded = true; }); // a reward that could not be sent is queued, so it is not asked for twice
    if (!alive) return;
    reward = !res ? '' : res.earned ? 'XP added to your profile.' : 'You already earned XP for this course today.';
    if (alive) render();
   }
  }
  const pick = (i, k) => { const b = blocks[i]; if (!b || b.k !== 'q' || picks[i] !== undefined) return; picks[i] = k; asked++; if (k === b.answer) { right++; } render(); const text = b.options[b.answer]; if (isAr(text)) hear(text); };
  const advance = () => { if (finished || waiting()) return; if (shown < blocks.length) { shown++; animate = shown - 1; render(); } else complete(); };
  root.addEventListener('click', event => {
   const el = event.target.closest('[data-act]'); if (!el || !root.contains(el)) return;
   const act = el.dataset.act;
   if (act === 'hear') hear(el.dataset.text); else if (act === 'slow') hear(el.dataset.text, true);
   else if (act === 'pick') pick(Number(el.dataset.i), Number(el.dataset.k)); else if (act === 'next') advance();
  }, { signal });
  document.addEventListener('keydown', event => {
   if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('input,textarea')) return;
   if (/^[1-9]$/.test(event.key) && waiting()) { event.preventDefault(); pick(shown - 1, Number(event.key) - 1); }
   else if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest?.('a,button') && !waiting() && !finished) { event.preventDefault(); advance(); }
  }, { signal });
  cleanup = () => { delete document.body.dataset.tbplayer; };
  render();
 }

 /* ----- shared frame for the rail tools ----- */
 function frame(t, title, sub, body) {
  setLayla(t); setCrumb(t.title);
  root.innerHTML = `<div class="tb-page tb-tool"><header class="tb-wh"><div><h1>${escape(title)}</h1><p>${escape(sub)}</p></div></header>${body}</div>`;
  hydrate(root);
 }

 /* ----- Notes ----- */
 function notesPage(t) {
  const key = 'lugha-notes:' + t.id; let mine = ''; try { mine = localStorage.getItem(key) || ''; } catch { /* optional */ }
  frame(t, 'Notes', 'Your study notes for this course, ready to read, copy or print.', `<article class="tb-doc">
   <h2>${escape(t.title)} <span class="tb-ar" lang="ar" dir="rtl">${escape(t.titleAr)}</span></h2><p class="tb-muted">Grade ${t.grade} · ${escape(t.unit || '')}</p>
   <h3>What you will learn</h3><ul>${t.objectives.map(o => `<li><span class="tb-ar" lang="ar" dir="rtl">${escape(o.ar)}</span><br><span class="tb-en">${escape(o.en)}</span></li>`).join('')}</ul>
   <h3>Key words</h3><table class="tb-table"><thead><tr><th>Arabic</th><th>English</th><th></th></tr></thead><tbody>${t.words.map(w => `<tr><td class="tb-ar" lang="ar" dir="rtl">${escape(w.ar)}</td><td>${escape(w.en)}</td><td><button type="button" class="tb-hear" data-act="hear" data-text="${escape(w.ar)}" aria-label="Hear ${escape(w.en)}">${I.speaker}</button></td></tr>`).join('')}</tbody></table>
   <h3>${escape(t.reading.title.en)}</h3>${t.reading.lines.map(l => `<p>${l.who ? `<b lang="ar">${escape(l.who)}: </b>` : ''}<span class="tb-ar" lang="ar" dir="rtl">${escape(l.ar)}</span><br><span class="tb-en">${escape(l.en)}</span></p>`).join('')}
   <h3>Remember</h3><ul>${t.questions.slice(0, 6).map(q => `<li><b>${escape(q.q.en)}</b> ${escape(q.options[q.answer])}<br><span class="tb-en">${escape(q.why || '')}</span></li>`).join('')}</ul>
   <h3>Think and discuss</h3><ul>${t.discuss.map(d => `<li>${escape(d.en)}</li>`).join('')}</ul>
   <h3>Connect to our country</h3><p>${escape(t.identity.en)}</p>
   <h3>My own notes</h3><textarea class="tb-mynotes" placeholder="Write your own notes here. They are saved on this device." aria-label="My own notes">${escape(mine)}</textarea>
  </article><div class="tb-toolbar"><button type="button" class="tb-chip" data-act="copy">${I.copy} Copy notes</button><button type="button" class="tb-chip" data-act="print">${I.print} Print</button></div>`);
  root.addEventListener('input', e => { if (e.target.classList.contains('tb-mynotes')) { try { localStorage.setItem(key, e.target.value); } catch { /* optional */ } } }, { signal });
  root.addEventListener('click', e => {
   const el = e.target.closest('[data-act]'); if (!el) return;
   if (el.dataset.act === 'hear') hear(el.dataset.text);
   else if (el.dataset.act === 'print') window.print();
   else if (el.dataset.act === 'copy') { const text = root.querySelector('.tb-doc').innerText; (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => { el.textContent = 'Copied'; }).catch(() => { el.textContent = 'Press Ctrl+C to copy'; }); }
  }, { signal });
 }

 /* ----- Quiz ----- */
 function quizPage(t) {
  let tracked = false;
  let questions = [], i = 0, score = 0, picked = null, missed = [], phase = 'setup';
  const make = n => { const { mean, find: findQ } = wordChecks(t); const all = shuffle([...t.questions.map(normQ).map(mixQ).map(q => ({ k: 'q', ...q })), ...pairQuestions(t), ...shuffle(t.words).slice(0, 6).map((w, k) => (k % 2 ? findQ(w) : mean(w)))]); return n === 'all' ? all : all.slice(0, Number(n)); };
  const draw = () => {
   if (phase === 'setup') return frame(t, 'Quiz', 'Test yourself on everything in this course.', `<div class="tb-setup"><p class="tb-lead">How many questions?</p><div class="tb-chips">${['5', '10', 'all'].map(n => `<button type="button" class="tb-chip" data-act="start" data-n="${n}">${n === 'all' ? 'All questions' : n + ' questions'}</button>`).join('')}</div></div>`);
   if (phase === 'done') { const pct = Math.round(100 * score / questions.length); if (!tracked) { tracked = true; void rewardTrack('quiz', { pct, target: t.id }); } return frame(t, 'Quiz', 'Your result', `<div class="tb-result"><div class="tb-badge">${pct >= 80 ? '&#9733;' : '&#10003;'}</div><h2>${score} of ${questions.length} correct</h2><p class="tb-muted">${pct >= 80 ? 'Excellent work.' : pct >= 50 ? 'Good progress. A little more practice will help.' : 'Keep going. Review the topics and try again.'}</p>${missed.length ? `<h3>Review these</h3>${missed.map(m => `<div class="tb-miss"><b>${escape(m.ar ? m.ar + '  ' : '')}${escape(m.en)}</b><p>${escape(m.options[m.answer])}. ${escape(m.why || '')}</p></div>`).join('')}` : ''}<div class="tb-toolbar"><button type="button" class="tb-go" data-act="again">Try again</button><a class="tb-go ghost" href="#teach/${t.id}">Back to course</a></div></div>`); }
   const b = questions[i], locked = picked !== null;
   frame(t, 'Quiz', `Question ${i + 1} of ${questions.length}`, `<div class="tb-qbar"><i style="width:${Math.round(100 * i / questions.length)}%"></i></div><div class="tb-block">${qHead(b)}${optionsHtml(b, locked ? picked : undefined, i, 'qpick')}${why(b, locked ? picked : undefined)}</div>${locked ? `<div class="tb-toolbar"><button type="button" class="tb-go" data-act="qnext">${i + 1 < questions.length ? 'Next question' : 'See result'}</button></div>` : '<p class="tb-hint">' + pressHint(b) + '</p>'}`);
  };
  const choose = k => { if (picked !== null) return; const b = questions[i]; picked = k; if (k === b.answer) score++; else missed.push(b); draw(); const text = b.options[b.answer]; if (isAr(text)) hear(text); };
  root.addEventListener('click', e => {
   const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act;
   if (a === 'hear') hear(el.dataset.text);
   else if (a === 'start') { questions = make(el.dataset.n); i = 0; score = 0; picked = null; missed = []; phase = 'run'; draw(); }
   else if (a === 'qpick') choose(Number(el.dataset.k));
   else if (a === 'qnext') { picked = null; if (i + 1 < questions.length) i++; else phase = 'done'; draw(); }
   else if (a === 'again') { phase = 'setup'; draw(); }
  }, { signal });
  document.addEventListener('keydown', e => { if (phase === 'run' && /^[1-9]$/.test(e.key) && !e.target.closest?.('input,textarea')) choose(Number(e.key) - 1); else if (phase === 'run' && e.key === 'Enter' && picked !== null) root.querySelector('[data-act=qnext]')?.click(); }, { signal });
  draw();
 }

 /* ----- Flashcards ----- */
 function cardsPage(t) {
  let deck = shuffle(t.words), i = 0, known = 0, missed = [], flipped = false, phase = 'run';
  const draw = () => {
   if (phase === 'done') return frame(t, 'Flashcards', 'Deck finished', `<div class="tb-result"><div class="tb-badge">&#10003;</div><h2>You knew ${known} of ${known + missed.length}</h2><div class="tb-toolbar">${missed.length ? '<button type="button" class="tb-go" data-act="redo">Study the ones you missed</button>' : ''}<button type="button" class="tb-go ghost" data-act="restart">Start over</button></div></div>`);
   const w = deck[i];
   frame(t, 'Flashcards', `Card ${i + 1} of ${deck.length}. Tap the card to flip it.`, `<div class="tb-qbar"><i style="width:${Math.round(100 * i / deck.length)}%"></i></div>
    <div class="tb-flipwrap"><button type="button" class="tb-flip ${flipped ? 'on' : ''}" data-act="flip" aria-label="Flip card"><span class="face front"><span class="tb-ar big" lang="ar" dir="rtl">${escape(w.ar)}</span></span><span class="face back"><span class="tb-flip-en">${escape(w.en)}</span></span></button></div>
    <div class="tb-toolbar"><button type="button" class="tb-chip" data-act="hear" data-text="${escape(w.ar)}">${I.speaker} Listen</button><button type="button" class="tb-chip" data-act="shuf">${I.shuffle} Shuffle</button></div>
    <div class="tb-toolbar"><button type="button" class="tb-go ghost" data-act="again">Still learning</button><button type="button" class="tb-go" data-act="know">I know this</button></div><p class="tb-hint">Space flips the card. Left arrow: still learning. Right arrow: I know this.</p>`);
  };
  const move = got => { if (got) known++; else missed.push(deck[i]); flipped = false; if (i + 1 < deck.length) i++; else phase = 'done'; draw(); };
  root.addEventListener('click', e => {
   const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act;
   if (a === 'flip') { flipped = !flipped; root.querySelector('.tb-flip')?.classList.toggle('on', flipped); if (flipped) { } }
   else if (a === 'hear') hear(el.dataset.text); else if (a === 'know') move(true); else if (a === 'again') move(false);
   else if (a === 'shuf') { deck = shuffle(deck); i = 0; known = 0; missed = []; flipped = false; draw(); }
   else if (a === 'redo') { deck = shuffle(missed); i = 0; known = 0; missed = []; flipped = false; phase = 'run'; draw(); }
   else if (a === 'restart') { deck = shuffle(t.words); i = 0; known = 0; missed = []; flipped = false; phase = 'run'; draw(); }
  }, { signal });
  document.addEventListener('keydown', e => { if (phase !== 'run' || e.target.closest?.('input,textarea')) return; if (e.key === ' ' && !e.target.closest?.('button,a')) { e.preventDefault(); root.querySelector('[data-act=flip]')?.click(); } else if (e.key === 'ArrowRight') move(true); else if (e.key === 'ArrowLeft') move(false); }, { signal });
  draw();
 }

 /* ----- Podcast: the lesson read aloud ----- */

 function talkPage(t) {
  frame(t, 'Talk', 'Chat with a partner in Arabic. Pick what you would say, like a real conversation.', '<div id="talk-host"></div>');
  const host = root.querySelector('#talk-host');
  let stop = () => {};
  const start = () => { stop(); stop = mountTalk(host, { course: t, speak, stopAudio, escape, level: levelOf(getState()), onDone: r => { void rewardTrack('talk', { target: t.id, stars: r.stars }).then(paid => { if (document.body.dataset.style !== 'focus') celebrate({ kind: 'lesson', mark: '★'.repeat(r.stars), kicker: 'Conversation complete', title: r.mistakes === 0 ? 'A perfect conversation' : 'Nice talking with you', sub: t.title, xp: paid }); }); } }); };
  host.addEventListener('talk-again', start);
  host.addEventListener('click', e => { if (e.target.closest('.tk-done')) location.hash = '#teach/' + t.id; }, { signal });
  cleanup = () => stop();
  start();
 }
 function gamesPage(t) {
  const lines = (t.reading?.lines || []).filter(l => l.ar && l.ar.trim().split(/\s+/).length >= 2 && l.ar.length < 70);
  const cards = GAMES.filter(g => g.kind !== 'build' || lines.length).map(g => '<button type="button" class="tb-gcard" data-game="' + g.kind + '"><b>' + escape(g.title) + '</b><small>' + escape(g.blurb) + '</small></button>').join('');
  frame(t, 'Games', 'Quick games with the words from this course. Each one earns a little XP once a day.', '<div class="tb-games" id="g-list">' + cards + '</div><div class="tb-gstage" id="g-stage"></div>');
  const stage = root.querySelector('#g-stage'), list = root.querySelector('#g-list');
  let stop = () => {};
  const play = kind => {
   stop(); list.hidden = true;
   stop = mountGame(stage, { kind, words: t.words.map(w => ({ ar: w.ar, en: w.en })), lines: lines.map(l => ({ ar: l.ar, en: l.en })), speak, stopAudio, onDone: r => {
    void rewardTrack('game', { target: t.id + '-' + kind, stars: r.stars }).then(paid => { if (r.stars >= 2 && document.body.dataset.style !== 'focus') celebrate({ kind: 'lesson', mark: '★'.repeat(r.stars), kicker: 'Game complete', title: GAMES.find(g => g.kind === kind)?.title || 'Nice game', sub: t.title, xp: paid }); });
    stop(); stage.innerHTML = ''; list.hidden = false; } });
  };
  root.querySelector('#g-list').addEventListener('click', e => { const b = e.target.closest('[data-game]'); if (b) play(b.dataset.game); }, { signal });
  cleanup = () => stop();
 }
 function podcastPage(t) {
  const script = [{ lang: 'en', text: `${t.title}. Grade ${t.grade}.`, label: 'Introduction' }];
  t.words.forEach(w => { script.push({ lang: 'ar', text: w.ar, label: w.en }); script.push({ lang: 'en', text: w.en, label: '' }); });
  t.reading.lines.forEach(l => { script.push({ lang: 'ar', text: l.ar, label: t.reading.title.en }); script.push({ lang: 'en', text: l.en, label: '' }); });
  let at = 0, playing = false, slow = false, token = 0;
  const say = (item, done) => { try { stopAudio(); } catch { /* idle */ } if (item.lang === 'ar') speak(item.text, 'ar', true, slow, done, persona.pitch, persona.voice); else speak(item.text, 'en', true, false, done); };
  const paint = () => { root.querySelectorAll('.tb-script li').forEach((li, k) => li.classList.toggle('now', k === at)); const b = root.querySelector('[data-act=toggle]'); if (b) b.innerHTML = playing ? I.pause : I.play; const bar = root.querySelector('.tb-qbar i'); if (bar) bar.style.width = Math.round(100 * at / script.length) + '%'; root.querySelector('.tb-script li.now')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const run = () => { const my = ++token; const step = () => { if (!alive || my !== token || !playing) return; if (at >= script.length) { playing = false; at = 0; paint(); return; } paint(); say(script[at], () => setTimeout(() => { if (my === token && playing) { at++; step(); } }, 350)); }; step(); };
  frame(t, 'Podcast', 'Listen to this lesson: the key words, then the reading.', `<div class="tb-qbar"><i style="width:0"></i></div>
   <div class="tb-player-bar"><button type="button" class="tb-round" data-act="prev" aria-label="Previous">${I.prev}</button><button type="button" class="tb-round big" data-act="toggle" aria-label="Play or pause">${I.play}</button><button type="button" class="tb-round" data-act="next" aria-label="Next">${I.next}</button><button type="button" class="tb-chip" data-act="slow" aria-pressed="false">Slow Arabic</button></div>
   <ol class="tb-script">${script.map((s, k) => `<li data-k="${k}" class="${s.lang}"><button type="button" data-act="jump" data-k="${k}"><span ${s.lang === 'ar' ? 'class="tb-ar" lang="ar" dir="rtl"' : ''}>${escape(s.text)}</span>${s.label && s.lang === 'ar' ? `<small>${escape(s.label)}</small>` : ''}</button></li>`).join('')}</ol>`);
  root.addEventListener('click', e => {
   const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act;
   if (a === 'toggle') { playing = !playing; if (playing) run(); else { token++; try { stopAudio(); } catch { /* idle */ } paint(); } }
   else if (a === 'next') { at = Math.min(script.length - 1, at + 1); token++; if (playing) run(); else paint(); }
   else if (a === 'prev') { at = Math.max(0, at - 1); token++; if (playing) run(); else paint(); }
   else if (a === 'jump') { at = Number(el.dataset.k); playing = true; token++; run(); }
   else if (a === 'slow') { slow = !slow; el.setAttribute('aria-pressed', String(slow)); }
  }, { signal });
  cleanup = () => { token++; };
  paint();
 }

 /* ----- Source ----- */
 function sourcePage(t) {
  const kind = t.source === 'Textbook' ? 'School textbook' : t.source === 'Teacher course' ? 'Uploaded by your teacher' : 'Teacher presentation';
  const note = t.source === 'Textbook' ? 'Built from the UAE Ministry of Education Arabic textbook series for non-native speakers. The passages and dictionary words follow the book, and the questions come from the book or from its answer keys.'
   : t.source === 'Teacher course' ? 'Your teacher uploaded study material and reviewed this course before sharing it with you.' : 'Built from the Arabic department’s lesson presentation, using its objectives, vocabulary, activities and answers.';
  frame(t, 'Source', 'Where this course comes from.', `<div class="tb-doc"><dl class="tb-facts"><dt>Type</dt><dd>${escape(kind)}</dd><dt>Grade</dt><dd>${t.grade}</dd><dt>Unit</dt><dd>${escape(t.unit || '')}</dd><dt>Length</dt><dd>${t.minutes} minutes, ${buildCourse(t).length} topics</dd><dt>Status</dt><dd>${t.review ? 'Draft: waiting for a teacher to check it' : 'Checked and ready'}</dd></dl><p>${escape(note)}</p>
   <h3>Key ideas from the material</h3><ul>${t.objectives.map(o => `<li>${escape(o.en)}</li>`).join('')}</ul>${t.review ? '<p class="tb-draft-note">This course was prepared from scanned pages, so the Arabic may contain small mistakes. Tell your teacher if something looks wrong.</p>' : ''}</div>`);
 }

 /* ----- start ----- */
 (async () => {
  const id = root.dataset.id, arg = root.dataset.sec;
  if (!id) { await loadPublished(); if (alive) homePage(); return; }
  let t = find(id);
  if (!t) { await loadPublished(); t = find(id); }
  if (!alive) return;
  if (!t) { root.innerHTML = '<div class="tb-page"><h1>Course not found</h1><a class="tb-go" href="#home">Back to courses</a></div>'; return; }
  const course = buildCourse(t);
  if (arg === '') coursePage(t, course);
  else if (TOOLS.includes(arg)) ({ notes: notesPage, quiz: quizPage, flashcards: cardsPage, talk: talkPage, games: gamesPage, podcast: podcastPage, source: sourcePage })[arg](t);
  else {
   const n = Number(arg), done = new Set(progressOf(t.id).done), open = n === 0 || done.has(n - 1) || done.has(n) || serverDone().has(t.id);
   if (Number.isInteger(n) && n >= 0 && n < course.length && open) player(t, course, n); else coursePage(t, course);
  }
 })();
 return () => { alive = false; abort.abort(); cleanup(); setLayla(null); try { stopAudio(); } catch { /* idle */ } };
}
