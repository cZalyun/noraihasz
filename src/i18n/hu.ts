export interface Translations {
  meta: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    portfolioTitle: string;
    portfolioDescription: string;
    atelierTitle: string;
    atelierDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    atelier: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    greeting: string;
    tagline: string;
    cta: string;
    ctaLink: string;
  };
  testimonials: {
    heading: string;
  };
  servicesOverview: {
    heading: string;
    subtitle: string;
    cta: string;
    items: readonly string[];
  };
  about: {
    heading: string;
    paragraphs: readonly string[];
  };
  services: {
    heading: string;
    subtitle: string;
    cta: string;
    ctaButton: string;
  };
  portfolio: {
    heading: string;
    intro: string;
    readMore: string;
    backToPortfolio: string;
  };
  atelier: {
    heading: string;
    intro: string;
    nextEvent: string;
    pastTopics: string;
  };
  contact: {
    heading: string;
    info: string;
    cta: string;
  };
  cta: {
    heading: string;
    text: string;
    button: string;
  };
  footer: {
    rights: string;
    privacy: string;
    terms: string;
    newsletter: {
      heading: string;
      description: string;
      button: string;
      namePlaceholder: string;
      emailPlaceholder: string;
    };
  };
  theme: {
    light: string;
    dark: string;
    system: string;
  };
  language: {
    hu: string;
    en: string;
    switchTo: string;
  };
  notFound: {
    heading: string;
    description: string;
    link: string;
  };
}

