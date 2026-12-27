export const SITE = {
  name: 'Rabih Al Kenaabeni',
  // All sentences shown on the site live in src/i18n/translations.js (English + Arabic).
  // This file keeps links, prices, amounts and dates.

  // ---------------------------------------------------------------
  // LINKS: replace each '#' with the real URL when you get it.
  // Every button/icon on the site reads from here, so one edit is enough.
  // ---------------------------------------------------------------
  links: {
    telegram: 'https://t.me/+APH4ASLpGz1hNDM0',
    tiktok: 'https://www.tiktok.com/@rabih_alkinaabani',
    instagram: 'https://www.instagram.com/rabih.alkinaabani',
    facebook: 'https://www.facebook.com/rabih.alknabeny',
    ttmmBuy: 'https://t.me/Rabih_TTMM',
    ultimaRegister: 'https://ultgo.com/la-com/ENGLISH/WXrKv0vl',
    // Same affiliate account, for people who use the Ultima Markets app. Sign-up is by phone number.
    ultimaApp: 'https://h5.umteches.com/h5/thirdparty/support/register?agentAccount=NzIzNTA3Mg=='
  },

  // Videos are not filmed yet. false hides the hero video, the Watch & Learn section,
  // its navbar link and the /videos page. Set it to true to bring them all back.
  videosEnabled: false,

  ttmm: { originalPrice: '$100', price: '$50' },

  // Indicator video in the TTMM section, one per language. Files go in /public/videos/,
  // 720p MP4 to stay light. Leave src empty to hide the player in that language.
  // Not affected by videosEnabled above.
  ttmmVideo: {
    en: { src: '/videos/ttmm-en.mp4', poster: '/videos/ttmm-en.webp' },
    ar: { src: '/videos/ttmm-ar.mp4', poster: '/videos/ttmm-ar.webp' }
  },

  // PLACEHOLDER bonus amount: check the real terms with Ultima Markets before publishing.
  bonus: { amount: '100%' },

  // Seasonal layer. Dates are 'MM-DD' so it comes back every year by itself.
  //  - christmas: snow, fairy lights, gift box, banner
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

  // Developer credit: the developer's name in the footer opens this Instagram profile.
  footer: {
    devInstagram: 'https://www.instagram.com/siraj.codes/'
  }
};

// Page sections shown in the navbar. Labels are keys in translations.js
export const SECTION_LINKS = [
  { key: 'nav.home', hash: '#hero' },
  { key: 'nav.about', hash: '#about' },
  ...(SITE.videosEnabled ? [{ key: 'nav.watch', hash: '#watch' }] : []),
  { key: 'nav.ultima', hash: '#ultima' },
  { key: 'nav.results', hash: '#results' },
  { key: 'nav.contact', hash: '#contact' }
];

// Accounts listed in the Contact section. Labels: 'social.<key>' in translations.js
// Telegram is not here: it is the big gold button next to the list.
export const SOCIAL = [
  { key: 'instagram', href: SITE.links.instagram },
  { key: 'tiktok', href: SITE.links.tiktok },
  { key: 'facebook', href: SITE.links.facebook }
];

// Chips in the hero. Labels: 'chip.<key>' in translations.js. `to` is the section to scroll to.
export const HERO_CHIPS = [
  { key: 'ultima', to: '#ultima' },
  { key: 'ttmm', to: '#ttmm' },
  { key: 'communities', to: '#contact', highlight: true }
];

export const ULTIMA_URL = import.meta.env.VITE_ULTIMA_URL || 'https://www.ultimamarkets.com';
