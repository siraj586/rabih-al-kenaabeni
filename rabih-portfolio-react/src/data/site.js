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
    ultimaRegister: 'https://ultgo.com/la-com/ENGLISH/WXrKv0vl'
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
  // code: Rabih's Ultima referral code, for people who sign up without the link.
  bonus: { amount: '100%', code: 'WXrKv0vl' }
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
