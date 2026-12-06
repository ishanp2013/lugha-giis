/* Layla: a small owl that lives in the corner of the screen. Students ask her about the course they are in
   (or about Arabic in general). Her answers come from the course material, through the server's /api/ask. */

const OWL = '<svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14l5 4M38 14l-5 4"/><path d="M12 20c0-7 5-12 12-12s12 5 12 12v10c0 7-5 11-12 11S12 37 12 30z"/><circle cx="19" cy="22" r="4.2"/><circle cx="29" cy="22" r="4.2"/><circle cx="19" cy="22" r="1.1" fill="currentColor"/><circle cx="29" cy="22" r="1.1" fill="currentColor"/><path d="M24 26l-2 3h4z" fill="currentColor"/><path d="M19 34c1.5 1.4 3.2 2 5 2s3.5-.6 5-2"/></svg>';
const SPEAKER = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const ARABIC_RUN = /([؀-ۿ][؀-ۿً-ٰٟ\s،؟]*[؀-ۿً-ٟ])/g;

export function mountLayla({ escape, speak, stopAudio, canUse = () => true }) {
 const root = document.createElement('div');
 root.id = 'layla';
 root.innerHTML = `<button type="button" class="ly-fab" aria-expanded="false" aria-controls="ly-panel">${OWL}<span>Ask Layla</span></button>
  <section id="ly-panel" class="ly-panel" aria-label="Layla, your study helper" hidden>
   <header><span class="ly-mark">${OWL}</span><div><b>Layla</b><small class="ly-sub">Your study helper</small></div><button type="button" class="ly-close" aria-label="Close">&#10005;</button></header>
   <div class="ly-msgs" role="log" aria-live="polite"></div>
   <div class="ly-chips"></div>
   <form class="ly-form"><input name="q" placeholder="Ask a question" maxlength="300" autocomplete="off" aria-label="Your question" required><button type="submit" class="ly-send">Send</button></form>
  </section>`;
 document.body.append(root);
 const fab = root.querySelector('.ly-fab'), panel = root.querySelector('.ly-panel'), msgs = root.querySelector('.ly-msgs');
 const chipsBox = root.querySelector('.ly-chips'), form = root.querySelector('.ly-form'), input = form.elements.q, send = form.querySelector('.ly-send');
 let ctx = { title: '', context: '' }, history = [], busy = false, turn = 0;

 const format = text => escape(text).replace(ARABIC_RUN, '<bdi class="ar" lang="ar" dir="rtl">$1</bdi>').replace(/\n/g, '<br>');
 const firstArabic = text => (String(text).match(ARABIC_RUN) || [])[0] || '';
 function add(role, text, extra = '') {
  const m = document.createElement('div');
  m.className = 'ly-msg ' + role + (extra ? ' ' + extra : '');
  m.innerHTML = `<div class="ly-body">${format(text)}</div>` + (role === 'bot' && firstArabic(text) ? `<button type="button" class="ly-hear" data-text="${escape(firstArabic(text))}" aria-label="Hear the Arabic">${SPEAKER}</button>` : '');
  msgs.append(m); msgs.scrollTop = msgs.scrollHeight; return m;
 }
 function chips() {
  const list = ctx.title ? ['Explain the key words', 'Give me an example sentence', 'Quiz me on one word'] : ['How do I say good morning?', 'What is the Arabic alphabet?'];
  chipsBox.innerHTML = history.length ? '' : list.map(x => `<button type="button" class="ly-chip" data-q="${escape(x)}">${escape(x)}</button>`).join('');
 }
 function greet() {
  msgs.replaceChildren(); history = [];
  add('bot', ctx.title ? `Hi, I'm Layla. Ask me anything about "${ctx.title}", or about Arabic in general.` : "Hi, I'm Layla. Ask me anything about Arabic.");
  root.querySelector('.ly-sub').textContent = ctx.title ? ctx.title : 'Your study helper';
  chips();
 }
 async function ask() {
  const call = () => fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: ctx.title, context: ctx.context, history: history.slice(-8) }) });
  let res = await call();
  if (res.status === 401) { await fetch('/api/guest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); res = await call(); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Layla could not answer right now.');
  return data.reply;
 }
 async function submit(question) {
  const q = question.trim(); if (!q || busy) return;
  input.value = ''; busy = true; send.disabled = true; chipsBox.innerHTML = '';
  add('user', q); history.push({ role: 'user', text: q });
  const my = ++turn, wait = add('bot', '', 'typing'); wait.querySelector('.ly-body').innerHTML = '<i></i><i></i><i></i>';
  try {
   const reply = await ask(); wait.remove();
   if (my === turn) { history.push({ role: 'model', text: reply }); add('bot', reply); }
  } catch (error) { wait.remove(); add('bot', error.message, 'err'); }
  finally { busy = false; send.disabled = false; input.focus(); }
 }
 const show = open => {
  panel.hidden = !open; fab.setAttribute('aria-expanded', String(open)); root.classList.toggle('open', open);
  if (open) { if (!msgs.children.length) greet(); input.focus({ preventScroll: true }); }
 };
 let allowed = true, checkedAt = 0;
 const loadFlag = async () => { if (Date.now() - checkedAt < 60000) return; checkedAt = Date.now(); try { const r = await fetch('/api/settings/public', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); if (r.ok) { allowed = (await r.json()).layla !== false; sync(); } } catch { /* keep the last known setting */ } };
 const sync = () => { const ok = canUse() && allowed; root.hidden = !ok; if (!ok) show(false); void loadFlag(); };
 fab.addEventListener('click', () => show(panel.hidden));
 root.querySelector('.ly-close').addEventListener('click', () => show(false));
 form.addEventListener('submit', event => { event.preventDefault(); void submit(input.value); });
 root.addEventListener('click', event => {
  const chip = event.target.closest('.ly-chip'); if (chip) { void submit(chip.dataset.q); return; }
  const hear = event.target.closest('.ly-hear'); if (hear) { try { stopAudio(); } catch { /* idle */ } speak(hear.dataset.text, 'ar', true); }
 });
 panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.stopPropagation(); show(false); fab.focus(); } });
 window.addEventListener('layla-context', event => { const next = event.detail || { title: '', context: '' }; if (next.title !== ctx.title) { ctx = next; history = []; if (!panel.hidden || msgs.children.length) greet(); } else ctx = next; });
 window.addEventListener('hashchange', sync);
 sync();
 return () => { turn++; greet(); sync(); };
}
