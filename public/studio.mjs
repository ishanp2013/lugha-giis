/* Teacher studio: upload material, AI drafts a course, the teacher reviews, edits and approves before students see it. */
const GRADES = ['KG', ...Array.from({ length: 12 }, (_, i) => 'Grade ' + (i + 1))];
const TYPES = ['pptx', 'docx', 'pdf', 'txt', 'md'];
const TOPICS = ['Getting started', 'Key words', 'Read and listen', 'Practice', 'Think and discuss', 'Final quiz'];
const BLANK = { words: { ar: '', en: '', emoji: '' }, 'reading.lines': { ar: '', en: '' }, discuss: { ar: '', en: '' }, objectives: { ar: '', en: '' } };

const getPath = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
function setPath(o, p, v) {
 const keys = p.split('.');
 const last = keys.pop();
 const target = keys.reduce((a, k) => a?.[k], o);
 if (target) target[last] = v;
}
const ext = name => (/\.([a-z0-9]+)$/i.exec(name)?.[1] || '').toLowerCase();
const readBase64 = file => new Promise((resolve, reject) => {
 const r = new FileReader();
 r.onload = () => resolve(String(r.result).split(',')[1] || '');
 r.onerror = () => reject(new Error('Could not read ' + file.name + '.'));
 r.readAsDataURL(file);
});
const size = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
const date = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); };

