import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display, Syne } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CookieBanner from '@/components/ui/CookieBanner';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#08080a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://agency.twoframe.hu'),
  title: {
    default: 'TwoFrame Agency — by TwoFrame Studio | Modell- és Talent Képviselet',
    template: '%s | TwoFrame Agency — by TwoFrame Studio',
  },
  description:
    'TwoFrame Agency — A TwoFrame Studio modell- és talent képviseleti divíziója. Divat-, reklám- és kreatív kampányok professzionális vizuális háttérrel.',
  keywords: [
    'TwoFrame Agency',
    'TwoFrame Studio',
    'modellügynökség Budapest',
    'talent management Budapest',
    'modell képviselet',
    'casting Budapest',
    'divatmodell jelentkezés',
    'commercial modellek',
    'kreatív casting',
  ],
  authors: [{ name: 'TwoFrame Agency' }],
  creator: 'TwoFrame Studio',
  openGraph: {
    type: 'website',
    locale: 'hu_HU',
    url: 'https://agency.twoframe.hu',
    title: 'TwoFrame Agency — by TwoFrame Studio',
    description: 'Arcok. Karakterek. Lehetőségek. Modell- és talent képviselet a TwoFrame Studio kreatív hátterével.',
    siteName: 'TwoFrame Agency',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TwoFrame Agency — by TwoFrame Studio',
    description: 'Arcok. Karakterek. Lehetőségek. Modell- és talent képviselet a TwoFrame Studio kreatív hátterével.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hu"
      className={`${plusJakarta.variable} ${playfair.variable} ${syne.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#08080a] text-[#fafafa] font-sans antialiased selection:bg-purple-600/30 selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
