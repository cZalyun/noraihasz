import type { Locale } from '@config/site.config';

export interface PortfolioArticle {
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  url: string;
  image?: string;
}

export interface PortfolioCategory {
  key: string;
  slug: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  articles: PortfolioArticle[];
}

export const portfolioCategories: PortfolioCategory[] = [
  {
    key: 'body',
    slug: { hu: 'test', en: 'body' },
    title: { hu: 'Test', en: 'Body' },
    description: {
      hu: 'Közérthetően, az orvos szakmát tisztelve és tabumentesen írok mindenről, ami a fizikai egészségünkről szól. Az elmúlt években több száz interjút készítettem kiváló egészségügyi szakemberekkel.',
      en: "I write about everything related to physical health in an accessible, medically respectful, and taboo-free way. Over the past years, I've conducted hundreds of interviews with excellent healthcare professionals.",
    },
    articles: [
      {
        title: {
          hu: 'Emlőrák diagnosztika és műtéttípusok – Dr. Mátrai Tamás',
          en: 'Breast cancer diagnostics and surgery types – Dr. Tamás Mátrai',
        },
        excerpt: {
          hu: 'Dr. Mátrai Tamást, a TritonLife sebész, emlősebész szakorvosát a tünetek észleléséről, az emlőrák diagnosztikájáról, a szakorvosi vizsgálatról, az onkoteam feladatairól, valamint a különböző műtéttípusokról kérdeztem.',
          en: 'I interviewed Dr. Tamás Mátrai, surgeon and breast surgery specialist at TritonLife, about symptom detection, breast cancer diagnostics, specialist examinations, oncology team responsibilities, and different surgery types.',
        },
        url: 'https://tritonlife.hu/vizsgalati-ajanlo/emlo-daganat-mellrak',
        image: '/images/portfolio/test/test-01.jpg',
      },
      {
        title: {
          hu: 'Háborítatlan szülés – Dr. Ádám Zsolt',
          en: 'Undisturbed birth – Dr. Zsolt Ádám',
        },
        excerpt: {
          hu: 'Dr. Ádám Zsolt szerint a kulcs a „jól jelen lenni" megtanulásában rejlik, miközben a szülőszoba az otthonosság érzését teremti meg a vajúdó nők számára.',
          en: 'According to Dr. Zsolt Ádám, the key lies in learning to "be well present" while the birthing room creates a sense of home for laboring women.',
        },
        url: 'https://www.intima.hu/intim-magazin/terhesseg/biztonsagban-szuletni-de-haboritatlanul-miben-all-a-haboritatlan-szules',
        image: '/images/portfolio/test/test-02.jpg',
      },
      {
        title: {
          hu: 'Holttestfelajánlás az anatómiai intézetben',
          en: 'Body donation at the anatomy institute',
        },
        excerpt: {
          hu: 'Évente körülbelül 100 holttest érkezik a Semmelweis Egyetem Anatómiai Intézetébe, ahol a gyakorlati kurzusok az orvosképzés legfontosabb alapköveit teszik le.',
          en: "About 100 bodies arrive annually at Semmelweis University's Institute of Anatomy, where practical courses lay the most important foundations of medical education.",
        },
        url: 'https://wmn.hu/wmn-egszsg/65580-holttestfelajanlas-anatomiai-intezet-sote-boncolas',
        image: '/images/portfolio/test/test-03.jpg',
      },
      {
        title: {
          hu: 'Méhen kívüli terhesség – Elek-Elabbar Neszrin története',
          en: "Ectopic pregnancy – Neszrin Elek-Elabbar's story",
        },
        excerpt: {
          hu: '„Az életemet köszönhetem dr. Novák Andrásnak" – mondja Elek-Elabbar Neszrin, aki sürgősségi feltáró műtéten esett át a TritonLife-ban.',
          en: '"I owe my life to Dr. András Novák" – says Neszrin Elek-Elabbar, who underwent emergency exploratory surgery at TritonLife.',
        },
        url: 'https://tritonlife.hu/magazin/mehen-kivuli-terhessegnek-alcazta-magat-a-heveny-feregnyulvany-gyulladas-neszrin-tabuk-nelkul-meselt-eletmento-muteterol',
        image: '/images/portfolio/test/test-04.jpg',
      },
      {
        title: {
          hu: 'Movember és a prosztataszűrés fontossága',
          en: 'Movember and the importance of prostate screening',
        },
        excerpt: {
          hu: 'Több mint 20 éves múltra tekint vissza a Movember mozgalom, ami a novemberi bajuszviseléssel hívja fel a figyelmet a férfiegészség témakörére.',
          en: "The Movember movement, with over 20 years of history, raises awareness of men's health through November mustache-wearing.",
        },
        url: 'https://wmn.hu/wmn-egszsg/63637-a-prosztatabetegsegek-sokaig-tunetmentesek-lehetnek--itt-a-movember-es-a-szuresek-honapja',
        image: '/images/portfolio/test/test-05.jpg',
      },
      {
        title: {
          hu: 'Koraszülöttek világnapja – Dr. Kocsis István',
          en: 'World Prematurity Day – Dr. István Kocsis',
        },
        excerpt: {
          hu: 'November 17-én tartjuk a koraszülöttek világnapját, melyet a lila szín szimbolizál. Dr. Kocsis Istvánnal jártam körül a témát.',
          en: 'World Prematurity Day is observed on November 17, symbolized by the color purple. I explored the topic with Dr. István Kocsis.',
        },
        url: 'https://tritonlife.hu/magazin/minden-tizedik-ujszulott-koraszulottkent-jon-a-vilagra',
        image: '/images/portfolio/test/test-06.jpg',
      },
      {
        title: {
          hu: 'Donortej – az anyatejadás fontossága',
          en: 'Donor milk – the importance of breast milk donation',
        },
        excerpt: {
          hu: 'Napi 200 milliliter anyatejért is házhoz mennek Budapest területén a Heim Pál Kórház Anyatejgyűjtő Állomásának munkatársai.',
          en: 'Staff at the Heim Pál Hospital Breast Milk Collection Station deliver as little as 200 milliliters of breast milk per day within Budapest.',
        },
        url: 'https://remind.hu/donortej/',
        image: '/images/portfolio/test/test-07.jpg',
      },
      {
        title: {
          hu: 'Holisztikus fogászat – Dr. Hermann Gábor',
          en: 'Holistic dentistry – Dr. Gábor Hermann',
        },
        excerpt: {
          hu: 'Dr. Hermann Gábor holisztikus megközelítése a pácienseket is arra inspirálja, hogy a szájüregen túl a teljes embert vegyük figyelembe.',
          en: "Dr. Gábor Hermann's holistic approach inspires patients to consider the whole person beyond the oral cavity.",
        },
        url: 'https://remind.hu/a-holisztikus-fogaszat-nyomaban/',
        image: '/images/portfolio/test/test-08.jpg',
      },
      {
        title: {
          hu: 'A mikrobiom és az ízérzékelés kapcsolata',
          en: 'The connection between the microbiome and taste perception',
        },
        excerpt: {
          hu: 'Az agyunk, a bélidegrendszerünk és a bélmikrobiomunk igazi ménage à trois: mindegyik között kölcsönhatások mennek végbe.',
          en: 'Our brain, enteric nervous system, and gut microbiome form a true ménage à trois: interactions occur between all three.',
        },
        url: 'https://diningguide.hu/az-izerzekelesunk-is-romolhat-ha-felborul-a-mikrobiomunk-egyensulya/',
        image: '/images/portfolio/test/test-09.jpg',
      },
      {
        title: {
          hu: 'Fizioterápia világnapja – Forrás Fernanda',
          en: 'World Physiotherapy Day – Fernanda Forrás',
        },
        excerpt: {
          hu: 'Forrás Fernanda gyógytornász-fizioterapeutával beszélgettünk a szakmát övező leggyakoribb tévhitekről.',
          en: 'We spoke with physiotherapist Fernanda Forrás about the most common myths surrounding the profession.',
        },
        url: 'https://wmn.hu/wmn-egszsg/65547-gyogytorna-fizioterapia-fizikoterapia-allkapocsterapia',
        image: '/images/portfolio/test/test-10.jpg',
      },
      {
        title: {
          hu: 'Kismedencei rehabilitáció és kismama torna',
          en: 'Pelvic floor rehabilitation and prenatal exercises',
        },
        excerpt: {
          hu: 'A gyógytornának a kismedencei rehabilitációban és a megelőzésben is kiemelkedő szerepe van.',
          en: 'Physiotherapy plays an outstanding role in pelvic floor rehabilitation and prevention.',
        },
        url: 'https://tritonlife.hu/vizsgalati-ajanlo/medencefenek-tornaval-a-szulesi-serulesek-szovodmenyek-eselye-is-csokkentheto-mi-mindenre-jo-a-kismamatorna',
        image: '/images/portfolio/test/test-11.jpg',
      },
      {
        title: {
          hu: 'Hólyaghurut – Dr. Kovács Béla',
          en: 'Cystitis – Dr. Béla Kovács',
        },
        excerpt: {
          hu: 'Miért felfázásként emlegetjük a hólyaghurutot? Dr. Kovács Béla urológus főorvost kérdeztem.',
          en: 'Why do we refer to cystitis as "catching cold"? I asked Dr. Béla Kovács, chief urologist.',
        },
        url: 'https://wmn.hu/wmn-egszsg/63367-a-felfazast-nem-a-hideg-okozza-hanem-a-bakteriumok--igy-tegyel-ellene',
        image: '/images/portfolio/test/test-12.jpg',
      },
    ],
  },
  {
    key: 'soul',
    slug: { hu: 'lelek', en: 'soul' },
    title: { hu: 'Lélek', en: 'Soul' },
    description: {
      hu: 'Hogy vagyunk, úgy igazából? Ahogy a test, úgy a lélek dolgairól is elhivatottan írok.',
      en: 'How are we, really? Just as with the body, I write passionately about matters of the soul.',
    },
    articles: [
      {
        title: {
          hu: 'Olimpia utáni élet – Hevesi Krisztina sportpszichológus',
          en: 'Life after the Olympics – sports psychologist Krisztina Hevesi',
        },
        excerpt: {
          hu: 'A sportolóknak nemcsak testi, hanem mentális erejükkel is fel kell készülniük a mérkőzésekre. De vajon mi történik a nagy versenyek után?',
          en: 'Athletes must prepare for competitions not only physically but also mentally. But what happens after the big events?',
        },
        url: 'https://remind.hu/hevesi-krisztina-olimpia-lelektan/',
        image: '/images/portfolio/lelek/lelek-01.jpg',
      },
      {
        title: {
          hu: 'Szeretetkert – Dr. Piczkó Katalin',
          en: 'Garden of Love – Dr. Katalin Piczkó',
        },
        excerpt: {
          hu: 'A Szeretetkert szimbólumrendszerre építve számos formában segít az önismeretben és a párkapcsolatok feltérképezésében.',
          en: 'Built on a symbolic system, the Garden of Love helps with self-knowledge and mapping relationships in many forms.',
        },
        url: 'https://noivalto.hu/az-en-tortenetem/dr-piczko-katalin/',
        image: '/images/portfolio/lelek/lelek-02.jpg',
      },
      {
        title: {
          hu: 'Situationship – Kozma-Vízkeleti Dániel',
          en: 'Situationship – Dániel Kozma-Vízkeleti',
        },
        excerpt: {
          hu: 'A kimondatlansággal járó kiszámíthatatlanság izgalmas is lehet. A situationshipről Kozma-Vízkeleti Dániel család-pszichoterapeutát kérdeztem.',
          en: 'The unpredictability of the unspoken can be exciting. I asked family psychotherapist Dániel Kozma-Vízkeleti about situationships.',
        },
        url: 'https://remind.hu/mi-is-az-a-situationship/',
        image: '/images/portfolio/lelek/lelek-03.jpg',
      },
      {
        title: {
          hu: 'A szülés pszichés tényezői – Kránicz Ágnes',
          en: 'Psychological factors of childbirth – Ágnes Kránicz',
        },
        excerpt: {
          hu: 'A várandóssághoz nemcsak az örömteli várakozás, hanem félelemmel és ambivalenciával átszőtt attitűd is kapcsolódhat.',
          en: 'Pregnancy can involve not only joyful anticipation but also attitudes woven with fear and ambivalence.',
        },
        url: 'https://tritonlife.hu/vizsgalati-ajanlo/a-szules-psziches-tenyezoi-kihivasok-nehezsegek-csodak-tanacsok',
        image: '/images/portfolio/lelek/lelek-04.jpg',
      },
      {
        title: {
          hu: 'Apák posztpartum depressziója',
          en: "Fathers' postpartum depression",
        },
        excerpt: {
          hu: 'A szülővé válás nehézségei az apákat is érintik: ők is megélhetnek szorongást, feszültséget és identitásválságot.',
          en: 'The difficulties of becoming a parent also affect fathers: they too can experience anxiety, tension, and identity crisis.',
        },
        url: 'https://wmn.hu/wmn-life/66284-baba-szuletik-apasag-postpartum-depresszio',
        image: '/images/portfolio/lelek/lelek-05.jpg',
      },
      {
        title: {
          hu: 'Halmozottan fogyatékos gyermekek szülei',
          en: 'Parents of children with multiple disabilities',
        },
        excerpt: {
          hu: 'Vajon mit éreznek azok a szülők, akik halmozottan fogyatékos gyerekükről gondoskodnak? Hol vannak az ő határaik?',
          en: 'What do parents who care for children with multiple disabilities feel? Where are their boundaries?',
        },
        url: 'https://wmn.hu/wmn-life/64608-szulokent-halmozottan-fogyatekos-gyerek-mellett',
        image: '/images/portfolio/lelek/lelek-06.jpg',
      },
      {
        title: {
          hu: 'Munkaalkoholizmus és kiégés',
          en: 'Workaholism and burnout',
        },
        excerpt: {
          hu: 'Ki számít munkafüggőnek és milyen megküzdési stratégiáink vannak?',
          en: 'Who qualifies as a workaholic and what coping strategies do we have?',
        },
        url: 'https://noivalto.hu/ezvan/munkafuggoseg-beszelgetes/',
        image: '/images/portfolio/lelek/lelek-07.jpg',
      },
      {
        title: {
          hu: 'Gyermekpszichológia – bátran érkezzünk kis témákkal is',
          en: 'Child psychology – feel free to come with small topics too',
        },
        excerpt: {
          hu: 'A pszichológusi munka során a szülő partneri segítséget kap ahhoz, amit észrevett a gyermek viselkedésén.',
          en: "In psychological work, parents receive partner support for what they have noticed about their child's behavior.",
        },
        url: 'https://tritonlife.hu/vizsgalati-ajanlo/gyermekpszichologus-batran-erkezzunk-kicsi-temakkal-is',
        image: '/images/portfolio/lelek/lelek-08.jpg',
      },
    ],
  },
  {
    key: 'gastronomy',
    slug: { hu: 'gasztronomia', en: 'gastronomy' },
    title: { hu: 'Gasztronómia', en: 'Gastronomy' },
    description: {
      hu: 'Fél évet Dél-Franciaországban töltöttem, ahol visszavonhatatlanul megszerettem mindent, ami gasztronómia. A séfinterjúk, az éttermi helyzetjelentések és az alapanyagok titkainak körbejárása egytől egyig újabb utazások.',
      en: 'I spent half a year in the South of France, where I irrevocably fell in love with everything gastronomy. Chef interviews, restaurant reports, and exploring ingredient secrets are all new journeys.',
    },
    articles: [
      {
        title: {
          hu: '„Az önreflexió a kreativitás legfontosabb eszköze" – Interjú Sebastian Frankkal, a berlini Horváth étterem tulajdonos-séfjével',
          en: '"Self-reflection is the most important tool of creativity" – Interview with Sebastian Frank, owner-chef of Berlin\'s Horváth restaurant',
        },
        excerpt: {
          hu: "Múltról, jelenről, jövőről beszélgettünk a világ egyik legjobb séfjével, aki a '80-as évekbeli határmenti, tikkasztó várakozásokról és a tiszafüredi pecázásokról hasonló lelkesedéssel mesél, mint bármelyik fogásáról.",
          en: "We talked about past, present, and future with one of the world's best chefs, who speaks about sweltering border waits in the '80s and fishing in Tiszafüred with the same enthusiasm as any of his dishes.",
        },
        url: 'https://diningguide.hu/az-onreflexio-a-kreativitas-legfontosabb-eszkoze-interju-sebastian-frankkal-a-berlini-horvath-etterem-tulajdonos-sefjevel/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-01.jpg',
      },
      {
        title: {
          hu: 'Szulló Szabina: Szerintem füllent az a szakács, aki azt mondja, hogy nem álmodik Michelin-csillagról',
          en: "Szabina Szulló: I think any chef who says they don't dream of a Michelin star is fibbing",
        },
        excerpt: {
          hu: 'Abban a szerencsés helyzetben vagyok, hogy édesanyám is szakács. Így már nagyon korán lehetőségem volt belopózni egy nagyobb konyhába.',
          en: "I'm in the lucky position that my mother is also a chef. So I had the chance to sneak into a professional kitchen from a very early age.",
        },
        url: 'https://noivalto.hu/az-en-tortenetem/szullo-szabina/',
        image: '/images/portfolio/gasztronomia/gasztronomia-02.jpg',
      },
      {
        title: {
          hu: '„A csúcsgasztronómia mindig maraton, szinte soha nem sprint" – Interjú Birgit Reitbauerrel, a három Michelin-csillagos Steirereck társtulajdonosával',
          en: '"Fine dining is always a marathon, almost never a sprint" – Interview with Birgit Reitbauer, co-owner of the three-Michelin-star Steirereck',
        },
        excerpt: {
          hu: 'Birgit Reitbauer és Heinz Reitbauer séf 2005 óta vezetik Bécs állócsillagát, az elegáns Stadtparkban magasodó Steirereck éttermet.',
          en: "Birgit Reitbauer and chef Heinz Reitbauer have been running Vienna's culinary landmark, the Steirereck restaurant towering in the elegant Stadtpark, since 2005.",
        },
        url: 'https://diningguide.hu/a-csucsgasztronomia-mindig-maraton-szinte-soha-nem-sprint-interju-birgit-reitbauerrel-a-harom-michelin-csillagos-steirereck-tarstulajdonosaval/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-03.jpg',
      },
      {
        title: {
          hu: 'A citrusok a séfek ütőkártyái – Sárközi Ákos a sav-cukor-só egyensúlyról',
          en: "Citrus fruits are the chefs' trump cards – Ákos Sárközi on the acid-sugar-salt balance",
        },
        excerpt: {
          hu: 'Narancs, mandarin, klementin, lime, kaffir, grapefruit, yuzu, citrom, Buddha keze – a citrusok a séfek ütőkártyái.',
          en: "Orange, mandarin, clementine, lime, kaffir, grapefruit, yuzu, lemon, Buddha's hand – citrus fruits are the chefs' trump cards.",
        },
        url: 'https://diningguide.hu/a-citrusok-a-sefek-utokartyai-sarkozi-akos-a-sav-cukor-so-egyensulyrol/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-04.jpg',
      },
      {
        title: {
          hu: 'Ha az ősz kártyajáték, a birsalma a joker – Inspiráció birsszezonra Barna Ádámmal és Molnár Bencével',
          en: 'If autumn is a card game, quince is the joker – Quince season inspiration with Ádám Barna and Bence Molnár',
        },
        excerpt: {
          hu: 'Jótékony hatásai miatt sokan szupergyümölcsként hivatkoznak az őszi szezon egyik legszimbolikusabb és leghatározottabb ízű gyümölcsére, a birsalmára.',
          en: 'Due to its beneficial effects, many refer to quince – one of the most symbolic and distinctive-tasting fruits of autumn – as a superfruit.',
        },
        url: 'https://diningguide.hu/ha-az-osz-kartyajatek-a-birsalma-a-joker-inspiracio-birsszezonra-barna-adammal-es-molnar-bencevel/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-05.jpg',
      },
      {
        title: {
          hu: '„A japán konyha örvényként húzott befelé" – Interjú Schreiner Gáborral, a Nobu Budapest executive chefjével',
          en: '"Japanese cuisine pulled me in like a vortex" – Interview with Gábor Schreiner, executive chef of Nobu Budapest',
        },
        excerpt: {
          hu: 'Meg kell tanulni tisztelni a legegyszerűbb alapanyagot is. Nincs egyéb varázslat – be kell tartani, amit a japán konyha elvár!',
          en: 'You have to learn to respect even the simplest ingredient. There is no other magic – you just have to follow what Japanese cuisine demands!',
        },
        url: 'https://diningguide.hu/a-japan-konyha-orvenykent-huzott-befele-interju-schreiner-gaborral-a-nobu-budapest-executive-chefjevel/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-06.jpg',
      },
      {
        title: {
          hu: 'Taksonyból a Hyatt csúcsára: exkluzív interjú Kiss János séflegendával',
          en: 'From Taksony to the top of Hyatt: exclusive interview with chef legend János Kiss',
        },
        excerpt: {
          hu: 'Ha neki valami nem sikerül, az a lehetetlen kategória – így emlegetik pályatársai Kiss Jánost, a Hyatt szállodalánc corporate executive chefjét.',
          en: "If he can't do something, it falls in the impossible category – that's how his peers describe János Kiss, corporate executive chef of the Hyatt hotel chain.",
        },
        url: 'https://diningguide.hu/taksonybol-a-hyatt-csucsara-exkluziv-interju-kiss-janos-seflegendaval/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-07.jpg',
      },
      {
        title: {
          hu: 'Harmincévnyi olasz meló Encsen – Születésnapi nosztalgiázás a Dudás testvérpárral',
          en: 'Thirty years of Italian passion in Encs – Birthday nostalgia with the Dudás brothers',
        },
        excerpt: {
          hu: 'Dudás Szabolcs és Dudás Szilárd neve egybeforrt a hazai szerethető, vidéki vendéglátással. Három évtized alatt minden megtörtént velük, ami egy étteremben lehetséges.',
          en: 'The names Szabolcs and Szilárd Dudás are inseparable from beloved Hungarian rural hospitality. In three decades, everything that can happen in a restaurant happened to them.',
        },
        url: 'https://diningguide.hu/harmincevnyi-olasz-melo-encsen-szuletesnapi-nosztalgiazas-a-dudas-testverparral/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-08.jpg',
      },
      {
        title: {
          hu: 'Füstölt szalonnás ragu, bársonyos püré, roppanós chips, rizottó, fagylalt – Paszternákszezon séfszemmel',
          en: "Smoked bacon ragout, velvety purée, crispy chips, risotto, ice cream – Parsnip season through a chef's eyes",
        },
        excerpt: {
          hu: 'A paszternák jóval hangsúlyosabb szerepet vívott ki magának a konyhákon, minthogy „a fehérrépa rokona" skatulyában maradjon.',
          en: 'Parsnips have carved out a much more prominent role in kitchens than to remain in the "white turnip\'s relative" box.',
        },
        url: 'https://diningguide.hu/fustolt-szalonnas-ragu-barsonyos-pure-roppanos-chips-rizotto-fagylalt-paszternakszezon-sefszemmel/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-09.jpg',
      },
      {
        title: {
          hu: 'Fából csokoládé, Szolnokból Toulon – Denis Matyasy, francia cukrászmester története',
          en: 'From wood to chocolate, from Szolnok to Toulon – The story of French pastry master Denis Matyasy',
        },
        excerpt: {
          hu: 'Denis Matyasy francia cukrász- és csokoládémester 2010 óta több alkalommal is megfordult Magyarországon, hogy képzéseket tartson pályatársainak.',
          en: 'French pastry and chocolate master Denis Matyasy has visited Hungary multiple times since 2010 to train fellow professionals.',
        },
        url: 'https://wmn.hu/wmn-life/65241-denis-matyasy-francia-cukraszmester-tortenete',
        image: '/images/portfolio/gasztronomia/gasztronomia-10.jpg',
      },
      {
        title: {
          hu: '6+1 élmény, ami nem maradhat le a baszk kulináris bakancslistádról – Beszámoló Baszkföldről, recepttel',
          en: '6+1 experiences that must be on your Basque culinary bucket list – A report from the Basque Country, with recipe',
        },
        excerpt: {
          hu: 'Szinte biztos vagyok benne, hogy San Sebastián kiemelt helyet foglal el a gasztro-hedonisták úticél-listáján, végtelen pintxo bárjaival, Michelin-csillagos éttermeivel.',
          en: "I'm almost certain San Sebastián holds a prime spot on gastro-hedonists' destination lists, with its endless pintxo bars and Michelin-starred restaurants.",
        },
        url: 'https://diningguide.hu/61-elmeny-ami-nem-maradhat-le-a-baszk-kulinaris-bakancslistadrol-beszamolo-baszkfoldrol-recepttel/',
        image: '/images/portfolio/gasztronomia/gasztronomia-11.jpg',
      },
      {
        title: {
          hu: 'Harapj a Nagy Almába! – Szerkesztői naplójegyzetek New Yorkból',
          en: 'Take a bite of the Big Apple! – Editorial diary notes from New York',
        },
        excerpt: {
          hu: 'New York gasztronómiája pontos és játékos tükre a lüktető metropoliszi életmódnak.',
          en: "New York's gastronomy is a precise and playful mirror of the pulsating metropolitan lifestyle.",
        },
        url: 'https://diningguide.hu/harapj-a-nagy-almaba-szerkesztoi-naplojegyzetek-new-yorkbol/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-12.jpg',
      },
      {
        title: {
          hu: 'Reiner Viktor: Saját magunkra alapozunk és annyira hagyjuk megnőni a Lelkemet, hogy még a kezünkben tudjuk tartani',
          en: 'Viktor Reiner: We build on ourselves and let Lelkem grow just enough to still hold it in our hands',
        },
        excerpt: {
          hu: 'A Balaton-felvidék szíveként emlegetett Dörgicsén nincs is álomszerűbb lépés, mint Lelkem névvel éttermet csinálni.',
          en: 'In Dörgicse, known as the heart of the Balaton Uplands, there is no more dreamlike step than opening a restaurant called Lelkem (My Soul).',
        },
        url: 'https://diningguide.hu/reiner-viktor-sajat-magunkra-alapozunk-es-annyira-hagyjuk-megnoni-a-lelkemet-hogy-meg-a-kezunkben-tudjuk-tartani/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-13.jpg',
      },
      {
        title: {
          hu: 'Kaporral írt régi-új emlékek Koppány Leventével, Kurucz Attilával és Pohner Ádámmal',
          en: 'Old-new memories written with dill – with Levente Koppány, Attila Kurucz, and Ádám Pohner',
        },
        excerpt: {
          hu: 'Hiába sorakoztak szépen a drámaian nagy, opálos, kovászos uborkás üvegek a nagymamám kertjében, gyerekként ódzkodtam ezektől a kapros óriásoktól.',
          en: "Despite the dramatically large, opalescent jars of fermented pickles lined up in my grandmother's garden, as a child I shied away from these dill-laden giants.",
        },
        url: 'https://diningguide.hu/kaporral-irt-regi-uj-emlekek-koppany-leventevel-kurucz-attilaval-es-pohner-adammal/',
        image: '/images/portfolio/gasztronomia/gasztronomia-14.jpg',
      },
      {
        title: {
          hu: 'Így talált vissza eredeti álmához Kiss Zaida, az Év Fiatal Séfje',
          en: 'How Young Chef of the Year Zaida Kiss found her way back to her original dream',
        },
        excerpt: {
          hu: 'Kiss Zaida izgalmas harmóniára lelt a szakács, cukrász és pék hivatás keresztmetszetében.',
          en: 'Zaida Kiss found an exciting harmony at the intersection of being a cook, pastry chef, and baker.',
        },
        url: 'https://noivalto.hu/az-en-tortenetem/kiss-zaida-ev-fiatal-sefje/',
        image: '/images/portfolio/gasztronomia/gasztronomia-15.jpg',
      },
      {
        title: {
          hu: '„Emelkedett és piszkos": magyar ízekből is építkezik Berlin kortárs pop-up-duója, a der Trefff',
          en: '"Elevated and dirty": Berlin\'s contemporary pop-up duo der Trefff builds on Hungarian flavors too',
        },
        excerpt: {
          hu: 'Gulyásvaj, füstölt sonka, hasaalja házi ajvárral, bébi lángos… Benjamin Roesch és Marco Dingler pop-upjai teljesen újszerűen közelítik meg a közép-kelet-európai konyhákat.',
          en: "Goulash butter, smoked ham, pork belly with homemade ajvar, baby lángos… Benjamin Roesch and Marco Dingler's pop-ups approach Central-Eastern European cuisines in a completely novel way.",
        },
        url: 'https://diningguide.hu/emelkedett-es-piszkos-magyar-izekbol-is-epitkezik-berlin-kortars-pop-up-duoja-a-der-trefff/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-16.jpg',
      },
      {
        title: {
          hu: 'Milyen hatásai vannak a klímaváltozásnak és az extrém melegnek az étkezési szokásainkra?',
          en: 'What effects do climate change and extreme heat have on our eating habits?',
        },
        excerpt: {
          hu: 'Az éghajlatváltozás nemcsak az ökoszisztémákat és a termőterületeket rombolja, hanem élelmiszerkultúránkat, a tányérunk tartalmát is markánsan átírja.',
          en: 'Climate change not only damages ecosystems and agricultural lands but also dramatically rewrites our food culture and what ends up on our plates.',
        },
        url: 'https://diningguide.hu/milyen-hatasai-vannak-a-klimavaltozasnak-es-az-extrem-melegnek-az-etkezesi-szokasainkra/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-17.jpg',
      },
      {
        title: {
          hu: 'A művészi tálalás, ami átformálja Párizs gasztronómiáját – Interjú Tom Tarsiguellel, a Tableaux Paris alapítójával',
          en: 'The artistic plating that is transforming Paris gastronomy – Interview with Tom Tarsiguel, founder of Tableaux Paris',
        },
        excerpt: {
          hu: 'Tom Tarsiguel – akinek munkáját közel 900 ezres Instagram-közösség követi – új dimenziót adott a tálalásnak.',
          en: 'Tom Tarsiguel – whose work is followed by a nearly 900,000-strong Instagram community – has given a new dimension to plating.',
        },
        url: 'https://diningguide.hu/a-muveszi-talalas-ami-atformalja-parizs-gasztronomiajat-interju-tom-tarsiguellel-a-tableaux-paris-alapitojaval/?sponsor=samsung',
        image: '/images/portfolio/gasztronomia/gasztronomia-18.jpg',
      },
      {
        title: {
          hu: 'A szőlő első osztályú termőterülete az olívának is ideális – Így készül a magyar olívaolaj',
          en: 'First-class vineyards are ideal for olives too – How Hungarian olive oil is made',
        },
        excerpt: {
          hu: 'Török Csaba neve egybeforrt Magyarország első olívaolajával. Az idei betakarítás is igazi örömszüret volt.',
          en: "Csaba Török's name is inseparable from Hungary's first olive oil. This year's harvest was once again a joyful occasion.",
        },
        url: 'https://remind.hu/magyar-oliva/',
        image: '/images/portfolio/gasztronomia/gasztronomia-19.jpg',
      },
    ],
  },
  {
    key: 'fashion',
    slug: { hu: 'divat', en: 'fashion' },
    title: { hu: 'Divat', en: 'Fashion' },
    description: {
      hu: 'Az öltözködés mindig is komplex szerepet töltött be az emberek életében. Kimeríthetetlen és az egyik legkedvesebb témám, a divattörténettől a tervezőinterjúkon át a fenntartható divatig.',
      en: "Fashion has always played a complex role in people's lives. An inexhaustible and one of my favorite topics, from fashion history through designer interviews to sustainable fashion.",
    },
    articles: [
      {
        title: {
          hu: 'Lassan elhalkulnak a varrógépek? – Szűkre szabott lehetőségek a ruhaiparban',
          en: 'Are the sewing machines going quiet? – Tight-fitting opportunities in the garment industry',
        },
        excerpt: {
          hu: 'Hiába könnyűipar, egyáltalán nem könnyű szakmát választanak azok, akik varrónőnek, illetve divatszabónak tanulnak.',
          en: 'Despite being called light industry, those who train as seamstresses or fashion tailors choose anything but an easy profession.',
        },
        url: 'https://wmn.hu/ugy/63067-lassan-elhalkulnak-a-varrogepek--szukre-szabott-lehetosegek-a-ruhaiparban',
        image: '/images/portfolio/divat/divat-01.jpg',
      },
      {
        title: {
          hu: 'Időtlen luxus, merész örökség: betekintés a ZEGNA FW25 Torino kollekciójába',
          en: 'Timeless luxury, bold heritage: a glimpse into the ZEGNA FW25 Torino collection',
        },
        excerpt: {
          hu: 'A ZEGNA 2025-ös őszi/téli kollekciójában elegáns, v-nyakú ingek, oversized kardigánok, lezser, galléros dzsekik és kasmír hajtókás kabátok kaptak helyet.',
          en: 'The ZEGNA Fall/Winter 2025 collection features elegant V-neck shirts, oversized cardigans, casual collared jackets, and cashmere-lapel coats.',
        },
        url: 'https://magazin.forbes.hu/2025-oktober/idotlen-luxus-meresz-orokseg-betekintes-a-zegna-fw25-torino-kollekciojaba',
        image: '/images/portfolio/divat/divat-02.jpg',
      },
      {
        title: {
          hu: 'A magyar selyem titkairól',
          en: 'The secrets of Hungarian silk',
        },
        excerpt: {
          hu: 'Fűri Szabolcs egy történelmi folyóiratban találkozott először a magyar selyemkészítés múltjával. Azóta az országban egyedüliként újjáélesztette a hagyományt.',
          en: 'Szabolcs Fűri first encountered the history of Hungarian silk-making in a historical journal. Since then, he has been the only one in the country to revive the tradition.',
        },
        url: 'https://remind.hu/magyar-selyem/',
        image: '/images/portfolio/divat/divat-03.jpg',
      },
      {
        title: {
          hu: '„A gálaruha a második bőröm" – Pataki Nagy Éva ruhakölcsönzőjében jó fellépést is tanulhatunk',
          en: '"The gala dress is my second skin" – At Éva Pataki Nagy\'s dress rental, you can also learn to make an entrance',
        },
        excerpt: {
          hu: 'Nemcsak a testtartásom, hanem az aurám is teljesen megváltozik, amikor estélyit viselek – mondja Pataki Nagy Éva kommunikációs szakember.',
          en: 'Not only my posture but my entire aura changes completely when I wear an evening gown – says communications professional Éva Pataki Nagy.',
        },
        url: 'https://noivalto.hu/az-en-tortenetem/sikkmeup-ruhakolcsonzo/',
        image: '/images/portfolio/divat/divat-04.jpg',
      },
      {
        title: {
          hu: 'Mengyán Eszter újságíró-blogger: Tegyük életmóddá a fenntarthatóságot!',
          en: "Journalist-blogger Eszter Mengyán: Let's make sustainability a lifestyle!",
        },
        excerpt: {
          hu: 'A nagymamája szerint mindig is írni akart Eszter, aki több mint tíz évet töltött az online média világában, majd önfoglalkoztatásba kezdett.',
          en: 'According to her grandmother, Eszter always wanted to write. She spent over ten years in online media before becoming self-employed.',
        },
        url: 'https://noivalto.hu/vallalkozas-karrier/a-nagy-karriervaltas/mengyan-eszter/',
        image: '/images/portfolio/divat/divat-05.jpg',
      },
      {
        title: {
          hu: 'Sylvia Calvo kávés jutazsákoknak álmodott újabb életet',
          en: 'Sylvia Calvo dreamed up a new life for coffee burlap sacks',
        },
        excerpt: {
          hu: 'A ruhák, amelyek viseléséről minden egyes nap döntünk, nagy hatással vannak a bolygónkra és az emberekre. Tegyük ezeket méltó döntésekké!',
          en: "The clothes we choose to wear every single day have a major impact on our planet and its people. Let's make these worthy choices!",
        },
        url: 'https://noivalto.hu/vallalkozas-karrier/a-nagy-karriervaltas/sylvia-calvo-kaves-jutazsak/',
        image: '/images/portfolio/divat/divat-06.jpg',
      },
      {
        title: {
          hu: 'Bőrbarát fehérneműt keresel? Akkor az ÊTRE darabok Neked készülnek',
          en: 'Looking for skin-friendly underwear? Then ÊTRE pieces are made for you',
        },
        excerpt: {
          hu: 'Irritációra, kipirosodásra hajlamos a bőröd? Érzékeny, illetve allergiás vagy a latexre? Az ÊTRE Organic Underwear darabjai neked készülnek.',
          en: 'Is your skin prone to irritation or redness? Sensitive or allergic to latex? ÊTRE Organic Underwear pieces are made for you.',
        },
        url: 'https://www.etreorganicunderwear.com/hu/blog/borbarat-fehernemut-keresel-akkor-az-tre-darabok-neked-keszulnek',
        image: '/images/portfolio/divat/divat-07.jpg',
      },
      {
        title: {
          hu: 'Mi teszi különlegessé a párizsi olimpia formaruháit?',
          en: 'What makes the Paris Olympic uniforms special?',
        },
        excerpt: {
          hu: 'A finom részletek szinte beszélni tudnak az ulánbátori Michel & Amazonka márka formaruháiról. Egyetlen ruhadarab elkészítése átlagosan 20 munkaórát ölelt fel.',
          en: "The fine details practically speak for themselves on the Ulaanbaatar-based Michel & Amazonka brand's uniforms. A single garment took an average of 20 work hours to produce.",
        },
        url: 'https://remind.hu/olimpia-formaruha/',
        image: '/images/portfolio/divat/divat-08.jpg',
      },
      {
        title: {
          hu: 'A gyapjúpulóvered nem csak téged, a bolygót is fűti',
          en: 'Your wool sweater heats not just you, but the planet too',
        },
        excerpt: {
          hu: 'Ez az első kutatás, amely megpróbálja számszerűsíteni, hogy mennyi metán szabadul fel a ruhaipar nyersanyag-előállítása során.',
          en: "This is the first study attempting to quantify how much methane is released during the fashion industry's raw material production.",
        },
        url: 'https://wmn.hu/wmn-life/66098-gyapju-bor-kasmir-divat-metan',
        image: '/images/portfolio/divat/divat-09.jpg',
      },
    ],
  },
  {
    key: 'travel',
    slug: { hu: 'utazas', en: 'travel' },
    title: { hu: 'Utazás', en: 'Travel' },
    description: {
      hu: 'Élménybeszámolók, kalandok, úticél-ötletek: megmutatom, hogy mivel érdemes kiegészíteni az útikönyvek szerinti „kötelezőket".',
      en: 'Experience reports, adventures, destination ideas: I show you what\'s worth adding to the guidebook "must-sees."',
    },
    articles: [
      {
        title: {
          hu: 'Temető kávézó, Páva-sziget, ötemeletes vintage bolt – Ezzel a berlini listával tedd teljessé a kötelezőket',
          en: 'Cemetery café, Peacock Island, five-story vintage shop – Complete the Berlin essentials with this list',
        },
        excerpt: {
          hu: 'Gasztroarcok, fenntartható fashionisták, kávéhedonisták is rátalálnak arra, amit keresnek.',
          en: "Food lovers, sustainable fashionistas, and coffee hedonists will find what they're looking for.",
        },
        url: 'https://remind.hu/barlin-latnivalok/',
        image: '/images/portfolio/utazas/utazas-01.jpg',
      },
      {
        title: {
          hu: 'Hotel helyett pet-sitting – Így utazd be a világot, hogy megspórold a szállás árát',
          en: 'Pet-sitting instead of a hotel – Travel the world while saving on accommodation',
        },
        excerpt: {
          hu: 'Belehelyezkedünk egy ott élő mindennapjaiba, amire egy steril hotelszobában esélyünk sem lenne.',
          en: "We immerse ourselves in a local's daily life, something we'd never experience in a sterile hotel room.",
        },
        url: 'https://remind.hu/pet-sitting/',
        image: '/images/portfolio/utazas/utazas-02.jpg',
      },
      {
        title: {
          hu: 'A visegrádi wellnessbirodalom, ami igazán feltölt',
          en: 'The Visegrád wellness empire that truly recharges',
        },
        excerpt: {
          hu: 'Az első mély lélegzet, amit a Dunakanyarba érve fújunk ki, szinte ledobja a súlyokat a vállunkról.',
          en: 'The first deep breath we take upon arriving at the Danube Bend almost lifts the weight off our shoulders.',
        },
        url: 'https://www.forbes.hu/tamogatoi-tartalom/a-visegradi-wellnessbirodalom-ami-igazan-feltolt-2/',
        image: '/images/portfolio/utazas/utazas-03.jpg',
      },
      {
        title: {
          hu: 'A láthatatlan részletek tökéletessége',
          en: 'The perfection of invisible details',
        },
        excerpt: {
          hu: 'Egy privát sziget a Balti-tengeren, ahol a házigazda konyhájában együtt sütjük a fahéjas csigát, egy titkos tokiói bár, ahol csak ajánlással nyílik az ajtó.',
          en: "A private island in the Baltic Sea where we bake cinnamon rolls together in the host's kitchen, a secret Tokyo bar that only opens by referral.",
        },
        url: 'https://www.instagram.com/p/DQXC3zQDLjN/?img_index=1',
        image: '/images/portfolio/utazas/utazas-04.jpg',
      },
      {
        title: {
          hu: 'Ahol senki nem akarja szürkére színezni a rózsaszín világot – Ilyen egy rozéfesztivál a Riviérán',
          en: 'Where nobody wants to paint the pink world grey – This is what a rosé festival on the Riviera looks like',
        },
        excerpt: {
          hu: 'A fesztivál mottója: „voir la vie en rose", vagyis rózsaszínben látni a világot.',
          en: 'The festival\'s motto: "voir la vie en rose" – seeing the world in pink.',
        },
        url: 'https://noivalto.hu/ezvan/rozsaszin-fesztival-riviera/',
        image: '/images/portfolio/utazas/utazas-05.jpg',
      },
      {
        title: {
          hu: 'Két hét, két macska és Baszkföld ezernyi csodája – Így petsitterkedtem Bilbaóban',
          en: 'Two weeks, two cats, and a thousand wonders of Basque Country – Pet-sitting in Bilbao',
        },
        excerpt: {
          hu: "A svájci Chardonne, a katalán L'Arboçar és Berlin után ez volt petsitting utazásaim negyedik állomása.",
          en: 'After Switzerland, Catalonia, and Berlin, this was the fourth stop of my pet-sitting journeys.',
        },
        url: 'https://wmn.hu/wmn-life/64295-baszkfold-csodaja-pet-sitter-bilbao',
        image: '/images/portfolio/utazas/utazas-06.jpg',
      },
      {
        title: {
          hu: 'Rajongunk érte, mégis teleszemeteljük? – Bajban van a Földközi-tenger',
          en: 'We adore it, yet we litter it? – The Mediterranean is in trouble',
        },
        excerpt: {
          hu: 'A Földközi-tenger azúrkék színe, változatos partjai és a térség mediterrán létformája örök vonzerőt jelentenek.',
          en: "The azure blue of the Mediterranean, its diverse shores, and the region's Mediterranean lifestyle hold eternal appeal.",
        },
        url: 'https://wmn.hu/wmn-life/65273-foldkozi-tenger-valsag-klimakatasztrofa-szemet-turizmus',
        image: '/images/portfolio/utazas/utazas-07.jpg',
      },
      {
        title: {
          hu: 'Kirándulj a Tapolcai-medence tündérszép tanúhegyein!',
          en: 'Hike the fairy-tale witness hills of the Tapolca Basin!',
        },
        excerpt: {
          hu: 'A Balaton-felvidék egyik legkarakteresebb felszínformái a tanúhegyek.',
          en: 'The witness hills are among the most characteristic landforms of the Balaton Uplands.',
        },
        url: 'https://www.ittjartam.hu/blog/kirandulj-tapolcai-medence-tunderszep-tanuhegyein/',
        image: '/images/portfolio/utazas/utazas-08.jpg',
      },
      {
        title: {
          hu: 'Karácsony Provence-ban: Rituálék és ízek, amik segítik a lelassulást',
          en: 'Christmas in Provence: Rituals and flavors that help you slow down',
        },
        excerpt: {
          hu: 'Franciaországban az élet az asztal körül zajlik, a lassú étkezés és beszélgetések az ünnepek idején is természetesek.',
          en: 'In France, life revolves around the table – slow meals and conversations remain natural even during the holidays.',
        },
        url: 'https://wmn.hu/wmn-unnp/63925-karacsony-provence-hagyomany',
        image: '/images/portfolio/utazas/utazas-09.jpg',
      },
      {
        title: {
          hu: 'Nekem a Nomador az új Tinder – Így utaztam két hétre Svájcba macskát etetni',
          en: 'Nomador is my new Tinder – How I traveled to Switzerland for two weeks to feed a cat',
        },
        excerpt: {
          hu: 'Ezernyi előnye lehet, ha magunk mögött hagyjuk a klasszikus utazási szokásainkat.',
          en: 'There can be a thousand advantages to leaving our classic travel habits behind.',
        },
        url: 'https://noivalto.hu/ezvan/nomador-tinder-hazvigyazas/',
        image: '/images/portfolio/utazas/utazas-10.jpg',
      },
      {
        title: {
          hu: 'Kapaszkodás és elengedés – Rögtönzött via ferratával folytatódtak a kalandok Spanyolországban',
          en: 'Holding on and letting go – Adventures continued with an improvised via ferrata in Spain',
        },
        excerpt: {
          hu: 'Gyors búcsú a kis mormota csivaváktól, majd hegymászó beülővel és karabinerekkel fogadtak.',
          en: 'A quick goodbye to the little marmot Chihuahuas, then I was greeted with climbing harnesses and carabiners.',
        },
        url: 'https://noivalto.hu/ezvan/pet-sitter-kalandok/',
        image: '/images/portfolio/utazas/utazas-11.jpg',
      },
      {
        title: {
          hu: 'Elérhető luxus Dél-Franciaországban – Így válik pénztárcabaráttá Provence',
          en: 'Affordable luxury in the South of France – How Provence becomes budget-friendly',
        },
        excerpt: {
          hu: 'Érdemes megrengetni a luxus képet és keresni az autentikus mediterrán lét örömeit.',
          en: "It's worth shaking the luxury image and seeking the authentic joys of Mediterranean life.",
        },
        url: 'https://remind.hu/olcso-provance/',
        image: '/images/portfolio/utazas/utazas-12.jpg',
      },
      {
        title: {
          hu: 'És te mindig észreveszed a Zsolnay kerámiákat Budapest-szerte?',
          en: 'Do you always notice the Zsolnay ceramics across Budapest?',
        },
        excerpt: {
          hu: 'A Zsolnayra jellemző gazdag színek és minták számtalan helyszínen bizonyítják szépségüket.',
          en: 'The rich colors and stunning patterns characteristic of Zsolnay prove their beauty at countless locations.',
        },
        url: 'https://www.ittjartam.hu/blog/latnivalok-zsolnay-porcelan-keramia-budapest/',
        image: '/images/portfolio/utazas/utazas-13.jpg',
      },
      {
        title: {
          hu: 'Neszmélyi bakancslista – TOP 4 eszményi elemmel',
          en: 'Neszmély bucket list – TOP 4 idyllic items',
        },
        excerpt: {
          hu: 'Kitűnő szőlők teremnek a Gerecse Duna-menti peremén fekvő lejtők lösztakaróján.',
          en: 'Excellent grapes grow on the loess-covered slopes at the Danube edge of the Gerecse.',
        },
        url: 'https://www.ittjartam.hu/blog/neszmelyi-bakancslista-top-4-latnivalo-neszmelyben/',
        image: '/images/portfolio/utazas/utazas-14.jpg',
      },
    ],
  },
  {
    key: 'portrait',
    slug: { hu: 'portre', en: 'portrait' },
    title: { hu: 'Portré', en: 'Portrait' },
    description: {
      hu: 'Sikertörténetek, karrierváltások, koppanások és magaslatok. Emberi sztorikat hozok, amelyek másokat is cselekvésre ösztönöznek.',
      en: 'Success stories, career changes, stumbles and peaks. I bring human stories that inspire others to take action.',
    },
    articles: [
      {
        title: {
          hu: 'Temesvári Orsi: Miért nem hiszem el, hogy engem fizikai állapottól függetlenül lehet szeretni?',
          en: "Orsi Temesvári: Why can't I believe I can be loved regardless of my physical state?",
        },
        excerpt: {
          hu: 'Mindannyian tudunk sérülékenyek és törékenyek lenni, csak nem olyan népszerű mindezt megmutatni.',
          en: "We can all be vulnerable and fragile – it's just not very popular to show it.",
        },
        url: 'https://noivalto.hu/az-en-tortenetem/temesvari-orsi/',
        image: '/images/portfolio/portre/portre-01.jpg',
      },
      {
        title: {
          hu: 'A Menekültek Olimpiai Csapatának érmese: „Ugyanaz a Cindy Ngamba vagyok" – Interjú',
          en: 'The Refugee Olympic Team\'s medalist: "I\'m still the same Cindy Ngamba" – Interview',
        },
        excerpt: {
          hu: 'Rég ragyogta be ennyi láng a fények városát – Párizs igazán emlékezetes sportélmények színterévé változott az olimpia idején.',
          en: 'It had been a long time since so many flames illuminated the City of Lights – Paris became the stage for truly memorable sporting experiences during the Olympics.',
        },
        url: 'https://wmn.hu/wmn-life/63515-a-menekultek-olimpiai-csapatanak-ermese-ugyanaz-a-cindy-ngamba-vagyok--interju',
        image: '/images/portfolio/portre/portre-02.jpg',
      },
      {
        title: {
          hu: 'Szabadságvágyból karrier: így lett az iskolát otthagyó lányból a Michelin-csillagos Noma munkatársa',
          en: 'From a thirst for freedom to a career: how a school dropout became a team member at Michelin-starred Noma',
        },
        excerpt: {
          hu: 'Egy bőröndnyi, hajnalban gyűjtött medvehagymával stoppolt a fővárosig az ötszáz lelkes Tolna megyei falujából Megyeri Orsolya Zaza.',
          en: 'Orsolya Zaza Megyeri hitchhiked to the capital with a suitcase full of wild garlic picked at dawn, from her five-hundred-soul village in Tolna county.',
        },
        url: 'https://wmn.hu/wmn-life/65112-magyar-kertesz-noma-topetterem-tetovalas',
        image: '/images/portfolio/portre/portre-03.jpg',
      },
      {
        title: {
          hu: 'Kaptárak közt boldogan – Egy magyar jogásznő méhészként talált otthonra Provence-ban',
          en: 'Happy among the hives – A Hungarian lawyer found her home as a beekeeper in Provence',
        },
        excerpt: {
          hu: 'Illatos levendulaültetvények, bólogató olívaligetek, énekeskabócák zaja és mediterrán fűszernövények illata – a provence-i vidék vált Berki Fanni méhész otthonává.',
          en: "Fragrant lavender fields, swaying olive groves, the hum of singing cicadas, and the scent of Mediterranean herbs – the Provençal countryside became beekeeper Fanni Berki's home.",
        },
        url: 'https://wmn.hu/wmn-life/64597-magyar-jogaszno-mehesz-provence',
        image: '/images/portfolio/portre/portre-04.jpg',
      },
      {
        title: {
          hu: 'Sterczer Hilda új magaslatokat hódít a Hópárduc® Alapítvánnyal',
          en: 'Hilda Sterczer conquers new heights with the Snow Leopard® Foundation',
        },
        excerpt: {
          hu: 'Sokszor félünk a változástól, de inkább örülni kellene neki, hiszen ez hoz fejlődést.',
          en: 'We often fear change, but we should embrace it – after all, it brings growth.',
        },
        url: 'https://kubik.hu/sterczer-hilda-uj-magaslatokat-hodit-a-hoparduc-alapitvannyal/',
        image: '/images/portfolio/portre/portre-05.jpg',
      },
      {
        title: {
          hu: 'Jámbor Eszter: „Senki sem azt kérdezi, hogy melyik a legjobb pozíció"',
          en: 'Eszter Jámbor: "Nobody actually asks which position is best"',
        },
        excerpt: {
          hu: 'Bármilyen életszakaszban is járunk, szinte mindannyiunknak vannak szexszel kapcsolatos kérdései.',
          en: "No matter what stage of life we're in, almost all of us have questions about sex.",
        },
        url: 'https://noivalto.hu/eletmod/jambor-eszter-testsuli/',
        image: '/images/portfolio/portre/portre-06.jpg',
      },
      {
        title: {
          hu: 'A Deák téri papírvirágoktól a 15 ezer pillangóig',
          en: 'From paper flowers at Deák Square to 15,000 butterflies',
        },
        excerpt: {
          hu: '2014 tavaszán több száz papírvirágba borultak a Deák téri fák. Németh Edina papírművész hajnali gerillaakciója bejárta a sajtót.',
          en: "In the spring of 2014, trees at Deák Square were covered in hundreds of paper flowers. Paper artist Edina Németh's dawn guerrilla action made headlines.",
        },
        url: 'https://wmn.hu/kult/64499-nemeth-edina-papirmuvesz-virag-kirakat',
        image: '/images/portfolio/portre/portre-07.jpg',
      },
      {
        title: {
          hu: 'Baleset bénította meg a bal kezét, ma festőként ad vissza a világnak – Interjú Antalik Lilivel',
          en: 'An accident paralyzed her left hand – today she gives back to the world as a painter – Interview with Lili Antalik',
        },
        excerpt: {
          hu: 'Egy piciny görög sziget lankáin robogózva érte baleset az akkor még pénzügyi területen tevékenykedő Antalik Lilit.',
          en: 'Lili Antalik, then still working in finance, had her accident while riding a scooter on the hills of a tiny Greek island.',
        },
        url: 'https://remind.hu/antalik-lili-festo/',
        image: '/images/portfolio/portre/portre-08.jpg',
      },
      {
        title: {
          hu: 'Aki bazsalikomillatot álmodott az ódon falak köré – Interjú Beh Mariann-nal, a Bazsalikomos Kert alapítójával',
          en: 'She dreamed of basil-scented walls – Interview with Mariann Beh, founder of Basil Garden',
        },
        excerpt: {
          hu: 'Eleinte mindenhol törmelék hevert, mégis rögtön belém hasított az otthonosság érzése.',
          en: 'At first, rubble was scattered everywhere, yet I was immediately struck by a feeling of home.',
        },
        url: 'https://remind.hu/bazsalikomos-kert-beh-mariann/',
        image: '/images/portfolio/portre/portre-09.jpg',
      },
      {
        title: {
          hu: 'Régen videókazetták, ma social media oldalak őrzik kreativitását – Fuller Bianka útja a pszichológusi hivatásig és azon túl',
          en: "Once on VHS tapes, now on social media – Bianka Fuller's journey to psychology and beyond",
        },
        excerpt: {
          hu: 'Fuller Bianka története a felfedezés, a tudatosság és a személyes márkaépítés folyamatát mutatja.',
          en: "Bianka Fuller's story illustrates the process of discovery, mindfulness, and personal brand building.",
        },
        url: 'https://kubik.hu/fuller-bianka-utja-a-pszichologusi-hivatasig-es-azon-tul/',
        image: '/images/portfolio/portre/portre-10.jpg',
      },
      {
        title: {
          hu: '„Erős támasznak kell lennünk, hogy a legkiszolgáltatottabb helyzetekben is embernek érezzék magukat" – Széni-Dégi Fanni küldetése az otthonápolás segítése',
          en: '"We must be a strong pillar so that people feel human even in the most vulnerable situations" – Fanni Széni-Dégi\'s mission to support home nursing',
        },
        excerpt: {
          hu: 'Fanni 13 éves volt, amikor kiderült, hogy édesanyja előrehaladott stádiumú rákos megbetegedéssel küzd.',
          en: 'Fanni was 13 years old when it was discovered that her mother was battling advanced-stage cancer.',
        },
        url: 'https://noivalto.hu/az-en-tortenetem/szeni-degi-fanni-otthonapolas/',
        image: '/images/portfolio/portre/portre-11.jpg',
      },
      {
        title: {
          hu: '„Háborúban a szépség a legváratlanabb formákban ölthet testet" – Interjú Vera Blansh fotográfussal',
          en: '"In war, beauty can take the most unexpected forms" – Interview with photographer Vera Blansh',
        },
        excerpt: {
          hu: 'Korábban divatfotósként dolgozott, aztán több mint 10 ezer képet készített az orosz-ukrán háborúról.',
          en: 'She previously worked as a fashion photographer, then took over 10,000 photos of the Russo-Ukrainian war.',
        },
        url: 'https://wmn.hu/ugy/63575-haboruban-a-szepseg-a-legvaratlanabb-formakban-olthet-testet--interju-vera-blansh-fotografussal',
        image: '/images/portfolio/portre/portre-12.jpg',
      },
      {
        title: {
          hu: 'Ő adja a kést a legjobb séfek kezébe',
          en: 'He puts the knife in the hands of the best chefs',
        },
        excerpt: {
          hu: 'Jeneses József 1998-ban, 22 évesen vett először igazán éles kést a kezébe, amikor is a sógora megélezte a bicskáját.',
          en: 'József Jeneses first held a truly sharp knife in 1998, at age 22, when his brother-in-law sharpened his penknife.',
        },
        url: 'https://wmn.hu/wmn-life/64277-o-adja-a-kest-a-legjobb-sefek-kezebe',
        image: '/images/portfolio/portre/portre-13.jpg',
      },
      {
        title: {
          hu: 'Aki elnyerte a grafikusok Oscar-díját: Farkas Anna útja Pöttyös Pannitól Cezanne-ig',
          en: "The winner of the graphic designers' Oscar: Anna Farkas's journey from Pöttyös Panni to Cézanne",
        },
        excerpt: {
          hu: 'Farkas Anna tervezőgrafikus – első magyar alkotóként – 2020-ban nyerte el a grafikusok Oscar-díjaként emlegetett Red Dot Award fődíját.',
          en: 'Graphic designer Anna Farkas – as the first Hungarian creator – won the Red Dot Award Grand Prix, known as the Oscar of graphic design, in 2020.',
        },
        url: 'https://noivalto.hu/az-en-tortenetem/farkas-anna-grafikus-cezanne/',
        image: '/images/portfolio/portre/portre-14.jpg',
      },
      {
        title: {
          hu: 'Guruló álmok nyomában – Így lett Müller Kinga a magyar lakóautó-építés úttörője',
          en: 'Chasing rolling dreams – How Kinga Müller became a pioneer of Hungarian motorhome building',
        },
        excerpt: {
          hu: 'Nem autó, és nem luxusszálló – Müller Kinga leginkább utazó otthonként tekint a kezei közül kikerülő lakójárművekre.',
          en: 'Neither a car nor a luxury hotel – Kinga Müller sees the motorhomes she builds as traveling homes above all.',
        },
        url: 'https://wmn.hu/wmn-pwr/64345-magyar-lakoauto-epito-lany',
        image: '/images/portfolio/portre/portre-15.jpg',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): PortfolioCategory | undefined {
  return portfolioCategories.find(
    (cat) => cat.slug.hu === slug || cat.slug.en === slug,
  );
}

export function getCategoryByKey(key: string): PortfolioCategory | undefined {
  return portfolioCategories.find((cat) => cat.key === key);
}
