// ============================================================
// INFRASTRUCTURE LAYER — MockAppDataSource
// Static catalog of the ecosystem products (source of truth
// until the catalog moves to Firestore) and an empty metrics
// stream for local development without Firebase.
// ============================================================

import type { AppProduct } from '@/domain/entities/AppProduct';
import type { AppMetric } from '@/domain/entities/AppMetric';
import type { UnsubscribeFn } from '@/domain/repositories/IAppRepository';

const CATALOG: AppProduct[] = [
  {
    id: 'kubiix',
    name: 'Kubiix',
    tagline: 'POS e inventario en la nube para negocios que crecen.',
    description:
      'Kubiix es la evolución de Khatu: un SaaS de punto de venta e inventario multi-sucursal. Controla depósitos y tiendas, vende por unidad, rollo o metro, gestiona traspasos, mermas, proveedores y cuentas por cobrar/pagar, con reportes listos para decidir.',
    status: 'production',
    category: 'sales',
    accentColor: '#4F46E5',
    iconPath: '/apps/kubiix.png',
    highlights: [
      'Punto de venta multi-sucursal en la nube',
      'Inventario por rollo, metro, paquete o unidad',
      'Depósitos, tiendas y traspasos entre locales',
      'Cuentas por cobrar y por pagar',
      'Proveedores, marcas y catálogo de productos',
      'Panel de reportes con gráficas',
    ],
    upcoming: [
      'Venta por peso y por volumen',
      'Reportes en PDF',
      'Más verticales de retail',
    ],
    stack: ['Flutter', 'Supabase'],
    platforms: ['android', 'ios', 'web'],
    links: {
      web: 'https://kubiix.com',
    },
    isAvailable: true,
    isListed: true,
  },
  {
    id: 'cortex',
    name: 'Cortex',
    tagline: 'Gestión educativa para colegios, institutos y universidades.',
    description:
      'Plataforma educativa que cubre la administración académica completa. En colegios está adaptada a la Ley 070 para la gestión docente, con seguimiento para padres y alumnos.',
    status: 'beta',
    category: 'education',
    accentColor: '#7C3AED',
    iconPath: '/apps/cortex.png',
    highlights: [
      'Registros de gestión modular y semanal (Ley 070)',
      'Periodos bimestrales, trimestrales, semestrales y anuales',
      'Boletines de notas y registro de asistencia',
      'Acceso para padres de familia y alumnos',
      'Cursos completos y evaluaciones en línea para maestros',
    ],
    stack: ['Flutter', 'Firebase', 'Supabase'],
    platforms: ['android', 'ios', 'web'],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'saberio',
    name: 'Saberio',
    tagline: 'Publica conocimiento y véndelo como cursos en línea.',
    description:
      'Plataforma para creadores e instituciones que quieren publicar contenido educativo y monetizarlo con cursos, evaluaciones y seguimiento de alumnos.',
    status: 'beta',
    category: 'education',
    accentColor: '#0891B2',
    iconPath: '/apps/saberio.svg',
    highlights: [
      'Cursos en línea de cualquier tema',
      'Venta de cursos y contenido',
      'Evaluaciones para los alumnos',
      'Seguimiento de progreso',
    ],
    stack: ['Flutter'],
    platforms: ['android', 'ios', 'web'],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'turnia',
    name: 'Turnia',
    tagline: 'Agenda, atención y cobro para profesionales de servicios.',
    description:
      'Para negocios cuyo ingreso son los servicios: médicos, abogados, dentistas, psicólogos, plomeros, carpinteros y más. Reservas, agenda, catálogo de servicios y cobro en un solo flujo.',
    status: 'design',
    category: 'services',
    accentColor: '#059669',
    iconPath: '/apps/turnia.svg',
    highlights: [
      'Reservas y agenda de atención',
      'Servicios registrados como productos',
      'Cobro por servicio',
      'Pensado para consultorios y oficios',
    ],
    stack: ['Flutter'],
    platforms: [],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'veciix',
    name: 'Veciix',
    tagline: 'Gestión integral para OTBs y organizaciones barriales en Bolivia.',
    description:
      'Nombre temporal. App para Organizaciones Territoriales de Base: control del agua que administra la OTB, asistencia a convocatorias, manejo económico del cobro del agua y extras, estados de cuenta, deudores, eventos, actividades y entregas solidarias (canastones, Día de la Madre y similares).',
    status: 'design',
    category: 'community',
    accentColor: '#2563EB',
    iconPath: '/apps/veciix.svg',
    highlights: [
      'Control de agua por afiliado y por OTB',
      'Asistencia a convocatorias y reuniones',
      'Cobros, estados de cuenta y deudores',
      'Eventos, actividades y entregas comunitarias',
      'Recursos para mantenimiento y control',
    ],
    upcoming: [
      'Nombre definitivo de marca',
      'Módulos de reportes para directorio',
    ],
    stack: ['Flutter'],
    platforms: [],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'cobrix',
    name: 'Cobrix',
    tagline: 'Pasarela de pagos para el ecosistema Yeyo y tus clientes.',
    description:
      'Nombre temporal. Infraestructura de cobros para licencias y accesos a nuestras apps, y para que clientes de Kubiix, Turnia y otras soluciones cobren productos y servicios con un flujo unificado.',
    status: 'planned',
    category: 'payments',
    accentColor: '#EA580C',
    iconPath: '/apps/cobrix.svg',
    highlights: [
      'Cobro de accesos y suscripciones a nuestras apps',
      'Cobros de productos y servicios para clientes',
      'Integración con el ecosistema Yeyo Systems',
    ],
    upcoming: [
      'Nombre definitivo de marca',
      'Conectores a métodos de pago locales',
    ],
    stack: ['Flutter', 'Next.js'],
    platforms: [],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'penitentiary',
    name: 'Penitentiary',
    tagline: 'Gestión de la información de centros penitenciarios.',
    description:
      'Sistema web para que el penal administre los registros de las personas privadas de libertad y la información que necesita su consejo.',
    status: 'development',
    category: 'institutional',
    accentColor: '#475569',
    iconPath: '/apps/penitentiary.svg',
    highlights: [
      'Estado del proceso, condena y fechas de ingreso y salida',
      'Permisos y certificados',
      'Registros de trabajo para reducción de condena',
      'Consejo de internos, rubros, campeonatos e información general',
    ],
    stack: ['Web'],
    platforms: ['web'],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'amateur-things',
    name: 'Amateur Things',
    tagline: 'Contenido para adultos y monetización para creadores.',
    description:
      'Plataforma para compartir contenido para adultos y generar ingresos con él.',
    status: 'beta',
    category: 'content',
    accentColor: '#D97706',
    iconPath: '/apps/amateur-things.png',
    highlights: [],
    stack: ['Flutter'],
    platforms: ['android', 'ios', 'web'],
    links: {},
    isAvailable: false,
    isListed: false,
  },
];

export class MockAppDataSource {
  async getApps(): Promise<AppProduct[]> {
    return CATALOG;
  }

  async getAppById(id: string): Promise<AppProduct | null> {
    return CATALOG.find((app) => app.id === id) ?? null;
  }

  streamPublicMetrics(callback: (metrics: AppMetric[]) => void): UnsubscribeFn {
    callback([]);
    return () => {};
  }

  async syncMetrics(metric: AppMetric): Promise<void> {
    console.info('[MockDataSource] syncMetrics called with:', metric.appId);
  }
}
