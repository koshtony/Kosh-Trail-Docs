// Guide carousel: swipe, arrows, step chips, keyboard, #step-N links.
(() => {
  const track = document.querySelector('.track');
  if (!track) return;
  const slides = [...track.querySelectorAll('.slide')];
  const chips = [...document.querySelectorAll('.steps a')];
  const prev = [...document.querySelectorAll('[data-go="prev"]')];
  const next = [...document.querySelectorAll('[data-go="next"]')];
  const count = document.querySelector('.count');
  const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  let cur = -1;
  let ready = false; // leave the URL alone until the user moves

  function show(n) {
    if (n === cur) return;
    cur = n;
    chips.forEach((c, k) => c.setAttribute('aria-current', k === n ? 'step' : 'false'));
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== n)));
    prev.forEach(b => (b.disabled = n === 0));
    next.forEach(b => (b.disabled = n === slides.length - 1));
    if (count) count.textContent = `${n + 1} / ${slides.length}`;
    if (ready) history.replaceState(null, '', '#' + slides[n].id);
  }

  function go(n, instant) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    track.scrollTo({ left: n * track.clientWidth, behavior: instant || !smooth ? 'instant' : 'smooth' });
    show(n);
  }

  let t;
  track.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => show(Math.round(track.scrollLeft / track.clientWidth)), 80);
  });
  chips.forEach((c, k) => c.addEventListener('click', e => { e.preventDefault(); go(k); }));
  prev.forEach(b => b.addEventListener('click', () => go(cur - 1)));
  next.forEach(b => b.addEventListener('click', () => go(cur + 1)));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
  });
  addEventListener('resize', () => go(cur, true));

  const h = slides.findIndex(s => '#' + s.id === location.hash);
  go(h >= 0 ? h : 0, true);
  if (h >= 0) document.querySelector('.carousel').scrollIntoView();
  ready = true;
})();
