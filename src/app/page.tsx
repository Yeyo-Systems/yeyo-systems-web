import Image from 'next/image';
import { EcosystemGrid } from '@/presentation/components/ecosystem/EcosystemGrid';
import { MetricsBanner } from '@/presentation/components/metrics/MetricsBanner';
import { ServicesSection } from '@/presentation/components/services/ServicesSection';
import { TechIcon } from '@/presentation/components/ui/TechIcon';
import { COMPANY_TECH_STACK } from '@/shared/constants';

// ============================================================
// Home Page — Yeyo Systems Corporate Website
// ============================================================

const PRINCIPLES = [
  { label: 'Multiplataforma', desc: 'Una base de código para Android, iOS, Web, Windows, Linux y macOS.' },
  { label: 'Clean Architecture', desc: 'Capas desacopladas y reglas de dependencia estrictas.' },
  { label: 'Datos aislados', desc: 'Cada producto con su propia base de datos y sus propios permisos.' },
  { label: 'Tiempo real', desc: 'Métricas públicas agregadas y actualizadas en vivo.' },
] as const;

export default function HomePage() {
  return (
    <>
      {/* =============================================
          HERO SECTION
      ============================================= */}
      <section className="relative isolate overflow-hidden min-h-[78vh] flex items-center">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-glow pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 -z-10 bg-linear-to-t from-page to-transparent pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="text-center max-w-3xl mx-auto motion-safe:animate-fade-up">

            <div className="flex justify-center mb-8">
              <Image
                src="/brand/logo-light.webp"
                alt="Yeyo Systems"
                width={840}
                height={307}
                className="w-64 sm:w-80 lg:w-[22rem] h-auto dark:hidden"
                priority
              />
              <Image
                src="/brand/logo-dark.webp"
                alt="Yeyo Systems"
                width={840}
                height={307}
                className="w-64 sm:w-80 lg:w-[22rem] h-auto hidden dark:block"
                priority
              />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-fg tracking-tight leading-[1.08] mb-5">
              Software multiplataforma con{' '}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-brand via-brand-violet to-brand-light bg-clip-text text-transparent">
                  propósito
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
              .
            </h1>

            <p className="text-lg sm:text-xl text-fg-muted leading-relaxed mb-10 max-w-2xl mx-auto">
              Construimos productos propios y apps a medida con Flutter, Next.js e IA,
              para empresas e instituciones que necesitan calidad y velocidad.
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
                Ver ecosistema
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
                Desarrollo a medida
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          METRICS BANNER
      ============================================= */}
      <MetricsBanner />

      {/* =============================================
          ECOSYSTEM GRID
      ============================================= */}
      <EcosystemGrid />

      {/* =============================================
          SERVICES
      ============================================= */}
      <ServicesSection />

      {/* =============================================
          ABOUT SECTION
      ============================================= */}
      <section id="about" className="py-24 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-fg mb-6">
                Tecnología con{' '}
                <span className="text-brand-emphasis">propósito</span>
              </h2>
              <div className="space-y-4 text-lg text-fg-muted leading-relaxed">
                <p>
                  Yeyo Systems nació con la convicción de que el software debe resolver
                  problemas reales de forma elegante y confiable. Usamos <strong className="text-fg">Flutter</strong> para
                  apps nativas en Android, iOS, Web y escritorio, y <strong className="text-fg">Next.js</strong> para plataformas web.
                </p>
                <p>
                  Cada producto de nuestro ecosistema sigue estrictos estándares de <strong className="text-fg">Clean Architecture</strong>,
                  aislamiento de datos y modularidad independiente, asegurando calidad y escalabilidad a largo plazo.
                </p>
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRINCIPLES.map((principle) => (
                <li
                  key={principle.label}
                  className="p-5 rounded-2xl bg-surface border border-line"
                >
                  <div className="w-8 h-1 rounded-full bg-brand mb-4" aria-hidden="true" />
                  <div className="font-bold text-fg mb-1">
                    {principle.label}
                  </div>
                  <div className="text-sm text-fg-muted">
                    {principle.desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-16 grid gap-6 sm:grid-cols-3">
            {COMPANY_TECH_STACK.map((group) => (
              <div key={group.label} className="p-5 rounded-2xl bg-surface-muted border border-line">
                <dt className="text-xs font-semibold uppercase tracking-wider text-fg-muted mb-3">
                  {group.label}
                </dt>
                <dd className="flex flex-wrap gap-2">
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
      </section>
    </>
  );
}
