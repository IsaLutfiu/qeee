/**
 * Everything you are likely to change lives here: the name, contact details, numbers,
 * services, projects and team. Page headings and longer text are in the .html files.
 */
window.Bolder = window.Bolder || {};

window.Bolder.content = {
  brand: { name: 'Bolder Agency', first: 'Bolder', second: 'Agency.' },

  contact: {
    email: 'bolderagency@gmail.com',
    instagram: '',                 // e.g. 'yourhandle' (hidden while empty)
    phone: '',                     // e.g. '+383 00 000 000' (hidden while empty)
  },

  /* The numbers box under the hero. These figures come from the reference picture:
     put Bolder Agency's real ones here before the site goes online. */
  stats: [
    { value: '220+', label: 'Domestic And International Clients' },
    { value: '7+', label: 'Years Of Experience' },
    { value: '2100+', label: 'Websites, Designs, Reels, Posters...' },
  ],

  /* filter: the project category a service opens. With no project in it, the contact form opens. */
  services: [
    {
      name: 'Web Design',
      text: 'Pages that look sharp, read easily and lead visitors to the next step.',
      filter: 'Web Designs',
    },
    {
      name: 'Fullstack Development',
      text: 'Websites and web apps built end to end, fast to load and simple to update.',
      filter: 'Website Projects',
    },
    {
      name: 'Brand & Printing Products',
      text: 'Logos, identities and print pieces that stay consistent from card to billboard.',
      filter: 'Printing Design',
    },
    {
      name: 'Photoshooting & Videos',
      text: 'Product shots, reels and promo videos that show what you do at its best.',
      filter: 'Reels & Posters',
    },
    {
      name: 'Digital Marketing & Management',
      text: 'Content, campaigns and page management that keep your brand in front of people.',
      filter: 'Reels & Posters',
    },
  ],

  categories: ['Website Projects', 'Logo Projects', 'Web Designs', 'Printing Design', 'Reels & Posters'],

  /**
   * Your real projects. While the list is empty the site says new work is on its way.
   * Put pictures in an "images" folder next to index.html and add one entry per project:
   *
   *   {
   *     id: 'my-project',                 // short, no spaces
   *     title: 'Project name',
   *     categories: ['Web Designs'],      // from "categories" above
   *     tags: ['Branding', 'Design'],     // the small pills on the card
   *     description: 'One or two sentences about it.',
   *     image: 'images/my-project.jpg',
   *     logo: 'images/my-project-logo.svg',   // optional
   *     url: 'https://example.com/',          // optional: adds "View Live Project"
   *   },
   *
   * Also possible: challenge, approach, role, year, deliverables: ['...'].
   */
  projects: [
    {
      id: 'promus',
      title: 'Web Design & Development',
      categories: ['Website Projects', 'Web Designs'],
      tags: ['Design', 'Development'],
      description: 'A website for Promus, a Basel company offering caretaking, cleaning, flooring and painting services.',
      image: 'images/promus.jpg',
      logo: 'images/promus-logo.png',
      // url: 'https://...',   // add the live address to show "View Live Project"
    },
    {
      id: 'promus-logo',
      title: 'Logo Design',
      categories: ['Logo Projects'],
      tags: ['Logo', 'Branding'],
      description: 'The logo of Promus Dienstleistungen GmbH: spaced lowercase lettering under a single orange line.',
      image: 'images/promus-logo-card.png',
      home: false,                      // shown only under "Logo Projects"
    },
  ],

  /* The team block appears once someone is listed: { name, role, email, photo: 'images/name.jpg' } */
  team: [],
};
