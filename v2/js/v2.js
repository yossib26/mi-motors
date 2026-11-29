// ---- v2 enhancements (loaded last; the shared ../js/*.js files do all content rendering) ----
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header gets a solid glass background once the page scrolls
  const header = document.querySelector('header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive: true});

  // Reveal-on-scroll — only for static elements marked [data-reveal] (never for JS-rendered lists)
  const items = [...document.querySelectorAll('[data-reveal]')];
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), {rootMargin: '0px 0px -8% 0px'});
    items.forEach(el => io.observe(el));
  }

  // Count-up numbers: <b data-count="1548" data-decimals="0">
  const fmt = (v, d) => Number(v).toLocaleString('he-IL', {minimumFractionDigits: d, maximumFractionDigits: d});
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = parseFloat(el.dataset.count), d = +(el.dataset.decimals || 0);
    if (reduce) { el.textContent = fmt(to, d); return; }
    const start = performance.now(), dur = 1400;
    const tick = now => {
      const t = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(to * e, d);
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = fmt(0, d);
    requestAnimationFrame(tick);
    setTimeout(() => { el.textContent = fmt(to, d); }, dur + 300);   // always land on the final value
  });
})();
