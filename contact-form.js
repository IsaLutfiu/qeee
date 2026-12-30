/**
 * Contact page. The site has no server, so "Submit" opens the visitor's own
 * email app with the message already written.
 */
(function (B) {
  'use strict';

  const ICONS = {
    email: '<path d="M3 5.5h18v13H3zM3.5 6l8.500 7 8.500-7"/>',
    instagram: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.010"/>',
    phone: '<path d="M6.500 3.500 10 8l-2 2.500c1.200 2.500 3 4.300 5.500 5.500L16 14l4.500 3.500-2 3c-8 1-16-7-15-15z"/>',
  };

  B.contactForm = () => {
    const form = document.querySelector('#form');
    if (!form) return;
    const { contact, services, projects } = B.content;
    const status = form.querySelector('.form__status');
    const fields = [form.elements.email, form.elements.fullname, form.elements.message];

    /* ---------- The ways to reach us that are filled in ---------- */

    const ways = [
      contact.email && ['email', contact.email, `mailto:${contact.email}`],
      contact.instagram && ['instagram', `@${contact.instagram}`, `https://www.instagram.com/${contact.instagram}/`],
      contact.phone && ['phone', contact.phone, `tel:${contact.phone.replace(/[^+\d]/g, '')}`],
    ].filter(Boolean);

    document.querySelector('[data-ways]').innerHTML = ways
      .map(([icon, label, href]) => `
        <li><a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>
          <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg>${label}
        </a></li>`)
      .join('');

    /* a field holding only spaces is still empty */
    form.addEventListener('input', () => {
      fields.forEach((f) => f.setCustomValidity(f.value && !f.value.trim() ? 'This field is empty.' : ''));
    });

    /* ---------- Arriving from a service or a project ---------- */

    const [kind, value = ''] = location.hash.slice(1).split('/');
    const service = kind === 'need' && services.find((s) => encodeURIComponent(s.name) === value);
    const project = kind === 'similar' && projects.find((p) => p.id === value);
    if (service || project) {
      form.elements.message.value = service
        ? `We are interested in ${service.name}. `
        : `We would like something like ${project.title}. `;
      requestAnimationFrame(() => form.scrollIntoView({ block: 'center' }));
    }

    /* ---------- Sending ---------- */

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const [email, name, message] = fields.map((f) => f.value.trim());
      const subject = `New project enquiry from ${name}`;
      const body = `${message}\r\n\r\n${name}\r\n${email}`;

      const link = document.createElement('a');
      link.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      document.body.append(link);
      link.click();
      link.remove();

      status.hidden = false;
      status.textContent = `Your email app should open with the message ready. Press Send there. If nothing opens, write to ${contact.email}.`;
    });
  };
})((window.Bolder = window.Bolder || {}));
