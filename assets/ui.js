// Opens portfolio sections over the studio, runs the showreel, and switches to the plain Quick view.
const root = document.documentElement, view = document.getElementById('view');
const sections = [...document.querySelectorAll('#panels section')], reels = [...document.querySelectorAll('.reel')];
const plain = () => root.classList.contains('page-view') || !root.classList.contains('has-room');
const quiet = () => document.querySelectorAll('video').forEach((v) => v.pause());
let cameFrom = null, current = null;

function route(focus) {
  if (location.hash === '#sketchbook') history.replaceState(null, '', location.pathname + location.search + '#personal'); // old name of the page
  const id = location.hash.slice(1), open = sections.find((s) => s.id === id), quick = /[?&]quick\b/.test(location.search) || id === 'quick';
  const switched = quick !== root.classList.contains('page-view');
  root.classList.toggle('page-view', quick); view.textContent = quick ? 'Studio view' : 'Quick view';
  if (open) root.dataset.open = id; else delete root.dataset.open;
  sections.forEach((s) => s.classList.toggle('open', s === open));
  document.querySelectorAll('nav a').forEach((a) => a.toggleAttribute('aria-current', a.hash === '#' + id));
  if (!plain() && id !== 'showreel') quiet();
  if (!plain() && current && current !== open) current.querySelectorAll('.player').forEach((p) => p.replaceWith(p.clip));
  if (!plain() && current && current !== open) current.querySelectorAll('video').forEach((v) => v.pause());
  current = open || null;
  dispatchEvent(new CustomEvent('portfolio:open', { detail: open ? id : null }));
  if (switched) { quiet(); dispatchEvent(new Event('portfolio:view')); if (open) open.scrollIntoView(); else scrollTo(0, 0); }
  if (open) { if (!plain()) open.scrollTop = 0; if (focus) open.focus({ preventScroll: !plain() }); }
}
function go(url) { history.pushState(null, '', url); route(true); }
function back() { go(location.pathname + location.search + '#studio'); cameFrom?.focus(); }

// ---------- showreel ----------
function show(key) {
  for (const r of reels) { r.hidden = r.dataset.reel !== key; if (r.hidden) r.querySelector('video').pause(); }
  document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tab === key));
  return reels.find((r) => !r.hidden).querySelector('video');
}
const start = (v) => v.play().catch(() => {});
document.querySelector('.tabs').hidden = false; root.classList.add('js-tabs'); show('animation');
document.querySelector('.tabs').addEventListener('click', (e) => { if (e.target.dataset.tab) start(show(e.target.dataset.tab)); });
function watch(key) { if (location.hash !== '#showreel') go('#showreel'); else route(true); if (plain()) document.getElementById('showreel').scrollIntoView(); start(show(key)); }
addEventListener('portfolio:watch', (e) => watch(e.detail || 'animation'));
const clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
fetch('assets/video/shots.json').then((r) => (r.ok ? r.json() : null)).then((all) => {
  for (const r of reels) {
    const list = all?.[r.dataset.reel], video = r.querySelector('video'), box = r.querySelector('.shots'); if (!Array.isArray(list) || !list.length) continue;
    const buttons = list.map((s) => {
      const li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('time'), n = document.createElement('b'), d = document.createElement('span');
      b.type = 'button'; t.textContent = clock(s.start); n.textContent = s.title; d.textContent = s.note || ''; b.append(t, n, d); li.append(b); box.querySelector('ol').append(li);
      b.addEventListener('click', () => { const seek = () => { video.currentTime = s.start + 0.05; }; if (video.readyState) seek(); else video.addEventListener('loadedmetadata', seek, { once: true }); start(video); video.scrollIntoView({ block: 'nearest' }); });
      return b;
    });
    video.addEventListener('timeupdate', () => buttons.forEach((b, i) => b.toggleAttribute('aria-current', video.currentTime >= list[i].start && video.currentTime < list[i].end)));
    box.hidden = false;
  }
}).catch(() => {});

// ---------- trailers and clips load only when asked ----------
const PLAYER = { yt: (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`, vimeo: (id) => `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1` };
document.addEventListener('play', (e) => document.querySelectorAll('video').forEach((v) => { if (v !== e.target) v.pause(); }), true);
document.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const clip = e.target.closest('.clip'), a = e.target.closest('a[href^="#"]');
  if (clip) {
    e.preventDefault(); quiet(); const f = document.createElement('iframe');
    f.src = PLAYER[clip.dataset.player](clip.dataset.id); f.title = clip.dataset.title; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.allowFullscreen = true;
    const box = document.createElement('div'), out = document.createElement('a'); box.className = 'player'; box.clip = clip; out.href = clip.href; out.textContent = clip.dataset.player === 'yt' ? 'Open on YouTube' : 'Open on Vimeo'; box.append(f, out); clip.replaceWith(box); f.focus();
  } else if (a) { if (!a.closest('section')) cameFrom = a; if (a.dataset.play) { e.preventDefault(); watch(a.dataset.play); } }
  if (e.target.closest('.close')) back();
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.dataset.open && !plain() && !document.fullscreenElement) back(); });
addEventListener('popstate', () => route(true));
view.addEventListener('click', () => go(location.pathname + (root.classList.contains('page-view') ? '' : '?quick') + '#studio'));
route();
