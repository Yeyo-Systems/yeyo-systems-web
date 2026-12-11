import type { Dictionary } from '@/presentation/i18n/types';

export const en: Dictionary = {
  meta: {
    title: 'Yeyo Systems — Multi-Platform Software',
    description:
      'Multi-platform app ecosystem and custom development with Flutter, Next.js, and AI: Kubiix, Cortex, Saberio, Praxio, Fluxio, Librix, Comunix, and more.',
  },
  nav: {
    ecosystem: 'Ecosystem',
    services: 'Services',
    about: 'About',
    github: 'GitHub',
    contact: 'Contact',
    language: 'Language',
    languageEs: 'Español',
    languageEn: 'English',
  },
  hero: {
    headlineBefore: 'Software that moves',
    headlineAccent: 'real businesses',
    headlineAfter: '.',
    subtitleBefore: 'We build our own products and custom apps with',
    subtitleStrong: 'Flutter, Next.js, and AI',
    subtitleAfter: 'for teams in Bolivia and LatAm.',
    ctaEcosystem: 'Explore the ecosystem',
    ctaServices: 'Start a project',
  },
  ecosystem: {
    badge: 'Yeyo Systems products',
    title: 'App ecosystem',
    subtitle:
      'Our own products for sales, education, services, payments, and institutions: what is live, what is in beta, and what is next.',
    filterAll: 'All',
    filterAllCategories: 'All categories',
    empty: 'No apps match the selected filters.',
    showing: 'Showing',
    of: 'of',
    apps: 'apps',
    loadError: 'Could not load applications.',
    upcoming: 'Coming next',
    platforms: 'View platforms',
    comingSoon: 'Coming soon',
    downloads: 'downloads',
  },
  status: {
    production: 'Stable',
    beta: 'Beta',
    alpha: 'Alpha',
    development: 'In development',
    design: 'In design',
    planned: 'Planned',
    maintenance: 'Maintenance',
    deprecated: 'Deprecated',
  },
  category: {
    sales: 'Sales & inventory',
    education: 'Education',
    content: 'Content',
    services: 'Services',
    institutional: 'Institutional',
    finance: 'Payments & finance',
  },
  stage: {
    production: 'In production',
    development: 'In development',
    design: 'In design',
    planned: 'Coming soon',
  },
  metrics: {
    title: 'Ecosystem status',
    activeUsers: 'Active users (30 days)',
  },
  services: {
    title: 'We build with you',
    subtitle:
      'Beyond our own ecosystem, we design and ship custom applications: Flutter, applied AI, and the same architecture rigor we use in production.',
    offer1Title: 'Custom Flutter apps',
    offer1Desc:
      'Native product on Android, iOS, web, and desktop with the same quality as Kubiix and Cortex.',
    offer2Title: 'AI with judgment',
    offer2Desc:
      'Automation, OCR, assistants, and smart flows only where they create real business value.',
    offer3Title: 'Backend & payments',
    offer3Desc:
      'Supabase, Firebase, payment rails, and an architecture that scales without mixing client data.',
    ctaTitle: 'Tell us what you need',
    ctaBodyBefore: 'Email us at',
    ctaBodyAfter: 'We reply with scope, timeline, and the best way to start.',
    ctaButton: 'Send email',
  },
  about: {
    titleBefore: 'Technology with',
    titleAccent: 'purpose',
    p1Before:
      'Yeyo Systems was born from the belief that software should solve real problems elegantly and reliably. We use',
    p1Flutter: 'Flutter',
    p1Mid: 'for native apps on Android, iOS, Web, and desktop, and',
    p1Next: 'Next.js',
    p1After: 'for web platforms.',
    p2Before: 'Every product in our ecosystem follows strict',
    p2Strong: 'Clean Architecture',
    p2After:
      ' standards, data isolation, and independent modularity for long-term quality and scale.',
    github: 'View organization on GitHub',
    principle1: 'Multi-platform',
    principle1Desc: 'One codebase for Android, iOS, Web, Windows, Linux, and macOS.',
    principle2: 'Clean Architecture',
    principle2Desc: 'Decoupled layers and strict dependency rules.',
    principle3: 'Isolated data',
    principle3Desc: 'Each product with its own database and permissions.',
    principle4: 'Real time',
    principle4Desc: 'Public aggregated metrics updated live.',
  },
  footer: {
    tagline: 'Flutter, Next.js, and Clean Architecture.',
    apps: 'Apps',
    services: 'Services',
    philosophy: 'Philosophy',
  },
  tech: {
    technologies: 'Technologies',
    languages: 'Languages',
    platforms: 'Platforms',
  },
  apps: {
    kubiix: {
      tagline: 'Multi-branch sales and inventory for fabric, weight, and units.',
      description:
        'Point-of-sale and inventory platform for businesses with multiple stores and warehouses. Specialized in fabric (rolls, meters, and remnants), with support for weight and unit sales, packaging, collections, SaaS subscriptions, and a real-time operations panel. Live on the web; Android is coming in the next few days.',
      highlights: [
        'POS for rolls, meters, weight, and units',
        'Stores, warehouses, and transfers between branches',
        'Packaging (boxes and packs) and unit products',
        'Accounts receivable and payable',
        'Subscription with extra users and branches',
        'Libélula payments, bank transfer, and debt control',
        'Demo mode for prospects',
        'Operations reports and alerts',
      ],
      upcoming: [
        'Google Play release',
        'Own payment gateway (Fluxio) for recurring charges',
        'Optional Librix link for accounting entries',
      ],
    },
    cortex: {
      tagline: 'Modern education management for schools, institutes, and universities.',
      description:
        'Administrative and pedagogical platform — not an artificial intelligence app. It covers education institutions end to end: schools follow Bolivia’s Law 070 (modular and weekly management, bimester through annual periods), with parent and student access, report cards, attendance, and online courses for teachers (capabilities inherited from Saberio).',
      highlights: [
        'Full academic administration',
        'Law 070: modular and weekly management',
        'Bimester, trimester, semester, and annual periods',
        'Report cards and attendance records',
        'Access for parents and students',
        'Online courses and assessments for teachers',
      ],
      upcoming: ['Store releases', 'Stable release after the Beta window'],
    },
    saberio: {
      tagline: 'Publish knowledge and sell it as online courses.',
      description:
        'Platform to create, publish, and sell educational content of any kind: courses, assessments, and student progress tracking.',
      highlights: [
        'Online courses on any topic',
        'Course and content sales',
        'Assessments for learners',
      ],
    },
    praxio: {
      tagline: 'Scheduling, services, and billing for independent professionals.',
      description:
        'For people who earn from services: physicians with private clinics and specialties, dentists, lawyers, psychologists, architects, carpenters, plumbers, and related trades. Scheduling, service catalog, pricing, care delivery, and billing in one place — with little or no physical inventory.',
      highlights: [
        'Bookings and appointment calendar',
        'Services with price and duration',
        'Client and session records',
        'Per-service billing (Fluxio integration)',
      ],
    },
    fluxio: {
      tagline: 'Our own payment gateway for the ecosystem and your customers.',
      description:
        'In-house collections without relying only on third parties: subscriptions for our apps and charges that Kubiix and Praxio can offer their customers. Today we use Libélula and QR with manual control; Fluxio is the urgent piece to automate and scale.',
      highlights: [
        'Access and subscription billing for Yeyo apps',
        'Embeddable gateway in Kubiix and Praxio',
        'QR, transfers, and reconciliation',
        'Webhooks and idempotency for backends',
      ],
      upcoming: ['Gradual replacement of Libélula + manual control'],
    },
    librix: {
      tagline: 'Accounting for bookkeepers and for ecosystem apps.',
      description:
        'Books, journal entries, balances, payroll, taxes, and period closes. Built for accounting firms and to link with Kubiix, Praxio, or other apps when the client enables Librix: day-to-day operations feed the books without double entry.',
      highlights: [
        'Openings, journal entries, and books',
        'Financial statements and balances',
        'Payroll',
        'Taxes and period closes',
        'Optional link with the client’s Yeyo apps',
      ],
    },
    comunix: {
      tagline: 'OTB and neighborhood board management in Bolivia.',
      description:
        'Built for Territorial Base Organizations — especially in Cochabamba: water and sewer billing, maintenance contributions, pumps and infrastructure, assembly attendance, and fundraising for anniversaries, Mother’s Day, Christmas baskets, and neighborhood improvements.',
      highlights: [
        'Water, sewer, and contribution billing',
        'Assembly attendance',
        'Funds for events and neighborhood improvements',
        'Pump and infrastructure maintenance',
        'Neighbor registries and accounts',
      ],
    },
    penitentiary: {
      tagline: 'Information management for penitentiary centers.',
      description:
        'Web system for prisons to administer records of people deprived of liberty and the information their council needs.',
      highlights: [
        'Case status, sentence, and intake/release dates',
        'Permits and certificates',
        'Work records for sentence reduction',
        'Inmate council, categories, tournaments, and general information',
      ],
    },
  },
};
