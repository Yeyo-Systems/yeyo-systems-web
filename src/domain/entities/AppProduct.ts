// ============================================================
// DOMAIN LAYER — AppProduct Entity
// Pure TypeScript: no external dependencies.
// A product of the Yeyo Systems ecosystem.
// ============================================================

import type { AppMetric } from './AppMetric';
import type { PlatformLinks } from './PlatformLinks';

export type AppStatus =
  | 'production'
  | 'beta'
  | 'alpha'
  | 'development'
  | 'design'
  | 'planned'
  | 'maintenance'
  | 'deprecated';

export type AppCategory =
  | 'sales'
  | 'education'
  | 'content'
  | 'services'
  | 'institutional'
  | 'finance';

/** Roadmap group shown on the site, derived from the status. */
export type AppStage = 'production' | 'development' | 'design' | 'planned';

export type Platform =
  | 'android'
  | 'ios'
  | 'web'
  | 'macos'
  | 'windows'
  | 'linux';

export interface AppProduct {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly status: AppStatus;
  readonly category: AppCategory;
  /** Brand color of the app as `#RRGGBB`; drives the card accent. */
  readonly accentColor: string;
  /** Public icon under `/apps/…`; when absent the card shows the initial. */
  readonly iconPath?: string;
  /** Marketing version string when the product is publicly released. */
  readonly version?: string;
  /** Key capabilities, most relevant first. */
  readonly highlights: ReadonlyArray<string>;
  /** Next planned capabilities. */
  readonly upcoming?: ReadonlyArray<string>;
  /** Main technologies (e.g. Flutter, Next.js). */
  readonly stack: ReadonlyArray<string>;
  readonly platforms: ReadonlyArray<Platform>;
  readonly links: PlatformLinks;
  /** Public metrics; only meaningful for apps in production. */
  readonly metrics?: AppMetric;
  /** Whether public download or access links exist. */
  readonly isAvailable: boolean;
  /** Unlisted apps are never shown on the public site. */
  readonly isListed: boolean;
}

export function getStatusLabel(status: AppStatus): string {
  const labels: Record<AppStatus, string> = {
    production: 'Estable',
    beta: 'Beta',
    alpha: 'Alpha',
    development: 'En desarrollo',
    design: 'En diseño',
    planned: 'Planificada',
    maintenance: 'Mantenimiento',
    deprecated: 'Descontinuada',
  };
  return labels[status];
}

/** Display order for status filters, most mature first. */
export const APP_STATUS_ORDER: ReadonlyArray<AppStatus> = [
  'production',
  'maintenance',
  'beta',
  'alpha',
  'development',
  'design',
  'planned',
  'deprecated',
];

export function getCategoryLabel(category: AppCategory): string {
  const labels: Record<AppCategory, string> = {
    sales: 'Ventas e inventario',
    education: 'Educación',
    content: 'Contenido',
    services: 'Servicios',
    institutional: 'Institucional',
    finance: 'Pagos y finanzas',
  };
  return labels[category];
}

/** Deprecated apps have no stage and are not shown. */
export function getAppStage(status: AppStatus): AppStage | null {
  switch (status) {
    case 'production':
    case 'maintenance':
      return 'production';
    case 'beta':
    case 'alpha':
    case 'development':
      return 'development';
    case 'design':
      return 'design';
    case 'planned':
      return 'planned';
    case 'deprecated':
      return null;
  }
}

export const APP_STAGE_ORDER: ReadonlyArray<AppStage> = ['production', 'development', 'design', 'planned'];

export function getStageLabel(stage: AppStage): string {
  const labels: Record<AppStage, string> = {
    production: 'En producción',
    development: 'En desarrollo',
    design: 'En diseño',
    planned: 'Próximamente',
  };
  return labels[stage];
}

/** Statuses with users on a public release (live indicator). */
export function isActiveStatus(status: AppStatus): boolean {
  return status === 'production' || status === 'beta';
}

/** Public metrics are shown only for apps in production. */
export function showsPublicMetrics(app: AppProduct): boolean {
  return getAppStage(app.status) === 'production';
}

const DEFAULT_ACCENT_COLOR = '#4F46E5';
const HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;

/** Accent color safe to render; external data may carry invalid values. */
export function resolveAccentColor(color: string | undefined): string {
  return color && HEX_COLOR.test(color) ? color : DEFAULT_ACCENT_COLOR;
}
