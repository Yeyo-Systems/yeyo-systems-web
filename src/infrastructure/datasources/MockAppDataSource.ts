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
    tagline: 'Ventas e inventario multi-sucursal para telas, peso y unidades.',
    description:
      'Plataforma de punto de venta e inventario para negocios con varias tiendas y depósitos. Especializada en telas (rollo, metro y retazos), con soporte para venta por peso y por unidad, empaques, cobros, suscripciones SaaS y panel de operación en tiempo real. Publicada en la web; Android llega en los próximos días.',
    status: 'production',
    category: 'sales',
    accentColor: '#0F766E',
    iconPath: '/apps/kubiix.webp',
    version: '1.25.0+40',
    highlights: [
      'POS por rollo, metro, peso y unidades',
      'Tiendas, depósitos y traspasos entre sucursales',
      'Empaques (cajas y paquetes) y productos unitarios',
      'Cuentas por cobrar y por pagar',
      'Suscripción con extras de usuarios y sucursales',
      'Pagos Libélula, transferencia y control de deudas',
      'Modo demo para prospectos',
      'Reportes y alertas de operación',
    ],
    upcoming: [
      'Publicación en Google Play',
      'Pasarela propia (Fluxio) para cobros recurrentes',
      'Enlace opcional con Librix para asientos contables',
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
    tagline: 'Gestión educativa moderna para colegios, institutos y universidades.',
    description:
      'Plataforma administrativa y pedagógica — no es una app de inteligencia artificial. Cubre la operación de instituciones educativas: en colegios está adaptada a la Ley 070 (gestión modular y semanal, periodos bimestrales a anuales), con acceso para padres y alumnos, boletines, asistencia y cursos en línea para maestros (capacidades heredadas de Saberio).',
    status: 'beta',
    category: 'education',
    accentColor: '#7C3AED',
    iconPath: '/apps/cortex.webp',
    highlights: [
      'Administración académica completa',
      'Ley 070: gestión modular y semanal',
      'Periodos bimestrales, trimestrales, semestrales y anuales',
      'Boletines de notas y registro de asistencia',
      'Acceso para padres de familia y alumnos',
      'Cursos y evaluaciones en línea para docentes',
    ],
    upcoming: [
      'Publicación en tiendas',
      'Publicación estable tras la ventana Beta',
    ],
    stack: ['Flutter'],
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
      'Plataforma para crear, publicar y comercializar contenido educativo de cualquier tema: cursos, evaluaciones y seguimiento de alumnos.',
    status: 'alpha',
    category: 'education',
    accentColor: '#0891B2',
    iconPath: '/apps/saberio.svg',
    highlights: [
      'Cursos en línea de cualquier tema',
      'Venta de cursos y contenido',
      'Evaluaciones para los alumnos',
    ],
    stack: ['Flutter'],
    platforms: ['android', 'ios', 'web'],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'praxio',
    name: 'Praxio',
    tagline: 'Agenda, servicios y cobro para profesionales independientes.',
    description:
      'Para quienes viven de prestar servicios: médicos con consultorio propio y especialidades, dentistas, abogados, psicólogos, arquitectos, carpinteros, plomeros y oficios afines. Agenda, catálogo de servicios, precios, atención y cobro en un solo lugar — con pocos o ningún producto físico.',
    status: 'design',
    category: 'services',
    accentColor: '#059669',
    highlights: [
      'Reservas y agenda de atención',
      'Servicios con precios y duración',
      'Registro de clientes y sesiones',
      'Cobro por servicio (integración con Fluxio)',
    ],
    stack: ['Flutter'],
    platforms: [],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'fluxio',
    name: 'Fluxio',
    tagline: 'Pasarela de pagos propia para el ecosistema y tus clientes.',
    description:
      'Cobros propios sin depender solo de terceros: suscripciones de nuestras apps y cobros que Kubiix y Praxio puedan ofrecer a sus clientes. Hoy usamos Libélula y QR con control manual; Fluxio es la pieza urgente para automatizar y escalar.',
    status: 'design',
    category: 'finance',
    accentColor: '#4F46E5',
    highlights: [
      'Cobro de acceso y suscripciones de apps Yeyo',
      'Pasarela embebible en Kubiix y Praxio',
      'QR, transferencias y conciliación',
      'Webhooks e idempotencia para backends',
    ],
    upcoming: [
      'Reemplazo gradual de Libélula + control manual',
    ],
    stack: ['Flutter', 'Next.js'],
    platforms: ['web'],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'librix',
    name: 'Librix',
    tagline: 'Contabilidad para contadores y para las apps del ecosistema.',
    description:
      'Libros, asientos, balances, sueldos, impuestos y cierres. Pensada para estudios contables y para enlazarse con Kubiix, Praxio u otras apps cuando el cliente active Librix: la operación diaria alimenta la contabilidad sin doble carga.',
    status: 'planned',
    category: 'finance',
    accentColor: '#0E7490',
    highlights: [
      'Aperturas, asientos y libros',
      'Estados financieros y balances',
      'Sueldos y salarios',
      'Impuestos y cierres de periodo',
      'Enlace opcional con apps Yeyo del cliente',
    ],
    stack: ['Flutter', 'Next.js'],
    platforms: [],
    links: {},
    isAvailable: false,
    isListed: true,
  },
  {
    id: 'comunix',
    name: 'Comunix',
    tagline: 'Gestión de OTB y juntas vecinales en Bolivia.',
    description:
      'Orientada a Organizaciones Territoriales de Base — en especial Cochabamba —: cobro de agua y alcantarillado, aportes para mantenimiento, bombas e infraestructura, control de asistencia a asambleas, y recaudaciones para aniversarios, Día de la Madre, canastones de Navidad y mejoras del barrio.',
    status: 'design',
    category: 'institutional',
    accentColor: '#B45309',
    highlights: [
      'Cobro de agua, alcantarillado y aportes',
      'Asistencia a asambleas',
      'Fondos para eventos y mejoras del barrio',
      'Mantenimiento de bombas e infraestructura',
      'Padrones y cuentas por vecino',
    ],
    stack: ['Flutter'],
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
    status: 'alpha',
    category: 'content',
    accentColor: '#D97706',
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
