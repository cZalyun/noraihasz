export type Locale = 'hu' | 'en';

export const siteConfig = {
  domain: 'noraihasz.peterbenceczaun.me',
  protocol: 'https' as const,
  get url() {
    return `${this.protocol}://${this.domain}`;
  },
  name: 'Ihász Nóra',
  defaultLocale: 'hu' as Locale,
  locales: ['hu', 'en'] as readonly Locale[],
  features: {
    darkMode: true,
    newsletter: true,
    atelier: true,
    portfolio: true,
    cookieConsent: false,
  },
  pages: {
    home: true,
    about: true,
    services: true,
    portfolio: true,
    atelier: true,
    contact: true,
  } as Record<string, boolean>,
  contact: {
    email: 'info@noraihasz.com',
    phone: '+36 30 208 0192',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/nora-ihasz/',
    instagram: 'https://www.instagram.com/glammedupmap/',
  },
  images: {
    avatar: '/images/general/avatar.jpg',
    homeHero: '/images/content/home-hero.jpg',
    services: '/images/content/services.jpg',
    atelier: '/images/content/atelier.jpg',
    ogDefault: '/images/og/default.png',
    ogServices: '/images/og/services.jpg',
    ogPortfolio: '/images/og/portfolio.png',
    ogContact: '/images/og/contact.png',
    favicon: '/favicon.svg',
  },
} as const;

export type SiteConfig = typeof siteConfig;
