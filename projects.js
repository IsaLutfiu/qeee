/**
 * Project cards, the category pills and the project pop-up.
 * Addresses: #project/<id> opens a project, #filter/<category> picks a category.
 */
(function (B) {
  'use strict';

  const ARROW = '<svg class="ico" viewBox="0 0 14 12" aria-hidden="true"><path d="M1 6h12M8 1l5 5-5 5"/></svg>';

  B.projects = () => {
    const { categories, projects } = B.content;
    const root = document.querySelector('[data-projects]');
    if (!root) return;

    const pills = document.querySelector('[data-pills]');
    const dialog = document.querySelector('#project-dialog');
    const filtering = document.body.dataset.page === 'projects';
    /* only id and title are needed; the rest of a project is optional */
    const all = projects.map((p) => ({ categories: [], tags: [], ...p }));
    const limit = Number(root.dataset.limit) || Infinity;
    /* "home: false" keeps a project off the home page */
    let visible = all.filter((p) => filtering || p.home !== false).slice(0, limit);
    let current = null;

    /* ---------- Pills: links on the home page, filters on the projects page ---------- */

    if (pills) {
      if (filtering && !all.length) pills.hidden = true;
      pills.innerHTML = filtering
        ? categories
            .map((c) => `<button type="button" class="pill" data-filter="${c}" aria-pressed="false">${c}</button>`)
            .join('')
        : categories
            .map((c) => `<a class="pill" href="work.html#filter/${encodeURIComponent(c)}">${c} ${ARROW}</a>`)
            .join('');
    }

    /* ---------- Cards ---------- */

    const picture = (p) => (p.image
      ? `<img src="${p.image}" alt="" loading="lazy">`
      : `<span aria-hidden="true">${p.title}</span>`);

    const tags = (p) => (p.tags.length ? `<ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>` : '');

    const live = (p) => (p.url
      ? `<a class="btn btn--white btn--small" href="${p.url}" target="_blank" rel="noopener noreferrer">View Live Project</a>`
      : '');

    const card = (p) => `
      <article class="project" data-id="${p.id}">
        <div class="project__in">
          <button type="button" class="project__media" data-open aria-label="View ${p.title}">${picture(p)}</button>
          <div class="project__info">
            ${tags(p)}
            <h3 class="grad">${p.title}</h3>
            ${p.description ? `<p>${p.description}</p>` : ''}
            <div class="project__foot">
              ${p.logo ? `<img class="project__logo" src="${p.logo}" alt="${p.title} logo">` : '<span></span>'}
              <div class="project__actions">
                <button type="button" class="btn btn--ghost btn--small" data-open>View Project</button>
                ${live(p)}
              </div>
            </div>
          </div>
        </div>
      </article>`;

    const empty = (title, text) => `
      <div class="project project--empty reveal">
        <div class="project__in">
          <svg class="project__mark" aria-hidden="true"><use href="#mark"/></svg>
          <h3 class="grad">${title}</h3>
          <p>${text}</p>
          <a class="btn btn--white" href="contact.html">Start a Project</a>
        </div>
      </div>`;

    function draw() {
      if (!all.length) {
        root.innerHTML = empty('New work is on its way.', 'We are getting our projects ready to show. In the meantime, tell us what you are planning.');
      } else if (!visible.length) {
        root.innerHTML = empty('Nothing here yet.', 'Pick another category, or tell us what you need.');
      } else {
        root.innerHTML = visible.map(card).join('');
      }
      /* cards drawn after a filter change are shown at once */
      if (window.__booted) root.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    }

    function filter(category) {
      /* the first category is the one shown when none is asked for */
      const chosen = categories.includes(category) ? category : categories[0];
      visible = all.filter((p) => p.categories.includes(chosen));
      pills.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === chosen)));
      draw();
    }

    /* ---------- Pop-up ---------- */

    const block = (title, text) => (text ? `<h3>${title}</h3><p>${text}</p>` : '');
    const row = (term, value) => (value ? `<div><dt>${term}</dt><dd>${value}</dd></div>` : '');

    function show(id) {
      const list = visible.some((p) => p.id === id) ? visible : all;
      const at = list.findIndex((p) => p.id === id);
      if (at < 0) return;
      const p = list[at];
      current = id;
      dialog.innerHTML = `
        <div class="modal__box">
          <div class="modal__media">${picture(p)}</div>
          <div class="modal__info">
            <button type="button" class="modal__round modal__close" data-close aria-label="Close">
              <svg class="ico" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>
            </button>
            ${tags(p)}
            <h2 id="dialog-title" class="grad" tabindex="-1">${p.title}</h2>
            ${p.description ? `<p>${p.description}</p>` : ''}
            ${block('The challenge', p.challenge)}
            ${block('The approach', p.approach)}
            <dl>
              ${row('Role', p.role)}
              ${row('Year', p.year)}
              ${row('Deliverables', (p.deliverables || []).join(', '))}
            </dl>
            <div class="modal__actions">
              ${live(p)}
              <a class="btn btn--ghost btn--small" href="contact.html#similar/${p.id}">Start a similar project</a>
            </div>
            <div class="modal__nav">
              <button type="button" class="modal__round" data-step="-1" aria-label="Previous project">
                <svg class="ico ico--back" viewBox="0 0 14 12" aria-hidden="true"><path d="M1 6h12M8 1l5 5-5 5"/></svg>
              </button>
              <span>${at + 1} / ${list.length}</span>
              <button type="button" class="modal__round" data-step="1" aria-label="Next project">${ARROW}</button>
            </div>
          </div>
        </div>`;
      if (!dialog.open) dialog.showModal();
      dialog.querySelector('#dialog-title').focus({ preventScroll: true });
    }

    function close() {
      current = null;
      if (dialog.open) dialog.close();
      if (location.hash.startsWith('#project/')) history.replaceState(null, '', location.pathname + location.search);
    }

    function step(by) {
      const list = visible.some((p) => p.id === current) ? visible : all;
      const next = list[(list.findIndex((p) => p.id === current) + by + list.length) % list.length];
      history.replaceState(null, '', `#project/${next.id}`);
      show(next.id);
      dialog.querySelector(`[data-step="${by}"]`).focus({ preventScroll: true });
    }

    function sync() {
      const [kind, value] = location.hash.slice(1).split('/');
      if (kind === 'filter' && filtering && value) {
        filter(decodeURIComponent(value));
        requestAnimationFrame(() => document.querySelector('#list').scrollIntoView());
      }
      if (kind === 'project') show(value);
      else if (current) close();
    }

    root.addEventListener('click', (event) => {
      if (!event.target.closest('[data-open]')) return;
      const { id } = event.target.closest('.project').dataset;
      history.pushState(null, '', `#project/${id}`);
      show(id);
    });

    if (filtering && pills) {
      pills.addEventListener('click', (event) => {
        const button = event.target.closest('[data-filter]');
        if (button) filter(button.dataset.filter);
      });
    }

    dialog.addEventListener('click', (event) => {
      /* a click on the dimmed backdrop lands on the dialog itself */
      if (event.target === dialog || event.target.closest('[data-close]')) close();
      const arrow = event.target.closest('[data-step]');
      if (arrow) step(Number(arrow.dataset.step));
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    });
    dialog.addEventListener('close', () => current && close());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);

    if (filtering && pills) filter(categories[0]);
    else draw();
    sync();
  };
})((window.Bolder = window.Bolder || {}));