export function mountStudio(root, ctx) {
 const { escape: e, notify } = ctx;
 /* Practice mode (demo teacher): the AI works, but nothing is saved or published and drafts vanish on refresh. */
 const practice = ctx.demo ? [] : null;
 const practiceFetch = async (path, body) => {
  const res = await fetch('/api/studio-try/' + path.replace(/^studio\//, ''), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const out = await res.json();
  if (!res.ok) throw Object.assign(new Error(out.error || 'Please try again.'), { status: res.status });
  return out;
 };
 async function practiceApi(path, body) {
  if (path === 'studio/generate') { const out = await practiceFetch(path, body); practice.unshift(out.draft); return out; }
  if (path === 'studio/ocr' || path === 'studio/revise') return practiceFetch(path, body);
  if (path === 'studio/drafts') return { courses: practice.map(d => ({ id: d.id, title: d.course.title, titleAr: d.course.titleAr || '', grade: d.course.grade, status: d.status || 'draft', updated: new Date().toISOString() })) };
  if (path === 'studio/draft') { const d = practice.find(x => x.id === body.id); if (!d) throw new Error('Chapter not found.'); return { draft: d }; }
  if (path === 'studio/save') { const d = practice.find(x => x.id === body.id); if (!d) throw new Error('Chapter not found.'); d.course = { ...body.course, grade: Number.isInteger(body.grade) ? body.grade : d.course.grade }; return { draft: d }; }
  if (path === 'studio/delete') { const k = practice.findIndex(x => x.id === body.id); if (k >= 0) practice.splice(k, 1); return { ok: true }; }
  if (path === 'studio/rooms') return { rooms: [] };
  if (path === 'studio/publish') {
   const d = practice.find(x => x.id === body.id); if (!d) throw new Error('Chapter not found.');
   d.status = body.publish ? 'published' : 'draft';
   try {
    const all = JSON.parse(localStorage.getItem('lugha-practice-published') || '[]').filter(x => x.id !== d.id);
    if (body.publish) all.push({ ...d.course, id: d.id, review: false });
    localStorage.setItem('lugha-practice-published', JSON.stringify(all.slice(-20)));
   } catch { /* storage full or blocked */ }
   return { draft: d };
  }
  throw new Error('Practice mode: this action needs a real administrator account.');
 }
 const api = practice ? practiceApi : ctx.api;
 if (!document.querySelector('link[data-studio-css]')) {
  const link = document.createElement('link');
  link.rel = 'stylesheet'; link.href = '/studio.css'; link.dataset.studioCss = '';
  document.head.appendChild(link);
 }
 let alive = true, screen = 'list', courses = null, listError = '', confirmDel = '';
 let notes = '', grade = 5, title = '', formError = '', instructions = '';
 let mode = 'one', docs = [], chapters = [], chapterSize = 18000, ocrOn = true, results = [], gen = null, docSeq = 0, lib = null;
 let aiBusy = false, aiText = '', aiScope = '', aiNote = '', undo = [];
 let draft = null, dirty = false, saving = false, dialog = null, rooms = [];

 const say = m => { try { notify(m); } catch {} };
 const fail = err => err?.message || 'Something went wrong. Please try again.';
 const badge = s => s === 'published'
  ? '<span class="st-badge pub">Published</span>'
  : '<span class="st-badge draft">Draft, students cannot see this yet</span>';

 /* ---------- list ---------- */
 async function loadList() {
  try { courses = (await api('studio/drafts', {})).courses; listError = ''; } catch (err) { courses = []; listError = fail(err); }
  if (alive && screen === 'list') render();
 }
 function listView() {
  const rows = (courses || []).map(c => `<article class="st-row">
   <div class="st-row-main"><h3>${e(c.title)}</h3>${c.titleAr ? `<p class="st-ar" lang="ar" dir="rtl">${e(c.titleAr)}</p>` : ''}
   <p class="st-meta">${e(GRADES[c.grade] ?? '')} &middot; Updated ${e(date(c.updated))}</p></div>
   <div class="st-row-side">${badge(c.status)}
   <button class="st-btn" data-act="open" data-id="${e(c.id)}">${c.status === 'published' ? 'Open' : 'Review'}</button>
   ${confirmDel === c.id ? `<button class="st-btn danger" data-act="del-yes" data-id="${e(c.id)}">Delete for good</button><button class="st-btn quiet" data-act="del-no">Keep</button>`
    : `<button class="st-btn quiet" data-act="del" data-id="${e(c.id)}">Delete</button>`}</div></article>`).join('');
  return `<div class="st-head"><div><h1>Course studio</h1><p class="st-sub">Turn your slides, notes and textbook into chapters. You review everything before students see it.</p></div></div>
   ${listError ? `<p class="st-error" role="alert">${e(listError)}</p>` : ''}
   <button class="st-new" data-act="new"><span class="st-plus" aria-hidden="true">+</span><span><strong>New chapter</strong><small>Upload slides, documents or notes. We write the first draft.</small></span></button>
   <h2 class="st-h2">My chapters</h2>
   ${courses === null ? '<p class="st-muted">Loading...</p>' : rows || '<p class="st-muted">No chapters yet. Your first one takes about a minute.</p>'}`;
 }

  /* ---------- new course ---------- */
 const SIZES = [['Short topics', 8000], ['Medium topics', 18000], ['Long topics', 24000]];
 const docPct = d => d.total ? Math.min(100, Math.round(100 * d.done / d.total)) : 5;
 const docStatus = d => {
  if (d.status === 'reading') return e(d.message || 'Reading...');
  if (d.status === 'error') return `<span class="st-err">${e(d.error)}</span>`;
  const x = d.doc, unit = x.type === 'pptx' ? 'slides' : x.type === 'pdf' ? 'pages' : 'sections', left = x.scannedPages - x.ocrPages;
  return e(x.units.length + ' ' + unit + (x.ocrPages ? ', ' + x.ocrPages + ' read with AI' : '') + (left > 0 ? ', ' + left + ' scanned pages not read' : '') + (x.warnings.length ? '. ' + x.warnings[0] : ''));
 };
 const docRow = d => `<li class="st-doc" data-doc="${d.id}"><span class="st-docname">${e(d.name)}</span><small>${e(size(d.bytes))}</small>
  <span class="st-docstat">${docStatus(d)}</span><button class="st-x" data-act="rmdoc" data-id="${d.id}" aria-label="Remove ${e(d.name)}">Remove</button>
  ${d.status === 'reading' ? `<div class="st-mini"><i style="width:${docPct(d)}%"></i></div>` : ''}</li>`;
 function chapterPlanner() {
  if (!chapters.length) return '';
  const rows = chapters.map((c, i) => `<li class="st-chap"><input type="checkbox" data-chap="${i}"${c.include ? ' checked' : ''} aria-label="Include ${e(c.title)}">
   <input class="st-chap-title" data-chaptitle="${i}" value="${e(c.title)}" maxlength="100" aria-label="Chapter title"><small>${e(c.range)} &middot; ${c.chars.toLocaleString()} characters</small></li>`).join('');
  return `<section class="st-chaps"><div class="st-chaps-head"><h2 class="st-h2">Chapters to create (${chapters.filter(c => c.include).length} of ${chapters.length})</h2>
   <div class="st-chaps-tools"><label class="st-f inline"><span>Size</span><select id="st-size">${SIZES.map(([l, v]) => `<option value="${v}"${v === chapterSize ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
   <button class="st-btn quiet" data-act="chap-all">Select all</button><button class="st-btn quiet" data-act="chap-none">Clear</button></div></div>
   <p class="st-muted">Each ticked row becomes one chapter draft. Rename them, or untick the ones you do not need. Every draft takes about a minute.</p><ul class="st-chaplist">${rows}</ul></section>`;
 }
 function genView() {
  return `<div class="st-wait" role="status" aria-live="polite"><h1>Writing your chapter drafts</h1>
   <div class="st-bar"><i style="width:${Math.round(100 * gen.i / gen.n)}%"></i></div>
   <p><b>${gen.i + 1} of ${gen.n}:</b> ${e(gen.title)}</p><p class="st-muted">Please keep this page open. Each chapter takes about a minute.</p></div>`;
 }
 function newView() {
  if (gen) return genView();
  const reading = docs.some(d => d.status === 'reading');
  const picked = mode === 'one' ? (docs.some(d => d.status === 'ready') || notes.trim() ? 1 : 0) : chapters.filter(c => c.include).length + (notes.trim() ? 1 : 0);
  return `<button class="st-back" data-act="home">&larr; My chapters</button>
   <div class="st-head"><div><h1>New chapter</h1><p class="st-sub">Add your teaching material. Nothing is shown to students until you approve it.</p></div></div>
   <div class="st-modes" role="radiogroup" aria-label="What are you adding?">
    <button class="st-mode${mode === 'one' ? ' on' : ''}" role="radio" aria-checked="${mode === 'one'}" data-act="mode" data-mode="one"><strong>One chapter</strong><small>Everything you upload below is ONE chapter. Slides, notes and textbook pages are combined.</small></button>
    <button class="st-mode${mode === 'many' ? ' on' : ''}" role="radio" aria-checked="${mode === 'many'}" data-act="mode" data-mode="many"><strong>Many chapters (a whole book)</strong><small>We split the files into chapters and make one draft for each.</small></button></div>
   <div class="st-drop" id="st-drop" tabindex="0" role="button" aria-label="Choose files to upload" data-act="browse">
    <strong>Drop your slides, textbooks or notes here</strong>
    <span>PPTX, DOCX, PDF, TXT or MD. Up to 30 files, 1 GB each. ${mode === 'many' ? 'The files are split into chapters for you.' : 'All files become one chapter.'}</span>
    <span class="st-link">or click to browse</span>
    <input type="file" id="st-file" multiple accept=".pptx,.docx,.pdf,.txt,.md" hidden></div>
   <label class="st-check"><input type="checkbox" id="st-ocr"${ocrOn ? ' checked' : ''}> Read scanned pages (pictures of text) with AI, up to 150 pages per file</label>
   ${docs.length ? `<ul class="st-files">${docs.map(docRow).join('')}</ul>` : ''}
   ${mode === 'many' ? chapterPlanner() : oneNotice()}
   <label class="st-f"><span>Or paste your notes</span><textarea id="st-notes" rows="5" placeholder="Paste text from your lesson plan, worksheet or textbook">${e(notes)}</textarea></label>
   <label class="st-f"><span>Tell the AI what you want (optional)</span><textarea id="st-instr" rows="3" maxlength="800" placeholder="For example: keep it very simple, focus on food words, add a short dialogue.">${e(instructions)}</textarea></label>
   <div class="st-two"><label class="st-f"><span>Grade</span><select id="st-grade">${GRADES.map((g, i) => `<option value="${i}"${i === grade ? ' selected' : ''}>${e(g)}</option>`).join('')}</select></label>
   <label class="st-f"><span>Chapter title (optional)</span><input id="st-title" maxlength="100" value="${e(title)}" placeholder="We will suggest one"></label></div>
   ${formError ? `<p class="st-error" role="alert">${e(formError)}</p>` : ''}
   <button class="tb-go st-go" data-act="generate"${reading || !picked ? ' disabled' : ''}>${reading ? 'Reading your files...' : picked > 1 ? 'Create ' + picked + ' chapter drafts' : 'Create my chapter draft'}</button>`;
 }
 function resultsView() {
  const ok = results.filter(r => r.ok), bad = results.filter(r => !r.ok);
  return `<button class="st-back" data-act="home">&larr; My chapters</button>
   <div class="st-head"><div><h1>${ok.length} draft${ok.length === 1 ? '' : 's'} ready</h1><p class="st-sub">Open each one to check it, ask the AI to change it, preview it as a student, then publish.</p></div></div>
   ${ok.map(r => `<article class="st-row"><div class="st-row-main"><h3>${e(r.draft.course.title)}</h3><p class="st-meta">${e(GRADES[r.draft.course.grade] ?? '')}</p></div>
    <div class="st-row-side">${badge('draft')}<button class="st-btn" data-act="open" data-id="${e(r.draft.id)}">Review</button></div></article>`).join('')}
   ${bad.length ? `<h2 class="st-h2">Could not create ${bad.length}</h2>${bad.map(r => `<p class="st-error" role="alert"><b>${e(r.title)}:</b> ${e(r.error)}</p>`).join('')}<button class="st-btn" data-act="retry">Try the failed ones again</button>` : ''}`;
 }
 const CAP = 48000;
 const CH_RE = /^\s*((?:chapter|unit|lesson)\s+(?:\d+|[ivxl]+)\b)/gim;
 function seenChapters() {
  const set = new Set();
  for (const d of docs) if (d.status === 'ready') for (const u of d.doc.units) for (const m of String(u.text || '').matchAll(CH_RE)) set.add(m[1].toLowerCase().replace(/\s+/g, ' '));
  return set.size;
 }
 function oneText() {
  const ready = docs.filter(d => d.status === 'ready');
  const full = ready.map(d => lib.chapterText(d.doc, 0, d.doc.units.length - 1));
  const noteLen = Math.min(notes.trim().length, CAP / 4), total = full.reduce((n, t) => n + t.length, 0) + noteLen;
  const share = total > CAP ? (CAP - noteLen) / Math.max(1, total - noteLen) : 1;
  const parts = ready.map((d, i) => '=== FILE: ' + d.name + ' ===\n' + (share < 1 ? full[i].slice(0, Math.floor(full[i].length * share)) : full[i]));
  if (noteLen) parts.push('=== TEACHER NOTES ===\n' + notes.trim().slice(0, noteLen));
  return { text: parts.join('\n\n'), trimmed: share < 1 };
 }
 function oneNotice() {
  const n = seenChapters(), big = docs.some(d => d.status === 'ready') && oneText().trimmed;
  return (n >= 2 ? '<p class="st-warn" role="alert"><b>These files look like ' + n + ' different chapters.</b> In "One chapter" mode they would be mixed into a single chapter. <button class="st-link-btn" data-act="mode" data-mode="many">Switch to Many chapters</button></p>' : '')
   + (big ? '<p class="st-warn" role="alert">There is more material than one chapter can hold, so every file is shortened evenly. For a very large book use "Many chapters".</p>' : '');
 }
 async function loadLib() { return lib ??= await import('/studio-files.mjs'); }
 function rebuildChapters() {
  const old = new Map(chapters.map(c => [c.key, c]));
  const fresh = [];
  for (const d of docs) {
   if (d.status !== 'ready') continue;
   for (const ch of lib.autoChapters(d.doc, { maxChars: chapterSize })) {
    const key = d.id + ':' + ch.from + '-' + ch.to, prev = old.get(key), a = d.doc.units[ch.from], z = d.doc.units[ch.to];
    fresh.push({ key, d: d.id, from: ch.from, to: ch.to, chars: ch.chars, isNew: !prev, title: prev ? prev.title : ((docs.filter(x => x.status === 'ready').length > 1 ? d.name.replace(/\.[^.]+$/, '') + ': ' : '') + ch.title).slice(0, 100), include: prev ? prev.include : ch.chars >= 20, range: ch.from === ch.to ? a.label : a.label + ' to ' + z.label });
   }
  }
  const added = fresh.filter(c => c.isNew);
  if (fresh.length > 8 && added.length === fresh.length) fresh.forEach(c => { c.include = false; });
  chapters = fresh;
 }
 function paintDoc(d) {
  const li = root.querySelector(`[data-doc="${d.id}"]`); if (!li) return;
  const bar = li.querySelector('.st-mini i'); if (bar) bar.style.width = docPct(d) + '%';
  const s = li.querySelector('.st-docstat'); if (s) s.textContent = d.message || '';
 }
 async function readOne(d, file) {
  try {
   d.doc = await lib.readDocument(file, {
    onProgress: p => { d.done = p.done; d.total = p.total; d.message = p.message || ''; paintDoc(d); },
    ocr: ocrOn ? async images => (await api('studio/ocr', { images })).texts : undefined
   });
   d.status = 'ready';
  } catch (err) { d.status = 'error'; d.error = fail(err); }
  if (!alive) return;
  if (d.status === 'ready') rebuildChapters();
  if (screen === 'new' && !gen) render(keepScroll());
 }
 async function addFiles(list) {
  formError = '';
  try { await loadLib(); } catch { formError = 'Could not load the file reader. Refresh the page and try again.'; return render(); }
  for (const f of list) {
   if (!TYPES.includes(ext(f.name))) { formError = f.name + ' is not supported. Use PPTX, DOCX, PDF, TXT or MD.'; continue; }
   if (f.size > lib.MAX_FILE_BYTES) { formError = f.name + ' is over 1 GB.'; continue; }
   if (docs.length >= lib.MAX_FILES) { formError = 'You can add up to ' + lib.MAX_FILES + ' files.'; break; }
   if (docs.some(x => x.name === f.name && x.bytes === f.size)) continue;
   const d = { id: 'd' + (++docSeq), name: f.name, bytes: f.size, status: 'reading', done: 0, total: 0, message: 'Starting...', doc: null, error: '' };
   docs.push(d);
   void readOne(d, f);
  }
  render();
 }
 function stopTimers() {}
 async function runJobs(jobs) {
  const out = [];
  gen = { i: 0, n: jobs.length, title: jobs[0].title }; render();
  for (let i = 0; i < jobs.length; i++) {
   if (!alive) return out;
   gen.i = i; gen.title = jobs[i].title; render();
   try {
    const res = await api('studio/generate', { title: jobs[i].title, grade, text: jobs[i].text, instructions: instructions.trim() });
    out.push({ ok: true, title: jobs[i].title, draft: res.draft, job: jobs[i] });
   } catch (err) {
    out.push({ ok: false, title: jobs[i].title, error: fail(err), job: jobs[i] });
    if (/too many/i.test(fail(err))) { for (const j of jobs.slice(i + 1)) out.push({ ok: false, title: j.title, error: 'Skipped because of the hourly limit. Try again later.', job: j }); break; }
   }
  }
  gen = null;
  return out;
 }
 async function generate() {
  notes = root.querySelector('#st-notes')?.value ?? notes;
  title = root.querySelector('#st-title')?.value ?? title;
  instructions = root.querySelector('#st-instr')?.value ?? instructions;
  const jobs = mode === 'one' ? [] : chapters.filter(c => c.include).map(c => ({ title: c.title, text: lib.chapterText(docs.find(x => x.id === c.d).doc, c.from, c.to) }));
  if (mode === 'one') { if (docs.some(d => d.status === 'ready') || notes.trim()) jobs.push({ title: title.trim(), text: oneText().text }); }
  else if (notes.trim()) jobs.push({ title: jobs.length ? 'Notes' : title.trim(), text: notes.trim() });
  if (!jobs.length) { formError = 'Add a file or paste some notes first.'; return render(); }
  if (jobs.length === 1 && title.trim()) jobs[0].title = title.trim();
  formError = '';
  results = await runJobs(jobs);
  if (!alive) return;
  const made = results.filter(r => r.ok);
  if (made.length) { docs = []; chapters = []; notes = ''; title = ''; instructions = ''; }
  if (results.length === 1 && made.length === 1) return openDraft(made[0].draft);
  if (!made.length) { formError = results[0]?.error || 'Something went wrong. Please try again.'; return render(); }
  screen = 'results'; render(); window.scrollTo?.(0, 0);
 }
 async function retryFailed() {
  const jobs = results.filter(r => !r.ok).map(r => r.job);
  if (!jobs.length) return;
  const kept = results.filter(r => r.ok);
  const again = await runJobs(jobs);
  if (!alive) return;
  results = kept.concat(again); render();
 }

/* ---------- review ---------- */
 function openDraft(d) { draft = d; dirty = false; dialog = null; undo = []; aiNote = ''; aiText = ''; aiScope = ''; screen = 'review'; render(); window.scrollTo?.(0, 0); }
 const f2 = (label, path, v, o = {}) => `<label class="st-f"><span>${e(label)}</span>${o.area
  ? `<textarea rows="${o.area}" data-path="${e(path)}"${o.ar ? ' dir="rtl" lang="ar"' : ''}>${e(v)}</textarea>`
  : `<input data-path="${e(path)}" value="${e(v)}"${o.ar ? ' dir="rtl" lang="ar"' : ''}>`}</label>`;
 const pair = (base, x, i) => `<div class="st-pair"><div class="st-two">${f2('Arabic', `${base}.${i}.ar`, x.ar, { ar: true })}${f2('English', `${base}.${i}.en`, x.en)}</div>
  <button class="st-x" data-act="rm" data-list="${base}" data-i="${i}" aria-label="Remove row ${i + 1}">Remove</button></div>`;
 const add = (list, label) => `<button class="st-btn ghost" data-act="add" data-list="${list}">${e(label)}</button>`;
 const AI_SCOPES = [['', 'Whole chapter'], ['words', 'Key words'], ['reading', 'Reading'], ['questions', 'Quiz questions'], ['objectives', 'Goals'], ['discuss', 'Discussion prompts']];
 const AI_IDEAS = ['Make it easier for younger students', 'Add 5 more quiz questions', 'Shorten the reading', 'Turn the reading into a dialogue', 'Add 3 more key words'];
 function aiPanel() {
  return `<section class="st-ai" aria-label="Ask the AI to change this chapter"><h2>Ask the AI to change something</h2>
   <p class="st-muted">Describe the change in your own words. You check the result and can undo it.</p>
   <div class="st-chips">${AI_IDEAS.map(x => `<button type="button" class="st-chip" data-act="ai-chip" data-text="${e(x)}">${e(x)}</button>`).join('')}</div>
   <textarea id="st-ai" rows="2" maxlength="1000" placeholder="For example: make the reading simpler and add 3 questions about prices."${aiBusy ? ' disabled' : ''}>${e(aiText)}</textarea>
   <div class="st-ai-row"><label class="st-f inline"><span>Change</span><select id="st-ai-scope"${aiBusy ? ' disabled' : ''}>${AI_SCOPES.map(([v, l]) => `<option value="${v}"${v === aiScope ? ' selected' : ''}>${e(l)}</option>`).join('')}</select></label>
   <button class="st-btn" data-act="ai-apply"${aiBusy ? ' disabled' : ''}>${aiBusy ? 'Changing...' : 'Apply change'}</button>
   ${undo.length ? '<button class="st-btn quiet" data-act="ai-undo">Undo last change</button>' : ''}</div>
   ${aiNote ? `<p class="st-note" role="status">${e(aiNote)}</p>` : ''}</section>`;
 }
 function reviewView() {
  const c = draft.course, pub = draft.status === 'published';
  const counts = [c.objectives.length + ' goals', c.words.length + ' words', c.reading.lines.length + ' lines', c.pairs.items.length + ' pairs', c.discuss.length + ' prompts', c.questions.length + ' questions'];
  return `<button class="st-back" data-act="home">&larr; My chapters</button>
  <div class="st-head"><div><h1>${pub ? 'Edit chapter' : 'Review your draft'}</h1><p class="st-sub">${pub ? 'Changes you save here are shown to students straight away.' : 'Check the content, fix anything that is wrong, then approve it for students.'}</p></div><div class="st-head-side">${badge(draft.status)}<button class="st-btn" data-act="preview">Preview as a student</button></div></div>
  ${aiPanel()}
  <div class="st-layout">
   <nav class="st-time" aria-label="Chapter topics"><ol>${TOPICS.map((t, i) => `<li><button data-act="jump" data-i="${i}"><b>${i + 1}</b><span>${e(t)}<small>${e(counts[i])}</small></span></button></li>`).join('')}</ol></nav>
   <div class="st-form">
    <section id="st-sec-0" class="st-sec"><h2>1. Getting started</h2>
     <label class="st-f"><span>Grade</span><select data-reviewgrade>${GRADES.map((g, i) => `<option value="${i}"${i === c.grade ? ' selected' : ''}>${e(g)}</option>`).join('')}</select></label>
     <div class="st-two">${f2('Title (English)', 'title', c.title)}${f2('Title (Arabic)', 'titleAr', c.titleAr, { ar: true })}</div>
     <h3>Objectives</h3>${c.objectives.map((x, i) => pair('objectives', x, i)).join('')}${add('objectives', 'Add objective')}
     <h3>Starter question</h3><div class="st-two">${f2('Arabic', 'starter.ar', c.starter.ar, { ar: true })}${f2('English', 'starter.en', c.starter.en)}</div></section>
    <section id="st-sec-1" class="st-sec"><h2>2. Key words</h2>
     ${c.words.map((x, i) => pair('words', x, i)).join('')}${add('words', 'Add word')}</section>
    <section id="st-sec-2" class="st-sec"><h2>3. Read and listen</h2>
     <div class="st-two">${f2('Reading title (Arabic)', 'reading.title.ar', c.reading.title.ar, { ar: true })}${f2('Reading title (English)', 'reading.title.en', c.reading.title.en)}</div>
     ${c.reading.lines.map((x, i) => pair('reading.lines', x, i)).join('')}${add('reading.lines', 'Add line')}</section>
    <section id="st-sec-3" class="st-sec"><h2>4. Practice</h2>
     <p class="st-muted">A matching game is built automatically from your key words (${c.pairs.items.length} pairs). Edit the key words above to change it.</p></section>
    <section id="st-sec-4" class="st-sec"><h2>5. Think and discuss</h2>
     ${c.discuss.map((x, i) => pair('discuss', x, i)).join('')}${add('discuss', 'Add prompt')}</section>
    <section id="st-sec-5" class="st-sec"><h2>6. Final quiz</h2>
     ${c.questions.map((q, i) => `<div class="st-q"><div class="st-q-head"><b>Question ${i + 1}</b><button class="st-x" data-act="rm" data-list="questions" data-i="${i}">Remove question</button></div>
      <div class="st-two">${f2('Question (Arabic)', `questions.${i}.q.ar`, q.q.ar, { ar: true })}${f2('Question (English)', `questions.${i}.q.en`, q.q.en)}</div>
      <fieldset class="st-opts"><legend>Options. Select the correct answer.</legend>${q.options.map((o, j) => `<div class="st-opt"><input type="radio" name="ans-${i}" value="${j}" data-path="questions.${i}.answer"${q.answer === j ? ' checked' : ''} aria-label="Option ${j + 1} is correct">
       <input data-path="questions.${i}.options.${j}" value="${e(o)}" aria-label="Option ${j + 1}">${q.options.length > 2 ? `<button class="st-x" data-act="rmopt" data-i="${i}" data-j="${j}" aria-label="Remove option ${j + 1}">Remove</button>` : ''}</div>`).join('')}
       ${q.options.length < 4 ? `<button class="st-btn ghost" data-act="addopt" data-i="${i}">Add option</button>` : ''}</fieldset>
      ${f2('Why this is right', `questions.${i}.why`, q.why)}</div>`).join('')}${add('questions', 'Add question')}</section>
   </div></div>
  <div class="st-sticky"><span class="st-dirty" id="st-dirty">${dirty ? 'Unsaved changes' : 'All changes saved'}</span>
   <button class="st-btn" data-act="save"${saving ? ' disabled' : ''}>${pub ? 'Save changes' : 'Save draft'}</button>
   ${pub ? '<button class="st-btn danger" data-act="unpublish">Unpublish</button>' : '<button class="tb-go st-go" data-act="approve">Approve and publish</button>'}</div>
  ${dialog ? dialogView() : ''}`;
 }
 function dialogView() {
  const c = draft.course;
  // say what is missing before the teacher presses publish, not after
  const missing = [[c.words.length, 4, 'key words'], [c.reading.lines.length, 4, 'reading lines'], [c.questions.length, 5, 'quiz questions']]
   .filter(([have, need]) => have < need).map(([have, need, what]) => `${need - have} more ${what}`);
  return `<div class="st-scrim" data-act="cancel"><div class="st-dialog" role="dialog" aria-modal="true" aria-labelledby="st-dt" data-stop>
   <h2 id="st-dt">Publish to students?</h2>
   <p>Students will be able to open this chapter and take its quiz. This is what they will see:</p>
   <ul class="st-sum"><li><b>${e(c.title)}</b></li><li>${e(GRADES[c.grade])}</li><li>${c.words.length} key words</li><li>${c.questions.length} quiz questions</li><li>${TOPICS.length} topics: ${e(TOPICS.join(', '))}</li></ul>
   <fieldset class="st-aud"><legend>Who can see it</legend>
    <label><input type="radio" name="aud" value="grade" checked> All students in ${e(GRADES[c.grade])}</label>
    ${rooms.map(r => `<label><input type="radio" name="aud" value="${e(r.id)}"> Classroom: ${e(r.name)}</label>`).join('')}</fieldset>
   ${missing.length ? `<p class="st-error" role="alert">Add ${missing.join(' and ')} before publishing. You can ask the AI to add them.</p>` : ''}
   ${dialog.error ? `<p class="st-error" role="alert">${e(dialog.error)}</p>` : ''}
   <div class="st-dact"><button class="st-btn" data-act="cancel">Cancel</button><button class="tb-go st-go" data-act="confirm"${dialog.busy || missing.length ? ' disabled' : ''}>${dialog.busy ? 'Publishing...' : 'Yes, publish to students'}</button></div></div></div>`;
 }
 const keepScroll = () => window.scrollY || 0;
 async function save(quiet) {
  if (saving) return false;
  saving = true; const btn = root.querySelector('[data-act=save]'); if (btn) btn.disabled = true;
  try {
   const total = c => c.words.length + c.reading.lines.length + c.questions.length;
   const before = total(draft.course);
   const out = await api('studio/save', { id: draft.id, course: draft.course, grade: draft.course.grade });
   draft = out.draft; dirty = false;
   const left = before - total(draft.course);
   if (!quiet) say(left > 0 ? 'Saved. ' + left + ' incomplete item' + (left > 1 ? 's were' : ' was') + ' left out.' : 'Draft saved.');
   return true;
  } catch (err) { say(fail(err)); return false; }
  finally { saving = false; if (alive && screen === 'review') render(keepScroll()); }
 }
 async function openDialog() {
  if (!(await save(true))) return;
  try { rooms = (await api('studio/rooms', {})).rooms || []; } catch { rooms = []; }
  if (!alive) return;
  dialog = { busy: false, error: '' };
  render(keepScroll());
  root.querySelector('.st-dialog [data-act=cancel]')?.focus();
 }
 async function confirmPublish() {
  const audience = root.querySelector('input[name=aud]:checked')?.value || 'grade';
  dialog.busy = true; dialog.error = ''; render(keepScroll());
  try {
   draft = (await api('studio/publish', { id: draft.id, publish: true, audience })).draft;
   dialog = null; say('Published. Students can now see this chapter.');
  } catch (err) { dialog.busy = false; dialog.error = fail(err); }
  if (alive) render(keepScroll());
 }
 async function unpublish() {
  try { draft = (await api('studio/publish', { id: draft.id, publish: false })).draft; say('Unpublished. Students can no longer see it.'); } catch (err) { say(fail(err)); }
  if (alive) render(keepScroll());
 }

 async function applyAi() {
  const text = (root.querySelector('#st-ai')?.value ?? aiText).trim();
  aiText = text;
  if (!text) { say('Tell the assistant what to change.'); return; }
  aiBusy = true; aiNote = ''; render(keepScroll());
  try {
   const out = await api('studio/revise', { id: draft.id, course: draft.course, instruction: text, scope: aiScope ? [aiScope] : [] });
   undo.push(JSON.stringify(draft.course)); if (undo.length > 10) undo.shift();
   draft.course = out.course; dirty = true; aiText = '';
   aiNote = 'Done. Check the changes below, then save. You can undo this.';
  } catch (err) { aiNote = ''; say(fail(err)); }
  aiBusy = false;
  if (alive && screen === 'review') render(keepScroll());
 }
 function undoAi() {
  const prev = undo.pop(); if (!prev) return;
  draft.course = JSON.parse(prev); dirty = true; aiNote = 'Undone.'; render(keepScroll());
 }
 function preview() {
  try {
   localStorage.setItem('lugha-preview-course', JSON.stringify({ ...draft.course, id: draft.id }));
   window.open(location.pathname + location.search + '#teach/preview-' + draft.id, '_blank');
  } catch { say('Could not open the preview.'); }
 }

 /* ---------- events ---------- */
 async function open(id) {
  try { openDraft((await api('studio/draft', { id })).draft); } catch (err) { say(fail(err)); }
 }
 function mark() { dirty = true; const d = root.querySelector('#st-dirty'); if (d) d.textContent = 'Unsaved changes'; }
 function onClick(ev) {
  const t = ev.target.closest('[data-act]');
  if (!t || !root.contains(t)) return;
  const act = t.dataset.act, i = Number(t.dataset.i), list = t.dataset.list;
  if (act === 'browse') { if (ev.target.id !== 'st-file') root.querySelector('#st-file')?.click(); }
  else if (act === 'mode') { notes = root.querySelector('#st-notes')?.value ?? notes; title = root.querySelector('#st-title')?.value ?? title; instructions = root.querySelector('#st-instr')?.value ?? instructions; mode = t.dataset.mode === 'many' ? 'many' : 'one'; render(keepScroll()); }
  else if (act === 'new') { screen = 'new'; formError = ''; render(); }
  else if (act === 'home') {
   if (dirty && !window.confirm('You have unsaved changes. Leave without saving?')) return;
   screen = 'list'; draft = null; dirty = false; dialog = null; render(); loadList();
  }
  else if (act === 'rmdoc') { docs = docs.filter(d => d.id !== t.dataset.id); rebuildChapters(); render(keepScroll()); }
  else if (act === 'chap-all') { chapters.forEach(c => { c.include = true; }); render(keepScroll()); }
  else if (act === 'chap-none') { chapters.forEach(c => { c.include = false; }); render(keepScroll()); }
  else if (act === 'retry') retryFailed();
  else if (act === 'ai-apply') applyAi();
  else if (act === 'ai-undo') undoAi();
  else if (act === 'ai-chip') { aiText = t.dataset.text; const ta = root.querySelector('#st-ai'); if (ta) { ta.value = aiText; ta.focus(); } }
  else if (act === 'preview') preview();
  else if (act === 'generate') generate();
  else if (act === 'open') open(t.dataset.id);
  else if (act === 'del') { confirmDel = t.dataset.id; render(); }
  else if (act === 'del-no') { confirmDel = ''; render(); }
  else if (act === 'del-yes') {
   api('studio/delete', { id: t.dataset.id }).then(() => { confirmDel = ''; courses = (courses || []).filter(c => c.id !== t.dataset.id); if (alive) render(); }).catch(err => say(fail(err)));
  }
  else if (act === 'jump') root.querySelector('#st-sec-' + i)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  else if (act === 'add') {
   getPath(draft.course, list).push(list === 'questions' ? { q: { ar: '', en: '' }, options: ['', ''], answer: 0, why: '' } : { ...BLANK[list] });
   mark(); render(keepScroll());
  }
  else if (act === 'rm') { getPath(draft.course, list).splice(i, 1); mark(); render(keepScroll()); }
  else if (act === 'addopt') { draft.course.questions[i].options.push(''); mark(); render(keepScroll()); }
  else if (act === 'rmopt') {
   const q = draft.course.questions[i], j = Number(t.dataset.j);
   q.options.splice(j, 1);
   q.answer = q.answer === j ? 0 : q.answer > j ? q.answer - 1 : q.answer;
   mark(); render(keepScroll());
  }
  else if (act === 'save') save();
  else if (act === 'approve') openDialog();
  else if (act === 'cancel') { if (t.classList.contains('st-scrim') && ev.target !== t) return; dialog = null; render(keepScroll()); }
  else if (act === 'confirm') confirmPublish();
  else if (act === 'unpublish') unpublish();
 }
 function onInput(ev) {
  const t = ev.target;
  if (screen === 'new') {
   if (t.id === 'st-notes') { notes = t.value; const g = root.querySelector('[data-act=generate]'); if (g && !docs.some(d => d.status === 'reading')) g.disabled = !(mode === 'one' ? (docs.some(d => d.status === 'ready') || notes.trim()) : (chapters.some(c => c.include) || notes.trim())); }
   else if (t.id === 'st-title') title = t.value; else if (t.id === 'st-instr') instructions = t.value;
   else if (t.dataset?.chaptitle !== undefined) { const c = chapters[Number(t.dataset.chaptitle)]; if (c) c.title = t.value; }
   return;
  }
  if (t.id === 'st-ai') { aiText = t.value; return; }
  if (t.dataset?.path && draft && t.type !== 'radio') { setPath(draft.course, t.dataset.path, t.value); mark(); }
 }
 function onChange(ev) {
  const t = ev.target;
  if (t.id === 'st-grade') grade = Number(t.value);
  else if (t.id === 'st-ocr') ocrOn = t.checked;
  else if (t.id === 'st-size') { chapterSize = Number(t.value); rebuildChapters(); render(keepScroll()); }
  else if (t.dataset?.chap !== undefined) { const c = chapters[Number(t.dataset.chap)]; if (c) { c.include = t.checked; render(keepScroll()); } }
  else if (t.id === 'st-ai-scope') aiScope = t.value;
  else if (t.dataset?.reviewgrade !== undefined && draft) { draft.course.grade = Number(t.value); mark(); }
  else if (t.id === 'st-file') { addFiles([...t.files]); t.value = ''; }
  else if (t.dataset?.path && t.type === 'radio' && draft) { setPath(draft.course, t.dataset.path, Number(t.value)); mark(); }
 }
 function drag(ev) {
  const z = ev.target.closest?.('#st-drop');
  if (!z) return;
  ev.preventDefault();
  if (ev.type === 'dragover' || ev.type === 'dragenter') z.classList.add('over'); else z.classList.remove('over');
  if (ev.type === 'drop') addFiles([...(ev.dataTransfer?.files || [])]);
 }
 function onKey(ev) {
  if (ev.key === 'Escape' && dialog) { dialog = null; render(keepScroll()); }
  else if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.id === 'st-drop') { ev.preventDefault(); root.querySelector('#st-file')?.click(); }
 }
 const beforeUnload = ev => { if (dirty) { ev.preventDefault(); ev.returnValue = ''; } };

 const handlers = { click: onClick, input: onInput, change: onChange, dragover: drag, dragenter: drag, dragleave: drag, drop: drag, keydown: onKey };
 for (const [n, h] of Object.entries(handlers)) root.addEventListener(n, h);
 window.addEventListener('beforeunload', beforeUnload);

 function render(scroll) {
  const active = document.activeElement?.dataset?.path;
  root.innerHTML = `<div class="tb-page st-root">${practice ? '<p class="st-practice" role="note"><b>Practice mode.</b> The AI works, but drafts are kept only until you refresh. Publishing here is a test: the chapter shows up for students only in this browser. Sign in with an administrator account to publish for real.</p>' : ''}${screen === 'review' && draft ? reviewView() : screen === 'new' ? newView() : screen === 'results' ? resultsView() : listView()}</div>`;
  if (typeof scroll === 'number') window.scrollTo?.(0, scroll);
  if (active && !dialog) root.querySelector(`[data-path="${CSS.escape(active)}"]`)?.focus({ preventScroll: true });
 }
 render();
 loadList();
 return () => {
  alive = false; stopTimers();
  for (const [n, h] of Object.entries(handlers)) root.removeEventListener(n, h);
  window.removeEventListener('beforeunload', beforeUnload);
 };
}
