/* Teacher studio: upload material, AI drafts a course, the teacher reviews, edits and approves before students see it. */
const GRADES = ['KG', ...Array.from({ length: 12 }, (_, i) => 'Grade ' + (i + 1))];
const TYPES = ['pptx', 'docx', 'pdf', 'txt', 'md'];
const MAX_TOTAL = 6 * 1024 * 1024;
const STEPS = [['Reading your files', 0], ['Finding the key ideas', 7000], ['Writing questions', 16000]];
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
 const { api, escape: e, notify } = ctx;
 if (ctx.demo) {
  root.innerHTML = '<div class="tb-page"><h1>Course studio</h1><div class="st-error" style="background:#fff8e6;border-color:#f0dca0;color:#6b4e00"><strong>This needs a real teacher account.</strong><p style="margin:6px 0 0">You are signed in with the demo teacher, a practice workspace that does not save anything. Ask your school administrator to create a teacher account for you, then sign in with it to upload material and create courses.</p></div></div>';
  return () => {};
 }
 if (!document.querySelector('link[data-studio-css]')) {
  const link = document.createElement('link');
  link.rel = 'stylesheet'; link.href = '/studio.css'; link.dataset.studioCss = '';
  document.head.appendChild(link);
 }
 let alive = true, screen = 'list', courses = null, listError = '', confirmDel = '';
 let files = [], notes = '', grade = 5, title = '', formError = '';
 let busy = false, step = 0, timers = [], pct = 0;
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
  return `<div class="st-head"><div><h1>Course studio</h1><p class="st-sub">Turn your slides and notes into a course. You review everything before students see it.</p></div></div>
   ${listError ? `<p class="st-error" role="alert">${e(listError)}</p>` : ''}
   <button class="st-new" data-act="new"><span class="st-plus" aria-hidden="true">+</span><span><strong>New course</strong><small>Upload slides, documents or notes. We write the first draft.</small></span></button>
   <h2 class="st-h2">My courses</h2>
   ${courses === null ? '<p class="st-muted">Loading...</p>' : rows || '<p class="st-muted">No courses yet. Your first one takes about a minute.</p>'}`;
 }

 /* ---------- new course ---------- */
 function newView() {
  if (busy) {
   return `<div class="st-wait" role="status" aria-live="polite"><h1>Preparing your draft</h1>
    <div class="st-bar"><i style="width:${pct}%"></i></div>
    <ol class="st-steps">${STEPS.map((s, i) => `<li class="${i < step ? 'done' : i === step ? 'now' : ''}">${e(s[0])}</li>`).join('')}</ol>
    <p class="st-muted">This usually takes under a minute. Please keep this page open.</p></div>`;
  }
  return `<button class="st-back" data-act="home">&larr; My courses</button>
   <div class="st-head"><div><h1>New course</h1><p class="st-sub">Add your teaching material. Nothing is shown to students until you approve it.</p></div></div>
   <div class="st-drop" id="st-drop" tabindex="0" role="button" aria-label="Choose files to upload" data-act="browse">
    <strong>Drop your slides, documents or notes here</strong>
    <span>PPTX, DOCX, PDF or TXT, up to 3 files and 6 MB in total</span>
    <span class="st-link">or click to browse</span>
    <input type="file" id="st-file" multiple accept=".pptx,.docx,.pdf,.txt,.md" hidden></div>
   ${files.length ? `<ul class="st-files">${files.map((f, i) => `<li><span>${e(f.name)}</span><small>${e(size(f.size))}</small><button class="st-x" data-act="rmfile" data-i="${i}" aria-label="Remove ${e(f.name)}">Remove</button></li>`).join('')}</ul>` : ''}
   <label class="st-f"><span>Or paste your notes</span><textarea id="st-notes" rows="6" placeholder="Paste text from your lesson plan, worksheet or textbook">${e(notes)}</textarea></label>
   <div class="st-two"><label class="st-f"><span>Grade</span><select id="st-grade">${GRADES.map((g, i) => `<option value="${i}"${i === grade ? ' selected' : ''}>${e(g)}</option>`).join('')}</select></label>
   <label class="st-f"><span>Course title (optional)</span><input id="st-title" maxlength="100" value="${e(title)}" placeholder="We will suggest one"></label></div>
   ${formError ? `<p class="st-error" role="alert">${e(formError)}</p>` : ''}
   <button class="tb-go st-go" data-act="generate">Create my draft</button>`;
 }
 function addFiles(list) {
  formError = '';
  for (const f of list) {
   if (!TYPES.includes(ext(f.name))) { formError = f.name + ' is not supported. Use PPTX, DOCX, PDF, TXT or MD.'; continue; }
   if (files.length >= 3) { formError = 'You can add up to 3 files.'; break; }
   if (files.some(x => x.name === f.name && x.size === f.size)) continue;
   files.push(f);
   if (files.reduce((n, x) => n + x.size, 0) > MAX_TOTAL) { files.pop(); formError = f.name + ' would take you over 6 MB in total. Use a smaller file.'; }
  }
  render();
 }
 function stopTimers() { timers.forEach(clearTimeout); timers = []; }
 async function generate() {
  notes = root.querySelector('#st-notes')?.value ?? notes;
  title = root.querySelector('#st-title')?.value ?? title;
  if (!files.length && !notes.trim()) { formError = 'Add a file or paste some notes first.'; return render(); }
  formError = ''; busy = true; step = 0; pct = 6; render();
  STEPS.forEach(([, at], i) => { if (i) timers.push(setTimeout(() => { step = i; tick(); }, at)); });
  const crawl = () => { pct = Math.min(92, pct + (92 - pct) * 0.06 + 0.4); tick(); timers.push(setTimeout(crawl, 700)); };
  timers.push(setTimeout(crawl, 400));
  try {
   const payload = [];
   for (const f of files) payload.push({ name: f.name, type: f.type, data: await readBase64(f) });
   const out = await api('studio/generate', { title: title.trim(), grade, text: notes.trim(), files: payload });
   stopTimers(); pct = 100; step = STEPS.length; tick();
   await new Promise(r => setTimeout(r, 450));
   if (!alive) return;
   busy = false; files = []; notes = ''; title = '';
   openDraft(out.draft);
  } catch (err) {
   stopTimers(); busy = false;
   if (!alive) return;
   formError = fail(err); render();
  }
 }
 function tick() {
  if (!alive || !busy) return;
  const bar = root.querySelector('.st-bar i'); if (bar) bar.style.width = pct + '%';
  root.querySelectorAll('.st-steps li').forEach((li, i) => { li.className = i < step ? 'done' : i === step ? 'now' : ''; });
 }

 /* ---------- review ---------- */
 function openDraft(d) { draft = d; dirty = false; dialog = null; screen = 'review'; render(); window.scrollTo?.(0, 0); }
 const f2 = (label, path, v, o = {}) => `<label class="st-f"><span>${e(label)}</span>${o.area
  ? `<textarea rows="${o.area}" data-path="${e(path)}"${o.ar ? ' dir="rtl" lang="ar"' : ''}>${e(v)}</textarea>`
  : `<input data-path="${e(path)}" value="${e(v)}"${o.ar ? ' dir="rtl" lang="ar"' : ''}>`}</label>`;
 const pair = (base, x, i) => `<div class="st-pair"><div class="st-two">${f2('Arabic', `${base}.${i}.ar`, x.ar, { ar: true })}${f2('English', `${base}.${i}.en`, x.en)}</div>
  <button class="st-x" data-act="rm" data-list="${base}" data-i="${i}" aria-label="Remove row ${i + 1}">Remove</button></div>`;
 const add = (list, label) => `<button class="st-btn ghost" data-act="add" data-list="${list}">${e(label)}</button>`;
 function reviewView() {
  const c = draft.course, pub = draft.status === 'published';
  const counts = [c.objectives.length + ' goals', c.words.length + ' words', c.reading.lines.length + ' lines', c.pairs.items.length + ' pairs', c.discuss.length + ' prompts', c.questions.length + ' questions'];
  return `<button class="st-back" data-act="home">&larr; My courses</button>
  <div class="st-head"><div><h1>${pub ? 'Edit course' : 'Review your draft'}</h1><p class="st-sub">${pub ? 'Changes you save here are shown to students straight away.' : 'Check the content, fix anything that is wrong, then approve it for students.'}</p></div>${badge(draft.status)}</div>
  <div class="st-layout">
   <nav class="st-time" aria-label="Course topics"><ol>${TOPICS.map((t, i) => `<li><button data-act="jump" data-i="${i}"><b>${i + 1}</b><span>${e(t)}<small>${e(counts[i])}</small></span></button></li>`).join('')}</ol></nav>
   <div class="st-form">
    <section id="st-sec-0" class="st-sec"><h2>1. Getting started</h2>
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
  return `<div class="st-scrim" data-act="cancel"><div class="st-dialog" role="dialog" aria-modal="true" aria-labelledby="st-dt" data-stop>
   <h2 id="st-dt">Publish to students?</h2>
   <p>Students will be able to open this course and take its quiz. This is what they will see:</p>
   <ul class="st-sum"><li><b>${e(c.title)}</b></li><li>${e(GRADES[c.grade])}</li><li>${c.words.length} key words</li><li>${c.questions.length} quiz questions</li><li>${TOPICS.length} topics: ${e(TOPICS.join(', '))}</li></ul>
   <fieldset class="st-aud"><legend>Who can see it</legend>
    <label><input type="radio" name="aud" value="grade" checked> All students in ${e(GRADES[c.grade])}</label>
    ${rooms.map(r => `<label><input type="radio" name="aud" value="${e(r.id)}"> Classroom: ${e(r.name)}</label>`).join('')}</fieldset>
   ${dialog.error ? `<p class="st-error" role="alert">${e(dialog.error)}</p>` : ''}
   <div class="st-dact"><button class="st-btn" data-act="cancel">Cancel</button><button class="tb-go st-go" data-act="confirm"${dialog.busy ? ' disabled' : ''}>${dialog.busy ? 'Publishing...' : 'Yes, publish to students'}</button></div></div></div>`;
 }
 const keepScroll = () => window.scrollY || 0;
 async function save(quiet) {
  if (saving) return false;
  saving = true; const btn = root.querySelector('[data-act=save]'); if (btn) btn.disabled = true;
  try {
   const total = c => c.words.length + c.reading.lines.length + c.questions.length;
   const before = total(draft.course);
   const out = await api('studio/save', { id: draft.id, course: draft.course });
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
   dialog = null; say('Published. Students can now see this course.');
  } catch (err) { dialog.busy = false; dialog.error = fail(err); }
  if (alive) render(keepScroll());
 }
 async function unpublish() {
  try { draft = (await api('studio/publish', { id: draft.id, publish: false })).draft; say('Unpublished. Students can no longer see it.'); } catch (err) { say(fail(err)); }
  if (alive) render(keepScroll());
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
  else if (act === 'new') { screen = 'new'; formError = ''; render(); }
  else if (act === 'home') {
   if (dirty && !window.confirm('You have unsaved changes. Leave without saving?')) return;
   screen = 'list'; draft = null; dirty = false; dialog = null; render(); loadList();
  }
  else if (act === 'rmfile') { files.splice(i, 1); render(); }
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
   if (t.id === 'st-notes') notes = t.value; else if (t.id === 'st-title') title = t.value;
   return;
  }
  if (t.dataset?.path && draft && t.type !== 'radio') { setPath(draft.course, t.dataset.path, t.value); mark(); }
 }
 function onChange(ev) {
  const t = ev.target;
  if (t.id === 'st-grade') grade = Number(t.value);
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
  root.innerHTML = `<div class="tb-page st-root">${screen === 'review' && draft ? reviewView() : screen === 'new' ? newView() : listView()}</div>`;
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
