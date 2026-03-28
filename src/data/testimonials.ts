import type { Locale } from '@config/site.config';

export interface Testimonial {
  text: Record<Locale, string>;
  author?: string;
}

export const testimonials: Testimonial[] = [
  {
    text: {
      hu: '„Nórival az első perctől gördülékeny és előremutató a közös munka. Értékelem, hogy a rábízott témákhoz komplexen és érzékenyen közelít, mindig átgondolt, igényes és nem utolsósorban, helyesírási hibáktól mentes szövegeket ad le. Nyitott és kíváncsi hozzáállása nagy érték a csapatban!"',
      en: '"Working with Nóri has been smooth and forward-thinking from the very first moment. I appreciate that she approaches assigned topics with complexity and sensitivity, always delivering thoughtful, high-quality, and error-free texts. Her open and curious attitude is a great asset to the team!"',
    },
  },
  {
    text: {
      hu: '„Nóri a fiatal újságírók azon generációjába tartozik, akik komolyan veszik a munkájukat. Mai rohanó világunkban, amikor a mennyiség fontosabb a minőségnél, ez a hozzáállás ritka kincs, éppen ezért nagyon szeretek Nórival dolgozni. A Remind magazin nyomtatott és online oldalára készült anyagai mind arról tanúskodnak, hogy Nóri időt és energiát szánt elkészítésükre. Mindehhez pedig egy karakteres, jó stílus is társul, amitől olvasmányosak Nóri cikkei."',
      en: '"Nóri belongs to the generation of young journalists who take their work seriously. In today\'s fast-paced world where quantity trumps quality, this attitude is a rare treasure, which is exactly why I love working with Nóri. Her materials for Remind magazine\'s print and online pages all demonstrate the time and energy she invests. And to top it off, her distinctive, engaging style makes her articles a pleasure to read."',
    },
  },
  {
    text: {
      hu: '„Nóri igazi kincs az újságírás világában. Agilis és lelkes, mindig készen áll a kihívásokra, képes mélyen belemerülni a témákba. Remek kérdező, aki kedves személyiségével gyorsan bizalmat ébreszt interjúalanyai körében, így valóban értékes és hiteles tartalmakat tud alkotni. Szakmai felkészültsége és elkötelezettsége példaértékű, öröm vele együtt dolgozni. Munkái nem csak informatívak, hanem szívhez szólóak is, amiért az olvasók is hamar megszeretik őt."',
      en: '"Nóri is a true gem in the world of journalism. Agile and enthusiastic, always ready for challenges, able to deeply immerse herself in topics. An excellent interviewer who quickly builds trust with her warm personality, enabling her to create truly valuable and authentic content. Her professionalism and dedication are exemplary, and it\'s a joy to work with her. Her work is not only informative but also heartfelt, which is why readers quickly grow fond of her."',
    },
  },
  {
    text: {
      hu: '„Nagyon szerettem Nórival dolgozni. Precízen, alapos utánajárással írta a cikkeket, ráadásul nagyon klassz ötletei is voltak a témákkal kapcsolatban. Az írás iránti rajongása minden egyes tőle kapott anyagban érezhető. Őszintén ajánlom!"',
      en: '"I really enjoyed working with Nóri. She wrote articles with precision and thorough research, and she also had really great ideas about the topics. Her passion for writing is evident in every piece she delivers. I sincerely recommend her!"',
    },
  },
  {
    text: {
      hu: '„Nórival két évig dolgoztunk együtt. Ajánlás útján kerestem meg és blogcikkek írásával bíztam meg elsőként. Munkájában pontos, precíz és mindig tartotta a határidőt. Előre egyeztetett terv alapján dolgoztunk és mindig mindennel időben elkészült. Később már a social media felületünket is ő kezelte. Lelkiismeretes munkája elismerést érdemel! Köszönöm az együttműködést, Nóri."',
      en: '"We worked with Nóri for two years. I found her through a recommendation and first entrusted her with writing blog articles. She is punctual, precise, and always met deadlines. We worked according to a pre-agreed plan and she always completed everything on time. Later, she also managed our social media channels. Her conscientious work deserves recognition! Thank you for the collaboration, Nóri."',
    },
  },
];
