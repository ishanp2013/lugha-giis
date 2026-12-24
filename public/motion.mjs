/* App-wide motion that works on whatever a screen draws, so individual screens need no animation code:
   - toggle and tab groups: the highlight glides from the old choice to the new one
   - content that changes within a screen (after a click or key press) rises into place
   - cards further down rise as they are scrolled into view, and progress bars fill */
const ON = '[aria-pressed="true"],[aria-selected="true"],[aria-checked="true"],button.on,button.active,button.selected';
const CARDS = '.panel,.tb-card,.tb-gcard,.path-card,.story-card,.place-card,.goal-card,.st-row,.stat-card,.pz-card,.mg-tile,.lp-card';
const BARS = '[role="progressbar"]>[style*="width"],[class*="bar"]>[style*="width"],[class*="progress"]>[style*="width"],[class*="meter"]>[style*="width"]';
const SKIP = 'svg,canvas,video,iframe,script,style,br,.ripple-clip,.motion-thumb,.nav-pill,option';
const EASE = 'cubic-bezier(.25,1,.35,1)';

export function startMotion(calm) {
  let until = 0, groups = [], seen = new Set(), hash = location.hash;

  /* The chosen button of every toggle group: a parent with two or more buttons and exactly one of them on. */
  function findGroups() {
    const found = new Map();
    for (const on of document.querySelectorAll(ON)) {
      const group = on.parentElement;
      if (!group || group.closest('.identity-roles,#sidebar,#mobile')) continue;
      const items = [...group.children].filter(x => x.matches('button,a,[role="tab"],[role="radio"]'));
      if (items.length < 2 || !items.includes(on)) continue;
      found.set(group, found.has(group) ? null : { on, key: items.map(x => x.textContent.trim()).join('|') });
    }
    return [...found].filter(([, v]) => v).map(([group, v]) => ({ group, ...v }));
  }
  const offset = (group, on) => {
    const g = group.getBoundingClientRect(), r = on.getBoundingClientRect();
    return { x: r.left - g.left - group.clientLeft + group.scrollLeft, y: r.top - g.top - group.clientTop + group.scrollTop, w: r.width, h: r.height };
  };
  const blocks = () => document.querySelectorAll('#main>*,#main>*>*,#main>*>*>*,dialog[open]>*');
  const textOf = el => el.tagName + '.' + el.className + ':' + el.textContent.trim().slice(0, 300);

  /* Remember what is on screen just before the app reacts, to know what actually changed. */
  function remember() {
    if (calm()) return;
    until = performance.now() + 1500;
    hash = location.hash;
    groups = findGroups().map(g => ({ key: g.key, color: getComputedStyle(g.on).color, ...offset(g.group, g.on) }));
    seen = new Set([...blocks()].map(textOf));
  }
  document.addEventListener('click', remember, true);
  document.addEventListener('change', remember, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ' || e.key.startsWith('Arrow')) remember(); }, true);

  function glide() {
    for (const { group, on, key } of findGroups()) {
      const before = groups.find(g => g.key === key);
      if (!before) continue;
      const to = offset(group, on);
      if (!to.w || (Math.abs(before.x - to.x) < 2 && Math.abs(before.y - to.y) < 2)) continue;
      const from = { x: before.x, y: before.y, w: before.w };
      Object.assign(before, to);
      group.querySelectorAll(':scope>.motion-thumb').forEach(t => t.remove());
      group.querySelectorAll(':scope>.motion-gliding').forEach(x => x.classList.remove('motion-gliding'));
      const style = getComputedStyle(on), thumb = document.createElement('i');
      thumb.className = 'motion-thumb';
      thumb.setAttribute('aria-hidden', 'true');
      Object.assign(thumb.style, {
        width: to.w + 'px', height: to.h + 'px', backgroundColor: style.backgroundColor, backgroundImage: style.backgroundImage,
        border: style.borderTopWidth + ' solid ' + style.borderTopColor, borderRadius: style.borderRadius, boxShadow: style.boxShadow
      });
      const color = style.color;
      if (getComputedStyle(group).position === 'static') group.style.position = 'relative';
      group.style.isolation = 'isolate';
      group.append(thumb);
      on.classList.add('motion-gliding');
      const move = thumb.animate([
        { translate: from.x + 'px ' + from.y + 'px', width: from.w + 'px' },
        { translate: to.x + 'px ' + to.y + 'px', width: to.w + 'px' }
      ], { duration: 460, easing: 'cubic-bezier(.3,1.2,.4,1)', fill: 'both' });
      on.animate([{ color: before.color }, { color }], { duration: 300, easing: 'ease-out' });
      move.finished.finally(() => { thumb.remove(); on.classList.remove('motion-gliding'); });
    }
  }

  const rise = (el, delay = 0) => el.animate(
    [{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }],
    { duration: 480, delay, easing: EASE, fill: 'backwards' });

  const later = new IntersectionObserver(entries => {
    let i = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      later.unobserve(entry.target);
      if (!calm()) rise(entry.target, Math.min(i++ * 60, 240));
    }
  });

  function arrive(records) {
    const added = [];
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType === 1 && !node.matches(SKIP) && node.closest('#main,dialog')) added.push(node);
    }
    if (!added.length) return;
    for (const node of added) {
      const cards = [...node.querySelectorAll(CARDS)];
      if (node.matches(CARDS)) cards.push(node);
      for (const card of cards) if (card.getBoundingClientRect().top > innerHeight) later.observe(card);
      for (const bar of node.querySelectorAll(BARS)) bar.animate([{ width: '0%' }, { width: bar.style.width }], { duration: 800, easing: EASE });
    }
    /* A new screen is animated by the route change itself; this is only for changes within a screen. */
    if (performance.now() > until || location.hash !== hash || document.querySelector('#main.page-enter')) return;
    const fresh = [];
    const walk = (el, depth) => {
      if (el.matches(SKIP) || seen.has(textOf(el))) return;
      const kids = [...el.children].filter(x => !x.matches(SKIP));
      if (depth < 3 && kids.length && (kids.length === 1 || el.offsetHeight > innerHeight * .6)) kids.forEach(k => walk(k, depth + 1));
      else fresh.push(el);
    };
    added.filter(n => n.isConnected && !added.some(o => o !== n && o.contains(n))).forEach(n => walk(n, 0));
    fresh.slice(0, 24).forEach((el, i) => { if (!el.getAnimations().length) rise(el, Math.min(i * 45, 320)); });
  }

  new MutationObserver(records => {
    if (calm()) return;
    if (performance.now() < until) glide();
    arrive(records);
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-selected', 'aria-checked', 'class'] });
}
