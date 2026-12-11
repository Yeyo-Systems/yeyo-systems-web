export type Locale = 'es' | 'en';

export interface AppCopy {
  readonly tagline: string;
  readonly description: string;
  readonly highlights: ReadonlyArray<string>;
  readonly upcoming?: ReadonlyArray<string>;
}

export interface Dictionary {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly nav: {
    readonly ecosystem: string;
    readonly services: string;
    readonly about: string;
    readonly github: string;
    readonly contact: string;
    readonly language: string;
    readonly languageEs: string;
    readonly languageEn: string;
  };
  readonly hero: {
    readonly headlineBefore: string;
    readonly headlineAccent: string;
    readonly headlineAfter: string;
    readonly subtitleBefore: string;
    readonly subtitleStrong: string;
    readonly subtitleAfter: string;
    readonly ctaEcosystem: string;
    readonly ctaServices: string;
  };
  readonly ecosystem: {
    readonly badge: string;
    readonly title: string;
    readonly subtitle: string;
    readonly filterAll: string;
    readonly filterAllCategories: string;
    readonly empty: string;
    readonly showing: string;
    readonly of: string;
    readonly apps: string;
    readonly loadError: string;
    readonly upcoming: string;
    readonly platforms: string;
    readonly comingSoon: string;
    readonly downloads: string;
  };
  readonly status: Record<string, string>;
  readonly category: Record<string, string>;
  readonly stage: Record<string, string>;
  readonly metrics: {
    readonly title: string;
    readonly activeUsers: string;
  };
  readonly services: {
    readonly title: string;
    readonly subtitle: string;
    readonly offer1Title: string;
    readonly offer1Desc: string;
    readonly offer2Title: string;
    readonly offer2Desc: string;
    readonly offer3Title: string;
    readonly offer3Desc: string;
    readonly ctaTitle: string;
    readonly ctaBodyBefore: string;
    readonly ctaBodyAfter: string;
    readonly ctaButton: string;
  };
  readonly about: {
    readonly titleBefore: string;
    readonly titleAccent: string;
    readonly p1Before: string;
    readonly p1Flutter: string;
    readonly p1Mid: string;
    readonly p1Next: string;
    readonly p1After: string;
    readonly p2Before: string;
    readonly p2Strong: string;
    readonly p2After: string;
    readonly github: string;
    readonly principle1: string;
    readonly principle1Desc: string;
    readonly principle2: string;
    readonly principle2Desc: string;
    readonly principle3: string;
    readonly principle3Desc: string;
    readonly principle4: string;
    readonly principle4Desc: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly apps: string;
    readonly services: string;
    readonly philosophy: string;
  };
  readonly tech: {
    readonly technologies: string;
    readonly languages: string;
    readonly platforms: string;
  };
  readonly apps: Record<string, AppCopy>;
}
