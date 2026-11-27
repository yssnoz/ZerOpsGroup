/* ZerOps Group: shared reveal motion for guides, field notes, lane pages, intake and contact. */
{
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = [...document.querySelectorAll('.scan,.rise')];
  const show = e => e.classList.add('in');
  if (reduce) els.forEach(show);
  else {
    /* reveal everything already on screen, then the rest as it scrolls in */
    const check = () => els.forEach(e => { if (!e.classList.contains('in') && e.getBoundingClientRect().top < innerHeight - 20) show(e); });
    check();
    requestAnimationFrame(check);
    addEventListener('load', check);
    addEventListener('pageshow', check);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
    let tick = false;
    addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; check(); }); }, { passive: true });
    addEventListener('resize', check);
  }
}
