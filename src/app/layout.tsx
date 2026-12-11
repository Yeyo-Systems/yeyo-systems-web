import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Outfit } from 'next/font/google';
import { ThemeProvider } from '@/presentation/theme/ThemeProvider';
import { I18nProvider } from '@/presentation/i18n/I18nProvider';
import { SiteHeader } from '@/presentation/components/layout/SiteHeader';
import { SiteFooter } from '@/presentation/components/layout/SiteFooter';
import { FirebaseAnalytics } from '@/presentation/components/FirebaseAnalytics';
import { COMPANY_NAME, SITE_URL } from '@/shared/constants';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Yeyo Systems — Software Multiplataforma',
    template: '%s | Yeyo Systems',
  },
  description:
    'Ecosistema de apps multiplataforma y desarrollo a medida con Flutter, Next.js e IA: Kubiix, Cortex, Saberio, Praxio, Fluxio, Librix, Comunix y más. / Multi-platform app ecosystem and custom development with Flutter, Next.js, and AI.',
  keywords: [
    'Flutter',
    'Yeyo Systems',
    'Kubiix',
    'Cortex',
    'Saberio',
    'Praxio',
    'Fluxio',
    'Librix',
    'Comunix',
    'Next.js',
    'software Bolivia',
    'custom software development',
  ],
  authors: [{ name: COMPANY_NAME, url: SITE_URL }],
  creator: COMPANY_NAME,
  openGraph: {
    type: 'website',
    locale: 'es_BO',
    alternateLocale: ['en_US'],
    url: SITE_URL,
    siteName: COMPANY_NAME,
    title: 'Yeyo Systems — Multi-Platform Software',
    description:
      'Apps propias y desarrollo a medida / Own apps and custom development with Flutter, Next.js, and AI.',
    images: [
      {
        url: '/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yeyo Systems — Multi-Platform Ecosystem',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: COMPANY_NAME,
    description: 'Multi-platform software with Flutter, Next.js, and AI',
    images: ['/brand/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0F17' },
  ],
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased bg-page text-fg font-sans">
        <ThemeProvider>
          <I18nProvider>
            <FirebaseAnalytics />
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
