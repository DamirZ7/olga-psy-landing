import '@fontsource-variable/manrope';
import '@fontsource-variable/lora';
import '@fontsource-variable/caveat';
import './globals.css';
import type { Metadata } from 'next';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from '@/components/theme-provider';
import Analytics from '@/components/analytics';
import YandexMetrica from '@/components/yandex-metrica';
import { ReferralEvents } from '@/components/referral-events';
import { name, profile, site } from '@/lib/metadata';

export const metadata: Metadata = {
  title: 'Ольга Жалтырова — психолог-консультант',
  metadataBase: new URL(site),
  authors: [{ name, url: profile }],
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_SITE_VERIFICATION,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning data-scroll-behavior="smooth">
      <body id="top">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <VercelAnalytics />
          <SpeedInsights />
          {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <Analytics />}
          {process.env.NEXT_PUBLIC_YANDEX_METRICA_ID && <YandexMetrica />}
          <ReferralEvents />
        </ThemeProvider>
      </body>
    </html>
  );
}
