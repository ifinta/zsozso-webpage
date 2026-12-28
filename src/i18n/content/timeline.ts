import type { Locale } from '../routes';

export const HUNGARY_AIRDROP_REDDIT_URL =
  'https://www.reddit.com/r/hungary/comments/1cdtg80/crypto_megh%C3%ADv%C3%B3t_osztott_valaki_a_mai_t%C3%BCntet%C3%A9sen/';

export interface TimelineContent {
  title: string;
  heading: string;
  statusLabel: string;
  doneBadge: string;
  inProgressBadge: string;
  q1_2024: { title: string; teaser: string };
  q2_2024: {
    title: string;
    teaserBefore: string;
    linkText: string;
    teaserAfter: string;
  };
  june_2024: { title: string; teaser: string };
  jan_2026: { title: string; teaser: string };
  q1_2026: { title: string; teaser: string };
  continuedTitle: string;
}

export const TIMELINE_CONTENT: Record<Locale, TimelineContent> = {
  en: {
    title: 'Zsozso-Timeline',
    heading: 'Timeline',
    statusLabel: 'Status:',
    doneBadge: 'DONE',
    inProgressBadge: 'IN PROGRESS',
    q1_2024: {
      title: '2024 Q1',
      teaser:
        'Start the development, develop the homepage, issuing the tokens, write the first version of the whitepaper, start the trading and build a base community.',
    },
    q2_2024: {
      title: '2024 Q2- 2025 December',
      teaserBefore: 'Continue the development, and continue to build the community (two kind of airdrop... ',
      linkText: 'people in hungary',
      teaserAfter: ' & influencers).',
    },
    june_2024: {
      title: '2024 Juni- 2025 December',
      teaser:
        'The same tasks as in 2024 Q2, but targeting people around the world & influencers around the world.',
    },
    jan_2026: {
      title: '2026 January',
      teaser:
        'Continue the development. Use bsky.social as official page. Drop the X account... Publish the Iceberg Protocol.',
    },
    q1_2026: {
      title: '2026 Q1-',
      teaser: 'Continue the development. System-test started...',
    },
    continuedTitle: 'to be continued...',
  },
  hu: {
    title: 'Zsozso-Idővonal',
    heading: 'Idővonal',
    statusLabel: 'Állapot:',
    doneBadge: 'KÉSZ',
    inProgressBadge: 'FOLYAMATBAN',
    q1_2024: {
      title: '2024 Q1',
      teaser:
        'A fejlesztés elindítása, a weboldal elkészítése, a tokenek kibocsátása, a whitepaper első verziójának megírása, a kereskedés elindítása és az alapközösség felépítése.',
    },
    q2_2024: {
      title: '2024 Q2- 2025 december',
      teaserBefore: 'A fejlesztés és a közösségépítés folytatása (kétféle airdrop... ',
      linkText: 'emberek Magyarországon',
      teaserAfter: ' és influenszerek).',
    },
    june_2024: {
      title: '2024 június - 2025 december',
      teaser:
        'Ugyanazok a feladatok, mint 2024 Q2-ben, de világszerte megszólítva az embereket és az influenszereket.',
    },
    jan_2026: {
      title: '2026 január',
      teaser:
        'A fejlesztés folytatása. A bsky.social használata hivatalos oldalként. Az X-fiók elhagyása... A Jéghegy Protokoll közzététele.',
    },
    q1_2026: {
      title: '2026 Q1-',
      teaser: 'A fejlesztés folytatása. A rendszerteszt elindult...',
    },
    continuedTitle: 'folytatás következik...',
  },
  de: {
    title: 'Zsozso-Zeitplan',
    heading: 'Zeitplan',
    statusLabel: 'Status:',
    doneBadge: 'ERLEDIGT',
    inProgressBadge: 'IN ARBEIT',
    q1_2024: {
      title: '2024 Q1',
      teaser:
        'Start der Entwicklung, Aufbau der Homepage, Ausgabe der Token, Erstellung der ersten Version des Whitepapers, Handelsstart und Aufbau einer Basiskommunität.',
    },
    q2_2024: {
      title: '2024 Q2 – Dezember 2025',
      teaserBefore: 'Fortsetzung der Entwicklung und des Community-Aufbaus (zwei Arten von Airdrops... ',
      linkText: 'Menschen in Ungarn',
      teaserAfter: ' & Influencer).',
    },
    june_2024: {
      title: 'Juni 2024 – Dezember 2025',
      teaser:
        'Dieselben Aufgaben wie in 2024 Q2, jedoch ausgerichtet auf Menschen weltweit und Influencer weltweit.',
    },
    jan_2026: {
      title: 'Januar 2026',
      teaser:
        'Fortsetzung der Entwicklung. Nutzung von bsky.social als offizielle Seite. Aufgabe des X-Kontos... Veröffentlichung des Iceberg Protocol.',
    },
    q1_2026: {
      title: '2026 Q1–',
      teaser: 'Fortsetzung der Entwicklung. Systemtest gestartet...',
    },
    continuedTitle: 'Fortsetzung folgt...',
  },
  es: {
    title: 'Zsozso-Cronología',
    heading: 'Cronología',
    statusLabel: 'Estado:',
    doneBadge: 'COMPLETADO',
    inProgressBadge: 'EN CURSO',
    q1_2024: {
      title: '2024 Q1',
      teaser:
        'Inicio del desarrollo, creación de la página principal, emisión de los tokens, redacción de la primera versión del whitepaper, inicio del comercio y construcción de una comunidad base.',
    },
    q2_2024: {
      title: '2024 Q2 – diciembre de 2025',
      teaserBefore: 'Continuar el desarrollo y el crecimiento de la comunidad (dos tipos de airdrop... ',
      linkText: 'personas en Hungría',
      teaserAfter: ' e influencers).',
    },
    june_2024: {
      title: 'junio de 2024 – diciembre de 2025',
      teaser:
        'Las mismas tareas que en 2024 Q2, pero dirigidas a personas de todo el mundo e influencers de todo el mundo.',
    },
    jan_2026: {
      title: 'enero de 2026',
      teaser:
        'Continuar el desarrollo. Uso de bsky.social como página oficial. Abandono de la cuenta de X... Publicación del Iceberg Protocol.',
    },
    q1_2026: {
      title: '2026 Q1–',
      teaser: 'Continuar el desarrollo. Pruebas del sistema iniciadas...',
    },
    continuedTitle: 'Continuará...',
  },
  fr: {
    title: 'Zsozso-Chronologie',
    heading: 'Chronologie',
    statusLabel: 'Statut :',
    doneBadge: 'TERMINÉ',
    inProgressBadge: 'EN COURS',
    q1_2024: {
      title: '2024 Q1',
      teaser:
        'Lancement du développement, création du site web, émission des jetons, rédaction de la première version du whitepaper, début des échanges et construction d’une communauté de base.',
    },
    q2_2024: {
      title: '2024 Q2 – décembre 2025',
      teaserBefore: 'Poursuite du développement et du développement de la communauté (deux types d’airdrop... ',
      linkText: 'habitants en Hongrie',
      teaserAfter: ' et influenceurs).',
    },
    june_2024: {
      title: 'juin 2024 – décembre 2025',
      teaser:
        'Les mêmes tâches qu’en 2024 Q2, mais en ciblant des personnes et des influenceurs dans le monde entier.',
    },
    jan_2026: {
      title: 'janvier 2026',
      teaser:
        'Poursuite du développement. Utilisation de bsky.social comme page officielle. Abandon du compte X... Publication de l’Iceberg Protocol.',
    },
    q1_2026: {
      title: '2026 Q1–',
      teaser: 'Poursuite du développement. Tests système lancés...',
    },
    continuedTitle: 'À suivre...',
  },
};
