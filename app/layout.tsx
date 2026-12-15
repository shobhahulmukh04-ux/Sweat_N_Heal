import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { PourScrollBar } from '@/components/effects/PourScrollBar';
import { AtelierCursor } from '@/components/effects/AtelierCursor';
import { ArchitecturalFrame } from '@/components/effects/ArchitecturalFrame';
import { SanctuaryCurtain } from '@/components/effects/SanctuaryCurtain';
import { SilkPageTransition } from '@/components/effects/SilkPageTransition';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { QuickTrialModal } from '@/components/forms/QuickTrialModal';
import { CANONICAL_DOMAIN } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_DOMAIN),
  title: {
    default: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio — Dahisar East, Mumbai',
    template: '%s | Sweat N Heal Fitness Studio Mumbai',
  },
  description:
    'Doctor-led fitness & clinical physiotherapy studio in Kokanipada, Ekata Nagar, Dahisar East, Mumbai. Led by Dr. Siddhesh Patekar — biomechanical strength training, sports injury rehab, posture correction & sustainable fat loss.',
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/syro-monogram-2026.jpg', type: 'image/jpeg', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
    shortcut: ['/icon.png'],
  },
  alternates: {
    canonical: CANONICAL_DOMAIN,
  },
  openGraph: {
    title: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio — Strength & Physiotherapy in Dahisar East',
    description:
      '4.9★ doctor-led fitness & physiotherapy studio in Kokanipada, Dahisar East. Joint-safe strength training, back & knee rehab, posture diagnostics & free studio trials.',
    url: CANONICAL_DOMAIN,
    siteName: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${CANONICAL_DOMAIN}/images/syro-hero-club.jpg`,
        width: 1200,
        height: 675,
        alt: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio strength floor in Dahisar East',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio — Dahisar East, Mumbai',
    description:
      'Doctor-led strength training, clinical physiotherapy, sports rehab & sustainable fat loss in Kokanipada, Dahisar East.',
    images: [`${CANONICAL_DOMAIN}/images/syro-hero-club.jpg`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-theme="dark"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col">
        <AppProviders>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <SanctuaryCurtain />
          <div aria-hidden="true" className="atelier-film-grain" />
          <ArchitecturalFrame />
          <AtelierCursor />
          <PourScrollBar />
          <Header />
          <main id="main-content" className="flex-1">
            <SilkPageTransition>{children}</SilkPageTransition>
          </main>
          <Footer />
          <FloatingActions />
          <QuickTrialModal />
        </AppProviders>
      </body>
    </html>
  );
}
