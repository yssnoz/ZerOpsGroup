/* ZerOps Group: shared reveal motion for guides, field notes and the intake page. */
{
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = [...document.querySelectorAll('.scan,.rise')];
  const show = e => e.classList.add('in');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(show);
  else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    els.forEach(e => io.observe(e));
    let tick = false;
    addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => {
      tick = false; els.forEach(e => { if (!e.classList.contains('in') && e.getBoundingClientRect().top < innerHeight) show(e); });
    }); }, { passive: true });
  }
}
