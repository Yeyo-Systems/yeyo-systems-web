'use client';

import { useI18n } from '@/presentation/hooks/useI18n';
import type { Locale } from '@/presentation/i18n/types';

const OPTIONS: ReadonlyArray<{ locale: Locale; labelKey: 'languageEs' | 'languageEn' }> = [
  { locale: 'es', labelKey: 'languageEs' },
  { locale: 'en', labelKey: 'languageEn' },
];

export function LanguageToggle() {
  const { locale, setLocale, t, ready } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="inline-flex items-center rounded-xl border border-line bg-surface p-0.5"
    >
      {OPTIONS.map((option) => {
        const active = ready && locale === option.locale;
        return (
          <button
            key={option.locale}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(option.locale)}
            className={`
              px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors duration-200
              focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 focus-visible:ring-offset-page
              ${active ? 'bg-brand text-white' : 'text-fg-muted hover:text-fg'}
            `}
          >
            {option.locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
