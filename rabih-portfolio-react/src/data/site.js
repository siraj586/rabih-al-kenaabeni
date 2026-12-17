export const SITE = {
  name: 'Rabih Al Kenaabeni',
  // All sentences shown on the site live in src/i18n/translations.js (English + Arabic).
  // This file keeps links, prices, amounts and dates.

  // ---------------------------------------------------------------
  // LINKS: replace each '#' with the real URL when you get it.
  // Every button/icon on the site reads from here, so one edit is enough.
  // ---------------------------------------------------------------
  links: {
    telegram: '#',
    whatsapp: '#',
    tiktok: '#',
    instagram: '#',
    facebook: '#',
    ttmmBuy: '#',
    ultimaRegister: '#'
  },

  ttmm: { originalPrice: '$100', price: '$49' },

  // PLACEHOLDER bonus amount: check the real terms with Ultima Markets before publishing.
  bonus: { amount: '100%' },

  // Seasonal layer. Dates are 'MM-DD' so it comes back every year by itself.
  //  - christmas: snow, fairy lights, candle tree, gift box, banner
  //  - newYear:   Dec 31 only: same decorations, plus gold fireworks and a midnight countdown
  // Everything switches off on Jan 1 and comes back on Dec 1.
  // Preview any season locally with ?season=christmas | newyear | off
  season: {
    enabled: true,
    christmas: { from: '12-01', to: '12-30' },
    newYear: { from: '12-31', to: '12-31' },
    // When the holiday bonus offer ends (local time). The banner counts down to it.
    // Leave it empty ('') to count down to Dec 31, 23:59:59 of the current year, every year.
    // A date that has already passed is ignored the same way.
    offerEndsAt: ''
  },

  footer: {
    contact: { phone: '+961 __ ___ ___', email: 'sirajmasoud95@gmail.com' },
    work: { handle: '@siraj.codes', site: 'sirajmasoudportfolio.netlify.app' }
  }
};

// Social list used by the Contact section. Labels: 'social.<key>' in translations.js
export const SOCIAL = [
  { key: 'telegram', href: SITE.links.telegram },
  { key: 'whatsapp', href: SITE.links.whatsapp },
  { key: 'tiktok', href: SITE.links.tiktok },
  { key: 'instagram', href: SITE.links.instagram },
  { key: 'facebook', href: SITE.links.facebook }
];

// Chips under the hero video. Labels: 'chip.<key>' in translations.js. `to` scrolls to a section, `href` opens a link.
export const HERO_CHIPS = [
  { key: 'ultima', to: '#ultima' },
  { key: 'ttmm', to: '#ttmm' },
  { key: 'telegram', href: SITE.links.telegram },
  { key: 'whatsapp', href: SITE.links.whatsapp },
  { key: 'tiktok', href: SITE.links.tiktok },
  { key: 'instagram', href: SITE.links.instagram }
];

export const ULTIMA_URL = import.meta.env.VITE_ULTIMA_URL || 'https://www.ultimamarkets.com';
