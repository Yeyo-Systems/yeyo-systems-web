import type { Dictionary } from '@/presentation/i18n/types';

export const es: Dictionary = {
  meta: {
    title: 'Yeyo Systems — Software Multiplataforma',
    description:
      'Ecosistema de apps multiplataforma y desarrollo a medida con Flutter, Next.js e IA: Kubiix, Cortex, Saberio, Praxio, Fluxio, Librix, Comunix y más.',
  },
  nav: {
    ecosystem: 'Ecosistema',
    services: 'Servicios',
    about: 'Nosotros',
    github: 'GitHub',
    contact: 'Contacto',
    language: 'Idioma',
    languageEs: 'Español',
    languageEn: 'English',
  },
  hero: {
    headlineBefore: 'Software que mueve',
    headlineAccent: 'negocios reales',
    headlineAfter: '.',
    subtitleBefore: 'Construimos productos propios y apps a medida con',
    subtitleStrong: 'Flutter, Next.js e IA',
    subtitleAfter: 'para equipos en Bolivia y Latam.',
    ctaEcosystem: 'Ver ecosistema',
    ctaServices: 'Encargar un proyecto',
  },
  ecosystem: {
    badge: 'Productos Yeyo Systems',
    title: 'Ecosistema de Apps',
    subtitle:
      'Productos propios para ventas, educación, servicios, pagos e instituciones: lo que ya está en producción, lo que está en beta y lo que viene.',
    filterAll: 'Todas',
    filterAllCategories: 'Todas las categorías',
    empty: 'No hay apps con los filtros seleccionados.',
    showing: 'Mostrando',
    of: 'de',
    apps: 'apps',
    loadError: 'No se pudieron cargar las aplicaciones.',
    upcoming: 'Próximas versiones',
    platforms: 'Ver plataformas',
    comingSoon: 'Próximamente',
    downloads: 'descargas',
  },
  status: {
    production: 'Estable',
    beta: 'Beta',
    alpha: 'Alpha',
    development: 'En desarrollo',
    design: 'En diseño',
    planned: 'Planificada',
    maintenance: 'Mantenimiento',
    deprecated: 'Descontinuada',
  },
  category: {
    sales: 'Ventas e inventario',
    education: 'Educación',
    content: 'Contenido',
    services: 'Servicios',
    institutional: 'Institucional',
    finance: 'Pagos y finanzas',
  },
  stage: {
    production: 'En producción',
    development: 'En desarrollo',
    design: 'En diseño',
    planned: 'Próximamente',
  },
  metrics: {
    title: 'Estado del ecosistema',
    activeUsers: 'Usuarios activos (30 días)',
  },
  services: {
    title: 'Construimos contigo',
    subtitle:
      'Además del ecosistema propio, diseñamos y desarrollamos aplicaciones a medida: Flutter, inteligencia artificial y el mismo rigor de arquitectura que usamos en producción.',
    offer1Title: 'Apps Flutter a medida',
    offer1Desc:
      'Producto nativo en Android, iOS, web y escritorio con la misma calidad que Kubiix y Cortex.',
    offer2Title: 'IA aplicada con criterio',
    offer2Desc:
      'Automatización, OCR, asistentes y flujos inteligentes solo donde aportan valor real al negocio.',
    offer3Title: 'Backend y cobros',
    offer3Desc:
      'Supabase, Firebase, pasarelas y arquitectura lista para crecer sin mezclar datos entre clientes.',
    ctaTitle: 'Cuéntanos qué necesitas',
    ctaBodyBefore: 'Escríbenos a',
    ctaBodyAfter: 'Respondemos con alcance, plazos y la mejor forma de arrancar.',
    ctaButton: 'Enviar correo',
  },
  about: {
    titleBefore: 'Tecnología con',
    titleAccent: 'propósito',
    p1Before: 'Yeyo Systems nació con la convicción de que el software debe resolver problemas reales de forma elegante y confiable. Usamos',
    p1Flutter: 'Flutter',
    p1Mid: 'para apps nativas en Android, iOS, Web y escritorio, y',
    p1Next: 'Next.js',
    p1After: 'para plataformas web.',
    p2Before: 'Cada producto de nuestro ecosistema sigue estrictos estándares de',
    p2Strong: 'Clean Architecture',
    p2After:
      ', aislamiento de datos y modularidad independiente, asegurando calidad y escalabilidad a largo plazo.',
    github: 'Ver organización en GitHub',
    principle1: 'Multiplataforma',
    principle1Desc: 'Una base de código para Android, iOS, Web, Windows, Linux y macOS.',
    principle2: 'Clean Architecture',
    principle2Desc: 'Capas desacopladas y reglas de dependencia estrictas.',
    principle3: 'Datos aislados',
    principle3Desc: 'Cada producto con su propia base de datos y sus propios permisos.',
    principle4: 'Tiempo real',
    principle4Desc: 'Métricas públicas agregadas y actualizadas en vivo.',
  },
  footer: {
    tagline: 'Flutter, Next.js y Clean Architecture.',
    apps: 'Apps',
    services: 'Servicios',
    philosophy: 'Filosofía',
  },
  tech: {
    technologies: 'Tecnologías',
    languages: 'Lenguajes',
    platforms: 'Plataformas',
  },
  apps: {
    kubiix: {
      tagline: 'Ventas e inventario multi-sucursal para telas, peso y unidades.',
      description:
        'Plataforma de punto de venta e inventario para negocios con varias tiendas y depósitos. Especializada en telas (rollo, metro y retazos), con soporte para venta por peso y por unidad, empaques, cobros, suscripciones SaaS y panel de operación en tiempo real. Publicada en la web; Android llega en los próximos días.',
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
    },
    cortex: {
      tagline: 'Gestión educativa moderna para colegios, institutos y universidades.',
      description:
        'Plataforma administrativa y pedagógica — no es una app de inteligencia artificial. Cubre la operación de instituciones educativas: en colegios está adaptada a la Ley 070 (gestión modular y semanal, periodos bimestrales a anuales), con acceso para padres y alumnos, boletines, asistencia y cursos en línea para maestros (capacidades heredadas de Saberio).',
      highlights: [
        'Administración académica completa',
        'Ley 070: gestión modular y semanal',
        'Periodos bimestrales, trimestrales, semestrales y anuales',
        'Boletines de notas y registro de asistencia',
        'Acceso para padres de familia y alumnos',
        'Cursos y evaluaciones en línea para docentes',
      ],
      upcoming: ['Publicación en tiendas', 'Publicación estable tras la ventana Beta'],
    },
    saberio: {
      tagline: 'Publica conocimiento y véndelo como cursos en línea.',
      description:
        'Plataforma para crear, publicar y comercializar contenido educativo de cualquier tema: cursos, evaluaciones y seguimiento de alumnos.',
      highlights: [
        'Cursos en línea de cualquier tema',
        'Venta de cursos y contenido',
        'Evaluaciones para los alumnos',
      ],
    },
    praxio: {
      tagline: 'Agenda, servicios y cobro para profesionales independientes.',
      description:
        'Para quienes viven de prestar servicios: médicos con consultorio propio y especialidades, dentistas, abogados, psicólogos, arquitectos, carpinteros, plomeros y oficios afines. Agenda, catálogo de servicios, precios, atención y cobro en un solo lugar — con pocos o ningún producto físico.',
      highlights: [
        'Reservas y agenda de atención',
        'Servicios con precios y duración',
        'Registro de clientes y sesiones',
        'Cobro por servicio (integración con Fluxio)',
      ],
    },
    fluxio: {
      tagline: 'Pasarela de pagos propia para el ecosistema y tus clientes.',
      description:
        'Cobros propios sin depender solo de terceros: suscripciones de nuestras apps y cobros que Kubiix y Praxio puedan ofrecer a sus clientes. Hoy usamos Libélula y QR con control manual; Fluxio es la pieza urgente para automatizar y escalar.',
      highlights: [
        'Cobro de acceso y suscripciones de apps Yeyo',
        'Pasarela embebible en Kubiix y Praxio',
        'QR, transferencias y conciliación',
        'Webhooks e idempotencia para backends',
      ],
      upcoming: ['Reemplazo gradual de Libélula + control manual'],
    },
    librix: {
      tagline: 'Contabilidad para contadores y para las apps del ecosistema.',
      description:
        'Libros, asientos, balances, sueldos, impuestos y cierres. Pensada para estudios contables y para enlazarse con Kubiix, Praxio u otras apps cuando el cliente active Librix: la operación diaria alimenta la contabilidad sin doble carga.',
      highlights: [
        'Aperturas, asientos y libros',
        'Estados financieros y balances',
        'Sueldos y salarios',
        'Impuestos y cierres de periodo',
        'Enlace opcional con apps Yeyo del cliente',
      ],
    },
    comunix: {
      tagline: 'Gestión de OTB y juntas vecinales en Bolivia.',
      description:
        'Orientada a Organizaciones Territoriales de Base — en especial Cochabamba —: cobro de agua y alcantarillado, aportes para mantenimiento, bombas e infraestructura, control de asistencia a asambleas, y recaudaciones para aniversarios, Día de la Madre, canastones de Navidad y mejoras del barrio.',
      highlights: [
        'Cobro de agua, alcantarillado y aportes',
        'Asistencia a asambleas',
        'Fondos para eventos y mejoras del barrio',
        'Mantenimiento de bombas e infraestructura',
        'Padrones y cuentas por vecino',
      ],
    },
    penitentiary: {
      tagline: 'Gestión de la información de centros penitenciarios.',
      description:
        'Sistema web para que el penal administre los registros de las personas privadas de libertad y la información que necesita su consejo.',
      highlights: [
        'Estado del proceso, condena y fechas de ingreso y salida',
        'Permisos y certificados',
        'Registros de trabajo para reducción de condena',
        'Consejo de internos, rubros, campeonatos e información general',
      ],
    },
  },
};
