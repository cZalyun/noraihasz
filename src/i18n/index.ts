import { hu, type Translations } from './hu';
import { en } from './en';
import type { Locale } from '@config/site.config';
import { siteConfig } from '@config/site.config';

const translations: Record<Locale, Translations> = { hu, en };

export function useTranslations(locale: Locale): Translations {
  return translations[locale] ?? translations[siteConfig.defaultLocale];
}

export function getLangFromUrl(url: URL): Locale {
  const [, lang] = url.pathname.split('/');
  if (lang === 'en') return 'en';
  return 'hu';
}

export function getLocaleLabel(locale: Locale): string {
  const labels: Record<Locale, string> = {
    hu: 'Magyar',
    en: 'English',
  };
  return labels[locale];
}

export { type Translations };
