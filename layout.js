/** The parts every page shares: logo, header, closing call to action and footer. */
(function (B) {
  'use strict';

  /* The logo: a "B" whose lower bowl is the bigger one. */
  const SYMBOL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="mark" viewBox="0 0 38 44"><path fill="currentColor" d="M2 2h9v40H2zM14 2h8a9.5 9.5 0 0 1 0 19h-8zM14 23h11a9.5 9.5 0 0 1 0 19H14z"/></symbol>
  </svg>`;

  const PAGES = [
    { id: 'home', name: 'Home', href: 'index.html' },
    { id: 'services', name: 'Services', href: 'services.html' },
    { id: 'projects', name: 'Projects', href: 'work.html' },
    { id: 'about', name: 'About Us', href: 'about.html' },
  ];

  B.lockup = () => {
    const { first, second } = B.content.brand;
    return `<span class="lockup"><svg aria-hidden="true"><use href="#mark"/></svg><span>${first}<br>${second}</span></span>`;
  };

  B.layout = () => {
    const { brand } = B.content;
    const page = document.body.dataset.page;
    const current = (id) => (id === page ? ' aria-current="page"' : '');
    const links = PAGES.map((p) => `<a href="${p.href}"${current(p.id)}>${p.name}</a>`).join('');

    document.body.insertAdjacentHTML('afterbegin', SYMBOL);

    document.querySelector('[data-header]').innerHTML = `
      <div class="nav">
        <a class="nav__logo" href="index.html" aria-label="${brand.name}, home">${B.lockup()}</a>
        <nav class="nav__links" id="menu" aria-label="Main">
          ${links}
          <a class="nav__extra" href="contact.html"${current('contact')}>Contact Us</a>
        </nav>
        <a class="btn btn--white btn--small nav__cta" href="contact.html">Contact Us</a>
        <button type="button" class="nav__toggle" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
      </div>`;

    const cta = document.querySelector('[data-cta]');
    if (cta) {
      cta.innerHTML = `
        <h2 class="title grad reveal">Ready To Be Bolder?</h2>
        <p class="reveal">Tell us what you are working on and we will help it stand out.</p>
        <a class="btn btn--white reveal" href="${page === 'contact' ? '#form' : 'contact.html'}">Start your project</a>`;
    }

    document.querySelector('[data-footer]').innerHTML = `
      <a class="footer__logo" href="index.html" aria-label="${brand.name}, home">${B.lockup()}</a>
      <nav aria-label="Footer">${links}<a href="contact.html">Contact Us</a></nav>
      <p>© ${new Date().getFullYear()} Copyright · ${brand.name}</p>`;
  };
})((window.Bolder = window.Bolder || {}));
