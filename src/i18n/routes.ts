import { getRelativeLocaleUrl } from 'astro:i18n';

export const LOCALES = ['en', 'hu', 'de', 'es', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export interface NavItem {
  key: string;
  slug: string;
  label: string;
}

const NAV_SLUGS = [
  { key: 'home', slug: '' },
  { key: 'timeline', slug: 'timeline' },
  { key: 'allocation', slug: 'allocation' },
  { key: 'whitepaper', slug: 'whitepaper' },
  { key: 'pre-history', slug: 'pre-history' },
  { key: 'opentasks', slug: 'opentasks' },
  { key: 'faq', slug: 'faq' },
  { key: 'contact', slug: 'contact' },
] as const;

const EN_LABELS: Record<string, string> = {
  home: 'Zsozso',
  timeline: 'Timeline',
  allocation: 'Allocation',
  whitepaper: 'Whitepaper',
  'pre-history': 'Pre-History',
  opentasks: 'Open tasks',
  faq: 'FAQ',
  contact: 'Contact',
};

const HU_LABELS: Record<string, string> = {
  home: 'Zsozso',
  timeline: 'Idővonal',
  allocation: 'Allokáció',
  whitepaper: 'Whitepaper',
  'pre-history': 'Előtörténet',
  opentasks: 'Nyitott feladatok',
  faq: 'GYIK',
  contact: 'Kapcsolat',
};

const NAV_LABELS_BY_LOCALE: Record<Locale, Record<string, string>> = {
  en: EN_LABELS,
  hu: HU_LABELS,
  de: EN_LABELS,
  es: EN_LABELS,
  fr: EN_LABELS,
};

export const NAV_ITEMS: readonly NavItem[] = NAV_SLUGS.map(({ key, slug }) => ({
  key,
  slug,
  label: EN_LABELS[key],
}));

export function getNavItems(locale: Locale): readonly NavItem[] {
  const labels = NAV_LABELS_BY_LOCALE[locale] ?? EN_LABELS;
  return NAV_SLUGS.map(({ key, slug }) => ({
    key,
    slug,
    label: labels[key],
  }));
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
