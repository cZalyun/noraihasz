import type { Locale } from '@config/site.config';

export interface AtelierEvent {
  title: Record<Locale, string>;
  guest?: string;
}

export const pastEvents: AtelierEvent[] = [
  {
    title: {
      hu: 'Szabadúszás vs. szerkesztőség – hol naposabb az élet?',
      en: 'Freelancing vs. newsroom – where is life sunnier?',
    },
    guest: 'Ujlaky István, a Roadster újságírója',
  },
  {
    title: {
      hu: 'Klasszikus újságírás vs. szakújságírás – messzebbre vagy mélyebbre lássunk?',
      en: 'Classic journalism vs. specialized journalism – should we see farther or deeper?',
    },
    guest: 'Tiefenthaler Eszter, a Vince szerkesztő-újságírója',
  },
];
