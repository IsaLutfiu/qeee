/** Fills in whatever parts the current page has a place for, then starts the motion. */
(function (B) {
  'use strict';

  const { brand, stats, services, projects, team } = B.content;
  const page = document.body.dataset.page;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  B.layout();

  /* ---------- Logo strip: two equal halves make the loop seamless ---------- */

  const strip = $('[data-marquee]');
  if (strip) {
    const half = `<div>${B.lockup().repeat(12)}</div>`;
    strip.innerHTML = half + half;
  }

  /* ---------- Numbers ---------- */

  const numbers = $('[data-stats]');
  if (numbers) {
    numbers.innerHTML = stats
      .map((s) => `<div class="stat"><p class="stat__value">${s.value}</p><p>${s.label}</p></div>`)
      .join('');
  }

  /* ---------- Service rows ---------- */

  const rows = $('[data-services]');
  if (rows) {
    const link = (s) => (projects.some((p) => (p.categories || []).includes(s.filter))
      ? `work.html#filter/${encodeURIComponent(s.filter)}`
      : `contact.html#need/${encodeURIComponent(s.name)}`);

    rows.innerHTML = services
      .map((s, i) => `
        <li class="reveal">
          <a class="service" href="${link(s)}">
            <span class="service__n grad">${String(i + 1).padStart(2, '0')}</span>
            <span class="service__body">
              <span class="service__name grad">${s.name}</span>
              ${page === 'services' ? `<span class="service__text">${s.text}</span>` : ''}
            </span>
            <span class="service__arrow" aria-hidden="true">
              <svg class="ico" viewBox="0 0 12 12"><path d="M2 10 10 2M3 2h7v7"/></svg>
            </span>
          </a>
        </li>`)
      .join('');
  }

  /* the outlined name running behind the rows */
  const backdrop = $('[data-backdrop]');
  if (backdrop) {
    const words = brand.name.replace(/\s+/g, '').toUpperCase().repeat(14);
    backdrop.innerHTML = Array.from({ length: 18 }, () => `<p>${words}</p>`).join('');
  }

  /* ---------- Team: shown once someone is listed ---------- */

  const crew = $('[data-team]');
  if (crew && team.length) {
    crew.hidden = false;
    crew.querySelector('ul').innerHTML = team
      .map((m) => `
        <li class="member reveal">
          ${m.photo ? `<img src="${m.photo}" alt="${m.name}" loading="lazy">` : ''}
          ${m.email ? `<a href="mailto:${m.email}">${m.email}</a>` : ''}
          <h3>${m.name}</h3>
          <p>${m.role || ''}</p>
        </li>`)
      .join('');
  }

  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  B.projects();
  B.contactForm();

  /* ---------- Phone menu ---------- */

  const toggle = $('.nav__toggle');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.closest('.nav').classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => event.key === 'Escape' && setMenu(false));
  document.addEventListener('click', (event) => !event.target.closest('.nav') && setMenu(false));

  /* ---------- Entrances: everything marked "reveal" fades up when first seen ---------- */

  const enter = (el) => el.classList.add('in');
  if (still || !('IntersectionObserver' in window)) {
    $$('.reveal').forEach(enter);
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        /* also anything already scrolled past, e.g. after an anchor jump */
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        enter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach((el) => observer.observe(el));
  }

  window.__booted = true;
})(window.Bolder);
