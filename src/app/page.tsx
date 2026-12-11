'use client';

import Image from 'next/image';
import { EcosystemGrid } from '@/presentation/components/ecosystem/EcosystemGrid';
import { MetricsBanner } from '@/presentation/components/metrics/MetricsBanner';
import { TechIcon } from '@/presentation/components/ui/TechIcon';
import { useI18n } from '@/presentation/hooks/useI18n';
import {
  COMPANY_TECH_STACK,
  GITHUB_ORG_URL,
  PROJECTS_EMAIL,
  PROJECTS_MAILTO,
} from '@/shared/constants';

export default function HomePage() {
  const { t } = useI18n();

  const principles = [
    { label: t.about.principle1, desc: t.about.principle1Desc },
    { label: t.about.principle2, desc: t.about.principle2Desc },
    { label: t.about.principle3, desc: t.about.principle3Desc },
    { label: t.about.principle4, desc: t.about.principle4Desc },
  ] as const;

  const serviceOffers = [
    { title: t.services.offer1Title, desc: t.services.offer1Desc },
    { title: t.services.offer2Title, desc: t.services.offer2Desc },
    { title: t.services.offer3Title, desc: t.services.offer3Desc },
  ] as const;

  const techLabels = [
    t.tech.technologies,
    t.tech.languages,
    t.tech.platforms,
  ] as const;

  return (
    <>
      <section className="relative isolate overflow-hidden min-h-[min(88vh,920px)] flex items-center">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-glow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
          <div className="text-center max-w-4xl mx-auto animate-hero-rise">
            <div className="flex justify-center mb-8">
              <Image
                src="/brand/logo-light.webp"
                alt="Yeyo Systems"
                width={840}
                height={307}
                className="w-72 sm:w-[26rem] h-auto dark:hidden"
                priority
              />
              <Image
                src="/brand/logo-dark.webp"
                alt="Yeyo Systems"
                width={840}
                height={307}
                className="w-72 sm:w-[26rem] h-auto hidden dark:block"
                priority
              />
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-fg tracking-tight leading-[1.05] mb-6">
              {t.hero.headlineBefore}{' '}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-brand via-brand-violet to-brand-light bg-clip-text text-transparent">
                  {t.hero.headlineAccent}
                </span>
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full"
                  height="8"
                  viewBox="0 0 100 8"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="hero-underline" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="var(--brand)" />
                      <stop offset="100%" stopColor="var(--color-brand-violet)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 6 Q25 2 50 5 Q75 8 100 4"
                    stroke="url(#hero-underline)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {t.hero.headlineAfter}
            </h1>

            <p className="text-lg sm:text-xl text-fg-muted leading-relaxed mb-10 max-w-2xl mx-auto">
              {t.hero.subtitleBefore}{' '}
              <strong className="text-fg font-semibold">{t.hero.subtitleStrong}</strong>{' '}
              {t.hero.subtitleAfter}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#ecosystem"
                className="
                  inline-flex items-center gap-2 px-8 py-4 rounded-2xl
                  bg-brand hover:bg-brand-hover
                  text-white font-bold text-lg shadow-sm
                  transition-colors duration-200
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page
                "
              >
                {t.hero.ctaEcosystem}
                <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#services"
                className="
                  inline-flex items-center gap-2 px-8 py-4 rounded-2xl
                  border border-line hover:border-brand/50 bg-surface
                  text-fg font-bold text-lg
                  transition-colors duration-200
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page
                "
              >
                {t.hero.ctaServices}
              </a>
            </div>

            <dl className="mt-16 grid gap-6 sm:grid-cols-3 text-left sm:text-center">
              {COMPANY_TECH_STACK.map((group, index) => (
                <div key={group.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-fg-muted mb-3">
                    {techLabels[index] ?? group.label}
                  </dt>
                  <dd className="flex flex-wrap gap-2 sm:justify-center">
                    {group.items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-line text-sm font-medium text-fg"
                      >
                        <TechIcon icon={item.icon} className="w-4 h-4 text-fg-muted" />
                        {item.name}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <MetricsBanner />

      <EcosystemGrid />

      <section id="services" className="py-24 border-t border-line bg-surface-muted/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-fg tracking-tight mb-4">
              {t.services.title}
            </h2>
            <p className="text-lg text-fg-muted leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <ul className="grid gap-6 md:grid-cols-3 mb-12">
            {serviceOffers.map((offer) => (
              <li
                key={offer.title}
                className="p-6 rounded-2xl bg-surface border border-line"
              >
                <div className="w-8 h-1 rounded-full bg-brand mb-5" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-fg mb-2 tracking-tight">
                  {offer.title}
                </h3>
                <p className="text-sm text-fg-muted leading-relaxed">
                  {offer.desc}
                </p>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-line bg-surface p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-bold text-fg mb-2 tracking-tight">
                {t.services.ctaTitle}
              </h3>
              <p className="text-fg-muted leading-relaxed">
                {t.services.ctaBodyBefore}{' '}
                <a
                  href={PROJECTS_MAILTO}
                  className="text-brand-fg font-semibold hover:underline underline-offset-2"
                >
                  {PROJECTS_EMAIL}
                </a>
                . {t.services.ctaBodyAfter}
              </p>
            </div>
            <a
              href={PROJECTS_MAILTO}
              className="
                inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl
                bg-brand hover:bg-brand-hover text-white font-bold text-lg shadow-sm
                transition-colors duration-200 shrink-0
                focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page
              "
            >
              {t.services.ctaButton}
              <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold text-fg mb-6 tracking-tight">
                {t.about.titleBefore}{' '}
                <span className="text-brand-emphasis">{t.about.titleAccent}</span>
              </h2>
              <div className="space-y-4 text-lg text-fg-muted leading-relaxed">
                <p>
                  {t.about.p1Before}{' '}
                  <strong className="text-fg">{t.about.p1Flutter}</strong>{' '}
                  {t.about.p1Mid}{' '}
                  <strong className="text-fg">{t.about.p1Next}</strong>{' '}
                  {t.about.p1After}
                </p>
                <p>
                  {t.about.p2Before}{' '}
                  <strong className="text-fg">{t.about.p2Strong}</strong>
                  {t.about.p2After}
                </p>
              </div>
              <a
                href={GITHUB_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 text-brand-fg font-semibold hover:underline underline-offset-2"
              >
                {t.about.github}
                <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {principles.map((principle) => (
                <li
                  key={principle.label}
                  className="p-5 rounded-2xl bg-surface border border-line"
                >
                  <div className="w-8 h-1 rounded-full bg-brand mb-4" aria-hidden="true" />
                  <div className="font-display font-bold text-fg mb-1">
                    {principle.label}
                  </div>
                  <div className="text-sm text-fg-muted">
                    {principle.desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
