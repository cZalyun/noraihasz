import type { Translations } from './hu';

export const en: Translations = {
  meta: {
    siteTitle: 'Nóra Ihász – Freelance Journalist',
    siteDescription:
      'As a journalist, I help you connect with your audience through authentic and engaging content.',
    homeTitle: 'Nóra Ihász – Freelance Journalist',
    homeDescription:
      'As a journalist, I help you connect with your audience through authentic and engaging content.',
    aboutTitle: 'About – Nóra Ihász',
    aboutDescription:
      'How I became a freelance journalist. Specializing in health, gastronomy, fashion, travel, and portraits.',
    servicesTitle: 'Services – Nóra Ihász',
    servicesDescription:
      'Request a quote! Journalism, communication consulting, social media projects, photo & video, media kit.',
    portfolioTitle: 'Portfolio – Nóra Ihász',
    portfolioDescription:
      'Portfolio – WMN, Remind, Dining Guide, Női Váltó, TritonLife, ÊTRE Organic Underwear, IttJártam.hu',
    atelierTitle: 'Atelier – Nóra Ihász',
    atelierDescription:
      'A professional workshop where journalists, editors, and creative professionals come together to share experiences.',
    contactTitle: 'Contact – Nóra Ihász',
    contactDescription:
      'Get in touch! Journalism, social media projects, photo & video, media kit.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    portfolio: 'Portfolio',
    atelier: 'Atelier',
    contact: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    greeting: 'Welcome!',
    tagline:
      'As a journalist, I help you connect with your audience through authentic and engaging content.',
    cta: 'Get to know me!',
    ctaLink: '/en/about',
  },
  testimonials: {
    heading: 'What my partners say about me:',
  },
  servicesOverview: {
    heading: 'Services',
    subtitle:
      'Services for publishers and businesses – in Hungarian and English.',
    cta: 'Write to me!',
    items: [
      'Journalism',
      'Communication Consulting',
      'Social Media Projects',
      'Photo & Video',
      'Media Kit',
    ],
  },
  about: {
    heading: 'How I became a freelance journalist',
    paragraphs: [
      'Asking the right questions the right way – that has always been my passion, no big secret.',
      "I graduated from ELTE's media program, and my career started at Kisalföld, the highest-circulation regional daily newspaper in Hungary.",
      'I worked with both the print and online teams, gaining diverse experience in the newsroom.',
      'I continued in the communications field, but soon realized I wanted to create my own business.',
      'I was motivated by my love for my profession, my desire for freedom, and my wish to add value to readers and clients through my articles. In 2020, I became a full-time entrepreneur.',
      'My journalistic curiosity draws me to many topics, but I specialize in: physical and mental health, gastronomy, fashion, travel, and portraits.',
      'In addition to writing articles, I also work on social media projects, primarily Instagram strategy, content planning, and management.',
      'Precision, creativity, fairness, openness, and joy – these are my ingredients for the freelance life. What would you add?',
    ],
  },
  services: {
    heading: 'Services',
    subtitle:
      'Services for publishers and businesses – in Hungarian and English.',
    cta: 'Found the right solution for you?',
    ctaButton: 'Write to me!',
  },
  portfolio: {
    heading: 'Portfolio',
    intro: 'Click the read more button to access my articles. Happy reading!',
    readMore: 'Read more',
    backToPortfolio: 'Back to portfolio',
  },
  atelier: {
    heading: 'Atelier',
    intro:
      'I dreamed up a professional workshop where journalists, editors, and creative professionals come together to exchange experiences, learn, debate, and have a good time.',
    nextEvent: 'Next event: details coming soon.',
    pastTopics: 'Past topics:',
  },
  contact: {
    heading: 'Get in touch!',
    info: 'info@noraihasz.com\n+36 30 208 0192',
    cta: 'Write to me!',
  },
  cta: {
    heading: "Let's work together!",
    text: 'Journalism, communication consulting, social media projects, photo & video, media kit.',
    button: 'Write to me!',
  },
  footer: {
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    newsletter: {
      heading: 'Journalist Community',
      description:
        "Instead of spamming, I'll only reach out when organizing an Atelier event.",
      button: 'Subscribe',
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
    },
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },
  language: {
    hu: 'Magyar',
    en: 'English',
    switchTo: 'Switch to Hungarian',
  },
  notFound: {
    heading: 'Page not found',
    description:
      'The page you are looking for does not exist. Redirecting to homepage...',
    link: 'Back to homepage',
  },
} as const;
