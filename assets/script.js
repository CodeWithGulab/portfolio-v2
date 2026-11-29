/* Interactions without external JS dependencies. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const year = document.getElementById('year');
  const progress = document.getElementById('scrollProgress');
  const toast = document.getElementById('toast');
  const copyButton = document.getElementById('copyEmail');
  const email = 'parmargulab175@gmail.com';
  let toastTimer;

  // Persist the visitor's theme, but work gracefully if storage is unavailable.
  let storedTheme = null;
  try { storedTheme = localStorage.getItem('portfolio-v2-theme'); } catch (_) {}
  if (storedTheme === 'light' || storedTheme === 'dark') root.dataset.theme = storedTheme;
  const updateThemeLabel = () => {
    const light = root.dataset.theme === 'light';
    themeToggle?.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f4ed' : '#101411');
  };
  updateThemeLabel();
  themeToggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-v2-theme', root.dataset.theme); } catch (_) {}
    updateThemeLabel();
  });

  // Dropdown is keyboard-accessible and closes after navigating, Escape, or outside click.
  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    navLinks?.classList.remove('is-open');
  }
  menuToggle?.addEventListener('click', () => {
    const shouldOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    menuToggle.setAttribute('aria-label', shouldOpen ? 'Close navigation' : 'Open navigation');
    navLinks?.classList.toggle('is-open', shouldOpen);
  });
  navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('pointerdown', e => {
    if (navLinks?.classList.contains('is-open') && !e.target.closest('.nav-shell')) closeMenu();
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });

  // Section reveal with reduced-motion and older-browser fallbacks.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.055, rootMargin: '0px 0px -35px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // Functional accessible project filtering.
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const filterStatus = document.getElementById('filterStatus');
  document.querySelectorAll('.filter-chip').forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      let visible = 0;
      document.querySelectorAll('.filter-chip').forEach(chip => {
        const active = chip === button;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach(card => {
        const show = category === 'all' || (card.dataset.category || '').split(' ').includes(category);
        card.hidden = !show;
        if (show) {
          visible++;
          // Show filtered cards immediately, even if never scrolled into view.
          card.classList.add('is-revealed');
        }
      });
      if (filterStatus) filterStatus.textContent = `${visible} project${visible === 1 ? '' : 's'} shown for ${button.textContent.trim()}.`;
    });
  });

  // Contact uses real mailto links; the copy shortcut has a fallback for local file:// use.
  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
  }
  async function copyEmail() {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (_) {}
    if (!copied) {
      const temporary = document.createElement('textarea');
      temporary.value = email;
      temporary.setAttribute('readonly', '');
      temporary.style.position = 'fixed';
      temporary.style.opacity = '0';
      document.body.append(temporary);
      temporary.select();
      try { copied = document.execCommand('copy'); } catch (_) {}
      temporary.remove();
    }
    notify(copied ? 'Email address copied!' : 'Email: ' + email);
  }
  copyButton?.addEventListener('click', copyEmail);
  if (year) year.textContent = String(new Date().getFullYear());

  // Subtle reading progress and cursor ambient glow.
  let scrollScheduled = false;
  function updateScrollUI() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progress) progress.style.width = `${Math.max(0, Math.min(100, window.scrollY / max * 100))}%`;
    scrollScheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion) {
    let pointerScheduled = false;
    let pointerX = 0;
    let pointerY = 0;
    window.addEventListener('pointermove', e => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (pointerScheduled) return;
      pointerScheduled = true;
      requestAnimationFrame(() => {
        glow.style.left = `${pointerX}px`;
        glow.style.top = `${pointerY}px`;
        glow.classList.add('is-visible');
        pointerScheduled = false;
      });
    }, { passive: true });
    document.addEventListener('mouseleave', () => glow.classList.remove('is-visible'));
  }

  // Keep navigation context clear for sighted users, without disrupting anchor links.
  if ('IntersectionObserver' in window) {
    const sectionLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = sectionLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-current', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -55% 0px' });
    sections.forEach(section => navObserver.observe(section));
  }
})();
