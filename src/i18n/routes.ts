import { getRelativeLocaleUrl } from 'astro:i18n';

export const LOCALES = ['en', 'hu', 'de', 'es', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export interface NavItem {
  key: string;
  slug: string;
  label: string;
}

export interface UiStrings {
  loginLabel: string;
  loginTooltip: string;
  primaryNavAria: string;
  langSwitcherAria: string;
  metaDescription: string;
}

export const NAV_SLUGS = [
  { key: 'home', slug: '' },
  { key: 'timeline', slug: 'timeline' },
  { key: 'allocation', slug: 'allocation' },
  { key: 'whitepaper', slug: 'whitepaper' },
  { key: 'pre-history', slug: 'pre-history' },
  { key: 'opentasks', slug: 'opentasks' },
  { key: 'faq', slug: 'faq' },
  { key: 'contact', slug: 'contact' },
] as const;

export const NAV_LABELS_BY_LOCALE: Record<Locale, Record<string, string>> = {
  en: {
    home: 'Zsozso',
    timeline: 'Timeline',
    allocation: 'Allocation',
    whitepaper: 'Whitepaper',
    'pre-history': 'Pre-History',
    opentasks: 'Open tasks',
    faq: 'FAQ',
    contact: 'Contact',
  },
  hu: {
    home: 'Zsozso',
    timeline: 'Idővonal',
    allocation: 'Allokáció',
    whitepaper: 'Whitepaper',
    'pre-history': 'Előtörténet',
    opentasks: 'Nyitott feladatok',
    faq: 'GYIK',
    contact: 'Kapcsolat',
  },
  de: {
    home: 'Zsozso',
    timeline: 'Zeitplan',
    allocation: 'Zuteilung',
    whitepaper: 'Whitepaper',
    'pre-history': 'Vorgeschichte',
    opentasks: 'Offene Aufgaben',
    faq: 'FAQ',
    contact: 'Kontakt',
  },
  es: {
    home: 'Zsozso',
    timeline: 'Cronología',
    allocation: 'Asignación',
    whitepaper: 'Whitepaper',
    'pre-history': 'Prehistoria',
    opentasks: 'Tareas abiertas',
    faq: 'FAQ',
    contact: 'Contacto',
  },
  fr: {
    home: 'Zsozso',
    timeline: 'Chronologie',
    allocation: 'Allocation',
    whitepaper: 'Whitepaper',
    'pre-history': 'Préhistoire',
    opentasks: 'Tâches ouvertes',
    faq: 'FAQ',
    contact: 'Contact',
  },
};

export const UI_STRINGS_BY_LOCALE: Record<Locale, UiStrings> = {
  en: {
    loginLabel: 'Login',
    loginTooltip: 'Coming soon: Stellar proof-of-zsozso vault login',
    primaryNavAria: 'Primary Navigation',
    langSwitcherAria: 'Language switcher',
    metaDescription:
      'The Iceberg Protocol and ZSOZSO utility token — decentralized hierarchical infrastructure on the Stellar blockchain.',
  },
  hu: {
    loginLabel: 'Belépés',
    loginTooltip: 'Hamarosan: Stellar proof-of-zsozso trezor belépés',
    primaryNavAria: 'Elsődleges navigáció',
    langSwitcherAria: 'Nyelvválasztó',
    metaDescription:
      'Az Iceberg Protocol és a ZSOZSO utility token — decentralizált hierarchikus infrastruktúra a Stellar blokkláncon.',
  },
  de: {
    loginLabel: 'Anmelden',
    loginTooltip: 'Demnächst verfügbar: Stellar proof-of-zsozso Tresor-Login',
    primaryNavAria: 'Hauptnavigation',
    langSwitcherAria: 'Sprachauswahl',
    metaDescription:
      'Das Iceberg Protocol und der ZSOZSO-Utility-Token — dezentrale hierarchische Infrastruktur auf der Stellar-Blockchain.',
  },
  es: {
    loginLabel: 'Acceso',
    loginTooltip: 'Próximamente: inicio de sesión con bóveda Stellar proof-of-zsozso',
    primaryNavAria: 'Navegación principal',
    langSwitcherAria: 'Selector de idioma',
    metaDescription:
      'El Iceberg Protocol y el token de utilidad ZSOZSO — infraestructura jerárquica descentralizada en la blockchain Stellar.',
  },
  fr: {
    loginLabel: 'Connexion',
    loginTooltip: 'Bientôt disponible : connexion au coffre Stellar proof-of-zsozso',
    primaryNavAria: 'Navigation principale',
    langSwitcherAria: 'Sélecteur de langue',
    metaDescription:
      'L’Iceberg Protocol et le jeton utilitaire ZSOZSO — infrastructure hiérarchique décentralisée sur la blockchain Stellar.',
  },
};

export const NAV_ITEMS: readonly NavItem[] = NAV_SLUGS.map(({ key, slug }) => ({
  key,
  slug,
  label: NAV_LABELS_BY_LOCALE.en[key],
}));

export function getNavItems(locale: Locale): readonly NavItem[] {
  const labels = NAV_LABELS_BY_LOCALE[locale] ?? NAV_LABELS_BY_LOCALE.en;
  return NAV_SLUGS.map(({ key, slug }) => ({
    key,
    slug,
    label: labels[key],
  }));
}

export function getUiStrings(locale: Locale): UiStrings {
  return UI_STRINGS_BY_LOCALE[locale] ?? UI_STRINGS_BY_LOCALE.en;
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Extracts { locale, slug } from any Astro.url.pathname (e.g. "/", "/timeline", "/hu/", "/de/pre-history/").
 */
export function parseRoute(pathname: string): { locale: Locale; slug: string } {
  const cleaned = pathname
    .replace(/\/index\.html$/, '')
    .replace(/\.html$/, '')
    .replace(/^\/+|\/+$/g, '');

  if (!cleaned) {
    return { locale: DEFAULT_LOCALE, slug: '' };
  }

  const segments = cleaned.split('/');
  const first = segments[0];
  if (isLocale(first)) {
    return {
      locale: first,
      slug: segments.slice(1).join('/'),
    };
  }

  return {
    locale: DEFAULT_LOCALE,
    slug: segments.join('/'),
  };
}

/**
 * Returns the localized relative URL for a given locale and route slug ("" for home).
 */
export function getLocalePath(locale: Locale, slug: string): string {
  return getRelativeLocaleUrl(locale, slug);
}
