import type { Locale } from '@config/site.config';

export interface Service {
  key: string;
  icon: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const services: Service[] = [
  {
    key: 'journalism',
    icon: 'pen',
    title: { hu: 'Újságírás', en: 'Journalism' },
    description: {
      hu: 'Online platformoknak és print kiadványoknak: témaötletek gyűjtésétől a cikkek, interjúk, riportok megírásáig minden lépésnél számíthatsz rám. Szerkesztőségi és támogatott tartalmakat egyaránt készítek. Vállalkozásoknak: szakmai cikkekkel, PR-anyagokkal, blogírással támogatom a kommunikációdat. Fókusz: fizikai és mentális egészség, gasztronómia, divat, utazás, portré.',
      en: 'For online platforms and print publications: from collecting topic ideas to writing articles, interviews, and reports – you can count on me every step of the way. I create both editorial and sponsored content. For businesses: I support your communication with professional articles, PR materials, and blog writing. Focus: physical and mental health, gastronomy, fashion, travel, portraits.',
    },
  },
  {
    key: 'consulting',
    icon: 'lightbulb',
    title: { hu: 'Kommunikációs konzultáció', en: 'Communication Consulting' },
    description: {
      hu: 'Mentorálás és tanácsadás keretében támogatást nyújtok abban, hogy a kommunikáció terén felmerülő kihívásokat tudatosan erősséggé alakítsd. Segítek átlátni a különböző felületek, eszközök és stratégiák rendszerét, hogy a kommunikációd következetes, hiteles és célzott legyen. A közös munka fókusza a saját, valamint a vállalkozásod hangjának megtalálása és magabiztos használata – anélkül, hogy elvesznél a lehetőségek sokaságában.',
      en: 'Through mentoring and consulting, I help you consciously turn communication challenges into strengths. I help you understand the system of different platforms, tools, and strategies so that your communication is consistent, authentic, and targeted. The focus of our collaboration is finding and confidently using your own voice and that of your business – without getting lost in the multitude of possibilities.',
    },
  },
  {
    key: 'mediakit',
    icon: 'briefcase',
    title: { hu: 'Media kit', en: 'Media Kit' },
    description: {
      hu: 'Szeretnél professzionális megjelenést biztosítani a média számára? Elkészítem a media kitedet, ami tartalmazhat rövid cégprofilt, történetet, szolgáltatásokat, elérhetőségeket, képeket és linkeket. Mindez egy helyen, újságírói szemmel összeállítva segít, hogy gördülékeny és gyors legyen az együttműködés a médiával, influencerekkel vagy más partnerekkel. Egy jól strukturált és szép media kit növelheti a sajtómegjelenések számát.',
      en: 'Want to ensure a professional appearance for the media? I create your media kit, which can include a brief company profile, story, services, contacts, images, and links. All in one place, compiled through a journalistic lens, helping ensure smooth and fast collaboration with media, influencers, or other partners. A well-structured and beautiful media kit can increase your press coverage.',
    },
  },
  {
    key: 'social',
    icon: 'instagram',
    title: { hu: 'Közösségi média', en: 'Social Media' },
    description: {
      hu: 'Összpontosíts arra, amiben a legjobb vagy, én pedig intézem az Instagram-oldaladat! Konzultáció, stratégia, tartalomtervezés, menedzsment.',
      en: "Focus on what you do best, and I'll handle your Instagram! Consultation, strategy, content planning, management.",
    },
  },
  {
    key: 'photo',
    icon: 'camera',
    title: { hu: 'Fotó & videó', en: 'Photo & Video' },
    description: {
      hu: 'Kampány, esemény, portré, étel, termék – fantasztikus partnereimmel megörökítjük a legfontosabb momentumokat.',
      en: 'Campaigns, events, portraits, food, products – together with my fantastic partners, we capture the most important moments.',
    },
  },
];
