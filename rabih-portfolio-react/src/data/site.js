export const SITE = {
  name: 'Rabih Al Kenaabeni',
  tagline: 'Learn to read the market and manage risk with Rabih Al Kenaabeni.',
  riskWarning: 'Risk warning: trading is high risk and you may lose all your capital. This content is not investment advice.',
  warningUltima: 'Note: regulators have issued warnings about this company. Check its license before depositing any money.',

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

  ttmm: { originalPrice: '$100', price: '$49', period: '/ month' },

  // PLACEHOLDER bonus text, check the real terms with Ultima Markets before publishing.
  bonus: {
    amount: '100%',
    title: 'Welcome bonus',
    text: 'Register under Rabih\'s name and get a 100% bonus on your deposit.',
    terms: 'Terms and conditions apply. Check the official bonus terms (minimum deposit, withdrawal conditions) with Ultima Markets before depositing.'
  },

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
    dev: { title: 'Designed and developed by Siraj Masoud', text: 'Web developer. Want a website like this? Get in touch.' },
    contact: { title: 'Contact the developer', phone: '+961 __ ___ ___', email: 'sirajmasoud95@gmail.com' },
    work: { title: 'My work', handle: '@siraj.codes', site: 'sirajmasoudportfolio.netlify.app' }
  }
};

// Social list used by the Contact section.
export const SOCIAL = [
  { key: 'telegram', label: 'Telegram', href: SITE.links.telegram },
  { key: 'whatsapp', label: 'WhatsApp', href: SITE.links.whatsapp },
  { key: 'tiktok', label: 'TikTok', href: SITE.links.tiktok },
  { key: 'instagram', label: 'Instagram', href: SITE.links.instagram },
  { key: 'facebook', label: 'Facebook', href: SITE.links.facebook }
];

// Chips under the hero video. `to` scrolls to a section, `href` opens a link.
export const HERO_CHIPS = [
  { key: 'ultima', label: 'Ultima Markets', to: '#ultima' },
  { key: 'ttmm', label: 'TTMM Indicator', to: '#ttmm' },
  { key: 'telegram', label: 'Telegram community', href: SITE.links.telegram },
  { key: 'whatsapp', label: 'WhatsApp community', href: SITE.links.whatsapp },
  { key: 'tiktok', label: 'TikTok Live', href: SITE.links.tiktok },
  { key: 'instagram', label: 'Instagram', href: SITE.links.instagram }
];

export const ULTIMA_URL = import.meta.env.VITE_ULTIMA_URL || 'https://www.ultimamarkets.com';
