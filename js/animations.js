/* ============================================================
   ANIMATIONS.JS — Intersection Observer scroll reveal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Scroll reveal observer ── */
  const revealClasses = ['reveal', 'reveal-left', 'reveal-right', 'reveal-scale'];

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealClasses.forEach(cls => {
    document.querySelectorAll(`.${cls}`).forEach(el => {
      revealObserver.observe(el);
    });
  });

  /* ── Staggered children ── */
  // Elements inside .stagger-observe get reveal + stagger delay based on index
  document.querySelectorAll('.stagger-observe').forEach(container => {
    const children = Array.from(container.children);
    children.forEach((child, i) => {
      child.classList.add('reveal');
      child.style.transitionDelay = `${i * 0.07}s`;
      revealObserver.observe(child);
    });
  });

  /* ── Parallax on hero (subtle mouse-follow) ── */
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const orb1 = heroSection.querySelector('.hero-orb-1');
    const orb2 = heroSection.querySelector('.hero-orb-2');
    let rafId;

    document.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const cx = window.innerWidth  / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;  // -1 to 1
        const dy = (e.clientY - cy) / cy;

        if (orb1) orb1.style.transform = `translate(${dx * 20}px, ${dy * 14}px)`;
        if (orb2) orb2.style.transform = `translate(${dx * -14}px, ${dy * -10}px)`;
      });
    });
  }

  /* ── Number highlight on scroll (timeline dates, etc.) ── */
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(item);
  });

  /* ── Cert cards stagger ── */
  document.querySelectorAll('.cert-card').forEach((card, i) => {
    card.classList.add('reveal-left');
    card.style.transitionDelay = `${i * 0.08}s`;
    revealObserver.observe(card);
  });

  /* ── Skill categories stagger ── */
  document.querySelectorAll('.skill-category').forEach((cat, i) => {
    cat.classList.add('reveal');
    cat.style.transitionDelay = `${i * 0.09}s`;
    revealObserver.observe(cat);
  });

  /* ── Project cards stagger ── */
  document.querySelectorAll('.project-card:not(.animated)').forEach((card, i) => {
    card.classList.add('reveal', 'animated');
    card.style.transitionDelay = `${(i % 3) * 0.1}s`;
    revealObserver.observe(card);
  });

});
