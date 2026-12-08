import type { Metadata } from 'next';
import { Funnel_Display, IBM_Plex_Mono, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MotionProvider } from '@/components/ui/MotionPrimitives';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

// Headlines and large text in the new direction (piloted on Why us).
const funnelDisplay = Funnel_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-funnel-display',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Meridio — Dedicated Collection Development Team',
    template: '%s | Meridio',
  },
  description:
    'A dedicated team to develop your collection, whether we’re your first team or working alongside the one you have.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${funnelDisplay.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <MotionProvider>
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
