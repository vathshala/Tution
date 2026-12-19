/**
 * Central configuration for Adams Tuitions.
 * Update academy contact info, WhatsApp number, timings, and links here
 * without rewriting application components.
 */

export const siteConfig = {
  name: 'Adams Tuitions',
  tagline: 'Quality Education. Personal Attention. Better Results.',
  shortDescription:
    'A modern private tuition academy empowering students from Primary to Higher Secondary with structured concept-based learning and personalized guidance.',
  siteUrl: 'https://adamstuitions.example',
  foundedNote: 'Editable placeholder — update with your academy founding year.',

  // Contact details (override via .env VITE_* variables in production)
  contact: {
    phoneDisplay: import.meta.env.VITE_ACADEMY_PHONE || '+91 00000 00000 (Placeholder)',
    phoneHref: import.meta.env.VITE_ACADEMY_PHONE
      ? `tel:${import.meta.env.VITE_ACADEMY_PHONE.replace(/[^\d+]/g, '')}`
      : '',
    whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, ''),
    email: import.meta.env.VITE_ACADEMY_EMAIL || 'admissions@adamstuitions.example',
    addressLine1: '[Your Building / Street Address]',
    addressLine2: '[Area, City, State — PIN Code]',
    officeHours: 'Mon – Sat: 8:00 AM – 8:00 PM (Editable)',
    mapEmbedUrl: import.meta.env.VITE_MAP_EMBED_URL || '',
  },

  socialLinks: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
    linkedin: 'https://linkedin.com/',
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Why Choose Us?', path: '/#why-choose-us' },
    { label: 'Contact', path: '/contact' },
  ],
} as const;

export const hasConfiguredPhone = Boolean(siteConfig.contact.phoneHref);
export const hasConfiguredWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
