import { getRelativeLocaleUrl } from 'astro:i18n';

export const LOCALES = ['en', 'hu', 'de', 'es', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export interface NavItem {
  key: string;
  slug: string;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { key: 'home', slug: '', label: 'Zsozso' },
  { key: 'timeline', slug: 'timeline', label: 'Timeline' },
  { key: 'allocation', slug: 'allocation', label: 'Allocation' },
  { key: 'whitepaper', slug: 'whitepaper', label: 'Whitepaper' },
  { key: 'pre-history', slug: 'pre-history', label: 'Pre-History' },
  { key: 'opentasks', slug: 'opentasks', label: 'Open tasks' },
  { key: 'faq', slug: 'faq', label: 'FAQ' },
  { key: 'contact', slug: 'contact', label: 'Contact' },
];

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
