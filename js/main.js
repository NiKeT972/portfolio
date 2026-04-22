/* ============================================================
   MAIN.JS — Navbar, Mobile Menu, Typing Effect, Stats Counter,
             Back-to-Top, Page Transitions, Active Nav Link
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll behavior ── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile menu toggle ── */
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // Close on link click
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navMobile.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Active nav link (based on current page) ── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Typing effect ── */
  const typedTarget = document.getElementById('typed-text');
  if (typedTarget) {
    // <!-- UPDATE --> Add or change roles below
    const roles = [
      'Data Analyst',
      'ML Engineer',
      'GenAI Builder',
      'Problem Solver',
      'Data Storyteller',
    ];
    let roleIndex = 0;
    let charIndex  = 0;
    let deleting   = false;
    let paused     = false;

    const TYPE_SPEED   = 80;
    const DELETE_SPEED = 45;
    const PAUSE_AFTER  = 1800;
    const PAUSE_BEFORE = 400;

    const tick = () => {
      const current = roles[roleIndex];
      if (paused) return;

      if (!deleting) {
        typedTarget.textContent = current.slice(0, ++charIndex);
        if (charIndex === current.length) {
          paused = true;
          setTimeout(() => { deleting = true; paused = false; tick(); }, PAUSE_AFTER);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        typedTarget.textContent = current.slice(0, --charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          paused = true;
          setTimeout(() => { paused = false; tick(); }, PAUSE_BEFORE);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    };
    tick();
  }

  /* ── Stats counter (runs once when stat enters viewport) ── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el      = entry.target;
        const target  = parseInt(el.dataset.count, 10);
        const suffix  = el.dataset.suffix || '';
        const duration = 1600;
        const start    = performance.now();

        const update = (now) => {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(el => countObserver.observe(el));
  }

  /* ── Back-to-top button ── */
  const btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Page transition (fade out on nav clicks) ── */
  const overlay = document.getElementById('pageTransition');
  if (overlay) {
    // Fade in (page load)
    overlay.style.opacity = '1';
    requestAnimationFrame(() => {
      overlay.style.transition = 'opacity 0.4s ease';
      overlay.style.opacity = '0';
    });

    // Fade out on link clicks
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto') ||
          href.startsWith('http') || href.startsWith('tel')) return;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        overlay.style.opacity = '1';
        setTimeout(() => { window.location.href = href; }, 350);
      });
    });
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '72', 10);
        const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Copy email to clipboard (contact page) ── */
  const copyEmailBtn = document.getElementById('copyEmail');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      // <!-- UPDATE --> Replace with your actual email
      navigator.clipboard.writeText('niket.korgaonkar@nmims.in').then(() => {
        showToast('Email copied to clipboard!');
      });
    });
  }

  /* ── Contact form submit ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // <!-- UPDATE --> Wire this to a real backend/Formspree/EmailJS endpoint
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        showToast('Message sent! I\'ll get back to you soon.');
        contactForm.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      }, 1200);
    });
  }
});

/* ── Toast helper ── */
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
