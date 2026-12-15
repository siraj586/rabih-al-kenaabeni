export const SITE = {
  name: 'Rabih Al Kenaabeni',
  tagline: 'Learn to read the market and manage risk with Rabih Al Kenaabeni.',
  riskWarning: 'Risk warning: trading is high risk and you may lose all your capital. This content is not investment advice.',
  warningUltima: 'Note: regulators have issued warnings about this company. Check its license before depositing any money.',
  social: [
    { label: 'Instagram', icon: '📷', href: '#' },
    { label: 'TikTok', icon: '🎵', href: '#' },
    { label: 'WhatsApp', icon: '💬', href: '#' },
    { label: 'Facebook', icon: '📘', href: '#' }
  ],
  footer: {
    dev: { title: 'Designed and developed by Siraj Masoud', text: 'Web developer. Want a website like this? Get in touch.' },
    contact: { title: 'Contact the developer', phone: '+961 __ ___ ___', email: 'sirajmasoud95@gmail.com' },
    work: { title: 'My work', handle: '@siraj.codes', site: 'sirajmasoudportfolio.netlify.app' }
  }
};

export const ULTIMA_URL = import.meta.env.VITE_ULTIMA_URL || 'https://www.ultimamarkets.com';