export const hu: Translations = {
  meta: {
    siteTitle: 'Ihász Nóra – Freelance újságíró',
    siteDescription:
      'Újságíróként abban támogatom a tevékenységedet, hogy hiteles és izgalmas tartalmakkal kapcsolódj a célközönségedhez, közösségedhez.',
    homeTitle: 'Ihász Nóra – Freelance újságíró',
    homeDescription:
      'Újságíróként abban támogatom a tevékenységedet, hogy hiteles és izgalmas tartalmakkal kapcsolódj a célközönségedhez, közösségedhez.',
    aboutTitle: 'Rólam – Ihász Nóra',
    aboutDescription:
      'Hogyan váltam freelance újságíróvá? Fizikai és mentális egészség, gasztronómia, divat, utazás, portré.',
    servicesTitle: 'Szolgáltatások – Ihász Nóra',
    servicesDescription:
      'Kérj ajánlatot! Újságírás, kommunikációs konzultáció, social media projektek, fotó & videó, media kit.',
    portfolioTitle: 'Portfólió – Ihász Nóra',
    portfolioDescription:
      'Portfólió – WMN, Remind, Dining Guide, Női Váltó, TritonLife, ÊTRE Organic Underwear, IttJártam.hu',
    atelierTitle: 'Atelier – Ihász Nóra',
    atelierDescription:
      'Szakmai műhely, ahol újságírók, szerkesztők, kreatív szakemberek ülnek össze, hogy tapasztalatot cseréljenek.',
    contactTitle: 'Kapcsolat – Ihász Nóra',
    contactDescription:
      'Érdeklődj most! Újságírás, social media projektek, fotó & videó, media kit.',
  },
  nav: {
    home: 'Főoldal',
    about: 'Rólam',
    services: 'Szolgáltatások',
    portfolio: 'Portfólió',
    atelier: 'Atelier',
    contact: 'Kapcsolat',
    menuOpen: 'Menü megnyitása',
    menuClose: 'Menü bezárása',
  },
  hero: {
    greeting: 'Örülök, hogy itt vagy.',
    tagline:
      'Újságíróként abban támogatom a tevékenységedet, hogy hiteles és izgalmas tartalmakkal kapcsolódj a célközönségedhez, közösségedhez.',
    cta: 'Ismerj meg közelebbről!',
    ctaLink: '/rolam',
  },
  testimonials: {
    heading: 'Amikor a partnereimet kérdezed, így mesélnek rólam:',
  },
  servicesOverview: {
    heading: 'Szolgáltatások',
    subtitle:
      'Szolgáltatások kiadóknak, vállalkozásoknak – magyar és angol nyelven.',
    cta: 'Írj nekem!',
    items: [
      'Újságírás',
      'Kommunikációs konzultáció',
      'Social media projektek',
      'Fotó & videó',
      'Media kit',
    ],
  },
  about: {
    heading: 'Hogyan váltam freelance újságíróvá?',
    paragraphs: [
      'Jót és jól kérdezni – mindig is ez volt a szenvedélyem, nincs nagy titok.',
      'Az ELTE médiaszakán diplomáztam, közben a Kisalföldnél, a legnagyobb példányszámban eladott regionális napilapnál indult a pályám.',
      'A print és az online csapattal egyaránt együtt dolgoztam, sokrétű tapasztalatra tettem szert a szerkesztőségben.',
      'Kommunikációs területen folytattam, de hamar tudatosult bennem, hogy saját vállalkozást szeretnék létrehozni.',
      'Egyszerre motivált a hivatásom szeretete, a szabadságvágyam, és hogy értéket adjak a cikkeimmel az olvasóknak és a megrendelőimnek. 2020-ban főállású vállalkozó lettem.',
      'Az újságírói kíváncsiságom sokféle témához képes közel vinni, de az alábbiakra specializálódtam: fizikai és mentális egészség, gasztronómia, divat, utazás, portré.',
      'A cikkírás mellett social media projektekkel is foglalkozom, leginkább Instagram stratégiával, tartalomtervezéssel és menedzsmenttel.',
      'Precizitás, kreativitás, korrektség, nyitottság és öröm – nálam ezek a freelancer-lét hozzávalói. És te miket tennél hozzá?',
    ],
  },
  services: {
    heading: 'Szolgáltatások',
    subtitle:
      'Szolgáltatások kiadóknak, vállalkozásoknak – magyar és angol nyelven.',
    cta: 'Rád talált valamelyik megoldás?',
    ctaButton: 'Írj nekem!',
  },
  portfolio: {
    heading: 'Portfólió',
    intro: 'Az írásaimat a tovább gombra kattintva éred el. Olvasásra fel!',
    readMore: 'Tovább',
    backToPortfolio: 'Vissza a portfólióhoz',
  },
  atelier: {
    heading: 'Atelier',
    intro:
      'Megálmodtam egy szakmai műhelyt, ahol újságírók, szerkesztők, kreatív szakemberek ülnek össze, hogy tapasztalatot cseréljenek, tanuljanak, véleményt ütköztessenek, jól érezzék magukat.',
    nextEvent: 'Következő esemény: részletek hamarosan.',
    pastTopics: 'Korábbi témáink:',
  },
  contact: {
    heading: 'Érdeklődj most!',
    info: 'info@noraihasz.com\n+36 30 208 0192',
    cta: 'Írj nekem!',
  },
  cta: {
    heading: 'Dolgozzunk együtt!',
    text: 'Újságírás, kommunikációs konzultáció, social media projektek, fotó & videó, media kit.',
    button: 'Írj nekem!',
  },
  footer: {
    rights: 'Minden jog fenntartva.',
    privacy: 'Adatvédelmi irányelvek',
    terms: 'Szolgáltatás feltételei',
    newsletter: {
      heading: 'Újságíró közösség',
      description:
        'Spamelés helyett csak akkor kereslek, amikor Atelier-t szervezek.',
      button: 'Feliratkozom',
      namePlaceholder: 'Név',
      emailPlaceholder: 'Email',
    },
  },
  theme: {
    light: 'Világos',
    dark: 'Sötét',
    system: 'Rendszer',
  },
  language: {
    hu: 'Magyar',
    en: 'English',
    switchTo: 'Váltás angolra',
  },
  notFound: {
    heading: 'Az oldal nem található',
    description: 'A keresett oldal nem létezik. Átirányítás a főoldalra...',
    link: 'Vissza a főoldalra',
  },
};
