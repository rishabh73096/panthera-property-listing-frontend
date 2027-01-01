import type { Metadata } from 'next';
import { Cormorant_Garamond, Geist, Geist_Mono } from 'next/font/google';
import VisitorTracker from '@/components/common/VisitorTracker';
import FloatingWhatsApp from '@/components/common/FloatingWhatsApp';
import { getSiteUrl, SITE_NAME } from '@/lib/seo';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const cormorantDisplay = Cormorant_Garamond({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} | Verified Residential Real Estate in Nagpur & India`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Discover verified residential apartments, villas, independent houses, and plots across Nagpur, Maharashtra, Noida, Gurugram, Delhi, and Bengaluru.',
  keywords: [
    'Panthera Properties',
    'Nagpur real estate',
    'apartments in Nagpur',
    'villas in Civil Lines Nagpur',
    'Maharashtra property listing',
    'residential plots',
  ],
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    url: siteUrl,
    title: `${SITE_NAME} | Verified Residential Real Estate in Nagpur & India`,
    description:
      'Explore verified apartments, villas, independent houses, and residential plots across India.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Verified Residential Real Estate`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Verified Residential Real Estate in Nagpur & India`,
    description:
      'Explore verified apartments, villas, independent houses, and residential plots across India.',
    images: ['/og-image.jpg'],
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#faf9f6] text-[#1a1a18] font-sans">
        <VisitorTracker />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
