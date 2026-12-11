'use client';

import Image from 'next/image';
import { useI18n } from '@/presentation/hooks/useI18n';
import { GITHUB_ORG_URL, PROJECTS_EMAIL, PROJECTS_MAILTO } from '@/shared/constants';

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-line py-10 mt-auto bg-surface-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center">
              <Image
                src="/brand/yeyo-mark.webp"
                alt=""
                width={36}
                height={36}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold font-display text-fg">
                Yeyo Systems
              </span>
              <span className="text-xs text-fg-muted">
                Multi-Platform Ecosystem
              </span>
            </div>
          </div>

          <p className="text-xs text-fg-muted text-center">
            © 2026 Yeyo Systems. {t.footer.tagline}
            {' · '}
            <a
              href={PROJECTS_MAILTO}
              className="text-brand-fg hover:underline underline-offset-2"
            >
              {PROJECTS_EMAIL}
            </a>
          </p>

          <div className="flex items-center gap-5">
            <a
              href="#ecosystem"
              className="text-xs text-fg-muted hover:text-brand-fg transition-colors duration-200"
            >
              {t.footer.apps}
            </a>
            <a
              href="#services"
              className="text-xs text-fg-muted hover:text-brand-fg transition-colors duration-200"
            >
              {t.footer.services}
            </a>
            <a
              href="#about"
              className="text-xs text-fg-muted hover:text-brand-fg transition-colors duration-200"
            >
              {t.footer.philosophy}
            </a>
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-fg-muted hover:text-brand-fg transition-colors duration-200"
            >
              {t.nav.github}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
