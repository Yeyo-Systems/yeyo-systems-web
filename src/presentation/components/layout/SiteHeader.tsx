'use client';

import Image from 'next/image';
import { LanguageToggle } from '@/presentation/components/ui/LanguageToggle';
import { ThemeToggle } from '@/presentation/components/ui/ThemeToggle';
import { useI18n } from '@/presentation/hooks/useI18n';
import { GITHUB_ORG_URL, PROJECTS_MAILTO } from '@/shared/constants';

export function SiteHeader() {
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center">
            <Image
              src="/brand/yeyo-mark.webp"
              alt=""
              width={40}
              height={40}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg text-fg tracking-tight leading-tight">
              Yeyo Systems
            </span>
            <span className="text-[10px] uppercase font-mono tracking-wider text-fg-muted font-semibold">
              Multi-Platform Ecosystem
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-6">
          <a
            href="#ecosystem"
            className="text-sm font-medium text-fg-muted hover:text-brand-fg transition-colors duration-200"
          >
            {t.nav.ecosystem}
          </a>
          <a
            href="#services"
            className="text-sm font-medium text-fg-muted hover:text-brand-fg transition-colors duration-200"
          >
            {t.nav.services}
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-fg-muted hover:text-brand-fg transition-colors duration-200"
          >
            {t.nav.about}
          </a>
          <a
            href={GITHUB_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-fg-muted hover:text-brand-fg transition-colors duration-200"
          >
            {t.nav.github}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROJECTS_MAILTO}
            className="hidden sm:inline-flex text-sm font-semibold text-brand-fg hover:underline underline-offset-2"
          >
            {t.nav.contact}
          </a>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
