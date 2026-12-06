/* Admin console: overview, people, courses, settings and activity. One page, tabs kept in memory. */
const GRADES = ['KG', ...Array.from({ length: 12 }, (_, i) => 'Grade ' + (i + 1))];
const TABS = [['overview', 'Overview'], ['people', 'People'], ['courses', 'Courses'], ['settings', 'Settings'], ['activity', 'Activity']];

function loadCss() {
 if (document.head.querySelector('link[data-admin-css]')) return;
 const link = document.createElement('link');
 link.rel = 'stylesheet';
 link.href = '/admin.css';
 link.setAttribute('data-admin-css', '');
 document.head.appendChild(link);
}
const when = value => {
 const d = new Date(value);
 return Number.isNaN(d.getTime()) ? '' : d.toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
};

export function mountAdmin(root, ctx) {
 loadCss();
 const { api, escape: esc, notify, demo } = ctx;
 const s = { tab: 'overview', overview: null, users: null, q: '', courses: null, settings: null, log: null, secret: null, confirm: null, busy: false, formOpen: false };
 let alive = true, searchTimer = 0, copyTimer = 0;

 const call = async (path, body = {}) => {
  try { return await api(path, body); }
  catch (e) { throw Error(e?.message || 'Something went wrong. Please try again.'); }
 };
 const fail = e => { notify(e.message); };

 root.innerHTML = '<div class="ad-root">' +
  '<header class="ad-head"><h1>Admin console</h1><p class="ad-muted">Your school at a glance, and the few controls you need.</p></header>' +
  (demo ? '<p class="ad-banner" role="note">Demo mode: this data is fictional and nothing is saved.</p>' : '') +
  '<div class="ad-tabs" role="tablist" aria-label="Admin sections">' + TABS.map(([k, label]) => '<button type="button" role="tab" id="ad-tab-' + k + '" data-tab="' + k + '" aria-controls="ad-panel">' + label + '</button>').join('') + '</div>' +
  '<section id="ad-panel" class="ad-panel" role="tabpanel" tabindex="-1"></section></div>';
 const panel = root.querySelector('#ad-panel');

 const secretBox = () => !s.secret ? '' :
  '<div class="ad-secret" role="alert"><strong>' + esc(s.secret.title) + '</strong>' +
  '<p class="ad-muted">Account: ' + esc(s.secret.email) + '</p>' +
  '<div class="ad-secret-row"><code id="ad-pw">' + esc(s.secret.password) + '</code><button type="button" class="ad-btn" data-act="copy">Copy</button></div>' +
  '<p class="ad-warn">This password will not be shown again. Hand it over now and ask them to keep it private.</p>' +
  '<button type="button" class="ad-link" data-act="dismiss-secret">I have saved it</button></div>';

 const stat = (n, label) => '<div class="ad-stat"><b>' + esc(n) + '</b><span>' + esc(label) + '</span></div>';
 const loading = '<p class="ad-muted">Loading...</p>';

 function overviewView() {
  const o = s.overview;
  if (!o) return loading;
  const week = o.activeLearners
   ? 'This week, ' + o.activeLearners + (o.activeLearners === 1 ? ' learner was' : ' learners were') + ' active, earning ' + o.xp + ' XP and finishing ' + o.completed + (o.completed === 1 ? ' lesson' : ' lessons') + '.'
   : 'No learner activity has been recorded in the last seven days.';
  return '<div class="ad-stats">' + stat(o.students, 'Students') + stat(o.teachers, 'Teachers') + stat(o.admins, 'Administrators') +
   stat(o.published, 'Courses published') + stat(o.drafts, 'Courses in draft') + stat(o.activeLearners, 'Active learners, 7 days') + '</div>' +
   '<p class="ad-week">' + esc(week) + '</p>';
 }

 function usersRows() {
  if (!s.users) return loading;
  if (!s.users.length) return '<p class="ad-muted">No one matches that search.</p>';
  return '<div class="ad-table-wrap"><table class="ad-table"><thead><tr><th>Email</th><th>Name</th><th>Role</th><th>Grade</th><th><span class="ad-sr">Actions</span></th></tr></thead><tbody>' +
   s.users.map(u => {
    const grade = u.role === 'student'
     ? '<select data-grade="' + esc(u.email) + '" aria-label="Set grade for ' + esc(u.email) + '"><option value="">Set grade</option>' + GRADES.map(g => '<option' + (g === u.grade ? ' selected' : '') + '>' + g + '</option>').join('') + '</select>'
     : '';
    const confirming = s.confirm === 'reset:' + u.email;
    const act = u.role === 'admin' ? '' : confirming
     ? '<span class="ad-confirm">Reset this password? <button type="button" class="ad-btn ad-btn-danger" data-act="reset-yes" data-email="' + esc(u.email) + '">Reset</button> <button type="button" class="ad-btn" data-act="cancel">Cancel</button></span>'
     : '<button type="button" class="ad-btn" data-act="reset" data-email="' + esc(u.email) + '">Reset password</button>';
    return '<tr><td data-l="Email" class="ad-email">' + esc(u.email) + '</td><td data-l="Name">' + esc(u.name || '-') + '</td><td data-l="Role">' + esc(u.role) + '</td><td data-l="Grade">' + (grade || esc(u.grade || '-')) + '</td><td data-l="" class="ad-actions">' + act + '</td></tr>';
   }).join('') + '</tbody></table></div>';
 }
 function peopleView() {
  return secretBox() +
   '<div class="ad-bar"><label class="ad-field ad-grow"><span>Search people</span><input type="search" id="ad-q" value="' + esc(s.q) + '" placeholder="Name or email" maxlength="60" autocomplete="off"></label></div>' +
   '<div id="ad-users" aria-live="polite">' + usersRows() + '</div>' +
   '<details class="ad-card"' + (s.formOpen ? ' open' : '') + '><summary>Create account</summary>' +
   '<form id="ad-create" class="ad-form" novalidate>' +
   '<label class="ad-field"><span>Name</span><input name="name" maxlength="32" required autocomplete="off"></label>' +
   '<label class="ad-field"><span>Email</span><input name="email" type="email" maxlength="254" required autocomplete="off"></label>' +
   '<label class="ad-field"><span>Role</span><select name="role"><option value="student">Student</option><option value="teacher">Teacher</option></select></label>' +
   '<label class="ad-field" data-grade-field><span>Grade</span><select name="grade"><option value="">Not set</option>' + GRADES.map(g => '<option>' + g + '</option>').join('') + '</select></label>' +
   '<button class="ad-btn ad-btn-primary" type="submit"' + (s.busy ? ' disabled' : '') + '>Create account</button></form>' +
   '<p class="ad-muted">A temporary password is shown once. Administrator accounts cannot be created here.</p></details>';
 }

 function coursesView() {
  if (!s.courses) return loading;
  if (!s.courses.length) return '<p class="ad-muted">No courses have been created yet.</p>';
  return '<div class="ad-table-wrap"><table class="ad-table"><thead><tr><th>Course</th><th>Grade</th><th>Status</th><th>Owner</th><th>Updated</th><th><span class="ad-sr">Actions</span></th></tr></thead><tbody>' +
   s.courses.map(c => {
    const del = s.confirm === 'delete:' + c.id;
    const acts = del
     ? '<span class="ad-confirm">Delete for good? <button type="button" class="ad-btn ad-btn-danger" data-act="delete-yes" data-id="' + esc(c.id) + '">Delete</button> <button type="button" class="ad-btn" data-act="cancel">Cancel</button></span>'
     : (c.status === 'published' ? '<button type="button" class="ad-btn" data-act="unpublish" data-id="' + esc(c.id) + '">Unpublish</button> ' : '') + '<button type="button" class="ad-btn ad-btn-quiet" data-act="delete" data-id="' + esc(c.id) + '">Delete</button>';
    return '<tr><td data-l="Course"><strong>' + esc(c.title) + '</strong>' + (c.titleAr ? '<div class="ad-ar" lang="ar" dir="rtl">' + esc(c.titleAr) + '</div>' : '') + '</td><td data-l="Grade">' + esc(c.grade === 0 ? 'KG' : c.grade) + '</td><td data-l="Status"><span class="ad-badge ad-' + (c.status === 'published' ? 'live' : 'draft') + '">' + esc(c.status) + '</span></td><td data-l="Owner" class="ad-email">' + esc(c.owner || '-') + '</td><td data-l="Updated">' + esc(when(c.updated)) + '</td><td data-l="" class="ad-actions">' + acts + '</td></tr>';
   }).join('') + '</tbody></table></div>';
 }

 function settingsView() {
  if (!s.settings) return loading;
  const row = (key, label, text) => '<div class="ad-switch-row"><div><strong id="ad-l-' + key + '">' + label + '</strong><p class="ad-muted">' + text + '</p></div>' +
   '<button type="button" class="ad-switch" role="switch" data-switch="' + key + '" aria-checked="' + !!s.settings[key] + '" aria-labelledby="ad-l-' + key + '"><span class="ad-knob"></span></button></div>';
  return '<div class="ad-card">' +
   row('pictures', 'Lesson pictures', 'Shows a reviewed photo next to vocabulary words. Turn off to show lessons without pictures.') +
   row('layla', 'Layla study helper', 'Lets students ask Layla questions about their course. Turn off to hide the helper for everyone.') + '</div>';
 }

 function activityView() {
  if (!s.log) return loading;
  if (!s.log.length) return '<p class="ad-muted">Nothing has been recorded yet. Changes you make here will appear in this list.</p>';
  return '<ol class="ad-log">' + s.log.map(x => '<li><span class="ad-when">' + esc(when(x.at)) + '</span><span><strong>' + esc(x.action) + '</strong> <span class="ad-email">' + esc(x.target) + '</span><br><span class="ad-muted">by ' + esc(x.admin) + '</span></span></li>').join('') + '</ol>';
 }

 const views = { overview: overviewView, people: peopleView, courses: coursesView, settings: settingsView, activity: activityView };
 function render() {
  if (!alive) return;
  root.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === s.tab; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; b.classList.toggle('on', on); });
  panel.setAttribute('aria-labelledby', 'ad-tab-' + s.tab);
  panel.innerHTML = views[s.tab]();
 }
 const renderUsers = () => { const el = panel.querySelector('#ad-users'); if (el) el.innerHTML = usersRows(); };

 const jobs = { overview: ['overview', 'admin/overview'], people: ['users', 'admin/users'], courses: ['courses', 'admin/courses'], settings: ['settings', 'admin/settings'], activity: ['log', 'admin/log'] };
 async function load(tab, force) {
  const [key, path] = jobs[tab];
  if (s[key] && !force) return;
  try { s[key] = await call(path, key === 'users' ? { q: s.q } : {}); }
  catch (e) { s[key] = key === 'overview' || key === 'settings' ? null : []; fail(e); }
  if (!alive || s.tab !== tab) return;
  if (key === 'users' && panel.querySelector('#ad-users')) renderUsers(); else render();
 }
 async function show(tab) {
  s.tab = tab; s.confirm = null; render();
  await load(tab, tab === 'activity' || tab === 'overview');
 }

 async function secretFor(path, body, title) {
  s.busy = true;
  try {
   const r = await call(path, body);
   s.secret = { title, email: r.email, password: r.password };
   s.confirm = null; s.formOpen = false; s.log = null; s.overview = null;
   await load('people', true);
   render();
   panel.focus();
   return true;
  } catch (e) { fail(e); s.confirm = null; render(); return false; }
  finally { s.busy = false; }
 }

 async function onClick(e) {
  const tab = e.target.closest('[data-tab]');
  if (tab) return show(tab.dataset.tab);
  const sw = e.target.closest('[data-switch]');
  if (sw) {
   const key = sw.dataset.switch, next = !s.settings[key];
   sw.disabled = true;
   try {
    s.settings = await call('admin/settings', { [key]: next });
    s.log = null;
    notify((key === 'pictures' ? 'Lesson pictures ' : 'Layla study helper ') + (s.settings[key] ? 'switched on.' : 'switched off.'));
   } catch (err) { fail(err); }
   return render();
  }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'copy') {
   try { await navigator.clipboard.writeText(s.secret.password); b.textContent = 'Copied'; }
   catch {
    const c = panel.querySelector('#ad-pw');
    if (c) { const r = document.createRange(); r.selectNodeContents(c); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    b.textContent = 'Press Ctrl+C to copy';
   }
   clearTimeout(copyTimer); copyTimer = setTimeout(() => { if (alive && b.isConnected) b.textContent = 'Copy'; }, 2500);
  } else if (act === 'dismiss-secret') { s.secret = null; render(); }
  else if (act === 'cancel') { s.confirm = null; render(); }
  else if (act === 'reset') { s.confirm = 'reset:' + b.dataset.email; render(); }
  else if (act === 'reset-yes') { await secretFor('admin/reset-password', { email: b.dataset.email }, 'New temporary password'); }
  else if (act === 'delete') { s.confirm = 'delete:' + b.dataset.id; render(); }
  else if (act === 'unpublish' || act === 'delete-yes') {
   b.disabled = true;
   try {
    await call('admin/course', { id: b.dataset.id, action: act === 'delete-yes' ? 'delete' : 'unpublish' });
    notify(act === 'delete-yes' ? 'Course deleted.' : 'Course moved back to draft.');
    s.overview = null; s.log = null; s.confirm = null;
    await load('courses', true);
   } catch (err) { fail(err); s.confirm = null; }
   render();
  }
 }

 async function onChange(e) {
  const g = e.target.closest('[data-grade]');
  if (g) {
   if (!g.value) return;
   try { await call('admin/grade', { email: g.dataset.grade, grade: g.value }); notify('Grade set to ' + g.value + '.'); s.log = null; }
   catch (err) { fail(err); await load('people', true); }
   return;
  }
  if (e.target.matches('#ad-create [name=role]')) {
   const f = panel.querySelector('[data-grade-field]');
   if (f) f.hidden = e.target.value !== 'student';
  }
 }
 function onInput(e) {
  if (!e.target.matches('#ad-q')) return;
  s.q = e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => load('people', true), 250);
 }
 async function onSubmit(e) {
  if (!e.target.matches('#ad-create')) return;
  e.preventDefault();
  if (s.busy) return;
  const f = new FormData(e.target);
  const role = f.get('role');
  const body = { name: String(f.get('name') || '').trim(), email: String(f.get('email') || '').trim(), role, grade: role === 'student' ? f.get('grade') || undefined : undefined };
  if (!body.name || !body.email) return notify('Enter a name and an email address.');
  await secretFor('admin/create-user', body, 'Account created');
 }
 function onKey(e) {
  const t = e.target.closest?.('[role=tab]');
  if (!t || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const keys = TABS.map(x => x[0]), i = keys.indexOf(t.dataset.tab);
  const next = keys[(i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length];
  show(next).then(() => root.querySelector('[data-tab="' + next + '"]')?.focus());
 }

 root.addEventListener('click', onClick);
 root.addEventListener('change', onChange);
 root.addEventListener('input', onInput);
 root.addEventListener('submit', onSubmit);
 root.addEventListener('keydown', onKey);
 show('overview');

 return () => {
  alive = false;
  clearTimeout(searchTimer); clearTimeout(copyTimer);
  root.removeEventListener('click', onClick);
  root.removeEventListener('change', onChange);
  root.removeEventListener('input', onInput);
  root.removeEventListener('submit', onSubmit);
  root.removeEventListener('keydown', onKey);
  root.innerHTML = '';
 };
}
