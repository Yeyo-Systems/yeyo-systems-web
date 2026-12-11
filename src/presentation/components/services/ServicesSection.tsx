import { TechIcon } from '@/presentation/components/ui/TechIcon';
import type { TechIconId } from '@/shared/constants';

type ServicePillar = {
  readonly title: string;
  readonly description: string;
  readonly icon?: TechIconId;
  readonly customIcon?: 'ai';
};

const SERVICE_PILLARS: ReadonlyArray<ServicePillar> = [
  {
    title: 'Flutter multiplataforma',
    description:
      'Una base de código para Android, iOS, Web y escritorio, con rendimiento nativo y entrega más rápida.',
    icon: 'flutter',
  },
  {
    title: 'IA aplicada al producto',
    description:
      'Integramos modelos y automatizaciones donde aportan valor real: asistencia, generación de contenido y flujos inteligentes.',
    customIcon: 'ai',
  },
  {
    title: 'Arquitectura limpia',
    description:
      'Capas desacopladas, datos aislados y código mantenible para que tu producto escale sin rehacerlo cada año.',
    icon: 'typescript',
  },
];

const CONTACT_MAIL = 'sergio.miranda@yeyosystems.com';

export function ServicesSection() {
  const mailto = `mailto:${CONTACT_MAIL}?subject=${encodeURIComponent(
    'Consulta: desarrollo de apps multiplataforma'
  )}`;

  return (
    <section id="services" className="relative py-24 border-t border-line overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-surface-muted pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[min(48rem,90vw)] h-[28rem] -z-10 bg-hero-glow opacity-70 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-fg mb-3">
            Servicios
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-fg tracking-tight mb-5">
            Desarrollamos tu app multiplataforma con Flutter e IA
          </h2>
          <p className="text-lg text-fg-muted leading-relaxed mb-10">
            Además de nuestro ecosistema, construimos productos a medida para empresas
            y organizaciones: desde la idea y el diseño hasta el lanzamiento en tiendas
            y la web, con el mismo estándar de calidad que usamos en Kubiix y Cortex.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3 mb-12">
          {SERVICE_PILLARS.map((pillar) => (
            <li
              key={pillar.title}
              className="p-6 rounded-2xl bg-surface border border-line motion-safe:animate-fade-up"
            >
              <div className="w-11 h-11 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center mb-4 text-brand-fg">
                {pillar.customIcon === 'ai' ? (
                  <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75h4.5M8.25 6.75h7.5m-9 3h10.5m-9 3h7.5m-4.5 6.75v-3m0 0a3.75 3.75 0 01-3.75-3.75V9.75A3.75 3.75 0 0112 6a3.75 3.75 0 013.75 3.75v2.25A3.75 3.75 0 0112 15.75z" />
                  </svg>
                ) : (
                  <TechIcon icon={pillar.icon!} className="w-5 h-5" />
                )}
              </div>
              <h3 className="text-lg font-bold text-fg mb-2">{pillar.title}</h3>
              <p className="text-sm text-fg-muted leading-relaxed">{pillar.description}</p>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-6 sm:p-8 rounded-2xl border border-line bg-surface">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-fg mb-2">
              ¿Tienes un producto en mente?
            </h3>
            <p className="text-fg-muted leading-relaxed">
              Cuéntanos el problema a resolver y te proponemos alcance, stack y un plan
              de entrega realista.
            </p>
          </div>
          <a
            href={mailto}
            className="
              inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl
              bg-brand hover:bg-brand-hover text-white font-bold
              transition-colors duration-200 shrink-0
              focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page
            "
          >
            Hablar del proyecto
            <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
