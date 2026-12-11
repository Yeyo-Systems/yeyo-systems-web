'use client';

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { es } from '@/presentation/i18n/dictionaries/es';
import { en } from '@/presentation/i18n/dictionaries/en';
import {
  detectBrowserLocale,
  readStoredLocale,
  storeLocale,
} from '@/presentation/i18n/detectLocale';
import type { AppCopy, Dictionary, Locale } from '@/presentation/i18n/types';

const DICTIONARIES: Record<Locale, Dictionary> = { es, en };
const LOCALE_EVENT = 'yeyo-locale-change';

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key === 'yeyo-locale') {
      onStoreChange();
    }
  };

  window.addEventListener('storage', onStorage);
  window.addEventListener(LOCALE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(LOCALE_EVENT, onStoreChange);
  };
}

function getClientLocale(): Locale {
  return readStoredLocale() ?? detectBrowserLocale();
}

function getServerLocale(): Locale {
  return 'es';
}

export interface I18nContextValue {
  readonly locale: Locale;
  readonly ready: boolean;
  readonly t: Dictionary;
  readonly setLocale: (locale: Locale) => void;
  readonly appCopy: (appId: string) => AppCopy | undefined;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const locale = useSyncExternalStore(subscribe, getClientLocale, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    storeLocale(next);
    document.documentElement.lang = next;
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const value = useMemo<I18nContextValue>(() => {
    const t = DICTIONARIES[locale];
    return {
      locale,
      ready: typeof window !== 'undefined',
      t,
      setLocale,
      appCopy: (appId: string) => t.apps[appId],
    };
  }, [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
