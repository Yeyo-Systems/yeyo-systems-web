import type { Locale } from '@/presentation/i18n/types';

const STORAGE_KEY = 'yeyo-locale';

export function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') {
    return 'es';
  }

  const candidates = [
    ...(navigator.languages ?? []),
    navigator.language,
  ]
    .filter(Boolean)
    .map((value) => value.toLowerCase());

  for (const candidate of candidates) {
    if (candidate.startsWith('en')) {
      return 'en';
    }
    if (candidate.startsWith('es')) {
      return 'es';
    }
  }

  return 'es';
}

export function readStoredLocale(): Locale | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') {
      return stored;
    }
  } catch {
    return null;
  }

  return null;
}

export function storeLocale(locale: Locale): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore quota / private-mode failures; in-memory locale still works.
  }
}

export { STORAGE_KEY };
