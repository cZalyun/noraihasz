import type { Locale } from './site.config';

export interface NavItem {
  key: string;
  slugs: Record<Locale, string>;
  showInHeader: boolean;
  showInFooter: boolean;
  enabled: boolean;
}

export const pathnames: Record<string, Record<Locale, string>> = {
  home: { hu: '/', en: '/en' },
  about: { hu: '/rolam', en: '/en/about' },
  services: { hu: '/szolgaltatasok', en: '/en/services' },
  portfolio: { hu: '/portfolio', en: '/en/portfolio' },
  atelier: { hu: '/atelier', en: '/en/atelier' },
  contact: { hu: '/kapcsolat', en: '/en/contact' },
};

export const portfolioCategorySlugs: Record<string, Record<Locale, string>> = {
  body: { hu: 'test', en: 'body' },
  soul: { hu: 'lelek', en: 'soul' },
  gastronomy: { hu: 'gasztronomia', en: 'gastronomy' },
  fashion: { hu: 'divat', en: 'fashion' },
  travel: { hu: 'utazas', en: 'travel' },
  portrait: { hu: 'portre', en: 'portrait' },
};

export const navigationItems: NavItem[] = [
  {
    key: 'about',
    slugs: pathnames.about,
    showInHeader: true,
    showInFooter: false,
    enabled: true,
  },
  {
    key: 'services',
    slugs: pathnames.services,
    showInHeader: true,
    showInFooter: true,
    enabled: true,
  },
  {
    key: 'portfolio',
    slugs: pathnames.portfolio,
    showInHeader: true,
    showInFooter: true,
    enabled: true,
  },
  {
    key: 'atelier',
    slugs: pathnames.atelier,
    showInHeader: true,
    showInFooter: false,
    enabled: true,
  },
  {
    key: 'contact',
    slugs: pathnames.contact,
    showInHeader: true,
    showInFooter: true,
    enabled: true,
  },
];

export function getNavItems(location: 'header' | 'footer'): NavItem[] {
  return navigationItems.filter(
    (item) =>
      item.enabled &&
      (location === 'header' ? item.showInHeader : item.showInFooter),
  );
}

export function getLocalePath(key: string, locale: Locale): string {
  return pathnames[key]?.[locale] ?? '/';
}

export function getAlternateLocaleUrl(
  currentPath: string,
  targetLocale: Locale,
): string {
  const path = currentPath.replace(/\/$/, '') || '/';

  for (const [, slugs] of Object.entries(pathnames)) {
    const huSlug = slugs.hu;
    const enSlug = slugs.en;

    if (path === huSlug || path === enSlug) {
      return slugs[targetLocale];
    }
  }

  const huPortfolio = pathnames.portfolio.hu;
  const enPortfolio = pathnames.portfolio.en;

  if (
    path.startsWith(huPortfolio + '/') ||
    path.startsWith(enPortfolio + '/')
  ) {
    const isHu = path.startsWith(huPortfolio + '/');
    const categorySlug = isHu
      ? path.slice(huPortfolio.length + 1)
      : path.slice(enPortfolio.length + 1);

    for (const [, slugs] of Object.entries(portfolioCategorySlugs)) {
      const sourceLocale: Locale = isHu ? 'hu' : 'en';
      if (slugs[sourceLocale] === categorySlug) {
        return `${pathnames.portfolio[targetLocale]}/${slugs[targetLocale]}`;
      }
    }

    return pathnames.portfolio[targetLocale];
  }

  return targetLocale === 'hu' ? '/' : '/en';
}
